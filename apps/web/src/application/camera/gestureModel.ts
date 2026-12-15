/**
 * Red neuronal pequeña que aprende UN movimiento de UNA persona, en su equipo (ADR-22).
 * Tomada de Voz Propia (lib/gesture.ts, del mismo autor) y adaptada a esta arquitectura:
 * lógica pura, sin cámara ni DOM, probada con Vitest.
 *
 * Entrada: las señales de la cara (blendshapes de MediaPipe, posición e inclinación de la
 * cabeza) relativas a la postura de reposo de la persona. Salida: probabilidad de «es el gesto».
 */
export type Frame = readonly number[];

export interface GestureModel {
  /** Postura media de reposo. */
  baseline: number[];
  /** Las pocas señales que el gesto de verdad mueve, la más fuerte primero. */
  keep: number[];
  /** Una escala por señal elegida. */
  scale: number[];
  hidden: number[][];
  hiddenBias: number[];
  out: number[];
  outBias: number;
}

const HIDDEN = 8;
const MAX_SIGNALS = 8;
const EPOCHS = 250;
const RATE = 0.2;
const DECAY = 0.002;
/** Las señales que casi no cambian no deben inflarse hasta parecer gesto. */
const MIN_SCALE = 0.05;
/** Probabilidad para empezar a contar el gesto. */
export const ON = 0.8;
/** Probabilidad para soltarlo (histéresis). */
export const OFF = 0.4;

const average = (rows: readonly Frame[]): number[] =>
  rows[0]!.map((_, i) => rows.reduce((sum, row) => sum + row[i]!, 0) / rows.length);
const sigmoid = (v: number) => 1 / (1 + Math.exp(-v));

/** Aleatorio determinista: la misma grabación da siempre el mismo modelo. */
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 - 0.5;
  };
}

function forward(model: GestureModel, input: readonly number[]) {
  const hidden = model.hidden.map((weights, h) =>
    Math.tanh(weights.reduce((sum, w, i) => sum + w * input[i]!, model.hiddenBias[h]!)),
  );
  const output = sigmoid(model.out.reduce((sum, w, h) => sum + w * hidden[h]!, model.outBias));
  return { hidden, output };
}

const normalize = (x: Frame, { baseline, keep, scale }: Pick<GestureModel, 'baseline' | 'keep' | 'scale'>) =>
  keep.map((i, k) => ((x[i] ?? 0) - baseline[i]!) / scale[k]!);

/** Ignorar lo que el gesto no mueve evita que parpadear o hablar lo disparen. */
function selectSignals(rest: readonly Frame[], gesture: readonly Frame[], baseline: number[]): number[] {
  const active = average(gesture);
  const spread = (rows: readonly Frame[], mean: number[], i: number) =>
    rows.reduce((sum, row) => sum + (row[i]! - mean[i]!) ** 2, 0) / rows.length;
  const ranked = baseline
    .map((_, i) => ({
      i,
      effect: Math.abs(active[i]! - baseline[i]!) / Math.max(MIN_SCALE, Math.sqrt((spread(rest, baseline, i) + spread(gesture, active, i)) / 2)),
    }))
    .sort((a, b) => b.effect - a.effect);
  return ranked.slice(0, MAX_SIGNALS).filter((s) => s.effect >= ranked[0]!.effect * 0.3).map((s) => s.i);
}

/**
 * Mejora propia sobre Voz Propia (a veces fallaba): además de lo grabado, la red entrena con
 * - el gesto hecho más débil (75 % del movimiento), porque cansado la persona lo hace más chico;
 * - el reposo con un poco de ruido, para que el temblor del video no cuente como gesto.
 * La selección de señales y la escala salen solo de lo grabado de verdad.
 */
export const WEAK_GESTURE = 0.75;
const JITTER = 0.01;

function augment(rest: readonly Frame[], gesture: readonly Frame[], baseline: number[]) {
  const next = random(11);
  const weak = gesture.map((x) => x.map((v, i) => baseline[i]! + (v - baseline[i]!) * WEAK_GESTURE));
  const shaky = rest.map((x) => x.map((v) => v + next() * 2 * JITTER));
  return { rest: [...rest, ...shaky], gesture: [...gesture, ...weak] };
}

