import { accepts, evaluate, train, type Evaluation, type Frame, type Framing, type GestureModel } from './gestureModel';

/**
 * Guion de calibración del gesto (ADR-22), tomado de Voz Propia (GestureControl): primero
 * revisa el encuadre, luego graba el reposo, luego parpadear y mirar y luego hablar (lo que NO
 * es el gesto) y por último 5 repeticiones del gesto con descansos. Lógica pura: recibe cada cuadro y dice qué
 * pedirle a la persona; la UI pone las palabras, la voz y la cámara.
 */
export type Cue =
  | { kind: 'encuadre'; view: Framing }
  | { kind: 'reposo' }
  | { kind: 'distraer' }
  | { kind: 'hablar' }
  | { kind: 'gesto'; n: number; of: number }
  | { kind: 'descanso' }
  | { kind: 'aprendiendo' };

export type TrainingResult =
  | { ok: true; model: GestureModel; evaluation: Evaluation }
  | { ok: false; reason: 'sin-rostro' | 'poco-claro'; evaluation: Evaluation | null };

export interface TrainingUpdate {
  cue: Cue;
  /** 0 encuadre, 1 reposo, 2 gesto, 3 listo. */
  stage: number;
  /** Repeticiones del gesto ya grabadas. */
  hearts: number;
  /** Aparece una sola vez, al terminar el guion. */
  result?: TrainingResult;
}

export const REPS = 5;
const SAMPLE_MS = 60;
/** Un equipo lento recibe más tiempo en vez de fallar; esto es lo máximo que se estira un paso. */
const EXTRA_MS = 10000;
const MIN_REST = 15;
const MIN_REP = 8;
const FRAMING_MS = 1500;

type Step = { cue: Cue; label: 'rest' | number; lead: number; record: number };

const SCRIPT: Step[] = [
  { cue: { kind: 'reposo' }, label: 'rest', lead: 3500, record: 5000 },
  // Le enseña a la red lo que no debe contar.
  { cue: { kind: 'distraer' }, label: 'rest', lead: 3500, record: 4000 },
  // Mejora propia: hablar es lo que más disparaba gestos de boca sin querer, así que también se graba como «no es tu gesto».
  { cue: { kind: 'hablar' }, label: 'rest', lead: 3000, record: 4000 },
  ...Array.from({ length: REPS }, (_, i): Step[] => [
    { cue: { kind: 'gesto', n: i + 1, of: REPS }, label: i, lead: 2600, record: 1500 },
    { cue: { kind: 'descanso' }, label: 'rest', lead: 1300, record: 1500 },
  ]).flat(),
];

/** Duración aproximada del guion, para decírselo a la persona antes de empezar. */
export const SCRIPT_SECONDS = Math.round((FRAMING_MS + SCRIPT.reduce((s, x) => s + x.lead + x.record, 0)) / 1000);

export interface TrainingSession {
  step(features: Frame | null, view: Framing, now: number): TrainingUpdate;
}

export function createTrainingSession(): TrainingSession {
  let mode: 'encuadre' | 'guion' | 'fin' = 'encuadre';
  let wellSince = 0;
  let index = 0;
  let stepStart = 0;
  let stepSamples = 0;
  let lastSample = 0;
  let hearts = 0;
  const rest: Frame[] = [];
  const reps: Frame[][] = Array.from({ length: REPS }, () => []);
  const finished: TrainingUpdate = { cue: { kind: 'aprendiendo' }, stage: 3, hearts: REPS };

  const learn = (): TrainingResult => {
    const enough = rest.length >= 40 && reps.every((r) => r.length >= MIN_REP);
    if (!enough) return { ok: false, reason: 'sin-rostro', evaluation: null };
    const evaluation = evaluate(rest, reps);
    if (!accepts(evaluation)) return { ok: false, reason: 'poco-claro', evaluation };
    return { ok: true, model: train(rest, reps.flat()), evaluation };
  };

  return {
    step(x, view, now) {
      if (mode === 'fin') return finished;
      // Revisar el encuadre antes de pedir ningún esfuerzo.
      if (mode === 'encuadre') {
        if (view !== 'ok') wellSince = 0;
        else if (!wellSince) wellSince = now;
        else if (now - wellSince >= FRAMING_MS) mode = 'guion';
        if (mode === 'encuadre') return { cue: { kind: 'encuadre', view }, stage: 0, hearts: 0 };
      }
      const current = SCRIPT[index]!;
      if (!stepStart) {
        stepStart = now;
        stepSamples = 0;
      }
      const elapsed = now - stepStart;
      if (x && elapsed >= current.lead && now - lastSample >= SAMPLE_MS) {
        lastSample = now;
        stepSamples++;
        if (current.label === 'rest') rest.push(x);
        else reps[current.label]!.push(x);
      }
      const needed = current.label === 'rest' ? MIN_REST : MIN_REP;
      const done = elapsed >= current.lead + current.record && stepSamples >= needed;
      const stage = current.label === 'rest' && hearts === 0 ? 1 : 2;
      if (!done && elapsed < current.lead + current.record + EXTRA_MS) return { cue: current.cue, stage, hearts };
      if (current.label !== 'rest') hearts = current.label + 1;
      index++;
      stepStart = 0;
      if (index < SCRIPT.length) return { cue: SCRIPT[index]!.cue, stage: SCRIPT[index]!.label === 'rest' && hearts === 0 ? 1 : 2, hearts };
      mode = 'fin';
      return { ...finished, result: learn() };
    },
  };
}
