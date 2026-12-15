---
name: Supuestos, conflictos, riesgos y preguntas abiertas de los requisitos
description: Lo que hay que validar, lo que se contradice, lo que depende de otros y lo que falta preguntar.
version: 0.1
estado: Propuesto
fecha: 2026-12-14
---
# 05 · Supuestos, conflictos, riesgos y preguntas

Alineado con SWEBOK V4.0 cap. 1 §3.4 (conflictos en requisitos) y §7.2 (priorización). Todo lo marcado SUPUESTO es una propuesta sin fuente verificada.

## 1. Modelo de costo del barrido (análisis propio, no medición)
Con barrido automático de un botón y intervalo T, el cursor recorre los elementos de uno en uno. Para llegar a un elemento al azar:

- **Lineal** con N elementos: tiempo medio ≈ (N+1)/2 · T; peor caso ≈ N · T.
- **Dos niveles** con g grupos y m elementos por grupo (incluye «Volver»): tiempo medio ≈ ((g+1)/2 + (m+1)/2) · T. Se minimiza con g ≈ m ≈ √N.

| Caso (T = 2 s) | Tiempo medio | Peor caso |
|---|---|---|
| 24 elementos, lineal | 25 s | 48 s |
| 24 elementos, 4 grupos × (6 + «Volver») | 13 s (−48%) | 22 s |
| Dígito en teclado numérico (4 filas × 3 teclas) | 9 s | 14 s |
| Carácter en teclado alfanumérico (5 filas × 10 teclas) | 17 s | 30 s |

**Estimación del flujo completo con credenciales tecleadas** (código de 8 dígitos, contraseña de 8 caracteres, 5 cursos): ≈ 42 activaciones de ingreso (16 + 16 de caracteres, más abrir y cerrar teclados y «Ingresar») y ≈ 20 de matrícula (2 por curso, cambio de página, «Mi plan», «Revisar», «Confirmar»), **≈ 62 activaciones y ≈ 7 min de barrido puro**, sin errores. De ahí RNF-INT-23 (≤ 80) y la holgura de 30 min en reserva y sesión. Con la cuenta demo el ingreso baja a ≈ 2 activaciones. **Estos números son supuestos de diseño; se recalibran con el prototipo (F2).**

Implicaciones: RF-BAR-11 (dos niveles), RF-CAT-03 (6 cursos por página), RNF-INT-24 (≤ 7 grupos, ≤ 8 elementos), RF-MAT-10 y RF-BOR-05 (aviso de 60 s: con T = 6 s y un diálogo de 3 opciones, el peor caso de alcance ronda 25 s, por encima del mínimo de 20 s de WCAG 2.2.1).

## 2. Supuestos principales a validar
| ID | Supuesto | Dónde impacta | Cómo validarlo |
|---|---|---|---|
| S-01 | Intervalo de barrido de 2,0 s por defecto, rango 0,5–6 s | RF-BAR-08, RF-BAR-36 | Pilotos con el grupo; ideal con una persona usuaria real |
| S-02 | Un pulsador USB emula Espacio, Enter o clic | RF-BAR-10, RNF-COM-06 | Conseguir una interfaz de pulsador; si no, declarar limitación |
| S-03 | Reserva de cupo de 30 min, extensible; sesión de 30 min | RF-MAT-08, RF-BOR-07 | Preguntar a la universidad; es política de negocio |
| S-04 | Aviso de 60 s antes de vencer reserva y sesión | RF-MAT-10, RF-BOR-05 | Prueba con T = 6 s |
| S-05 | 6 cursos por página, 7 grupos, 8 elementos por grupo, 24 paradas de foco | RF-CAT-03, RNF-INT-24, RNF-INT-25 | Modelo de costo y prototipo |
| S-06 | Objetivos de 44 px y 56 px en «Botones grandes»; contorno de 4 px | RNF-INT-02, RF-AJU-07, RF-BAR-17 | Guía de diseño inclusivo (J06) |
| S-07 | Reglas ficticias: 22 créditos máximo, 12 mínimo, 5 intentos de ingreso | RF-VAL-06, RF-VAL-07, RF-AUT-07 | No necesitan validación real; documentar como ficticias |
| S-08 | Windows no trae barrido nativo equivalente a Switch Access; hay un teclado en pantalla con modo de escaneo de teclas | Justifica el barrido propio | **[NV: lo sé por conocimiento general; confirmar antes de afirmarlo en el informe]** |
| S-09 | El foco del navegador puede sincronizarse con el cursor sin romper lectores | RF-BAR-30 | Decisión de diseño en F2 |
| S-10 | Tiempos del gesto (300 ms elegir, 2 s pausa, 6 s reajuste, histéresis 0,8/0,4), criterio de aceptación de la red (4 de 5, falsos ≤ 5 %) y permanencia del puntero (1,2 s), tomados de Voz Propia | RF-BAR-39, RF-VOZ-11 | Prueba con una persona usuaria real; hoy solo probados por el equipo |
| S-10 | Los valores de Core Web Vitals (LCP 2,5 s, CLS 0,1, INP 200 ms) son umbrales «buenos» | RNF-EFI-01…03 | **[no releído]**; confirmar en web.dev |

