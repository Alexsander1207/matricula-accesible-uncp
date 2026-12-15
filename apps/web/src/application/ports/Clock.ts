/** Puerto Clock (ADR-12): permite un reloj falso en las pruebas de la reserva. */
export interface Clock {
  now(): number;
}
