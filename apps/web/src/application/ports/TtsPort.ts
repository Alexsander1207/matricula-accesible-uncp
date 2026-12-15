/** Puerto de voz (ADR-20). En R1 lo implementa NullTts; Sol AI llega en una versión posterior. */
export interface TtsPort {
  speak(text: string): void;
}
