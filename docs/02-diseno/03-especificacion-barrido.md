---
name: Especificación del modo de barrido propio
description: Modelo de interacción, agrupación, máquina de estados, contrato HTML, resaltado, ajustes, casos límite y pruebas del barrido de un pulsador (Release 1).
version: 0.1
estado: Propuesto (pendiente de revisión de alex)
fecha: 2026-12-14
---
# 03 · Especificación del modo de barrido propio

> **Nota de implementación.** El motor descrito aquí está en `packages/scan-engine` y se conecta a la app con `useScanEngine`. Las diferencias entre esta especificación y el código están en `docs/03-arquitectura/06-implementacion.md` (D1 a D10).

**Marcas.** **[L]** hecho respaldado por una fuente leída en la investigación o los requisitos. **[I]** inferencia propia. **[NV]** conocimiento general no verificado en este proyecto: se confirma en el spike técnico (§10.1) antes de afirmarlo en el informe. **SUPUESTO** valor propuesto sin fuente. **DP-xx** decisión de diseño propuesta que alex debe aprobar (resumen en §10.2). **[USR]** solo se puede validar con personas usuarias reales.

No repite las fichas de requisitos: cita IDs. Roles en lugar de nombres: *responsable de diseño* (guía visual), *responsable de verificación* (procedimientos de prueba), *QA*.

---
## 1. Alcance y supuestos

### 1.1 Qué cubre
El motor de barrido de **un pulsador**, propio de la web, que permite completar el guion del Release 1 (ingreso con cuenta demo, matrícula de 3 cursos, reserva, confirmación, cierre de sesión) **solo con la tecla Espacio** (RF-BAR-01). Es un módulo independiente de las pantallas, configurado por atributos declarativos (RNF-MAN-04).

**Fuera de este documento:** user flow y pantallas (otro hilo), tokens finales (otro hilo; §6 da los requisitos), teclado en pantalla (RF-TEC, Release 2), voz (RF-VOZ, posterior).

### 1.2 Trazabilidad a Release 1
| Requisito R1 | Dónde se especifica |
|---|---|
| RF-BAR-01 | §3.5 (costo del guion), §9 CP-01 |
| RF-BAR-02, RF-BAR-03 | §2.4, §4 |
| RF-BAR-05, RF-BAR-06 | §2.5, §4 |
| RF-BAR-07, RF-BAR-08, RNF-EFI-04 | §2.1, §4.3, §7 |
| RF-BAR-09 | §2.2, §5.4 |
| RF-BAR-11, RF-BAR-12, RF-BAR-13, RF-BAR-14, RNF-INT-24 | §3 |
| RF-BAR-16, RF-BAR-17, RF-BAR-18, RF-BAR-21 | §6 |
| RF-BAR-22, RF-BAR-24, RF-BAR-25, RF-BAR-26 | §2.3, §4 |
| RF-BAR-27 | §4 (contexto modal), §5.2 |
| RF-BAR-30, RF-BAR-31 | §5.3, §5.4 |
| RF-NAV-02, RF-NAV-03, RF-NAV-04, RF-NAV-10, RF-NAV-11 | §5 |
| RF-AJU-06, RF-AJU-09, RF-AJU-10, RF-AJU-12 | §7 |
| RF-MAT-08, RF-MAT-09, RF-MAT-10, RF-DEM-06, RNF-INT-26 | §4.4 |
| RF-CNF-02, RF-CNF-03, RNF-INT-31 | §3.4, §8 |
| RF-ERR-04, RNF-INT-18 | §5.5 |
| RNF-COM-02, RNF-COM-06 | §5.6, §9.3 |
| RNF-INT-21, RNF-PRO-01, RF-AJU-05 | §6 |
| RNF-MAN-08 | §9 |

**Requisitos de Release 2 que este documento toca:** RF-BAR-28 (retorno tras diálogo, DP-08 propone adelantarlo), RF-BAR-29 (tiempo de aceptación), RF-BAR-32 (pausa por puntero), RF-BAR-34 (dos pulsadores), RF-BAR-15, 19, 20 (los cubre §6 sin costo extra), RF-AJU-15 y RF-AJU-17 (en R1 los valores quedan **fijos**).

### 1.3 Supuestos de este documento
| ID | Supuesto | Efecto si es falso |
|---|---|---|
| SB-01 | Un pulsador comercial emula una tecla (Espacio) con keydown/keyup normales **[I/NV, S-02 del doc. 05]** | El motor acepta otras teclas solo en R2 (RF-BAR-10) |
| SB-02 | La persona tiene tiempo de reacción menor que T (con T = 2 s) **[USR]** | Sube T; el modelo de costo (§3.5) escala lineal en T |
| SB-03 | Las pantallas del R1 caben en ≤ 7 grupos de ≤ 8 elementos (RNF-INT-24) | Paginación o subdivisión (lo valida el user flow) |
| SB-04 | Chrome estable en Windows 10/11 (RNF-COM-01) | Fuera de Chrome no se garantiza nada |

---
## 2. Modelo de interacción

### 2.1 Modos
| Modo | Entrada | Release | Comportamiento |
|---|---|---|---|
| **Automático** | 1 tecla (Espacio) | **R1** | El cursor avanza solo cada T; la tecla selecciona (RF-BAR-07, RF-BAR-09) |
| Por pasos | 2 teclas: avance y selección | R2 (RF-BAR-34) | Sin temporizador: avance mueve un elemento, selección activa. Sin pausa automática (no hay ciclos que contar). Mismo árbol de grupos |

El modo por pasos con un solo pulsador no existe: necesita dos entradas. Android sigue la misma regla (auto-escaneo con 1 pulsador, por pasos con 2 o más) **[L, investigación §Switch Access]**.

### 2.2 Qué hace una pulsación
**Una pulsación = un keydown aceptado** por el filtro de §2.3. La acción se ejecuta en el keydown (latencia mínima; RNF-EFI-02 ≤ 100 ms). El keyup no ejecuta nada (solo cierra la pulsación).

| Posición del cursor | Efecto de la pulsación |
|---|---|
| Grupo (nivel 1) | Entra al grupo (RF-BAR-13) |
| Elemento | Lo activa según su tipo (§5.4) |
| «Volver» | Sube al nivel 1 y el cursor queda en el grupo **siguiente** al que se salió (DP-03) |
| Estado en pausa | Reanuda **sin activar** nada (RF-BAR-22) |
| Durante el reposo D | Se ignora (DP-06) |

**Pulsación larga o sostenida (R1): no tiene función propia** (DP-10). Mantener la tecla genera una sola activación; los eventos de autorrepetición se descartan. Motivo [I]: asignar una acción a la duración exige control temporal fino, justo lo que falta con espasticidad o temblor, y una pulsación sostenida por accidente ejecutaría una segunda acción. En R2, RF-BAR-29 (tiempo de aceptación) cambia la semántica a «activa tras mantener Ta», con Ta = 0 por defecto, es decir, igual a R1.

