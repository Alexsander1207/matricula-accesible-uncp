import type { Clock, IdGenerator } from '../../application/ports';
import { enrollmentId } from '../../domain/enrollment';

/** Constancia MAT-<periodo>-<6 dígitos> a partir de los segundos del reloj. */
export class SequentialIdGenerator implements IdGenerator {
  constructor(private readonly clock: Clock) {}

  enrollmentId(term: string): string {
    return enrollmentId(term, Math.floor(this.clock.now() / 1000));
  }
}
