import type { Frame } from '../camera/calibration';

/** Motivos por los que la cámara no queda lista. La UI muestra un mensaje y la salida con Espacio. */
export type FaceSourceError = 'permiso-denegado' | 'sin-camara' | 'no-soportado' | 'modelo';

export class FaceSourceFailure extends Error {
  constructor(readonly reason: FaceSourceError) {
    super(reason);
    this.name = 'FaceSourceFailure';
  }
}

/**
 * Posición de la nariz respecto al óvalo de la cara, en la imagen de la cámara (sin espejo).
 * x e y van de 0 a 1 dentro de la cara; mirando al frente rondan 0,5. No depende de la
 * distancia a la cámara (ADR-24).
 */
export interface HeadPoint {
  x: number;
  y: number;
}

/** Lo que la cámara entrega por cuadro: señales del gesto y posición de la cabeza. */
export interface FaceReading {
  scores: Frame;
  head: HeadPoint;
}

/**
 * Puerto de entradas por cámara (ADR-22, ADR-24): una fuente que, cuadro a cuadro, entrega las
 * señales faciales de la persona (0 a 1) y la posición de su cabeza. El adaptador real usa la
 * cámara y MediaPipe en el navegador; ningún video sale del equipo. Las pruebas usan una fuente falsa.
 */
export interface FaceSource {
  /** Pide permiso de cámara y carga el modelo. Lanza FaceSourceFailure si no se puede. */
  open(): Promise<void>;
  /** Video de la cámara para la vista previa (null si está cerrada). */
  readonly stream: MediaStream | null;
  /** Nombres de las señales, en el orden de cada Frame. */
  names(): readonly string[];
  /** Lectura del cuadro actual; null si no se ve un rostro, 'sin-cambios' si aún no hay cuadro nuevo. */
  read(now: number): FaceReading | null | 'sin-cambios';
  /** Apaga la cámara. */
  close(): void;
}
