---
name: User flow del Release 1
description: Flujos Mermaid de la demo de 8 min y de las dos personas, mapa de pantallas y costo en activaciones.
version: 0.1
estado: Propuesto (pendiente de revisión de alex)
fecha: 2026-12-14
---
# 01 · User flow del Release 1

Entradas: `docs/01-requisitos/` (visión, personas, Release 1, supuestos) y la investigación del estado del arte. Alcance: los 132 requisitos del Release 1. El trámite de ajuste razonable y el teclado en pantalla quedan en Release 2, y eso condiciona los flujos (ver §6).

Marcas: **SUPUESTO** = valor o decisión sin fuente verificable. **PROPUESTA** = decisión de diseño que depende de otro entregable (la especificación del barrido la escribe otro hilo; aquí no se define su comportamiento, solo se agrupan controles para poder contar costo).

> **Nota de implementación.** Lo que cambió al programar está en `docs/03-arquitectura/06-implementacion.md` (D1 a D10). En particular, la app no muestra ningún aviso de datos de prueba (D10, ADR-21), y el ingreso rápido de la demo solo aparece en modo presentador.

## 0. Cómo empieza una persona sin manos (ADR-25)

```mermaid
flowchart LR
  A[Abre la app por primera vez] --> A2[«Toca cualquier parte de la pantalla o pulsa una tecla para empezar»]
  A2 -->|un toque, propio o de apoyo| B[La voz Sol se presenta y lee las dos opciones, que se resaltan solas]
  B -->|Con la cabeza, o nadie elige en una vuelta| C[Apoyo pulsa Permitir cámara una vez]
  C --> D[«Mira al centro»: fija el centro en 2 s, sin pulsar]
  D --> P[Así se usa: puntero, Subir/Bajar, Pausar y Centrar; práctica quedándose quieto sobre Entendido]
  P --> E[Puntero y voz encendidos]
  B -->|Teclado o ratón| G[Ingreso normal]
  H[Visitas siguientes] --> I[La cámara arranca sola y el puntero sigue a la cabeza]
  I --> K[Ingreso → … → Comprobante sin tocar nada]
```

El pulsador por gesto y la opción «Pulsador o Espacio» ya no se ofrecen en la bienvenida (ADR-22 pospuesto, ADR-24). El barrido con Espacio sigue disponible desde Ajustes y el teclado funciona en todo (WCAG).

La bienvenida se elige con cualquier tecla o toque cuando la voz llega a la opción, así que no hace falta apuntar; sin elegir, empieza con la cabeza. Las frases fijas suenan con audios grabados (guion en `04-guion-voz.md`).

Para leer más abajo o más arriba, los botones fijos «Subir» y «Bajar» se usan con el puntero (permanencia, con repetición) o como el grupo «Desplazar la página» del barrido (RF-NAV-20).

## 1. Cómo se cuenta el costo

Modelo de `01-requisitos/05` §1, con las reglas que fija `03-especificacion-barrido.md` §3.1 (el barrido lo especifica ese documento; aquí solo se usa para contar):

- **Activación** = una pulsación de la tecla de selección (Espacio simula el pulsador, limitación declarada).
- Seleccionar un control dentro de un grupo cuesta **2 activaciones** (grupo y elemento). Un **grupo unitario** (un solo control) se colapsa y cuesta **1**, igual que un control de un **diálogo plano** (≤ 8 elementos, un solo nivel). «Salir del modo barrido» es un elemento de primer nivel: **1**.
- Activar el barrido: **3 pulsaciones en 3 s** (RF-BAR-03) más **1** para «Sí, activar» en el diálogo.
- Tiempo por selección (T = intervalo): medio `((g+1)/2 + (m+1)/2)·T` y peor caso `(g+m)·T` para una selección en grupo (`g` grupos de primer nivel con «Salir»; `m` elementos del grupo con «Volver»); para un grupo unitario o diálogo plano, medio `(n+1)/2·T` y peor `n·T`, con `n` posiciones del nivel.
- **Es un promedio sobre posiciones uniformes**, sin reposo (RF-BAR-24) ni tiempo de reacción. La especificación del barrido calcula el guion con el mejor orden posible (cursor ya en la posición del objetivo) y obtiene ≈ 20 activaciones y 32,5 s con T = 2 s; este documento da 21 activaciones y ≈ 101 s de media porque promedia posiciones. **Ninguna de las dos cifras es una medición.**
- Los números salen del script de costo del proyecto de diseño (`tokens/costo_barrido.py`, modo `spec`; con `estricto` cuenta siempre 2 por control). La agrupación por pantalla (§2.2) coincide en lo esencial con el mapa de la especificación del barrido (§3.4); las diferencias están en §7.

