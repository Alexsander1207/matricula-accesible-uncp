import { describe, expect, it } from 'vitest';
import { extendReservation, formatRemaining, remainingMs, reservationStatus, startReservation } from './reservation';

const SEC = 1000;

describe('[RF-RES-01] reserva temporal de vacantes', () => {
  const r = startReservation(0, 90 * SEC);
  it('empieza activa con el plazo completo', () => {
    expect(remainingMs(r, 0)).toBe(90 * SEC);
    expect(reservationStatus(r, 0, 60 * SEC)).toBe('active');
  });
  it('avisa cuando quedan 60 s', () => expect(reservationStatus(r, 30 * SEC, 60 * SEC)).toBe('warning'));
  it('sigue activa un instante antes del aviso', () => expect(reservationStatus(r, 30 * SEC - 1, 60 * SEC)).toBe('active'));
  it('vence al llegar a 0', () => expect(reservationStatus(r, 90 * SEC, 60 * SEC)).toBe('expired'));
  it('nunca devuelve tiempo negativo', () => expect(remainingMs(r, 200 * SEC)).toBe(0));
  it('mantener la reserva reinicia el plazo desde ahora', () => {
    const kept = extendReservation(r, 70 * SEC);
    expect(remainingMs(kept, 70 * SEC)).toBe(90 * SEC);
    expect(reservationStatus(kept, 70 * SEC, 60 * SEC)).toBe('active');
  });
  it('formatea minutos y segundos', () => {
    expect(formatRemaining(65 * SEC)).toBe('1:05');
    expect(formatRemaining(9 * SEC)).toBe('0:09');
    expect(formatRemaining(30 * 60 * SEC)).toBe('30:00');
  });
});
