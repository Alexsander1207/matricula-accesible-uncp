---
name: Modelo C4 (niveles 1, 2 y 3)
description: Elementos y relaciones del modelo C4 del Release 1, con su fuente PlantUML.
version: 0.2
estado: Decidido (etapa 3), ajustado a la implementación
fecha: 2026-12-15
---
# 02 · Modelo C4

**Notación.** C4 de Simon Brown, dibujado con **C4-PlantUML** (biblioteca estándar incluida en PlantUML). La fuente de cada nivel está en `diagramas/c4-*.puml` y la imagen en `figuras/C4_*.png`. Las decisiones que justifican cada elemento están en [`01-decisiones.md`](01-decisiones.md) (ADR-xx); lo que cambió al programar está en [`06-implementacion.md`](06-implementacion.md) (D1 a D13).

| Nivel | Fuente | Figura |
|---|---|---|
| 1 · Contexto | `diagramas/c4-1-contexto.puml` | `figuras/C4_Contexto.png` |
| 2 · Contenedores | `diagramas/c4-2-contenedores.puml` | `figuras/C4_Contenedores.png` |
| 3 · Componentes de la SPA | `diagramas/c4-3-componentes.puml` | `figuras/C4_Componentes.png` |
| 3b · Motor de barrido | `diagramas/c4-3b-motor-barrido.puml` | `figuras/C4_Motor_Barrido.png` |

**Ajustes al implementar.** El Service Worker es un plugin propio del build en lugar de Workbox (D9), la función de voz posterior usa Node 24 (D1), los puertos suman `IdGenerator` y `DemoEnvironment` (D3) y la API del motor está en `index.ts`. Las fuentes `.puml` ya tienen estos cambios; las figuras de los niveles 2 y 3 muestran todavía la versión aprobada y se regeneran con el comando del [README](README.md).

## Nivel 1 · Contexto

### Personas y sistemas
| ID | Elemento | Tipo | Descripción | Fuente |
|---|---|---|---|---|
| est | Estudiante con discapacidad motora severa | Persona | Persona P1 (un pulsador) y P2 (voz del sistema). Se matricula sola | 01-personas.md |
| pres | Presentador del equipo | Persona | Ejecuta la demo; ve herramientas de presentador | ADR-21 |
| portal | Portal de Matrícula Accesible | Sistema (en alcance) | SPA con catálogo, plan, validación, reserva, confirmación, barrido propio y ajustes; catálogo y estudiantes locales | ADR-01, 02 |
| at | Tecnología de apoyo del usuario | Sistema externo | Pulsador USB que emula Espacio, Windows Voice Access, lupa. No se implementa; se garantiza compatibilidad | RNF-COM-02, 06 |
| host | Vercel | Sistema externo | Hosting estático HTTPS; producción desde `main` | ADR-17 |
| gh | GitHub | Sistema externo | Repo pública y GitHub Actions | ADR-15 |
| sol | Sol AI | Sistema externo | Síntesis de voz de las frases fijas de la bienvenida, llamada solo desde la función `/api/voz` con la clave en el servidor | ADR-20, ADR-25 |

**Fuera del diagrama a propósito:** sistemas académicos reales de la UNCP (no hay integración, RF-DEM-01) y Supabase (descartado para R1, ADR-10).

### Relaciones
| Origen | Destino | Para qué | Protocolo |
|---|---|---|---|
| est | at | Opera con su tecnología de apoyo | — |
| at | portal | Envía teclas (Espacio, Tab, Esc) y clics | Eventos de teclado y puntero |
| est | portal | Se matricula en cursos | Chrome, HTTPS |
| pres | portal | Demuestra y restablece datos | HTTPS, `?presentador=1` |
| host | portal | Sirve los archivos estáticos | HTTPS |
| gh | host | Dispara despliegues | Integración Git |
| portal | sol | Pide audio de frases fijas (posterior) | HTTPS vía función propia |

## Nivel 2 · Contenedores

| ID | Contenedor | Tecnología | Responsabilidades | ADR |
|---|---|---|---|---|
| spa | Aplicación web (SPA) | React 19, TypeScript 6, Vite 8, React Router 8, Zustand 5, Zod 4 | Toda la lógica de la matrícula, accesibilidad y barrido; corre en Chrome | 02–09, 13 |
| store | Almacenamiento del navegador | `localStorage`, `sessionStorage` | Ajustes, plan, reserva (`expiresAt`), matrículas; sesión en `sessionStorage`; esquema versionado | 11 |
| sw | Service Worker | `sw.js` propio generado en el build | Precarga de recursos: la demo funciona sin red | 17, D9 |
| cdn | Sitio estático | Vercel CDN | Sirve `dist/`; reescritura SPA a `index.html`; cabeceras CSP y de seguridad | 17, 19 |
| tts | Función de voz (posterior) | Vercel Function, Node 24 | Guarda la clave de Sol AI; lista blanca de frases; límite de frecuencia | 20, D1 |