### 2.3 Filtro de pulsaciones (antes de la máquina de estados)
```text
al recibir keydown(e) en fase de captura, en window:
  si e.code != "Space"                → si barrido activo y e es Tab/flechas: emitir TECLA_NAV
                                         si e.key == "Escape": emitir ESC
                                         en otro caso: reiniciar contador triple; salir
  si e.repeat                          → preventDefault si barrido activo; marcar posible_atasco; salir
  si e.ctrlKey|altKey|metaKey|isComposing → salir (no es el pulsador)
  si ahora - ultima_aceptada < ANTIRREBOTE (300 ms) → preventDefault si activo; salir   // RF-BAR-26
  ultima_aceptada = ahora; tecla_abajo = true
  si barrido activo y estado != Manual → preventDefault(); stopPropagation(); emitir PULSA
  si estado == Manual                  → no consumir (acción nativa); emitir PULSA_MANUAL
  si barrido apagado                   → emitir PULSA_LIBRE (para el gesto triple)

al recibir keyup(e) con e.code == "Space":
  si tecla_abajo == false → preventDefault si activo; salir   // keyup huérfano (§8 E-07)
  tecla_abajo = false; si barrido activo y estado != Manual → preventDefault(); stopPropagation()

al recibir blur de window → tecla_abajo = false; contador triple = 0
```
- **Temblor:** ráfagas de pulsaciones separadas < 300 ms cuentan como una (RF-BAR-26). La ventana refractaria efectiva tras una activación es max(300 ms, D) porque el reposo también ignora pulsaciones (DP-06).
- **Atascamiento:** si llegan autorrepeticiones durante más de 5 s (SUPUESTO), se anuncia por la región de estado «El pulsador parece estar presionado. Suéltalo para continuar.» El motor no hace nada más: no hay forma de distinguir un atasco de una persona apoyada.
- **Por qué en captura sobre window:** el motor debe ver la tecla antes que el botón enfocado para impedir la **doble acción** (§5.4).

### 2.4 Encender el barrido
| Vía | Requisito | Detalle |
|---|---|---|
| **Gesto triple** | RF-BAR-03 | 3 pulsaciones aceptadas con t3 − t1 ≤ 3 s, **sin otra tecla en medio**, y con el foco en un elemento **no interactivo** (body, encabezado con tabindex −1). Abre el diálogo «¿Activar modo barrido?» con el barrido ya corriendo dentro: [«Sí, activar», «No»]. |
| Interruptor «Modo barrido» | RF-BAR-02 | En el panel de ajustes. Inicia en ≤ 1 s. |

Reglas del gesto triple:
1. **No se cuenta si el foco está en un control o campo de texto.** Si se contara, una persona de teclado que pulsa Espacio 3 veces sobre un botón lo activaría 3 veces y además abriría el diálogo; y en un campo de texto, escribir espacios lo dispararía.
2. Las pulsaciones 1 y 2 **no se consumen**: conservan su efecto nativo (en un encabezado, desplazar la página). Es el costo de no romper el teclado estándar (WCAG 2.1.1).
3. Tras «No» o Esc en el diálogo, el gesto queda inhibido 3 s (evita reabrirlo con pulsaciones residuales).
4. **DP-01: el gesto funciona en todas las pantallas, no solo en el ingreso.** RF-BAR-03 lo limita al ingreso. Con ese límite, si P1 sale del barrido por error a mitad de la matrícula, **queda varado** hasta que alguien toque el teclado: el barrido no tendría trampa de teclado, pero tendría trampa de *persona*. Para que el gesto funcione en cualquier pantalla, al apagar el barrido el foco se lleva al h1 de la vista (no interactivo).

### 2.5 Salir siempre (WCAG 2.1.2)
| Vía | Costo | Requisito |
|---|---|---|
| Elemento «Salir del modo barrido» en el nivel 1 de toda vista, **en la última posición** | 1 activación, hasta (g − 1)·T de espera | RF-BAR-05 |
| Tecla Esc (teclado físico) | 1 tecla | RF-BAR-06 |
| Interruptor del panel de ajustes | 2 a 3 activaciones | RF-BAR-02 |
| Tab, Mayús+Tab y flechas siguen funcionando con el barrido activo | — | RF-BAR-31, RF-NAV-02 |

- **Esc con un diálogo abierto cierra primero el diálogo** (comportamiento estándar); con ningún diálogo abierto, apaga el barrido (DP-09). Así RF-BAR-06 no choca con RF-NAV-02.
- Dentro de un diálogo modal el elemento «Salir» queda fuera de alcance (el resto de la página es inerte). La salida es «Cancelar o Cerrar» (RF-BAR-27) y después «Salir»: 2 activaciones. Se acepta porque el diálogo siempre ofrece cerrar.
- «Salir» va **al final** del nivel 1: llegar a él por accidente exige esperar casi un ciclo completo. Al salir: se quita el resaltado, el foco va al h1 y la región de estado anuncia «Barrido desactivado. Pulsa Espacio 3 veces para volver a activarlo.» Ese anuncio es el aviso de método que pide 2.1.2 cuando la salida no es estándar **[NV: texto de 2.1.2 por conocimiento general; el responsable de verificación lo confirma]**.

---
## 3. Modelo de agrupación

### 3.1 Jerarquía (R1: exactamente dos niveles)
```
Vista (o diálogo modal abierto = raíz)
└── Nivel 1: grupos [G1 … Gg]  (g ≤ 7, incluye «Salir del modo barrido»)
    └── Nivel 2: elementos [E1 … Em, «Volver»]  (m + 1 ≤ 8)
```
- **Colapso de grupos unitarios:** un grupo con un solo elemento se presenta en el nivel 1 como ese elemento (1 activación en lugar de 2, sin «Volver»). Regla determinista; cumple RF-BAR-12 porque el elemento sigue perteneciendo a un grupo.
- **Diálogos:** si el diálogo tiene ≤ 8 elementos, se barre **plano** (un solo nivel, sin «Volver»: su salida es «Cancelar o Cerrar», RF-BAR-27). Si tiene más, aplica la jerarquía normal.
- **Sin tercer nivel en R1 (DP-04).** Un `data-scan-group` dentro de otro se trata como contenedor normal. Las tarjetas de curso no son subgrupos: la acción frecuente («Agregar») se agrupa aparte con `data-scan-in` (§3.4). Así se respeta RF-BAR-11 tal cual y el motor es más simple.

### 3.2 Construcción determinista desde el DOM
Entrada: la raíz activa (el `dialog` modal superior abierto, si lo hay; si no, `document.body`). Salida: árbol ordenado. Misma entrada, mismo árbol.

