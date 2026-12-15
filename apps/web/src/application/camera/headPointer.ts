import type { HeadPoint } from '../ports/FaceSource';

/** Ganancia del puntero: cuánto se mueve en pantalla por cada grado de giro (ADR-24). */
export type PointerGain = 'baja' | 'media' | 'alta';

/** Calibración del puntero: la posición de la cabeza cuando la persona mira al centro. */
export interface PointerProfile {
  neutral: HeadPoint;
}

/** Escala base horizontal y vertical, tomada de Voz Propia (x×4, y×6), por nivel de ganancia. */
const BASE = { x: 4, y: 6 };
export const GAIN_FACTOR: Record<PointerGain, number> = { baja: 0.7, media: 1, alta: 1.5 };
/** Zona muerta alrededor del centro (fracción de la cara) para que el temblor no mueva el puntero. */
export const DEAD_ZONE = 0.012;
/** Peso del cuadro nuevo en el suavizado exponencial. */
export const SMOOTHING = 0.25;
/** Tiempo quieto sobre un control para pulsarlo. */
export const DWELL_MS = 1200;

/** Mediana de las posiciones grabadas mirando al centro; null si no hay suficientes. */
export function neutralFrom(points: readonly HeadPoint[], minPoints = 15): HeadPoint | null {
  if (points.length < minPoints) return null;
  const median = (v: number[]) => {
    const s = [...v].sort((a, b) => a - b);
    return s[Math.floor(s.length / 2)]!;
  };
  return { x: median(points.map((p) => p.x)), y: median(points.map((p) => p.y)) };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const dead = (d: number) => (Math.abs(d) <= DEAD_ZONE ? 0 : d - Math.sign(d) * DEAD_ZONE);

/**
 * Lleva la cabeza a una posición en pantalla (0 a 1 en cada eje). La imagen de la cámara no está
 * en espejo: girar la cabeza a la derecha de la persona baja x en la imagen, así que se invierte
 * para que el puntero vaya hacia donde ella gira.
 */
export function toScreen(head: HeadPoint, profile: PointerProfile, gain: PointerGain): HeadPoint {
  const k = GAIN_FACTOR[gain];
  const dx = dead(head.x - profile.neutral.x);
  const dy = dead(head.y - profile.neutral.y);
  return { x: clamp01(0.5 - dx * BASE.x * k), y: clamp01(0.5 + dy * BASE.y * k) };
}

export interface PointerFilter {
  /** Recibe un cuadro (null sin rostro) y devuelve la posición suavizada; sin rostro, se queda quieto. */
  update(target: HeadPoint | null): HeadPoint;
  reset(): void;
}

export function createPointerFilter(alpha = SMOOTHING): PointerFilter {
  let pos: HeadPoint = { x: 0.5, y: 0.5 };
  let first = true;
  return {
    update(target) {
      if (!target) return pos;
      if (first) {
        pos = target;
        first = false;
        return pos;
      }
      pos = { x: pos.x + (target.x - pos.x) * alpha, y: pos.y + (target.y - pos.y) * alpha };
      return pos;
    },
    reset() {
      first = true;
      pos = { x: 0.5, y: 0.5 };
    },
  };
}

export interface DwellState {
  /** 0 a 1: cuánto falta para pulsar el control actual. */
  progress: number;
  /** true solo en el cuadro en que se cumple la permanencia. */
  fire: boolean;
}

export interface DwellDetector {
  /** `target` identifica el control bajo el puntero (null si no hay ninguno). */
  update(target: unknown, now: number): DwellState;
  reset(): void;
}

/**
 * Clic por permanencia: pulsa una sola vez cuando el puntero queda `ms` sobre el mismo control.
 * Para volver a pulsarlo hay que salir y entrar de nuevo (evita pulsaciones repetidas).
 */
export function createDwellDetector(ms = DWELL_MS): DwellDetector {
  let current: unknown = null;
  let since = 0;
  let done = false;
  return {
    update(target, now) {
      if (target !== current) {
        current = target;
        since = now;
        done = false;
      }
      if (current === null || done) return { progress: done ? 1 : 0, fire: false };
      const progress = Math.min(1, (now - since) / ms);
      if (progress >= 1) {
        done = true;
        return { progress: 1, fire: true };
      }
      return { progress, fire: false };
    },
    reset() {
      current = null;
      done = false;
    },
  };
}
