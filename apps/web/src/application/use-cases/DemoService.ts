import type { DemoEnvironment } from '../ports';

const NORMAL_RESERVATION_MS = 30 * 60 * 1000;

/** Herramientas de la demo (RF-DEM-*, ADR-21): tiempos acelerados y restablecer datos. */
export class DemoService {
  constructor(private readonly environment: DemoEnvironment, private readonly presenterReservationSeconds: number) {}

  isPresenterMode(): boolean {
    return this.environment.isPresenterMode();
  }

  /** 30 min en uso normal (S-03); acelerado en modo presentador (RF-DEM-06). */
  reservationDurationMs(): number {
    return this.isPresenterMode() ? this.presenterReservationSeconds * 1000 : NORMAL_RESERVATION_MS;
  }

  resetAll(): void {
    this.environment.clearAllData();
  }
}
