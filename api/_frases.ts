/**
 * Frases que la función /api/voz acepta (ADR-25). Es la misma tabla que
 * apps/web/src/ui/a11y/onboarding/guion.ts; una prueba comprueba que no se separen.
 * Solo se leen estas frases: la función no lee textos libres, así no sirve de proxy abierto.
 */
export const FRASES: Readonly<Record<string, string>> = {
  'inicio-hola': 'Hola. Soy la guía de tu matrícula. Te voy a acompañar paso a paso.',
  'elegir-intro': '¿Cómo quieres usar la matrícula? Te leo las opciones. Cuando escuches la tuya, pulsa cualquier tecla o toca la pantalla.',
  'opcion-sin-manos': 'Sin manos, con la cámara. Eliges con un gesto de tu cara.',
  'opcion-pulsador': 'Con un pulsador o la tecla Espacio.',
  'opcion-teclado': 'Con teclado, ratón o pantalla táctil.',
  'camara-permiso': 'Ahora vamos a aprender tu gesto. Si el navegador pide permiso para la cámara, pide a quien te acompaña que pulse Permitir. Tu imagen no sale de este equipo.',
  'asi-luz': 'Así se usa. Una luz recorre la pantalla por partes. Cuando llegue a lo que quieres, elígelo: primero la parte y luego el botón.',
  'asi-subir-bajar': 'Para ver más arriba o más abajo, elige Subir o Bajar, a la derecha.',
  'asi-volver': 'Si te equivocas, elige Volver.',
  'practica-gesto': 'Practiquemos. Cuando la luz esté sobre Entendido, haz tu gesto.',
  'practica-pulsador': 'Practiquemos. Cuando la luz esté sobre Entendido, pulsa Espacio o tu pulsador.',
  'practica-bien': 'Muy bien. Así se elige. Ya puedes empezar tu matrícula.',
  'teclado-listo': 'Listo. Usa la matrícula como cualquier página web.',
  'gesto-listo': 'Haz tu gesto para empezar.',
};

/** Textos libres: cortos y solo letras, números y puntuación común. No sirve para leer textos largos. */
const TEXTO_PERMITIDO = /^[\p{L}\p{N} .,;:¿?¡!«»"'()\-–/·%°]{1,80}$/u;

/** Texto libre limpio, o null si no se permite. */
export function textoLibre(crudo: string): string | null {
  const t = crudo.normalize('NFC').replace(/\s+/g, ' ').trim();
  return TEXTO_PERMITIDO.test(t) ? t : null;
}