Límites que los requisitos fijan y que cada pantalla respeta:

| Límite | Requisito | Cumplimiento (comprobado por el script) |
|---|---|---|
| Máximo 7 grupos de primer nivel y 8 elementos por grupo | RNF-INT-24 | Todas las pantallas: 2 a 6 grupos con «Salir»; máximo 8 elementos por grupo (P05 llega a 8) |
| Ingreso con 2 campos y 1 botón principal, sin pantallas intermedias | RF-AUT-01 | P01 → P02 directo |
| Máximo 2 controles enfocables por curso en el listado | RF-CAT-02 | «Ver detalle» y «Agregar» |
| Máximo 6 cursos por página | RF-CAT-03 | 6 |
| Extender la reserva con una activación | RF-MAT-09 | 1 control: 1 activación en el diálogo (D02) y en Mi plan (grupo unitario) |
| Acción irreversible con doble paso | RNF-INT-31 | «Revisar y confirmar» y luego «Confirmar matrícula» |
| Ajustes a una activación desde cualquier pantalla | RF-AJU-01 | «Ajustes» en el encabezado de todas |
| ≤ 80 activaciones del flujo completo con 5 cursos y credenciales tecleadas | RNF-INT-23 (Release 2) | **No medible en el Release 1** (sin teclado en pantalla); ver §3.4 |

## 2. Pantallas del Release 1

### 2.1 Lista final (10 pantallas + 1 variante de ingreso)

| ID | Pantalla | Propósito | Requisitos que cubre |
|---|---|---|---|
| P01 | Ingreso | Entrar con 2 campos, o con la cuenta de demostración; activar el barrido con 3 pulsaciones | RF-AUT-01, 02, 03, 04, 06; RF-DEM-02, 04; RF-BAR-03, 16 |
| P02 | Panel principal | Punto de partida: resumen del plan y accesos a cursos y plan | RF-AUT-08; RF-NAV-05, 06, 07, 10; RF-MAT-06; RF-DEM-02 |
| P03 | Cursos (sugeridos y todos) | Ver 6 cursos por página, con cupo en texto, y agregarlos | RF-CAT-01, 02, 03, 10, 11; RF-MAT-01, 06; RF-VAL-01, 04, 09 |
| P04 | Detalle del curso | Ver docente, sesiones, cupos, prerrequisitos y elegir sección | RF-CAT-09; RF-MAT-01; RF-VAL-01, 09 |
| P05 | Mi plan | Revisar cursos, créditos y horario en lista; quitar y deshacer; extender reserva | RF-MAT-02, 03, 04, 05, 06, 08, 09, 11, 12; RF-BOR-01 |
| P06 | Panel de ajustes (diálogo lateral) | Cambiar letra, contraste, animaciones, velocidad y modo barrido; restablecer datos | RF-AJU-01, 02, 03, 05, 06, 09, 10, 12; RF-BAR-02, 06, 27; RF-DEM-05 |
| P07 | Revisión previa | Ver el plan completo antes de matricular; editar o confirmar | RF-CNF-01, 02, 03, 04; RF-VAL-10; RNF-INT-31 |
| P08 | Comprobante | Confirmar el éxito, mostrar el comprobante y cerrar sesión | RF-CNF-06, 07, 10, 12; RF-AUT-08; RF-DEM-05 |
| D01 | Diálogo de cruce de horario | Explicar el cruce (ambos cursos, día y franja) y ofrecer salida | RF-VAL-01, 02; RF-ERR-01, 02, 04, 06, 07; RF-BAR-27 |
| D02 | Diálogo de aviso de reserva | Avisar ≥ 60 s antes del vencimiento y extender con una activación | RF-MAT-08, 09, 10; RNF-INT-26; RF-ERR-07; RF-BAR-27; RF-DEM-06 |
| D03 (variante de P01) | Diálogo «¿Activar modo barrido?» («Sí, activar» / «No») | Confirmar la activación tras 3 pulsaciones | RF-BAR-03, 16 |

