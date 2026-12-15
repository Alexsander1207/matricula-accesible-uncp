import {
  extendReservation, remainingMs, reservationStatus, startReservation,
  type Reservation, type ReservationStatus,
} from '../../domain/reservation';
import type { Clock, ReservationRepository } from '../ports';

export interface ReservationSnapshot {
  reservation: Reservation | null;
  status: ReservationStatus | 'none';
  remaining: number;
}

const NONE: ReservationSnapshot = { reservation: null, status: 'none', remaining: 0 };

/**
 * Reserva temporal de cupo (RF-MAT-08…10, ADR-12). Guarda el vencimiento absoluto
 * para que sobreviva a una recarga; el plazo se renueva con cada acción del estudiante.
 */
export class ReservationService {
  constructor(
    private readonly clock: Clock,
    private readonly repository: ReservationRepository,
    private readonly durationMs: () => number,
    readonly warningMs: number,
  ) {}

  restore(): ReservationSnapshot {
    const saved = this.repository.load();
    return saved ? this.snapshot(saved) : NONE;
  }

  /** Inicia la reserva; si ya existe, no reinicia el plazo. */
  start(current: Reservation | null): ReservationSnapshot {
    if (current) return this.snapshot(current);
    const reservation = startReservation(this.clock.now(), this.durationMs());
    this.repository.save(reservation);
    return this.snapshot(reservation);
  }

  /** «Mantener mi reserva» (RF-MAT-09): vuelve a contar el plazo completo. */
  keep(current: Reservation | null): ReservationSnapshot {
    if (!current) return NONE;
    const next = extendReservation(current, this.clock.now());
    this.repository.save(next);
    return this.snapshot(next);
  }

  tick(current: Reservation | null): ReservationSnapshot {
    return current ? this.snapshot(current) : NONE;
  }

  stop(): ReservationSnapshot {
    this.repository.save(null);
    return NONE;
  }

  private snapshot(reservation: Reservation): ReservationSnapshot {
    const now = this.clock.now();
    return {
      reservation,
      status: reservationStatus(reservation, now, this.warningMs),
      remaining: remainingMs(reservation, now),
    };
  }
}
