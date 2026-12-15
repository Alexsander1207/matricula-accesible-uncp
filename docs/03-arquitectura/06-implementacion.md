# 06 · Del modelo C4 al código

El C4 describe el sistema completo (incluye Service Worker y la función de voz posterior). El Release 1 implementa todo lo del nivel 3 con datos locales y sin servidor; los puertos dejan lista la entrada de un adaptador HTTP sin tocar el dominio ni los casos de uso.

## Componente del nivel 3 → carpeta

| Componente (C4 nivel 3) | Carpeta o archivo | Notas |
|---|---|---|
| AppShell y ViewLifecycle | `apps/web/src/ui/shell/AppShell.tsx`, `ui/a11y/useViewLifecycle.ts` | Landmarks, enlace de salto; título, foco al h1 y `scan:view` |
| Vistas | `apps/web/src/ui/views/` | Ingreso, Inicio, Cursos, Detalle, Mi plan, Revisión, Comprobante, No encontrada |
| Panel de ajustes | `ui/components/SettingsDialog.tsx` | Letra, tema, animaciones, barrido y velocidad; restablecer datos en modo presentador |
| Servicios de accesibilidad | `ui/a11y/announcer.ts`, `ui/a11y/focusManager.ts`, `ui/components/Dialog.tsx`, `ui/a11y/SettingsApplier.tsx` | Announcer, FocusManager, Dialog, SettingsApplier |
| Puente del barrido | `ui/a11y/scan/useScanEngine.ts` (+ `ScanLayer.tsx`, presentación) | Crea el motor, sincroniza el ajuste y el gesto de 3 Espacios; escucha `scan:switch` |
| Entradas por cámara | `ui/a11y/camera/` (`CameraLayer.tsx`, `GestureCalibrationDialog.tsx`, `HeadPointerLayer.tsx`, `CameraPreview.tsx`) | Tarjeta de estado, calibraciones, puntero en pantalla y vista previa en espejo (ADR-22, ADR-24) |
| Bienvenida y desplazamiento | `ui/a11y/onboarding/` (`WelcomeDialog.tsx`, `guion.ts`, `infrastructure/adapters/ClipGuideVoice.ts`, función `api/voz.ts` con `api/_frases.ts`), `ui/a11y/scroll/` (`ScrollRail.tsx`, `scrollMath.ts`) | Primera visita: elegir cómo usar la matrícula y pantalla de inicio, opciones leídas y resaltadas solas, práctica «Así se usa», voz con audios grabados; botones «Subir» y «Bajar» para puntero y barrido (ADR-25) |
| Controlador de cámara | `apps/web/src/application/camera/` (`controller.ts`, `gestureModel.ts`, `gestureTraining.ts`, `headPointer.ts`) | Red neuronal del gesto, guion de calibración, pulsador y puntero; lógica pura y probada con una fuente falsa |
| Guía hablada | `ui/a11y/voice/SpokenGuide.tsx` | Escucha `scan:state` y habla con `TtsPort` (ADR-23) |
| Adaptador de cámara | `infrastructure/adapters/MediaPipeFaceSource.ts`, `pwa/mediapipePlugin.ts` | MediaPipe servido desde el propio dominio; fuera de la precarga del Service Worker |
| Adaptador de voz | `infrastructure/adapters/BrowserSpeechTts.ts` | Voz del navegador; reemplaza a `NullTts` |
| Motor de barrido | `packages/scan-engine/` | Ver nivel 3b |
| Almacenes de estado | `apps/web/src/application/stores/` | session, plan, settings, reservation (Zustand 5); solo delegan |
| Casos de uso y servicios | `apps/web/src/application/use-cases/` | AuthService, CatalogQueries, PlanService, EnrollmentService, ReservationService, DemoService |
| Dominio | `apps/web/src/domain/` | Tipos, cruces, cupos, créditos, reserva; TS puro y probado |
| Puertos | `apps/web/src/application/ports/` | Repositorios, SessionGateway, Clock, IdGenerator, TtsPort, DemoEnvironment, FaceSource |
| Adaptadores locales | `apps/web/src/infrastructure/adapters/` | Local*Repository, StorageAdapter, SystemClock, SequentialIdGenerator, NullTts, LocalDemoEnvironment |
| Datos semilla | `apps/web/src/infrastructure/seed/` | 25 cursos y 3 estudiantes ficticios, validados con Zod |
| Service Worker (nivel 2) | `apps/web/pwa/serviceWorkerPlugin.ts`, `src/infrastructure/pwa/registerServiceWorker.ts` | Precarga el build; la demo sigue funcionando sin internet |
| Raíz de composición | `apps/web/src/bootstrap.ts`, `application/container.ts` | Único punto que une casos de uso con adaptadores |

## Reglas de dependencia (verificadas por ESLint)