Estados que se diseñan como **variantes** de pantalla (no cuentan como pantallas):

| Variante | En | Requisitos |
|---|---|---|
| V1 Credenciales incorrectas | P01 | RF-AUT-06, RF-ERR-01, 02, 04, 05 |
| V2 Curso sin cupos | P03, P04 | RF-CAT-10, RF-VAL-04, RF-ERR-06 |
| V3 Plan vacío | P05 | RF-MAT-04 |
| V4 Quitado, con «Deshacer» | P05 | RF-MAT-02, 03, 06 |
| V5 Reserva vencida | P05 | RF-MAT-08, 09, 11 (**DECISIÓN D-3**) |
| V6 Cupo agotado al confirmar | P05 desde P07 | RF-VAL-10, RF-ERR-01, 02 |
| V7 Barrido en pausa | cualquiera | RF-BAR-16, 22 |

Cobertura: los 132 requisitos del Release 1 que no son transversales de verificación (etiquetas, landmarks, título, idioma, rendimiento, mantenibilidad) se asignan a pantallas o componentes en `02-design-system.md` §8. Los transversales los cubren todas las pantallas.

### 2.2 Agrupación de controles para el barrido (PROPUESTA)

Orden de lectura y de barrido: contenido primero y **Menú** al final (como en la especificación del barrido §3.4). «Saltar al contenido» no entra al barrido (`data-scan-skip`). «Salir del modo barrido» es un elemento de primer nivel en todas las pantallas (RF-BAR-05) y se cuenta como un grupo más. «Volver» cierra cada grupo no unitario y cuenta para el máximo de 8. **Menú:** Inicio, Cursos, Mi plan, Ajustes, Cerrar sesión, Volver (6).

| Pantalla | Grupos de primer nivel (sin «Salir»); *u* = unitario (1 activación) | Con «Salir» |
|---|---|---|
| P01 | Cuenta de demostración (*u*) · Formulario [Código, Contraseña, Ingresar, Volver] · Ajustes (*u*) | 4 |
| P02 | Matrícula [Sugeridos, Todos los cursos, Mi plan, Volver] · Menú | 3 |
| P03 | Agregar cursos [Agregar × 6, Volver] · Ir a Mi plan (*u*) · Ver detalle [× 6, Volver] · Listado [Sugeridos, Todos, Anterior, Siguiente, Volver] · Menú | 6 |
| P04 | Secciones [Agregar sección A, B, C, Volver] · Volver a cursos (*u*) · Menú | 4 |
| P05 | Revisar y confirmar (*u*) · Cursos del plan [Quitar × 6, Deshacer, Volver] · Seguir agregando cursos (*u*) · Reserva (*u*) [Mantener mi reserva] · Menú | 6 |
| P06 (panel, > 8 elementos: dos niveles) | Letra [100, 125, 150, 200 %, Volver] · Visual [Tema claro, Alto contraste, Reducir animaciones, Volver] · Barrido [Modo barrido, Más lento, Más rápido, Volver] · Restablecer datos (*u*) · Cerrar ajustes (*u*) | 6 |
| P07 | Decisión [Editar plan, Confirmar matrícula, Volver] · Menú | 3 |
| P08 | Volver al panel (*u*) · Menú | 3 |
| D01 | Plano: Entendido, Elegir otra sección | — |
| D02 | Plano: Mantener mi reserva, Ahora no | — |
| D03 | Plano: Sí, activar; No | — |

