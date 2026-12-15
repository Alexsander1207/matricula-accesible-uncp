---
name: Release 1 para la demostración
description: Recorte de requisitos para la demo de 8 minutos, guion y qué falta para la etapa 2.
version: 0.2
estado: Propuesto (pendiente de aprobación de alex)
fecha: 2026-12-14
---
# 07 · Release 1 (demo) y plan hacia la etapa 2

Todo lo que queda fuera **no se borra**: sigue en el catálogo como backlog (Release 2) y la matriz técnica completa lo marca. La columna `release` está en la matriz técnica completa (`04-matriz-trazabilidad-completa.csv`, que se mantiene fuera de la repo); el Excel aprobado no cambió.

## 1. Criterio de corte
Entra en Release 1 solo lo necesario para ejecutar **de punta a punta, en 8 minutos, en laptop Windows con Chrome**, la matrícula de cursos con el modo de barrido propio, y para cumplir con evidencia: los 5 criterios WCAG del grupo (2.1.1, 2.1.2, 2.4.7, 2.5.1, 2.5.8), reflow a 320 px, contraste y **al menos 2 ajustes** cambiando en vivo.

**Decisión de alex (2026-12-14):** el pulsador se simula con la tecla **Espacio** y se declara como **limitación** en el informe y las diapositivas. No hay hardware de pulsador.

## 2. Resultado
| | Release 1 | Release 2 | Posterior | Total |
|---|---|---|---|---|
| Funcionales | 100 | 83 | 8 | 191 |
| No funcionales | 42 | 38 | 0 | 80 |
| **Total** | 142 | 121 | 8 | 271 |

De los 132 de Release 1, 115 son Must y 17 son Should subidos porque la demo los necesita. **14 Must quedan en Release 2** (BOR-03…06, TEC, RNF-COM-05, RNF-INT-23, RNF-INT-28); por eso Alta en el catálogo no significa «entra en la demo».

**Cambio del 15 de diciembre (alex): entradas sin manos.** Entran 10 requisitos más al Release 1 para que P1 y P2 usen la matrícula de verdad: RF-BAR-39 (gesto de cámara como pulsador), RF-AJU-18 (activar y calibrar), RF-VOZ-11 (puntero con la cabeza), RF-VOZ-02, 07 y 09 (guía hablada con la voz del navegador), RF-BAR-32 (pausa ante el puntero), RF-BAR-33 (parcial: prueba dentro de la calibración), RNF-SEG-07 (imagen solo en el equipo) y RNF-EFI-07 (carga diferida del modelo). Espacio sigue siendo el respaldo. Decisiones en ADR-22, ADR-23 y ADR-24.

**Cambio del 15 de diciembre, 11:55 p. m. (alex):** el modo principal sin manos es el **puntero con la cabeza** (RF-VOZ-11, ahora Must): la cámara sigue la cara, la persona lleva el puntero a un botón y se queda quieta para pulsarlo. El **gesto como pulsador (RF-BAR-39) sale del Release 1** y queda pospuesto. La guía de voz es una sola (Sol), también para lo que se lee del barrido.

