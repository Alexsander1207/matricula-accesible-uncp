import type { GuideVoicePort, TtsPort, VoiceEvent, VoiceSource } from '../../application/ports';

/** Sube este número si cambias la voz o el texto: obliga a pedir audios nuevos. */
const VOICE_VERSION = 1;
/** Cuánto se espera a que Sol entregue una frase antes de usar la voz del navegador. */
const SOL_WAIT_MS = 8000;

/**
 * Canal único de voz (ADR-25). Nunca suenan dos voces a la vez.
 *
 * - Las frases de la guía (`say(id, text)`) prueban, en orden: un audio grabado `voz/<id>.mp3`
 *   (si está en `voz/manifest.json`), la voz de Sol desde la función propia `/api/voz` (la clave
 *   vive solo en el servidor) y la voz del navegador. Cada frase corta la anterior.
 * - Las frases libres del resto de la app (`free`, que es el `TtsPort` de la app: barrido, cámara,
 *   desplazamiento) usan la voz del navegador, pero no pisan una frase de la guía: esperan a que
 *   termine y solo se dice la última.
 * - Sol se decide una vez por visita: si la primera frase no llega a tiempo o la función responde
 *   error, toda la visita usa la voz del navegador, para no mezclar voces.
 * - Cada frase que empieza o termina se avisa con el evento `voz:estado` (registro de pruebas).
 */
export class ClipGuideVoice implements GuideVoicePort {
  private clips: Promise<Set<string>> | null = null;
  private current: { audio: HTMLAudioElement; finish: () => void } | null = null;
  private run = 0;
  private guideBusy = false;
  private pending: string | null = null;
  private sol: 'desconocido' | 'disponible' | 'caida';
  private readonly loads = new Map<string, Promise<string | null>>();

  /** `TtsPort` de la app: voz del navegador que respeta las frases de la guía. */
  readonly free: TtsPort;

  constructor(
    private readonly browser: TtsPort,
    private readonly base = `${import.meta.env.BASE_URL}voz/`,
    private readonly api: string | null = `${import.meta.env.BASE_URL}api/voz`,
  ) {
    this.sol = api ? 'desconocido' : 'caida';
    const say = (text: string): Promise<void> => {
      if (this.guideBusy) {
        this.pending = text;
        return Promise.resolve();
      }
      return this.speakBrowser(text);
    };
    this.free = {
      available: () => browser.available(),
      speak: (text: string) => void say(text),
      say,
      stop: () => {
        this.pending = null;
        if (!this.guideBusy) browser.stop();
      },
    };
  }

  private emit(detail: VoiceEvent): void {
    if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent<VoiceEvent>('voz:estado', { detail }));
  }

  private async speakBrowser(text: string, id?: string): Promise<void> {
    if (!text.trim()) return;
    this.emit({ fase: 'empieza', fuente: 'navegador', id, texto: text });
    await this.browser.say(text);
    this.emit({ fase: 'termina', fuente: 'navegador', id, texto: text });
  }

  private available(): Promise<Set<string>> {
    this.clips ??= fetch(`${this.base}manifest.json`)
      .then((r) => (r.ok ? r.json() : { clips: [] }))
      .then((m: { clips?: unknown }) => new Set(Array.isArray(m.clips) ? m.clips.filter((c): c is string => typeof c === 'string') : []))
      .catch(() => new Set<string>());
    return this.clips;
  }

  /** Descarga una frase de Sol una sola vez (la respuesta queda además en la caché de Vercel). */
  private load(id: string): Promise<string | null> {
    let p = this.loads.get(id);
    if (!p) {
      p = fetch(`${this.api}?id=${encodeURIComponent(id)}&v=${VOICE_VERSION}`)
        .then(async (res) => {
          if (!res.ok || !(res.headers.get('content-type') ?? '').startsWith('audio/')) {
            this.sol = 'caida';
            return null;
          }
          const url = URL.createObjectURL(await res.blob());
          if (this.sol === 'desconocido') this.sol = 'disponible';
          return url;
        })
        .catch(() => {
          this.loads.delete(id);
          return null;
        });
      this.loads.set(id, p);
    }
    return p;
  }

  preload(ids: readonly string[]): void {
    if (!this.api || this.sol === 'caida') return;
    for (const id of ids) void this.load(id);
  }

  unlock(): void {
    void this.available();
    // Un audio vacío dentro del toque deja al navegador permitir los siguientes.
    try {
      const a = new Audio();
      a.muted = true;
      void a.play().catch(() => undefined);
    } catch {
      /* sin audio */
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
    }
  }

  async say(id: string, text: string): Promise<void> {
    this.stop();
    const mine = ++this.run;
    this.guideBusy = true;
    try {
      const clips = await this.available();
      if (mine !== this.run) return;
      if (clips.has(id) && (await this.play(`${this.base}${id}.mp3`, mine, 'grabado', id, text))) return;
      if (mine !== this.run) return;

      if (this.sol !== 'caida') {
        const timeout = new Promise<'tarde'>((r) => setTimeout(() => r('tarde'), SOL_WAIT_MS));
        const url = await Promise.race([this.load(id), timeout]);
        if (mine !== this.run) return;
        // Si la primera frase de la visita no llega a tiempo, toda la visita usa el navegador.
        if (url === 'tarde' && this.sol === 'desconocido') this.sol = 'caida';
        if (typeof url === 'string' && (await this.play(url, mine, 'sol', id, text))) return;
        if (mine !== this.run) return;
      }
      await this.speakBrowser(text, id);
    } finally {
      if (mine === this.run) this.release();
    }
  }

  /** La guía terminó: suena la última frase libre que esperaba, si hay. */
  private release(): void {
    this.guideBusy = false;
    const next = this.pending;
    this.pending = null;
    if (next) void this.speakBrowser(next);
  }

  /** Reproduce el audio; devuelve false si no pudo sonar (para usar el respaldo). */
  private play(url: string, mine: number, fuente: VoiceSource, id: string, texto: string): Promise<boolean> {
    return new Promise((resolve) => {
      const audio = new Audio(url);
      let settled = false;
      let started = false;
      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        if (this.current?.audio === audio) this.current = null;
        if (started) this.emit({ fase: 'termina', fuente, id, texto });
        resolve(ok);
      };
      this.current = { audio, finish: () => finish(true) };
      audio.addEventListener('playing', () => {
        if (started) return;
        started = true;
        this.emit({ fase: 'empieza', fuente, id, texto });
      });
      audio.addEventListener('ended', () => finish(true));
      audio.addEventListener('error', () => finish(false));
      audio.play().catch(() => finish(mine !== this.run));
    });
  }

  stop(): void {
    this.run++;
    this.guideBusy = false;
    if (this.current) {
      this.current.audio.pause();
      this.current.finish();
    }
    this.browser.stop();
  }
}