```text
construir_arbol(raiz):
  candidatos = elementos interactivos dentro de raiz en orden de documento, que cumplan:
      es button | a[href] | input:not([type=hidden]) | textarea | summary | [role=switch]
      | [data-scan-item]
      y no disabled, no aria-disabled="true", no [inert] ni dentro de inert,
      y visible (sin display:none ni visibility:hidden, sin aria-hidden="true" en ancestros),
      y sin [data-scan-skip] en él o en sus ancestros
  para cada candidato c:
      grupo(c) = si c tiene data-scan-in → ese id
                 si no → id del ancestro data-scan-group MÁS EXTERNO dentro de raiz
                 si no → grupo de respaldo por landmark más cercano (header, nav, main, aside, footer, form con nombre)
                          y registrar ADVERTENCIA de auditoría
  grupos = agrupar candidatos por grupo(c), conservando orden de documento dentro de cada grupo
  ordenar grupos por (prioridad asc, posición en documento del primer elemento asc)
      prioridad = data-scan-priority si existe; si no, por landmark: main 10, aside 20, header/nav 30, footer 40
  añadir al final el grupo del sistema «Salir del modo barrido» (prioridad 90), salvo si raiz es un diálogo
  colapsar grupos unitarios; añadir «Volver» al final de cada grupo no colapsado
  auditar: g ≤ 7, m + 1 ≤ 8, 0 candidatos sin grupo, 0 en dos grupos  // RF-BAR-12, RNF-INT-24
```
- **Por qué el contenido principal va primero (DP-05):** el cursor arranca en el primer grupo (RF-BAR-25) y la tarea está en `main`. Poner el encabezado primero cuesta (k_encabezado)·T en cada pantalla, para nada. El orden de barrido difiere del orden de Tab, pero es **constante en todas las pantallas** (contenido → navegación → salir), que es lo que exige la previsibilidad. El orden de Tab no se toca (RF-NAV-05).
- **Nombre del grupo:** `aria-labelledby` hacia un encabezado visible del grupo, o `data-scan-label`. Lo muestra la etiqueta del resaltado (RF-BAR-18).
- **Reconstrucción:** con `MutationObserver` sobre la raíz (subárbol, atributos `disabled hidden inert aria-hidden aria-disabled open class style`), agrupado en 50 ms (SUPUESTO; debe ser ≪ T mínimo de 500 ms). Reglas de conservación del cursor en §8 (E-10, E-11).

### 3.3 Recorrido, descenso y retroceso
| Situación | Posición inicial del cursor (tras reposo D) |
|---|---|
| Vista nueva | Primer grupo del nivel 1 (RF-BAR-25) |
| Al entrar a un grupo | Primer elemento (RF-BAR-13) |
| Tras activar un elemento sin cambio de vista | **Siguiente elemento del mismo grupo** (DP-03). Excepción: elementos con `data-scan-repeat` (p. ej. «Más lento» y «Más rápido») mantienen el cursor en el mismo elemento |
| Tras «Volver» | Grupo siguiente al que se salió en el nivel 1 |
| Tras pasar el último elemento | Vuelve al primero (RF-BAR-07); cuenta un ciclo |
| Al abrir un diálogo | Primer elemento del diálogo; el contexto anterior se apila |
| Al cerrar un diálogo | Contexto apilado restaurado si el elemento sigue existiendo; si no, primer grupo (DP-08) |

**Por qué «siguiente» y no «mismo» tras activar (DP-03):** «Agregar» se convierte en «Quitar» al activarse. Si el cursor se queda en el mismo sitio, una segunda pulsación por temblor deshace la acción. Además, en una lista de cursos lo siguiente que se quiere suele ser el curso siguiente.

### 3.4 Mapa de grupos propuesto para el R1 (insumo para el user flow)
Posiciones usadas en el cálculo de §3.5. **El hilo de user flow manda sobre las pantallas;** si cambian, se recalcula con las mismas fórmulas.

| Vista | Nivel 1 en orden (posición: grupo [elementos]) |
|---|---|
| Diálogo «¿Activar modo barrido?» | plano: 1 «Sí, activar», 2 «No» |
| Ingreso | 1 «Usar cuenta de demostración» (unitario) · 2 Formulario [Código, Contraseña, Ingresar, Volver] · 3 «Ajustes» (unitario) · 4 Salir |
| Panel | 1 Matrícula [Sugeridos para mi ciclo, Todos los cursos, Mi plan, Volver] · 2 Menú [Inicio, Mi plan, Ajustes, Cerrar sesión, Volver] · 3 Salir |
| Sugeridos (6 por página) | 1 Agregar cursos [Agregar ×6, Volver] · 2 «Ir a Mi plan» (unitario) · 3 Ver detalle [×6, Volver] · 4 Páginas [Anterior, Siguiente, Volver] · 5 Menú · 6 Salir |
| Aviso de reserva (diálogo) | plano: 1 «Mantener mi reserva», 2 «Quitar el curso», 3 «Cerrar» |
| Mi plan | 1 «Revisar matrícula» (unitario) · 2 Cursos en mi plan [Quitar ×n, Volver] · 3 Menú · 4 Salir |
| Revisión | 1 Decisión [Volver a editar, **Confirmar matrícula**, Volver] · 2 Menú · 3 Salir |
| Comprobante | 1 «Ir al inicio» (unitario) · 2 Menú · 3 Salir |

- «Confirmar matrícula» **nunca** está en la posición 1 de un nivel: tras el cambio de vista el cursor cae en el grupo 1 y luego en «Volver a editar». Con el reposo, una pulsación residual no puede confirmar. Junto con entrar al grupo, son 2 activaciones distintas más la navegación previa a la revisión (RNF-INT-31, RF-CNF-02).
- El botón «Agregar» tiene nombre accesible «Agregar *Nombre del curso*» (contiene el texto visible, RNF-INT-11) y `data-scan-in="agregar"` para quedar en el grupo de acción aunque viva dentro de la tarjeta.
- El enlace «Saltar al contenido» (RF-NAV-06) lleva `data-scan-skip`: en el barrido no aporta nada, porque `main` ya es el primer grupo.

### 3.5 Costo en activaciones y tiempo
**Variables.** T intervalo; D reposo; n número de posiciones del nivel; k posición objetivo; s posición donde el cursor aparece tras el reposo. Se ignora el tiempo de reacción (r < T por SB-02) y el de render.

**Fórmulas.**
- Tiempo hasta poder seleccionar k: **t(k) = D + ((k − s) mod n)·T**. Vista o grupo nuevos: s = 1. Tras activar en j: s = j + 1.
- Activaciones por objetivo: **1** si está en un grupo unitario o en un diálogo plano; **2** si está en un grupo.
- Tiempo medio con objetivo uniforme entre las q posiciones útiles del nivel (sin «Volver»), s = 1: **D + (q − 1)/2·T**.
- Barrido lineal de N elementos: **D + (N − 1)/2·T**. Dos niveles (g grupos de q): **2D + (g − 1)/2·T + (q − 1)/2·T**.
- Costo de una selección perdida (pulsar tarde o no pulsar): **+ n·T** (un ciclo). Costo de una selección errónea (pulsar en k + 1): depende de la acción; por eso las irreversibles tienen doble paso.

**RF-BAR-11 (24 elementos, T = 2, D = 1).** Lineal: 1 + 11,5·2 = **24 s**. Dos niveles, 4 grupos de 6: 2 + 1,5·2 + 2,5·2 = **10 s (−58%)**, cumple el ≥ 40%. Nota: el doc. 05 obtuvo 25 s y 13 s con (n + 1)/2·T sin reposo; aquí se cuenta el reposo y que el cursor ya está en la posición 1 al terminar. Ambos modelos coinciden en que la reducción supera el 40%.

**Guion R1 (cursos sugeridos en posiciones 1, 2, 3 y el del cruce en 4).**

