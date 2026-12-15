import { describe, expect, it } from 'vitest';
import { accepts, describeMovement, evaluate, framing, predict, recentre, stepSwitch, SWITCH_START, train, type Frame } from './gestureModel';

// Señales sintéticas de la cara: 55 valores con ruido; un gesto mueve unos pocos.
let seed = 1;
const noise = () => ((seed = (seed * 48271) % 2147483647) / 2147483647 - 0.5) * 0.04;
const frames = (count: number, shift: Record<number, number> = {}): Frame[] =>
  Array.from({ length: count }, () => Array.from({ length: 55 }, (_, i) => 0.2 + (shift[i] ?? 0) + noise()));
const reps = (shift: Record<number, number>) => Array.from({ length: 5 }, () => frames(20, shift));

function run(samples: [number, number][]) {
  let state = SWITCH_START;
  const events: string[] = [];
  for (const [time, p] of samples) {
    const step = stepSwitch(state, p, time);
    state = step.state;
    if (step.event) events.push(step.event);
  }
  return events;
}

describe('[ADR-22] red del gesto (RF-BAR-39)', () => {
  it('aprende un movimiento y reconoce repeticiones que nunca vio', () => {
    const result = evaluate(frames(200), reps({ 3: 0.4, 4: 0.3 }));
    expect(result.detected).toBe(5);
    expect(result.falseRate).toBeLessThan(0.02);
    expect(accepts(result)).toBe(true);
  });

  it('aprende un movimiento muy pequeño', () => {
    const result = evaluate(frames(200), reps({ 10: 0.12 }));
    expect(result.detected).toBeGreaterThanOrEqual(4);
    expect(result.falseRate).toBeLessThan(0.05);
  });

  it('rechaza un «gesto» que se parece al reposo', () => {
    expect(accepts(evaluate(frames(200), reps({})))).toBe(false);
  });

  it('sigue la deriva de la postura solo en reposo', () => {
    const model = train(frames(60), frames(60, { 3: 0.4 }));
    const drifted = frames(1, { 0: 0.03 })[0]!;
    expect(recentre(model, drifted, predict(model, drifted)).baseline[0]).not.toBe(model.baseline[0]);
    expect(recentre(model, drifted, 0.9)).toBe(model);
  });

  it('reconoce el gesto aunque la persona lo haga más chico por cansancio', () => {
    const model = train(frames(200), frames(100, { 3: 0.4, 4: 0.3 }));
    const tired = frames(20, { 3: 0.2, 4: 0.15 }); // la mitad del movimiento grabado
    expect(tired.filter((x) => predict(model, x) > 0.8).length).toBeGreaterThanOrEqual(18);
  });

  it('ignora movimientos que no son el gesto (hablar, mirar)', () => {
    const model = train(frames(200), frames(100, { 3: 0.4, 4: 0.3 }));
    expect([...model.keep].sort()).toEqual([3, 4]);
    for (const other of frames(20, { 20: 0.6, 30: 0.5 })) expect(predict(model, other)).toBeLessThan(0.4);
  });
});

describe('[ADR-22] pulsador con antirrebote', () => {
  it('un tic no hace nada, un gesto corto elige, uno largo pone en pausa', () => {
    expect(run([[1000, 0.9], [1100, 0.1]])).toEqual([]);
    expect(run([[1000, 0.9], [1300, 0.9], [1500, 0.1]])).toEqual(['hold', 'select']);
    expect(run([[1000, 0.9], [1300, 0.9], [3100, 0.9], [3500, 0.1]])).toEqual(['hold', 'pause']);
  });

  it('un gesto que no termina es un cambio de postura', () => {
    expect(run([[1000, 0.9], [1300, 0.9], [3100, 0.9], [7100, 0.9]])).toEqual(['hold', 'pause', 'stuck']);
  });
});

describe('[ADR-22] encuadre y palabras', () => {
  it('dice si la cara se puede usar', () => {
    const face = (cx: number, w: number) => [{ x: cx - w / 2, y: 0.4 }, { x: cx + w / 2, y: 0.6 }];
    expect(framing(undefined)).toBe('none');
    expect(framing(face(0.5, 0.1))).toBe('far');
    expect(framing(face(0.5, 0.9))).toBe('close');
    expect(framing(face(0.15, 0.25))).toBe('off');
    expect(framing(face(0.5, 0.35))).toBe('ok');
  });

  it('nombra el movimiento en palabras simples', () => {
    expect(describeMovement('browInnerUp')).toBe('mover las cejas');
    expect(describeMovement('jawOpen')).toBe('abrir la boca');
    expect(describeMovement('head_roll')).toBe('inclinar la cabeza');
  });
});
