import { create } from 'zustand';
import {
  extendReservation, remainingMs, reservationStatus, startReservation,
  type Reservation, type ReservationStatus,
} from '../domain/reservation';
import { catalog } from '../infrastructure/catalog';
import { systemClock, type Clock } from './clock';
import { isPresenterMode } from './presenter';

const NORMAL_MS = 30 * 60 * 1000;

export function reservationDurationMs(): number {
  return isPresenterMode() ? catalog.reservationSeconds * 1000 : NORMAL_MS;
}
export const WARNING_MS = catalog.reservationWarningSeconds * 1000;

interface ReservationState {
  reservation: Reservation | null;
  status: ReservationStatus | 'none';
  remaining: number;
  clock: Clock;
  start: () => void;
  keep: () => void;
  stop: () => void;
  /** Recalcula el estado; lo llama el ticker de 1 s. */
  tick: () => ReservationStatus | 'none';
}

export const useReservationStore = create<ReservationState>((set, get) => ({
  reservation: null,
  status: 'none',
  remaining: 0,
  clock: systemClock,
  start: () => {
    if (get().reservation) return;
    const now = get().clock.now();
    const reservation = startReservation(now, reservationDurationMs());
    set({ reservation, status: 'active', remaining: remainingMs(reservation, now) });
  },
  keep: () => {
    const { reservation, clock } = get();
    if (!reservation) return;
    const now = clock.now();
    const next = extendReservation(reservation, now);
    set({ reservation: next, status: 'active', remaining: remainingMs(next, now) });
  },
  stop: () => set({ reservation: null, status: 'none', remaining: 0 }),
  tick: () => {
    const { reservation, clock } = get();
    if (!reservation) return 'none';
    const now = clock.now();
    const status = reservationStatus(reservation, now, WARNING_MS);
    set({ status, remaining: remainingMs(reservation, now) });
    return status;
  },
}));
