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
| `elegir-intro` | ¿Cómo quieres usar la matrícula? Te leo las opciones. Cuando escuches la tuya, pulsa cualquier tecla o toca la pantalla. | Antes de leer las opciones |
| `opcion-sin-manos` | Sin manos, con la cámara. Eliges con un gesto de tu cara. | Al resaltar la opción 1 |
| `opcion-pulsador` | Con un pulsador o la tecla Espacio. | Al resaltar la opción 2 |
| `opcion-teclado` | Con teclado, ratón o pantalla táctil. | Al resaltar la opción 3 |
| `camara-permiso` | Ahora vamos a aprender tu gesto. Si el navegador pide permiso para la cámara, pide a quien te acompaña que pulse Permitir. Tu imagen no sale de este equipo. | Al elegir «Sin manos», antes de calibrar |
| `asi-luz` | Así se usa. Una luz recorre la pantalla por partes. Cuando llegue a lo que quieres, elígelo: primero la parte y luego el botón. | Pantalla «Así se usa», frase 1 |
| `asi-subir-bajar` | Para ver más arriba o más abajo, elige Subir o Bajar, a la derecha. | Pantalla «Así se usa», frase 2 |
| `asi-volver` | Si te equivocas, elige Volver. | Pantalla «Así se usa», frase 3 |
| `practica-gesto` | Practiquemos. Cuando la luz esté sobre Entendido, haz tu gesto. | Práctica tras calibrar el gesto |
| `practica-pulsador` | Practiquemos. Cuando la luz esté sobre Entendido, pulsa Espacio o tu pulsador. | Práctica tras elegir pulsador |
| `practica-bien` | Muy bien. Así se elige. Ya puedes empezar tu matrícula. | Al superar la práctica |
| `teclado-listo` | Listo. Usa la matrícula como cualquier página web. | Al elegir teclado o ratón |
| `gesto-listo` | Haz tu gesto para empezar. | En cada visita siguiente, al arrancar la cámara |

La fuente de verdad del texto es `apps/web/src/ui/a11y/onboarding/guion.ts`; si cambia una frase, se cambia allí y se vuelve a grabar su audio.