export function train(recordedRest: readonly Frame[], recordedGesture: readonly Frame[]): GestureModel {
  const rest = recordedRest;
  const gesture = recordedGesture;
  const baseline = average(rest);
  const deltas = [...rest, ...gesture].map((x) => x.map((v, i) => v - baseline[i]!));
  const keep = selectSignals(rest, gesture, baseline);
  const scale = keep.map((i) => Math.max(MIN_SCALE, Math.sqrt(deltas.reduce((sum, d) => sum + d[i]! * d[i]!, 0) / deltas.length)));
  const next = random(7);
  const model: GestureModel = {
    baseline,
    keep,
    scale,
    hidden: Array.from({ length: HIDDEN }, () => keep.map(() => next() * 0.2)),
    hiddenBias: Array.from({ length: HIDDEN }, () => next() * 0.2),
    out: Array.from({ length: HIDDEN }, () => next()),
    outBias: 0,
  };
  // Las dos clases pesan lo mismo, tengan los cuadros que tengan.
  const more = augment(rest, gesture, baseline);
  const data = [
    ...more.rest.map((x) => ({ x: normalize(x, model), y: 0, weight: 0.5 / more.rest.length })),
    ...more.gesture.map((x) => ({ x: normalize(x, model), y: 1, weight: 0.5 / more.gesture.length })),
  ];

  for (let epoch = 0; epoch < EPOCHS; epoch++) {
    const gHidden = model.hidden.map((row) => row.map(() => 0));
    const gHiddenBias = model.hiddenBias.map(() => 0);
    const gOut = model.out.map(() => 0);
    let gOutBias = 0;
    for (const { x, y, weight } of data) {
      const { hidden, output } = forward(model, x);
      const error = (output - y) * weight;
      gOutBias += error;
      for (let h = 0; h < HIDDEN; h++) {
        gOut[h]! += error * hidden[h]!;
        const back = error * model.out[h]! * (1 - hidden[h]! * hidden[h]!);
        gHiddenBias[h]! += back;
        for (let i = 0; i < x.length; i++) gHidden[h]![i]! += back * x[i]!;
      }
    }
    model.outBias -= RATE * gOutBias;
    for (let h = 0; h < HIDDEN; h++) {
      model.out[h]! -= RATE * (gOut[h]! + DECAY * model.out[h]!);
      model.hiddenBias[h]! -= RATE * gHiddenBias[h]!;
      for (let i = 0; i < keep.length; i++) model.hidden[h]![i]! -= RATE * (gHidden[h]![i]! + DECAY * model.hidden[h]![i]!);
    }
  }
  return model;
}

export const predict = (model: GestureModel, x: Frame): number => forward(model, normalize(x, model)).output;

export interface Evaluation {
  /** Repeticiones reconocidas por una red que no las vio al entrenar. */
  detected: number;
  total: number;
  /** Fracción de cuadros de reposo que habrían disparado. */
  falseRate: number;
}

/**
 * Prueba honesta antes de confiar en el modelo: cada repetición la evalúa una red que nunca
 * la vio (dejar uno fuera), y se mide cuántas veces el reposo habría disparado.
 */
export function evaluate(rest: readonly Frame[], reps: readonly (readonly Frame[])[]): Evaluation {
  const chunk = Math.floor(rest.length / reps.length);
  let detected = 0;
  let falseFrames = 0;
  let restFrames = 0;
  reps.forEach((rep, k) => {
    const heldRest = rest.slice(k * chunk, (k + 1) * chunk);
    const model = train([...rest.slice(0, k * chunk), ...rest.slice((k + 1) * chunk)], reps.filter((_, i) => i !== k).flat());
    if (rep.filter((x) => predict(model, x) > ON).length >= rep.length / 2) detected++;
    falseFrames += heldRest.filter((x) => predict(model, x) > ON).length;
    restFrames += heldRest.length;
  });
  return { detected, total: reps.length, falseRate: falseFrames / (restFrames || 1) };
}

/** Criterio para aceptar la calibración: reconoce casi todas las repeticiones y casi no se equivoca en reposo. */
export const accepts = (e: Evaluation) => e.detected >= e.total - 1 && e.falseRate <= 0.05;

