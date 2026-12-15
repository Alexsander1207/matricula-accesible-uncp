/**
 * Voz de la bienvenida (ADR-25): frases fijas del guion, con audios grabados cuando existen y la
 * voz del navegador como respaldo. Se separa de `TtsPort` porque cada frase tiene un id estable.
 */
export interface GuideVoicePort {
  /** Llamar dentro de un toque o una tecla: deja la voz lista para sonar después. */
  unlock(): void;
  /** Dice la frase `id` (o `text` si no hay audio grabado) y avisa cuando termina o se calla. */
  say(id: string, text: string): Promise<void>;
  /** Calla lo que esté sonando. */
  stop(): void;
}
