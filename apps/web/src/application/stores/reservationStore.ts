import { create } from 'zustand';
import type { ReservationStatus } from '../../domain/reservation';
import { services } from '../container';
import type { ReservationSnapshot } from '../use-cases';

interface ReservationState extends ReservationSnapshot {
  start: () => void;
  keep: () => void;
  stop: () => void;
  /** Recalcula el estado; lo llama el ticker de 1 s. */
  tick: () => ReservationStatus | 'none';
}

/** Almacén de la reserva: refleja el estado para la UI; las reglas viven en ReservationService. */
export const useReservationStore = create<ReservationState>((set, get) => ({
  ...services().reservation.restore(),
  start: () => set(services().reservation.start(get().reservation)),
  keep: () => set(services().reservation.keep(get().reservation)),
  stop: () => set(services().reservation.stop()),
  tick: () => {
    const next = services().reservation.tick(get().reservation);
    set(next);
    return next.status;
  },
}));

export const reservationWarningMs = () => services().reservation.warningMs;
