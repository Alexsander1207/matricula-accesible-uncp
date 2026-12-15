/**
 * Calibración del gesto (ADR-22). Lógica pura: recibe las señales faciales que entrega el
 * adaptador de cámara (blendshapes de MediaPipe, 0 a 1) y elige la que mejor separa el gesto
 * de la persona de su postura en reposo. Misma idea que Voz Propia (el gesto es de cada
 * persona y se aprende en su equipo), con un umbral por señal en lugar de una red pequeña:
 * se explica en una línea, se prueba sin cámara y no necesita entrenar en el navegador.
 */

/** Una lectura de la cámara: puntaje de cada señal facial, en el orden de `names`. */
export type Frame = readonly number[];

export interface GestureProfile {
  /** Nombre de la señal elegida (por ejemplo `jawOpen`). */
  signal: string;
  /** Umbral para contar el gesto (sube). */
  on: number;
  /** Umbral para soltarlo (baja). Menor que `on`: histéresis, no dispara dos veces. */
  off: number;
}

export type CalibrationResult =
  | { ok: true; profile: GestureProfile; separation: number }
  | { ok: false; reason: 'sin-rostro' | 'poco-claro' };

/** Señales que no sirven como gesto voluntario. */
const IGNORED = new Set(['_neutral']);
/** Diferencia mínima entre gesto y reposo para aceptar la calibración. */
export const MIN_SEPARATION = 0.15;
/** Lecturas mínimas por fase (la cámara entrega unas 15 a 30 por segundo). */
export const MIN_FRAMES = 8;

/** Percentil p (0 a 1) de una lista de números. */
export function percentile(values: readonly number[], p: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const i = Math.min(sorted.length - 1, Math.max(0, Math.round(p * (sorted.length - 1))));
  return sorted[i]!;
}

/**
 * @param names nombres de las señales, en el orden de cada Frame.
 * @param rest lecturas en reposo (incluye parpadear y mirar la pantalla: eso NO es el gesto).
 * @param reps una lista de lecturas por cada repetición del gesto.
 */
export function calibrate(names: readonly string[], rest: readonly Frame[], reps: readonly (readonly Frame[])[]): CalibrationResult {
  if (rest.length < MIN_FRAMES || reps.length === 0 || reps.some((r) => r.length < 3)) return { ok: false, reason: 'sin-rostro' };

  let best: { index: number; separation: number; restHigh: number; peak: number } | null = null;
  names.forEach((name, index) => {
    if (IGNORED.has(name)) return;
    const restHigh = percentile(rest.map((f) => f[index] ?? 0), 0.98);
    // Cada repetición aporta su pico (p90, para no depender de un solo cuadro).
    const peaks = reps.map((rep) => percentile(rep.map((f) => f[index] ?? 0), 0.9));
    // La repetición más floja manda: el gesto tiene que verse en todas.
    const weakest = Math.min(...peaks);
    const separation = weakest - restHigh;
    if (!best || separation > best.separation) best = { index, separation, restHigh, peak: percentile(peaks, 0.5) };
  });

  const chosen = best as { index: number; separation: number; restHigh: number; peak: number } | null;
  if (!chosen || chosen.separation < MIN_SEPARATION) return { ok: false, reason: 'poco-claro' };
  const gap = chosen.peak - chosen.restHigh;
  return {
    ok: true,
    separation: chosen.separation,
    profile: {
      signal: names[chosen.index]!,
      on: round(chosen.restHigh + gap * 0.5),
      off: round(chosen.restHigh + gap * 0.2),
    },
  };
}

const round = (n: number) => Math.round(n * 1000) / 1000;

/** Nombre del gesto en palabras para la persona (las señales más comunes). */
const LABELS: Record<string, string> = {
  jawOpen: 'abrir la boca',
  mouthSmileLeft: 'sonreír',
  mouthSmileRight: 'sonreír',
  mouthPucker: 'fruncir los labios',
  mouthFunnel: 'hacer una «o» con la boca',
  browInnerUp: 'levantar las cejas',
  browOuterUpLeft: 'levantar la ceja izquierda',
  browOuterUpRight: 'levantar la ceja derecha',
  browDownLeft: 'fruncir el ceño',
  browDownRight: 'fruncir el ceño',
  eyeBlinkLeft: 'cerrar el ojo izquierdo',
  eyeBlinkRight: 'cerrar el ojo derecho',
  eyeSquintLeft: 'entrecerrar los ojos',
  eyeSquintRight: 'entrecerrar los ojos',
  cheekPuff: 'inflar las mejillas',
  mouthLeft: 'mover la boca a un lado',
  mouthRight: 'mover la boca a un lado',
  jawLeft: 'mover la mandíbula a un lado',
  jawRight: 'mover la mandíbula a un lado',
  mouthRollLower: 'meter los labios',
  mouthRollUpper: 'meter los labios',
  noseSneerLeft: 'arrugar la nariz',
  noseSneerRight: 'arrugar la nariz',
};

export function gestureLabel(signal: string): string {
  return LABELS[signal] ?? 'tu gesto';
}