- `domain` no importa nada del proyecto.
- `application` no importa `ui` ni `infrastructure`.
- `infrastructure` no importa `ui`, almacenes, casos de uso ni el contenedor: solo implementa puertos.
- `ui` no importa `infrastructure`; pide servicios al contenedor o usa los almacenes.
- Solo `bootstrap.ts` conoce a la vez la aplicación y la infraestructura.

## Decisiones técnicas tomadas al programar

| # | Decisión | Motivo | Efecto en el modelo |
|---|---|---|---|
| D1 | Puertos `IdGenerator` y `DemoEnvironment` además de los del diagrama | Los casos de uso no deben leer la fecha, la URL ni el almacenamiento directamente; así se prueban con dobles en memoria | Agregados al nivel 3 (`c4-3-componentes.puml`) |
| D2 | Inyección manual con `configure()` y `services()` en vez de una librería | Cero dependencias nuevas; el cambio a un adaptador HTTP es cambiar una línea en `bootstrap.ts` | Ninguno |
| D3 | La reserva vive en `sessionStorage` y la actividad del usuario la renueva | RF-MAT-08 cuenta el tiempo desde la última acción; al cerrar la pestaña no quedan cupos retenidos | Ninguno |
| D4 | El resaltado del barrido es una capa superpuesta, no clases sobre el elemento | No mueve el diseño ni se pierde en alto contraste o con letra al 200 % | Texto del nivel 3b actualizado |
| D5 | Restablecer datos (RF-DEM-05) solo en modo presentador y con confirmación; conserva el modo presentador | Evita que un visitante borre datos por error | Panel de ajustes en el nivel 3 |
| D6 | Un código de la semilla entra como ese estudiante; cualquier otro código válido entra con la cuenta de demostración | La autenticación es simulada (ADR-15) y la demo no debe fallar por un código | Ninguno |
| D7 | La API pública del motor está en `index.ts` (el diagrama decía `api.ts`) | Punto de entrada estándar del paquete | Texto del nivel 3b actualizado |
| D8 | Node 24 en `engines` | Versión disponible en Vercel para el build; la función de voz posterior se decidirá al implementarla | Ninguno en R1 |
| D9 | Service Worker propio (`apps/web/pwa/serviceWorkerPlugin.ts`) en vez de vite-plugin-pwa | Hace lo mismo para la demo (precarga todo, navegación sin red, caché versionada) sin añadir dependencias; se cambia a Workbox si luego se necesita más | El contenedor del nivel 2 se mantiene; cambia la tecnología |
| D10 | Sin aviso de «datos ficticios» en la interfaz del estudiante; las herramientas de demostración solo en modo presentador | Instrucción de alex del 14 de diciembre, registrada en ADR-21; los datos siguen siendo ficticios en la semilla y se declara en el informe | Ninguno (RF-DEM-02 queda como desviación consciente según ADR-21) |
| D11 | Pulsador por gesto de cámara con MediaPipe y la red neuronal de Voz Propia, entrenada por persona, con tres mejoras (gesto más chico por cansancio, paso de hablar como reposo, tolerancia a perder la cara un instante) | Pedido de alex del 15 de diciembre para que P1 y P2 usen la matrícula sin manos; primero se probó un umbral por señal y se cambió a la red porque falla menos con hablar y parpadear | Nuevos componentes en el nivel 3 (`c4-3-componentes.puml`), ADR-22; CSP con `'wasm-unsafe-eval'` y cámara solo para el propio sitio |
| D12 | Guía hablada con `speechSynthesis` del navegador en vez de Sol AI | Llega a la exposición sin servidor ni clave y sin enviar texto afuera; el puerto `TtsPort` ya existía | ADR-23; `BrowserSpeechTts` reemplaza a `NullTts`; RF-VOZ-02, 07, 09 pasan al R1 |
| D13 | Puntero con la cabeza que comparte cámara y modelo con el gesto; el puerto pasa de `GestureSource` a `FaceSource` | Una sola cámara y un solo modelo para las dos entradas; el cuadro trae señales y posición de la cabeza | ADR-24; RF-VOZ-11 y RF-BAR-32 en R1; hora límite 3:00 a. m. del 15-dic |

## Pendiente frente al modelo

- **Función de voz y Sol AI**: posterior, fuera de R1. `NullTts` ocupa el puerto `TtsPort` mientras tanto.
- Las figuras PNG son las del modelo aprobado; el `.puml` del nivel 3 ya incluye D1, D5, D11, D12 y D13 y hay que regenerar su figura.
- **Gesto con una persona real**: las pruebas automáticas cubren calibración, antirrebote, controlador y la carga del modelo con la cámara simulada; falta probarlo con alguien frente a la cámara (luz del aula, distancia, cansancio).
- **De Voz Propia queda para después**: comandos de voz y reconocer varios gestos distintos (ADR-22). La red del gesto entró el 15-dic. El puntero con la cabeza y la guía hablada entraron el 15-dic (ADR-23, ADR-24).
