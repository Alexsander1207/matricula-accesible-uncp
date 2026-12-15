import type { FaceLandmarker } from '@mediapipe/tasks-vision';
import { framing } from '../../application/camera/gestureModel';
import { FaceSourceFailure, type FaceReading, type FaceSource } from '../../application/ports/FaceSource';

/** Las 52 señales faciales de MediaPipe Face Landmarker, en su orden oficial. */
export const BLENDSHAPES = [
  '_neutral', 'browDownLeft', 'browDownRight', 'browInnerUp', 'browOuterUpLeft', 'browOuterUpRight',
  'cheekPuff', 'cheekSquintLeft', 'cheekSquintRight', 'eyeBlinkLeft', 'eyeBlinkRight',
  'eyeLookDownLeft', 'eyeLookDownRight', 'eyeLookInLeft', 'eyeLookInRight', 'eyeLookOutLeft', 'eyeLookOutRight',
  'eyeLookUpLeft', 'eyeLookUpRight', 'eyeSquintLeft', 'eyeSquintRight', 'eyeWideLeft', 'eyeWideRight',
  'jawForward', 'jawLeft', 'jawOpen', 'jawRight', 'mouthClose', 'mouthDimpleLeft', 'mouthDimpleRight',
  'mouthFrownLeft', 'mouthFrownRight', 'mouthFunnel', 'mouthLeft', 'mouthLowerDownLeft', 'mouthLowerDownRight',
  'mouthPressLeft', 'mouthPressRight', 'mouthPucker', 'mouthRight', 'mouthRollLower', 'mouthRollUpper',
  'mouthShrugLower', 'mouthShrugUpper', 'mouthSmileLeft', 'mouthSmileRight', 'mouthStretchLeft', 'mouthStretchRight',
  'mouthUpperUpLeft', 'mouthUpperUpRight', 'noseSneerLeft', 'noseSneerRight',
] as const;

/** Puntos de la malla facial: nariz, lados de la cara, frente y mentón (los mismos de Voz Propia). */
const NOSE = 1;
const SIDE_A = 234;
const SIDE_B = 454;
const TOP = 10;
const CHIN = 152;

const INDEX = new Map<string, number>(BLENDSHAPES.map((n, i) => [n, i]));
/** Además de los músculos, la red ve la posición e inclinación de la cabeza (como en Voz Propia). */
const NAMES: readonly string[] = [...BLENDSHAPES, 'head_x', 'head_y', 'head_roll'];

/** Archivos servidos por la propia web (ver apps/web/pwa/mediapipePlugin.ts): sin CDN, sin internet tras el primer uso. */
const WASM_PATH = '/mediapipe/wasm';
const MODEL_PATH = '/mediapipe/face_landmarker.task';

/**
 * Adaptador de cámara (ADR-22, ADR-24): MediaPipe Face Landmarker en el navegador, el mismo modelo que
 * usa Voz Propia. La imagen se procesa en el equipo y nunca se envía. La librería (unos 19 MB
 * con el modelo) se carga solo al activar el gesto o el puntero, con import dinámico.
 */
export class MediaPipeFaceSource implements FaceSource {
  private landmarker: FaceLandmarker | null = null;
  private video: HTMLVideoElement | null = null;
  private lastVideoTime = -1;
  stream: MediaStream | null = null;

  async open(): Promise<void> {
    if (this.stream) return;
    if (!navigator.mediaDevices?.getUserMedia) throw new FaceSourceFailure('no-soportado');
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
    } catch (e) {
      const name = e instanceof DOMException ? e.name : '';
      throw new FaceSourceFailure(name === 'NotAllowedError' || name === 'SecurityError' ? 'permiso-denegado' : 'sin-camara');
    }
    try {
      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.srcObject = this.stream;
      await video.play();
      this.video = video;
      if (!this.landmarker) {
        const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
        const files = await FilesetResolver.forVisionTasks(WASM_PATH);
        this.landmarker = await FaceLandmarker.createFromOptions(files, {
          baseOptions: { modelAssetPath: MODEL_PATH, delegate: 'CPU' },
          runningMode: 'VIDEO',
          numFaces: 1,
          outputFaceBlendshapes: true,
        });
      }
    } catch {
      this.close();
      throw new FaceSourceFailure('modelo');
    }
  }

  names(): readonly string[] {
    return NAMES;
  }

  read(now: number): FaceReading | null | 'sin-cambios' {
    const video = this.video;
    if (!video || !this.landmarker || video.readyState < 2) return 'sin-cambios';
    if (video.currentTime === this.lastVideoTime) return 'sin-cambios';
    this.lastVideoTime = video.currentTime;
    const result = this.landmarker.detectForVideo(video, now);
    const shapes = result.faceBlendshapes[0]?.categories;
    const mesh = result.faceLandmarks[0];
    if (!shapes?.length || !mesh) return null;
    const frame = new Array<number>(NAMES.length).fill(0);
    for (const c of shapes) {
      const i = INDEX.get(c.categoryName);
      if (i !== undefined) frame[i] = c.score;
    }
    const nose = mesh[NOSE];
    const a = mesh[SIDE_A];
    const b = mesh[SIDE_B];
    const top = mesh[TOP];
    const chin = mesh[CHIN];
    if (!nose || !a || !b || !top || !chin) return null;
    const left = Math.min(a.x, b.x);
    const width = Math.abs(b.x - a.x) || 1;
    const height = Math.abs(chin.y - top.y) || 1;
    const head = { x: (nose.x - left) / width, y: (nose.y - Math.min(top.y, chin.y)) / height };
    frame[BLENDSHAPES.length] = head.x;
    frame[BLENDSHAPES.length + 1] = head.y;
    frame[BLENDSHAPES.length + 2] = Math.atan2(b.y - a.y, b.x - a.x);
    return { features: frame, head, framing: framing(mesh) };
  }

  close(): void {
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    if (this.video) this.video.srcObject = null;
    this.video = null;
    this.lastVideoTime = -1;
    // El modelo queda en memoria: volver a activar la cámara es inmediato.
  }
}
