/**
 * Contrato público del motor de barrido (docs/02-diseno/03-especificacion-barrido.md).
 * ESTADO: esqueleto. La máquina de estados, el árbol DOM, el filtro de teclas y el
 * resaltado se implementan en el siguiente paso; por ahora la API existe y no barre.
 */
export type ScanStatus = 'off' | 'scanning' | 'paused' | 'manual';

export interface ScanState {
  status: ScanStatus;
  intervalSeconds: number;
}

export interface ScanEngineOptions {
  root?: HTMLElement;
  interval: number;
  reposeMs?: number;
  announce: (message: string, politeness?: 'polite' | 'assertive') => void;
}

export interface ScanEngine {
  enable(): void;
  disable(reason?: string): void;
  setInterval(seconds: number): void;
  getState(): ScanState;
  subscribe(listener: (state: ScanState) => void): () => void;
  destroy(): void;
}

export const MIN_INTERVAL = 0.5;
export const MAX_INTERVAL = 6;
export const INTERVAL_STEP = 0.25;

export function clampInterval(seconds: number): number {
  const stepped = Math.round(seconds / INTERVAL_STEP) * INTERVAL_STEP;
  return Math.min(MAX_INTERVAL, Math.max(MIN_INTERVAL, stepped));
}

export function createScanEngine(options: ScanEngineOptions): ScanEngine {
  let state: ScanState = { status: 'off', intervalSeconds: clampInterval(options.interval) };
  const listeners = new Set<(s: ScanState) => void>();
  const emit = () => listeners.forEach((l) => l(state));
  return {
    enable() {
      state = { ...state, status: 'scanning' };
      emit();
    },
    disable() {
      state = { ...state, status: 'off' };
      emit();
      options.announce('Barrido desactivado. Pulsa Espacio 3 veces para volver a activarlo.');
    },
    setInterval(seconds) {
      state = { ...state, intervalSeconds: clampInterval(seconds) };
      emit();
    },
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    destroy() {
      listeners.clear();
    },
  };
}
