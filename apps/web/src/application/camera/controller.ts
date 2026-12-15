import { FaceSourceFailure, type FaceSource, type FaceSourceError, type HeadPoint } from '../ports/FaceSource';
import type { Frame, GestureProfile } from './calibration';
import { createSwitchDetector, type SwitchDetector } from './detector';

export type CameraStatus = 'apagado' | 'cargando' | 'listo' | 'sin-rostro' | 'error';

export interface CameraSnapshot {
  status: CameraStatus;
  error: FaceSourceError | null;
  /** Nivel de la señal del gesto (0 a 1) mientras escucha; sirve para el indicador. */
  level: number;
  /** Umbral de disparo del gesto calibrado, para dibujar la marca en el indicador. */
  threshold: number | null;
}

export interface FrameLoop {
  /** Llama a `cb` en cada cuadro hasta cancelar. */
  run(cb: (now: number) => void): () => void;
}

export interface CameraController {
  /** Enciende la cámara (idempotente). No lanza: el error queda en el estado. */
  open(): Promise<boolean>;
  /** Escucha el gesto calibrado y llama a `onPress` en cada pulsación. */
  listen(profile: GestureProfile, onPress: () => void): void;
  /** Deja de escuchar (la cámara sigue encendida, p. ej. para calibrar). */
  mute(): void;
  /** Junta lecturas durante `ms`. `missing` cuenta los cuadros sin rostro. */
  record(ms: number): Promise<{ frames: Frame[]; missing: number }>;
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
 * Controlador de cámara (ADR-22, ADR-24): abre la cámara una sola vez y reparte cada cuadro al
 * pulsador por gesto (detector con antirrebote) y al puntero con la cabeza. No sabe nada del
 * barrido ni de la página: quien lo usa decide qué hace la pulsación o el puntero.
 */
export function createCameraController(source: FaceSource, loop: FrameLoop): CameraController {
  let snapshot: CameraSnapshot = { status: 'apagado', error: null, level: 0, threshold: null };
  const listeners = new Set<(s: CameraSnapshot) => void>();
  let opening: Promise<boolean> | null = null;
  let cancel: (() => void) | null = null;
  let detector: SwitchDetector | null = null;
  let onPress: (() => void) | null = null;
  let recorder: ((frame: Frame | null) => void) | null = null;
  let missing = 0;
  const heads = new Set<(head: HeadPoint | null, now: number) => void>();

  const set = (patch: Partial<CameraSnapshot>) => {
    const next = { ...snapshot, ...patch };
    if (next.status === snapshot.status && next.error === snapshot.error && Math.abs(next.level - snapshot.level) < 0.02 && next.threshold === snapshot.threshold) return;
    snapshot = next;
    listeners.forEach((l) => l(snapshot));
  };

  const tick = (now: number) => {
    const reading = source.read(now);
    if (reading === 'sin-cambios') return;
    const frame = reading ? reading.scores : null;
    missing = reading ? 0 : missing + 1;
    heads.forEach((h) => h(reading ? reading.head : null, now));
    recorder?.(frame);
    if (detector) {
      if (detector.update(frame, now)) onPress?.();
      set({ level: detector.level() });
    }
    if (missing >= MISSING_FRAMES && snapshot.status === 'listo') set({ status: 'sin-rostro' });
    if (missing === 0 && snapshot.status === 'sin-rostro') set({ status: 'listo' });
  };

  const close = () => {
    cancel?.();
    cancel = null;
    detector = null;
    onPress = null;
    recorder = null;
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
          set({ status: 'listo' });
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
    listen(profile, press) {
      detector = createSwitchDetector(source.names(), profile);
      onPress = press;
      set({ threshold: profile.on });
    },
    mute() {
      detector = null;
      onPress = null;
      set({ level: 0, threshold: null });
    },
    record(ms) {
      return new Promise((resolve) => {
        const frames: Frame[] = [];
        let lost = 0;
        recorder = (f) => (f ? frames.push(f) : lost++);
        setTimeout(() => {
          recorder = null;
          resolve({ frames, missing: lost });
        }, ms);
      });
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
