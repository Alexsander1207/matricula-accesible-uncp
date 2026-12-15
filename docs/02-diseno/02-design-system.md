---
name: Sistema de diseño del Release 1
description: Identidad, principios, tokens, foco, objetivos, movimiento y componentes del portal de matrícula accesible.
version: 0.1
estado: Propuesto (pendiente de revisión de alex)
fecha: 2026-12-14
---
# 02 · Sistema de diseño

> **Nota de implementación.** La app aplica este sistema con el rediseño v2 (estilos por capas y tokens en `apps/web/src/ui/styles`). La franja de aviso de prototipo que se proponía en §1.2 y §9 **no se implementó**: por decisión de alex la interfaz no muestra ningún aviso de datos de prueba (`docs/03-arquitectura/06-implementacion.md` D10 y ADR-21). Esas filas se dejan marcadas como reemplazadas.

Fuentes de verdad: `tokens/tokens.json` (valores), `tokens/contraste.py` y `03-contraste.md` (contraste medido), `01-user-flow.md` (pantallas y costos). Este documento explica y justifica; si un valor difiere de `tokens.json`, manda `tokens.json`.

Reglas de redacción: **SUPUESTO** = valor sin fuente verificable, con su justificación. **PROVISIONAL** = valor reservado que fijará la especificación del barrido (otro hilo). **NO VERIFICADO** = dato que no pude confirmar en fuente oficial. Las guías del responsable de diseño inclusivo (J06, J07) y del responsable de evaluación WCAG (F03) todavía no existen; lo que dependa de ellas es SUPUESTO a validar. Este documento **no afirma conformidad WCAG**: dice que los valores superan los umbrales que se calcularon.

## 1. Identidad visual y aviso de prototipo

### 1.1 Qué pude verificar de la UNCP

| Dato | Resultado | Fuente |
|---|---|---|
| Color institucional | **Verde.** Tono exacto **NO VERIFICADO** | Ficha de la universidad en Wikipedia (campo «Colors: green»), fuente secundaria: <https://en.wikipedia.org/wiki/National_University_of_the_Center_of_Peru> |
| Código hex del color, sea institucional o del sitio | **NO VERIFICADO.** El sitio oficial no pudo analizarse | Desde este entorno la conexión directa a `www.uncp.edu.pe` fue rechazada por la red. La lectura de la portada <https://www.uncp.edu.pe/> mediante la herramienta de lectura no devolvió códigos de color ni variables CSS |
| Tipografía | **NO VERIFICADO.** Solo se vio que el sitio usa fuentes web (Elementor con Google Fonts activo), sin nombre de fuente | <https://www.uncp.edu.pe/> |
| Logo | El encabezado usa un archivo `logo-uncp-2024` y el pie `Logo-blanco`; la portada muestra el lema «Somos del Centro Somos del Perú» | <https://www.uncp.edu.pe/> |
| Manual de identidad visual | **No encontrado** en la web ni en la búsqueda. El responsable de comunicaciones de la UNCP podría tenerlo | Búsqueda web sin resultados de la UNCP |

Consecuencia honesta: no tengo ningún código hex oficial. Lo que se usa abajo es un verde **supuesto** que sirve de referencia visual. Cuando alex consiga el logo en alta calidad o el manual, se mide el color real y se reemplaza `brand-ref` en `tokens.json`; los demás colores no cambian, porque el color de marca es decorativo.

### 1.2 Decisión

| Aspecto | Decisión | Justificación |
|---|---|---|
| Matiz | Verde, familia del verde de la UNCP | Es el único dato institucional encontrado (secundario) |
| `brand-ref` | `#2E9D4F` (SUPUESTO, NO VERIFICADO), **solo decorativo** | Medido: sobre blanco 3,47:1; **no cumple 4,5:1** como texto ni con texto blanco encima (ver `03-contraste.md` §5) |
| `primary` (botones, enlaces, acentos con texto) | `#17663A` en claro: 7,00:1 con texto blanco; `#6FD39A` en oscuro; `#FFE600` en alto contraste | Misma familia verde, oscurecida hasta cumplir con margen. La diferencia con la marca es **deliberada**: la accesibilidad manda |
| Uso del verde de referencia | Franja decorativa de 8 px bajo el encabezado y detalles de ilustración; nunca texto, nunca único indicador de estado, foco o control; se omite en alto contraste | Sin texto no hay umbral de texto; como adorno no transmite información |
| Tipografía | Pila del sistema: Segoe UI, system-ui, Roboto, Arial | La fuente de la UNCP no está verificada; además, sin descarga de fuentes la demo funciona sin conexión (RNF-FIA-04) y sin terceros (RNF-SEG-02) |
| Escudo y logo oficial | **No se usan.** Se usa un texto de marca propio: «Matrícula accesible · Prototipo UNCP» | Un escudo en este portal lo haría pasar por el sitio oficial; no tenemos permiso |
| Aviso de prototipo | **Reemplazado por D10 / ADR-21:** la interfaz no muestra aviso de datos de prueba. Propuesta original: franja permanente en el encabezado que decía que era un prototipo académico y no el portal oficial | Propuesta original: que nadie confunda esto con el portal real. Se descartó por decisión de alex |

