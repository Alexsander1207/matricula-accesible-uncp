---
name: Decisiones de arquitectura (ADR) del Release 1
description: 24 ADR con opciones, decisión, consecuencias y trazabilidad; stack con versiones verificadas.
version: 0.2
estado: Decidido (etapa 3, por encargo de alex: decidir sin esperar revisión; vetos al final)
fecha: 2026-12-14
---
# 01 · Decisiones de arquitectura (ADR)

**Leyenda.** [V] versión o dato verificado hoy (registro npm, documentación oficial de Vercel). [NV] no verificado: comprobar antes de afirmarlo en el informe. **SUPUESTO**: valor elegido por criterio, sin fuente. Los IDs de requisitos son los del Release 1 (`07-release-1-demo.md`). Roles en vez de nombres: Responsable web, Responsable de diseño inclusivo, Responsable de evaluación WCAG, Responsable de calidad.

> **Cómo se implementó.** Lo que cambió al programar (Node 24 en vez de 26, Service Worker propio en vez de vite-plugin-pwa, puertos extra, etc.) está en [`06-implementacion.md`](06-implementacion.md), decisiones D1 a D13.

## 0. Impulsores de la arquitectura
Lo que de verdad condiciona el diseño (todo lo demás se resuelve con buenas prácticas):

| # | Impulsor | Requisitos | Consecuencia arquitectónica |
|---|---|---|---|
| I-1 | Un motor de barrido que intercepta Espacio **antes** que el navegador y no duplica acciones | RF-BAR-01…38 (25 en R1), RF-BAR-37, RNF-MAN-04 | Módulo independiente, sin framework, con control total del manejo de teclado; nada de librerías de componentes que capturen Espacio |
| I-2 | Estado vivo entre vistas: plan, reserva con cuenta regresiva, barrido activo, región de estado | RF-MAT-06, 08…10, RF-BAR-24, 25, RNF-INT-18 | Aplicación de una sola página (SPA): una navegación no puede recargar el documento |
| I-3 | Gestión de foco explícita en cada cambio de vista y diálogo | RF-NAV-10, RF-CNF-03, 12, RF-ERR-04, RF-BAR-27 | Servicio de foco y enrutador con gancho de «vista cambiada» |
| I-4 | Ajustes en vivo ≤ 300 ms sin perder plan ni foco | RF-AJU-09, OBJ-07 | Temas y escala como atributos en `<html>` + variables CSS; sin recargar ni re-renderizar el árbol |
| I-5 | Demo en vivo sin depender de red; datos ficticios; nada a terceros | RNF-FIA-04, RNF-SEG-02, RF-DEM-01 | Sin backend en R1; datos empaquetados; funcionamiento sin conexión |
| I-6 | Evidencia verificable de accesibilidad y trazabilidad a pruebas | RNF-MAN-02, 08, RNF-ADE-02, 03 | Dominio puro testeable, pruebas en Chromium real, axe y contraste en CI |
| I-7 | Uso real sin manos (15-dic): gesto, cabeza y voz, sin servidor y sin enviar la imagen | RF-BAR-39, RF-AJU-18, RF-VOZ-11, RF-VOZ-02, 07, 09, RNF-SEG-07, RNF-EFI-07 | Entradas como adaptadores detrás de puertos (`FaceSource`, `TtsPort`); todas llegan al barrido o a un clic normal; el resto de la app no sabe de dónde vino la pulsación |

## Resumen de la stack (Release 1)
| Capa | Elección | Versión |
|---|---|---|
| Entorno de ejecución | Node.js LTS (en `engines`) | 26.x [V: LTS «Lithium» en nodejs.org; Vercel acepta `"node": "26.x"` en `engines`] |
| Gestor de paquetes | pnpm con *workspaces* | Fijar al crear la repo (`packageManager`) |
| Lenguaje | TypeScript `strict` | **6.0.x** [V]. No 7.0: `typescript-eslint` 8.76 exige `typescript <6.1.0` [V] |
| UI | React + React DOM | 19.3.x [V] |
| Empaquetador | Vite + `@vitejs/plugin-react` | 8.4.x + 6.3.x [V: el plugin exige `vite ^8`] |
| Enrutador | React Router (modo declarativo/datos, solo cliente) | 8.5.x [V: exige `react >=19.2.7`, Node ≥ 22.22] |
| Estado | Zustand (+ `persist`) | 5.1.x [V] |
| Validación de datos | Zod | 4.x [V 4.6.7] |
| Íconos | lucide-react | 1.x [V 1.91.0] |
| Sin conexión | vite-plugin-pwa (Workbox) | 2.0.x [V: admite `vite ^8`] |
| Pruebas unitarias y de componentes | Vitest (+ modo navegador con Playwright) | 5.1.x [V: admite `vite ^8`, Node ≥ 22.12] |
| E2E y accesibilidad | Playwright Test + @axe-core/playwright | 1.66.x + 4.14.x [V] |
| Lint | ESLint **9** + typescript-eslint + eslint-plugin-jsx-a11y | 9.39.x [V]. No ESLint 10: `jsx-a11y` 6.10.2 declara `eslint ≤ ^9` [V] |
| Visión por computadora (cámara) | `@mediapipe/tasks-vision` (Face Landmarker), cargado bajo demanda, servido desde el propio dominio | 1.3.0 (ADR-22, ADR-24) |
| Voz | `speechSynthesis` del navegador (Web Speech API), sin dependencias | — (ADR-23) |
| Despliegue | Vercel (Git, previsualización por PR) + GitHub Actions | — |

---

## ADR-01 · Estilo arquitectónico: SPA con núcleo de dominio puro (puertos y adaptadores)
**Contexto.** I-1…I-6. Equipo pequeño, plazo de curso, necesidad de defender el diseño con C4 y UML.
**Opciones.**
| Opción | Pros | Contras |
|---|---|---|
| A. Componentes con la lógica dentro (típico de React) | Rápido al inicio | Cruces, créditos y reserva quedan mezclados con la UI: difíciles de probar con 12 casos de borde (RNF-ADE-02) y de trazar |
| **B. Capas: dominio puro → casos de uso → puertos → adaptadores; UI como cliente** | Dominio probado sin navegador; cambiar almacenamiento local por Supabase o API = otro adaptador; diagramas C4 nivel 3 limpios | Algo más de código y disciplina de dependencias |
| C. Microfrontends o backend separado | — | Sobredimensionado para 10 pantallas |
**Decisión.** B. Reglas de dependencia: `domain` no importa nada; `application` importa `domain` y define puertos; `infrastructure` implementa puertos; `ui` usa `application`. El motor de barrido es un paquete aparte (ADR-09). Se hacen cumplir con `no-restricted-imports` de ESLint (o dependency-cruiser) en CI.
**Consecuencias.** + Testeabilidad (RNF-MAN-08), sustitución de datos (RNF-FLE-02). − Requiere explicar la estructura en el README (RNF-MAN-01).
**Motivan.** RNF-MAN-04, RNF-MAN-08, RNF-FLE-02, RNF-ADE-02, 03.

