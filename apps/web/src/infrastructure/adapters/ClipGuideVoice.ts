import type { GuideVoicePort, TtsPort } from '../../application/ports';

/**
 * Voz de la bienvenida con audios grabados (ADR-25). Lee `voz/manifest.json` una vez; si la frase
 * está en la lista, reproduce `voz/<id>.mp3`; si no, o si el audio falla, la lee `TtsPort`. Los
 * audios son archivos estáticos: sin servidor ni clave.
 */
export class ClipGuideVoice implements GuideVoicePort {
  private clips: Promise<Set<string>> | null = null;
  private current: { audio: HTMLAudioElement; finish: () => void } | null = null;
  private run = 0;

  constructor(
    private readonly fallback: TtsPort,
    private readonly base = `${import.meta.env.BASE_URL}voz/`,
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
    await this.fallback.say(text);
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
