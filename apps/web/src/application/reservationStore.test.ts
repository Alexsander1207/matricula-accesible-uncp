import { beforeEach, describe, expect, it } from 'vitest';
import { useReservationStore, WARNING_MS } from './reservationStore';

let now = 0;
const fakeClock = { now: () => now };

describe('[RF-RES-02] servicio de reserva con reloj falso', () => {
  beforeEach(() => {
    now = 0;
    useReservationStore.setState({ reservation: null, status: 'none', remaining: 0, clock: fakeClock });
  });

  it('inicia una reserva de 30 min fuera del modo presentador', () => {
    useReservationStore.getState().start();
    expect(useReservationStore.getState().remaining).toBe(30 * 60 * 1000);
  });
  it('pasa a aviso y luego vence según el reloj', () => {
    const s = useReservationStore.getState();
    s.start();
    now = 30 * 60 * 1000 - WARNING_MS;
    expect(s.tick()).toBe('warning');
    now = 30 * 60 * 1000;
    expect(s.tick()).toBe('expired');
  });
  it('mantener la reserva durante el aviso la reactiva', () => {
    const s = useReservationStore.getState();
    s.start();
    now = 30 * 60 * 1000 - 1000;
    s.tick();
    s.keep();
    expect(useReservationStore.getState().status).toBe('active');
    expect(useReservationStore.getState().remaining).toBe(30 * 60 * 1000);
  });
  it('iniciar dos veces no reinicia el plazo', () => {
    const s = useReservationStore.getState();
    s.start();
    now = 5000;
    s.start();
    expect(s.tick()).toBe('active');
    expect(useReservationStore.getState().remaining).toBe(30 * 60 * 1000 - 5000);
  });
});
