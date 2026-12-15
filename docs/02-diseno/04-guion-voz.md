# Guion de la voz de la bienvenida (ADR-25)

Frases fijas que dice la guía la primera vez que alguien entra. Se graban una vez con una voz de calidad (por ejemplo, Sol AI) y la app las reproduce como audios. Si falta un audio, la app lee el texto con la voz del navegador, así que se pueden ir agregando de a uno.

## Cómo suena hoy

La app pide cada frase a Sol por la función propia `/api/voz` (la clave vive en la variable de entorno `SOL_API_KEY` de Vercel, nunca en el navegador). Vercel guarda cada audio en su caché, así que Sol genera cada frase una sola vez. Si una frase cambia, hay que cambiarla también en `api/_frases.ts` (una prueba lo exige) y subir `VOICE_VERSION` en `ClipGuideVoice.ts`.

## Alternativa sin servidor: audios grabados

1. Generar cada frase con la misma voz, en español latino, ritmo pausado y tono cálido.
2. Guardar cada una en MP3 con el nombre exacto del id: por ejemplo `inicio-hola.mp3`.
3. Copiar los archivos a `apps/web/public/voz/` y agregar los ids a `apps/web/public/voz/manifest.json`.

## Frases

| Id (nombre del archivo) | Texto | Cuándo suena |
|---|---|---|
| `inicio-hola` | Hola. Soy la guía de tu matrícula. Te voy a acompañar paso a paso. | Tras el primer toque en la pantalla de inicio |
| `elegir-opciones` | ¿Cómo quieres usar la matrícula? Te leo las opciones. Si no eliges ninguna, empezamos con la cabeza. | Antes de leer las opciones (reemplaza a `elegir-intro`) |
| `opcion-cabeza` | Con la cabeza, sin usar las manos. La cámara sigue tu cara y mueves el puntero. | Al resaltar la opción 1 (modo principal, ADR-24) |
| `opcion-sin-manos` | Sin manos, con la cámara. Eliges con un gesto de tu cara. | Ya no se ofrece (gesto pospuesto, ADR-22) |
| `opcion-pulsador` | Con un pulsador o la tecla Espacio. | Ya no se ofrece en la bienvenida (el barrido sigue en Ajustes) |
| `opcion-teclado` | Con teclado, ratón o pantalla táctil. | Al resaltar la opción 2 |
| `camara-permiso` | Ahora vamos a aprender tu gesto. Si el navegador pide permiso para la cámara, pide a quien te acompaña que pulse Permitir. Tu imagen no sale de este equipo. | Al elegir «Sin manos», antes de calibrar |
| `asi-luz` | Así se usa. Una luz recorre la pantalla por partes. Cuando llegue a lo que quieres, elígelo: primero la parte y luego el botón. | Pantalla «Así se usa», frase 1 |
| `asi-subir-bajar` | Para ver más arriba o más abajo, elige Subir o Bajar, a la derecha. | Pantalla «Así se usa», frase 2 |
| `asi-volver` | Si te equivocas, elige Volver. | Pantalla «Así se usa», frase 3 |
| `practica-gesto` | Practiquemos. Cuando la luz esté sobre Entendido, haz tu gesto. | Práctica tras calibrar el gesto |
| `practica-pulsador` | Practiquemos. Cuando la luz esté sobre Entendido, pulsa Espacio o tu pulsador. | Práctica tras elegir pulsador |
| `practica-bien` | Muy bien. Así se elige. Ya puedes empezar tu matrícula. | Al superar la práctica |
| `teclado-listo` | Listo. Usa la matrícula como cualquier página web. | Al elegir teclado o ratón |
| `cabeza-permiso` | Vamos a encender la cámara. Si el navegador pide permiso, pide a quien te acompaña que pulse Permitir. Tu imagen no sale de este equipo. | Al elegir la cabeza, mientras el navegador pide la cámara |
| `cabeza-mira` | Mira al centro de la pantalla y quédate quieto un momento. | Calibración del puntero (2 s) |
| `cabeza-no-veo` | No te veo bien. Ponte frente a la cámara, con luz en la cara. Lo intento de nuevo. | Si la calibración no ve la cara (reintenta sola) |
| `cabeza-lista` | Listo. Ya sigo tu cabeza. | Al guardar la calibración |
| `asi-cabeza` | Así se usa. Mueve la cabeza para llevar el puntero a un botón. Quédate quieto y el anillo se llena: así se pulsa. | Práctica con la cabeza, frase 1 |
| `asi-cabeza-subir` | Para ver más arriba o más abajo, quédate sobre Subir o Bajar, a la derecha. Para descansar, quédate sobre Pausar. | Práctica con la cabeza, frase 2 |
| `practica-cabeza` | Practiquemos. Lleva el puntero a Entendido y quédate quieto. | Práctica con la cabeza, frase 3 |
| `cabeza-recentrar` | Mira al centro de la pantalla y quédate quieto. Vuelvo a fijar el centro. | Al pulsar «Centrar» |
| `gesto-listo` | Haz tu gesto para empezar. | En cada visita siguiente, al arrancar la cámara |

La fuente de verdad del texto es `apps/web/src/ui/a11y/onboarding/guion.ts`; si cambia una frase, se cambia allí y se vuelve a grabar su audio.