### Todos los umbrales marcados como supuesto o inferencia
| Requisito | Origen del umbral |
|---|---|
| [RF-AUT-07](02-requisitos-funcionales.md#rf-aut-07) | SUPUESTO: 5 intentos y 120 s; validar con el docente y con pruebas de errores de pulsación. |
| [RF-AUT-09](02-requisitos-funcionales.md#rf-aut-09) | SUPUESTO: 8 h de duración. |
| [RF-CAT-02](02-requisitos-funcionales.md#rf-cat-02) | SUPUESTO derivado del modelo de costo de barrido (doc. 05, §modelo). |
| [RF-CAT-03](02-requisitos-funcionales.md#rf-cat-03) | SUPUESTO: 6 cursos por página; justificado por modelo de costo (doc. 05). |
| [RF-MAT-08](02-requisitos-funcionales.md#rf-mat-08) | SUPUESTO: 30 min; la política real de reserva la define la universidad (preguntar). |
| [RF-MAT-10](02-requisitos-funcionales.md#rf-mat-10) | SUPUESTO: 60 s (WCAG 2.2.1 exige ≥ 20 s [L]); validar con pruebas de barrido. |
| [RF-VAL-06](02-requisitos-funcionales.md#rf-val-06) | SUPUESTO ficticio: 22 créditos (la UNCP real puede diferir). |
| [RF-VAL-07](02-requisitos-funcionales.md#rf-val-07) | SUPUESTO ficticio: 12 créditos. |
| [RF-BOR-05](02-requisitos-funcionales.md#rf-bor-05) | SUPUESTO: 60 s (mínimo WCAG 20 s [L]). |
| [RF-BOR-07](02-requisitos-funcionales.md#rf-bor-07) | SUPUESTO: 30 min; conflicto C-04 con seguridad. |
| [RF-TRA-02](02-requisitos-funcionales.md#rf-tra-02) | SUPUESTO: lista ficticia de tipos; validar con el docente. |
| [RF-TRA-04](02-requisitos-funcionales.md#rf-tra-04) | SUPUESTO: 300 caracteres. |
| [RF-BAR-03](02-requisitos-funcionales.md#rf-bar-03) | SUPUESTO: 3 pulsaciones en 3 s; validar contra falsos positivos. |
| [RF-BAR-08](02-requisitos-funcionales.md#rf-bar-08) | SUPUESTO: rango y defecto; validar con pilotos (no hay cifra verificada). |
| [RF-BAR-10](02-requisitos-funcionales.md#rf-bar-10) | [I] Interfaces comerciales emulan Espacio/Enter/clic; no verificado. |
| [RF-BAR-17](02-requisitos-funcionales.md#rf-bar-17) | SUPUESTO: 4 px; 3:1 proviene de WCAG 1.4.11 [no releído]; el responsable de diseño inclusivo definirá. |
| [RF-BAR-22](02-requisitos-funcionales.md#rf-bar-22) | SUPUESTO: 3 ciclos, configurable (AJU-17). |
| [RF-BAR-24](02-requisitos-funcionales.md#rf-bar-24) | SUPUESTO: 1,0 s, configurable (0–3 s). |
| [RF-BAR-26](02-requisitos-funcionales.md#rf-bar-26) | SUPUESTO: 300 ms, configurable (AJU-15). |
| [RF-BAR-29](02-requisitos-funcionales.md#rf-bar-29) | SUPUESTO: rango y defecto. |
| [RF-BAR-36](02-requisitos-funcionales.md#rf-bar-36) | SUPUESTO: valores. |
| [RF-NAV-03](02-requisitos-funcionales.md#rf-nav-03) | SUPUESTO: 3 px; 3:1 de WCAG 1.4.11 [no releído]; lo fijará el responsable de diseño inclusivo. |
| [RF-AJU-02](02-requisitos-funcionales.md#rf-aju-02) | SUPUESTO: pasos intermedios; 200% de WCAG 1.4.4 [no releído]. |
| [RF-AJU-07](02-requisitos-funcionales.md#rf-aju-07) | SUPUESTO: 56 px. |
| [RF-AJU-09](02-requisitos-funcionales.md#rf-aju-09) | SUPUESTO: 300 ms (percepción de inmediatez). |
| [RNF-EFI-01](03-requisitos-no-funcionales.md#rnf-efi-01) | Umbral: Core Web Vitals. SUPUESTO equipo de referencia: Windows 11, Chrome, 4 núcleos, 8 GB RAM. |
| [RNF-EFI-02](03-requisitos-no-funcionales.md#rnf-efi-02) | SUPUESTO: 100 ms; INP «bueno» ≤ 200 ms [conocimiento general]. |
| [RNF-EFI-06](03-requisitos-no-funcionales.md#rnf-efi-06) | SUPUESTO: 200 cursos. |
| [RNF-COM-06](03-requisitos-no-funcionales.md#rnf-com-06) | [I] Emulación de teclado por interfaces comerciales: no verificado. |
| [RNF-INT-02](03-requisitos-no-funcionales.md#rnf-int-02) | SUPUESTO de diseño; 44 px proviene de 2.5.5 (AAA) y de la consigna móvil. |
| [RNF-INT-03](03-requisitos-no-funcionales.md#rnf-int-03) | SUPUESTO: 8 px. |
| [RNF-INT-23](03-requisitos-no-funcionales.md#rnf-int-23) | SUPUESTO: 80. Estimación de diseño ≈ 62 activaciones (doc. 05, §modelo de costo); el margen cubre ~30% de selecciones erróneas. Recalibrar tras el prototipo (F2). |
| [RNF-INT-24](03-requisitos-no-funcionales.md#rnf-int-24) | SUPUESTO por modelo de costo (doc. 05). |
| [RNF-INT-25](03-requisitos-no-funcionales.md#rnf-int-25) | SUPUESTO: 24. |
| [RNF-INT-29](03-requisitos-no-funcionales.md#rnf-int-29) | SUPUESTO: 20 palabras. |
| [RNF-INT-30](03-requisitos-no-funcionales.md#rnf-int-30) | SUPUESTO: 5 min. |
| [RNF-FIA-01](03-requisitos-no-funcionales.md#rnf-fia-01) | SUPUESTO: 99%. |
| [RNF-SEG-03](03-requisitos-no-funcionales.md#rnf-seg-03) | SUPUESTO: B. |
| [RNF-PRO-02](03-requisitos-no-funcionales.md#rnf-pro-02) | SUPUESTO: 20 min. |

## 3. Conflictos entre requisitos
| ID | Conflicto | Requisitos | Resolución propuesta |
|---|---|---|---|
| C-01 | Barrido propio contra el barrido del sistema (Switch Access de Android, Switch Control de iOS, ChromeOS): dos barridos a la vez | RF-BAR-02, RF-BAR-03 | El barrido propio es voluntario y está desactivado por defecto; documentar «no combinar»; en Windows no hay barrido del sistema |
| C-02 | Barrido propio contra lectores de pantalla (NVDA): ambos interceptan teclas | RF-BAR-09, RF-BAR-30, RNF-COM-03 | Teclas de selección configurables; sincronizar foco; probar y registrar limitaciones |
| C-03 | Barrido contra Voice Access y puntero de cabeza | RF-BAR-32, RNF-COM-05, RF-VOZ-11 | Perfiles no simultáneos; pausa del barrido ante el puntero (también el puntero con la cabeza propio, ADR-24); barrido apagado con Voice Access |
| C-04 | «Sin límite de tiempo» contra seguridad (expiración de sesión) | RF-BOR-05…07, RF-MAT-09 | Aviso, extensión repetible, borrador persistente; tope absoluto SUPUESTO (preguntar) |
| C-05 | Bloqueo por intentos fallidos contra errores por pulsación o temblor | RF-AUT-07, RF-BAR-26 | Bloqueo corto y sin CAPTCHA; mostrar contraseña con teclado en pantalla |
| C-06 | Pocas paradas de foco contra semántica completa y enlaces de salto | RF-NAV-06, RNF-INT-25 | Salto visible al foco; grupos de barrido reemplazan los saltos para P1 |
| C-07 | Objetivos grandes contra reflow a 320 px y densidad | RNF-INT-02, RNF-INT-06 | Paginación y una columna; probar ambos |
| C-08 | Confirmación antes de enviar (3.3.4) contra minimizar activaciones | RF-CNF-02, RF-CNF-05 | Una sola pantalla de confirmación sin diálogos encadenados |
| C-09 | Teclado en pantalla propio contra autocompletado y dictado nativos | RF-TEC-07, RF-AUT-02 | El campo nativo sigue operable siempre |
| C-10 | Reducir animaciones contra el resaltado del barrido | RF-AJU-05, RF-BAR-17 | El resaltado no usa animación; solo estados |
| C-11 | Borrador local contra privacidad en equipos compartidos | RF-BOR-01, RNF-SEG-04 | Borrado al cerrar sesión salvo «Mantener sesión»; depende de backend |
| C-12 | Reserva de cupo contra equidad entre estudiantes | RF-MAT-08, RF-MAT-11 | Reserva temporal con liberación; **es política institucional: preguntar** |
| C-13 | Voz sintética contra lectores de pantalla (doble lectura) y privacidad | RF-VOZ-02, RF-VOZ-05, RF-VOZ-09 | Desactivada por defecto; aviso junto al interruptor; la voz del navegador no envía texto a un servidor propio (ADR-23) |
| C-14 | Atajos de teclado contra dictado de voz | RF-NAV-08, RF-NAV-09 | Sin atajos de un carácter; atajos con Alt opcionales |

## 4. Dependencias externas
| Dependencia | Requisitos afectados |
|---|---|
| Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes | RF-BAR-17, RF-NAV-03, RF-NAV-09, RF-AJU-02, RF-AJU-03, RF-AJU-04, RF-AJU-07, RF-AJU-14, RNF-INT-02, RNF-INT-03, RNF-INT-04, RNF-INT-05, RNF-MAN-05 |
| Responsable de la evaluación WCAG: fichas de requisitos (F02) y matriz de procedimientos (F03), pendientes | RF-NAV-03 |
| Decisión de stack y hosting (fase F3), pendiente | RF-AUT-09, RF-CNF-09, RF-BOR-01, RF-VOZ-08, RNF-EFI-01, RNF-FIA-01, RNF-FIA-03, RNF-FIA-04, RNF-SEG-01, RNF-SEG-03, RNF-MAN-03, RNF-MAN-04, RNF-MAN-09 |
| Decisión de backend (fase F3), pendiente | RF-AUT-07, RF-AUT-09, RF-AUT-10, RF-MAT-08, RF-BOR-07, RF-ERR-08, RF-DEM-07, RNF-FIA-03, RNF-SEG-06, RNF-FLE-03 |
| Confirmación del docente o de la universidad, pendiente | RF-MAT-08, RF-TRA-02, RF-TRA-11 |
| Verificación de Sol AI (API, límites, clave, privacidad), pendiente | RF-VOZ-01, RF-VOZ-05, RF-VOZ-08 |

**Responsable de diseño inclusivo (guía de diseño, J06 y J07):** los umbrales de interfaz (tamaño de objetivo, contraste, grosor de foco y resaltado, paleta, ajustes y los dos cambios de demo) son propuestas mías; si su guía los contradice, prevalece la de ese responsable tras revisión. **Responsable de la evaluación WCAG (matriz de procedimientos, F03):** todos los requisitos verificados por él (51 de los Must) usan criterios de aceptación que yo propuse; su procedimiento puede reemplazarlos. Ese responsable aún no entregó la lista de criterios WCAG complementarios más allá de los cinco del grupo; los criterios extra citados aquí (p. ej. 3.3.8, 2.2.1, 2.4.11) deben confirmarse.

## 5. Riesgos
| ID | Riesgo | Efecto | Mitigación |
|---|---|---|---|
| R-01 | Afirmar «accesible» sin pruebas con usuarios reales | Credibilidad técnica | Declarar la limitación; probar con tecnologías reales (Voice Access, NVDA, pulsador simulado) |
| R-02 | Sin pulsador físico | La prueba del perfil P1 es simulada | Simular con la tecla Espacio; declararlo |
| R-03 | Alcance excesivo para el tiempo del curso | Entrega incompleta | Priorizar Must; el trámite (TRA) y casi todo Could se recortan primero |
| R-04 | Barrido propio inestable con lectores de pantalla | Demo fallida | Probar temprano en F4; plan B con teclado |
| R-05 | Dependencia de red en la sala | Demo fallida | RNF-FIA-04 (demo sin conexión) y video de respaldo (A09) |
| R-06 | Anexo del lineamiento RS 001-2025 no leído | Nivel de conformidad mal citado | Leer el anexo antes del informe; no afirmar nivel |
| R-07 | Sobrepromesa del bloque VOZ | Esfuerzo desperdiciado | Prioridad baja y separado |
| R-08 | 189 funcionales son demasiados para implementar | Calidad baja | Los Must son ~90; ver cobertura en README |

## 6. Preguntas abiertas
### Para alex
1. ¿Confirmas **solicitud de ajuste razonable** como trámite? Es Should y primer candidato a recorte; la alternativa es «constancia de matrícula».
2. ¿Aceptas que **solo los Must** sean obligatorios (~90 requisitos) y el resto se dosifique por tiempo?
3. ¿Me compartes el documento de requisitos de **Bookmarker** para ajustar el formato? Seguí los campos pedidos y 29148; si Bookmarker usa otras columnas, las adapto.
4. ¿Cuál es la fecha de entrega real? Define cuánto de F4 es posible.
5. ¿Tienes acceso a un pulsador físico o a una interfaz USB para probar?
6. ¿Quieres que los ajustes de demo (J07) se limiten a tamaño de letra y contraste, como mínimo?

### Para el docente o la universidad
1. ¿Se acepta una web ejecutable como «simulación»? ¿Hay requisito de plataforma?
2. ¿Exponen 5 o 6 integrantes? ¿Qué duración exacta (la hoja dice 10 min; la guía pide confirmar)?
3. ¿Existe una política de **reserva de cupo** durante la matrícula? (condiciona RF-MAT-08).
4. ¿Hay una lista oficial de tipos de ajuste razonable? (condiciona RF-TRA-02).
5. ¿UNCP ya tiene un plan para el lineamiento RS 001-2025-PCM/SGTD?

### Para los responsables de diseño inclusivo y de evaluación WCAG
1. Responsable de diseño inclusivo: valores finales de contraste, tamaño de objetivo, grosor de foco y paleta.
2. Responsable de la evaluación WCAG: procedimientos de verificación (F03) y criterios WCAG adicionales a los cinco.
