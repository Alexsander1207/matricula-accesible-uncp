import { describe, expect, it } from 'vitest';
import { createTrainingSession, REPS, type TrainingUpdate } from './gestureTraining';
import type { Frame } from './gestureModel';

let seed = 3;
const noise = () => ((seed = (seed * 48271) % 2147483647) / 2147483647 - 0.5) * 0.04;
const frame = (shift: Record<number, number> = {}): Frame => Array.from({ length: 55 }, (_, i) => 0.2 + (shift[i] ?? 0) + noise());

/** Simula a una persona a 30 cuadros por segundo que hace su gesto cuando se le pide. */
function play(gesture: Record<number, number>, opts: { face?: boolean } = {}) {
  const s = createTrainingSession();
  const cues: string[] = [];
  let last: TrainingUpdate | null = null;
  for (let now = 0; now < 200_000; now += 33) {
    const asking = last?.cue.kind === 'gesto';
    const x = opts.face === false ? null : frame(asking ? gesture : {});
    last = s.step(x, opts.face === false ? 'none' : 'ok', now);
    if (cues[cues.length - 1] !== last.cue.kind) cues.push(last.cue.kind);
    if (last.result) return { result: last.result, cues, last };
  }
  return { result: null, cues, last };
}

describe('[ADR-22] guion de calibración del gesto', () => {
  it('revisa el encuadre, graba reposo y 5 repeticiones, y aprende', () => {
    const { result, cues, last } = play({ 3: 0.4, 4: 0.3 });
    expect(cues.slice(0, 5)).toEqual(['encuadre', 'reposo', 'distraer', 'hablar', 'gesto']);
    expect(last?.hearts).toBe(REPS);
    expect(result?.ok).toBe(true);
  });

  it('si la persona no hace nada distinto, no acepta el gesto', () => {
    const { result } = play({});
    expect(result).toMatchObject({ ok: false, reason: 'poco-claro' });
  });

  it('sin cara no empieza a grabar: se queda pidiendo el encuadre', () => {
    const s = createTrainingSession();
    for (let now = 0; now < 10_000; now += 33) expect(s.step(null, 'none', now).cue).toEqual({ kind: 'encuadre', view: 'none' });
  });
});
