import { z } from 'zod';
import type { ReservationRepository } from '../../application/ports';
import type { Reservation } from '../../domain/reservation';
import { StorageAdapter } from './StorageAdapter';

const KEY = 'reserva';
const schema = z.object({ expiresAt: z.number(), durationMs: z.number().positive() });

/** La reserva vive en sessionStorage: dura lo que dura la pestaña (ADR-12). */
export class LocalReservationRepository implements ReservationRepository {
  constructor(private readonly storage = StorageAdapter.session()) {}

  load(): Reservation | undefined {
    return this.storage.read(KEY, schema);
  }

  save(reservation: Reservation | null): void {
    if (reservation) this.storage.write(KEY, reservation);
    else this.storage.remove(KEY);
  }
}