## ADR-02 · Framework y modo de renderizado: React + Vite, SPA renderizada en cliente
**Contexto.** I-2 e I-3 exigen un documento que no se recargue. Todo el portal está detrás del ingreso: no hay SEO ni contenido público que justifique renderizar en servidor.
| Opción | Pros | Contras para ESTE producto |
|---|---|---|
| Astro con islas | HTML estático, JS mínimo, muy bueno para sitios de contenido | Es multipágina por defecto: cada navegación recarga y reinicia el motor de barrido, la cuenta regresiva y las regiones vivas. Mantener estado entre páginas exige su enrutador de cliente con `transition:persist` y estado compartido entre islas: se termina construyendo una SPA con más piezas. La ventaja (poco JS) no aporta en una app 100 % interactiva |
| Next.js (App Router) | Integración nativa con Vercel, ecosistema | Renderizado en servidor y Server Components sin beneficio aquí; dependencia de servidor y más superficie que puede fallar en vivo; `output: export` lo reduce a una SPA más pesada; más difícil de dejar sin conexión |
| SvelteKit | Compilado, ligero, buen manejo de estado | Ecosistema de pruebas y lint de accesibilidad más pequeño; menos conocido por quienes documentan |
| Vue + Vite | Comparable a React | Sin ventaja diferencial; mismo razonamiento |
| HTML + Web Components sin framework | Control total, cero dependencias | Más código propio para estado, enrutamiento y pruebas de componentes |
| **React 19 + Vite 8 (SPA, CSR)** | El estado vive mientras dura la sesión; foco y anuncios bajo control; el ecosistema de accesibilidad y pruebas más grande (Testing Library, jsx-a11y, axe); Vite sirve estático en Vercel sin adaptador [V: docs de Vercel] | Hay que resolver a mano lo que el servidor daría: reescritura a `index.html` (ADR-17), foco y título por vista (ADR-13); presupuesto de JS (ADR-18) |
**Decisión.** React 19 + Vite 8, SPA con división de código por ruta. Sin SSR.
**Consecuencias.** + I-2 resuelto por construcción. − La primera carga depende de JS (aceptable: demo en Chrome actual, RNF-COM-01).
**Motivan.** RF-BAR-24, 25, RF-MAT-08…10, RF-NAV-10, RNF-FIA-04, RNF-EFI-02.

## ADR-03 · Lenguaje y tipado: TypeScript 6.0 estricto + Zod en los bordes
**Opciones.** JavaScript con JSDoc (menos fricción, menos garantías); TypeScript 7.0 (compilador nuevo, más rápido, pero hoy incompatible con `typescript-eslint` [V]); **TypeScript 6.0.x**.
**Decisión.** TS 6.0.x con `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`. Los datos que entran desde fuera del código (JSON de cursos, `localStorage`) se validan con **Zod 4** y se convierten en tipos del dominio; un dato persistido inválido se descarta y se registra, no rompe la app.
**Consecuencias.** Revisar TS 7 cuando `typescript-eslint` lo admita (tarea de mantenimiento, no bloquea).
**Motivan.** RNF-FLE-02, RNF-FIA-02, RNF-ADE-04.

## ADR-04 · Enrutamiento: React Router 8 en cliente con gancho de cambio de vista
**Opciones.** React Router 8 [V] (estándar de facto, conocido); TanStack Router (tipado de rutas más fuerte, menos conocido); enrutador propio mínimo (10 rutas; control total, pero reinventa historial y carga diferida).
**Decisión.** React Router 8 en modo SPA (sin su modo *framework*). Un componente `ViewLifecycle` por ruta, tras pintar: (1) fija `document.title` único (RNF-INT-14), (2) mueve el foco al `h1` con `tabindex="-1"` (RF-NAV-10), (3) emite `scan:view` (contrato del barrido §4.2), (4) limpia la región de estado si corresponde. Guardas de ruta: sin sesión → ingreso; plan vacío → no se entra a revisión.
**Rutas R1.** `/ingreso`, `/inicio`, `/cursos?vista=sugeridos|todos&pagina=n`, `/cursos/:codigo`, `/mi-plan`, `/revision`, `/comprobante/:id`. Ajustes y avisos son diálogos, no rutas.
**Motivan.** RF-NAV-07, 10, RNF-INT-14, RF-CAT-03, 11.

## ADR-05 · Estilos, tokens y temas
**Contexto.** `tokens.json` (formato DTCG) ya es la fuente única y `contraste.py` valida 105 parejas. Hay 3 temas, 4 escalas de letra y «Reducir animaciones», que deben cambiar en ≤ 300 ms.
| Opción | Pros | Contras |
|---|---|---|
| Tailwind 4 | Productivo; `@theme` usa variables CSS | Duplica la fuente de verdad (tokens en JSON y en `@theme`); clases largas dificultan revisar estados de foco y barrido; menos legible para quienes documentan |
| CSS-in-JS (runtime) | Temas dinámicos | Costo de ejecución en cada cambio; choca con CSP estricta (ADR-19) |
| vanilla-extract | Tipado | Otra herramienta de compilación |
| **Variables CSS generadas desde `tokens.json` + CSS Modules + `@layer`** | Una sola fuente; cambiar tema = cambiar un atributo (sin re-render); CSS estándar, auditable | Escribir CSS a mano |
**Decisión.** Generador de tokens (Style Dictionary 5 [V 5.8.0] o el script `make_tokens_css.py` existente portado a TS; elegir uno al crear la repo) → `tokens.css`. Capas: `@layer reset, tokens, base, components, utilities, scan`. La capa `scan` va última para que el resaltado del barrido gane siempre. Ajustes como atributos en `<html>`: `data-theme`, `data-font` (100/125/150/200, escala en `rem`), `data-motion="reduced"` (todas las duraciones a 0; inicial = `prefers-reduced-motion`). Íconos **lucide-react** siempre con texto visible y `aria-hidden="true"` (RF-ERR-06, RNF-INT-20). Tipografía empaquetada localmente (sin CDN de fuentes, ADR-19).
**Consecuencias.** CI ejecuta `contraste.py` sobre `tokens.json` (falla si una pareja no cumple). Animaciones con CSS (`transition`), nunca imprescindibles para entender un estado (C-10).
**Motivan.** RF-AJU-02, 03, 05, 09, RNF-INT-04, 05, RF-BAR-17, 18, RNF-PRO-01.

## ADR-06 · Componentes: biblioteca propia sobre HTML nativo, sin librería *headless*
**Contexto.** I-1. El motor activa con `el.click()` y cancela Espacio en fase de captura (barrido §5.4).
**Opciones.** React Aria Components o Radix (accesibles, probados), **o** componentes propios sobre `button`, `a`, `input`, `fieldset`, `<dialog>`.
**Decisión.** Componentes propios sobre elementos nativos y `<dialog>.showModal()`. Motivo: las librerías *headless* implementan su propio manejo de pulsación y teclado (p. ej. activar con Espacio en `keyup` desde JS) **[NV: no se probó cada librería]**, lo que añade un segundo manejador de Espacio que el motor no controla: exactamente el riesgo RB-01. Con HTML nativo el comportamiento lo define el navegador y lo cubre la prueba CP-08. Catálogo R1: `Button`, `LinkButton`, `TextField`, `RadioGroup`, `Switch`, `Stepper` (velocidad), `Dialog`/`AlertDialog`, `InlineAlert`, `CourseCard`, `Pagination`, `ScheduleList`, `ReservationTimer`, `ScanStatus`, `SkipLink`, `PageHeading`. Cada uno con historia de prueba en Vitest (modo navegador).
**Consecuencias.** + Sin conflicto de teclado; menos dependencias. − Más trabajo propio; se compensa con el catálogo corto.
**Motivan.** RF-BAR-37, RNF-INT-17, 27, RNF-COM-02.