**Conflicto institucional contra accesibilidad (informado a alex):** el verde institucional, tal como lo supongo, **no sirve como color de botón con texto blanco ni como color de texto sobre fondo claro**. Se resolvió oscureciendo el verde para `primary` (de 3,47:1 a 7,00:1). El portal se parecerá a la UNCP por matiz, no por tono exacto. Si el verde oficial real es más claro o más oscuro, cambia el cálculo; se vuelve a ejecutar `contraste.py`.

## 2. Principios de diseño

Breves, derivados de `00-vision.md` §4 y de la investigación; cada uno con su razón.

| # | Principio | Razón | Requisitos |
|---|---|---|---|
| 1 | **Una acción por pantalla, nada escondido.** Cada pantalla tiene una tarea y 2 a 6 grupos de barrido | Cada control extra cuesta activaciones y tiempo (modelo de costo) | RNF-INT-24, RF-AUT-01 |
| 2 | **Todo con una sola tecla o con voz sin trucos.** Nada requiere arrastrar, gestos, precisión ni velocidad | Misión del proyecto | RF-NAV-13, 14, RF-BAR-01 |
| 3 | **El estado se dice con palabras**, además de color e ícono | P1 y P2 no deben adivinar; el color solo no es accesible | RNF-INT-20, RF-ERR-06, RF-CAT-10 |
| 4 | **Lo reversible es barato; lo irreversible, doble.** «Deshacer», «Volver» y «Editar plan» a un paso; matricularse en dos pasos | Equivocarse con barrido es frecuente | RF-MAT-03, RNF-INT-31, RF-CNF-03 |
| 5 | **Nunca perder lo hecho ni imponer prisa.** Reserva extensible, autoguardado, avisos que no desaparecen | Fatiga y lentitud no pueden costar el cupo | RF-MAT-08 a 10, RF-BOR-01, RF-ERR-07 |
| 6 | **El mismo texto visible es el nombre accesible.** Los botones dicen lo que hacen y el nombre accesible lo contiene | Voice Access activa por texto visible | RNF-INT-11, RNF-COM-02 |
| 7 | **El ajuste se ve al instante y no rompe nada.** Cambiar letra o contraste no recarga ni mueve el foco | El estudiante debe poder probar sin riesgo | RF-AJU-09 |
| 8 | **Marca sin sacrificar contraste.** Se usa verde de la UNCP solo donde cumple; el resto se deriva | Ver §1 | RNF-INT-04, 05 |

## 3. Color

### 3.1 Temas

Tres temas, con los mismos nombres de token (`color.<tema>.<token>`). Claro es el predeterminado. **Alto contraste** (RF-AJU-03) está en el Release 1; **oscuro** (RF-AJU-04, prioridad Media) queda diseñado en tokens pero fuera de la demo. La selección inicial puede seguir al sistema (`prefers-color-scheme`, `forced-colors`) **[SUPUESTO]**.