| Paso | Ruta | Act. | Tiempo (fórmula) | T=2, D=1 | T=6, D=1 |
|---|---|---|---|---|---|
| A Activar | 3 pulsaciones (~1,5 s) + «Sí, activar» (pos. 1) | 4 | 1,5 + D | 2,5 | 2,5 |
| B Ingresar | «Usar cuenta de demostración» (pos. 1) | 1 | D | 1 | 1 |
| C Ir a sugeridos | Matrícula (1) → Sugeridos (1) | 2 | 2D | 2 | 2 |
| D Agregar 3 | Agregar cursos (1) → 1, 2, 3 consecutivos | 4 | 4D | 4 | 4 |
| E Cruce | Agregar 4 (mensaje en región de estado, sin diálogo) | 1 | D | 1 | 1 |
| F Reserva | Diálogo: «Mantener» (pos. 1) | 1 | D | 1 | 1 |
| G Salir del grupo | desde 5 hasta «Volver» (7) → «Ir a Mi plan» (2) | 2 | 2D + 2T | 6 | 14 |
| H Revisar | «Revisar matrícula» (1) | 1 | D | 1 | 1 |
| I Confirmar | Decisión (1) → «Confirmar» (2) | 2 | 2D + T | 4 | 8 |
| J Cerrar sesión | Menú (2) → «Cerrar sesión» (4) | 2 | 2D + 4T | 10 | 26 |
| **Total** | | **20** | **1,5 + 17D + 7T** | **32,5 s** | **60,5 s** |

Lectura: con un mapa de grupos bien ordenado, el guion cuesta **20 activaciones** y entre medio minuto y un minuto de barrido puro, sin errores. **Esto es un cálculo, no una medición [USR]:** no incluye leer la pantalla, decidir ni equivocarse. Lo que más pesa es T multiplicado por posiciones mal ubicadas: «Cerrar sesión» en la posición 4 del menú cuesta más que toda la matrícula. Moverla no se recomienda (cerrar sesión por accidente es peor); se documenta como costo aceptado.

---
## 4. Máquina de estados

### 4.1 Diagrama
```mermaid
stateDiagram-v2
    [*] --> Apagado
    state Apagado {
        [*] --> Esperando
        Esperando --> Contando: PULSA_LIBRE [foco no interactivo] / n = 1
        Contando --> Contando: PULSA_LIBRE [n < 2 y dt <= 3 s] / n = n + 1
        Contando --> Esperando: OTRA_TECLA o dt > 3 s o foco en control / n = 0
    }
    Apagado --> Reposo: PULSA_LIBRE [n = 2 y dt <= 3 s] / abrir dialogo de activacion, raiz = dialogo
    Apagado --> Reposo: TOGGLE_ON / construir arbol, cursor = G1
    state Activo {
        Reposo --> Barriendo: FIN_REPOSO(D) / resaltar posicion inicial, programar TICK(T)
        Barriendo --> Barriendo: TICK [ciclos < Nmax o raiz urgente] / avanzar, si vuelve a 1 entonces ciclos++
        Barriendo --> Pausado: TICK [ciclos = Nmax y raiz no urgente] / indicador en pausa
        Barriendo --> Reposo: PULSA [grupo] / entrar, ciclos = 0
        Barriendo --> Reposo: PULSA [elemento] / activar, cursor = siguiente, ciclos = 0
        Barriendo --> Reposo: PULSA [Volver] / subir, cursor = grupo siguiente, ciclos = 0
        Pausado --> Reposo: PULSA / reanudar sin activar, ciclos = 0
        Barriendo --> Manual: TECLA_NAV / detener TICK
        Pausado --> Manual: TECLA_NAV
        Reposo --> Manual: TECLA_NAV
        Manual --> Reposo: PULSA_MANUAL / accion nativa, cursor = posicion de activeElement
        Reposo --> Suspendido: OCULTO
        Barriendo --> Suspendido: OCULTO
        Pausado --> Suspendido: OCULTO
        Suspendido --> Reposo: VISIBLE / reconstruir arbol
    }
    Activo --> Reposo: CAMBIO_VISTA / reconstruir, cursor = G1
    Activo --> Reposo: DIALOGO_ABIERTO / apilar contexto, raiz = dialogo
    Activo --> Reposo: DIALOGO_CERRADO / desapilar, restaurar o G1
    Activo --> Reposo: FOCO_APP(el) / cursor = grupo o elemento de el
    Activo --> Apagado: SALIR o TOGGLE_OFF o ESC [sin dialogo] / quitar resaltado, foco = h1, anunciar
```
`Reposo`, `Barriendo`, `Pausado`, `Manual` y `Suspendido` son subestados de `Activo`. Las transiciones que salen de `Activo` aplican desde cualquiera de ellos. `ESC [con diálogo]` no aparece porque la maneja el diálogo (se cierra y llega `DIALOGO_CERRADO`).

### 4.2 Eventos
| Evento | Origen |
|---|---|
| PULSA_LIBRE, PULSA, PULSA_MANUAL, TECLA_NAV, ESC, OTRA_TECLA | Filtro de §2.3 |
| TICK, FIN_REPOSO | Temporizadores (§4.3) |
| TOGGLE_ON, TOGGLE_OFF | Interruptor del panel de ajustes; también «Sí, activar» y «No» del diálogo |
| SALIR | Elemento «Salir del modo barrido» |
| CAMBIO_VISTA | Evento `scan:view` que emite el enrutador tras poner el foco en el h1 (RF-NAV-10) |
| DIALOGO_ABIERTO, DIALOGO_CERRADO | Eventos `scan:dialog-open` y `scan:dialog-close` que emite el componente diálogo |
| FOCO_APP | Evento `scan:focus` que emite la app cuando mueve el foco por su cuenta (error, aviso; RF-ERR-04) |
| OCULTO, VISIBLE | `visibilitychange` del documento |

### 4.3 Temporizadores
| Temporizador | Valor R1 | Regla |
|---|---|---|
| TICK | T (2,0 s; 0,5–6,0) | **Plazos absolutos:** el k-ésimo avance se programa en t0 + k·T con `performance.now()` y no encadenando `setTimeout(T)`, para no acumular deriva (RNF-EFI-04, ±10%). Si T cambia (RF-AJU-06), rige desde el siguiente avance |
| FIN_REPOSO | D (1,0 s) | Tras entrar, activar, cambiar de vista, abrir o cerrar diálogo y reanudar (RF-BAR-24) |
| Antirrebote | 300 ms, fijo en R1 | RF-BAR-26 |
| Ventana del gesto triple | 3 s, fija | RF-BAR-03 |
| Inhibición tras rechazo | 3 s | §2.4 |
| Aviso de atascamiento | 5 s, SUPUESTO | §2.3 |
| Agrupación de mutaciones | 50 ms, SUPUESTO | §3.2 |
| Nmax (ciclos hasta pausa) | 3, fijo en R1 | RF-BAR-22 |

`Suspendido` existe porque Chrome **frena los temporizadores en pestañas ocultas** **[NV]**: un barrido que siguiera «corriendo» saltaría posiciones al volver. Al volver a la pestaña, el cursor reinicia en la posición en que estaba, tras el reposo.