## ADR-07 · Gestión de estado: almacenes Zustand por contexto + dominio puro
**Opciones.** Context + `useReducer` (sin dependencias, pero re-render amplio y difícil de leer fuera de React); Redux Toolkit (robusto, mucho ceremonial); XState para todo (excelente para flujos, pesado para datos simples); **Zustand 5** [V].
**Decisión.** Cuatro almacenes pequeños: `sessionStore`, `planStore`, `settingsStore`, `reservationStore`. Los almacenes **solo orquestan**: llaman a funciones puras del dominio (`addCourse(plan, course, catalog) → Result`) y a puertos. Zustand se lee también fuera de React (el servicio de reserva y el puente del barrido lo necesitan). Persistencia con `persist` sobre el puerto de almacenamiento (ADR-11).
**Motivan.** RF-MAT-01…06, RF-AJU-09, 10, RF-BOR-01, RNF-EFI-02.

## ADR-08 · Temporizador de reserva: plazos absolutos y un solo reloj
**Contexto.** RF-MAT-08 (30 min desde la última acción), RF-MAT-09 (extender ≥ 10 veces), RF-MAT-10 (aviso a 60 s con foco), RF-DEM-06 (90 s en demostración), barrido §4.4 (toda pulsación aceptada es actividad).
**Opciones.** `setTimeout` por curso (deriva, se frena en pestaña oculta, difícil de restaurar tras recarga); temporizador en Web Worker (más preciso pero innecesario para 1 s de resolución); **plazo absoluto persistido + reloj inyectable**.
**Decisión.** `ReservationService` (capa de aplicación) guarda **una reserva por plan** con `expiresAt` (epoch ms) en almacenamiento; un `Clock` (puerto) da `now()` y un `ticker` de 1 s solo mientras hay reserva. Estado derivado: `restante = expiresAt − now()`. Eventos: `aviso` (restante ≤ 60 s, una vez por ciclo) → la UI abre el `AlertDialog` urgente con foco en «Mantener mi reserva»; `vencida` → libera cupos (RF-MAT-11) y reemplaza el diálogo. `extend()` y cualquier `activity` (acción en la app o `scan:activity`) recalculan `expiresAt`. Al volver de pestaña oculta (`visibilitychange`) se recalcula desde el reloj de pared, sin «saltos». Duración desde configuración: 30 min normal, 90 s en modo presentador (ADR-21).
**Consecuencias.** Pruebas deterministas con reloj falso (Vitest `useFakeTimers`). Cupos simulados: el catálogo lleva `cupos` y el plan resta los reservados localmente; no hay concurrencia real (declarado en 07 §6).
**Motivan.** RF-MAT-08…11, RF-DEM-06, RNF-INT-26, RF-ERR-07.

## ADR-09 · Motor de barrido como paquete independiente con contrato declarativo
**Contexto.** I-1, RNF-MAN-04, la especificación `03-especificacion-barrido.md` (máquina de estados §4, contrato §5).
**Opciones.**
| Opción | Pros | Contras |
|---|---|---|
| Componentes React que conocen el barrido | Fácil al inicio | Acopla cada pantalla; viola RNF-MAN-04 |
| XState 5 [V 5.33.5] | Statecharts, visualizador, pruebas basadas en modelo | Dependencia en un módulo que debe ser mínimo y que corre en cada tecla; el diagrama ya existe en la spec |
| **TypeScript puro: núcleo de transición pura + adaptadores DOM** | Sin framework; núcleo `(estado, evento) → (estado, efectos[])` probado sin navegador y con reloj falso; reutilizable en cualquier página | Implementar la máquina a mano (≈ 15 estados/eventos) |
**Decisión.** Paquete `packages/scan-engine` (sin dependencias de ejecución). Partes: `core/machine.ts` (transición pura, tabla de la spec §4.1), `core/tree.ts` (árbol de grupos determinista desde una abstracción de nodos, §3.2), `dom/keyFilter.ts` (captura en `window`, antirrebote 300 ms, `repeat`, keydown **y** keyup cancelados, §2.3 y §5.4), `dom/domTree.ts` (lee `data-scan-*`, `MutationObserver` agrupado 50 ms), `dom/highlighter.ts` (clases y etiqueta del grupo; foco real con `preventScroll` + `scrollIntoView({block:'nearest'})`), `timing/scheduler.ts` (plazos absolutos con `performance.now()`, ±10 %), `api.ts`.
**Contrato público.**
```ts
createScanEngine(opts: { root?: Document; interval: number; reposeMs?: 1000;
  announce: (msg: string) => void }) => {
  enable(): void; disable(reason?: 'user'|'esc'|'exit'): void;
  setInterval(seconds: number): void;   // 0,5–6,0 en pasos de 0,25 (RF-BAR-08)
  getState(): ScanSnapshot; subscribe(fn: (s: ScanSnapshot) => void): () => void;
  destroy(): void }
// Entradas por DOM: data-scan-group | -label | -in | -priority | -skip | -repeat | -urgent
// Eventos que la app emite: scan:view, scan:dialog-open, scan:dialog-close, scan:focus
// Eventos que el motor emite: scan:activity, scan:state
```
React solo usa un *hook* fino `useScanEngine()` en el `AppShell`. **Validación previa obligatoria:** el spike del doble Espacio (`02-diseno/spike-espacio`) decide si la regla de §5.4 se mantiene (hito H0).
**Motivan.** RNF-MAN-04, RF-BAR-01…38 (R1), RNF-EFI-04, RF-BAR-37.

## ADR-10 · Backend: ninguno en Release 1; puertos listos para añadirlo
**Contexto.** Datos ficticios (RF-DEM-01), reserva simulada sin concurrencia, demo que debe correr sin red (RNF-FIA-04), nada a terceros (RNF-SEG-02). Conectores disponibles: Vercel y Supabase.
| Opción | Pros | Contras |
|---|---|---|
| **Solo cliente, datos locales detrás de puertos** | Cero latencia y cero puntos de falla en vivo; sin conexión; nada sale del navegador; despliegue estático | No hay concurrencia ni persistencia entre dispositivos (no se necesitan en R1) |
| Funciones serverless en Vercel | Encaja con el despliegue; útil para ocultar claves | Sin datos que proteger ni lógica que esconder en R1: agrega red y arranque en frío a cada acción. Se reserva para la voz (ADR-20) |
| Supabase (Postgres + Auth + RLS) | Reserva real con concurrencia, auth real, panel de datos | Dependencia de red en plena exposición; envía datos a un tercero (choca con RNF-SEG-02 tal como está redactado); RLS y migraciones = trabajo que no se ve en la demo; los proyectos gratuitos se pausan por inactividad **[NV: verificar política vigente]** |
**Decisión.** Sin backend en R1. Puertos: `CatalogRepository`, `PlanRepository`, `EnrollmentRepository`, `SessionGateway`, `SettingsRepository`, `Clock`, `IdGenerator`, `TtsPort`. Adaptadores R1: `Local*` (JSON empaquetado + `localStorage`). Adaptadores futuros documentados: `Supabase*` (R2, si se quiere concurrencia real) y `HttpTts` (voz).
**Consecuencias.** El informe debe decir «reserva simulada en el cliente»; no afirmar concurrencia. Si el docente exige backend, se añade un adaptador sin tocar dominio ni UI.
**Motivan.** RNF-FIA-04, RNF-SEG-02, RF-DEM-01, RNF-FLE-02, RNF-EFI-02.

