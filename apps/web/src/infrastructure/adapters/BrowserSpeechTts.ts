import type { TtsPort } from '../../application/ports';

/**
 * Guía hablada con la voz del propio navegador (ADR-23): `speechSynthesis`, sin servidor, sin
 * clave y sin enviar el texto a un servicio propio. Prefiere una voz es-PE y luego cualquier
 * voz en español. Cada frase nueva corta la anterior, así el barrido nunca se adelanta a la voz.
 */
export class BrowserSpeechTts implements TtsPort {
  private voice: SpeechSynthesisVoice | null = null;

  private get synth(): SpeechSynthesis | null {
    return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  }

  private pickVoice(): SpeechSynthesisVoice | null {
    const voices = this.synth?.getVoices() ?? [];
    const lang = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace('_', '-');
    return (
      voices.find((v) => lang(v) === 'es-pe') ??
      voices.find((v) => lang(v) === 'es-419' || lang(v) === 'es-us' || lang(v) === 'es-mx') ??
      voices.find((v) => lang(v).startsWith('es')) ??
      null
    );
  }

  available(): boolean {
    return this.synth !== null && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  speak(text: string): void {
    void this.say(text);
  }

  say(text: string): Promise<void> {
    const synth = this.synth;
    if (!synth || !text.trim()) return Promise.resolve();
    this.voice ??= this.pickVoice();
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = this.voice?.lang ?? 'es-PE';
    if (this.voice) u.voice = this.voice;
    u.rate = 1;
    return new Promise((resolve) => {
      // Respaldo: algunos navegadores no avisan el final si la frase se corta o no llega a sonar.
      const limit = window.setTimeout(resolve, 2000 + text.length * 90);
      const done = () => {
        window.clearTimeout(limit);
        resolve();
      };
      u.onend = done;
      u.onerror = done;
      synth.speak(u);
    });
  }

  stop(): void {
    this.synth?.cancel();
  }
}