Notas de diseño: «Agregar» va en un grupo aparte de «Ver detalle» (la acción frecuente queda a un grupo de distancia y, tras agregar, el cursor sigue por el siguiente curso, DP-03 de la especificación). «Confirmar matrícula» no está nunca en la primera posición de su nivel (RF-CNF-03).

## 3. Flujo de la demo de 8 minutos (Release 1)

Guion de `07-release-1-demo.md` §7. Pasos con el barrido (cuenta de demostración, sin teclado en pantalla):

```mermaid
flowchart TD
    A0["0:00 Portal de matrícula - P01"] --> A1["0:30 Ajustes en vivo - P06: letra 150%, alto contraste, sin animaciones, velocidad"]
    A1 --> A2["2:00 Pulsar Espacio 3 veces en 3 s - D03 Activar modo barrido"]
    A2 --> A2b["Probar Salir del modo barrido y volver a entrar"]
    A2b --> A3["3:00 Usar cuenta de demostracion - P01 a P02"]
    A3 --> A4["Sugeridos para mi ciclo - P03"]
    A4 --> A5["Agregar curso 1 y curso 2 - inicia reserva"]
    A5 --> A6["Agregar curso 3 con cruce - D01"]
    A6 --> A6b["Entendido - el curso 3 no se agrega"]
    A6b --> A7["5:00 Reserva acelerada - D02 Aviso"]
    A7 --> A7b["Mantener mi reserva - una activacion"]
    A7b --> A8["5:50 Mi plan - P05"]
    A8 --> A9["Revisar y confirmar - P07"]
    A9 --> A10["Confirmar matricula una sola vez - P08"]
    A10 --> A11["6:50 Tab con foco visible, objetivos grandes y vista a 320 px"]
    A11 --> A12["7:30 Cerrar sesion y restablecer datos"]
```

### 3.1 Costo en activaciones y tiempo (T = 2,0 s)

Resultado de `costo_barrido.py` (modo `spec`), flujo A. Medio y peor caso por selección según §1.

| # | Tarea | Pantalla | Activaciones | Tiempo medio | Peor caso |
|---|---|---|---|---|---|
| 1 | 3 pulsaciones para abrir el diálogo | P01 | 3 | — | — |
| 2 | «Sí, activar» | D03 | 1 | 3 s | 4 s |
| 3 | «Usar cuenta de demostración» | P01 | 1 | 5 s | 8 s |
| 4 | «Sugeridos para mi ciclo» | P02 | 2 | 9 s | 14 s |
| 5 | «Agregar» curso 1 | P03 | 2 | 15 s | 26 s |
| 6 | «Agregar» curso 2 | P03 | 2 | 15 s | 26 s |
| 7 | «Agregar» curso 3 (cruce) | P03 | 2 | 15 s | 26 s |
| 8 | «Entendido» | D01 | 1 | 3 s | 4 s |
| 9 | «Mantener mi reserva» | D02 | 1 | 3 s | 4 s |
| 10 | «Ir a Mi plan» | P03 | 1 | 7 s | 12 s |
| 11 | «Revisar y confirmar» | P05 | 1 | 7 s | 12 s |
| 12 | «Confirmar matrícula» | P07 | 2 | 8 s | 12 s |
| 13 | «Cerrar sesión» (Menú) | P08 | 2 | 11 s | 18 s |
| | **Total** | | **21** | **≈ 101 s (1,7 min)** | **≈ 166 s (2,8 min)** |

Lectura honesta: con T = 2,0 s los 13 pasos ocupan entre 1,7 y 2,8 minutos de los ≈ 4,8 que el guion deja entre 2:00 y 6:50, **sin reposo de 1 s tras cada selección, sin errores y sin lo que el presentador explique**. Cabe, con poco margen. Con T = 1,0 s: ≈ 50 s medio y 83 s peor caso; con T = 1,5 s: ≈ 76 s y 124 s. **Recomendación: ensayar con T entre 1,0 y 1,5 s** (RF-BAR-08 admite 0,5 a 6,0 s) y mostrar el cambio de velocidad en vivo. Modelo, no medición: hay que cronometrar el prototipo. Con la regla «estricta» (2 activaciones por control, sin colapsos) el total sería 27 activaciones y ≈ 116 s de media.

