import { FaceSourceFailure, type FaceReading, type FaceSource, type FaceSourceError, type HeadPoint } from '../ports/FaceSource';
import { ON, predict, rebase, recentre, stepSwitch, SWITCH_START, type Frame, type GestureModel } from './gestureModel';

export type CameraStatus = 'apagado' | 'cargando' | 'ajustando' | 'listo' | 'sin-rostro' | 'error';

export interface CameraSnapshot {
  status: CameraStatus;
  error: FaceSourceError | null;
  /** Probabilidad suavizada del gesto (0 a 1) mientras escucha; sirve para el indicador. */
  level: number;
  /** Umbral de disparo, para dibujar la marca en el indicador (null si no escucha). */
  threshold: number | null;
  /** El gesto está en pausa (se mantuvo 2 s): no elige hasta mantenerlo otra vez. */
  paused: boolean;
}

export interface FrameLoop {
  /** Llama a `cb` en cada cuadro hasta cancelar. */
  run(cb: (now: number) => void): () => void;
}

export interface CameraController {
  /** Enciende la cámara (idempotente). No lanza: el error queda en el estado. */
  open(): Promise<boolean>;
  /** Escucha el gesto aprendido y llama a `onPress` en cada pulsación (gesto corto). */
  listen(model: GestureModel, onPress: () => void, onPause?: (paused: boolean) => void): void;
  /** Deja de escuchar (la cámara sigue encendida, p. ej. para calibrar). */
  mute(): void;
  /** Recibe cada cuadro nuevo (null sin rostro), para la calibración. */
  watch(listener: (reading: FaceReading | null, now: number) => void): () => void;
  /** Recibe la posición de la cabeza en cada cuadro (null sin rostro), para el puntero (ADR-24). */
  watchHead(listener: (head: HeadPoint | null, now: number) => void): () => void;
  names(): readonly string[];
  readonly stream: MediaStream | null;
  close(): void;
  get(): CameraSnapshot;
  subscribe(listener: (s: CameraSnapshot) => void): () => void;
}

/** Cuadros seguidos sin rostro antes de avisar «No te veo» (unos 0,7 s). */
const MISSING_FRAMES = 20;
/**
 * Mejora sobre Voz Propia: si MediaPipe pierde la cara 1 a 5 cuadros a mitad del gesto (pasa con
 * poca luz o al abrir mucho la boca), el gesto no se corta. Más que eso, sí se suelta.
 */
const GRACE_FRAMES = 5;
/** Cuadros de reposo para tomar la postura de hoy antes de escuchar (unos 1,5 s). */
const SETTLE_FRAMES = 45;

/**
 * Controlador de cámara (ADR-22, ADR-24): abre la cámara una sola vez y reparte cada cuadro a la
 * red del gesto (pulsador con antirrebote), al puntero con la cabeza y a la calibración. No sabe
 * nada del barrido ni de la página: quien lo usa decide qué hace la pulsación o el puntero.
 */