## ADR-11 · Persistencia: `localStorage` versionado y validado
**Opciones.** `localStorage` (síncrono, ≈ KB de datos, suficiente); IndexedDB (asíncrono, para volúmenes mayores; complica la recuperación inmediata); solo memoria (pierde el plan al recargar, viola RNF-FIA-02).
**Decisión.** `localStorage` detrás de `StoragePort`, claves con espacio de nombres `uncp-matricula:v1:*` (`settings`, `plan:<estudiante>`, `reserva:<estudiante>`, `matriculas`), cada valor con `schemaVersion` y validado con Zod al leer. Sesión en `sessionStorage`. Guardado tras cada agregar/quitar (RF-BOR-01). Datos semilla (≥ 25 cursos, 3 estudiantes, reglas) en `src/data/*.json`, validados al arrancar y reemplazables (RNF-FLE-02). «Restablecer datos» borra el espacio de nombres (RF-DEM-05).
**Motivan.** RF-BOR-01, RNF-FIA-02, RF-AJU-10, RF-DEM-01, 05.

## ADR-12 · Autenticación simulada
**Decisión.** `AuthService` compara código y contraseña con la semilla ficticia; «Usar cuenta de demostración» inicia sesión con la cuenta 1 (RF-DEM-04). Sin hashing ni afirmaciones de seguridad: **se declara simulada**. Campos con `autocomplete="username"` / `current-password`, pegar permitido, sin CAPTCHA (RF-AUT-02…04). Error sin vaciar el código y con foco al resumen (RF-AUT-06, RF-ERR-04, 05). Guardas de ruta. Cerrar sesión limpia sesión y, si así se decide, el borrador (C-11).
**Alternativa descartada.** Supabase Auth: real pero innecesaria con datos ficticios y añade correo/red.
**Motivan.** RF-AUT-01…04, 06, 08, RF-DEM-04.

## ADR-13 · Accesibilidad como arquitectura (no como retoque)
**Decisión.** Servicios y piezas transversales, montadas una sola vez en `AppShell`:
| Pieza | Responsabilidad | Requisitos |
|---|---|---|
| `AppShell` | `header`/`nav`/`main`/`footer`, un solo `main`, `lang="es-PE"`, enlace de salto (`data-scan-skip`), indicador de barrido | RNF-INT-12, 15, RF-NAV-06, 07, RF-BAR-16 |
| `ViewLifecycle` | Título, foco al `h1`, `scan:view` | RF-NAV-10, RNF-INT-14 |
| `Announcer` | Dos regiones vivas montadas desde el inicio (`polite` y `assertive`), cola con API `announce(msg, nivel)`; nunca crearlas al vuelo | RNF-INT-18, RF-MAT-06, RF-CNF-07 |
| `FocusManager` | Mover foco a errores/avisos y emitir `scan:focus`; restaurar foco al cerrar diálogos | RF-ERR-04, RF-CNF-03, 12 |
| `Dialog` | `<dialog>.showModal()` (resto inerte), Esc cierra, emite `scan:dialog-open/close`, `data-scan-urgent` en avisos | RF-BAR-27, RF-NAV-02, RF-MAT-10 |
| `SettingsApplier` | Escribe `data-theme/font/motion` en `<html>` | RF-AJU-09 |
| Reglas de código | Sin `tabindex` > 0, sin `select` ni `date`, sin atajos de un carácter, nombre accesible contiene el texto visible, ARIA solo donde lo nativo no basta | RF-NAV-05, 08, RNF-INT-11, 17, 27 |
| `scroll-padding` | Igual a la altura del encabezado fijo y de la barra del barrido | RF-NAV-04, RF-BAR-21 |
Se hacen cumplir con `eslint-plugin-jsx-a11y`, pruebas axe por vista y pruebas de foco en E2E (ADR-14).

## ADR-14 · Estrategia de pruebas
| Nivel | Herramienta | Qué cubre | Requisitos |
|---|---|---|---|
| Unitarias de dominio | Vitest 5 | Cruces (≥ 12 casos de borde), créditos (≥ 10), validaciones, reserva con reloj falso | RNF-ADE-02, 03, RF-VAL-*, RF-MAT-08…11 |
| Núcleo del barrido | Vitest 5 + reloj falso | Cada transición de §4.1, ±10 % de intervalo, antirrebote, gesto triple, pausa por 3 ciclos | RF-BAR-*, RNF-EFI-04 |
| Componentes | Vitest modo navegador con Playwright (Chromium real) | Teclado real: jsdom **no** reproduce la activación nativa de Espacio en `keyup`, por eso se prueba en navegador | RF-BAR-37 (CP-08), RNF-INT-17 |
| E2E | Playwright Test (Chromium) | Guion de 8 min completo solo con Espacio; flujo por Tab; 320 px sin scroll horizontal; zoom de texto 200 %; recarga sin pérdida | RF-BAR-01, RF-NAV-01, RNF-INT-06, 07, RNF-FIA-02 |
| Accesibilidad automática | @axe-core/playwright en cada vista × 3 temas | 0 violaciones *critical/serious* | RNF-MAN-02 |
| Contraste de tokens | `contraste.py` (ya existe) | 100 % de parejas | RNF-INT-04, 05, RF-AJU-03 |
| Manual | Guion con Voice Access y con Espacio en Windows | Lo que no se automatiza | RNF-COM-02, 06 |
**Trazabilidad.** Cada prueba lleva el ID en el título (`[RF-VAL-01] …`); un script cruza los títulos con la lista de Must del R1 y falla si alguno queda sin prueba (RNF-MAN-08).

## ADR-15 · Integración continua
**Decisión.** GitHub Actions en cada PR y en `main`: instalar (`pnpm install --frozen-lockfile`) → `typecheck` → `lint` → pruebas unitarias → `build` → E2E + axe sobre `vite preview` → contraste de tokens → verificación de trazabilidad. Artefactos: informe de Playwright y de axe (evidencia para el responsable de evaluación WCAG). Protección de `main`: solo con checks en verde. Vercel crea una previsualización por PR (integración Git).
**Motivan.** RNF-MAN-02, 08, RNF-ADE-01.

## ADR-16 · Estructura de la repo y convenciones
```text
/
├─ apps/web/                     # SPA React
│  ├─ src/domain/                # tipos y reglas puras (sin imports externos)
│  ├─ src/application/           # casos de uso, servicios (reserva, auth), puertos
│  ├─ src/infrastructure/        # adaptadores Local*, StoragePort, Clock
│  ├─ src/ui/{shell,a11y,components,views,styles}/
│  ├─ src/data/                  # JSON ficticio + esquemas Zod
│  └─ tests/e2e/
├─ packages/scan-engine/         # motor de barrido (sin dependencias)
├─ packages/tokens/              # tokens.json + generador + contraste.py
├─ docs/                         # 00-investigacion, 01-requisitos, 02-diseno, 03-arquitectura, adr/
└─ .github/workflows/ci.yml
```
Convenciones: Conventional Commits (en español), ramas `feat/…`, ADRs en `docs/adr/NNNN-titulo.md` (RNF-MAN-07), código en inglés y textos de interfaz en español (es-PE) centralizados en `ui/copy.ts`. Commits **sin coautor** (regla de alex para la repo pública).