### 4.4 Reserva de cupo con cuenta regresiva (RF-MAT-08…10, RF-DEM-06)
- El aviso es un diálogo modal con `data-scan-urgent`. Lo abre la app (no el motor) a 60 s del vencimiento, con el foco en él: llega `DIALOGO_ABIERTO`.
- **Prioridad:** se abre aunque el barrido esté en `Pausado` o el cursor esté dentro de un grupo. El contexto previo se apila.
- **Guarda «urgente»:** **no hay pausa automática** dentro de un diálogo urgente (DP-07). Motivo: con T = 6 s y 3 opciones, la pausa llegaría a D + 3·3·6 = 55 s y dejaría 5 s para reanudar y seleccionar.
- **Garantía de alcance:** oportunidades de seleccionar «Mantener» (posición 1) antes del vencimiento = ⌊(60 − D)/(n·T)⌋ + 1. Con n = 3: T = 2 → 10; **T = 6 → 4**. Peor caso para la primera oportunidad perdida: D + n·T = 19 s, por debajo de los 20 s de WCAG 2.2.1 **[L, doc. 05]**. Cumple RF-MAT-10 (10 de 10).
- **Cualquier pulsación aceptada es actividad del estudiante** para RF-MAT-08 («desde la última acción»), incluida la que reanuda una pausa. El motor emite `scan:activity`; la app reinicia la reserva. Con esto, P1 activo no ve nunca el aviso; P1 fatigado y en pausa sí.
- **Vencimiento con el diálogo abierto:** la app sustituye el diálogo por otro, también modal, «Tu reserva venció» con [«Volver a agregar», «Cerrar»]. El motor solo ve un `DIALOGO_CERRADO` seguido de un `DIALOGO_ABIERTO`.
- Al pulsar «Mantener» (RF-MAT-09) el diálogo se cierra y se restaura el contexto apilado (DP-08).
- RNF-INT-26: el único temporizador del R1 que afecta a una acción obligatoria es la reserva, y es extensible. **El temporizador del barrido no cuenta:** no hace que se pierda nada, la pausa lo detiene y se puede apagar.

---
## 5. Contrato con el resto de la interfaz

### 5.1 Lo que debe aportar el HTML
| Atributo o regla | Obligatorio | Para qué |
|---|---|---|
| Elementos nativos (`button`, `a[href]`, `input`, `textarea`, `summary`) para todo lo que se activa | Sí | Rol, nombre y teclado sin código; el motor solo sabe activar esto (RNF-INT-17) |
| `data-scan-group="id"` en el contenedor de cada grupo + `aria-labelledby` a su encabezado visible o `data-scan-label` | Sí | Grupos deterministas y su etiqueta (RF-BAR-12, RF-BAR-18) |
| `data-scan-in="id"` | Opcional | Pertenencia explícita cuando el DOM no coincide con el grupo deseado (§3.4) |
| `data-scan-priority="n"` | Opcional | Altera el orden del nivel 1 |
| `data-scan-skip` | Opcional | Excluir del barrido (enlace de salto) |
| `data-scan-repeat` | Opcional | El cursor no avanza tras activar (botones de paso) |
| `data-scan-urgent` en el diálogo | Sí, en avisos con cuenta regresiva | Desactiva la pausa automática (§4.4) |
| Diálogos con `<dialog>` y `showModal()` | Sí | El resto queda inerte **[NV]** y el motor toma el diálogo como raíz (RF-BAR-27) |
| Orden de documento = orden visual dentro de cada grupo | Sí | RF-NAV-05; el motor no reordena elementos |
| Ningún contenedor con `overflow: hidden` recorta el contorno del cursor | Sí | Si no, el resaltado se corta. Usar `outline-offset` hacia fuera y dejar margen (≥ 8 px) |
| `scroll-padding-top` y `scroll-padding-bottom` = alto del encabezado fijo y de la barra del barrido | Sí | El cursor no queda tapado (RF-BAR-21, RF-NAV-04) |
| Eventos `scan:view`, `scan:dialog-open`, `scan:dialog-close`, `scan:focus` | Sí | La app avisa; el motor no conoce pantallas (RNF-MAN-04) |
| No usar `select` ni `input type=date` | Sí | Ya lo exige RNF-INT-27; el motor no los sabría operar con un pulsador |
| Ningún `tabindex` positivo | Sí | Rompería la coherencia entre barrido y Tab |

### 5.2 Foco del navegador (RF-BAR-30, decisión S-09 del doc. 05)
**DP-02: foco real sincronizado.** En cada avance el motor llama a `el.focus({ preventScroll: true })` y desplaza con su propia regla (`scrollIntoView({ block: "nearest" })`, instantáneo, sin animación). Los contenedores de grupo llevan `tabindex="-1"` y `role="group"` con nombre, para poder recibir el foco en el nivel 1.

| | Foco real (recomendado) | Cursor virtual (solo resaltado) |
|---|---|---|
| Lector de pantalla y lupa siguen al cursor | Sí | No |
| Al salir del barrido, Tab continúa desde donde estaba el cursor | Sí | No |
| Riesgo | Eventos de foco cada T; anuncios cortados con T bajo; `:focus-visible` duplicado | Dos «focos» en pantalla; confunde |

Mitigaciones: (1) el estilo del barrido reemplaza al anillo de foco mientras está activo (no se dibujan los dos); (2) ningún componente puede hacer algo al recibir el foco (RF-NAV-11 ya lo exige); (3) el motor distingue su propio foco con una marca interna para no confundirlo con `FOCO_APP`.

### 5.3 Teclado físico (RF-BAR-31)
- Tab, Mayús+Tab y flechas **no se consumen**: llevan a `Manual` y el avance se detiene.
- En `Manual` **Espacio no se consume**: hace su acción nativa sobre el elemento enfocado (lo que espera una persona que acaba de tabular) y el barrido se reanuda desde la posición de ese elemento. Así se cumple el criterio («el avance se detiene hasta la siguiente pulsación de la tecla de selección») sin doble acción.
- **Limitación:** con el barrido activo y fuera de `Manual`, Espacio no escribe un espacio en un campo de texto. Se declara; en R1 ningún paso obligatorio exige escribir (el ingreso usa la cuenta demo).

### 5.4 Activación y prevención de la doble acción
Riesgo: con el foco real en un botón, Espacio activa el botón **de forma nativa** y el motor también: doble activación. En Chrome, el botón se activa con Espacio **al soltar la tecla** **[NV]**, así que impedir solo el keydown no basta.

Regla: en `Barriendo`, `Pausado` y `Reposo`, el motor hace `preventDefault()` y `stopPropagation()` sobre **keydown y keyup** de Espacio en captura, y ejecuta él mismo la acción:

| Tipo | Acción del motor |
|---|---|
| `button`, `a[href]`, `summary`, `[role=switch]` | `el.click()` (el clic sintético de teclado: `detail = 0`) |
| `input` de casilla o radio | `el.click()` |
| `input` de texto, `textarea` | Foco + mensaje «Para escribir usa el teclado; el teclado en pantalla llega en la versión 2» (R1) |
| Grupo | Entrar |

