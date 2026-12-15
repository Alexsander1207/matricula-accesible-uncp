import type { Frame, GestureProfile } from './calibration';

/**
 * Detector del gesto (ADR-22): convierte las lecturas de la cámara en pulsaciones, igual que
 * un pulsador físico entrega «pulsé». Antirrebote en tres capas:
 * - sostener: la señal debe pasar `on` durante `holdMs` (un tic no cuenta);
 * - histéresis: después de contar, debe bajar de `off` antes de poder contar otra vez;
 * - refractario: entre dos pulsaciones pasan al menos `refractoryMs`.
 * Sin rostro en cámara se suelta todo, para no disparar al volver a encuadrarse.
 */
export interface SwitchDetectorOptions {
  holdMs?: number;
  refractoryMs?: number;
}

export interface SwitchDetector {
  /** Devuelve true en el instante de una pulsación. `frame` null = no se ve el rostro. */
  update(frame: Frame | null, now: number): boolean;
  /** Valor actual de la señal (0 a 1), para el indicador visual. */
  level(): number;
  reset(): void;
}

export function createSwitchDetector(names: readonly string[], profile: GestureProfile, options: SwitchDetectorOptions = {}): SwitchDetector {
  const holdMs = options.holdMs ?? 120;
  const refractoryMs = options.refractoryMs ?? 700;
  const index = names.indexOf(profile.signal);
  let aboveSince: number | null = null;
  let latched = false;
  let lastPress = -Infinity;
  let value = 0;

  const reset = () => {
    aboveSince = null;
    latched = false;
    value = 0;
  };

  return {
    update(frame, now) {
      if (!frame || index < 0) {
        reset();
        return false;
      }
      value = frame[index] ?? 0;
      if (latched) {
        if (value < profile.off) latched = false;
        return false;
      }
      if (value < profile.on) {
        aboveSince = null;
        return false;
      }
      aboveSince ??= now;
      if (now - aboveSince < holdMs || now - lastPress < refractoryMs) return false;
      latched = true;
      aboveSince = null;
      lastPress = now;
      return true;
    },
    level: () => value,
    reset,
  };
}