## ADR-17 · Despliegue y entornos
**Decisión.** Vercel con integración Git: `main` → producción, PR → previsualización. Vite se detecta sin adaptador y publica `dist/` [V]. `vercel.json`: reescritura `/(.*) → /index.html` para enlaces profundos de la SPA [V] y cabeceras de seguridad (ADR-19). `engines.node = "26.x"` [V]. Variables: `VITE_PRESENTER_TOOLS` (ADR-21); ningún secreto en R1. Entornos: local (`pnpm dev`), previsualización, producción. **Plan B de la demo:** `pnpm build && pnpm preview` en la laptop, y la PWA en caché si no hay red.
**Motivan.** RNF-SEG-01, RNF-MAN-01, RNF-FIA-04, RNF-FLE-01.

## ADR-18 · Rendimiento
**Decisión.** Sin red en la ruta crítica de una acción (todo local) → respuesta visual ≤ 100 ms (RNF-EFI-02). Presupuesto **SUPUESTO**: JS inicial ≤ 170 KB comprimido, rutas con `lazy()`; fuentes locales `woff2` con `font-display: swap`; ningún efecto de animación en la ruta del barrido; motor con árbol solo de la raíz activa (≤ 56 nodos). Medición con Lighthouse en CI como R2 (EFI-01, 03 están en R2).
**Motivan.** RNF-EFI-02, 04, RF-AJU-09.

