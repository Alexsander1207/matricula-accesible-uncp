/**
 * Voz de la bienvenida (ADR-25): frases fijas del guion, con audios grabados o la voz de Sol y la
 * voz del navegador como respaldo. Se separa de `TtsPort` porque cada frase tiene un id estable.
 * Su adaptador es el canal único de voz: el `TtsPort` de la app pasa por él.
 */
export interface GuideVoicePort {
  /** Llamar dentro de un toque o una tecla: deja la voz lista para sonar después. */
  unlock(): void;
  /** Dice la frase `id` (o `text` si no hay audio grabado) y avisa cuando termina o se calla. */
  say(id: string, text: string): Promise<void>;
  /** Empieza a descargar estas frases para que suenen sin espera (no necesita un toque). */
  preload(ids: readonly string[]): void;
  /** true mientras suena (o espera su audio) una frase de la guía. */
  speaking(): boolean;
  /** Calla lo que esté sonando. */
  stop(): void;
}

export type VoiceSource = 'grabado' | 'sol' | 'navegador';

/** Detalle del evento `voz:estado`: qué frase empieza o termina y con qué voz. */
export interface VoiceEvent {
  fase: 'empieza' | 'termina';
  fuente: VoiceSource;
  id?: string;
  texto: string;
}