| Token | Claro | Oscuro | Alto contraste |
|---|---|---|---|
| `bg` | #FFFFFF | #0E1511 | #000000 |
| `surface` | #F3F6F4 | #16201A | #000000 (se separa con borde de 2 px) |
| `surface-alt` | #E4EAE6 | #1F2C24 | #1A1A1A |
| `text` | #14201A | #EEF4F0 | #FFFFFF |
| `text-muted` | #3E4C44 | #B7C4BC | #E6E6E6 |
| `link` | #0B5A2B | #7FD6A0 | #8CE0FF |
| `primary` / `text-on-primary` | #17663A / #FFFFFF | #6FD39A / #06130B | #FFE600 / #000000 |
| `border` | #5D6B63 | #8A9890 | #FFFFFF |
| `error-text` / `error-bg` | #8F1D1D / #FBEAEA | #FFB4AB / #3A1614 | #FFB3B3 / #000000 |
| `warning-text` / `warning-bg` | #6B4200 / #FFF3D6 | #FFD27A / #3A2A08 | #FFE08A / #000000 |
| `success-text` / `success-bg` | #0F5132 / #E3F4EA | #8FE0B0 / #10301E | #9CFFC2 / #000000 |
| `info-text` / `info-bg` | #0B4A7A / #E6F0F9 | #9CCBF2 / #10283D | #B3E0FF / #000000 |
| `focus-outer` / `focus-inner` | #0A0F0C / #FFFFFF | #FFFFFF / #0A0F0C | #FFE600 / #000000 |
| `brand-ref` (decorativo) | #2E9D4F | #2E9D4F | no se muestra |

### 3.2 Resultado del cálculo

`contraste.py` evalúa **105 parejas de uso previsto** (35 por tema) con la fórmula de WCAG 2.x y **todas cumplen** su umbral: 4,5:1 para texto (7:1 en alto contraste, RF-AJU-03) y 3:1 para componentes (RNF-INT-04, 05). Además publica la matriz completa texto × fondo de cada tema (§3 de `03-contraste.md`) con las combinaciones que **no** hay que usar (p. ej. texto normal sobre `primary` o `scan-label-bg`).

Valores representativos (claro): `text` sobre `bg` 16,78:1; `text-muted` sobre `surface-alt` 7,41:1; `link` sobre `surface-alt` 6,85:1; `border` sobre `surface-alt` 4,59:1; `text-on-primary` sobre `primary` 7,00:1. En alto contraste todas las parejas de texto de uso previsto superan 7:1 (umbral de RF-AJU-03).

Reglas de uso:

1. El color nunca es el único portador de información (RNF-INT-20): errores, advertencias, éxito e información llevan **ícono con nombre accesible + texto**, en el orden «Error:», «Advertencia:», «Hecho:», «Aviso:».
2. Los enlaces dentro de texto van **subrayados**, en todos los temas.
3. Alto contraste añade **bordes de 2 px** a tarjetas y mensajes, porque `surface` y `bg` son iguales (`#000000`).
4. Texto deshabilitado queda exento del umbral, pero se evita: un control no disponible se deja con `aria-disabled` y un motivo visible («Sin cupos»); así sigue en el barrido y explica por qué no actúa.
5. Los colores del resaltado del barrido (`scan-*`) son **PROVISIONALES** (§7).

## 4. Tipografía

| Token | Valor | Nota |
|---|---|---|
| `font-family` | Segoe UI, system-ui, -apple-system, Roboto, Helvetica Neue, Arial, sans-serif | Pila del sistema, sin descarga (§1.2) |
| Escala de letra del panel (RF-AJU-02) | 100 % = 16 px, 125 % = 20 px, 150 % = 24 px, 200 % = 32 px, aplicada al `font-size` de `html` | Todo lo demás en `rem`, así escala con el ajuste y con el zoom del navegador. Los pasos intermedios son SUPUESTO; 200 % toma 1.4.4 [no releído] |
| Tamaños | `caption` 0,875 rem · `body` 1 rem · `body-lg` 1,125 rem (texto de botones y etiquetas) · `h3` 1,25 · `h2` 1,5 · `h1` 2 rem | Mínimo de 14 px a 100 % para cualquier texto (SUPUESTO) |
| Interlineado | 1,5 en párrafos, 1,25 en títulos | Valor de 1.4.12 [no releído] |
| Pesos | 400, 600, 700 | Los botones usan 600 |
| Ancho de párrafo | 70 ch | SUPUESTO |

Requisito de comportamiento: a 200 % y 320 px de ancho no hay pérdida de contenido ni scroll horizontal (RNF-INT-06, 07). A 200 % el texto base mide 32 px y 320 px de ancho alcanzan para unos 10 caracteres por línea: los títulos largos y los botones deben **partir en varias líneas**; ningún texto va truncado (`text-overflow: ellipsis` prohibido en texto necesario).

## 5. Objetivos, espaciado y diseño