Prueba obligatoria (CP-08): un contador de eventos `click` por activación debe dar exactamente 1, con el botón enfocado y Espacio pulsado.

### 5.5 Contenido dinámico, errores y mensajes
- Mensajes de estado (curso agregado, cruce): región `aria-live` sin mover el foco (RNF-INT-18). **El barrido no se altera.** El mensaje de cruce debe quedar visible junto al curso (RF-VAL-02) y no desaparecer solo.
- Errores que mueven el foco (RF-ERR-04): la app mueve el foco y emite `scan:focus`. El motor pone el cursor en el grupo que contiene el elemento (o en el elemento si es interactivo) tras el reposo.
- Resumen de errores no interactivo: el cursor va al primer grupo que contenga un enlace del resumen o, si no hay, al grupo del primer campo con error.

### 5.6 Convivencia con otras tecnologías de apoyo
| Tecnología | Comportamiento | Estado |
|---|---|---|
| Windows Voice Access (RNF-COM-02) | No depende del barrido: activa por nombre visible. Con el barrido activo, un clic de voz es un clic externo; si cambia la vista llega `CAMBIO_VISTA`. **Recomendación: no combinarlos** (C-03 del doc. 05) | Combinación no probada; RNF-COM-05 en R2 |
| NVDA | Con foco real, NVDA lee cada elemento. En modo exploración NVDA intercepta teclas y **Espacio podría no llegar a la página** **[NV]** | RNF-COM-03 en R2; probar en el spike (§10.1) |
| Barridos del sistema (Switch Access de Android, Switch Control de iOS) | Dos barridos a la vez no tienen sentido: el propio está apagado por defecto (C-01) | Fuera de la demo |
| Mouse o puntero de cabeza | Los clics funcionan siempre. En R1 el barrido no se pausa con el puntero (RF-BAR-32 en R2) | Limitación declarada |

---
## 6. Requisitos visuales del resaltado (para los tokens)
Alineado con los tokens provisionales del hilo de diseño (`scan-item`, `scan-group`, `scan-label-*` en `03-contraste.md`). Ese análisis ya detecta que `scan-item` sobre `primary` da 1,07:1 y sobre `focus-outer` 2,96:1. La regla V-02 elimina esos pares de raíz.