/** La postura se mueve (respirar, deslizarse en la silla): se sigue, pero solo en reposo. */
export function recentre(model: GestureModel, x: Frame, probability: number): GestureModel {
  if (probability > 0.1) return model;
  return { ...model, baseline: model.baseline.map((v, i) => v + ((x[i] ?? v) - v) * 0.003) };
}

/** Empieza desde la postura de hoy, no la del día en que se entrenó. */
export function rebase(model: GestureModel, rest: readonly Frame[]): GestureModel {
  return rest.length ? { ...model, baseline: average(rest) } : model;
}

/*
 * Pulsador: convierte la probabilidad en un solo interruptor. Un gesto corto elige; mantenerlo
 * 2 s pone en pausa (o reanuda). Los parpadeos de menos de PRESS_MS no cuentan.
 */
export interface SwitchState {
  phase: 'idle' | 'maybe' | 'held' | 'spent';
  since: number;
  readyAt: number;
}
export type SwitchEvent = 'hold' | 'select' | 'pause' | 'stuck' | null;

export const SWITCH_START: SwitchState = { phase: 'idle', since: 0, readyAt: 0 };
/** Más largo que un parpadeo involuntario. */
export const PRESS_MS = 300;
export const PAUSE_MS = 2000;
const COOLDOWN_MS = 600;
/** Nadie mantiene un gesto tanto tiempo: cambió la postura. */
export const STUCK_MS = 6000;

export function stepSwitch(state: SwitchState, probability: number, now: number): { state: SwitchState; event: SwitchEvent } {
  const rest: SwitchState = { ...SWITCH_START, readyAt: now + COOLDOWN_MS };
  if (state.phase === 'idle') {
    const start = probability > ON && now >= state.readyAt;
    return { state: start ? { ...state, phase: 'maybe', since: now } : state, event: null };
  }
  if (state.phase === 'maybe') {
    if (probability <= ON) return { state: { ...state, phase: 'idle' }, event: null };
    if (now - state.since < PRESS_MS) return { state, event: null };
    return { state: { ...state, phase: 'held' }, event: 'hold' };
  }
  if (state.phase === 'held') {
    if (probability < OFF) return { state: rest, event: 'select' };
    if (now - state.since >= PAUSE_MS) return { state: { ...state, phase: 'spent' }, event: 'pause' };
    return { state, event: null };
  }
  if (probability < OFF) return { state: rest, event: null };
  if (now - state.since >= STUCK_MS) return { state: rest, event: 'stuck' };
  return { state, event: null };
}

/** ¿Se puede usar la cara? Coordenadas en fracciones de la imagen de la cámara. */
export type Framing = 'ok' | 'none' | 'far' | 'close' | 'off';

export function framing(face: readonly { x: number; y: number }[] | undefined | null): Framing {
  if (!face || face.length === 0) return 'none';
  const xs = face.map((p) => p.x);
  const ys = face.map((p) => p.y);
  const width = Math.max(...xs) - Math.min(...xs);
  if (width < 0.18) return 'far';
  if (width > 0.75) return 'close';
  const x = (Math.max(...xs) + Math.min(...xs)) / 2;
  const y = (Math.max(...ys) + Math.min(...ys)) / 2;
  return x < 0.25 || x > 0.75 || y < 0.2 || y > 0.8 ? 'off' : 'ok';
}

/** En palabras simples, la señal que más se mueve: para decirle a la persona qué se aprendió. */
export function describeMovement(signal: string): string {
  if (signal === 'head_x') return 'girar la cabeza';
  if (signal === 'head_y') return 'subir o bajar la cabeza';
  if (signal === 'head_roll') return 'inclinar la cabeza';
  const parts: [string, string][] = [
    ['brow', 'mover las cejas'],
    ['jaw', 'abrir la boca'],
    ['mouth', 'mover la boca'],
    ['eye', 'mover los ojos'],
    ['cheek', 'inflar las mejillas'],
    ['nose', 'arrugar la nariz'],
  ];
  return parts.find(([prefix]) => signal.startsWith(prefix))?.[1] ?? 'mover la cara';
}

/** Lo que se guarda en el equipo tras calibrar: la red y, en palabras, el movimiento aprendido. */
export interface GestureProfile {
  model: GestureModel;
  movement: string;
}