## 3. Recorte por módulo
| Módulo | Release 1 | Release 2 (backlog) | Posterior |
|---|---|---|---|
| RF-AUT Autenticación accesible | 01, 02, 03, 04, 06, 08 (6) | 05, 07, 09, 10 (4) | — (0) |
| RF-CAT Catálogo y búsqueda de cursos | 01, 02, 03, 09, 10, 11 (6) | 04, 05, 06, 07, 08, 12 (6) | — (0) |
| RF-MAT Selección de cursos y plan de matrícula | 01, 02, 03, 04, 05, 06, 08, 09, 10, 11, 12 (11) | 07 (1) | — (0) |
| RF-VAL Validación de horarios, cupos y reglas | 01, 02, 04, 09, 10 (5) | 03, 05, 06, 07, 08 (5) | — (0) |
| RF-CNF Confirmación y comprobante | 01, 02, 03, 04, 06, 07, 10, 12 (8) | 05, 08, 09, 11 (4) | — (0) |
| RF-BOR Borrador y sesión extensible | 01 (1) | 02, 03, 04, 05, 06, 07, 08, 09, 10 (9) | — (0) |
| RF-ERR Manejo de errores | 01, 02, 04, 05, 06, 07 (6) | 03, 08, 09 (3) | — (0) |
| RF-TRA Trámite adicional: solicitud de ajuste razonable | — (0) | 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12 (12) | — (0) |
| RF-BAR Modo de barrido propio | 01, 02, 03, 05, 06, 07, 08, 09, 11, 12, 13, 14, 16, 17, 18, 21, 22, 24, 25, 26, 27, 30, 31, 32, 33, 39 (26) | 04, 10, 15, 19, 20, 23, 28, 29, 34, 35, 36 (11) | — (0) |
| RF-TEC Teclado en pantalla | — (0) | 01, 02, 03, 04, 05, 06, 07, 08, 09, 10 (10) | — (0) |
| RF-NAV Navegación por teclado, foco y puntero | 01, 02, 03, 04, 05, 06, 07, 08, 10, 11, 12, 13, 14 (13) | 09, 15, 16, 17, 18, 19 (6) | — (0) |
| RF-AJU Panel de ajustes de accesibilidad | 01, 02, 03, 05, 06, 09, 10, 12, 18 (9) | 04, 07, 08, 11, 13, 14, 15, 16, 17 (9) | — (0) |
| RF-DEM Datos ficticios y modo demostración | 01, 02, 04, 05, 06 (5) | 03, 07, 08 (3) | — (0) |
| RF-VOZ Voz sintética posterior (Sol AI) y exclusiones | 02, 07, 09, 11 (4) | — (0) | 01, 03, 04, 05, 06, 08, 10, 12 (8) |
| RNF-ADE Adecuación funcional | 01, 02, 03, 04 (4) | — (0) | — (0) |
| RNF-EFI Eficiencia de desempeño | 02, 04, 07 (3) | 01, 03, 05, 06 (4) | — (0) |
| RNF-COM Compatibilidad | 01, 02, 06 (3) | 03, 04, 05, 07, 08, 09 (6) | — (0) |
| RNF-INT Capacidad de interacción | 01, 02, 04, 05, 06, 07, 10, 11, 12, 14, 15, 17, 18, 20, 21, 24, 26, 27, 31 (19) | 03, 08, 09, 13, 16, 19, 22, 23, 25, 28, 29, 30 (12) | — (0) |
| RNF-FIA Fiabilidad | 02, 04 (2) | 01, 03, 05, 06 (4) | — (0) |
| RNF-SEG Seguridad de la información | 01, 02, 07 (3) | 03, 04, 05, 06 (4) | — (0) |
| RNF-MAN Mantenibilidad | 01, 02, 04, 07, 08 (5) | 03, 05, 06, 09, 10 (5) | — (0) |
| RNF-FLE Flexibilidad | 01, 02 (2) | 03, 04 (2) | — (0) |
| RNF-PRO Protección | 01 (1) | 02 (1) | — (0) |

## 4. Cobertura de lo que la demo debe demostrar
| Debe demostrar | Requisitos en Release 1 |
|---|---|
| WCAG 2.1.1 Teclado | RF-NAV-01, RF-BAR-01, RF-BAR-31, RF-AJU-12 |
| WCAG 2.1.2 Sin trampas | RF-NAV-02, RF-BAR-05, RF-BAR-06, RF-BAR-27 |
| WCAG 2.4.7 Foco visible | RF-NAV-03, RF-BAR-17 |
| WCAG 2.5.1 Gestos | RF-NAV-13, RF-MAT-01 |
| WCAG 2.5.8 Tamaño de objetivo | RNF-INT-01, RNF-INT-02 |
| Reflow a 320 px | RNF-INT-06, RNF-INT-07 |
| Contraste | RNF-INT-04, RNF-INT-05, RF-AJU-03 |
| ≥ 2 ajustes en vivo | RF-AJU-02, RF-AJU-03, RF-AJU-05, RF-AJU-06, RF-AJU-09 |
| Matrícula de punta a punta | MAT, VAL, CNF (R1) |
| Modo de barrido con un solo botón | RF-BAR-01 y los 25 restantes de BAR en R1 |
| Uso sin manos con la cámara y la voz | RF-VOZ-11 (modo principal), RF-AJU-18, RF-AJU-19, RF-VOZ-02, 07, 09, RNF-SEG-07 (RF-BAR-39 pospuesto) |

