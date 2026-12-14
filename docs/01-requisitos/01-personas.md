---
name: Personas y recorridos de matrícula
description: Dos personas ficticias basadas en la investigación, con herramienta de apoyo, recorrido y puntos de dolor.
version: 0.1
estado: Propuesto
fecha: 2026-12-14
---
# 01 · Personas

**Advertencia de método (SWEBOK V4.0 cap. 1 §2, elicitación):** no se entrevistó a ninguna persona con cuadriplejia. Estas personas son **construcciones** a partir de la investigación (`/investigacion/estado_del_arte_web_accesible_motora.md`). Cada afirmación lleva marca: **[L]** respaldada por una fuente leída, **[I]** inferencia, **[NV]** no verificada. Los nombres y datos personales son inventados. Hasta validar con usuarios reales, son hipótesis.

## Resumen
| | P1 · Mateo | P2 · Camila |
|---|---|---|
| Perfil de uso (visión) | Un pulsador con barrido | Voz o cabeza del sistema operativo |
| Entrada principal | Una tecla (Espacio) desde un pulsador | Voz (Windows Voice Access) y, de apoyo, puntero de cabeza |
| Rol en los requisitos | Define el modo de barrido propio (BAR, TEC) | Define compatibilidad y nombres accesibles (COM-02, INT-11) |
| Alcance de la web | La web debe funcionar **sin otro software** | La web no implementa voz; debe ser **compatible** |

---
## P1 · Mateo (ficticio), 22 años, ciclo V de Ingeniería de Sistemas
**Condición [I]:** lesión medular cervical alta con movilidad muy limitada de brazos y manos; controla la cabeza y el cuello de forma parcial.

**Equipo [I]:** laptop con Windows 11 y Chrome, que le acomodan sobre una mesa. Un pulsador (de cabeza o de mentón) conectado por una interfaz USB que emula una tecla, supuestamente Espacio o Enter **[I/NV: la emulación de teclado es habitual en interfaces comerciales, no la verifiqué]**. Windows no trae un equivalente de Switch Access de Android (visión); por eso la web trae su propio barrido.

**Contexto y comportamiento**
- Hoy depende de un familiar o cuidador que teclea su código y contraseña para matricularse; teme errores y la falta de privacidad. **[I, apoyado parcialmente en Lewis y Venkatasubramanian 2021 (n=8): personas con deficiencia de miembro superior comparten PIN con cuidadores o desactivan la autenticación] [L]**
- Escribir texto con barrido es lo más costoso. Prefiere opciones visibles a escribir. **[I]**
- Se fatiga; necesita pausar sin perder lo hecho. **[I]**

**Necesidades → requisitos**
| Necesidad | Requisitos |
|---|---|
| Matricularse con una sola tecla | RF-BAR-01, RF-BAR-07, RF-BAR-09, RF-BAR-11 |
| Ingresar código y contraseña sin teclado físico | RF-TEC-01…03, RF-AUT-03, RF-DEM-04 |
| Ajustar el ritmo | RF-BAR-08, RF-BAR-24, RF-BAR-36, RF-AJU-06 |
| No perder cupo ni trabajo | RF-MAT-08…10, RF-BOR-01…06 |
| Evitar activaciones accidentales | RF-BAR-26, RF-BAR-29, RF-CNF-02, RF-CNF-10 |

### Recorrido de matrícula de P1
| # | Paso | Qué hace con la web | Punto de dolor | Requisitos |
|---|---|---|---|---|
| 1 | Activar el barrido | Pulsa 3 veces el pulsador en la pantalla de ingreso | Si no hay forma de activarlo sin ayuda, depende de otra persona | RF-BAR-03 |
| 2 | Practicar | Abre «Probar barrido» y ajusta la velocidad a su ritmo | Velocidad demasiado alta genera errores **[I]** | RF-BAR-33, RF-BAR-08 |
| 3 | Ingresar | Teclea código (8 dígitos) y contraseña en el teclado en pantalla | Cada carácter cuesta 2 activaciones; un error obliga a repetir | RF-TEC-03, RF-AUT-05, RF-AUT-06 |
| 4 | Ir a cursos | Elige «Sugeridos para mi ciclo» | Listas largas vuelven inviable el barrido **[I]** | RF-CAT-11, RF-CAT-03 |
| 5 | Agregar cursos | Selecciona cada curso y «Agregar» | Un cruce de horario se descubre tarde | RF-MAT-01, RF-VAL-01…03 |
| 6 | Pausa por fatiga | Deja de pulsar; el barrido se pausa | Perder el cupo o la sesión | RF-BAR-22, RF-MAT-08…10, RF-BOR-05 |
| 7 | Revisar | Abre la revisión; el foco inicial no está en «Confirmar» | Confirmar por accidente | RF-CNF-01, RF-CNF-03 |
| 8 | Confirmar | Activa «Confirmar matrícula» una vez | Doble pulsación | RF-CNF-02, RF-CNF-10 |
| 9 | Trámite (opcional) | Solicita ajuste razonable eligiendo opciones, sin escribir | El texto libre es costoso | RF-TRA-02, RF-TRA-04 |
| 10 | Cerrar | «Cerrar sesión» | Salir del barrido o quedar atrapado | RF-AUT-08, RF-BAR-05 |