export function createCameraController(source: FaceSource, loop: FrameLoop): CameraController {
  let snapshot: CameraSnapshot = { status: 'apagado', error: null, level: 0, threshold: null, paused: false };
  const listeners = new Set<(s: CameraSnapshot) => void>();
  const watchers = new Set<(r: FaceReading | null, now: number) => void>();
  const heads = new Set<(head: HeadPoint | null, now: number) => void>();
  let opening: Promise<boolean> | null = null;
  let cancel: (() => void) | null = null;
  let missing = 0;

  // Estado del gesto escuchado.
  let model: GestureModel | null = null;
  let onPress: (() => void) | null = null;
  let onPause: ((paused: boolean) => void) | null = null;
  let settle: Frame[] = [];
  let settling = false;
  let sw = SWITCH_START;
  let smooth = 0;
  let paused = false;

  const set = (patch: Partial<CameraSnapshot>) => {
    const next = { ...snapshot, ...patch };
    if (next.status === snapshot.status && next.error === snapshot.error && next.paused === snapshot.paused && Math.abs(next.level - snapshot.level) < 0.02 && next.threshold === snapshot.threshold) return;
    snapshot = next;
    listeners.forEach((l) => l(snapshot));
  };

  const faceStatus = () => (missing >= MISSING_FRAMES ? 'sin-rostro' : settling ? 'ajustando' : 'listo');

  const hearGesture = (x: Frame | null, now: number) => {
    if (!model) return;
    if (!x) {
      if (missing > GRACE_FRAMES) {
        sw = SWITCH_START;
        smooth = 0;
        set({ level: 0 });
      }
      return;
    }
    if (settling) {
      settle.push(x);
      if (settle.length < SETTLE_FRAMES) return;
      // Empieza desde la postura de hoy, no la del día en que se entrenó.
      model = rebase(model, settle);
      settle = [];
      settling = false;
      return;
    }
    const p = predict(model, x);
    smooth = (smooth + p) / 2;
    if (sw.phase === 'idle') model = recentre(model, x, p);
    const step = stepSwitch(sw, smooth, now);
    sw = step.state;
    if (step.event === 'stuck') {
      // Cambió la postura: aprende el nuevo reposo y deshace la pausa que eso causó.
      settling = true;
      settle = [];
      smooth = 0;
      if (paused) {
        paused = false;
        onPause?.(false);
      }
    } else if (step.event === 'pause') {
      paused = !paused;
      onPause?.(paused);
    } else if (step.event === 'select' && !paused) {
      onPress?.();
    }
    set({ level: smooth, paused });
  };

  const tick = (now: number) => {
    const reading = source.read(now);
    if (reading === 'sin-cambios') return;
    missing = reading ? 0 : missing + 1;
    watchers.forEach((w) => w(reading, now));
    heads.forEach((h) => h(reading ? reading.head : null, now));
    hearGesture(reading ? reading.features : null, now);
    if (snapshot.status !== 'cargando') set({ status: faceStatus() });
  };

  const mute = () => {
    model = null;
    onPress = null;
    onPause = null;
    settling = false;
    settle = [];
    sw = SWITCH_START;
    smooth = 0;
    paused = false;
    set({ level: 0, threshold: null, paused: false, status: snapshot.status === 'ajustando' ? 'listo' : snapshot.status });
  };

  const close = () => {
    cancel?.();
    cancel = null;
    mute();
    opening = null;
    source.close();
    set({ status: 'apagado', level: 0, threshold: null });
  };

  return {
    open() {
      if (opening) return opening;
      set({ status: 'cargando', error: null });
      opening = source.open().then(
        () => {
          missing = 0;
          cancel = loop.run(tick);
          set({ status: settling ? 'ajustando' : 'listo' });
          return true;
        },
        (e: unknown) => {
          source.close();
          opening = null;
          set({ status: 'error', error: e instanceof FaceSourceFailure ? e.reason : 'modelo' });
          return false;
        },
      );
      return opening;
    },
    listen(next, press, pause) {
      model = next;
      onPress = press;
      onPause = pause ?? null;
      settling = true;
      settle = [];
      sw = SWITCH_START;
      smooth = 0;
      paused = false;
      set({ threshold: ON, paused: false, status: snapshot.status === 'listo' ? 'ajustando' : snapshot.status });
    },
    mute,
    watch(listener) {
      watchers.add(listener);
      return () => watchers.delete(listener);
    },
    watchHead(listener) {
      heads.add(listener);
      return () => heads.delete(listener);
    },
    names: () => source.names(),
    get stream() {
      return source.stream;
    },
    close,
    get: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** Bucle por cuadros del navegador (se detiene solo con la pestaña oculta). */
export const animationFrameLoop: FrameLoop = {
  run(cb) {
    let id = 0;
    const step = (t: number) => {
      cb(t);
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  },
};
