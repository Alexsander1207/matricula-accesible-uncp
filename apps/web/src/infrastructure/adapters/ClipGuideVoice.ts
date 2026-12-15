import type { GuideVoicePort, TtsPort, VoiceEvent, VoiceSource } from '../../application/ports';

/** Sube este número si cambias la voz o el texto: obliga a pedir audios nuevos. */
const VOICE_VERSION = 1;
/** Cuánto se espera a que Sol entregue una frase antes de usar la voz del navegador. */
const SOL_WAIT_MS = 8000;
/** Frases libres (lo que lee el barrido): si Sol tarda más, se calla esa frase. */
const FREE_WAIT_MS = 3000;
/** Largo máximo que acepta `/api/voz?t=` (ver `api/_frases.ts`). */
export const FREE_MAX = 80;

/**
 * Parte un texto libre en trozos de hasta FREE_MAX caracteres: primero por oraciones, luego por
 * comas y, si hace falta, por palabras. Así ninguna frase de la interfaz se queda muda por larga.
 */
export function splitFree(text: string, max = FREE_MAX): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean ? [clean] : [];
  const out: string[] = [];
  const push = (piece: string) => {
    const last = out.length - 1;
    if (last >= 0 && `${out[last]} ${piece}`.length <= max) out[last] = `${out[last]} ${piece}`;
    else out.push(piece);
  };
  const byWords = (piece: string) => {
    let line = '';
    for (const w of piece.split(' ')) {
      if (line && `${line} ${w}`.length > max) {
        push(line);
        line = w;
      } else line = line ? `${line} ${w}` : w;
    }
    if (line) push(line);
  };
  for (const sentence of clean.split(/(?<=[.!?:;])\s+/)) {
    if (sentence.length <= max) {
      push(sentence);
      continue;
    }
    for (const clause of sentence.split(/(?<=,)\s+/)) {
      if (clause.length <= max) push(clause);
      else byWords(clause);
    }
  }
  return out;
}

/**
 * Canal único de voz (ADR-25). Nunca suenan dos voces a la vez.
 *
 * - Las frases de la guía (`say(id, text)`) prueban, en orden: un audio grabado `voz/<id>.mp3`
 *   (si está en `voz/manifest.json`), la voz de Sol desde la función propia `/api/voz` (la clave
 *   vive solo en el servidor) y la voz del navegador. Cada frase corta la anterior.
 * - Las frases libres del resto de la app (`free`, que es el `TtsPort` de la app: lo que lee el
 *   barrido, cámara, desplazamiento) también salen con Sol (`/api/voz?t=`), con la misma voz. No
 *   pisan una frase de la guía: esperan a que termine y solo se dice la última. Una frase libre
 *   nueva corta la libre anterior (el barrido ya avanzó).
 * - Sol se decide una vez por visita: si la primera frase de la guía no llega a tiempo o la función
 *   responde error, toda la visita usa la voz del navegador, para no mezclar voces. Si Sol funciona
 *   pero una frase libre tarda, esa frase se calla en vez de sonar con otra voz.
 * - Cada frase que empieza o termina se avisa con el evento `voz:estado` (registro de pruebas).
 */
export class ClipGuideVoice implements GuideVoicePort {
  private clips: Promise<Set<string>> | null = null;
  private current: { audio: HTMLAudioElement; finish: () => void } | null = null;
  private run = 0;
  private guideBusy = false;
  /** Qué suena ahora por el canal: una frase de la guía o una frase libre. */
  private kind: 'guia' | 'libre' | null = null;
  private pending: string | null = null;
  private sol: 'desconocido' | 'disponible' | 'caida';
  private readonly loads = new Map<string, Promise<string | null>>();
  private queue: Promise<unknown> = Promise.resolve();
  private cut: Promise<void> = Promise.resolve();
  private cutNow: () => void = () => undefined;

  /** `TtsPort` de la app: voz del navegador que respeta las frases de la guía. */
  readonly free: TtsPort;

