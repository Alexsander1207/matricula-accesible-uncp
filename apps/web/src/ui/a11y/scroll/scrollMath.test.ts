import { describe, expect, it } from 'vitest';
import { atBottom, atTop, scrollDelta } from './scrollMath';

describe('desplazamiento sin manos (ADR-25)', () => {
  const page = { viewport: 800, height: 3000 };

  it('baja tres cuartos de pantalla', () => {
    expect(scrollDelta('bajar', { ...page, top: 0 })).toBe(600);
  });

  it('no se pasa del final ni del inicio', () => {
    expect(scrollDelta('bajar', { ...page, top: 2000 })).toBe(200);
    expect(scrollDelta('subir', { ...page, top: 100 })).toBe(-100);
  });

  it('en los extremos no mueve y lo reconoce', () => {
    expect(scrollDelta('subir', { ...page, top: 0 })).toBe(0);
    expect(scrollDelta('bajar', { ...page, top: 2200 })).toBe(0);
    expect(atTop({ ...page, top: 1 })).toBe(true);
    expect(atBottom({ ...page, top: 2199 })).toBe(true);
    expect(atBottom({ ...page, top: 1000 })).toBe(false);
  });

  it('una página que entra entera está en ambos extremos', () => {
    const short = { top: 0, viewport: 800, height: 700 };
    expect(atTop(short) && atBottom(short)).toBe(true);
  });
});