**Estimación de esfuerzo:** ver modelo de costo en [05](05-supuestos-conflictos-preguntas.md): ≈ 62 activaciones y ≈ 7 min de barrido puro con T = 2 s **(cálculo propio, no medición)**.

---
## P2 · Camila (ficticia), 24 años, ciclo VII de Ingeniería de Sistemas
**Condición [I]:** lesión medular cervical con movilidad muy reducida de manos y dedos; conserva la voz y algo de movimiento de cabeza.

**Equipo [I]:** laptop con Windows 11 (22H2 o superior), Chrome, micrófono de diadema y **Windows Voice Access en español**, que funciona sin internet tras descargar el idioma **[L]**. De apoyo, un puntero de cabeza por cámara (por ejemplo Camera Mouse) **[L: estudio de caso n=1; en trabajos previos de sus autores 10 de 15 usuarios lo usaron de forma confiable]**.

**Contexto y comportamiento**
- Habla con claridad en un entorno silencioso; en casa hay ruido y le incomoda dictar en público. **[L: Li et al. 2022, n=12, 6 de 12 mencionan que el ruido afecta a la voz y hablar en público es incómodo]**
- La voz es mala para comandos de varios pasos; prefiere números en pantalla o texto visible. **[L: Li 2022; Voice Access activa por texto visible, números o cuadrícula]**
- Los nombres de botón que no coinciden con el texto visible rompen la voz. **[L: W3C WAI y guía BBC]**

**Necesidades → requisitos**
| Necesidad | Requisitos |
|---|---|
| Decir el texto visible de un control y que funcione | RNF-INT-11, RF-TEC-10, RNF-COM-02 |
| Objetivos grandes por el puntero de cabeza | RNF-INT-02, RF-AJU-07 |
| Sin límites de tiempo | RF-BOR-05…07, RF-MAT-09, RNF-INT-26 |
| Que el barrido no compita con su voz | RF-BAR-32, RNF-COM-05 |
| Texto en lugar de gestos y arrastre | RF-NAV-13, RF-NAV-14, RF-MAT-05 |

### Recorrido de matrícula de P2
| # | Paso | Qué hace con la web | Punto de dolor | Requisitos |
|---|---|---|---|---|
| 1 | Elegir perfil | «Voz o cabeza del sistema» en ajustes | Configurar con voz es largo | RF-AJU-14 |
| 2 | Ingresar | Dice «clic Código de estudiante», dicta el código, autocompleta la contraseña | Dictar un DNI o código se reconoce mal **[I, INV §3]** | RF-AUT-02, RF-AUT-03 |
| 3 | Buscar cursos | «Clic Sugeridos para mi ciclo» | Nombres internos distintos al texto visible | RNF-INT-11 |
| 4 | Agregar | Dice «clic Agregar» o el número del botón | Botones sin número o sin texto | RF-CAT-02, RNF-COM-02 |
| 5 | Cruce de horario | Lee el mensaje; elige otra sección | Mensajes que desaparecen | RF-VAL-02, RF-ERR-07 |
| 6 | Pausa | Se detiene por fatiga vocal **[I]** | Expira la sesión | RF-BOR-05…07 |
| 7 | Confirmar | «Clic Confirmar matrícula» | Reconocimiento erróneo activa otro control | RF-CNF-01…03 |
| 8 | Comprobante | Consulta el comprobante | Contenido solo visual | RF-CNF-06, RF-CNF-07 |

## Lo que no sabemos (límites)
- Qué tecnología usan realmente los estudiantes con cuadriplejia de la UNCP: preguntas (d) 1, 5 y 8 de la investigación siguen abiertas **[NV]**.
- Tiempos tolerables de sesión y velocidad de barrido: sin datos; los valores numéricos son **SUPUESTO** (doc. 05).
- Español peruano, ruido y disartria con Voice Access: sin cifras verificadas **[NV]**.
- Las personas no se han contrastado con ninguna persona real.