  constructor(
    private readonly browser: TtsPort,
    private readonly base = `${import.meta.env.BASE_URL}voz/`,
    private readonly api: string | null = `${import.meta.env.BASE_URL}api/voz`,
  ) {
    this.sol = api ? 'desconocido' : 'caida';
    const say = (text: string): Promise<void> => {
      if (!text.trim()) return Promise.resolve();
      if (this.guideBusy && this.kind === 'guia') {
        this.pending = text;
        return Promise.resolve();
      }
      return this.speakFree(text);
    };
    this.free = {
      available: () => browser.available() || this.sol !== 'caida',
      speak: (text: string) => void say(text),
      say,
      stop: () => {
        this.pending = null;
        if (this.kind === 'libre') this.stop();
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

  /**
   * Descarga una frase de Sol una sola vez (la respuesta queda además en la caché de Vercel).
   * Solo un «no configurado» (503) o una frase fuera de la lista apagan Sol para la visita;
   * un tropiezo pasajero (Sol ocupado, red) deja la frase libre para reintentarla.
   */
  private load(id: string, text?: string): Promise<string | null> {
    const key = text === undefined ? id : `t:${text}`;
    let p = this.loads.get(key);
    if (!p) {
      const query = text === undefined ? `id=${encodeURIComponent(id)}` : `t=${encodeURIComponent(text)}`;
      p = fetch(`${this.api}?${query}&v=${VOICE_VERSION}`)
        .then(async (res) => {
          if (res.ok && (res.headers.get('content-type') ?? '').startsWith('audio/')) {
            const url = URL.createObjectURL(await res.blob());
            if (this.sol === 'desconocido') this.sol = 'disponible';
            return url;
          }
          // Un texto libre rechazado (404) solo se calla; no apaga Sol.
          if (text !== undefined && res.status === 404) return null;
          // index.html (sin función), 404, 403 o 503: Sol no está para esta visita.
          if (res.ok || res.status === 503 || res.status === 404 || res.status === 403) this.sol = 'caida';
          this.loads.delete(key);
          return null;
        })
        .catch(() => {
          this.loads.delete(key);
          return null;
        });
      this.loads.set(key, p);
    }
    return p;
  }

  /** Pide las frases de una en una, en orden: varias a la vez hacen que Sol responda «ocupado». */
  preload(ids: readonly string[]): void {
    if (!this.api || this.sol === 'caida') return;
    for (const id of ids) {
      this.queue = this.queue.then(() => (this.sol === 'caida' ? null : this.load(id)));
    }
  }

  /** Espera la frase de Sol hasta el límite, reintentando si Sol estuvo ocupado. */
  private async fromSol(id: string, mine: number, text?: string): Promise<string | null> {
    const deadline = Date.now() + (text === undefined ? SOL_WAIT_MS : FREE_WAIT_MS);
    while (this.sol !== 'caida' && mine === this.run) {
      const left = deadline - Date.now();
      if (left <= 0) break;
      const url = await Promise.race([
        this.load(id, text),
        new Promise<'tarde'>((r) => setTimeout(() => r('tarde'), left)),
      ]);
      if (typeof url === 'string') return url;
      if (url === 'tarde') break;
      await new Promise((r) => setTimeout(r, Math.min(1000, Math.max(0, deadline - Date.now()))));
    }
    // Si la primera frase de la guía no llega a tiempo, toda la visita usa el navegador.
    if (text === undefined && this.sol === 'desconocido' && mine === this.run) this.sol = 'caida';
    return null;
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
    this.cut = new Promise<void>((r) => { this.cutNow = r; });
    this.guideBusy = true;
    this.kind = 'guia';
    try {
      const clips = await this.available();
      if (mine !== this.run) return;
      if (clips.has(id) && (await this.play(`${this.base}${id}.mp3`, mine, 'grabado', id, text))) return;
      if (mine !== this.run) return;

      if (this.sol !== 'caida') {
        const url = await this.fromSol(id, mine);
        if (mine !== this.run) return;
        if (url && (await this.play(url, mine, 'sol', id, text))) return;
        if (mine !== this.run) return;
      }
      // stop() corta la espera aunque el navegador no avise que calló (Safari, Chrome sin voces).
      await Promise.race([this.speakBrowser(text, id), this.cut]);
    } finally {
      if (mine === this.run) this.release();
    }
  }

  private solDown(): boolean {
    return this.sol === 'caida';
  }

  /** Frase libre (lo que lee el barrido): con Sol si está; con el navegador solo si Sol cayó. */
  private async speakFree(text: string): Promise<void> {
    this.stop();
    const mine = ++this.run;
    this.cut = new Promise<void>((r) => { this.cutNow = r; });
    this.guideBusy = true;
    this.kind = 'libre';
    try {
      if (this.sol !== 'caida') {
        // La función acepta textos cortos: una frase larga se lee en trozos, uno tras otro.
        const parts = splitFree(text);
        let all = true;
        for (const [i, part] of parts.entries()) {
          const url = await this.fromSol('', mine, part);
          if (mine !== this.run) return;
          if (parts[i + 1]) void this.load('', parts[i + 1]);
          if (!url || !(await this.play(url, mine, 'sol', undefined, part))) {
            all = false;
            break;
          }
          if (mine !== this.run) return;
        }
        if (all) return;
        // Sol funciona pero esta frase no llegó: se calla, para no sonar con otra voz.
        if (mine !== this.run || !this.solDown()) return;
      }
      await Promise.race([this.speakBrowser(text), this.cut]);
    } finally {
      if (mine === this.run) this.release();
    }
  }

  /** Terminó la frase: suena la última frase libre que esperaba, si hay. */
  private release(): void {
    this.guideBusy = false;
    this.kind = null;
    const next = this.pending;
    this.pending = null;
    if (next) void this.speakFree(next);
  }

  /** Reproduce el audio; devuelve false si no pudo sonar (para usar el respaldo). */
  private play(url: string, mine: number, fuente: VoiceSource, id: string | undefined, texto: string): Promise<boolean> {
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

  speaking(): boolean {
    return this.guideBusy;
  }

  stop(): void {
    this.cutNow();
    this.run++;
    this.guideBusy = false;
    this.kind = null;
    if (this.current) {
      this.current.audio.pause();
      this.current.finish();
    }
    this.browser.stop();
  }
}