### 3.2 Pasos opcionales y su costo

| Flujo | Activaciones | Medio (T = 2 s) | Peor |
|---|---|---|---|
| B. «Salir del modo barrido» y volver a entrar (RF-BAR-05, RF-BAR-03) | 1 + 3 + 1 = 5 | 7 s | 10 s |
| C. Ajustes con barrido: abrir, 150 %, alto contraste, sin animaciones, más lento, cerrar | 11 | 67 s | 112 s |
| D. Cruce y recuperación: «Agregar» → «Elegir otra sección» → «Agregar sección B» | 5 | 28 s | 46 s |
| E. Quitar un curso y «Deshacer» | 4 | 32 s | 56 s |
| F. Cupo agotado al confirmar: volver, quitar, agregar otro, reintentar | 11 | 68 s | 114 s |
| G. Extender la reserva desde Mi plan (sin esperar al aviso) | 2 (con «Ir a Mi plan») | 14 s | 24 s |
| H. Selección errónea de grupo y corrección con «Volver» | 2 por error | 15 s | 26 s |

En la demo, los ajustes en vivo (paso de 0:30, antes de activar el barrido) los opera el presentador con teclado y puntero; el flujo C muestra cuánto cuesta hacerlo con un solo botón (11 activaciones, ≈ 1,1 min de media).

### 3.3 Tiempos de la demo y del aviso de reserva

Hay una **contradicción en los requisitos** (ver §6, C-A): RF-DEM-06 reduce la reserva a 60 s en modo demostración y RF-MAT-10 exige avisar ≥ 60 s antes del vencimiento, así que el aviso aparecería de inmediato. **PROPUESTA (SUPUESTO):** en modo demostración, reserva de 90 s con aviso a los 60 s restantes (30 s después de la última acción). Con T = 2 s el peor caso para alcanzar «Mantener mi reserva» es 4 s, por debajo de 60 s y de los 20 s mínimos citados en los requisitos.

### 3.4 Lo que la demo no puede mostrar (Release 1)

Sin teclado en pantalla, el ingreso de P1 con código y contraseña propios no es demostrable, y **RNF-INT-23 (≤ 80 activaciones)** no es medible. El modelo de `05` §1 estima ≈ 62 activaciones con credenciales tecleadas y 5 cursos; el flujo del Release 1 (cuenta de demostración, 2 cursos y un cruce) cuesta 21 y **no es comparable** con ese tope. Se declara como limitación.

## 4. Recorridos de las dos personas

### 4.1 P1 · Mateo (un pulsador, barrido propio)

```mermaid
flowchart TD
    S["Inicio: P01 Ingreso, barrido apagado"] --> B1["3 pulsaciones en 3 s"]
    B1 -->|"menos de 3 pulsaciones"| B0["No pasa nada: repetir"]
    B0 --> B1
    B1 --> D3["D03 Activar modo barrido"]
    D3 -->|"No"| S
    D3 -->|"Si, activar"| L1["P01 con barrido activo"]
    L1 --> L2["Usar cuenta de demostracion"]
    L2 --> P2["P02 Panel"]
    P2 --> P3["P03 Cursos: Agregar"]
    P3 --> Q1{"Cruce de horario?"}
    Q1 -->|"si"| D1["D01 explica ambos cursos, dia y franja"]
    D1 -->|"Entendido"| P3
    D1 -->|"Elegir otra seccion"| P4["P04 Detalle: Agregar seccion"]
    P4 --> P3
    Q1 -->|"no"| Q2{"Quedan cupos?"}
    Q2 -->|"no"| V2["V2 Sin cupos: mensaje en texto, no se agrega"]
    V2 --> P3
    Q2 -->|"si"| R["Curso en el plan, cupo reservado"]
    R --> F{"Fatiga: 3 ciclos sin seleccion"}
    F -->|"si"| PA["V7 Barrido en pausa, sigue la reserva"]
    PA -->|"siguiente pulsacion"| R2["Reanuda"]
    F -->|"no"| R2
    R2 --> T{"Reserva por vencer"}
    T -->|"aviso D02"| D2["Mantener mi reserva"]
    D2 --> M["P05 Mi plan"]
    T -->|"no vence"| M
    T -->|"vence sin accion"| V5["V5 Reserva vencida: plan intacto, cupos liberados"]
    V5 --> M
    M -->|"Quitar"| V4["V4 Quitado + Deshacer"]
    V4 --> M
    M -->|"Revisar y confirmar"| P7["P07 Revision, foco en el encabezado"]
    P7 -->|"Editar plan"| M
    P7 -->|"Confirmar matricula"| X{"Cupos y cruces siguen validos?"}
    X -->|"no"| V6["V6 Cupo agotado al confirmar"]
    V6 --> M
    X -->|"si"| P8["P08 Comprobante, una sola matricula"]
    P8 --> Z["Cerrar sesion"]
```