| ID | Regla | Valor propuesto | Justificación |
|---|---|---|---|
| V-01 | Contorno del elemento: `outline` sólido | 4 px (SUPUESTO, RF-BAR-17) | Distinto del foco estándar de 3 px (RF-NAV-03): se distingue por grosor y no solo por color |
| V-02 | `outline-offset` hacia fuera | 3 px | Así el contorno solo toca el fondo de la superficie y **nunca el relleno del botón**: el contraste se mide contra `bg`, `surface` y `surface-alt`, no contra `primary` [I] |
| V-03 | Halo interior de contraste opuesto entre el control y el contorno | 2 px (`scan-item-halo`: blanco en claro, negro en oscuro y alto contraste) | Técnica de indicador bicolor: garantiza 3:1 sobre cualquier fondo **[NV: técnica C40 de WCAG]** |
| V-04 | Grupo: borde **discontinuo** | 4 px, `scan-group`, desplazado 4 px | Distinto del elemento por forma (RF-BAR-18) y perceptible en escala de grises (RF-BAR-19 sin costo) |
| V-05 | Etiqueta del grupo | Texto ≥ 16 px en negrita, `scan-label-text` sobre `scan-label-bg` (≥ 4,5:1; 7:1 en alto contraste), pegada al borde superior izquierdo del grupo y dentro del área visible | RF-BAR-18; nombre visible del grupo |
| V-06 | En el nivel 2 solo se resalta el elemento; el grupo pasa a un borde punteado de 2 px | — | El usuario sabe en qué grupo está sin competir con el cursor |
| V-07 | Sin transiciones, parpadeos ni animación en el resaltado, **en todos los modos** | 0 ms | C-10 (reducir animaciones), RNF-PRO-01, RNF-INT-21 |
| V-08 | Usar `outline`, no `box-shadow` | — | En colores forzados `box-shadow` se elimina y `outline` se conserva **[NV]**; en `@media (forced-colors: active)` el contorno usa `Highlight` (RF-BAR-20 sin costo) |
| V-09 | Indicador de estado «Barrido activo» o «Barrido en pausa» con ícono distinto y texto | Barra fija abajo, alto ≥ 44 px, contiene «Salir del modo barrido»; texto «Grupo: *nombre* (*pos*/*total*)» | RF-BAR-16; el `body` reserva su alto para no tapar contenido (RF-NAV-04) |
| V-10 | Estado pausa: contorno pasa a discontinuo largo + texto «en pausa» | — | No depender del color (RNF-INT-20) |
| V-11 | Tamaño y zoom | El grosor se expresa en px CSS y escala con el zoom del navegador; no escala con el tamaño de letra de ajustes | Evita contornos de 8 px a 200% que tapen texto [I] |

**Pendiente del responsable de diseño:** confirmar 4 px y los colores; medir V-03 en los 3 temas sobre los 3 fondos; validar que con el contorno + desplazamiento + halo (≈ 9 px por lado) no se solapen controles con separación < 9 px (RNF-INT-03 en R2 pide 8 px: **conflicto menor**, el contorno puede tapar 1 px del vecino; se acepta o se sube la separación a 10 px).

---
## 7. Ajustes del usuario
| Ajuste | R1 | Rango y paso | Defecto | Origen |
|---|---|---|---|---|
| Intervalo T | Sí, «Más lento» y «Más rápido» en ajustes (RF-AJU-06) | 0,5–6,0 s, paso 0,25 | 2,0 s | SUPUESTO de RF-BAR-08 (S-01) |
| Reposo D (incluye el retardo inicial al entrar en un nivel o vista) | Fijo | 0–3 s, paso 0,25 (R2) | 1,0 s | SUPUESTO de RF-BAR-24 |
| Ciclos hasta pausa automática (Nmax, «repeticiones máximas») | Fijo | 1–5 (R2, RF-AJU-17) | 3 | SUPUESTO de RF-BAR-22 |
| Antirrebote | Fijo | 100–1000 ms, paso 50 (R2, RF-AJU-15) | 300 ms | SUPUESTO de RF-BAR-26 |
| Tiempo de aceptación | No | 0–2 s (R2, RF-BAR-29) | 0 | SUPUESTO |
| Retardo del primer elemento (permanencia extra en la posición 1) | No | 0–2·T (R2) | 0 | Común en barridos comerciales **[NV]**; con D ya hay un margen de 1 s |
| Pausa manual | No | — (R2, RF-BAR-23) | — | La pausa automática y Esc cubren R1 |

Reglas: (1) los cambios rigen en ≤ 300 ms, sin perder el plan ni la posición del cursor (RF-AJU-09); (2) se guardan en el dispositivo (RF-AJU-10); (3) «Más lento» y «Más rápido» llevan `data-scan-repeat` para pulsarlos varias veces seguidas; (4) **cambiar T con el barrido activo no reinicia el cursor**; (5) en el extremo del rango el botón no se deshabilita (si se deshabilitara, el árbol cambiaría bajo el cursor): anuncia «Velocidad mínima» o «máxima».

**Coherencia aviso–velocidad:** el aviso de 60 s está calculado para T ≤ 6 s (§4.4). Si en R2 se amplía el rango de T, el aviso debe ser ≥ D + 3·n·T.

---
## 8. Casos límite y modos de falla
| ID | Caso | Mitigación |
|---|---|---|
| E-01 | Temblor: ráfaga de 2–4 pulsaciones en < 300 ms | Antirrebote: 1 activación; reposo D ignora las siguientes durante 1 s |
| E-02 | Pulsación tardía: el cursor ya avanzó y se activa k + 1 | Acciones irreversibles con doble paso y nunca en posición 1; «Agregar» se deshace con «Quitar» (RF-MAT-03 en R2: **sin deshacer en R1**, el costo es volver a agregar). R2: ventana de gracia que atribuya la pulsación al elemento previo si llega < x ms tras el avance **[USR]** |
| E-03 | Persona en pausa por fatiga; la reserva vence | Aviso urgente rompe la pausa (§4.4); cualquier pulsación renueva la reserva |
| E-04 | Gesto triple disparado por una persona de teclado | Solo con foco en no interactivo y sin otras teclas; el diálogo se cancela con «No» o Esc; inhibición de 3 s |
| E-05 | Salida accidental del barrido | «Salir» en la última posición; el gesto triple funciona en todas las vistas (DP-01); anuncio de cómo volver |
| E-06 | Tecla atascada o persona apoyada en el pulsador | Autorrepetición ignorada; aviso a los 5 s (§2.3) |
| E-07 | keyup sin keydown (la tecla que encendió el barrido desde ajustes, o la tercera del gesto) | keyup huérfano: se consume y se ignora (§2.3) |
| E-08 | Pérdida de foco de la ventana con la tecla abajo | `blur` limpia el estado |
| E-09 | Cambio de vista mientras el cursor está en el nivel 2 | `CAMBIO_VISTA` reconstruye y lleva el cursor a G1 tras D (RF-BAR-25) |
| E-10 | El elemento resaltado desaparece o se deshabilita («Agregar» pasa a «Agregado») | Se conserva el índice; el cursor pasa al elemento que ahora ocupe esa posición (o al último); sin reposo nuevo |
| E-11 | El grupo actual queda vacío | Sube al nivel 1, en la posición que tenía el grupo |
| E-12 | Un grupo supera 8 elementos o la vista 7 grupos | La auditoría falla en CI (RNF-INT-24); en ejecución no se trunca nada: se barre igual y se registra advertencia en consola |
| E-13 | Elemento fuera de la vista o bajo encabezado fijo | `scrollIntoView` + `scroll-padding` (RF-BAR-21) |
| E-14 | Pestaña oculta | `Suspendido` (§4.3) |
| E-15 | Recarga de la página con el barrido activo | R1: el barrido vuelve apagado (RF-BAR-04 es R2); el plan se conserva (RNF-FIA-02); P1 lo reactiva con el gesto triple |
| E-16 | Dos diálogos apilados (aviso de reserva sobre ajustes) | Pila de contextos; la raíz es siempre el diálogo superior |
| E-17 | Mensaje de cruce aparece y el usuario no lo ve porque el cursor siguió | El mensaje queda junto al curso y en la región de estado; el cursor no salta (no se roba la atención) |
| E-18 | Ajuste de T a 0,5 s con lector de pantalla | Anuncios cortados; se documenta: con lector, T ≥ 2 s **[I]** |
| E-19 | Zoom 200% o 320 px: el grupo no cabe en pantalla | Se desplaza al **inicio** del grupo; la etiqueta del grupo queda visible; el elemento actual tiene prioridad sobre el grupo en el nivel 2 |
| E-20 | Activar «Confirmar» dos veces (doble pulsación tras el cambio a comprobante) | Reposo D + RF-CNF-10 (una sola matrícula por confirmación); el botón deja de existir en la vista siguiente |
| E-21 | Error de JavaScript dentro del motor | El motor se apaga solo, quita el resaltado y anuncia «El modo barrido se detuvo». La página sigue funcionando con teclado (degradación segura) |

---
## 9. Plan de verificación

### 9.1 Casos de prueba
Automatizados con Playwright y reloj simulado salvo indicación. La API de reloj de Playwright está disponible en versiones recientes **[NV]**.

| ID | Caso | Requisitos | Tipo |
|---|---|---|---|
| CP-01 | Guion completo solo con Espacio, 3 ejecuciones seguidas; contar activaciones (esperado 20 ± 2 con el mapa de §3.4) | RF-BAR-01, RNF-COM-06 | Auto + manual |
| CP-02 | 3 pulsaciones en ≤ 3 s con foco en h1 abren el diálogo; con foco en un botón o con otra tecla en medio, no | RF-BAR-03, DP-01 | Auto |
| CP-03 | Interruptor de ajustes enciende y apaga en ≤ 1 s; keyup huérfano no activa nada | RF-BAR-02, E-07 | Auto |
| CP-04 | En cada vista del inventario existe «Salir» en el nivel 1 y apaga en ≤ 1 s; Esc apaga sin diálogo y cierra el diálogo si hay uno | RF-BAR-05, RF-BAR-06, RF-NAV-02 | Auto |
| CP-05 | 5 elementos, T = 2: 10 ciclos sin saltos; T en 0,5, 2,0 y 6,0: desviación ≤ 10% en 100 avances, **con reloj real** | RF-BAR-07, RF-BAR-08, RNF-EFI-04 | Auto (reloj real) |
| CP-06 | Auditoría del árbol en todas las vistas: 0 elementos sin grupo, 0 en dos grupos, g ≤ 7, m + 1 ≤ 8, «Volver» al final | RF-BAR-12, RF-BAR-14, RNF-INT-24 | Auto (CI) |
| CP-07 | Entrar a grupo, activar, «Volver», reinicio tras cambio de vista, reposo ≥ 1 s medido en 10 activaciones | RF-BAR-13, RF-BAR-24, RF-BAR-25 | Auto |
| CP-08 | **Doble acción:** 1 evento `click` por activación en botón, enlace, casilla y radio enfocados | RF-BAR-09, §5.4 | Auto |
| CP-09 | Antirrebote: 150 ms → 1 activación; 400 ms → 2 (fuera del reposo) | RF-BAR-26 | Auto |
| CP-10 | 3 ciclos sin pulsar (y al menos 8 pasos) → «en pausa»; la pulsación siguiente reanuda sin activar | RF-BAR-22, RF-BAR-16 | Auto |
| CP-11 | Diálogo abierto: el cursor solo recorre su contenido y existe «Cancelar» o «Cerrar» | RF-BAR-27 | Auto |
| CP-12 | Aviso de reserva con T = 6 s: aparece, rompe la pausa, sin pausa automática dentro; «Mantener» alcanzado en 10 de 10; 10 extensiones seguidas | RF-MAT-09, RF-MAT-10, RF-DEM-06, DP-07 | Auto |
| CP-13 | Cursor visible completo en 1366×768 y a 320 px en todas las posiciones | RF-BAR-21, RF-NAV-04 | Auto (geometría) |
| CP-14 | `document.activeElement` = elemento resaltado en todas las posiciones | RF-BAR-30 | Auto |
| CP-15 | Tab detiene el avance; Espacio en `Manual` activa de forma nativa una sola vez y reanuda desde ese elemento | RF-BAR-31 | Auto |
| CP-16 | Contorno ≥ 4 px, contraste ≥ 3:1 en 10 combinaciones y 3 temas; grupo y elemento distinguibles en escala de grises | RF-BAR-17, RF-BAR-18 | Auto (estilos) + inspección |
| CP-17 | Cambiar T con el barrido activo: rige en el siguiente avance, cursor y plan intactos, ≤ 300 ms | RF-AJU-06, RF-AJU-09, RF-AJU-12 | Auto |
| CP-18 | Elemento resaltado que desaparece o se deshabilita; grupo vacío | E-10, E-11 | Auto |
| CP-19 | Revisión: el cursor nunca empieza en «Confirmar»; Enter en otro control, tiempo o navegación no confirman | RF-CNF-02, RF-CNF-03, RNF-INT-31 | Auto |
| CP-20 | Inspección del módulo: 0 referencias a pantallas concretas | RNF-MAN-04 | Inspección |

### 9.2 Prueba manual con la tecla Espacio
Dos integrantes, cada uno ejecuta CP-01 con T = 2 s y T = 4 s, **con las manos fuera del teclado salvo un dedo en Espacio** y sin mouse. Se registra: activaciones, errores (pulsación tardía, salida accidental), tiempo total y comentarios. Los resultados se reportan como «prueba con usuarios sin discapacidad», nunca como validación con el público objetivo.

### 9.3 Lo que no se puede probar sin pulsador físico ni personas usuarias
- Qué tecla o evento envía realmente una interfaz de pulsador comercial (SB-01, RNF-COM-06).
- Rebote mecánico real, latencia de la interfaz USB o Bluetooth y modos de enganche (latch) del pulsador.
- Velocidad cómoda, fatiga, frecuencia real de pulsaciones tardías y de temblor; valores de T, D, Nmax y antirrebote **[USR]**.
- Si el gesto triple es ejecutable por P1 en 3 s **[USR]**.
- Ergonomía y colocación del pulsador.
Todo esto se declara como limitación en el informe, la ficha técnica y las diapositivas (decisión ya tomada por alex).

---
## 10. Riesgos, decisiones y preguntas

### 10.1 Riesgos técnicos
| ID | Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|---|
| RB-01 | La prevención de la doble acción no funciona en algún tipo de control (Espacio activa al soltar) | Media | Alto: la demo hace cosas dos veces | **Spike técnico de 1 día antes de la etapa 3**, con CP-08 como prueba de salida |
| RB-02 | NVDA en modo exploración se queda con Espacio | Media | Medio (NVDA es R2) | Probar en el spike; si se confirma, documentar «con NVDA, usar modo foco» |
| RB-03 | Deriva del temporizador con la pestaña en segundo plano o la CPU cargada | Baja | Medio | Plazos absolutos + `Suspendido`; CP-05 con reloj real |
| RB-04 | Reconstrucciones del árbol en cada mutación vuelven lenta la interfaz | Baja | Medio | Agrupación de 50 ms; árbol solo de la raíz activa (≤ 56 nodos) |
| RB-05 | Contorno recortado por `overflow` o tapado por elementos fijos | Media | Medio | Contrato §5.1 + CP-13 |
| RB-06 | El user flow genera vistas que no caben en 7×8 | Media | Medio | CP-06 en CI desde el primer prototipo |
| RB-07 | Presentar como «validado» algo solo calculado | Alta si no se cuida | Alto (credibilidad ante el docente) | Este documento separa cálculo, prueba y [USR] |

**Spike (recomendado, 1 día, antes de decidir el stack):** una página HTML con 4 grupos y un diálogo para comprobar 5 hipótesis [NV]: activación de Espacio al soltar y su prevención (RB-01), `showModal` vuelve inerte el resto, `outline` sobrevive en colores forzados, frenado de temporizadores en pestaña oculta y NVDA en modo exploración. Sin código de aplicación, desechable.

### 10.2 Decisiones que alex debe revisar
| ID | Decisión propuesta | Alternativa | Por qué la propuesta |
|---|---|---|---|
| **DP-01** | Gesto triple en **todas** las vistas | Solo en el ingreso (texto actual de RF-BAR-03) | Sin esto, una salida accidental deja a P1 dependiendo de otra persona. **Cambia el texto de RF-BAR-03** |
| **DP-02** | Foco real sincronizado | Cursor virtual | Lectores, lupa y continuidad con Tab |
| DP-03 | Tras activar, el cursor sigue en el **siguiente** elemento | Mismo elemento o volver al nivel 1 | Evita deshacer por temblor; agregar cursos seguidos cuesta D por curso |
| DP-04 | Solo 2 niveles en R1; `data-scan-in` para agrupar acciones | Tercer nivel (tarjeta como subgrupo) | 1 activación menos por curso y motor más simple |
| DP-05 | Nivel 1: contenido → navegación → salir | Orden visual (encabezado primero) | Ahorra (posiciones del encabezado)·T en cada vista |
| DP-06 | Pulsaciones durante el reposo D se ignoran | Aceptarlas | Filtro de temblor y de doble confirmación |
| DP-07 | Sin pausa automática en diálogos urgentes; el aviso rompe la pausa | Pausa normal | Garantiza alcanzar «Mantener» con T = 6 s |
| DP-08 | Restaurar la posición tras cerrar un diálogo (adelanta RF-BAR-28 a R1) | Reiniciar en G1 | Tras «Mantener mi reserva» el usuario no pierde dónde estaba; el costo es una pila |
| DP-09 | Esc cierra primero el diálogo y luego apaga el barrido | Esc siempre apaga | Coherente con RF-NAV-02 |
| DP-10 | Pulsación larga sin función en R1 | Asignar pausa o salir a la pulsación larga | Exige control temporal que P1 puede no tener; riesgo de acción involuntaria |

### 10.3 Preguntas abiertas
1. **alex:** ¿apruebas DP-01? Implica editar RF-BAR-03 en el catálogo (el hilo de requisitos puede hacerlo).
2. **alex:** ¿haces el spike de §10.1 antes de la etapa 3? Es el mayor riesgo técnico de la demo y cuesta un día.
3. **Hilo de user flow:** ¿adopta el mapa de §3.4 (en especial «Agregar» separado de «Ver detalle» y «Confirmar» en la posición 2)? Si no, se recalcula §3.5.
4. **Responsable de diseño:** confirmar V-01 a V-05 y la separación entre controles (conflicto con 8 px de RNF-INT-03).
5. **Responsable de verificación:** confirmar el texto de WCAG 2.1.2 sobre avisar del método de salida no estándar y la técnica C40.
6. **Grupo:** ¿alguien puede conseguir una interfaz de pulsador o un pulsador USB prestado (pregunta 5 del doc. 05)? Cambiaría §9.3.