## 5. Exclusiones que no son obvias
| Excluido | Motivo | Costo de excluirlo |
|---|---|---|
| **TEC (teclado en pantalla), 7 Must** | Es el mayor ahorro. El ingreso de la demo usa «Usar cuenta de demostración» (RF-DEM-04), que ya se opera con el barrido | La demo no muestra cómo teclea P1 sus credenciales; RNF-INT-23 (≤ 80 activaciones) no se puede medir. **Primera inclusión recomendada si sobra tiempo** |
| **Trámite de ajuste razonable (TRA, 12)** | La demo de 8 min se llena con la matrícula; la consigna acepta «registro, consulta o trámite» como caso de uso | La visión mencionaba un trámite; se declara como siguiente paso. Decisión de alex |
| **BOR-03…06 (continuar, restaurar, aviso y extensión de sesión), 4 Must** | La única cuenta regresiva de la demo es la reserva de cupo (RF-MAT-08…10); sin expiración de sesión en R1 | WCAG 2.2.1 no está entre los cinco del grupo; RNF-INT-26 se cumple porque el único temporizador es extensible |
| **RNF-COM-03 NVDA** | La demo prueba tecnología de apoyo con barrido simulado | La consigna menciona NVDA para la web; si el docente lo exige, súbelo a R1 |
| **RNF-COM-05 coexistencia con Voice Access** | No se demuestra voz en R1 | La compatibilidad con Voice Access (RNF-COM-02) **sí** entra: es solo nombres accesibles correctos |
| **RF-BAR-04, 10, 19, 20, 23, 29, 34, 35, 36** | Comodidades del barrido; en R1 la tecla es fija (Espacio) y la velocidad se cambia desde ajustes | Ninguna para la demo |
| **EFI-01, 03, 05, 06; FIA-01, 03, 05, 06** | Medición de rendimiento y resiliencia; no cambia lo que se ve | Se miden después, antes de publicar |
| **Persistencia de borrador completa (BOR-03, 04)** | Solo entra el autoguardado básico (RF-BOR-01) | El plan se recupera tras recargar, no tras expirar sesión |

## 6. Ajustes por simular el pulsador (constancia)
| Requisito | Ajuste |
|---|---|
| RF-BAR-01, RF-BAR-03 | La tecla es Espacio. No se prueba hardware |
| RF-BAR-10 | Pasa a R2: R1 con tecla fija |
| RNF-COM-06 | Se verifica con teclado simulando pulsador; la limitación se declara en el informe, la ficha técnica y las diapositivas |
| RF-MAT-08, RF-MAT-10, RF-DEM-06 | La reserva es local y simulada, con tiempos acelerados para la demo; sin concurrencia real |
| RF-AUT-02, RF-TEC-01 | El ingreso de la demo usa la cuenta de demostración |
| RNF-FIA-04 | La demo debe correr sin internet; depende de la decisión de stack |
Todos llevan la nota en la columna `nota_release` de la matriz completa y en su ficha (02 y 03).

