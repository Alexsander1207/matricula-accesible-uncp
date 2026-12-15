/**
 * Puerto de voz (ADR-20, ADR-23). Desde el 15-dic lo implementa BrowserSpeechTts (voz del
 * navegador); Sol AI puede llegar después sin cambiar este contrato.
 */
export interface TtsPort {
  /** ¿Hay alguna voz disponible en este equipo? */
  available(): boolean;
  /** Dice el texto; corta la frase anterior para que no se acumulen. */
  speak(text: string): void;
  /** Calla la voz. */
  stop(): void;
}
