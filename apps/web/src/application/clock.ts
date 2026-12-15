/** Puerto Clock (ADR-12): permite usar reloj falso en pruebas. */
export interface Clock {
  now(): number;
}
export const systemClock: Clock = { now: () => Date.now() };