| Token | Valor | Origen |
|---|---|---|
| `size.target-wcag-min` | 24 × 24 px | WCAG 2.5.8 [L], RNF-INT-01 |
| `size.target-min` | **44 × 44 px** en todos los controles del flujo | SUPUESTO de diseño (RNF-INT-02): 44 px viene de 2.5.5 (AAA) y de la consigna móvil; no hay fuente que lo fije para esta población. el responsable de diseño inclusivo (J06) lo confirmará |
| `size.target-large` | 56 px | RESERVADO Release 2: «Botones grandes» (RF-AJU-07). SUPUESTO |
| `size.target-gap` | 8 px entre objetivos adyacentes | SUPUESTO (RNF-INT-03, Should, Release 2; se adopta ya porque cuesta poco) |
| `space` | 0, 4, 8, 12, 16, 24, 32, 48, 64 px | Escala de 4 px, SUPUESTO |
| `radius` | 4, 8, 12 px | SUPUESTO |
| `border-width.control` | 2 px | Borde de controles; el borde de 1 px solo decora |
| `layout.breakpoint` | 320 (piso), 480, 768, 1024 px | 320 viene de RNF-INT-06; el resto es SUPUESTO. Demo de referencia: laptop de 1366 × 768 (SUPUESTO) |
| `layout.courses-per-page` | 6 | RF-CAT-03 |

Reflow: columna única en todas las pantallas y a todos los anchos; a ≥ 768 px solo se ensancha el contenedor (máx. 72 rem), no se agregan columnas, porque las columnas rompen el orden de lectura que el barrido recorre (RF-NAV-05, conflicto C-07 de `05`).

## 6. Foco visible

Receta (token `focus.css`): `outline: 3px solid var(--focus-outer); outline-offset: 2px; box-shadow: 0 0 0 2px var(--focus-inner);`

- **Anillo de dos tonos.** `focus-outer` (3 px) es el indicador; `focus-inner` (2 px) rellena el hueco y separa el anillo del control, de modo que el contraste exigido se cumple **contra el fondo y contra el propio control**, sea cual sea su color.
- Medido (claro): `focus-outer` contra `bg` 19,33:1, contra `surface` 17,76:1, contra `surface-alt` 15,84:1 y contra `focus-inner` 19,33:1; `focus-inner` contra `primary` 7,00:1. Oscuro y alto contraste también cumplen (ver `03-contraste.md` §2). Umbral: 3:1.
- Grosor: 3 px de indicador (RF-NAV-03, SUPUESTO), 5 px en total con la parte interna; supera el mínimo de 2 px del criterio 2.4.13 [no releído, solo referencia].
- Se muestra con `:focus-visible` y también cuando el barrido enfoca el elemento (RF-BAR-30).
- **Prohibido** `outline: none` sin reemplazo. El foco no queda oculto bajo el encabezado fijo (RF-NAV-04): `scroll-padding-top` = alto del encabezado + 8 px.
- El anillo del foco y el resaltado del barrido **no son lo mismo** (§7): la especificación del barrido debe decidir cómo se ven cuando coinciden en el mismo elemento (el foco real se sincroniza, RF-BAR-30). Con los valores provisionales, `scan-item` contra `focus-outer` da 2,96:1 en claro, es decir, que **no** se distinguen por color solo; habría que distinguirlos por forma (sólido contra discontinuo) o por grosor.

## 7. Resaltado del barrido (tokens reservados, PROVISIONALES)

No defino el comportamiento del barrido: lo escribe la especificación del barrido. Aquí solo hay espacio de tokens y valores de arranque para poder calcular contraste.

| Token | Valor provisional | Requisito del que sale |
|---|---|---|
| `scan.item-width` | 4 px sólido, offset 2 px | RF-BAR-17 (≥ 4 px, SUPUESTO) |
| `scan.group-width` / `group-style` | 3 px, discontinuo | RF-BAR-18 (borde discontinuo, distinto del elemento) |
| `scan.label-font-size` | 0,875 rem | Etiqueta con el nombre del grupo |
| `scan.animation` | `none` | Conflicto C-10: sin animación |
| `scan.min-contrast-ui` | 3:1 | RF-BAR-17 |
| Colores `scan-item`, `scan-group`, `scan-label-bg`, `scan-label-text` | Claro: #B3261E, #6A1B9A, #6A1B9A, #FFFFFF. Oscuro y alto contraste: ver `tokens.json` | PROVISIONAL |

