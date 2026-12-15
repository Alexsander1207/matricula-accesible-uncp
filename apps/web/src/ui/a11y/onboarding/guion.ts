/**
 * Guion de la guía hablada de la bienvenida (ADR-25). Cada frase tiene un id: si existe
 * `public/voz/<id>.mp3` (listado en `public/voz/manifest.json`) suena el audio grabado; si no,
 * la voz del navegador lee el texto. El documento `docs/02-diseno/04-guion-voz.md` repite esta
 * tabla para generar los audios.
 */
export const GUION = {
  'inicio-hola': 'Hola. Soy la guía de tu matrícula. Te voy a acompañar paso a paso.',
  'elegir-opciones': '¿Cómo quieres usar la matrícula? Te leo las opciones. Si no eliges ninguna, empezamos con la cabeza.',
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
  'opcion-cabeza': 'Con la cabeza, sin usar las manos. La cámara sigue tu cara y mueves el puntero.',
  'cabeza-permiso': 'Vamos a encender la cámara. Si el navegador pide permiso, pide a quien te acompaña que pulse Permitir. Tu imagen no sale de este equipo.',
  'cabeza-mira': 'Mira al centro de la pantalla y quédate quieto un momento.',
  'cabeza-lista': 'Listo. Ya sigo tu cabeza.',
  'cabeza-no-veo': 'No te veo bien. Ponte frente a la cámara, con luz en la cara. Lo intento de nuevo.',
  'asi-cabeza': 'Así se usa. Mueve la cabeza para llevar el puntero a un botón. Quédate quieto y el anillo se llena: así se pulsa.',
  'asi-cabeza-subir': 'Para ver más arriba o más abajo, quédate sobre Subir o Bajar, a la derecha. Para descansar, quédate sobre Pausar.',
  'practica-cabeza': 'Practiquemos. Lleva el puntero a Entendido y quédate quieto.',
  'cabeza-recentrar': 'Mira al centro de la pantalla y quédate quieto. Vuelvo a fijar el centro.',
  'gesto-listo': 'Haz tu gesto para empezar.',
} as const;

export type FraseId = keyof typeof GUION;
