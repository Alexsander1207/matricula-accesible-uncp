import { describe, expect, it } from 'vitest';
import { calibrate, createSwitchDetector, gestureLabel, percentile } from './index';

const NAMES = ['_neutral', 'eyeBlinkLeft', 'jawOpen', 'browInnerUp'];
/** Lectura con los valores dados (el resto en 0). */
const f = (blink = 0, jaw = 0, brow = 0) => [1, blink, jaw, brow];
const many = <T,>(n: number, make: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => make(i));

describe('calibrate', () => {
  it('elige la señal que separa el gesto del reposo, aunque haya parpadeos en reposo', () => {
    const rest = many(40, (i) => f(i % 10 === 0 ? 0.9 : 0.05, 0.03 + (i % 3) * 0.01, 0.1));
    const reps = many(3, () => many(20, (i) => f(0.05, i > 5 ? 0.7 : 0.1, 0.12)));
    const r = calibrate(NAMES, rest, reps);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.profile.signal).toBe('jawOpen');
    expect(r.profile.on).toBeGreaterThan(r.profile.off);
    expect(r.profile.off).toBeGreaterThan(0.05);
    expect(r.profile.on).toBeLessThan(0.7);
    expect(gestureLabel(r.profile.signal)).toBe('abrir la boca');
  });

  it('rechaza un gesto que no se distingue del reposo', () => {
    const rest = many(40, () => f(0.1, 0.2, 0.1));
    const reps = many(3, () => many(20, () => f(0.1, 0.25, 0.12)));
    expect(calibrate(NAMES, rest, reps)).toEqual({ ok: false, reason: 'poco-claro' });
  });

  it('exige que el gesto aparezca en todas las repeticiones', () => {
    const rest = many(40, () => f(0.05, 0.05, 0.05));
    const reps = [many(20, () => f(0, 0.8, 0)), many(20, () => f(0, 0.8, 0)), many(20, () => f(0, 0.06, 0))];
    expect(calibrate(NAMES, rest, reps).ok).toBe(false);
  });

  it('sin suficientes lecturas (no se vio el rostro) no calibra', () => {
    expect(calibrate(NAMES, many(3, () => f()), [many(20, () => f(0, 0.8))])).toEqual({ ok: false, reason: 'sin-rostro' });
  });

  it('percentile ordena sin mutar', () => {
    const v = [3, 1, 2];
    expect(percentile(v, 0.5)).toBe(2);
    expect(v).toEqual([3, 1, 2]);
    expect(percentile([], 0.5)).toBe(0);
  });
});

describe('createSwitchDetector', () => {
  const profile = { signal: 'jawOpen', on: 0.4, off: 0.2 };

  it('cuenta una pulsación solo si el gesto se sostiene', () => {
    const d = createSwitchDetector(NAMES, profile, { holdMs: 100 });
    expect(d.update(f(0, 0.6), 0)).toBe(false);
    expect(d.update(f(0, 0.6), 50)).toBe(false);
    expect(d.update(f(0, 0.6), 120)).toBe(true);
    expect(d.level()).toBeCloseTo(0.6);
  });

  it('un tic corto no cuenta', () => {
    const d = createSwitchDetector(NAMES, profile, { holdMs: 100 });
    d.update(f(0, 0.6), 0);
    expect(d.update(f(0, 0.1), 40)).toBe(false);
    expect(d.update(f(0, 0.6), 60)).toBe(false);
    expect(d.update(f(0, 0.6), 120)).toBe(false);
  });

  it('mantener el gesto no repite la pulsación (histéresis) y hay tiempo refractario', () => {
    const d = createSwitchDetector(NAMES, profile, { holdMs: 0, refractoryMs: 500 });
    expect(d.update(f(0, 0.6), 0)).toBe(true);
    expect(d.update(f(0, 0.6), 1000)).toBe(false);
    expect(d.update(f(0, 0.3), 1100)).toBe(false); // entre off y on: sigue sostenido
    expect(d.update(f(0, 0.1), 1200)).toBe(false); // suelta
    expect(d.update(f(0, 0.6), 1300)).toBe(true);
    d.update(f(0, 0.1), 1350);
    expect(d.update(f(0, 0.6), 1400)).toBe(false); // refractario: < 500 ms
  });

  it('sin rostro suelta todo', () => {
    const d = createSwitchDetector(NAMES, profile, { holdMs: 100 });
    d.update(f(0, 0.6), 0);
    d.update(null, 60);
    expect(d.update(f(0, 0.6), 120)).toBe(false);
    expect(d.level()).toBeCloseTo(0.6);
  });
});