| Origen | Destino | Para qué | Protocolo |
|---|---|---|---|
| est | spa | Usa el portal | Chrome en Windows, HTTPS |
| cdn | spa | Entrega HTML, JS, CSS, fuentes, JSON | HTTPS |
| spa | store | Lee y escribe estado | Web Storage API (síncrona) |
| spa | sw | Registra el Service Worker | Service Worker API |
| sw | cdn | Precarga y actualiza la caché | HTTPS |
| spa | tts | Pide audio (posterior) | HTTPS JSON, mismo origen |
| tts | sol | Sintetiza | HTTPS, clave solo en servidor |

**Nota de modelado.** El motor de barrido **no** es un contenedor: es una biblioteca que se ejecuta dentro de la SPA (C4 reserva «contenedor» para unidades ejecutables o de datos separadas). Por eso aparece en el nivel 3, con su propio diagrama 3b.

## Nivel 3 · Componentes de la SPA
La carpeta que implementa cada componente está en [`06-implementacion.md`](06-implementacion.md).

| Componente | Capa (ADR-01) | Responsabilidades | Requisitos principales |
|---|---|---|---|
| AppShell y ViewLifecycle | UI | Landmarks, enlace de salto, título, foco al `h1`, `scan:view`, guardas de ruta | RF-NAV-06, 07, 10, RNF-INT-12, 14, 15 |
| Vistas | UI | Ingreso, Inicio, Cursos (sugeridos/todos), Detalle, Mi plan, Revisión, Comprobante; diálogos de cruce y de reserva | RF-AUT, CAT, MAT, VAL, CNF, ERR |
| Panel de ajustes | UI | Letra, tema, animaciones, velocidad, modo barrido; restablecer (solo presentador) | RF-AJU-01…12, RF-BAR-02, RF-DEM-05 |
| Servicios de accesibilidad | UI transversal | `Announcer` (2 regiones vivas), `FocusManager`, `Dialog`, `SettingsApplier` | RNF-INT-18, RF-ERR-04, RF-BAR-27, RF-AJU-09 |
| Puente del barrido | UI | `useScanEngine`: crea el motor, le pasa T y `announce`, refleja su estado en el indicador; recibe pulsaciones externas (`scan:switch`) | RF-BAR-02, 16, RF-AJU-06 |
| Entradas por cámara | UI | `CameraLayer` (tarjeta con vista previa y estado), `GestureCalibrationDialog` (calibración guiada de alrededor de un minuto, resultado y prueba), `HeadPointerLayer` (puntero en pantalla y anillo de permanencia, en la capa superior para verse sobre los diálogos), su calibración de la posición neutra (sola desde la bienvenida) y `PointerControls` (Pausar/Seguir y Centrar, pulsables con la cabeza). El puntero es el modo principal sin manos; el gesto está pospuesto (ADR-22) | ADR-22, ADR-24, P1, P2 |
| Bienvenida y desplazamiento | UI | `WelcomeDialog` (primera visita por fases: pantalla de inicio que se pasa con cualquier toque, opciones leídas y resaltadas solas, práctica «Así se usa») y `ScrollRail` (botones «Subir» y «Bajar» usables con puntero y barrido) | ADR-25, P1, P2 |
| Controlador de cámara | Aplicación | `CameraController`: abre la cámara una vez y reparte cada cuadro; gesto: guion de calibración (`gestureTraining`), red neuronal de Voz Propia (`gestureModel`) y pulsador (corto = elegir, 2 s = pausa); puntero: posición neutra, suavizado, mapeo a pantalla y permanencia | ADR-22, ADR-24 |
| Guía hablada | UI | `SpokenGuide`: escucha `scan:state` y dice el grupo o el elemento resaltado con `TtsPort`; apagada por defecto | ADR-23, RF-VOZ-02, 07, 09 |
| Motor de barrido | Paquete independiente | Ver nivel 3b | RF-BAR-* (R1), RNF-MAN-04, RNF-EFI-04 |
| Almacenes de estado | Aplicación (orquestación) | `session`, `plan`, `settings`, `reservation` | RF-BOR-01, RF-AJU-10 |
| Casos de uso y servicios | Aplicación | `AuthService`, `CatalogQueries`, `PlanService` (agregar, quitar, deshacer), `EnrollmentService` (revalidar, confirmar idempotente, comprobante), `ReservationService`, `DemoService` | RF-MAT-*, RF-CNF-*, RF-VAL-10, RF-DEM-* |
| Dominio | Dominio | Tipos y reglas puras: solape de sesiones, cupo, duplicados, créditos, orden del horario | RF-VAL-01, 02, 04, 09, RNF-ADE-02…04 |
| Puertos | Aplicación | Interfaces: repositorios, `SessionGateway`, `Clock`, `IdGenerator`, `TtsPort`, `GuideVoicePort`, `DemoEnvironment`, `FaceSource` | ADR-10, ADR-22, ADR-24 |
| Adaptadores locales | Infraestructura | Implementan puertos con JSON y Web Storage; validan con Zod | RNF-FLE-02, RNF-FIA-02 |
| Datos semilla | Infraestructura | 25 cursos y 3 estudiantes | RF-DEM-01 |
| Adaptador de cámara | Infraestructura | `MediaPipeFaceSource`: cámara frontal y MediaPipe Face Landmarker en el navegador; da las 52 señales y la posición de la nariz respecto a la cara; carga diferida; nada sale del equipo | ADR-22, ADR-24, RNF-SEG-07 |
| Adaptador de voz | Infraestructura | `BrowserSpeechTts`: `speechSynthesis` con voz `es-PE` o `es`; cancela la frase anterior | ADR-23 |
| Voz de la bienvenida | Infraestructura | `ClipGuideVoice` (`GuideVoicePort`): reproduce el audio grabado de `public/voz/` si existe; si no, pide la frase a `/api/voz`; si no suena, usa `TtsPort`. Es el único canal de voz: su `free` es el `TtsPort` del resto de la app y espera a la guía, así nunca suenan dos voces | ADR-25 |
| Función de voz | Función de Vercel (`api/voz.ts`) | Recibe el id de una frase fija, llama a Sol con `SOL_API_KEY` (variable de entorno del servidor) y devuelve MP3 cacheado; lista cerrada, límite por IP, sin textos libres | ADR-25 |