Contraste calculado (claro): `scan-item` contra `bg` 6,54:1, `surface` 6,01:1, `surface-alt` 5,36:1; `scan-group` contra `bg` 9,39:1; etiqueta 9,39:1. **Dos advertencias informativas** (no cuentan como incumplimiento porque el diseño usa offset): `scan-item` contra `primary` 1,07:1 (si el contorno se dibujara pegado a un botón principal no se vería); y `scan-item` contra `focus-outer` 2,96:1. Se declaran para que la especificación del barrido las resuelva.

## 8. Movimiento

| Token | Valor | Regla |
|---|---|---|
| `motion.duration-fast` | 120 ms | Cambio de estado de controles. SUPUESTO |
| `motion.duration-base` | 200 ms | Entrada de diálogos y panel de ajustes. SUPUESTO |
| `motion.reduced` | todas las duraciones a 0 ms | Se activa con «Reducir animaciones» (RF-AJU-05) y con `prefers-reduced-motion: reduce` al primer ingreso (SUPUESTO). Sin desplazamiento suave ni animación de entrada; los cambios de estado quedan visibles de forma estática |
| `motion.auto-motion-max` | 5 s | RNF-INT-21: no hay carruseles ni movimiento automático |
| `motion.flashes-max` | 3 por segundo | RNF-PRO-01: el diseño usa 0 |
| Resaltado del barrido | sin animación | C-10 |

La cuenta regresiva de la reserva (D02) se muestra como texto estático actualizado cada segundo **solo en el diálogo**; no se anuncia en una región viva cada segundo (ruido para lectores de pantalla). Se anuncia al aparecer el aviso y a los 30 y 10 s [SUPUESTO]. Pregunta abierta Q-4.

## 9. Componentes del Release 1

Cada fila: rol y nombre accesible, estados, teclado y requisitos. «Teclado» incluye barrido: la tecla de selección (Espacio) activa el elemento resaltado (RF-BAR-09), y el comportamiento nativo de Tab y flechas se conserva (RF-BAR-31). El nombre accesible **contiene siempre el texto visible** (RNF-INT-11).

