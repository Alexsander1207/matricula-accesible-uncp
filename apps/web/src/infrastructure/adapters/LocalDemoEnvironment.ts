import { z } from 'zod';
import type { DemoEnvironment } from '../../application/ports';
import { StorageAdapter } from './StorageAdapter';

const PRESENTER_KEY = 'presentador';
const presenterFlag = z.literal(true);

/**
 * Modo presentador (ADR-21): VITE_PRESENTER_TOOLS=true o ?presentador=1,
 * que se recuerda en la pestaña; ?presentador=0 lo apaga.
 */
export class LocalDemoEnvironment implements DemoEnvironment {
  constructor(
    private readonly local = StorageAdapter.local(),
    private readonly session = StorageAdapter.session(),
  ) {}

  isPresenterMode(): boolean {
    if (import.meta.env.VITE_PRESENTER_TOOLS === 'true') return true;
    if (typeof window === 'undefined') return false;
    const flag = new URLSearchParams(window.location.search).get('presentador');
    if (flag === '1') this.session.write(PRESENTER_KEY, true);
    if (flag === '0') this.session.remove(PRESENTER_KEY);
    return this.session.read(PRESENTER_KEY, presenterFlag) === true;
  }

  /** Borra plan, matrículas, reserva, sesión y ajustes; el modo presentador sigue activo. */
  clearAllData(): void {
    const presenter = this.isPresenterMode();
    this.local.clear();
    this.session.clear();
    if (presenter) this.session.write(PRESENTER_KEY, true);
  }
}