## 7. Guion mínimo de demo (8 min) que sostiene el Release 1
| Tiempo | Acción | Requisitos |
|---|---|---|
| 0:00 | Portal con aviso «datos ficticios»; contexto de 20 s | RF-DEM-02 |
| 0:30 | **Ajustes en vivo:** tamaño de letra 150%, alto contraste, reducir animaciones; velocidad de barrido | RF-AJU-02, 03, 05, 06, 09 |
| 2:00 | **Activar el barrido** con 3 pulsaciones de Espacio; mostrar grupos, resaltado e indicador; probar «Salir del modo barrido» y volver a entrar (sin trampas) | RF-BAR-03, 05, 11, 16, 17, 18 |
| 3:00 | Ingresar con «Usar cuenta de demostración» usando solo Espacio | RF-DEM-04, RF-AUT-01 |
| 3:40 | «Sugeridos para mi ciclo»: agregar 2 cursos; agregar un tercero con **cruce** y ver el mensaje explicativo | RF-CAT-11, RF-MAT-01, RF-VAL-01, 02 |
| 5:00 | Reserva de cupo con tiempos acelerados: avisa y se mantiene con una activación | RF-MAT-08…10, RF-DEM-06 |
| 5:50 | Revisar, confirmar (una sola vez), comprobante anunciado | RF-CNF-01…07, RF-CNF-10 |
| 6:50 | Mostrar Tab con foco visible, objetivos grandes y vista a 320 px | RF-NAV-03, RNF-INT-01, 02, 06 |
| 7:30 | Cerrar sesión y restablecer datos. Opcional si hay margen: decir «clic Agregar» con Voice Access | RF-AUT-08, RF-DEM-05, RNF-COM-02 |

## 8. ¿Es realista?
Release 1 son **132 requisitos** (de 267). El número engaña: unos 40 son de verificación o de «no hacer» (sin CAPTCHA, sin arrastre, etiquetas, landmarks) y cuestan poco. El trabajo pesado está en tres piezas: el **motor de barrido** (23 requisitos de BAR), el **flujo de matrícula** (MAT, VAL, CNF, unos 40) y el **panel de ajustes** (8). Eso es construible **si la fecha deja al menos 3 a 4 semanas de construcción efectiva** y el stack se decide pronto; **no puedo afirmarlo sin la fecha de entrega**. Si no alcanza, recortar en este orden:
1. Reserva de cupo y aviso (RF-MAT-08, 09, 10, 11 y RF-DEM-06): la demo sigue completa sin ellos, pero se pierde el mensaje «sin perder cupo».
2. RF-BAR-22, 26, 27, 31 (pausa automática, antirrebote, diálogos confinados, Tab con barrido).
3. RF-CAT-11 (sugeridos) y RF-DEM-05 (restablecer).
No recortar: el motor de barrido básico, la matrícula punta a punta, ajustes y los criterios WCAG del grupo.

## 9. Qué falta para empezar la etapa 2 (design system, Figma y user flow)
**Entradas pendientes**
| De quién | Qué | Efecto si no llega |
|---|---|---|
| Responsable de diseño inclusivo (J06) | Guía de diseño: paleta, contraste, tipografía, tamaños de botón y navegación | Se diseña con valores míos marcados como supuesto y el responsable de diseño inclusivo los valida (13 requisitos dependen de esa guía) |
| Responsable de diseño inclusivo (J07) | Matriz de personalización y los 2 cambios de demo | Se proponen tamaño de letra y alto contraste |
| Responsable de la evaluación WCAG (F02, F03) | Fichas de requisitos y procedimientos de prueba de los 5 criterios, más criterios extra | Los 51 Must que verifica usan criterios míos |

**Decisiones abiertas de alex**
1. **Fecha de entrega.** Condiciona el recorte.
2. **Aprobar este Release 1.** En especial dejar fuera TEC y el trámite.
3. **Trámite.** Recomendado: Release 2. Si lo quieres en la demo, hay que diseñarlo en la etapa 2.
4. Docente: web ejecutable aceptada, 5 o 6 expositores, duración exacta.
**No bloquean la etapa 2:** backend y stack (se deciden en la etapa 3; el Release 1 se puede construir sin backend, con datos locales), Sol AI y la voz.

**Orden recomendado**
1. alex responde las decisiones 1 a 3 y los responsables de diseño inclusivo y de evaluación WCAG entregan lo mínimo (o aceptan los valores propuestos).
2. **User flow** del Release 1 y **especificación del barrido** (grupos por pantalla, tiempos, estados). No dependen del diseño inclusivo.
3. **Tokens** del sistema de diseño con contraste medido (con la guía del responsable de diseño inclusivo).
4. **Figma:** 10 pantallas: ingreso, panel, ajustes, cursos sugeridos, detalle, Mi plan, mensaje de cruce, aviso de reserva, revisión y comprobante; versión a 320 px.
5. **Prototipo** navegable y revisión de alex antes de pasar a la etapa 3.