| Origen | Destino | Para qué | Mecanismo |
|---|---|---|---|
| AppShell | Vistas | Enruta y monta | React Router |
| AppShell | Puente del barrido | Inicializa una vez | Hook |
| Puente | Motor | Controla y se suscribe | `createScanEngine()` |
| Motor | Vistas | Lee `data-scan-*`, resalta y activa | DOM, `focus()`, `click()` |
| Vistas | Servicios de accesibilidad | Anuncian, mueven foco, abren diálogos | `announce()`, `scan:focus`, `scan:dialog-*` |
| Motor | Casos de uso | Notifica actividad (renueva la reserva) | `scan:activity` |
| Vistas | Almacenes | Leen estado y despachan acciones | Selectores Zustand |
| Panel de ajustes | Almacenes | Cambia ajustes | Acción `settings.set()` |
| Almacenes | Casos de uso | Delegan la lógica | Llamada directa |
| Casos de uso | Dominio | Aplican reglas | Funciones puras |
| Casos de uso | Puertos | Dependen de abstracciones | Inyección en `bootstrap.ts` |
| Adaptadores | Puertos | Implementan | `implements` |
| Adaptadores | Datos semilla | Cargan y validan | `import` + Zod |
| Adaptadores | Almacenamiento | Persisten | Web Storage API |
| Entradas por cámara | Controlador de cámara | Abre la cámara, calibra y escucha | Llamada directa |
| Controlador de cámara | Puertos | Lee cuadros | `FaceSource.read()` |
| Entradas por cámara | Puente del barrido | Entrega cada gesto como una pulsación; pausa el barrido mientras se usa el puntero | `scan:switch` → `engine.press()`; `scan:pointer` |
| Entradas por cámara | Vistas | Pulsa el control bajo el puntero (permanencia o gesto) | `elementFromPoint` → `click()` |
| Guía hablada | Puertos | Dice lo resaltado | `scan:state` → `TtsPort.speak()` |

## Nivel 3b · Componentes del motor de barrido
Detalle funcional en `docs/02-diseno/03-especificacion-barrido.md` §2–§5.

| Componente | Archivo (`packages/scan-engine/src`) | Responsabilidad |
|---|---|---|
| API pública | `index.ts` | `createScanEngine`, `enable`, `disable`, `setInterval`, `subscribe`, `destroy` |
| Filtro de teclas | `dom/keyFilter.ts` | Captura en `window`, cancela keydown **y** keyup de Espacio con el barrido activo, antirrebote 300 ms, `repeat`, gesto triple, Esc, Tab/flechas → Manual |
| Máquina de estados | `core/machine.ts` | Transición pura según spec §4.1; devuelve efectos (resaltar, activar, programar, anunciar) |
| Constructor de árbol | `core/tree.ts`, `dom/domTree.ts` | Árbol determinista de la raíz activa (diálogo modal o `body`); auditoría 7×8; `MutationObserver` agrupado 50 ms |
| Planificador | `timing/scheduler.ts` | TICK con plazos absolutos (±10 %), reposo D, suspensión con `visibilitychange` |
| Resaltador y foco | `dom/highlighter.ts` | Clases `scan-item`/`scan-group`, etiqueta del grupo, `focus({preventScroll:true})`, `scrollIntoView({block:'nearest'})` |

## Nivel 4 (código)
No se dibuja (C4 lo considera opcional). Lo cubren los diagramas de clases de [`03-uml.md`](03-uml.md).
