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
    const synth = this.synth;
    if (!synth || !text.trim()) return;
    this.voice ??= this.pickVoice();
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = this.voice?.lang ?? 'es-PE';
    if (this.voice) u.voice = this.voice;
    u.rate = 1;
    synth.speak(u);
  }

  stop(): void {
    this.synth?.cancel();
  }
}