Puntos de dolor de la persona y cómo los resuelve el flujo:

| Punto de dolor (de `01-personas`) | Resolución en el flujo | Requisitos |
|---|---|---|
| Activar el barrido sin ayuda | 3 pulsaciones en la pantalla de ingreso | RF-BAR-03 |
| Quedar atrapado en el barrido | «Salir del modo barrido» en el primer nivel de toda pantalla; Esc con teclado | RF-BAR-05, 06 |
| Un cruce se descubre tarde | Validación al agregar, mensaje con ambos cursos, día y franja | RF-VAL-01, 02, 09 |
| Perder cupo por fatiga o lentitud | Reserva extensible con una activación; barrido en pausa sin perder el plan; autoguardado | RF-MAT-08, 09, 10, RF-BAR-22, RF-BOR-01 |
| Confirmar por accidente | Foco inicial en el encabezado; doble paso; una sola matrícula aunque se repita la activación | RF-CNF-02, 03, 10, RNF-INT-31 |
| Selección errónea | «Volver» en cada grupo; «Quitar» y «Deshacer» | RF-BAR-14, RF-MAT-02, 03 |

Costo de recuperación de P1 (T = 2 s, §3.2): error de grupo = 2 activaciones; cruce con otra sección = 5; cupo agotado al confirmar = 11.

### 4.2 P2 · Camila (voz del sistema, Windows Voice Access)

La web no incluye reconocimiento de voz propio. El diseño garantiza que cada control se active diciendo su texto visible, su número o la cuadrícula (RNF-INT-11, RNF-COM-02). Para P2 se cuentan **órdenes de voz** (≈ 1 por control, 2 si el texto se repite y hay que decir el número). Estimación **[I]**, no medida.

```mermaid
flowchart TD
    C0["P01 Ingreso"] --> C1["Decir clic Codigo de estudiante, dictar el codigo"]
    C1 --> C2["Decir clic Contrasena, dictar o autocompletar"]
    C2 --> C3["Decir clic Ingresar"]
    C3 --> E1{"Credenciales correctas?"}
    E1 -->|"no"| V1["V1 Mensaje en texto con causa y accion, foco en el primer error, codigo conservado"]
    V1 --> C2
    E1 -->|"si"| P2["P02 Panel"]
    P2 --> C4["clic Sugeridos para mi ciclo"]
    C4 --> C5["clic Agregar y el numero del boton"]
    C5 --> Q{"Cruce?"}
    Q -->|"si"| D1["D01 mensaje persistente, sin cierre automatico"]
    D1 --> C6["clic Elegir otra seccion"]
    C6 --> C5
    Q -->|"no"| C7["clic Mi plan"]
    C7 --> C8["clic Revisar y confirmar"]
    C8 --> C9["clic Confirmar matricula"]
    C9 --> P8["P08 Comprobante en texto, anunciado en region de estado"]
```