| Componente | Rol (HTML/ARIA) | Nombre accesible | Estados a diseñar | Teclado | Requisitos |
|---|---|---|---|---|---|
| **Enlace de salto** | `<a href="#main">` | «Saltar al contenido» | Oculto, visible con foco | Tab (primer foco), Enter | RF-NAV-06 |
| **Encabezado de la aplicación** | `<header>` con `<nav>` | Región «Principal» | Autenticado, no autenticado (reducido); móvil: los 5 enlaces se apilan | Tab recorre Inicio, Cursos, Mi plan, Ajustes, Cerrar sesión, en el mismo orden en todas las pantallas | RF-NAV-05, 07; RF-AJU-01; RF-AUT-08; RNF-INT-12 |
| **Franja de aviso de prototipo** | Reemplazada por D10 / ADR-21: no se implementa | — | — | — | RF-DEM-02 (ver D10) |
| **Botón** | `<button>` | Texto visible, p. ej. «Agregar», «Quitar», «Confirmar matrícula» | Variantes primario, secundario, peligroso (Quitar); estados reposo, hover, foco, activo, `aria-disabled` con motivo, procesando (sin animación) | Enter y Espacio | RF-MAT-01, 02; RF-CNF-02; RNF-INT-02, 11, 17 |
| **Campo de texto** | `<input>` con `<label>` visible | La etiqueta visible: «Código de estudiante», «Contraseña» | Reposo, foco, error (texto + ícono + borde), con valor | Tab; escribir, pegar permitido; `autocomplete` `username` y `current-password` | RF-AUT-01 a 04, 06; RNF-INT-10, 11; RF-ERR-01, 02, 04, 05 |
| **Tarjeta de curso** | `<article>` con encabezado | «Nombre del curso, código» | Normal, sin cupos (texto «Sin cupos»), ya en el plan («En tu plan»), cruce | Dos controles: «Ver detalle» y «Agregar» | RF-CAT-01, 02, 10; RF-VAL-04 |
| **Paginación** | `<nav aria-label="Páginas de cursos">` | «Anterior», «Siguiente», «Página 1 de N» | Anterior o Siguiente con `aria-disabled` en los extremos | Enter y Espacio | RF-CAT-03 |
| **Alternador de vista** | Dos `<a>` con `aria-current="page"` | «Sugeridos para mi ciclo», «Todos los cursos» | Actual, no actual | Tab; Enter | RF-CAT-11 |
| **Fila de plan** | Elemento de `<ul>` | «Curso, créditos, horario» y «Quitar» con el nombre del curso en `aria-label` que **contiene** «Quitar» | Normal, quitado (aparece «Deshacer») | Enter y Espacio | RF-MAT-02 a 05 |
| **Lista de horario** | `<ul>` ordenado por día y hora | Encabezado «Horario» | Con cruce marcado en texto | No enfocable | RF-MAT-05; RNF-ADE-04 |
| **Indicador de reserva** | `<p>` texto + `role="timer"` solo en el diálogo | «Cupos reservados hasta HH:MM» | Activa, por vencer, vencida (V5) | No enfocable; el botón «Mantener mi reserva» sí | RF-MAT-08 a 11; RNF-INT-26 |
| **Alerta en línea** | `role="alert"` (error) o `role="status"` (resto) | «Error: …», «Advertencia: …», «Hecho: …», «Aviso: …» | 4 tipos × 3 temas; **persistente**, nunca se cierra por tiempo | No roba el foco, salvo el resumen de errores en envío | RF-ERR-01, 02, 04, 05, 06, 07; RNF-INT-18, 20 |
| **Región de estado** | `aria-live="polite"` | Sin nombre visible | Mensajes: curso agregado, total de créditos, matrícula registrada | No enfocable | RF-MAT-06, RF-CNF-07; RNF-INT-18 |
| **Diálogo modal** (D01, D02, D03) | `<dialog>` con `role="alertdialog"` (D01, D02) o `dialog` (D03) | Título del diálogo | Abierto, cerrado; el foco entra al diálogo y vuelve al control de origen | Esc cierra; Tab confinado; el barrido se limita al diálogo | RF-BAR-27; RF-NAV-02; RF-MAT-10; RF-ERR-07 |
| **Panel de ajustes** (P06) | `<dialog>` lateral modal | «Ajustes de accesibilidad» | Abierto, cerrado; a 320 px ocupa todo el ancho | Esc cierra; confinado | RF-AJU-01, 09, 10, 12; RF-BAR-27 |
| **Grupo de opciones (radio)** | `<fieldset>` + `<input type="radio">` | «Tamaño de letra: 100 %, 125 %, 150 %, 200 %»; «Tema» | Seleccionado, no seleccionado | Flechas dentro del grupo; Tab entra y sale | RF-AJU-02, 03; RNF-INT-27 |
| **Interruptor** | `<button role="switch" aria-checked>` | «Modo barrido», «Reducir animaciones» (el texto visible del botón es el nombre) | Activado, desactivado | Espacio y Enter | RF-AJU-05; RF-BAR-02 |
| **Control de velocidad** | Dos `<button>` + `<output>` | «Más lento», «Más rápido»; valor «Intervalo: 2,0 s» | En el límite, el botón queda `aria-disabled` con texto | Enter y Espacio | RF-AJU-06; RF-BAR-08 |
| **Indicador de modo de barrido** | `<p role="status">` visible fijo | «Barrido activo» o «Barrido en pausa» | Activo, pausa, apagado | No enfocable | RF-BAR-16, 22 |
| **Resaltado de barrido** (elemento y grupo) | Estilo sobre el elemento enfocado; etiqueta del grupo con `aria-hidden` | El del elemento resaltado | Elemento, grupo, pausa | — | RF-BAR-17, 18, 21 (PROVISIONAL) |
| **Resumen de revisión** | `<section>` con encabezado | «Revisa tu matrícula» | Normal, con error de validación (V6) | Foco inicial en el encabezado; Tab a «Editar plan», «Confirmar matrícula» | RF-CNF-01 a 04; RNF-INT-31 |
| **Comprobante** | `<dl>` | «Comprobante de matrícula» | Mostrado | Foco inicial en el encabezado (RF-CNF-12) | RF-CNF-06, 07, 12 |
| **Encabezado de página** | `<h1>` único | Título de la vista | — | Recibe el foco al cambiar de vista (`tabindex="-1"`) | RF-NAV-10; RNF-INT-14 |

