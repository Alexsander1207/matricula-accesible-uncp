import { describe, expect, it } from 'vitest';
import { createDwellDetector, createPointerFilter, neutralFrom, toScreen } from './headPointer';

const profile = { neutral: { x: 0.5, y: 0.5 } };

describe('[ADR-24] puntero con la cabeza', () => {
  it('mirando al centro deja el puntero al centro, también con un temblor pequeño', () => {
    expect(toScreen({ x: 0.5, y: 0.5 }, profile, 'media')).toEqual({ x: 0.5, y: 0.5 });
    expect(toScreen({ x: 0.505, y: 0.495 }, profile, 'media')).toEqual({ x: 0.5, y: 0.5 });
  });

  it('girar a la derecha de la persona (x baja en la imagen) lleva el puntero a la derecha', () => {
    const p = toScreen({ x: 0.45, y: 0.5 }, profile, 'media');
    expect(p.x).toBeGreaterThan(0.6);
    expect(p.y).toBe(0.5);
  });

  it('bajar la cabeza baja el puntero y la ganancia alta llega antes al borde', () => {
    expect(toScreen({ x: 0.5, y: 0.55 }, profile, 'media').y).toBeGreaterThan(0.7);
    const media = toScreen({ x: 0.44, y: 0.5 }, profile, 'media').x;
    const alta = toScreen({ x: 0.44, y: 0.5 }, profile, 'alta').x;
    expect(alta).toBeGreaterThan(media);
    expect(toScreen({ x: 0.1, y: 0.9 }, profile, 'alta')).toEqual({ x: 1, y: 1 });
  });

  it('la posición neutra es la mediana y pide suficientes cuadros', () => {
    const pts = Array.from({ length: 20 }, (_, i) => ({ x: 0.5 + (i === 0 ? 0.3 : 0), y: 0.45 }));
    expect(neutralFrom(pts)).toEqual({ x: 0.5, y: 0.45 });
    expect(neutralFrom(pts.slice(0, 5))).toBeNull();
  });

  it('el suavizado acerca el puntero poco a poco y sin rostro se queda quieto', () => {
    const f = createPointerFilter(0.5);
    expect(f.update({ x: 0, y: 0 })).toEqual({ x: 0, y: 0 });
    expect(f.update({ x: 1, y: 1 })).toEqual({ x: 0.5, y: 0.5 });
    expect(f.update(null)).toEqual({ x: 0.5, y: 0.5 });
  });

  it('pulsa una sola vez tras 1,2 s quieto y vuelve a pulsar solo al salir y entrar', () => {
    const d = createDwellDetector(1200);
    const a = {};
    expect(d.update(a, 0)).toEqual({ progress: 0, fire: false });
    expect(d.update(a, 600).progress).toBeCloseTo(0.5);
    expect(d.update(a, 1200)).toEqual({ progress: 1, fire: true });
    expect(d.update(a, 2000).fire).toBe(false);
    d.update(null, 2100);
    d.update(a, 2200);
    expect(d.update(a, 3400).fire).toBe(true);
  });

  it('cambiar de control reinicia la cuenta', () => {
    const d = createDwellDetector(1000);
    d.update('a', 0);
    d.update('b', 900);
    expect(d.update('b', 1500).fire).toBe(false);
    expect(d.update('b', 1900).fire).toBe(true);
  });
});
