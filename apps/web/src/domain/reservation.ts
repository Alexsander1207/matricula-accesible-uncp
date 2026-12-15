/**
 * Reserva temporal de vacantes (ADR-12). Se guarda un instante absoluto de vencimiento
 * para no acumular errores del temporizador; el reloj se inyecta (puerto Clock).
 */
export interface Reservation {
  expiresAt: number;
  durationMs: number;
}

export type ReservationStatus = 'active' | 'warning' | 'expired';

export function startReservation(nowMs: number, durationMs: number): Reservation {
  return { expiresAt: nowMs + durationMs, durationMs };
}

export function remainingMs(r: Reservation, nowMs: number): number {
  return Math.max(0, r.expiresAt - nowMs);
}

export function reservationStatus(r: Reservation, nowMs: number, warningMs: number): ReservationStatus {
  const left = remainingMs(r, nowMs);
  if (left === 0) return 'expired';
  return left <= warningMs ? 'warning' : 'active';
}

/** Mantener la reserva: vuelve a contar el plazo completo desde ahora. */
export function extendReservation(r: Reservation, nowMs: number): Reservation {
  return { ...r, expiresAt: nowMs + r.durationMs };
}

/** «1:05», «0:09». */
export function formatRemaining(ms: number): string {
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}