| Tarea | Órdenes de voz [I] | Nota |
|---|---|---|
| Ingresar con credenciales | 5 (2 «clic» al campo, 2 dictados, «clic Ingresar») | Dictar código y contraseña se reconoce mal (INV §3); `autocomplete` ayuda (RF-AUT-02) |
| Recuperar tras credenciales incorrectas | 3 | RF-AUT-06 conserva el código; RF-ERR-04 mueve el foco al error |
| Agregar un curso | 2 («clic Agregar» + número) | El texto «Agregar» se repite por curso; nombre accesible incluye el texto visible |
| Cruce de horario y otra sección | 2 + 2 | D01 no desaparece solo (RF-ERR-07) |
| Mi plan → revisar → confirmar | 3 | Sin atajos de un carácter para no chocar con el dictado (RF-NAV-08) |

## 5. Trazabilidad de la cobertura de flujos

| Requisito de la demo (07 §4) | Dónde se demuestra |
|---|---|
| WCAG 2.1.1 Teclado | Todo el flujo A con solo Espacio; Tab en el paso 6:50 |
| WCAG 2.1.2 Sin trampas | Flujo B (salir y volver a entrar); D01, D02, P06 confinan el barrido pero se cierran con Esc |
| WCAG 2.4.7 Foco visible | Paso 6:50; foco sincronizado con el barrido (RF-BAR-30, decisión pendiente en la especificación del barrido) |
| WCAG 2.5.1 Gestos | Ningún flujo requiere arrastre ni gesto (RF-NAV-13, 14) |
| WCAG 2.5.8 Tamaño de objetivo | Objetivos de 44 px mínimo, en todas las pantallas |
| Reflow a 320 px | Cada pantalla tiene variante a 320 px (columna única) |
| ≥ 2 ajustes en vivo | P06: letra y alto contraste, más reducción de animaciones y velocidad |
| Matrícula de punta a punta | P01 → P08 |

## 6. Decisiones para alex, conflictos y preguntas abiertas

### Decisiones que alex debe revisar

| ID | Decisión propuesta | Alternativa | Por qué importa |
|---|---|---|---|
| D-1 | **Ajustes = diálogo lateral** sobre la pantalla actual, no página aparte | Página `/ajustes` | Los cambios se ven en vivo detrás del panel y no se pierde el plan ni el foco (RF-AJU-09); confina el barrido (RF-BAR-27) |
| D-2 | **Cursos: una sola pantalla** con alternancia «Sugeridos para mi ciclo» / «Todos» | Dos pantallas | Menos pantallas que mantener; mismo costo |
| D-3 | **Reserva vencida (V5):** el plan se conserva, los cupos se liberan, «Mantener mi reserva» vuelve a reservar si hay cupo y «Confirmar» revalida | Perder el plan | Los requisitos no definen qué pasa al vencer. Coherente con «sin perder lo hecho», pero es política inventada |
| D-4 | **Detalle del curso (P04)** ofrece elegir sección; el cruce ofrece «Elegir otra sección» | Cruce solo con «Entendido» | Hace útil el flujo de recuperación; exige datos con ≥ 2 secciones en algunos cursos (RF-DEM-01) |
| D-5 | **«Mantener mi reserva» también en Mi plan** (P05), no solo en el aviso | Solo en el aviso | Permite extender sin esperar el aviso (flujo G, 2 activaciones) |
| D-6 | Demo con **T = 1,0–1,5 s** | T = 2,0 s por defecto | El flujo mínimo ocupa 1,7 a 2,8 min a T = 2 s, y deja poco margen en el guion |
| D-7 | **P06 con 5 grupos** (6 con «Salir») | Menos grupos | Respeta el máximo de 8 elementos por grupo (RNF-INT-24) |
| D-8 | **Cruce de horario como diálogo (D01)** | Alerta persistente en línea, sin diálogo (la especificación del barrido lo cuenta así: 1 activación) | El diálogo exige cerrar (1 activación más) pero fija el foco y no se pierde; la alerta en línea es más barata. Se puede dejar la alerta en línea con «Elegir otra sección» como enlace dentro |

### Conflictos y huecos detectados en los requisitos

