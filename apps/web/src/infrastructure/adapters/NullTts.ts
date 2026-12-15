import type { TtsPort } from '../../application/ports';

/** R1 no sintetiza voz: el lector de pantalla del usuario lee las regiones vivas (ADR-20). */
export class NullTts implements TtsPort {
  speak(): void {
    /* sin voz en R1 */
  }
}
