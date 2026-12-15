import type { GuideVoicePort, TtsPort } from '../../application/ports';

/** Sube este número si cambias la voz o el texto: obliga a pedir audios nuevos. */
const VOICE_VERSION = 1;
const START_TIMEOUT_MS = 6000;

/**
 * Voz de la bienvenida (ADR-25). Para cada frase prueba, en orden:
 * 1. un audio grabado `voz/<id>.mp3`, si está listado en `voz/manifest.json`;
 * 2. la voz de Sol desde la función propia `/api/voz?id=<id>` (la clave vive solo en el servidor);
 * 3. la voz del navegador (`TtsPort`), si lo anterior falla o tarda más de 6 s. Si la función
 *    responde error una vez, no se vuelve a pedir en esa visita.
 */
export class ClipGuideVoice implements GuideVoicePort {
  private clips: Promise<Set<string>> | null = null;
  private current: { audio: HTMLAudioElement; finish: () => void } | null = null;
  private run = 0;
  private apiDown = false;
  private readonly urls = new Map<string, string>();

  constructor(
    private readonly fallback: TtsPort,
    private readonly base = `${import.meta.env.BASE_URL}voz/`,
    private readonly api: string | null = `${import.meta.env.BASE_URL}api/voz`,
  ) {}

  private available(): Promise<Set<string>> {
    this.clips ??= fetch(`${this.base}manifest.json`)
      .then((r) => (r.ok ? r.json() : { clips: [] }))
      .then((m: { clips?: unknown }) => new Set(Array.isArray(m.clips) ? m.clips.filter((c): c is string => typeof c === 'string') : []))
      .catch(() => new Set<string>());
    return this.clips;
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
    const clips = await this.available();
    if (mine !== this.run) return;
    if (clips.has(id) && (await this.play(`${this.base}${id}.mp3`, mine))) return;
    if (mine !== this.run) return;
    if (this.api && !this.apiDown) {
      const url = await this.fetchFromApi(id);
      if (mine !== this.run) return;
      if (url && (await this.play(url, mine))) return;
      if (mine !== this.run) return;
    }
    await this.fallback.say(text);
  }

  /**
   * Descarga la frase de la función de voz. Si responde error (por ejemplo, sin clave
   * configurada) o tarda demasiado, deja de pedirla por el resto de la visita.
   */
  private async fetchFromApi(id: string): Promise<string | null> {
    const cached = this.urls.get(id);
    if (cached) return cached;
    try {
      const res = await fetch(`${this.api}?id=${encodeURIComponent(id)}&v=${VOICE_VERSION}`, {
        signal: AbortSignal.timeout(START_TIMEOUT_MS),
      });
      if (!res.ok || !(res.headers.get('content-type') ?? '').startsWith('audio/')) {
        this.apiDown = true;
        return null;
      }
      const url = URL.createObjectURL(await res.blob());
      this.urls.set(id, url);
      return url;
    } catch {
      this.apiDown = true;
      return null;
    }
  }

  /** Reproduce el audio; devuelve false si no pudo sonar (para usar el respaldo). */
  private play(url: string, mine: number): Promise<boolean> {
    return new Promise((resolve) => {
      const audio = new Audio(url);
      let settled = false;
      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        if (this.current?.audio === audio) this.current = null;
        resolve(ok);
      };
      this.current = { audio, finish: () => finish(true) };
      audio.addEventListener('ended', () => finish(true));
      audio.addEventListener('error', () => finish(false));
      audio.play().catch(() => finish(mine !== this.run));
    });
  }

  stop(): void {
    this.run++;
    if (this.current) {
      this.current.audio.pause();
      this.current.finish();
    }
    this.fallback.stop();
  }
}
