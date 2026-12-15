import { describe, expect, it, vi } from 'vitest';
import { FaceSourceFailure, type FaceSource } from '../ports/FaceSource';
import { createCameraController, type FrameLoop } from './controller';
import { train, type Frame } from './gestureModel';

let seed = 5;
const noise = () => ((seed = (seed * 48271) % 2147483647) / 2147483647 - 0.5) * 0.04;
const frame = (shift: Record<number, number> = {}): Frame => Array.from({ length: 55 }, (_, i) => 0.2 + (shift[i] ?? 0) + noise());
const many = (n: number, shift: Record<number, number> = {}) => Array.from({ length: n }, () => frame(shift));
const GESTURE = { 25: 0.5 };
const model = train(many(200), many(100, GESTURE));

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
    names: () => Array.from({ length: 55 }, (_, i) => `s${i}`),
    read: () => (src.next ? { features: src.next, head: src.head, framing: 'ok' as const } : null),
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

/** Pasa `ms` de cámara a 30 cuadros por segundo con la cara en reposo o haciendo el gesto. */
function feed(src: ReturnType<typeof fakeSource>, step: (t: number) => void, from: number, ms: number, what: 'reposo' | 'gesto' | 'sin-cara') {
  let t = from;
  for (; t < from + ms; t += 33) {
    src.next = what === 'sin-cara' ? null : frame(what === 'gesto' ? GESTURE : {});
    step(t);
  }
  return t;
}

async function listening() {
  const src = fakeSource();
  const { loop, step } = manualLoop();
  const c = createCameraController(src, loop);
  await c.open();
  const press = vi.fn();
  const pause = vi.fn();
  c.listen(model, press, pause);
  expect(c.get().status).toBe('ajustando');
  const t = feed(src, step, 0, 2000, 'reposo'); // toma la postura de hoy
  expect(c.get().status).toBe('listo');
  return { src, step, c, press, pause, t };
}

describe('[ADR-22] controlador del pulsador por gesto', () => {
  it('un gesto corto es una sola pulsación; un tic no cuenta', async () => {
    const { src, step, press, t } = await listening();
    let now = feed(src, step, t, 100, 'gesto'); // tic de 100 ms
    now = feed(src, step, now, 800, 'reposo');
    expect(press).not.toHaveBeenCalled();
    now = feed(src, step, now, 600, 'gesto');
    feed(src, step, now, 800, 'reposo');
    expect(press).toHaveBeenCalledTimes(1);
  });

  it('mantener el gesto 2 s pone en pausa y no elige; mantenerlo otra vez reanuda', async () => {
    const { src, step, c, press, pause, t } = await listening();
    let now = feed(src, step, t, 2600, 'gesto');
    now = feed(src, step, now, 800, 'reposo');
    expect(pause).toHaveBeenLastCalledWith(true);
    expect(c.get().paused).toBe(true);
    now = feed(src, step, now, 600, 'gesto');
    now = feed(src, step, now, 800, 'reposo');
    expect(press).not.toHaveBeenCalled();
    now = feed(src, step, now, 2600, 'gesto');
    feed(src, step, now, 800, 'reposo');
    expect(pause).toHaveBeenLastCalledWith(false);
  });

  it('perder la cara 3 cuadros a mitad del gesto no lo corta', async () => {
    const { src, step, press, t } = await listening();
    let now = feed(src, step, t, 330, 'gesto');
    now = feed(src, step, now, 99, 'sin-cara');
    now = feed(src, step, now, 300, 'gesto');
    feed(src, step, now, 800, 'reposo');
    expect(press).toHaveBeenCalledTimes(1);
  });

  it('avisa «sin rostro» cuando la cámara deja de ver la cara y vuelve a «listo»', async () => {
    const { src, step, c, t } = await listening();
    const now = feed(src, step, t, 1000, 'sin-cara');
    expect(c.get().status).toBe('sin-rostro');
    feed(src, step, now, 100, 'reposo');
    expect(c.get().status).toBe('listo');
  });

  it('si no hay permiso de cámara queda en error con el motivo y no lanza', async () => {
    const src = fakeSource(new FaceSourceFailure('permiso-denegado'));
    const c = createCameraController(src, manualLoop().loop);
    expect(await c.open()).toBe(false);
    expect(c.get()).toMatchObject({ status: 'error', error: 'permiso-denegado' });
  });

  it('reparte cada cuadro a la calibración', async () => {
    const src = fakeSource();
    const { loop, step } = manualLoop();
    const c = createCameraController(src, loop);
    await c.open();
    const seen: unknown[] = [];
    const stop = c.watch((r) => seen.push(r ? 'cara' : null));
    feed(src, step, 0, 66, 'reposo');
    feed(src, step, 66, 33, 'sin-cara');
    stop();
    feed(src, step, 99, 33, 'reposo');
    expect(seen).toEqual(['cara', 'cara', null]);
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
    src.next = frame();
    src.head = { x: 0.4, y: 0.6 };
    step(0);
    src.next = null;
    step(33);
    stop();
    src.next = frame();
    step(66);
    expect(seen).toEqual([{ x: 0.4, y: 0.6 }, null]);
  });
});