## ADR-19 · Seguridad y privacidad
**Decisión.** HTTPS de Vercel (RNF-SEG-01). CSP estricta: `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'` (ajustar `style-src` si algún componente necesita estilos en línea; probar en previsualización). Además `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, `Permissions-Policy` sin micrófono; cámara solo para el propio sitio y solo cuando la persona activa el gesto o el puntero (ADR-22, ADR-24). **Sin analítica, CDN de terceros ni fuentes externas** (RNF-SEG-02). Sin cookies. Datos 100 % ficticios. `pnpm audit` en CI (aviso, no bloqueo). La clave de Sol AI jamás en el cliente (ADR-20).
**Motivan.** RNF-SEG-01, 02.

## ADR-20 · Ruta futura de la voz (Sol AI)
> **Actualizado el 15-dic:** la guía hablada ya no espera a Sol AI. Entra en R1 con la voz del navegador (ADR-23) detrás del mismo `TtsPort`. Lo que sigue describe la ruta con Sol AI para frases con voz propia del proyecto.

**Contexto.** Bloque VOZ = posterior. Sol AI solo sintetiza voz; su API, límites y licencia **[NV]**.
**Decisión.** Puerto `TtsPort` con adaptador `NullTts` en la primera versión y `BrowserSpeechTts` desde el 15-dic (ADR-23). Futuro: `HttpTts` → **Vercel Function** `/api/tts` que guarda la clave en variable de entorno del servidor, acepta solo **frases de una lista blanca** con variables no personales (sin nombre ni código del estudiante, C-13), limita longitud y frecuencia, y devuelve audio con cabeceras de caché. La voz arranca desactivada y no habla si se detecta lector de pantalla activo por preferencia del usuario. Esto obliga a añadir `connect-src` y `media-src` propios (mismo origen), sin abrir terceros en el cliente.
**Consecuencias.** Antes de implementar: verificar API de Sol AI, cuota gratuita y términos.
**Motivan.** RF-VOZ-* (posterior), RNF-SEG-02.

## ADR-21 · Modo presentador y avisos de demostración
**Contexto.** alex (2026-12-14) pidió que **no aparezca** «Demostración con datos ficticios» en la interfaz y que lo de la demo quede solo para el equipo. Choca con **RF-DEM-02** (aviso permanente).
**Decisión.** Las herramientas de demostración (reserva de 90 s RF-DEM-06, restablecer datos RF-DEM-05) solo se muestran en **modo presentador**, activado por `VITE_PRESENTER_TOOLS=true` en el build o `?presentador=1` en la URL (se recuerda en `sessionStorage`). El aviso de datos ficticios pasa a la página de «Acerca de» y al pie del informe, **no** a la interfaz del estudiante. **Requiere cambiar RF-DEM-02 en el catálogo** (hilo de requisitos); hasta entonces es una desviación consciente.
**Motivan.** RF-DEM-02, 05, 06; instrucción de alex.

## ADR-22 · Pulsador por gesto de cámara
**Estado: pospuesto, fuera del Release 1 (2026-12-15, 11:55 p. m.).** alex probó con su cámara y decidió: «esencialmente que sea con el puntero… los gestos los podemos quitar». El puntero con la cabeza (ADR-24) cubre el uso sin manos con menos pasos y sin entrenar un gesto. El código del gesto queda en el repositorio (no se borra), pero no se ofrece en la bienvenida ni en Ajustes. Lo que sigue es la decisión original, como referencia.

**Contexto.** alex (2026-12-15) observó que el barrido con Espacio no basta para P1 y P2: una persona con cuadriplejia muchas veces no puede pulsar ninguna tecla. Pidió llevar a la matrícula lo mejor de **Voz Propia** (su web de comunicación con gestos, https://accesibilidad-cuadriplejia.vercel.app/), que reconoce un gesto aprendido de cada persona con la cámara. La visión (§7) y **RF-VOZ-11** dejaban fuera la cámara por cuatro riesgos: luz, fatiga, privacidad biométrica y rendimiento.
**Decisión.** Añadir un **pulsador por gesto** como otra entrada del barrido, no como puntero. Un gesto voluntario de la cara (abrir la boca, levantar las cejas, fruncir los labios…) equivale a pulsar Espacio; el resto de la app no cambia.
- **Modelo:** MediaPipe Face Landmarker (`@mediapipe/tasks-vision` 1.3.0, el mismo de Voz Propia), en el navegador, con CPU. Da 52 señales faciales (0 a 1) por cuadro.
- **Señales:** las 52 señales faciales más 3 de la cabeza (posición horizontal, vertical e inclinación), como en Voz Propia, para que también sirva un gesto de cabeza.
- **Calibración por persona** (alrededor de un minuto, guiada con texto y voz): encuadre (se espera a que la cara se vea bien 1,5 s), reposo, parpadear y mirar la pantalla, **hablar un poco** y 5 repeticiones del gesto con descansos. Todo lo que no es el gesto cuenta como reposo.
- **Modelo:** la **red neuronal pequeña de Voz Propia** (`gestureModel.ts`, portada de `lib/gesture.ts`): elige hasta 8 señales que más cambian con el gesto, las normaliza respecto al reposo, tiene 8 neuronas ocultas y se entrena en el navegador en una fracción de segundo, con clases equilibradas. Antes de aceptarla se evalúa **dejando una repetición fuera** cada vez: debe reconocer al menos 4 de 5 y disparar en falso en el reposo como máximo el 5 %; si no, se pide repetir con un gesto más marcado.
- **Mejoras propias contra los fallos** (pedido de alex: «a veces falla»): (1) el entrenamiento agrega copias del gesto al 75 % de su amplitud, para que lo reconozca aunque la persona lo haga más chico por cansancio, y copias del reposo con ruido leve; (2) el paso de **hablar** enseña al modelo que conversar no es el gesto (la causa más común de pulsaciones falsas); (3) si la cara se pierde hasta 5 cuadros en medio de un gesto, no se corta la pulsación. Las tres están cubiertas por pruebas (la del gesto más chico falla sin la mejora).
- **Pulsador:** histéresis (sube a 0,8 y baja a 0,4) y el mismo esquema de Voz Propia: gesto corto (desde 300 ms) = **elegir**; mantenido 2 s = **pausa** o reanudar (para descansar o conversar sin elegir nada); 6 s = se considera trabado y se reajusta el reposo. Al encender, se toman 45 cuadros de reposo para reajustar la línea base al lugar y la luz del momento, y luego se recentra despacio solo en reposo.
- **Arquitectura:** puerto `FaceSource` (compartido con el puntero, ADR-24), adaptador `MediaPipeFaceSource`, `CameraController` (abre la cámara una vez y reparte cada cuadro), red y guion de calibración del gesto (`gestureModel.ts`, `gestureTraining.ts`) como lógica pura y en la UI `CameraLayer` y `GestureCalibrationDialog`. La pulsación viaja como evento `scan:switch` al puente del barrido, que llama a `engine.press()` (misma ruta que Espacio). Si el barrido está apagado, el gesto lo enciende.
- **Respuesta a los cuatro riesgos:** *luz*: calibración en el lugar real, aviso «No veo tu cara» y Espacio siempre disponible; *fatiga*: un solo gesto por elección, elegido por la persona, y velocidad del barrido ajustable; *privacidad*: apagado por defecto, la imagen se procesa en el equipo y nunca se envía ni se graba, solo se guardan los pesos de la red (unos cientos de números) y el nombre del movimiento; *rendimiento*: la librería y el modelo (unos 19 MB) se cargan solo al activar el gesto y el Service Worker los guarda tras el primer uso (sin internet después).
- **Seguridad:** sin CDN: el wasm y el modelo se sirven desde el propio dominio. La CSP agrega solo `'wasm-unsafe-eval'` en `script-src` y `Permissions-Policy` pasa a `camera=(self)` (ADR-19).
**Fuera de esta decisión.** El puntero con la cabeza (ADR-24) y la guía hablada (ADR-23) se decidieron aparte el mismo día. Siguen fuera los comandos de voz (dependen de internet y del ruido del aula) y reconocer varios gestos distintos (mejora posterior, detrás del mismo puerto).
**Cambio posterior del mismo día.** La primera versión usaba un umbral por señal (más simple de explicar). Con el código de Voz Propia ya disponible, se reemplazó por su red neuronal más las tres mejoras, porque distingue mejor el gesto de hablar, parpadear o moverse. El puerto y los componentes no cambian.
**Consecuencias.** Nuevos requisitos RF-BAR-39 y RF-AJU-18; la visión ya no excluye la cámara. Hay que probarlo con una persona frente a la cámara; las pruebas automáticas usan una fuente falsa y la cámara simulada de Chromium.
**Motivan.** P1, P2, RF-BAR-* (un pulsador), RNF-SEG-02, RNF-FIA-04; instrucción de alex.

## ADR-23 · Guía hablada con la voz del navegador
**Contexto.** alex (2026-12-15) aprobó la guía hablada de Voz Propia: oír en voz alta lo que el barrido resalta, para quien no puede seguir la pantalla todo el tiempo o se cansa de mirarla. RF-VOZ-07, 02 y 09 estaban en «Posterior» porque dependían de Sol AI (ADR-20), un servicio externo con clave y límites sin verificar.
**Opciones.**
| Opción | A favor | En contra |
|---|---|---|
| **`speechSynthesis` del navegador** | Sin servidor, sin clave, gratis, funciona sin internet si el sistema tiene voces locales (Windows trae voces en español) | La voz depende del equipo; Chrome a veces corta frases largas |
| Sol AI por una función de Vercel (ADR-20) | Voz propia y uniforme | Red en cada frase, clave, cuota y privacidad sin verificar; no llega a la exposición |
| Solo el lector de pantalla | Ya funciona con las regiones vivas | P1 no suele usar lector; NVDA no lee el resaltado del barrido si no hay foco |
**Decisión.** Adaptador **`BrowserSpeechTts`** del puerto `TtsPort` que ya existía (antes `NullTts`). Elige una voz `es-PE`, luego cualquier `es-*`; habla frases cortas y **cancela la anterior** al resaltar otra cosa (no se acumula). Un componente de UI, **Guía hablada**, escucha `scan:state` y dice la etiqueta del grupo o elemento resaltado, y además los avisos importantes del barrido. Apagada por defecto (RF-VOZ-02); se enciende en Ajustes con un aviso: «Si usas un lector de pantalla, déjala apagada para no oír todo dos veces» (RF-VOZ-09). Velocidad de voz normal; el texto en pantalla no cambia.
**Consecuencias.** Sin cambios en la CSP (no hay red). Si el navegador no tiene voces, el interruptor se muestra desactivado con el motivo. Sol AI queda como mejora sin tocar el puerto.
**Motivan.** RF-VOZ-02, 07, 09; P1; instrucción de alex.

## ADR-24 · Puntero con la cabeza y clic por permanencia
**Contexto.** alex (2026-12-15) pidió también el puntero con la cabeza de Voz Propia (RF-VOZ-11, excluido en la visión por luz, fatiga, privacidad y rendimiento). Para P2 (movilidad de cuello y cabeza, sin manos) el barrido es lento: con el puntero llega directo al botón.
**Decisión.** Un **puntero en pantalla** que sigue a la cabeza y pulsa por **permanencia**.
- **Señal:** los mismos puntos de MediaPipe que ya usa el gesto (ADR-22), en el mismo cuadro: la nariz (punto 1) respecto al óvalo de la cara (puntos 234, 454, 10 y 152), así el puntero no depende de la distancia a la cámara. Como en Voz Propia, la imagen va en espejo.
- **Calibración:** 2 s mirando al centro para fijar la posición neutra; después la persona prueba llevar el puntero a las esquinas. La ganancia es ajustable (Baja, Media, Alta) para quien mueve poco el cuello.
- **Suavizado y zona muerta:** promedio exponencial y una zona muerta pequeña alrededor del centro, para que el temblor no mueva el puntero.
- **Clic:** al quedar **1,2 s** sobre un control (botón, enlace, campo, casilla) se pulsa una sola vez, con un anillo que se llena; para pulsar otra vez hay que salir y volver. Si el gesto está calibrado, el gesto también pulsa lo que está bajo el puntero. Con «Reducir animaciones», el anillo cambia por pasos y sin transición.
- **Relación con el barrido:** mientras el puntero está activo el barrido queda en pausa (RF-BAR-32) y el gesto deja de avanzar el barrido; al apagar el puntero todo vuelve como estaba.
- **Arquitectura:** comparte `FaceSource` y `CameraController` con el gesto (una sola cámara y un solo modelo). Lógica pura del puntero (normalizar, suavizar, mapear a pantalla y detectar la permanencia) en la capa de aplicación, probada sin cámara; en la UI, `HeadPointerLayer` dibuja el puntero (`aria-hidden`) y resuelve el control bajo él con `elementFromPoint`.
- **Riesgos:** *luz* y *rostro perdido*: el puntero se detiene y avisa «No veo tu cara»; *fatiga*: ganancia ajustable, permanencia en vez de gesto repetido y botón grande de apagar en la tarjeta; *privacidad* y *rendimiento*: igual que ADR-22 (nada sale del equipo; mismo modelo ya cargado).
**Consecuencias.** RF-VOZ-11 pasa a Should en R1 y RF-BAR-32 sube a R1. Es la pieza con más riesgo de la noche: hora límite 3:00 a. m. (alex); si no está estable se presenta gesto y voz, y el puntero queda «en pruebas» en el informe.
**Motivan.** P2, RF-VOZ-11, RF-BAR-32, RF-AJU-18, RNF-SEG-07; instrucción de alex.

**Actualización (2026-12-15, 11:55 p. m.): el puntero es el modo principal.** alex probó todo: «esencialmente que sea con el puntero… mueves tu cámara, detecta tu cara, puedes mover a cualquier lado y pulsas… dale más funcionalidades». El gesto sale del Release (ADR-22) y el barrido con Espacio deja de ofrecerse como modo principal (sigue en Ajustes; el teclado funciona siempre, WCAG 2.1.1). RF-VOZ-11 pasa a **Must**.
- **Primera opción de la bienvenida:** «Con la cabeza, sin usar las manos». Si la persona no elige nada en una vuelta, se empieza con la cabeza (quien no usa las manos no puede elegir).
- **Calibración sin tocar nada desde la bienvenida:** arranca sola; la voz explica el permiso de cámara mientras el navegador lo pide, pide mirar al centro, guarda sola y pasa a la práctica. Si no ve la cara lo dice y reintenta (hasta 3 veces); después quedan los botones para quien acompaña. «Volver a las opciones» regresa a la bienvenida.
- **Práctica real:** «Así se usa» en tres frases (mover, quedarse quieto, Subir/Bajar y Pausar) y llevar el puntero a un «Entendido» grande. Solo al pulsarlo entra al ingreso.
- **Controles sin manos** (`PointerControls`, abajo a la derecha, 72 px): **Pausar/Seguir** (en pausa el puntero no pulsa nada salvo «Seguir», para descansar o conversar) y **Centrar** (vuelve a fijar el centro en 2 s si la persona cambió de postura; si no ve la cara, deja el centro como estaba). El estado de pausa se lee en cada cuadro, así tras pulsar «Pausar» hay que salir del botón y volver para «Seguir».
- **Seguridad del uso:** «Apagar puntero» (`data-pointer-skip`) no se pulsa por permanencia: un descuido dejaría a la persona sin forma de volver; lo apaga quien acompaña con el ratón o el teclado.
- **El punto se ve sobre los diálogos:** el puntero va en la capa superior del navegador (`popover="manual"`) y sube de nuevo cada vez que se abre un diálogo (`showModal`). Antes quedaba tapado dentro de la bienvenida y de cualquier diálogo.
- **Permanencia:** se mantiene 1,2 s con el anillo visible (alex lo aprobó así en su prueba).
**Consecuencias.** Componente nuevo `PointerControls` (UI, `ui/a11y/camera`), estados `pointerPaused` y `pointerRecentering` en el estado de interfaz, `HeadCalibrationDialog` con modo automático desde la bienvenida. Sin cambios en el dominio ni en los puertos.

## ADR-25 · Bienvenida, arranque sin manos y desplazamiento
**Contexto.** alex (2026-12-15, 10 p. m.) probó con su cámara: el puntero con la cabeza funciona. Pero una persona nueva no sabe cómo empezar, porque la cámara viene apagada y para calibrarla hay que entrar a Ajustes. Además, sin manos no había forma de subir o bajar la página.
**Decisión.**
- **Bienvenida en la primera visita (RF-AJU-19):** pantalla «¿Cómo quieres usar la matrícula?» con tres botones grandes: sin manos con la cámara (enciende la voz y abre la calibración; al guardar quedan gesto, barrido y voz encendidos), pulsador o Espacio (barrido y voz) o teclado, ratón o táctil (nada). Se guarda que ya se vio; se vuelve a abrir desde el ingreso. No sale si ya hay un gesto o un puntero calibrado.
- **Primera vez con apoyo, después sola:** el permiso de cámara del navegador solo se da con un clic; lo hace una persona de apoyo una vez. Los ajustes y la calibración ya se guardan en el equipo (RF-AJU-10) y el navegador recuerda el permiso, así que en las visitas siguientes la cámara, el barrido y la voz arrancan solos y la app dice «Haz tu gesto para empezar».
- **Desplazamiento (RF-NAV-20):** dos botones fijos, «Subir» y «Bajar», a la derecha y visibles solo con un modo sin manos encendido. Cada uno mueve la página unas tres cuartas partes de la pantalla. Con el puntero se pulsan por permanencia y, si el puntero sigue encima, se repiten cada 1,2 s; con el barrido son el grupo «Desplazar la página». En los extremos avisan «Ya estás arriba del todo» o «abajo del todo». La página reserva espacio a la derecha para que no tapen contenido (WCAG 2.4.11).
**Límites declarados.** Chrome no deja que la página hable hasta el primer toque del usuario; el texto y el estado en pantalla sí aparecen siempre. El permiso de cámara se pide una vez por navegador y por equipo.
**Consecuencias.** Componentes nuevos en la UI: `WelcomeDialog` (`ui/a11y/onboarding`) y `ScrollRail` (`ui/a11y/scroll`). La lógica de desplazamiento (cuánto moverse y si se está en un extremo) es pura y probada sin navegador. El puntero aprende a repetir sobre los controles marcados `data-pointer-repeat`.
**Motivan.** P1, P2, RF-AJU-19, RF-NAV-20, RF-AJU-10; prueba de alex con su cámara.

**Actualización (2026-12-15, 10:30 p. m.): inicio guiado por voz.** alex probó la bienvenida y la descartó como inicio: para elegir una opción había que hacer clic, justo lo que la persona sin manos no puede. Se cambia el inicio:
- **Pantalla de inicio:** en la primera visita la app abre a pantalla completa con «Pulsa cualquier tecla o toca la pantalla para empezar». Cualquier tecla, clic, toque o pulsador sirve. Ese único toque es el que el navegador exige para hablar y para pedir la cámara; si la persona no puede darlo, lo da quien la acompaña.
- **Opciones que se recorren solas:** la voz se presenta y lee cada opción mientras la resalta (el foco se mueve con ella). Cualquier tecla, toque o pulsador elige la opción resaltada; el teclado y el ratón siguen eligiendo cualquiera directamente. La bienvenida ya no necesita manos.
- **Práctica y recorrido:** tras calibrar el gesto (o elegir pulsador), una pantalla «Así se usa» explica en tres frases la luz del barrido, Subir/Bajar y Volver, y pide practicar: «cuando la luz esté sobre Entendido, haz tu gesto». Solo al lograrlo entra al ingreso.
- **Voz con audios grabados:** las frases fijas de la guía se reproducen desde audios en `public/voz/` (listados en `manifest.json`), generados con una voz de calidad (Sol AI) a partir del guion `docs/02-diseno/04-guion-voz.md`. Si falta un audio, se usa la voz del navegador. Las frases que cambian (cursos, conteos) siguen con la voz del navegador. Sin servidor: los audios son archivos estáticos.
- **Límite declarado:** ninguna página puede hablar antes del primer toque; con la app instalada en Chrome el navegador permite reproducir audio sin ese toque (política de reproducción automática), lo que se comprueba en la demo.
- **Consecuencias:** `WelcomeDialog` pasa a tener fases (inicio, elegir, práctica); nuevo puerto `GuideVoicePort` con el adaptador `ClipGuideVoice` (audio con respaldo en `TtsPort`); la guía hablada del barrido calla mientras la bienvenida habla.

**Actualización (2026-12-15, 10:50 p. m.): voz de Sol desde una función propia.** alex entregó una clave de Sol para la demo y pidió que no quede expuesta. La clave no puede ir al navegador (quedaría en el bundle público), así que se agrega la única pieza de servidor del proyecto: la función `api/voz.ts` en Vercel.
- **Qué hace:** recibe solo el id de una frase fija del guion (`/api/voz?id=inicio-hola`), pide el audio a Sol (`POST /v1/text-to-speech`, MP3) con la clave guardada en la variable de entorno `SOL_API_KEY` y lo devuelve. No acepta textos libres, así que no sirve de proxy abierto.
- **Protecciones:** lista cerrada de frases, rechazo de llamadas desde otros sitios, límite de 40 solicitudes por minuto por IP, sin detalles de Sol en los errores y la clave nunca en el repositorio, los registros ni el bundle (`.env.example` vacío).
- **Costo y rapidez:** la respuesta se guarda en la caché de Vercel por un año (`s-maxage`), así cada frase se genera una vez y luego sale de la caché; el Service Worker la guarda también para el modo sin conexión.
- **Orden de respaldo en `ClipGuideVoice`:** audio grabado en `public/voz/` si existe; si no, `/api/voz`; si la función falla o tarda más de 8 s, la voz del navegador (y no se vuelve a pedir en esa visita).
- **Por qué no rompe ADR-10 (sin backend):** la función no guarda datos ni sesiones ni toca la matrícula; solo traduce texto fijo a audio. Sin la variable de entorno responde 503 y la app sigue igual que antes.

**Actualización (2026-12-15, 11:10 p. m.): un solo canal de voz.** alex probó con parlantes: la selección arrancaba sin esperar a que cargara la voz de Sol y, al rato, la voz de Sol y la del navegador sonaban a la vez. Causa: la bienvenida usaba Sol, pero la guía hablada, la calibración, la cámara y el riel de desplazamiento hablaban directo con la voz del navegador; además el resaltado empezaba antes de la presentación y el ciclo seguía moviéndose aunque la persona navegara a su ritmo.
- **Una sola cola:** `ClipGuideVoice` es ahora el único canal. La app recibe su `free` como `TtsPort`: un texto libre espera a que termine la frase de la guía y, si llegan varios, solo suena el último. Una frase nueva de la guía corta la anterior. Nunca hay dos voces a la vez.
- **Sol se decide una vez por visita:** las frases se piden de una en una, en orden, mientras la persona está en la pantalla de inicio (pedidas todas a la vez, Sol respondía «ocupado» con 429 y la visita caía a la voz del navegador). La función reintenta dos veces si Sol está ocupado y la app reintenta la frase hasta 8 s. Solo si Sol no responde en ese tiempo, o no está configurado, toda la visita sigue con la voz del navegador (no se alternan).
- **La presentación va primero:** en la pantalla de elegir no hay opción resaltada hasta que termina la presentación; una tecla, el gesto o un toque la saltan y empieza el resaltado. El resaltado de la bienvenida avanza solo cuando termina la frase actual, y se detiene si la persona usa flechas o Tab. El motor de barrido recibe `hold`: mientras la guía habla (por ejemplo en «Así se usa») no avanza ni cuenta vueltas, así no se pausa solo antes de que termine la explicación.
- **Tiempo para la práctica:** la pausa por inactividad (RF-BAR-22, 3 vueltas) exige además al menos 8 pasos. Con una sola opción, como «Entendido» en la práctica, 3 vueltas eran solo 6 s a 2 s por paso; ahora la persona tiene 16 s para pulsar antes de que el barrido se pause.
- **Lo que lee el barrido también con Sol (11:50 p. m.):** alex oyó «Subir» y «Bajar» con la voz del navegador. Las etiquetas del barrido, la cámara y el desplazamiento son textos que cambian, así que la función acepta además textos cortos (`/api/voz?t=`): máximo 80 caracteres y solo letras, números y puntuación común; mismas protecciones (mismo sitio, límite por IP, caché). Si Sol funciona pero una frase no llega a tiempo (3 s), se calla en vez de cambiar de voz; la voz del navegador solo se usa si Sol se cayó. La clave sigue solo en `SOL_API_KEY`; conviene rotarla después de la exposición.
- **Bienvenida con dos opciones y pantalla de inicio (11:55 p. m.):** la bienvenida ofrece la cabeza (primera) y teclado/ratón (ADR-24, actualización). La pantalla de inicio escucha teclas y toques en toda la ventana, aunque el foco no esté en ella, y la indicación late suave (sin animación con «Reducir animaciones»). Si el navegador ya permite sonar audio sin un toque (equipo donde la página se usó antes), empieza sola.
- **Verificación sin audio:** cada frase emite el evento `voz:estado` (empieza/termina, fuente, id). Con `?voz=registro` la app muestra un «Registro de voz» con las últimas frases, para comprobar el orden en la URL pública.

---
## Vetos posibles (resumen; detalle en el mensaje de entrega)
| Decisión | Alternativa si alex la veta |
|---|---|
| ADR-02 React + Vite SPA | Next.js con `output: export` (misma SPA, más peso) o SvelteKit |
| ADR-05 CSS Modules + variables | Tailwind 4 con `@theme` generado desde tokens |
| ADR-06 Sin librería headless | React Aria Components, condicionado a pasar CP-08 |
| ADR-09 Motor en TS puro | XState 5 dentro del paquete |
| ADR-10 Sin backend | Supabase para reserva y auth (adaptador `Supabase*`), aceptando red en la demo |
| ADR-16 Monorepo pnpm | Una sola app con carpetas y límites por lint |
| ADR-21 Sin aviso de datos ficticios en la interfaz | Mantener RF-DEM-02 con texto discreto en el pie |
| ADR-22 Pulsador por gesto con MediaPipe | Pospuesto el 15-dic: queda fuera del Release; volver a ofrecerlo en Ajustes si el puntero no basta |
| ADR-24 Puntero con la cabeza como modo principal | Volver al barrido con un pulsador físico como modo principal |
| ADR-23 Guía hablada con la voz del navegador | Esperar a Sol AI (ADR-20) y dejar solo las regiones vivas para el lector de pantalla |
| ADR-24 Puntero con la cabeza | Solo gesto y barrido; RF-VOZ-11 vuelve a «fuera de alcance» |
| ADR-25 Bienvenida y botones de desplazamiento | Solo Ajustes para activar la cámara; desplazarse solo con el barrido (que lleva la página al elemento resaltado) |