| ID | Hallazgo | Requisitos | Propuesta |
|---|---|---|---|
| C-A | **RF-DEM-06 (reserva de 60 s en demo) choca con RF-MAT-10 (aviso ≥ 60 s antes)** | RF-DEM-06, RF-MAT-10 | Reserva de demo de 90 s con aviso a los 60 s restantes (§3.3). Corregir DEM-06 |
| C-B | El aviso mueve el foco al diálogo (RF-MAT-10) y reinicia el cursor del barrido; puede interrumpir una selección en curso | RF-MAT-10, RF-BAR-25, RF-BAR-24 | Confiar en el reposo de 1 s (RF-BAR-24); la especificación del barrido debe decirlo explícitamente |
| C-C | «Salir del modo barrido» ocupa un lugar del primer nivel; no está claro si cuenta para el máximo de 7 grupos | RF-BAR-05, RNF-INT-24 | Se cuenta como grupo (conservador): máximo 6 grupos de contenido |
| C-D | Sin teclado en pantalla, P1 no puede ingresar con su propio código; solo cuenta demo | RF-TEC (Release 2), RF-DEM-04 | Declarar la limitación; TEC es la primera inclusión si hay tiempo (`07` §5) |
| C-E | Resuelto por la especificación del barrido: grupo unitario y diálogo plano cuestan 1 activación | RF-BAR-11, RF-BAR-12 | Adoptado en este documento (§1). Reduce el flujo A de 27 a 21 activaciones |

### Preguntas abiertas

1. ¿«Salir del modo barrido» queda fuera del alcance dentro de un diálogo modal (la especificación del barrido dice que sí, y la salida son 2 activaciones: cerrar el diálogo y luego «Salir»)? Aquí se asume lo de la especificación.
2. ¿Quién valida el orden de grupos y el nombre de cada grupo? El responsable de diseño inclusivo (pendiente: J06) y la especificación del barrido.
3. ¿Hay política institucional de reserva de cupo y de qué pasa al vencer? Pregunta ya abierta al docente (`05` §6); condiciona D-3.
4. ¿La demo admite que el presentador opere los ajustes con teclado y puntero en el paso de 0:30, o debe hacerse con el barrido (12 activaciones, 1,2 min)?
5. ¿Se acepta mostrar los costos de §3 como «modelo» en el informe, hasta cronometrar el prototipo?

## 7. Reconciliación con `03-especificacion-barrido.md`

Ese documento propone un mapa de grupos (§3.4) y dice que **este documento manda sobre las pantallas**. Diferencias y cómo se resuelven:

| Tema | Especificación del barrido | Este documento | Propuesta |
|---|---|---|---|
| Cruce de horario | Mensaje en región de estado, sin diálogo | D01, diálogo con «Entendido» y «Elegir otra sección» | Decisión D-8 de alex |
| Aviso de reserva (D02) | «Mantener», «Quitar el curso», «Cerrar» | «Mantener mi reserva», «Ahora no» | Alinear a 3 opciones si alex quiere «Quitar el curso» desde el aviso; no está en los requisitos del Release 1 |
| Diálogo de activación | «Sí, activar» / «No» | Igual (D03) | Alineado |
| Menú | Inicio, Mi plan, Ajustes, Cerrar sesión (4 + Volver) | Agrega «Cursos» (5 + Volver) | Se agrega «Cursos» porque RF-NAV-07 pide menú coherente y los cursos son la tarea principal |
| Vista «Sugeridos / Todos» | No aparece | En el grupo «Listado» de P03 | Mantener |
| P04 Detalle de curso | No aparece | Existe (detalle y elección de sección) | Mantener; depende de D-4 |
| P06 Ajustes | No aparece en el mapa | Diálogo lateral de dos niveles | Mantener (D-1) |
| Reserva en Mi plan | No aparece | Grupo unitario «Mantener mi reserva» | Mantener (D-5) |
| Costo del guion | ≈ 20 activaciones, 32,5 s (T = 2 s, mejor orden) | 21 activaciones, ≈ 101 s de media (T = 2 s, promedio) | Ambos son modelos; la diferencia es de método (mejor caso contra promedio) |
| Numeración de archivos | `03-especificacion-barrido.md` | `03-contraste.md` | Ambos usan «03»; renombrar uno (p. ej. este a `02b-contraste.md`) cuando se decida la estructura final |