Requisitos transversales y qué componente los lleva: etiquetas y nombre accesible (RNF-INT-10, 11) en todos los controles; un solo `<main>` y landmarks (RNF-INT-12) en el esqueleto de página; título único e idioma `es-PE` (RNF-INT-14, 15) en la plantilla; sin listas nativas ni selectores de fecha (RNF-INT-27): las opciones se resuelven con radios y botones; sin cambio de contexto al enfocar (RF-NAV-11, 12): ningún componente navega al recibir el foco; sin atajos de un carácter (RF-NAV-08).

## 10. Entrega a Figma (estrategia A)

1. `tokens.json` se importa como variables de Figma (colecciones: Color con 3 modos «Claro», «Oscuro», «Alto contraste»; Tipografía; Espaciado; Objetivos). El script de contraste es la validación; Figma no recalcula.
2. Las pantallas P01 a P08, D01 a D03 y las variantes V1 a V7 se construyen como HTML semántico que consume los mismos tokens (otro hilo) y se capturan a Figma.
3. Los nombres de capas y variables siguen los IDs de este documento (`P03`, `D01`, `V2`) para trazar pantalla → requisito.
4. A 320 px, 1024 px y con los tres temas deben existir capturas de al menos P01, P03 y P07.

## 11. Decisiones de alex, supuestos y preguntas abiertas

### Decisiones que alex debe revisar

| ID | Decisión propuesta | Alternativa | Impacto |
|---|---|---|---|
| DS-1 | Oscurecer el verde de la UNCP para `primary` (7,00:1) y dejar el verde de referencia solo decorativo | Usar el verde de referencia en botones con texto negro (6,05:1) | Con texto negro el botón cumple, pero parece menos «institucional» y mezcla polaridades entre temas |
| DS-2 | No usar escudo ni logo oficial; usar un texto de marca propio | Pedir autorización a la UNCP para el logo | Evita parecer un sitio oficial. El aviso de prototipo se descartó (D10) |
| DS-3 | Fuente del sistema (Segoe UI) | Descargar la fuente de la UNCP cuando se identifique | La demo funciona sin conexión; se pierde identidad tipográfica |
| DS-4 | Alto contraste **solo oscuro** (fondo negro, amarillo) | Añadir alto contraste claro (fondo blanco, negro y azul) | Cubre a quien prefiere fondo claro; cuesta una paleta más y pruebas |
| DS-5 | Objetivos de 44 px en el flujo obligatorio | 48 o 56 px | Mayor objetivo, menos errores y menos contenido por pantalla; 56 px queda reservado como ajuste |
| DS-6 | Solo claro y alto contraste en la demo; oscuro diseñado pero no expuesto | Exponer oscuro | Ahorra pruebas del Release 1 |
| DS-7 | Pantallas en HTML semántico antes de Figma | Diseñar en Figma primero | Ya decidido por alex como estrategia A |

### Supuestos a validar (resumen)

Todos los valores marcados SUPUESTO arriba: 44 px de objetivo, 8 px de separación, 3 px de grosor de foco, paso de 125 % y 150 %, 14 px mínimo de texto, escala de espaciado, duraciones de movimiento, anchos de punto de corte, 70 ch, comportamiento de `prefers-reduced-motion` como valor inicial, colores de marca. Los valida el responsable de diseño inclusivo (J06, J07) y, para 2.5.8 y 2.4.7, el responsable de evaluación WCAG (F03).

### Preguntas abiertas

1. **Q-1** ¿Puedes conseguir el manual de identidad visual de la UNCP o un logo en alta calidad (o abrir uncp.edu.pe, inspeccionar un botón con F12 y darme su color de fondo)? Con eso se mide el verde real y se reemplaza `brand-ref`.
2. **Q-2** ¿Quién en el grupo puede validar el tono de verde y la tipografía frente a la identidad de la UNCP?
3. **Q-3** ¿Las guías J06 y J07 del responsable de diseño inclusivo ya existen? Si llegan con valores distintos (p. ej. 48 px, 2 px de foco), prevalecen tras tu revisión.
4. **Q-4** La cuenta regresiva de la reserva: ¿se actualiza cada segundo en pantalla (más natural para alguien con visión normal) o solo al abrir el aviso (menos movimiento)? Afecta a la regla «sin información que se actualice sola» (WCAG 2.2.2 no es de los cinco del grupo; pendiente del responsable de evaluación WCAG).
5. **Q-5** ¿Hay un alto contraste preferido por estudiantes con baja visión asociada? No hay dato; solo se asume.
