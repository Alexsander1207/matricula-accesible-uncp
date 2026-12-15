import type { TtsPort } from '../../application/ports';

/** Sin voz: para pruebas y equipos sin síntesis de voz (ADR-20). */
export class NullTts implements TtsPort {
  available(): boolean {
    return false;
  }
  speak(): void {
    /* sin voz */
  }
  stop(): void {
    /* sin voz */
  }
}
