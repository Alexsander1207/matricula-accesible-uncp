import { describe, expect, it, vi } from 'vitest';
import { FaceSourceFailure, type FaceSource } from '../ports/FaceSource';
import type { Frame } from './calibration';
import { createCameraController, type FrameLoop } from './controller';

const NAMES = ['_neutral', 'jawOpen'];

/** Fuente falsa: entrega la lectura que la prueba ponga en `next`. */
function fakeSource(fail?: FaceSourceFailure) {
  const src = {
    next: null as Frame | null,
    head: { x: 0.5, y: 0.5 },
    closed: 0,
    stream: null,
    open: vi.fn(async () => {
      if (fail) throw fail;
    }),
    names: () => NAMES,
    read: () => (src.next ? { scores: src.next, head: src.head } : null),
    close: () => {
      src.closed++;
    },
  };
  return src satisfies FaceSource;
}

/** Bucle manual: cada `step(t)` es un cuadro de cámara. */
function manualLoop() {
  let cb: ((now: number) => void) | null = null;
  const loop: FrameLoop = {
    run: (fn) => {
      cb = fn;
      return () => {
        cb = null;
      };
    },
  };
  return { loop, step: (t: number) => cb?.(t), running: () => cb !== null };
}

describe('[ADR-22] controlador del pulsador por gesto', () => {
  it('convierte el gesto sostenido en una sola pulsación', async () => {
    const src = fakeSource();
    const { loop, step } = manualLoop();
    const c = createCameraController(src, loop);
    expect(await c.open()).toBe(true);
    expect(c.get().status).toBe('listo');
    const press = vi.fn();
    c.listen({ signal: 'jawOpen', on: 0.5, off: 0.2 }, press);
    for (let t = 0; t <= 600; t += 33) {
      src.next = [1, 0.8];
      step(t);
    }
    expect(press).toHaveBeenCalledTimes(1);
    src.next = [1, 0.05];
    step(700);
    for (let t = 1500; t <= 1800; t += 33) {
      src.next = [1, 0.8];
      step(t);
    }
    expect(press).toHaveBeenCalledTimes(2);
  });

  it('avisa «sin rostro» cuando la cámara deja de ver la cara y vuelve a «listo»', async () => {
    const src = fakeSource();
    const { loop, step } = manualLoop();
    const c = createCameraController(src, loop);
    await c.open();
    src.next = null;
    for (let i = 0; i < 25; i++) step(i * 33);
    expect(c.get().status).toBe('sin-rostro');
    src.next = [1, 0];
    step(1000);
    expect(c.get().status).toBe('listo');
  });

  it('si no hay permiso de cámara queda en error con el motivo y no lanza', async () => {
    const src = fakeSource(new FaceSourceFailure('permiso-denegado'));
    const c = createCameraController(src, manualLoop().loop);
    expect(await c.open()).toBe(false);
    expect(c.get()).toMatchObject({ status: 'error', error: 'permiso-denegado' });
  });

  it('graba lecturas para calibrar y cuenta los cuadros sin rostro', async () => {
    vi.useFakeTimers();
    const src = fakeSource();
    const { loop, step } = manualLoop();
    const c = createCameraController(src, loop);
    await c.open();
    const recording = c.record(100);
    src.next = [1, 0.1];
    step(1);
    step(2);
    src.next = null;
    step(3);
    vi.advanceTimersByTime(100);
    const r = await recording;
    vi.useRealTimers();
    expect(r.frames).toHaveLength(2);
    expect(r.missing).toBe(1);
  });

  it('al cerrar apaga la cámara y el bucle', async () => {
    const src = fakeSource();
    const m = manualLoop();
    const c = createCameraController(src, m.loop);
    await c.open();
    c.close();
    expect(src.closed).toBe(1);
    expect(m.running()).toBe(false);
    expect(c.get().status).toBe('apagado');
  });

  it('[ADR-24] reparte la posición de la cabeza y avisa sin rostro', async () => {
    const src = fakeSource();
    const { loop, step } = manualLoop();
    const c = createCameraController(src, loop);
    await c.open();
    const seen: Array<{ x: number; y: number } | null> = [];
    const stop = c.watchHead((h) => seen.push(h));
    src.next = [1, 0];
    src.head = { x: 0.4, y: 0.6 };
    step(0);
    src.next = null;
    step(33);
    stop();
    src.next = [1, 0];
    step(66);
    expect(seen).toEqual([{ x: 0.4, y: 0.6 }, null]);
  });
});
