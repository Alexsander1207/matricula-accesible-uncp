/** Parte de la pantalla que avanza cada pulsación de «Subir» o «Bajar» (ADR-25). */
export const SCROLL_FRACTION = 0.75;

export type ScrollDirection = 'subir' | 'bajar';

export interface ScrollPosition {
  /** Desplazamiento actual (scrollY). */
  top: number;
  /** Alto visible de la ventana. */
  viewport: number;
  /** Alto total del documento. */
  height: number;
}

/** Margen para considerar que ya se llegó a un extremo (redondeo de subpíxeles). */
const EDGE = 2;

export function atTop(p: ScrollPosition): boolean {
  return p.top <= EDGE;
}

export function atBottom(p: ScrollPosition): boolean {
  return p.top + p.viewport >= p.height - EDGE;
}

/** Cuántos píxeles mover (con signo), sin pasarse de los extremos. 0 si ya está en el extremo. */
export function scrollDelta(direction: ScrollDirection, p: ScrollPosition): number {
  const step = Math.round(p.viewport * SCROLL_FRACTION);
  if (direction === 'subir') return p.top <= 0 ? 0 : -Math.min(step, p.top);
  return Math.min(step, Math.max(0, p.height - p.viewport - p.top));
}
