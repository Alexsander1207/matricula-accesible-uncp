---
name: Requisitos funcionales del portal accesible de matrícula
description: Fichas completas de requisitos funcionales por módulo (ISO/IEC/IEEE 29148).
version: 0.2
estado: Propuesto (pendiente de revisión de alex)
fecha: 2026-12-14
---

# 02 · Requisitos funcionales

Formato: ISO/IEC/IEEE 29148 (requisito = «El sistema deberá…», atómico, verificable). Clasificación según SWEBOK V4.0 cap. 1 §1.4. Leyenda de códigos, fuentes y marcas en [06-fuentes-y-leyendas.md](06-fuentes-y-leyendas.md). Conflictos, supuestos y preguntas en [05](05-supuestos-conflictos-preguntas.md).

## Índice por módulo

| Módulo | Requisitos | Must | Should | Could | Won't |
|---|---|---|---|---|---|
| [AUT · Autenticación accesible](#aut) | 10 | 6 | 2 | 1 | 1 |
| [CAT · Catálogo y búsqueda de cursos](#cat) | 12 | 3 | 9 | 0 | 0 |
| [MAT · Selección de cursos y plan de matrícula](#mat) | 12 | 11 | 1 | 0 | 0 |
| [VAL · Validación de horarios, cupos y reglas](#val) | 10 | 5 | 4 | 1 | 0 |
| [CNF · Confirmación y comprobante](#cnf) | 12 | 8 | 3 | 1 | 0 |
| [BOR · Borrador y sesión extensible](#bor) | 10 | 5 | 5 | 0 | 0 |
| [ERR · Manejo de errores](#err) | 9 | 6 | 2 | 1 | 0 |
| [TRA · Trámite adicional: solicitud de ajuste razonable](#tra) | 12 | 0 | 9 | 2 | 1 |
| [BAR · Modo de barrido propio](#bar) | 37 | 18 | 17 | 2 | 0 |
| [TEC · Teclado en pantalla](#tec) | 10 | 7 | 3 | 0 | 0 |
| [NAV · Navegación por teclado, foco y puntero](#nav) | 19 | 12 | 6 | 1 | 0 |
| [AJU · Panel de ajustes de accesibilidad](#aju) | 18 | 7 | 10 | 1 | 0 |
| [DEM · Datos ficticios y modo demostración](#dem) | 8 | 2 | 4 | 2 | 0 |
| [VOZ · Voz sintética posterior (Sol AI) y exclusiones](#voz) | 12 | 0 | 1 | 10 | 1 |
| **Total** | **191** | **90** | **76** | **22** | **3** |

**Cambio del 15 de diciembre de 2026 (pedido de alex):** entran al Release 1 las entradas sin manos tomadas de Voz Propia. Se agregan RF-BAR-39 y RF-AJU-18; RF-VOZ-11 pasa de Won't a Should; RF-VOZ-02, 07 y 09 pasan al Release 1 con la voz del navegador; RF-BAR-32 y RF-BAR-33 (parcial) pasan al Release 1. El número 39 se usa porque RF-BAR-37 y 38 ya existen en el catálogo completo (Excel). Decisiones en ADR-22, ADR-23 y ADR-24.

**Cambio del 15 de diciembre de 2026, 11:55 p. m. (alex):** el puntero con la cabeza (RF-VOZ-11) pasa a Must y es el modo principal sin manos: primera opción de la bienvenida, calibración y práctica sin tocar nada, y controles «Pausar/Seguir» y «Centrar» pulsables con la cabeza. El gesto como pulsador (RF-BAR-39) sale del Release 1 (Could, pospuesto): no se ofrece en la bienvenida ni en Ajustes. El barrido con Espacio sigue en Ajustes y el teclado funciona siempre (WCAG 2.1.1), pero no se ofrecen como modo destacado. Decisión en ADR-24 (actualización) y ADR-22 (estado).

<a id="aut"></a>
## AUT · Autenticación accesible

Ingreso al portal sin barreras de transcripción, tiempo ni verificación humana.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-AUT-01](#rf-aut-01) | Ingreso en un solo paso | Must |
| [RF-AUT-02](#rf-aut-02) | Propósito de los campos de credencial | Must |
| [RF-AUT-03](#rf-aut-03) | Pegar en campos de credencial | Must |
| [RF-AUT-04](#rf-aut-04) | Sin CAPTCHA ni pruebas cognitivas | Must |
| [RF-AUT-05](#rf-aut-05) | Mostrar u ocultar contraseña | Should |
| [RF-AUT-06](#rf-aut-06) | Mensaje de credenciales incorrectas | Must |
| [RF-AUT-07](#rf-aut-07) | Bloqueo temporal por intentos fallidos | Should |
| [RF-AUT-08](#rf-aut-08) | Cerrar sesión | Must |
| [RF-AUT-09](#rf-aut-09) | Mantener sesión en el dispositivo | Could |
| [RF-AUT-10](#rf-aut-10) | Recuperación de contraseña | Won't |

<a id="rf-aut-01"></a>
### RF-AUT-01 · Ingreso en un solo paso

| Campo | Valor |
|---|---|
| ID | **RF-AUT-01** |
| Nombre | Ingreso en un solo paso |
| Descripción | El sistema deberá mostrar una pantalla de inicio de sesión con exactamente dos campos («Código de estudiante» y «Contraseña») y un botón principal «Ingresar». |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Menos campos y pantallas implican menos activaciones del pulsador; sin ingreso no hay matrícula. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; INV §1 (Lewis 2021) |
| Criterio de aceptación | Dado un estudiante ficticio válido, cuando ingresa sus credenciales y activa «Ingresar», entonces ve el panel principal sin pantallas intermedias. La pantalla contiene 2 campos y 1 botón principal (inspección). |
| Verificación | Prueba + Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.2 Etiquetas o instrucciones (A)](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-02"></a>
### RF-AUT-02 · Propósito de los campos de credencial

| Campo | Valor |
|---|---|
| ID | **RF-AUT-02** |
| Nombre | Propósito de los campos de credencial |
| Descripción | El sistema deberá declarar con el atributo autocomplete los campos de usuario («username») y contraseña («current-password»). |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Permite que el navegador y los gestores de contraseñas rellenen sin teclear (3.3.8). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) [L]; INV §3 |
| Criterio de aceptación | Inspección del DOM: ambos campos con el valor correcto. Demostración: Chrome ofrece autocompletar en ambos campos. |
| Verificación | Inspección + Demostración. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.3.5 Identificar el propósito de la entrada (AA)](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html); [3.3.8 Autenticación accesible (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo). R1: el ingreso real se hace con la cuenta demo (RF-DEM-04); el teclado en pantalla (TEC) es R2. |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-03"></a>
### RF-AUT-03 · Pegar en campos de credencial

| Campo | Valor |
|---|---|
| ID | **RF-AUT-03** |
| Nombre | Pegar en campos de credencial |
| Descripción | El sistema no deberá bloquear la acción de pegar en los campos de credencial. |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Evita transcribir; es condición de 3.3.8. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) [L] |
| Criterio de aceptación | Dado un texto copiado, cuando se pega con Ctrl+V en cada campo, entonces el campo recibe el texto completo. Inspección: 0 manejadores que cancelen el evento paste. |
| Verificación | Prueba + Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.8 Autenticación accesible (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-04"></a>
### RF-AUT-04 · Sin CAPTCHA ni pruebas cognitivas

| Campo | Valor |
|---|---|
| ID | **RF-AUT-04** |
| Nombre | Sin CAPTCHA ni pruebas cognitivas |
| Descripción | El sistema no deberá exigir CAPTCHA, rompecabezas ni transcribir o recordar códigos de un solo uso para ingresar. |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Es el punto de mayor abandono según inferencia [I] de la investigación y viola 3.3.8 sin alternativa. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; INV §(c) riesgo 5 [I]; [WCAG 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) [L] |
| Criterio de aceptación | Recorrido completo de ingreso: 0 elementos de verificación humana y 0 campos de código temporal (inspección). |
| Verificación | Inspección + Demostración. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.8 Autenticación accesible (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-05"></a>
### RF-AUT-05 · Mostrar u ocultar contraseña

| Campo | Valor |
|---|---|
| ID | **RF-AUT-05** |
| Nombre | Mostrar u ocultar contraseña |
| Descripción | El sistema deberá ofrecer un botón «Mostrar contraseña» que alterna la visibilidad del campo y expone su estado con aria-pressed. |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Permite verificar lo ingresado con el teclado en pantalla y evitar intentos fallidos. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Dado el campo enmascarado, cuando se activa el botón, entonces el texto es visible y aria-pressed es true; una segunda activación lo enmascara. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [4.1.2 Nombre, función, valor (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html); [2.5.8 Tamaño del objetivo (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-06"></a>
### RF-AUT-06 · Mensaje de credenciales incorrectas

| Campo | Valor |
|---|---|
| ID | **RF-AUT-06** |
| Nombre | Mensaje de credenciales incorrectas |
| Descripción | El sistema deberá informar con un mensaje de texto, ante credenciales incorrectas, que el código o la contraseña no coinciden y qué hacer, sin vaciar el campo «Código de estudiante». |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Corrección guiada sin repetir el esfuerzo de ingreso. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; [WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) |
| Criterio de aceptación | Dado un par inválido, cuando se activa «Ingresar», entonces el mensaje aparece en ≤ 1 s, el foco pasa al mensaje, el campo «Código» conserva su valor y el mensaje no desaparece por tiempo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-ERR-01](02-requisitos-funcionales.md#rf-err-01), [RF-ERR-07](02-requisitos-funcionales.md#rf-err-07) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [3.3.1 Identificación de errores (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html); [3.3.3 Sugerencias ante errores (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-07"></a>
### RF-AUT-07 · Bloqueo temporal por intentos fallidos

| Campo | Valor |
|---|---|
| ID | **RF-AUT-07** |
| Nombre | Bloqueo temporal por intentos fallidos |
| Descripción | El sistema deberá bloquear el ingreso durante 2 minutos tras 5 intentos fallidos consecutivos, mostrando una cuenta regresiva en texto. |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Seguridad mínima sin recurrir a CAPTCHA; equilibrio con errores de pulsación (conflicto C-05). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Dado 5 intentos fallidos, cuando se intenta un sexto, entonces el ingreso está bloqueado, se muestra el tiempo restante en texto y tras 120 s (reloj simulado) se permite ingresar. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente |
| Origen del umbral | SUPUESTO: 5 intentos y 120 s; validar con el docente y con pruebas de errores de pulsación. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-08"></a>
### RF-AUT-08 · Cerrar sesión

| Campo | Valor |
|---|---|
| ID | **RF-AUT-08** |
| Nombre | Cerrar sesión |
| Descripción | El sistema deberá ofrecer un control «Cerrar sesión» en el encabezado de todas las pantallas autenticadas. |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Cierre explícito de sesión en equipos compartidos. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | El control existe en la misma posición en el 100% de pantallas autenticadas (inspección). Al activarlo, la sesión termina en ≤ 1 s y se muestra el ingreso; si hay borrador sin guardar se guarda antes. |
| Verificación | Prueba + Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BOR-01](02-requisitos-funcionales.md#rf-bor-01) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [3.2.3 Navegación coherente (AA)](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-09"></a>
### RF-AUT-09 · Mantener sesión en el dispositivo

| Campo | Valor |
|---|---|
| ID | **RF-AUT-09** |
| Nombre | Mantener sesión en el dispositivo |
| Descripción | El sistema deberá ofrecer la opción «Mantener sesión en este dispositivo», desactivada por defecto y con aviso de equipo compartido. |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Reduce reingresos costosos con pulsador; implica riesgo de privacidad en equipos compartidos. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Dado la opción activada, cuando se cierra y reabre el navegador antes de 8 h, entonces el panel se muestra sin ingresar de nuevo; con la opción desactivada se exige ingreso. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente; Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | SUPUESTO: 8 h de duración. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aut-10"></a>
### RF-AUT-10 · Recuperación de contraseña

| Campo | Valor |
|---|---|
| ID | **RF-AUT-10** |
| Nombre | Recuperación de contraseña |
| Descripción | El sistema deberá permitir restablecer la contraseña mediante un flujo accesible. |
| Módulo | Autenticación accesible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Won't (esta versión). Exige canal de mensajería y backend reales; fuera de v1.0 porque los datos son ficticios. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Diferido. Criterio al incluirlo: sin CAPTCHA ni transcripción de códigos (3.3.8). |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.8 Autenticación accesible (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="cat"></a>
## CAT · Catálogo y búsqueda de cursos

Descubrir y consultar la oferta de cursos con pocas activaciones.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-CAT-01](#rf-cat-01) | Listado de cursos ofertados | Must |
| [RF-CAT-02](#rf-cat-02) | Controles enfocables por curso | Should |
| [RF-CAT-03](#rf-cat-03) | Paginación del listado | Must |
| [RF-CAT-04](#rf-cat-04) | Filtro por ciclo | Should |
| [RF-CAT-05](#rf-cat-05) | Búsqueda explícita por texto | Should |
| [RF-CAT-06](#rf-cat-06) | Búsqueda tolerante a mayúsculas y tildes | Should |
| [RF-CAT-07](#rf-cat-07) | Anuncio de cantidad de resultados | Should |
| [RF-CAT-08](#rf-cat-08) | Búsqueda sin resultados | Should |
| [RF-CAT-09](#rf-cat-09) | Detalle del curso | Must |
| [RF-CAT-10](#rf-cat-10) | Cupo expresado en texto | Should |
| [RF-CAT-11](#rf-cat-11) | Cursos sugeridos del ciclo | Should |
| [RF-CAT-12](#rf-cat-12) | Conservar filtro al volver | Should |

<a id="rf-cat-01"></a>
### RF-CAT-01 · Listado de cursos ofertados

| Campo | Valor |
|---|---|
| ID | **RF-CAT-01** |
| Nombre | Listado de cursos ofertados |
| Descripción | El sistema deberá listar los cursos ofertados del periodo vigente mostrando código, nombre, créditos, ciclo y cupos disponibles. |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Base de toda matrícula. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; CON (Requisitos Técnicos) |
| Criterio de aceptación | Con el dataset de demostración (≥ 25 cursos), cada curso listado muestra los 5 datos y coincide 100% con el dataset (inspección de 10 cursos al azar). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-02"></a>
### RF-CAT-02 · Controles enfocables por curso

| Campo | Valor |
|---|---|
| ID | **RF-CAT-02** |
| Nombre | Controles enfocables por curso |
| Descripción | El sistema deberá exponer como máximo 2 controles enfocables por curso en el listado («Ver detalle» y «Agregar»). |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Cada parada de foco encarece el barrido lineal [I]. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §3 (consecuencia [I]); VIS |
| Criterio de aceptación | En el 100% de las tarjetas del listado hay ≤ 2 elementos enfocables (conteo automatizado). |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO derivado del modelo de costo de barrido (doc. 05, §modelo). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-03"></a>
### RF-CAT-03 · Paginación del listado

| Campo | Valor |
|---|---|
| ID | **RF-CAT-03** |
| Nombre | Paginación del listado |
| Descripción | El sistema deberá paginar el listado en bloques de máximo 6 cursos con controles «Anterior» y «Siguiente». |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Listas largas vuelven inviable el barrido con un pulsador [I]; 6 mantiene un nivel de barrido corto. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §(c) riesgo 4 [I]; VIS |
| Criterio de aceptación | Con 25 cursos se generan 5 páginas, ninguna con más de 6 cursos; los controles de los extremos quedan deshabilitados con texto explicativo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 6 cursos por página; justificado por modelo de costo (doc. 05). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-04"></a>
### RF-CAT-04 · Filtro por ciclo

| Campo | Valor |
|---|---|
| ID | **RF-CAT-04** |
| Nombre | Filtro por ciclo |
| Descripción | El sistema deberá permitir filtrar los cursos por ciclo académico mediante opciones visibles de selección única, sin lista desplegable. |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Las listas desplegables nativas son difíciles de operar por barrido y por voz. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; INV §1 (W3C WAI) |
| Criterio de aceptación | Dado el ciclo V seleccionado, el listado muestra solo cursos del ciclo V; todas las opciones son visibles a la vez; 0 elementos select en la pantalla. |
| Verificación | Prueba + Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.2.2 Al introducir datos (A)](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-05"></a>
### RF-CAT-05 · Búsqueda explícita por texto

| Campo | Valor |
|---|---|
| ID | **RF-CAT-05** |
| Nombre | Búsqueda explícita por texto |
| Descripción | El sistema deberá buscar cursos por nombre o código solo cuando se activa el botón «Buscar». |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita cambios de contexto mientras se teclea o se barre el teclado en pantalla. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.2.2](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html); VIS |
| Criterio de aceptación | Dado el texto «algor», cuando se activa «Buscar», el listado incluye «Algoritmos…»; mientras se escribe el listado no cambia (3.2.2). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.2.2 Al introducir datos (A)](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-06"></a>
### RF-CAT-06 · Búsqueda tolerante a mayúsculas y tildes

| Campo | Valor |
|---|---|
| ID | **RF-CAT-06** |
| Nombre | Búsqueda tolerante a mayúsculas y tildes |
| Descripción | El sistema deberá ignorar mayúsculas y tildes al buscar cursos. |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Escribir con teclado en pantalla es costoso; evitar fallos por tildes. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Las búsquedas «CÁLCULO», «calculo» y «Cálculo» devuelven el mismo conjunto de resultados. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-07"></a>
### RF-CAT-07 · Anuncio de cantidad de resultados

| Campo | Valor |
|---|---|
| ID | **RF-CAT-07** |
| Nombre | Anuncio de cantidad de resultados |
| Descripción | El sistema deberá anunciar en una región de estado la cantidad de resultados tras buscar o filtrar. |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Los usuarios de lector de pantalla no perciben el cambio visual. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) |
| Criterio de aceptación | Tras buscar, una región aria-live polite contiene «N cursos encontrados» en ≤ 1 s (inspección con NVDA o con las herramientas del navegador). |
| Verificación | Inspección + Demostración. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [4.1.3 Mensajes de estado (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-08"></a>
### RF-CAT-08 · Búsqueda sin resultados

| Campo | Valor |
|---|---|
| ID | **RF-CAT-08** |
| Nombre | Búsqueda sin resultados |
| Descripción | El sistema deberá mostrar, cuando no hay resultados, un mensaje con la acción «Limpiar búsqueda». |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Corrección guiada. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) |
| Criterio de aceptación | Dado un texto sin coincidencias, aparecen el mensaje y el botón; al activarlo se restablece el listado completo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.3 Sugerencias ante errores (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-09"></a>
### RF-CAT-09 · Detalle del curso

| Campo | Valor |
|---|---|
| ID | **RF-CAT-09** |
| Nombre | Detalle del curso |
| Descripción | El sistema deberá mostrar el detalle del curso en una sola columna con docente, créditos, sesiones (día, hora de inicio y fin, aula), cupos y prerrequisitos. |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. El estudiante decide con toda la información en un solo lugar. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Para 5 cursos de muestra, los datos del detalle coinciden 100% con el dataset y no hay scroll horizontal a 320 px. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [1.4.10 Reflow (AA)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-10"></a>
### RF-CAT-10 · Cupo expresado en texto

| Campo | Valor |
|---|---|
| ID | **RF-CAT-10** |
| Nombre | Cupo expresado en texto |
| Descripción | El sistema deberá expresar la disponibilidad de cupos con texto («Quedan N cupos» o «Sin cupos») además de cualquier color o ícono. |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. No depender solo del color (1.4.1). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) [no releído] |
| Criterio de aceptación | Inspección: el estado de cupo de cada curso tiene texto visible; con filtro de escala de grises sigue siendo comprensible. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.1 Uso del color (A)](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-11"></a>
### RF-CAT-11 · Cursos sugeridos del ciclo

| Campo | Valor |
|---|---|
| ID | **RF-CAT-11** |
| Nombre | Cursos sugeridos del ciclo |
| Descripción | El sistema deberá ofrecer una lista «Sugeridos para mi ciclo» con los cursos del ciclo vigente del estudiante pendientes de matrícula. |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Reduce activaciones frente a buscar y filtrar. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; modelo de costo |
| Criterio de aceptación | Dado un estudiante de ciclo V con 6 cursos pendientes, la lista muestra esos 6 y cabe en una página. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cat-12"></a>
### RF-CAT-12 · Conservar filtro al volver

| Campo | Valor |
|---|---|
| ID | **RF-CAT-12** |
| Nombre | Conservar filtro al volver |
| Descripción | El sistema deberá conservar el filtro, la búsqueda y la página al volver desde el detalle de un curso. |
| Módulo | Catálogo y búsqueda de cursos |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Reintroducir criterios es costoso con pulsador (3.3.7 por analogía). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Tras «Ver detalle» y «Volver», el listado se muestra con los mismos filtro, búsqueda y página. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="mat"></a>
## MAT · Selección de cursos y plan de matrícula

Armar el plan, reservar cupos y llegar a la revisión.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-MAT-01](#rf-mat-01) | Agregar curso al plan | Must |
| [RF-MAT-02](#rf-mat-02) | Quitar curso del plan | Must |
| [RF-MAT-03](#rf-mat-03) | Deshacer quitar | Must |
| [RF-MAT-04](#rf-mat-04) | Resumen de «Mi plan» | Must |
| [RF-MAT-05](#rf-mat-05) | Horario como lista textual | Must |
| [RF-MAT-06](#rf-mat-06) | Anuncio de cambios del plan | Must |
| [RF-MAT-07](#rf-mat-07) | Elegir sección del curso | Should |
| [RF-MAT-08](#rf-mat-08) | Reserva temporal de cupo | Must |
| [RF-MAT-09](#rf-mat-09) | Extender la reserva con una acción | Must |
| [RF-MAT-10](#rf-mat-10) | Aviso previo al vencimiento de la reserva | Must |
| [RF-MAT-11](#rf-mat-11) | Liberar cupo al quitar | Must |
| [RF-MAT-12](#rf-mat-12) | Ir a la revisión | Must |

<a id="rf-mat-01"></a>
### RF-MAT-01 · Agregar curso al plan

| Campo | Valor |
|---|---|
| ID | **RF-MAT-01** |
| Nombre | Agregar curso al plan |
| Descripción | El sistema deberá agregar un curso al plan de matrícula con un único control «Agregar». |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Operación central de la matrícula. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; GUI A04 |
| Criterio de aceptación | Dado un curso con cupo, cuando se activa «Agregar», entonces aparece en «Mi plan». No se requiere arrastrar ni ningún gesto. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.5.1 Gestos del puntero (A)](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html); [2.5.7 Movimientos de arrastre (AA)](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-02"></a>
### RF-MAT-02 · Quitar curso del plan

| Campo | Valor |
|---|---|
| ID | **RF-MAT-02** |
| Nombre | Quitar curso del plan |
| Descripción | El sistema deberá quitar un curso del plan con un único control «Quitar» por curso. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Corrección de errores de selección. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Dado un plan con 3 cursos, cuando se activa «Quitar» en uno, entonces quedan 2 y los créditos se recalculan. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-03"></a>
### RF-MAT-03 · Deshacer quitar

| Campo | Valor |
|---|---|
| ID | **RF-MAT-03** |
| Nombre | Deshacer quitar |
| Descripción | El sistema deberá ofrecer «Deshacer» después de quitar un curso, disponible hasta que el estudiante realice otra acción o salga de «Mi plan». |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Un error de activación con pulsador no debe costar el curso (y su cupo). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) |
| Criterio de aceptación | Dado un curso recién quitado, cuando se activa «Deshacer» incluso 60 s después, entonces el curso vuelve al plan. El control no desaparece por tiempo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-08](02-requisitos-funcionales.md#rf-mat-08) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html); [3.3.4 Prevención de errores (legales, financieros, datos) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-04"></a>
### RF-MAT-04 · Resumen de «Mi plan»

| Campo | Valor |
|---|---|
| ID | **RF-MAT-04** |
| Nombre | Resumen de «Mi plan» |
| Descripción | El sistema deberá mostrar «Mi plan» con los cursos elegidos, los créditos de cada uno y el total de créditos. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Visibilidad del estado antes de confirmar. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con 4 cursos de 3, 4, 4 y 2 créditos el total mostrado es 13 (prueba con 3 combinaciones). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-05"></a>
### RF-MAT-05 · Horario como lista textual

| Campo | Valor |
|---|---|
| ID | **RF-MAT-05** |
| Nombre | Horario como lista textual |
| Descripción | El sistema deberá presentar el horario del plan como lista textual ordenada por día y hora de inicio. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Las grillas de calendario fallan con barrido y lector de pantalla [I]; el texto es la vía universal. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §(c) riesgo 7 [I]; VIS |
| Criterio de aceptación | Con 4 cursos, la lista contiene todas las sesiones, ordenadas de lunes a sábado y por hora ascendente. Si existe grilla visual, es complementaria. |
| Verificación | Prueba + Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.3.1 Información y relaciones (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-06"></a>
### RF-MAT-06 · Anuncio de cambios del plan

| Campo | Valor |
|---|---|
| ID | **RF-MAT-06** |
| Nombre | Anuncio de cambios del plan |
| Descripción | El sistema deberá anunciar en una región de estado, tras agregar o quitar un curso, el nombre del curso y el total de cursos y créditos del plan. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Confirma la acción sin obligar a revisar la pantalla. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) |
| Criterio de aceptación | Tras agregar un curso, la región aria-live contiene el mensaje en ≤ 1 s (verificado con NVDA). |
| Verificación | Demostración + Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [4.1.3 Mensajes de estado (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-07"></a>
### RF-MAT-07 · Elegir sección del curso

| Campo | Valor |
|---|---|
| ID | **RF-MAT-07** |
| Nombre | Elegir sección del curso |
| Descripción | El sistema deberá permitir elegir una sección cuando un curso ofrece varias, mostrando el horario de cada una antes de elegir. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Resuelve cruces sin quitar el curso. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Dado un curso con secciones A y B, ambos horarios son visibles; al elegir A se agrega con el horario de A. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-08"></a>
### RF-MAT-08 · Reserva temporal de cupo

| Campo | Valor |
|---|---|
| ID | **RF-MAT-08** |
| Nombre | Reserva temporal de cupo |
| Descripción | El sistema deberá reservar el cupo de un curso agregado al plan durante 30 minutos contados desde la última acción del estudiante. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Es el núcleo de la visión: no perder cupo por ser más lento. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Dado un curso con 1 cupo, cuando el estudiante A lo agrega, entonces el estudiante ficticio B ve «Sin cupos» durante la reserva; tras 30 min sin acción (reloj simulado) el cupo se libera. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente; Confirmación del docente o de la universidad, pendiente |
| Origen del umbral | SUPUESTO: 30 min; la política real de reserva la define la universidad (preguntar). |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo). R1: reserva simulada en el cliente con datos ficticios; sin concurrencia real entre estudiantes (la competencia simulada es R2). |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-09"></a>
### RF-MAT-09 · Extender la reserva con una acción

| Campo | Valor |
|---|---|
| ID | **RF-MAT-09** |
| Nombre | Extender la reserva con una acción |
| Descripción | El sistema deberá permitir extender la reserva de cupo con una única activación, al menos 10 veces consecutivas. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. WCAG 2.2.1 exige ≥ 10 extensiones; evita perder el cupo por fatiga. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [L]; VIS |
| Criterio de aceptación | Dado el aviso de vencimiento, cuando se activa «Mantener mi reserva», entonces la reserva vuelve a 30 min; se repite 10 veces sin error. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-08](02-requisitos-funcionales.md#rf-mat-08) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-10"></a>
### RF-MAT-10 · Aviso previo al vencimiento de la reserva

| Campo | Valor |
|---|---|
| ID | **RF-MAT-10** |
| Nombre | Aviso previo al vencimiento de la reserva |
| Descripción | El sistema deberá avisar al menos 60 segundos antes del vencimiento de la reserva y mover el foco al aviso. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. WCAG pide ≥ 20 s; con barrido a 2 s el aviso necesita holgura (ver modelo de costo). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [L] |
| Criterio de aceptación | Con la reserva en 60 s, aparece el aviso, el foco está en él y el barrido lo recorre primero. Con barrido a 2 s y 3 opciones, se alcanza «Mantener» antes de vencer en 10 de 10 pruebas. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-09](02-requisitos-funcionales.md#rf-mat-09), [RF-BAR-27](02-requisitos-funcionales.md#rf-bar-27) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 60 s (WCAG 2.2.1 exige ≥ 20 s [L]); validar con pruebas de barrido. |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo). R1: se demuestra con tiempos acelerados (RF-DEM-06). |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-11"></a>
### RF-MAT-11 · Liberar cupo al quitar

| Campo | Valor |
|---|---|
| ID | **RF-MAT-11** |
| Nombre | Liberar cupo al quitar |
| Descripción | El sistema deberá liberar el cupo reservado de inmediato al quitar el curso del plan. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Equidad con otros estudiantes. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Tras «Quitar», el listado muestra un cupo más en ≤ 1 s. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-08](02-requisitos-funcionales.md#rf-mat-08) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-mat-12"></a>
### RF-MAT-12 · Ir a la revisión

| Campo | Valor |
|---|---|
| ID | **RF-MAT-12** |
| Nombre | Ir a la revisión |
| Descripción | El sistema deberá ofrecer un único control «Revisar y confirmar», habilitado solo si el plan no tiene errores bloqueantes. |
| Módulo | Selección de cursos y plan de matrícula |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Evita avanzar con un plan inválido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con un cruce de horario el control está deshabilitado y explica el motivo en texto; con plan válido lleva a la revisión. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VAL-01](02-requisitos-funcionales.md#rf-val-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |


<a id="val"></a>
## VAL · Validación de horarios, cupos y reglas

Reglas de negocio ficticias que impiden planes inválidos y explican por qué.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-VAL-01](#rf-val-01) | Detectar cruces de horario | Must |
| [RF-VAL-02](#rf-val-02) | Mensaje de cruce explicativo | Must |
| [RF-VAL-03](#rf-val-03) | Alternativas ante un cruce | Should |
| [RF-VAL-04](#rf-val-04) | Impedir cursos sin cupo | Must |
| [RF-VAL-05](#rf-val-05) | Validar prerrequisitos | Should |
| [RF-VAL-06](#rf-val-06) | Límite máximo de créditos | Should |
| [RF-VAL-07](#rf-val-07) | Advertencia de créditos mínimos | Could |
| [RF-VAL-08](#rf-val-08) | Evitar duplicados | Should |
| [RF-VAL-09](#rf-val-09) | Validación inmediata | Must |
| [RF-VAL-10](#rf-val-10) | Revalidación final | Must |

<a id="rf-val-01"></a>
### RF-VAL-01 · Detectar cruces de horario

| Campo | Valor |
|---|---|
| ID | **RF-VAL-01** |
| Nombre | Detectar cruces de horario |
| Descripción | El sistema deberá detectar al agregar un curso toda sesión que se solape con una sesión de otro curso del plan. |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Un plan con cruces es inválido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Dos sesiones del mismo día se solapan si inicio_A < fin_B e inicio_B < fin_A. Casos: 08–10 vs 09–11 detecta; 08–10 vs 10–12 no; mismo horario en días distintos no; ≥ 12 casos de borde pasan. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-01](02-requisitos-funcionales.md#rf-mat-01) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-02"></a>
### RF-VAL-02 · Mensaje de cruce explicativo

| Campo | Valor |
|---|---|
| ID | **RF-VAL-02** |
| Nombre | Mensaje de cruce explicativo |
| Descripción | El sistema deberá nombrar, ante un cruce, ambos cursos, el día y la franja en conflicto. |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Corrección guiada sin tener que deducir el conflicto. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) |
| Criterio de aceptación | Dado un cruce, el mensaje contiene 2 nombres de curso, 1 día y 1 franja horaria exactos (prueba con 3 casos). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.1 Identificación de errores (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html); [3.3.3 Sugerencias ante errores (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-03"></a>
### RF-VAL-03 · Alternativas ante un cruce

| Campo | Valor |
|---|---|
| ID | **RF-VAL-03** |
| Nombre | Alternativas ante un cruce |
| Descripción | El sistema deberá ofrecer, ante un cruce, las acciones «Elegir otra sección» (si existe) y «No agregar». |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. La alternativa guía la corrección. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) |
| Criterio de aceptación | Con sección alternativa disponible se ofrecen ambas acciones; sin ella solo «No agregar». |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-07](02-requisitos-funcionales.md#rf-mat-07) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.3 Sugerencias ante errores (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-04"></a>
### RF-VAL-04 · Impedir cursos sin cupo

| Campo | Valor |
|---|---|
| ID | **RF-VAL-04** |
| Nombre | Impedir cursos sin cupo |
| Descripción | El sistema deberá impedir agregar un curso sin cupos disponibles e informar «Sin cupos». |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Integridad de la matrícula. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Dado un curso con 0 cupos, «Agregar» está deshabilitado o muestra el mensaje; el plan no cambia. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-08](02-requisitos-funcionales.md#rf-mat-08) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-05"></a>
### RF-VAL-05 · Validar prerrequisitos

| Campo | Valor |
|---|---|
| ID | **RF-VAL-05** |
| Nombre | Validar prerrequisitos |
| Descripción | El sistema deberá impedir agregar un curso cuyos prerrequisitos no figuran aprobados en el historial ficticio del estudiante. |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Regla académica típica. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; supuesto de negocio ficticio |
| Criterio de aceptación | Dado un curso con prerrequisito no aprobado, el sistema informa cuál falta y no lo agrega. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-06"></a>
### RF-VAL-06 · Límite máximo de créditos

| Campo | Valor |
|---|---|
| ID | **RF-VAL-06** |
| Nombre | Límite máximo de créditos |
| Descripción | El sistema deberá impedir confirmar un plan que supere 22 créditos. |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Regla académica ficticia. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Con un plan de 23 créditos el control de revisión está deshabilitado con motivo en texto; con 22 está habilitado. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO ficticio: 22 créditos (la UNCP real puede diferir). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-07"></a>
### RF-VAL-07 · Advertencia de créditos mínimos

| Campo | Valor |
|---|---|
| ID | **RF-VAL-07** |
| Nombre | Advertencia de créditos mínimos |
| Descripción | El sistema deberá advertir, sin bloquear, cuando el plan tenga menos de 12 créditos. |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Aviso informativo. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Con 10 créditos aparece la advertencia y se puede continuar. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO ficticio: 12 créditos. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-08"></a>
### RF-VAL-08 · Evitar duplicados

| Campo | Valor |
|---|---|
| ID | **RF-VAL-08** |
| Nombre | Evitar duplicados |
| Descripción | El sistema deberá impedir agregar un curso que ya está en el plan. |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita errores de doble activación. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Al activar «Agregar» dos veces sobre el mismo curso, el plan contiene una sola entrada. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-09"></a>
### RF-VAL-09 · Validación inmediata

| Campo | Valor |
|---|---|
| ID | **RF-VAL-09** |
| Nombre | Validación inmediata |
| Descripción | El sistema deberá ejecutar las validaciones de cruce, cupo, prerrequisitos y duplicados en el momento de agregar el curso. |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Un error al final costaría todo el recorrido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Para cada regla, la respuesta aparece en ≤ 1 s tras activar «Agregar». |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VAL-01](02-requisitos-funcionales.md#rf-val-01), [RF-VAL-04](02-requisitos-funcionales.md#rf-val-04) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-val-10"></a>
### RF-VAL-10 · Revalidación final

| Campo | Valor |
|---|---|
| ID | **RF-VAL-10** |
| Nombre | Revalidación final |
| Descripción | El sistema deberá revalidar cupos y cruces del plan completo al activar «Confirmar matrícula». |
| Módulo | Validación de horarios, cupos y reglas |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Los datos pueden cambiar entre la selección y la confirmación. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Dado un cupo que pasó a 0 tras expirar su reserva, al confirmar se informa qué curso falló y no se registra la matrícula parcial. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-CNF-02](02-requisitos-funcionales.md#rf-cnf-02) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |


<a id="cnf"></a>
## CNF · Confirmación y comprobante

Revisión previa, confirmación explícita y comprobante.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-CNF-01](#rf-cnf-01) | Pantalla de revisión previa | Must |
| [RF-CNF-02](#rf-cnf-02) | Confirmación explícita | Must |
| [RF-CNF-03](#rf-cnf-03) | Foco inicial seguro | Must |
| [RF-CNF-04](#rf-cnf-04) | Volver a editar sin pérdida | Must |
| [RF-CNF-05](#rf-cnf-05) | Una sola pantalla de confirmación | Should |
| [RF-CNF-06](#rf-cnf-06) | Comprobante en pantalla | Must |
| [RF-CNF-07](#rf-cnf-07) | Éxito anunciado | Must |
| [RF-CNF-08](#rf-cnf-08) | Vista de impresión | Should |
| [RF-CNF-09](#rf-cnf-09) | Comprobante en PDF accesible | Could |
| [RF-CNF-10](#rf-cnf-10) | Una sola matrícula por confirmación | Must |
| [RF-CNF-11](#rf-cnf-11) | Estado visible en el panel | Should |
| [RF-CNF-12](#rf-cnf-12) | Foco al comprobante | Must |

<a id="rf-cnf-01"></a>
### RF-CNF-01 · Pantalla de revisión previa

| Campo | Valor |
|---|---|
| ID | **RF-CNF-01** |
| Nombre | Pantalla de revisión previa |
| Descripción | El sistema deberá mostrar antes de registrar la matrícula una pantalla de revisión con cursos, secciones, horarios y créditos totales. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Prevención de errores en datos enviados (3.3.4). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html); VIS |
| Criterio de aceptación | Para un plan de 4 cursos la revisión muestra 4 cursos con sección y horario y el total de créditos, idénticos a «Mi plan». |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.4 Prevención de errores (legales, financieros, datos) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-02"></a>
### RF-CNF-02 · Confirmación explícita

| Campo | Valor |
|---|---|
| ID | **RF-CNF-02** |
| Nombre | Confirmación explícita |
| Descripción | El sistema deberá registrar la matrícula solo cuando se activa el botón «Confirmar matrícula». |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Evita matrículas por activación accidental. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) |
| Criterio de aceptación | Ni Enter en otro control, ni el paso del tiempo, ni la navegación registran la matrícula (prueba de 5 eventos alternativos). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.4 Prevención de errores (legales, financieros, datos) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-03"></a>
### RF-CNF-03 · Foco inicial seguro

| Campo | Valor |
|---|---|
| ID | **RF-CNF-03** |
| Nombre | Foco inicial seguro |
| Descripción | El sistema no deberá colocar el foco inicial de la pantalla de revisión sobre «Confirmar matrícula» y deberá colocarlo en su encabezado. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Una pulsación accidental al llegar no debe confirmar. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Al abrir la revisión, document.activeElement es el encabezado de la pantalla. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-CNF-02](02-requisitos-funcionales.md#rf-cnf-02) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.4.3 Orden del foco (A)](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-04"></a>
### RF-CNF-04 · Volver a editar sin pérdida

| Campo | Valor |
|---|---|
| ID | **RF-CNF-04** |
| Nombre | Volver a editar sin pérdida |
| Descripción | El sistema deberá permitir volver desde la revisión a «Mi plan» con el plan intacto mediante «Editar plan». |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Corrección sin repetir trabajo. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Tras «Editar plan», los cursos y secciones coinciden 100% con los de la revisión. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-05"></a>
### RF-CNF-05 · Una sola pantalla de confirmación

| Campo | Valor |
|---|---|
| ID | **RF-CNF-05** |
| Nombre | Una sola pantalla de confirmación |
| Descripción | El sistema no deberá encadenar diálogos de confirmación adicionales después de «Confirmar matrícula». |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Cada diálogo extra cuesta activaciones (conflicto C-08). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | modelo de costo; VIS |
| Criterio de aceptación | Desde «Confirmar matrícula» hasta el comprobante hay 0 diálogos de confirmación intermedios. |
| Verificación | Inspección + Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-06"></a>
### RF-CNF-06 · Comprobante en pantalla

| Campo | Valor |
|---|---|
| ID | **RF-CNF-06** |
| Nombre | Comprobante en pantalla |
| Descripción | El sistema deberá mostrar un comprobante con código único, fecha y hora, estudiante ficticio, cursos con sección y horario, y créditos totales. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Evidencia de la matrícula. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; GUI PF-06 |
| Criterio de aceptación | En 100 matrículas de prueba los códigos son únicos y los datos del comprobante coinciden 100% con la revisión. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-07"></a>
### RF-CNF-07 · Éxito anunciado

| Campo | Valor |
|---|---|
| ID | **RF-CNF-07** |
| Nombre | Éxito anunciado |
| Descripción | El sistema deberá anunciar el éxito de la matrícula en una región de estado. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Orientación del usuario tras el cambio de vista. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) |
| Criterio de aceptación | Tras confirmar, una región aria-live contiene «Matrícula confirmada» en ≤ 1 s. |
| Verificación | Prueba + Demostración. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [4.1.3 Mensajes de estado (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-08"></a>
### RF-CNF-08 · Vista de impresión

| Campo | Valor |
|---|---|
| ID | **RF-CNF-08** |
| Nombre | Vista de impresión |
| Descripción | El sistema deberá ofrecer una vista de impresión del comprobante con texto de al menos 12 pt y sin elementos de navegación. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Entregable físico del grupo (GUI R10). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | GUI R10 |
| Criterio de aceptación | En la vista previa de impresión de Chrome solo aparece el comprobante, con texto ≥ 12 pt. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-09"></a>
### RF-CNF-09 · Comprobante en PDF accesible

| Campo | Valor |
|---|---|
| ID | **RF-CNF-09** |
| Nombre | Comprobante en PDF accesible |
| Descripción | El sistema deberá permitir descargar el comprobante en PDF etiquetado. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Mejora; depende de la tecnología elegida. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | El PDF no arroja errores en un verificador de PDF accesible (p. ej. PAC). |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-10"></a>
### RF-CNF-10 · Una sola matrícula por confirmación

| Campo | Valor |
|---|---|
| ID | **RF-CNF-10** |
| Nombre | Una sola matrícula por confirmación |
| Descripción | El sistema deberá registrar una única matrícula aunque el botón «Confirmar matrícula» se active varias veces en menos de 2 segundos. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Pulsaciones involuntarias o repetidas (temblor, rebote). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; INV §(c) riesgo 4 [I] |
| Criterio de aceptación | 10 activaciones en 2 s producen exactamente 1 matrícula y 1 comprobante. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-11"></a>
### RF-CNF-11 · Estado visible en el panel

| Campo | Valor |
|---|---|
| ID | **RF-CNF-11** |
| Nombre | Estado visible en el panel |
| Descripción | El sistema deberá mostrar en el panel principal el estado «Matrícula confirmada» con enlace al comprobante cuando exista una matrícula. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Orientación del estudiante al volver. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Tras confirmar y reingresar, el panel muestra el estado y el enlace abre el comprobante. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-cnf-12"></a>
### RF-CNF-12 · Foco al comprobante

| Campo | Valor |
|---|---|
| ID | **RF-CNF-12** |
| Nombre | Foco al comprobante |
| Descripción | El sistema deberá mover el foco al encabezado del comprobante tras confirmar. |
| Módulo | Confirmación y comprobante |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Orientación; evita foco perdido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Tras confirmar, document.activeElement es el encabezado del comprobante. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-CNF-06](02-requisitos-funcionales.md#rf-cnf-06) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.4.3 Orden del foco (A)](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |


<a id="bor"></a>
## BOR · Borrador y sesión extensible

Que lentitud o fatiga no cuesten el trabajo hecho ni el acceso.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-BOR-01](#rf-bor-01) | Autoguardado del plan | Must |
| [RF-BOR-02](#rf-bor-02) | Indicador de guardado | Should |
| [RF-BOR-03](#rf-bor-03) | Continuar la matrícula al ingresar | Must |
| [RF-BOR-04](#rf-bor-04) | Restaurar tras expirar la sesión | Must |
| [RF-BOR-05](#rf-bor-05) | Aviso antes de expirar la sesión | Must |
| [RF-BOR-06](#rf-bor-06) | Extensión de sesión repetible | Must |
| [RF-BOR-07](#rf-bor-07) | Inactividad mínima de 30 minutos | Should |
| [RF-BOR-08](#rf-bor-08) | Guardar y salir | Should |
| [RF-BOR-09](#rf-bor-09) | Descartar borrador con confirmación | Should |
| [RF-BOR-10](#rf-bor-10) | Revalidar borrador restaurado | Should |

<a id="rf-bor-01"></a>
### RF-BOR-01 · Autoguardado del plan

| Campo | Valor |
|---|---|
| ID | **RF-BOR-01** |
| Nombre | Autoguardado del plan |
| Descripción | El sistema deberá guardar automáticamente el plan tras cada acción de agregar o quitar un curso. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Núcleo de «no perder el trabajo». |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; INV §1 [I] |
| Criterio de aceptación | Dado un plan de 3 cursos, al recargar la página inmediatamente después de agregar el tercero, el plan conserva los 3 cursos (20 repeticiones, 0 pérdidas). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.7 Entrada redundante (A)](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo). R1: el borrador se guarda en el navegador del dispositivo (sin backend). |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-02"></a>
### RF-BOR-02 · Indicador de guardado

| Campo | Valor |
|---|---|
| ID | **RF-BOR-02** |
| Nombre | Indicador de guardado |
| Descripción | El sistema deberá mostrar en texto el estado de guardado («Guardado a las HH:MM») en una región de estado educada. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Tranquiliza sin exigir acción. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) |
| Criterio de aceptación | Tras cada guardado el texto se actualiza en ≤ 1 s y no interrumpe la lectura. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [4.1.3 Mensajes de estado (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-03"></a>
### RF-BOR-03 · Continuar la matrícula al ingresar

| Campo | Valor |
|---|---|
| ID | **RF-BOR-03** |
| Nombre | Continuar la matrícula al ingresar |
| Descripción | El sistema deberá ofrecer «Continuar mi matrícula» como primera acción del panel cuando existe un borrador. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Reduce activaciones al retomar. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con borrador, la primera acción del panel es «Continuar mi matrícula» y abre «Mi plan» con el borrador. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BOR-01](02-requisitos-funcionales.md#rf-bor-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-04"></a>
### RF-BOR-04 · Restaurar tras expirar la sesión

| Campo | Valor |
|---|---|
| ID | **RF-BOR-04** |
| Nombre | Restaurar tras expirar la sesión |
| Descripción | El sistema deberá restaurar el borrador completo cuando el estudiante vuelve a ingresar tras expirar su sesión. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. La expiración no debe costar el trabajo. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [L] |
| Criterio de aceptación | Tras forzar la expiración, el reingreso recupera el 100% de cursos y secciones. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BOR-01](02-requisitos-funcionales.md#rf-bor-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-05"></a>
### RF-BOR-05 · Aviso antes de expirar la sesión

| Campo | Valor |
|---|---|
| ID | **RF-BOR-05** |
| Nombre | Aviso antes de expirar la sesión |
| Descripción | El sistema deberá avisar con al menos 60 segundos de anticipación la expiración de la sesión por inactividad. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. WCAG 2.2.1 exige ≥ 20 s [L]; con barrido se requiere holgura. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [L] |
| Criterio de aceptación | Con la sesión a 60 s del límite aparece el aviso y el foco se mueve a él. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 60 s (mínimo WCAG 20 s [L]). |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog). R2. En R1 no hay expiración de sesión por inactividad; la única cuenta regresiva es la reserva de cupo (RF-MAT-09, RF-MAT-10). |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-06"></a>
### RF-BOR-06 · Extensión de sesión repetible

| Campo | Valor |
|---|---|
| ID | **RF-BOR-06** |
| Nombre | Extensión de sesión repetible |
| Descripción | El sistema deberá permitir extender la sesión con una única activación, al menos 10 veces consecutivas. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito de 2.2.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [L] |
| Criterio de aceptación | Con el aviso visible, una activación de «Seguir conectado» reinicia el tiempo; se repite 10 veces sin error ni cierre de sesión. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | [RF-BOR-05](02-requisitos-funcionales.md#rf-bor-05) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-07"></a>
### RF-BOR-07 · Inactividad mínima de 30 minutos

| Campo | Valor |
|---|---|
| ID | **RF-BOR-07** |
| Nombre | Inactividad mínima de 30 minutos |
| Descripción | El sistema no deberá expirar la sesión por inactividad antes de 30 minutos. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Fatiga y barrido lento hacen normales pausas largas [I]. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; INV §1 [I] |
| Criterio de aceptación | Con reloj simulado, la sesión sigue activa a los 29 min y avisa a partir del minuto 29. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente |
| Origen del umbral | SUPUESTO: 30 min; conflicto C-04 con seguridad. |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-08"></a>
### RF-BOR-08 · Guardar y salir

| Campo | Valor |
|---|---|
| ID | **RF-BOR-08** |
| Nombre | Guardar y salir |
| Descripción | El sistema deberá ofrecer «Guardar y salir» que guarda el borrador y cierra la sesión con una sola activación. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Permite pausar por fatiga sin riesgo. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Al activarlo se guarda, se cierra sesión y al reingresar se ofrece continuar. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BOR-01](02-requisitos-funcionales.md#rf-bor-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-09"></a>
### RF-BOR-09 · Descartar borrador con confirmación

| Campo | Valor |
|---|---|
| ID | **RF-BOR-09** |
| Nombre | Descartar borrador con confirmación |
| Descripción | El sistema deberá descartar el borrador solo después de una confirmación explícita. |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Acción destructiva (3.3.4). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) |
| Criterio de aceptación | Sin confirmar, el borrador permanece; confirmado, desaparece. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.4 Prevención de errores (legales, financieros, datos) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bor-10"></a>
### RF-BOR-10 · Revalidar borrador restaurado

| Campo | Valor |
|---|---|
| ID | **RF-BOR-10** |
| Nombre | Revalidar borrador restaurado |
| Descripción | El sistema deberá revalidar un borrador restaurado y listar los cambios ocurridos (cupo agotado, horario modificado). |
| Módulo | Borrador y sesión extensible |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita sorpresas al confirmar. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Dado un curso cuyo cupo llegó a 0, el panel lista ese curso como afectado con el motivo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VAL-10](02-requisitos-funcionales.md#rf-val-10) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="err"></a>
## ERR · Manejo de errores

Identificación, explicación y corrección guiada de errores.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-ERR-01](#rf-err-01) | Error identificado en texto | Must |
| [RF-ERR-02](#rf-err-02) | Mensaje con causa y acción | Must |
| [RF-ERR-03](#rf-err-03) | Resumen de errores | Should |
| [RF-ERR-04](#rf-err-04) | Foco al primer error | Must |
| [RF-ERR-05](#rf-err-05) | Conservar datos ante error | Must |
| [RF-ERR-06](#rf-err-06) | Tipo de mensaje no solo por color | Must |
| [RF-ERR-07](#rf-err-07) | Mensajes persistentes | Must |
| [RF-ERR-08](#rf-err-08) | Fallas de guardado o conexión | Should |
| [RF-ERR-09](#rf-err-09) | Ruta inexistente | Could |

<a id="rf-err-01"></a>
### RF-ERR-01 · Error identificado en texto

| Campo | Valor |
|---|---|
| ID | **RF-ERR-01** |
| Nombre | Error identificado en texto |
| Descripción | El sistema deberá identificar en texto el elemento en error y describir el error. |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito 3.3.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) |
| Criterio de aceptación | En 100% de los formularios, cada error muestra el nombre del campo y su descripción en texto (inspección). |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.1 Identificación de errores (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-err-02"></a>
### RF-ERR-02 · Mensaje con causa y acción

| Campo | Valor |
|---|---|
| ID | **RF-ERR-02** |
| Nombre | Mensaje con causa y acción |
| Descripción | El sistema deberá redactar cada mensaje de error con la causa y al menos una acción correctiva concreta. |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Corrección guiada. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html); VIS |
| Criterio de aceptación | El 100% de los mensajes del inventario de mensajes contiene causa y acción (revisión por 2 integrantes). |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.3 Sugerencias ante errores (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-err-03"></a>
### RF-ERR-03 · Resumen de errores

| Campo | Valor |
|---|---|
| ID | **RF-ERR-03** |
| Nombre | Resumen de errores |
| Descripción | El sistema deberá mostrar, al enviar un formulario con más de un error, un resumen de errores con enlace a cada campo. |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita buscar cada error con barrido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con 2 errores, el resumen lista 2 y cada enlace mueve el foco a su campo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.1 Identificación de errores (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-err-04"></a>
### RF-ERR-04 · Foco al primer error

| Campo | Valor |
|---|---|
| ID | **RF-ERR-04** |
| Nombre | Foco al primer error |
| Descripción | El sistema deberá mover el foco al resumen de errores o, si no existe, al primer campo en error al enviar. |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Orientación inmediata. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Tras enviar con error, el foco está en el resumen o en el primer campo con error. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.1 Identificación de errores (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-err-05"></a>
### RF-ERR-05 · Conservar datos ante error

| Campo | Valor |
|---|---|
| ID | **RF-ERR-05** |
| Nombre | Conservar datos ante error |
| Descripción | El sistema deberá conservar los valores ingresados cuando un envío falla por validación. |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Reescribir cuesta mucho con teclado en pantalla. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; [WCAG 3.3.7](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html) [no releído] |
| Criterio de aceptación | Tras un error, el 100% de los campos conserva su valor. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.7 Entrada redundante (A)](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-err-06"></a>
### RF-ERR-06 · Tipo de mensaje no solo por color

| Campo | Valor |
|---|---|
| ID | **RF-ERR-06** |
| Nombre | Tipo de mensaje no solo por color |
| Descripción | El sistema deberá distinguir error, advertencia e información mediante texto e ícono con nombre accesible además del color. |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito 1.4.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) [no releído] |
| Criterio de aceptación | Con filtro de escala de grises los 3 tipos siguen distinguibles; cada ícono tiene nombre accesible. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.1 Uso del color (A)](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-err-07"></a>
### RF-ERR-07 · Mensajes persistentes

| Campo | Valor |
|---|---|
| ID | **RF-ERR-07** |
| Nombre | Mensajes persistentes |
| Descripción | El sistema no deberá cerrar por tiempo ningún mensaje de error ni de estado que contenga información necesaria para continuar. |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Un usuario lento perdería el mensaje (2.2.1). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [L] |
| Criterio de aceptación | Inventario de mensajes temporales: 0 se descartan automáticamente salvo los puramente decorativos. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-err-08"></a>
### RF-ERR-08 · Fallas de guardado o conexión

| Campo | Valor |
|---|---|
| ID | **RF-ERR-08** |
| Nombre | Fallas de guardado o conexión |
| Descripción | El sistema deberá informar una falla de guardado o de conexión con un mensaje no modal y la acción «Reintentar», sin perder el plan local. |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Continuidad ante red inestable en la sala de exposición. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Simulada una falla de guardado, aparece el mensaje y «Reintentar» guarda; el plan en pantalla no cambia. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-err-09"></a>
### RF-ERR-09 · Ruta inexistente

| Campo | Valor |
|---|---|
| ID | **RF-ERR-09** |
| Nombre | Ruta inexistente |
| Descripción | El sistema deberá mostrar, para una ruta inexistente, una página con enlace «Ir al panel». |
| Módulo | Manejo de errores |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Evita callejones sin salida. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Una URL inexistente muestra la página con el enlace funcional. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="tra"></a>
## TRA · Trámite adicional: solicitud de ajuste razonable

Trámite corto elegido porque la Ley 29973 (art. 38.1) reconoce los ajustes razonables [L en INV §4] y es el trámite que un estudiante con discapacidad motora realmente necesitaría; usa un formulario (selección, texto opcional, revisión) distinto al de matrícula. Es el primer candidato a recorte si falta tiempo.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-TRA-01](#rf-tra-01) | Acceso al trámite | Should |
| [RF-TRA-02](#rf-tra-02) | Tipo de ajuste | Should |
| [RF-TRA-03](#rf-tra-03) | Curso asociado opcional | Should |
| [RF-TRA-04](#rf-tra-04) | Descripción opcional | Should |
| [RF-TRA-05](#rf-tra-05) | Frases predefinidas | Could |
| [RF-TRA-06](#rf-tra-06) | Datos precargados | Should |
| [RF-TRA-07](#rf-tra-07) | Revisión del trámite | Should |
| [RF-TRA-08](#rf-tra-08) | Constancia de recepción | Should |
| [RF-TRA-09](#rf-tra-09) | Borrador del trámite | Should |
| [RF-TRA-10](#rf-tra-10) | Consulta de estado | Could |
| [RF-TRA-11](#rf-tra-11) | Adjuntar documentos | Won't |
| [RF-TRA-12](#rf-tra-12) | Confirmación explícita del trámite | Should |

<a id="rf-tra-01"></a>
### RF-TRA-01 · Acceso al trámite

| Campo | Valor |
|---|---|
| ID | **RF-TRA-01** |
| Nombre | Acceso al trámite |
| Descripción | El sistema deberá ofrecer en el panel principal el acceso «Solicitar ajuste razonable». |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Punto de entrada único. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; Ley 29973 art. 38.1 [L en INV §4] |
| Criterio de aceptación | El acceso existe en el panel y abre el formulario en una activación. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-02"></a>
### RF-TRA-02 · Tipo de ajuste

| Campo | Valor |
|---|---|
| ID | **RF-TRA-02** |
| Nombre | Tipo de ajuste |
| Descripción | El sistema deberá permitir elegir un tipo de ajuste entre al menos 5 opciones visibles de selección única. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Elimina la necesidad de teclear. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Opciones: tiempo adicional en evaluaciones, tecnología de apoyo, cambio de aula u horario, material en formato accesible, otro. Todas visibles, 0 elementos select. |
| Verificación | Prueba + Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Confirmación del docente o de la universidad, pendiente |
| Origen del umbral | SUPUESTO: lista ficticia de tipos; validar con el docente. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-03"></a>
### RF-TRA-03 · Curso asociado opcional

| Campo | Valor |
|---|---|
| ID | **RF-TRA-03** |
| Nombre | Curso asociado opcional |
| Descripción | El sistema deberá permitir asociar la solicitud a un curso matriculado, de forma opcional. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Contexto del ajuste. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Se puede enviar con o sin curso; si se elige, la constancia lo muestra. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-04"></a>
### RF-TRA-04 · Descripción opcional

| Campo | Valor |
|---|---|
| ID | **RF-TRA-04** |
| Nombre | Descripción opcional |
| Descripción | El sistema deberá marcar el campo «Descripción» como opcional, con límite de 300 caracteres y contador visible, y permitir enviar sin completarlo. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. El texto libre es la entrada más costosa con pulsador. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; INV §1 |
| Criterio de aceptación | Sin descripción el envío es posible; el contador cambia al teclear; a 301 caracteres se informa el límite. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-TEC-01](02-requisitos-funcionales.md#rf-tec-01) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 300 caracteres. |
| Trazabilidad | WCAG: [3.3.2 Etiquetas o instrucciones (A)](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-05"></a>
### RF-TRA-05 · Frases predefinidas

| Campo | Valor |
|---|---|
| ID | **RF-TRA-05** |
| Nombre | Frases predefinidas |
| Descripción | El sistema deberá permitir insertar en la descripción una frase predefinida con una sola activación. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Ahorra teclear. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Al activar una frase, se inserta en la descripción; se pueden insertar ≥ 3 frases. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-TRA-04](02-requisitos-funcionales.md#rf-tra-04) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-06"></a>
### RF-TRA-06 · Datos precargados

| Campo | Valor |
|---|---|
| ID | **RF-TRA-06** |
| Nombre | Datos precargados |
| Descripción | El sistema no deberá solicitar de nuevo el nombre, el código ni el ciclo del estudiante en el trámite. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Entrada redundante (3.3.7). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.7](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html) [no releído] |
| Criterio de aceptación | El formulario no contiene campos para esos datos y la constancia los muestra correctos. |
| Verificación | Inspección + Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.7 Entrada redundante (A)](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-07"></a>
### RF-TRA-07 · Revisión del trámite

| Campo | Valor |
|---|---|
| ID | **RF-TRA-07** |
| Nombre | Revisión del trámite |
| Descripción | El sistema deberá mostrar una revisión de la solicitud antes de enviarla. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Prevención de errores en datos enviados (3.3.4). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) |
| Criterio de aceptación | Antes de enviar se ve un resumen con tipo, curso y descripción. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.4 Prevención de errores (legales, financieros, datos) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-08"></a>
### RF-TRA-08 · Constancia de recepción

| Campo | Valor |
|---|---|
| ID | **RF-TRA-08** |
| Nombre | Constancia de recepción |
| Descripción | El sistema deberá mostrar una constancia con número de solicitud, fecha y hora, tipo de ajuste y estado «Recibida». |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evidencia del trámite. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Los 5 datos aparecen y el número es único en 50 envíos de prueba. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-09"></a>
### RF-TRA-09 · Borrador del trámite

| Campo | Valor |
|---|---|
| ID | **RF-TRA-09** |
| Nombre | Borrador del trámite |
| Descripción | El sistema deberá guardar automáticamente la solicitud en curso y restaurarla al volver. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Misma garantía que la matrícula. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Al cerrar a mitad y reingresar, la solicitud se recupera 100%. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BOR-01](02-requisitos-funcionales.md#rf-bor-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-10"></a>
### RF-TRA-10 · Consulta de estado

| Campo | Valor |
|---|---|
| ID | **RF-TRA-10** |
| Nombre | Consulta de estado |
| Descripción | El sistema deberá mostrar una lista de las solicitudes enviadas con su estado. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Seguimiento simulado. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | La lista muestra las solicitudes de la sesión de pruebas con su estado. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-11"></a>
### RF-TRA-11 · Adjuntar documentos

| Campo | Valor |
|---|---|
| ID | **RF-TRA-11** |
| Nombre | Adjuntar documentos |
| Descripción | El sistema deberá permitir adjuntar documentos a la solicitud. |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Won't (esta versión). El diálogo de archivos del sistema es difícil por barrido y voz; se difiere. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Diferido. Si se incluye, debe operarse sin diálogo nativo o con alternativa. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Confirmación del docente o de la universidad, pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tra-12"></a>
### RF-TRA-12 · Confirmación explícita del trámite

| Campo | Valor |
|---|---|
| ID | **RF-TRA-12** |
| Nombre | Confirmación explícita del trámite |
| Descripción | El sistema deberá registrar la solicitud solo cuando se activa el botón «Enviar solicitud». |
| Módulo | Trámite adicional: solicitud de ajuste razonable |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita envíos accidentales. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) |
| Criterio de aceptación | Ni Enter, ni el tiempo, ni la navegación registran la solicitud. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-TRA-07](02-requisitos-funcionales.md#rf-tra-07) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.4 Prevención de errores (legales, financieros, datos) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="bar"></a>
## BAR · Modo de barrido propio

Barrido automático de un solo botón dentro de la web: grupos, resaltado, selección, pausa y salida.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-BAR-01](#rf-bar-01) | Operación completa con un solo botón | Must |
| [RF-BAR-02](#rf-bar-02) | Activar el barrido desde ajustes | Must |
| [RF-BAR-03](#rf-bar-03) | Activar el barrido con un solo pulsador | Must |
| [RF-BAR-04](#rf-bar-04) | Recordar el modo barrido | Should |
| [RF-BAR-05](#rf-bar-05) | Salida siempre disponible | Must |
| [RF-BAR-06](#rf-bar-06) | Salida con la tecla Esc | Should |
| [RF-BAR-07](#rf-bar-07) | Avance automático del cursor | Must |
| [RF-BAR-08](#rf-bar-08) | Intervalo de barrido configurable | Must |
| [RF-BAR-09](#rf-bar-09) | Selección con la tecla | Must |
| [RF-BAR-10](#rf-bar-10) | Tecla de selección configurable | Should |
| [RF-BAR-11](#rf-bar-11) | Barrido en dos niveles | Must |
| [RF-BAR-12](#rf-bar-12) | Cobertura de grupos | Must |
| [RF-BAR-13](#rf-bar-13) | Entrar a un grupo | Must |
| [RF-BAR-14](#rf-bar-14) | Volver al nivel anterior | Must |
| [RF-BAR-15](#rf-bar-15) | Nombre de cada grupo | Should |
| [RF-BAR-16](#rf-bar-16) | Indicador del modo de barrido | Should |
| [RF-BAR-17](#rf-bar-17) | Resaltado del elemento | Must |
| [RF-BAR-18](#rf-bar-18) | Resaltado del grupo distinto del elemento | Must |
| [RF-BAR-19](#rf-bar-19) | Resaltado sin depender del color | Should |
| [RF-BAR-20](#rf-bar-20) | Resaltado con colores forzados | Should |
| [RF-BAR-21](#rf-bar-21) | Cursor siempre visible | Must |
| [RF-BAR-22](#rf-bar-22) | Pausa automática por falta de selección | Must |
| [RF-BAR-23](#rf-bar-23) | Pausa manual | Should |
| [RF-BAR-24](#rf-bar-24) | Reposo tras seleccionar | Must |
| [RF-BAR-25](#rf-bar-25) | Reinicio del cursor en la nueva vista | Must |
| [RF-BAR-26](#rf-bar-26) | Antirrebote | Should |
| [RF-BAR-27](#rf-bar-27) | Diálogos confinados | Must |
| [RF-BAR-28](#rf-bar-28) | Retorno del cursor al cerrar un diálogo | Should |
| [RF-BAR-29](#rf-bar-29) | Tiempo de aceptación | Should |
| [RF-BAR-30](#rf-bar-30) | Foco del navegador sincronizado | Should |
| [RF-BAR-31](#rf-bar-31) | Coexistencia con el teclado físico | Should |
| [RF-BAR-32](#rf-bar-32) | Pausa ante uso del puntero | Should |
| [RF-BAR-33](#rf-bar-33) | Pantalla de práctica y calibración | Should |
| [RF-BAR-34](#rf-bar-34) | Barrido con dos pulsadores | Could |
| [RF-BAR-35](#rf-bar-35) | Señal sonora de avance | Could |
| [RF-BAR-36](#rf-bar-36) | Presets de velocidad | Should |
| [RF-BAR-39](#rf-bar-39) | Pulsador por gesto de cámara | Could (pospuesto, fuera del Release 1) |

<a id="rf-bar-01"></a>
### RF-BAR-01 · Operación completa con un solo botón

| Campo | Valor |
|---|---|
| ID | **RF-BAR-01** |
| Nombre | Operación completa con un solo botón |
| Descripción | El sistema deberá permitir completar ingreso, matrícula de cursos, confirmación y cierre de sesión usando únicamente una entrada de selección discreta (una tecla o un botón). |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Es la misión: ninguna acción obligatoria depende de mouse, gestos, precisión ni velocidad. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; GUI PF-02, PF-06; CON (D4) |
| Criterio de aceptación | Con solo la tecla Espacio: ingresar con cuenta demo, agregar 3 cursos, confirmar, ver comprobante y cerrar sesión, sin otra entrada. 3 ejecuciones consecutivas exitosas. |
| Verificación | Prueba + Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-07](02-requisitos-funcionales.md#rf-bar-07), [RF-BAR-11](02-requisitos-funcionales.md#rf-bar-11), [RF-BAR-09](02-requisitos-funcionales.md#rf-bar-09) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.1 Teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A05 |
| Release | Release 1 (demo). R1: el pulsador se simula con la tecla Espacio (aprobado por alex 2026-12-14). Se declara como limitación; no se probó con hardware. |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-02"></a>
### RF-BAR-02 · Activar el barrido desde ajustes

| Campo | Valor |
|---|---|
| ID | **RF-BAR-02** |
| Nombre | Activar el barrido desde ajustes |
| Descripción | El sistema deberá activar y desactivar el modo barrido con un interruptor «Modo barrido» en el panel de ajustes. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Vía estándar de configuración. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; CON (D5) |
| Criterio de aceptación | Activar el interruptor inicia el barrido en ≤ 1 s; desactivarlo lo detiene y devuelve la navegación estándar. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-03"></a>
### RF-BAR-03 · Activar el barrido con un solo pulsador

| Campo | Valor |
|---|---|
| ID | **RF-BAR-03** |
| Nombre | Activar el barrido con un solo pulsador |
| Descripción | El sistema deberá abrir, en la pantalla de ingreso, el diálogo «¿Activar modo barrido?» ya con el barrido iniciado cuando se pulsa 3 veces la tecla de selección en 3 segundos. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. El usuario P1 no puede abrir ajustes antes de tener barrido (problema del huevo y la gallina). |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; supuesto de diseño |
| Criterio de aceptación | En el ingreso, 3 pulsaciones en ≤ 3 s abren el diálogo y no se ejecuta ninguna otra acción; el diálogo se recorre solo con la tecla. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-07](02-requisitos-funcionales.md#rf-bar-07) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 3 pulsaciones en 3 s; validar contra falsos positivos. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo). R1: la tecla de activación es Espacio. |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-04"></a>
### RF-BAR-04 · Recordar el modo barrido

| Campo | Valor |
|---|---|
| ID | **RF-BAR-04** |
| Nombre | Recordar el modo barrido |
| Descripción | El sistema deberá recordar en el dispositivo el estado del modo barrido y reactivarlo al cargar el ingreso. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita repetir BAR-03 en cada visita. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Con el barrido activo, al recargar el navegador el barrido inicia sin intervención. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-05"></a>
### RF-BAR-05 · Salida siempre disponible

| Campo | Valor |
|---|---|
| ID | **RF-BAR-05** |
| Nombre | Salida siempre disponible |
| Descripción | El sistema deberá incluir en el primer nivel del barrido de toda pantalla la opción «Salir del modo barrido». |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Evita atrapar al usuario (2.1.2). |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; [WCAG 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) [L] |
| Criterio de aceptación | En el 100% de las pantallas del inventario existe la opción y su activación desactiva el barrido en ≤ 1 s. |
| Verificación | Prueba + Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [2.1.2 Sin trampas de teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-06"></a>
### RF-BAR-06 · Salida con la tecla Esc

| Campo | Valor |
|---|---|
| ID | **RF-BAR-06** |
| Nombre | Salida con la tecla Esc |
| Descripción | El sistema deberá desactivar el barrido cuando se pulsa Esc con un teclado físico. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Salida rápida para asistentes y pruebas. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | [WCAG 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) [L] |
| Criterio de aceptación | Con barrido activo, Esc lo desactiva en ≤ 1 s. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [2.1.2 Sin trampas de teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-07"></a>
### RF-BAR-07 · Avance automático del cursor

| Campo | Valor |
|---|---|
| ID | **RF-BAR-07** |
| Nombre | Avance automático del cursor |
| Descripción | El sistema deberá avanzar el cursor de barrido al siguiente elemento del nivel actual cada T segundos y volver al primero tras el último. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Barrido automático con un solo botón. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; INV §3 (Switch Access auto-escaneo con 1 pulsador [L]) |
| Criterio de aceptación | Con 5 elementos y T = 2 s, el cursor recorre los 5 y vuelve al primero; 10 ciclos consecutivos sin saltos. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-08](02-requisitos-funcionales.md#rf-bar-08) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-08"></a>
### RF-BAR-08 · Intervalo de barrido configurable

| Campo | Valor |
|---|---|
| ID | **RF-BAR-08** |
| Nombre | Intervalo de barrido configurable |
| Descripción | El sistema deberá permitir configurar el intervalo T entre 0,5 y 6,0 segundos en pasos de 0,25, con 2,0 s por defecto. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. La velocidad adecuada varía por persona y fatiga. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | INV §(d) pregunta 7; supuesto |
| Criterio de aceptación | Con cada valor límite y el defecto, el intervalo medido en 20 avances difiere ≤ 10% del configurado. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: rango y defecto; validar con pilotos (no hay cifra verificada). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-09"></a>
### RF-BAR-09 · Selección con la tecla

| Campo | Valor |
|---|---|
| ID | **RF-BAR-09** |
| Nombre | Selección con la tecla |
| Descripción | El sistema deberá activar el elemento resaltado cuando se pulsa la tecla de selección. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Núcleo del barrido. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Para cada tipo de control (botón, enlace, radio, casilla, campo de texto) una pulsación lo activa (100% de tipos). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-10"></a>
### RF-BAR-10 · Tecla de selección configurable

| Campo | Valor |
|---|---|
| ID | **RF-BAR-10** |
| Nombre | Tecla de selección configurable |
| Descripción | El sistema deberá permitir elegir como tecla de selección Espacio, Enter o clic primario del mouse. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Muchas interfaces de pulsador emulan teclado o clic [I]. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; INV §3 (Switch Access) [I] |
| Criterio de aceptación | Con cada opción se activa el elemento resaltado. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | [I] Interfaces comerciales emulan Espacio/Enter/clic; no verificado. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog). R2. En R1 la tecla de selección es fija (Espacio); Enter y clic quedan para R2. |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-11"></a>
### RF-BAR-11 · Barrido en dos niveles

| Campo | Valor |
|---|---|
| ID | **RF-BAR-11** |
| Nombre | Barrido en dos niveles |
| Descripción | El sistema deberá organizar el barrido en dos niveles: grupos y elementos dentro del grupo. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Reduce el tiempo medio de selección frente al barrido lineal (doc. 05, modelo). |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | análisis propio (doc. 05); INV §3 [I] |
| Criterio de aceptación | En pantallas con 24 elementos el tiempo medio calculado de selección baja ≥ 40% frente al lineal (análisis) y se verifica con prueba de 10 selecciones. |
| Verificación | Análisis + Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-12"></a>
### RF-BAR-12 · Cobertura de grupos

| Campo | Valor |
|---|---|
| ID | **RF-BAR-12** |
| Nombre | Cobertura de grupos |
| Descripción | El sistema deberá asignar cada elemento interactivo de cada pantalla a exactamente un grupo de barrido. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Elementos huérfanos serían inalcanzables. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; [WCAG 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) |
| Criterio de aceptación | Una auditoría automática en todas las pantallas arroja 0 elementos sin grupo y 0 en más de un grupo. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-13"></a>
### RF-BAR-13 · Entrar a un grupo

| Campo | Valor |
|---|---|
| ID | **RF-BAR-13** |
| Nombre | Entrar a un grupo |
| Descripción | El sistema deberá iniciar el barrido de los elementos del grupo cuando se selecciona un grupo. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Define el segundo nivel. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Al seleccionar un grupo, el cursor pasa a su primer elemento tras el tiempo de reposo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-11](02-requisitos-funcionales.md#rf-bar-11) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-14"></a>
### RF-BAR-14 · Volver al nivel anterior

| Campo | Valor |
|---|---|
| ID | **RF-BAR-14** |
| Nombre | Volver al nivel anterior |
| Descripción | El sistema deberá incluir como último elemento de cada grupo la opción «Volver». |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Permite corregir una selección de grupo. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | En el 100% de los grupos existe «Volver» y regresa al primer nivel. |
| Verificación | Prueba + Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-13](02-requisitos-funcionales.md#rf-bar-13) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-15"></a>
### RF-BAR-15 · Nombre de cada grupo

| Campo | Valor |
|---|---|
| ID | **RF-BAR-15** |
| Nombre | Nombre de cada grupo |
| Descripción | El sistema deberá mostrar el nombre visible de cada grupo y exponerlo como nombre accesible. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Orientación y compatibilidad con TA. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | [WCAG 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) [no releído] |
| Criterio de aceptación | Cada grupo muestra una etiqueta de texto y tiene aria-label coincidente. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.5.3 Etiqueta en el nombre (A)](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html); [4.1.2 Nombre, función, valor (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-16"></a>
### RF-BAR-16 · Indicador del modo de barrido

| Campo | Valor |
|---|---|
| ID | **RF-BAR-16** |
| Nombre | Indicador del modo de barrido |
| Descripción | El sistema deberá mostrar mientras el barrido esté activo un indicador de texto con el estado «Barrido activo» o «Barrido en pausa». |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita confusión sobre el estado. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | El indicador está visible en el 100% de pantallas con barrido activo y cambia con la pausa. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-17"></a>
### RF-BAR-17 · Resaltado del elemento

| Campo | Valor |
|---|---|
| ID | **RF-BAR-17** |
| Nombre | Resaltado del elemento |
| Descripción | El sistema deberá resaltar el elemento actual con un contorno sólido de al menos 4 px y contraste mínimo de 3:1 con los colores adyacentes. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Visibilidad con baja visión o fatiga (2.4.7, 1.4.11). |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) [L]; [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| Criterio de aceptación | Medición del contorno ≥ 4 px y contraste ≥ 3:1 en 10 combinaciones de fondo del sistema de diseño. |
| Verificación | Prueba + Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | SUPUESTO: 4 px; 3:1 proviene de WCAG 1.4.11 [no releído]; el responsable de diseño inclusivo definirá. |
| Trazabilidad | WCAG: [2.4.7 Foco visible (AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html); [1.4.11 Contraste no textual (AA)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-18"></a>
### RF-BAR-18 · Resaltado del grupo distinto del elemento

| Campo | Valor |
|---|---|
| ID | **RF-BAR-18** |
| Nombre | Resaltado del grupo distinto del elemento |
| Descripción | El sistema deberá resaltar el grupo actual con un borde discontinuo y una etiqueta con su nombre, distinto del resaltado de elemento. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. El usuario debe saber en qué nivel está. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | En nivel 1 se resalta el contenedor del grupo; en nivel 2 solo el elemento; estilos distinguibles en escala de grises. |
| Verificación | Inspección + Demostración. Verifica: responsable de la evaluación WCAG |
| Dependencias | [RF-BAR-17](02-requisitos-funcionales.md#rf-bar-17) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.1 Uso del color (A)](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-19"></a>
### RF-BAR-19 · Resaltado sin depender del color

| Campo | Valor |
|---|---|
| ID | **RF-BAR-19** |
| Nombre | Resaltado sin depender del color |
| Descripción | El sistema deberá distinguir el resaltado mediante grosor y forma además del color. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. 1.4.1. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) [no releído] |
| Criterio de aceptación | En escala de grises el cursor sigue siendo perceptible. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.1 Uso del color (A)](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-20"></a>
### RF-BAR-20 · Resaltado con colores forzados

| Campo | Valor |
|---|---|
| ID | **RF-BAR-20** |
| Nombre | Resaltado con colores forzados |
| Descripción | El sistema deberá mantener visible el resaltado cuando el navegador usa colores forzados (forced-colors). |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Usuarios de temas de alto contraste de Windows. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Con forced-colors: active en las herramientas del navegador, el cursor es visible en el 100% de componentes. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.11 Contraste no textual (AA)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-21"></a>
### RF-BAR-21 · Cursor siempre visible

| Campo | Valor |
|---|---|
| ID | **RF-BAR-21** |
| Nombre | Cursor siempre visible |
| Descripción | El sistema deberá desplazar la vista para que el elemento resaltado quede completo dentro del área visible y no cubierto por otros elementos. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. 2.4.11; el usuario no puede hacer scroll por sí mismo. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; CON (D4 cita 2.4.11) |
| Criterio de aceptación | En 1366×768 y a 320 px de ancho, el 100% de las posiciones del cursor quedan íntegramente visibles y sin ocultar bajo encabezados fijos. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [2.4.11 Foco no oculto (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-22"></a>
### RF-BAR-22 · Pausa automática por falta de selección

| Campo | Valor |
|---|---|
| ID | **RF-BAR-22** |
| Nombre | Pausa automática por falta de selección |
| Descripción | El sistema deberá pausar el barrido tras 3 ciclos completos sin selección y reanudarlo con la siguiente pulsación. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Reduce fatiga y selecciones accidentales. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; INV §1 [I fatiga] |
| Criterio de aceptación | Con 3 ciclos sin pulsar, el indicador pasa a «en pausa»; una pulsación lo reanuda sin activar ningún elemento. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-16](02-requisitos-funcionales.md#rf-bar-16) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 3 ciclos, configurable (AJU-17). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-23"></a>
### RF-BAR-23 · Pausa manual

| Campo | Valor |
|---|---|
| ID | **RF-BAR-23** |
| Nombre | Pausa manual |
| Descripción | El sistema deberá incluir en el primer nivel la opción «Pausar barrido». |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Control del ritmo. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Al seleccionarla el cursor se detiene; una pulsación reanuda. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-24"></a>
### RF-BAR-24 · Reposo tras seleccionar

| Campo | Valor |
|---|---|
| ID | **RF-BAR-24** |
| Nombre | Reposo tras seleccionar |
| Descripción | El sistema deberá mantener el cursor en reposo durante 1 segundo tras activar un elemento o cambiar de pantalla antes de reanudar el barrido. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Orientarse en la nueva vista sin perder la oportunidad de elegir. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Tras activar un elemento, el primer avance ocurre ≥ 1 s después (medición con 10 activaciones). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 1,0 s, configurable (0–3 s). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-25"></a>
### RF-BAR-25 · Reinicio del cursor en la nueva vista

| Campo | Valor |
|---|---|
| ID | **RF-BAR-25** |
| Nombre | Reinicio del cursor en la nueva vista |
| Descripción | El sistema deberá posicionar el cursor en el primer grupo de la nueva vista tras cada cambio de pantalla. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Comportamiento predecible. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | En 10 cambios de pantalla el cursor inicia en el primer grupo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-24](02-requisitos-funcionales.md#rf-bar-24) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-26"></a>
### RF-BAR-26 · Antirrebote

| Campo | Valor |
|---|---|
| ID | **RF-BAR-26** |
| Nombre | Antirrebote |
| Descripción | El sistema deberá ignorar pulsaciones repetidas de la tecla de selección dentro de un intervalo antirrebote de 300 ms. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Temblor o rebote del pulsador. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | INV §1 [I temblor]; supuesto |
| Criterio de aceptación | Dos pulsaciones separadas 150 ms producen 1 activación; separadas 400 ms producen 2. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-CNF-10](02-requisitos-funcionales.md#rf-cnf-10) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 300 ms, configurable (AJU-15). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-27"></a>
### RF-BAR-27 · Diálogos confinados

| Campo | Valor |
|---|---|
| ID | **RF-BAR-27** |
| Nombre | Diálogos confinados |
| Descripción | El sistema deberá limitar el barrido a los elementos de un diálogo mientras está abierto. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Sin trampa de foco y sin errores (2.1.2). |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | [WCAG 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) [L] |
| Criterio de aceptación | Con un diálogo abierto el cursor solo recorre su contenido y siempre incluye «Cancelar» o «Cerrar». |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.2 Sin trampas de teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-28"></a>
### RF-BAR-28 · Retorno del cursor al cerrar un diálogo

| Campo | Valor |
|---|---|
| ID | **RF-BAR-28** |
| Nombre | Retorno del cursor al cerrar un diálogo |
| Descripción | El sistema deberá devolver el cursor al elemento que abrió el diálogo cuando este se cierra. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Continuidad. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Tras cerrar 5 diálogos el cursor está en su elemento invocador. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-27](02-requisitos-funcionales.md#rf-bar-27) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-29"></a>
### RF-BAR-29 · Tiempo de aceptación

| Campo | Valor |
|---|---|
| ID | **RF-BAR-29** |
| Nombre | Tiempo de aceptación |
| Descripción | El sistema deberá exigir mantener pulsada la tecla de selección durante un tiempo configurable entre 0 y 2 segundos antes de activar, con 0 por defecto. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Filtra pulsaciones involuntarias. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | INV §1 [I]; supuesto |
| Criterio de aceptación | Con 1 s configurado, una pulsación de 0,5 s no activa y una de 1,1 s sí. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: rango y defecto. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-30"></a>
### RF-BAR-30 · Foco del navegador sincronizado

| Campo | Valor |
|---|---|
| ID | **RF-BAR-30** |
| Nombre | Foco del navegador sincronizado |
| Descripción | El sistema deberá mover el foco del navegador al elemento resaltado por el barrido. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Los lectores de pantalla y las herramientas siguen el foco. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Con barrido y NVDA activos, document.activeElement coincide con el elemento resaltado en el 100% de las posiciones. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | Decisión de diseño pendiente en F2 (foco real frente a foco virtual). |
| Trazabilidad | WCAG: [4.1.2 Nombre, función, valor (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-31"></a>
### RF-BAR-31 · Coexistencia con el teclado físico

| Campo | Valor |
|---|---|
| ID | **RF-BAR-31** |
| Nombre | Coexistencia con el teclado físico |
| Descripción | El sistema deberá conservar el comportamiento nativo de Tab, Mayús+Tab y flechas con el barrido activo y pausar el avance automático mientras se usan. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Asistentes, instructores y usuarios híbridos. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Con barrido activo, Tab mueve el foco normalmente y el avance se detiene hasta la siguiente pulsación de la tecla de selección. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.1 Teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-32"></a>
### RF-BAR-32 · Pausa ante uso del puntero

| Campo | Valor |
|---|---|
| ID | **RF-BAR-32** |
| Nombre | Pausa ante uso del puntero |
| Descripción | El sistema deberá pausar el barrido cuando se detecta movimiento o clic del mouse o del puntero con la cabeza. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Conflicto con control por cabeza o voz (C-03). |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; INV §3 (puntero de cabeza) |
| Criterio de aceptación | Al mover el mouse o el puntero con la cabeza con barrido activo, este pasa a «en pausa»; al apagar el puntero, el barrido puede seguir. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo). Pasa de R2 a R1 el 15-dic con el puntero con la cabeza (ADR-24). |
| Estado y versión | Propuesto, v0.2 |

<a id="rf-bar-33"></a>
### RF-BAR-33 · Pantalla de práctica y calibración

| Campo | Valor |
|---|---|
| ID | **RF-BAR-33** |
| Nombre | Pantalla de práctica y calibración |
| Descripción | El sistema deberá ofrecer una pantalla «Probar barrido» con cuatro botones de práctica para ajustar la velocidad. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Aprendizaje antes de tareas con consecuencias. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Se puede completar la práctica solo con la tecla y ajustar T desde ella. |
| Verificación | Prueba + Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-08](02-requisitos-funcionales.md#rf-bar-08) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo), parcial. En R1 la calibración del gesto incluye una prueba con contador de pulsaciones; la pantalla «Probar barrido» completa sigue en R2. |
| Estado y versión | Propuesto, v0.2 |

<a id="rf-bar-34"></a>
### RF-BAR-34 · Barrido con dos pulsadores

| Campo | Valor |
|---|---|
| ID | **RF-BAR-34** |
| Nombre | Barrido con dos pulsadores |
| Descripción | El sistema deberá permitir un modo con una tecla de avance y otra de selección. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Perfil secundario; no es el núcleo. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | INV §3 (1 a 5 pulsadores [L]) |
| Criterio de aceptación | Con modo activo, la tecla de avance mueve un elemento y la de selección activa. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-35"></a>
### RF-BAR-35 · Señal sonora de avance

| Campo | Valor |
|---|---|
| ID | **RF-BAR-35** |
| Nombre | Señal sonora de avance |
| Descripción | El sistema deberá emitir un sonido breve en cada avance del cursor cuando la opción esté activa. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Ayuda a quien no mira la pantalla. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Con la opción activa se oye un sonido por avance; desactivada, silencio. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-36"></a>
### RF-BAR-36 · Presets de velocidad

| Campo | Valor |
|---|---|
| ID | **RF-BAR-36** |
| Nombre | Presets de velocidad |
| Descripción | El sistema deberá ofrecer los presets «Lenta» (3,0 s), «Media» (2,0 s) y «Rápida» (1,0 s). |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Configuración rápida. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | supuesto |
| Criterio de aceptación | Cada preset fija T al valor indicado. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-08](02-requisitos-funcionales.md#rf-bar-08) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: valores. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-bar-39"></a>
### RF-BAR-39 · Pulsador por gesto de cámara

| Campo | Valor |
|---|---|
| ID | **RF-BAR-39** |
| Nombre | Pulsador por gesto de cámara |
| Descripción | El sistema deberá aceptar un gesto de la cara calibrado (por ejemplo abrir la boca o levantar las cejas), detectado con la cámara del equipo, como una pulsación equivalente a la tecla Espacio del barrido. |
| Módulo | Modo de barrido propio |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could, pospuesto (alex, 15-dic, 11:55 p. m.): sale del Release 1. El puntero con la cabeza (RF-VOZ-11) cubre el uso sin manos con menos pasos; el código queda en el repositorio sin ofrecerse en la bienvenida ni en Ajustes. Antes: Should. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | Voz Propia (proyecto previo de alex); INV §3; ADR-22 |
| Criterio de aceptación | Con un gesto calibrado y el barrido activo, cada gesto corto (desde 300 ms) produce una sola selección; mantener el gesto 2 s pausa o reanuda la selección por gesto y se avisa; sin rostro a la vista no se dispara nada y se avisa «No veo tu cara»; hablar, parpadear o mirar la pantalla no disparan selecciones. |
| Verificación | Prueba (lógica sin cámara) + Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-01](02-requisitos-funcionales.md#rf-bar-01), [RF-AJU-18](02-requisitos-funcionales.md#rf-aju-18) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 300 ms (elegir), 2 s (pausa) y 6 s (reajuste), con histéresis 0,8/0,4, tomados de Voz Propia; ajustar con una persona usuaria real. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo). Entra el 15-dic por pedido de alex; sin prueba con una persona usuaria real todavía. |
| Estado y versión | Propuesto, v0.2 |


<a id="tec"></a>
## TEC · Teclado en pantalla

Entrada de texto y números sin teclado físico, operable por barrido.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-TEC-01](#rf-tec-01) | Teclado en pantalla por campo | Must |
| [RF-TEC-02](#rf-tec-02) | Disposición según el campo | Must |
| [RF-TEC-03](#rf-tec-03) | Barrido por filas | Must |
| [RF-TEC-04](#rf-tec-04) | Borrar el último carácter | Must |
| [RF-TEC-05](#rf-tec-05) | Limpiar el campo con deshacer | Should |
| [RF-TEC-06](#rf-tec-06) | Vista previa del texto | Should |
| [RF-TEC-07](#rf-tec-07) | Convivencia con la entrada nativa | Must |
| [RF-TEC-08](#rf-tec-08) | Tecla «Listo» | Must |
| [RF-TEC-09](#rf-tec-09) | Mayúsculas y símbolos | Should |
| [RF-TEC-10](#rf-tec-10) | Nombre accesible de las teclas | Must |

<a id="rf-tec-01"></a>
### RF-TEC-01 · Teclado en pantalla por campo

| Campo | Valor |
|---|---|
| ID | **RF-TEC-01** |
| Nombre | Teclado en pantalla por campo |
| Descripción | El sistema deberá ofrecer un control que abre un teclado en pantalla en cada campo de texto o número. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Sin teclado físico no hay forma de ingresar el código. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | En el 100% de los campos de texto existe el control y abre el teclado. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.1 Teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog). R2: sin teclado en pantalla, el ingreso de P1 en la demo usa el botón de cuenta demo. Es la primera inclusión recomendada si sobra tiempo. |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-02"></a>
### RF-TEC-02 · Disposición según el campo

| Campo | Valor |
|---|---|
| ID | **RF-TEC-02** |
| Nombre | Disposición según el campo |
| Descripción | El sistema deberá mostrar una disposición numérica en campos numéricos y una alfanumérica en campos de texto. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Menos teclas, menos barrido. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS; modelo de costo |
| Criterio de aceptación | El campo «Código» muestra teclado numérico; «Descripción», alfanumérico. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-03"></a>
### RF-TEC-03 · Barrido por filas

| Campo | Valor |
|---|---|
| ID | **RF-TEC-03** |
| Nombre | Barrido por filas |
| Descripción | El sistema deberá agrupar las teclas por filas de modo que el primer nivel del barrido recorra filas y el segundo, teclas. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Reduce el tiempo de escritura. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | análisis propio (doc. 05) |
| Criterio de aceptación | Ingresar el código de 8 dígitos de la cuenta demo toma ≤ 2 activaciones por dígito. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-11](02-requisitos-funcionales.md#rf-bar-11) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-04"></a>
### RF-TEC-04 · Borrar el último carácter

| Campo | Valor |
|---|---|
| ID | **RF-TEC-04** |
| Nombre | Borrar el último carácter |
| Descripción | El sistema deberá ofrecer una tecla para borrar el último carácter. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Corrección de errores. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Un carácter se elimina con una activación. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-05"></a>
### RF-TEC-05 · Limpiar el campo con deshacer

| Campo | Valor |
|---|---|
| ID | **RF-TEC-05** |
| Nombre | Limpiar el campo con deshacer |
| Descripción | El sistema deberá ofrecer una tecla para limpiar el campo y una acción «Deshacer». |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita pérdida accidental. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Limpiar vacía el campo y «Deshacer» restaura su contenido. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-06"></a>
### RF-TEC-06 · Vista previa del texto

| Campo | Valor |
|---|---|
| ID | **RF-TEC-06** |
| Nombre | Vista previa del texto |
| Descripción | El sistema deberá mostrar ampliado el texto ingresado dentro del teclado, con opción de ocultarlo en contraseñas. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Verificar sin cambiar de foco. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | El texto se ve ≥ 24 px y en contraseñas se muestra enmascarado con opción de ver. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-AUT-05](02-requisitos-funcionales.md#rf-aut-05) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-07"></a>
### RF-TEC-07 · Convivencia con la entrada nativa

| Campo | Valor |
|---|---|
| ID | **RF-TEC-07** |
| Nombre | Convivencia con la entrada nativa |
| Descripción | El sistema deberá mantener el campo nativo operable con teclado físico, pegado y autocompletado mientras existe el teclado en pantalla. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. 3.3.8; evitar trampas. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | [WCAG 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) [L] |
| Criterio de aceptación | Se puede escribir, pegar y autocompletar en un campo con el teclado en pantalla disponible. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.8 Autenticación accesible (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-08"></a>
### RF-TEC-08 · Tecla «Listo»

| Campo | Valor |
|---|---|
| ID | **RF-TEC-08** |
| Nombre | Tecla «Listo» |
| Descripción | El sistema deberá cerrar el teclado en pantalla con una tecla «Listo» y devolver el cursor al grupo del campo. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Evita quedar dentro del teclado. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Tras «Listo» el teclado se cierra y el cursor está en el campo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.2 Sin trampas de teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-09"></a>
### RF-TEC-09 · Mayúsculas y símbolos

| Campo | Valor |
|---|---|
| ID | **RF-TEC-09** |
| Nombre | Mayúsculas y símbolos |
| Descripción | El sistema deberá permitir alternar mayúsculas, minúsculas y símbolos en el teclado alfanumérico. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Contraseñas y texto. |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | VIS |
| Criterio de aceptación | Se pueden ingresar mayúsculas y los símbolos @ . - _ . |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-tec-10"></a>
### RF-TEC-10 · Nombre accesible de las teclas

| Campo | Valor |
|---|---|
| ID | **RF-TEC-10** |
| Nombre | Nombre accesible de las teclas |
| Descripción | El sistema deberá exponer cada tecla con un nombre accesible que contenga su texto visible. |
| Módulo | Teclado en pantalla |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Voice Access activa por texto visible (2.5.3). |
| Actor o perfil | Estudiante P1 (un pulsador con barrido) |
| Fuente | INV §3 (Voice Access); [WCAG 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) |
| Criterio de aceptación | Para las 40 teclas, el nombre accesible contiene el carácter visible (verificación automática). |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.5.3 Etiqueta en el nombre (A)](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="nav"></a>
## NAV · Navegación por teclado, foco y puntero

Operabilidad por teclado, foco visible y ausencia de gestos.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-NAV-01](#rf-nav-01) | Operación total por teclado | Must |
| [RF-NAV-02](#rf-nav-02) | Sin trampas de teclado | Must |
| [RF-NAV-03](#rf-nav-03) | Foco visible | Must |
| [RF-NAV-04](#rf-nav-04) | Foco no oculto | Must |
| [RF-NAV-05](#rf-nav-05) | Orden de foco lógico | Must |
| [RF-NAV-06](#rf-nav-06) | Enlace de salto visible | Should |
| [RF-NAV-07](#rf-nav-07) | Navegación coherente | Must |
| [RF-NAV-08](#rf-nav-08) | Sin atajos de un solo carácter | Must |
| [RF-NAV-09](#rf-nav-09) | Atajos con modificador | Could |
| [RF-NAV-10](#rf-nav-10) | Gestión del foco al cambiar de vista | Must |
| [RF-NAV-11](#rf-nav-11) | Sin cambio de contexto al enfocar | Must |
| [RF-NAV-12](#rf-nav-12) | Sin cambio de contexto al introducir datos | Must |
| [RF-NAV-13](#rf-nav-13) | Sin gestos complejos | Must |
| [RF-NAV-14](#rf-nav-14) | Sin arrastre | Must |
| [RF-NAV-15](#rf-nav-15) | Cancelación del puntero | Should |
| [RF-NAV-16](#rf-nav-16) | Contenido de hover o foco controlable | Should |
| [RF-NAV-17](#rf-nav-17) | Ayuda en lugar coherente | Should |
| [RF-NAV-18](#rf-nav-18) | Indicador de paso | Should |
| [RF-NAV-19](#rf-nav-19) | Atrás sin pérdida | Should |
| [RF-NAV-20](#rf-nav-20) | Desplazamiento sin manos | Should |

<a id="rf-nav-01"></a>
### RF-NAV-01 · Operación total por teclado

| Campo | Valor |
|---|---|
| ID | **RF-NAV-01** |
| Nombre | Operación total por teclado |
| Descripción | El sistema deberá permitir realizar todas las funciones con teclado. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito 2.1.1 del grupo. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (Distribución Grupos); [WCAG 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) [L por guía] |
| Criterio de aceptación | Se completan matrícula y trámite sin mouse en Chrome (3 ejecuciones). |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.1 Teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-02"></a>
### RF-NAV-02 · Sin trampas de teclado

| Campo | Valor |
|---|---|
| ID | **RF-NAV-02** |
| Nombre | Sin trampas de teclado |
| Descripción | El sistema deberá permitir salir de cualquier elemento o diálogo con las teclas estándar. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito 2.1.2. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) [L] |
| Criterio de aceptación | Recorrido por todas las pantallas: 0 elementos en que no se pueda salir con Tab, Mayús+Tab o Esc. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.2 Sin trampas de teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-03"></a>
### RF-NAV-03 · Foco visible

| Campo | Valor |
|---|---|
| ID | **RF-NAV-03** |
| Nombre | Foco visible |
| Descripción | El sistema deberá mostrar un indicador de foco de al menos 3 px con contraste de 3:1 en todos los elementos enfocables. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito 2.4.7. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) [L]; CON |
| Criterio de aceptación | Medición en 100% de tipos de elementos: contorno ≥ 3 px y contraste ≥ 3:1. |
| Verificación | Prueba + Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes; Responsable de la evaluación WCAG: fichas de requisitos (F02) y matriz de procedimientos (F03), pendientes |
| Origen del umbral | SUPUESTO: 3 px; 3:1 de WCAG 1.4.11 [no releído]; lo fijará el responsable de diseño inclusivo. |
| Trazabilidad | WCAG: [2.4.7 Foco visible (AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html); [1.4.11 Contraste no textual (AA)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-04"></a>
### RF-NAV-04 · Foco no oculto

| Campo | Valor |
|---|---|
| ID | **RF-NAV-04** |
| Nombre | Foco no oculto |
| Descripción | El sistema deberá evitar que encabezados, pies y avisos fijos oculten por completo el elemento enfocado. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. 2.4.11 citado por la consigna. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D4) |
| Criterio de aceptación | Con Tab a través de 3 pantallas, el elemento enfocado siempre queda al menos parcialmente visible (a 320 px también). |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [2.4.11 Foco no oculto (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-05"></a>
### RF-NAV-05 · Orden de foco lógico

| Campo | Valor |
|---|---|
| ID | **RF-NAV-05** |
| Nombre | Orden de foco lógico |
| Descripción | El sistema deberá seguir un orden de foco que coincida con el orden visual y de lectura. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Predictibilidad. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D2) |
| Criterio de aceptación | Recorrer con Tab el 100% de pantallas: el orden coincide con el orden visual (revisión por 2 evaluadores). |
| Verificación | Inspección + Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.4.3 Orden del foco (A)](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html); [1.3.2 Secuencia con significado (A)](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-06"></a>
### RF-NAV-06 · Enlace de salto visible

| Campo | Valor |
|---|---|
| ID | **RF-NAV-06** |
| Nombre | Enlace de salto visible |
| Descripción | El sistema deberá mostrar un enlace «Saltar al contenido» como primer elemento enfocable, visible al recibir foco. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. El 85,7% de los usuarios motores no usó enlaces ocultos [L WebAIM]; por eso también hay grupos de barrido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §1 (WebAIM) [L]; CON (D2) |
| Criterio de aceptación | Al tabular desde la carga, aparece el enlace y salta a «main». |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.4.1 Evitar bloques (A)](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-07"></a>
### RF-NAV-07 · Navegación coherente

| Campo | Valor |
|---|---|
| ID | **RF-NAV-07** |
| Nombre | Navegación coherente |
| Descripción | El sistema deberá presentar el menú principal en el mismo lugar y orden en todas las pantallas. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. 3.2.3. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.2.3](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html) |
| Criterio de aceptación | Comparación de 6 pantallas: mismo orden y posición. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.2.3 Navegación coherente (AA)](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-08"></a>
### RF-NAV-08 · Sin atajos de un solo carácter

| Campo | Valor |
|---|---|
| ID | **RF-NAV-08** |
| Nombre | Sin atajos de un solo carácter |
| Descripción | El sistema no deberá definir atajos de teclado de un solo carácter sin modificador. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. 2.1.4; conflicto con dictado de voz. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.1.4](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html) [no releído] |
| Criterio de aceptación | Inspección: 0 atajos de un carácter. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.4 Atajos de teclas de carácter (A)](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-09"></a>
### RF-NAV-09 · Atajos con modificador

| Campo | Valor |
|---|---|
| ID | **RF-NAV-09** |
| Nombre | Atajos con modificador |
| Descripción | El sistema deberá ofrecer atajos con Alt para ir a Inicio, Mi plan y Ajustes. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Eficiencia para teclado. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Alt+1 abre Inicio, Alt+2 Mi plan, Alt+3 Ajustes sin conflicto con Chrome. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-10"></a>
### RF-NAV-10 · Gestión del foco al cambiar de vista

| Campo | Valor |
|---|---|
| ID | **RF-NAV-10** |
| Nombre | Gestión del foco al cambiar de vista |
| Descripción | El sistema deberá mover el foco al encabezado principal de la nueva vista tras cada cambio de pantalla. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Orientación y evitar foco perdido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | En 10 cambios de vista, el foco está en el h1. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.4.3 Orden del foco (A)](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-11"></a>
### RF-NAV-11 · Sin cambio de contexto al enfocar

| Campo | Valor |
|---|---|
| ID | **RF-NAV-11** |
| Nombre | Sin cambio de contexto al enfocar |
| Descripción | El sistema no deberá cambiar de contexto al recibir el foco un elemento. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. 3.2.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.2.1](https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html) |
| Criterio de aceptación | Tabular por todas las pantallas no dispara cambios de contexto. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.2.1 Al recibir el foco (A)](https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-12"></a>
### RF-NAV-12 · Sin cambio de contexto al introducir datos

| Campo | Valor |
|---|---|
| ID | **RF-NAV-12** |
| Nombre | Sin cambio de contexto al introducir datos |
| Descripción | El sistema no deberá cambiar de contexto al cambiar el valor de un control, salvo advertencia previa. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. 3.2.2. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.2.2](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html) |
| Criterio de aceptación | Cambiar valores no envía formularios ni cambia de pantalla. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.2.2 Al introducir datos (A)](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-13"></a>
### RF-NAV-13 · Sin gestos complejos

| Campo | Valor |
|---|---|
| ID | **RF-NAV-13** |
| Nombre | Sin gestos complejos |
| Descripción | El sistema deberá realizar toda función con un clic o toque simple, sin gestos de trayectoria ni multipunto. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito 2.5.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.5.1](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html) [L] |
| Criterio de aceptación | Inventario de interacciones: 0 requieren gestos; se completan con un solo puntero. |
| Verificación | Inspección + Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.5.1 Gestos del puntero (A)](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-14"></a>
### RF-NAV-14 · Sin arrastre

| Campo | Valor |
|---|---|
| ID | **RF-NAV-14** |
| Nombre | Sin arrastre |
| Descripción | El sistema no deberá requerir arrastrar para ninguna función. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. 2.5.7. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; [WCAG 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) [no releído] |
| Criterio de aceptación | Inventario: 0 funciones con arrastre. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.5.7 Movimientos de arrastre (AA)](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-15"></a>
### RF-NAV-15 · Cancelación del puntero

| Campo | Valor |
|---|---|
| ID | **RF-NAV-15** |
| Nombre | Cancelación del puntero |
| Descripción | El sistema deberá ejecutar las acciones al soltar el puntero y permitir cancelarlas moviéndolo fuera. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. 2.5.2. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.5.2](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html) [no releído] |
| Criterio de aceptación | Presionar y salir del botón cancela la acción. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.5.2 Cancelación del puntero (A)](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-16"></a>
### RF-NAV-16 · Contenido de hover o foco controlable

| Campo | Valor |
|---|---|
| ID | **RF-NAV-16** |
| Nombre | Contenido de hover o foco controlable |
| Descripción | El sistema deberá permitir descartar, mantener y alcanzar con el puntero cualquier contenido que aparece al pasar el mouse o enfocar. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. 1.4.13. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) [no releído] |
| Criterio de aceptación | Cada tooltip se cierra con Esc, no desaparece al mover el mouse sobre él. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.13 Contenido con hover o foco (AA)](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-17"></a>
### RF-NAV-17 · Ayuda en lugar coherente

| Campo | Valor |
|---|---|
| ID | **RF-NAV-17** |
| Nombre | Ayuda en lugar coherente |
| Descripción | El sistema deberá ofrecer el enlace «Ayuda» en la misma posición relativa en todas las pantallas. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. 3.2.6. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.2.6](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html) [no releído] |
| Criterio de aceptación | Misma posición en 6 pantallas. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.2.6 Ayuda coherente (A)](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-18"></a>
### RF-NAV-18 · Indicador de paso

| Campo | Valor |
|---|---|
| ID | **RF-NAV-18** |
| Nombre | Indicador de paso |
| Descripción | El sistema deberá mostrar «Paso N de M» en los flujos de matrícula y trámite. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Reduce desorientación y fatiga. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | En cada pantalla del flujo aparece el paso correcto. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-nav-19"></a>
### RF-NAV-19 · Atrás sin pérdida

| Campo | Valor |
|---|---|
| ID | **RF-NAV-19** |
| Nombre | Atrás sin pérdida |
| Descripción | El sistema deberá conservar el plan al usar el botón Atrás del navegador. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita perder trabajo por una pulsación errónea. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Atrás desde la revisión muestra «Mi plan» con los mismos cursos. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="rf-nav-20"></a>
### RF-NAV-20 · Desplazamiento sin manos

| Campo | Valor |
|---|---|
| ID | **RF-NAV-20** |
| Nombre | Desplazamiento sin manos |
| Descripción | El sistema deberá ofrecer, cuando hay un modo sin manos encendido, botones grandes para subir y bajar la página que se puedan usar con el puntero con la cabeza (por permanencia, con repetición) y con el barrido. |
| Módulo | Navegación por teclado, foco y puntero |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Sin esto, una persona sin manos depende de otra cada vez que entra o para leer la página completa. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | Prueba de alex con su cámara (15-dic); ADR-25 |
| Criterio de aceptación | Con el puntero, quedarse 1,2 s sobre «Bajar» mueve la página hacia abajo y seguir encima la sigue moviendo; con el barrido, el grupo «Desplazar la página» ofrece «Subir» y «Bajar»; en los extremos se avisa «Ya estás arriba del todo» o «abajo del todo»; los botones no tapan contenido enfocado; con «Reducir animaciones» el salto es inmediato. |
| Verificación | Prueba + Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VOZ-11](02-requisitos-funcionales.md#rf-voz-11), [RF-BAR-01](02-requisitos-funcionales.md#rf-bar-01) |
| Dependencia externa | — |
| Origen del umbral | 1,2 s: el mismo tiempo de permanencia del puntero (ADR-24). |
| Trazabilidad | WCAG: 2.1.1 Teclado, 2.4.11 Foco no oculto, 2.5.1 Gestos del puntero<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo). Entra el 15-dic por pedido de alex. |
| Estado y versión | Propuesto, v0.1 |

<a id="aju"></a>
## AJU · Panel de ajustes de accesibilidad

Personalización en tiempo real de tamaño, contraste, movimiento, barrido y sesión.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-AJU-01](#rf-aju-01) | Acceso persistente a ajustes | Must |
| [RF-AJU-02](#rf-aju-02) | Tamaño de letra | Must |
| [RF-AJU-03](#rf-aju-03) | Alto contraste | Must |
| [RF-AJU-04](#rf-aju-04) | Modo oscuro | Should |
| [RF-AJU-05](#rf-aju-05) | Reducción de animaciones | Must |
| [RF-AJU-06](#rf-aju-06) | Control de velocidad de barrido | Must |
| [RF-AJU-07](#rf-aju-07) | Botones grandes | Should |
| [RF-AJU-08](#rf-aju-08) | Duración de la sesión | Should |
| [RF-AJU-09](#rf-aju-09) | Aplicación inmediata | Must |
| [RF-AJU-10](#rf-aju-10) | Persistencia de ajustes | Should |
| [RF-AJU-11](#rf-aju-11) | Restablecer ajustes | Should |
| [RF-AJU-12](#rf-aju-12) | Panel operable por barrido y teclado | Must |
| [RF-AJU-13](#rf-aju-13) | Respetar preferencias del sistema | Should |
| [RF-AJU-14](#rf-aju-14) | Perfiles de uso | Should |
| [RF-AJU-15](#rf-aju-15) | Controles de antirrebote y aceptación | Should |
| [RF-AJU-16](#rf-aju-16) | Reposo tras selección ajustable | Should |
| [RF-AJU-17](#rf-aju-17) | Ciclos antes de pausa | Could |
| [RF-AJU-18](#rf-aju-18) | Activar y calibrar entradas por cámara | Should |
| [RF-AJU-19](#rf-aju-19) | Bienvenida y arranque sin manos | Should |

<a id="rf-aju-01"></a>
### RF-AJU-01 · Acceso persistente a ajustes

| Campo | Valor |
|---|---|
| ID | **RF-AJU-01** |
| Nombre | Acceso persistente a ajustes |
| Descripción | El sistema deberá mostrar un control «Ajustes» en el encabezado de toda pantalla, en la misma posición. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito de personalización. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D5) |
| Criterio de aceptación | Presente en el 100% de pantallas y abre el panel en una activación. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.2.3 Navegación coherente (AA)](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-02"></a>
### RF-AJU-02 · Tamaño de letra

| Campo | Valor |
|---|---|
| ID | **RF-AJU-02** |
| Nombre | Tamaño de letra |
| Descripción | El sistema deberá ofrecer cuatro tamaños de letra: 100%, 125%, 150% y 200%. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Cambio de tamaño (1.4.4) y requisito de la consigna. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D5) |
| Criterio de aceptación | En cada tamaño no se pierde contenido ni aparece scroll horizontal a 1366 px; a 200% tampoco a 320 px. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | SUPUESTO: pasos intermedios; 200% de WCAG 1.4.4 [no releído]. |
| Trazabilidad | WCAG: [1.4.4 Cambio de tamaño del texto (AA)](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html); [1.4.10 Reflow (AA)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-03"></a>
### RF-AJU-03 · Alto contraste

| Campo | Valor |
|---|---|
| ID | **RF-AJU-03** |
| Nombre | Alto contraste |
| Descripción | El sistema deberá ofrecer un modo de alto contraste con relación mínima de 7:1 en texto normal. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Requisito de la consigna. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D5) |
| Criterio de aceptación | Medición de 10 pares: ≥ 7:1. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | 7:1 de WCAG 1.4.6 (AAA) [no releído]; el responsable de diseño inclusivo fijará paleta. |
| Trazabilidad | WCAG: [1.4.6 Contraste (mejorado) (AAA)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html)<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-04"></a>
### RF-AJU-04 · Modo oscuro

| Campo | Valor |
|---|---|
| ID | **RF-AJU-04** |
| Nombre | Modo oscuro |
| Descripción | El sistema deberá ofrecer un modo oscuro que cumpla los mismos contrastes que el modo claro. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Fatiga visual. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D5) |
| Criterio de aceptación | Medición de 10 pares en modo oscuro: ≥ 4.5:1. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [1.4.3 Contraste (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-05"></a>
### RF-AJU-05 · Reducción de animaciones

| Campo | Valor |
|---|---|
| ID | **RF-AJU-05** |
| Nombre | Reducción de animaciones |
| Descripción | El sistema deberá eliminar transiciones y animaciones cuando se activa «Reducir animaciones». |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Fatiga y desorientación. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D5) |
| Criterio de aceptación | Con la opción activa, 0 componentes con duración de animación > 0 (inspección). |
| Verificación | Inspección + Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.3.3 Animación a partir de interacciones (AAA)](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-06"></a>
### RF-AJU-06 · Control de velocidad de barrido

| Campo | Valor |
|---|---|
| ID | **RF-AJU-06** |
| Nombre | Control de velocidad de barrido |
| Descripción | El sistema deberá permitir cambiar el intervalo de barrido desde el panel con botones «Más lento» y «Más rápido». |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Ajuste con el propio barrido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D5) |
| Criterio de aceptación | Cada activación cambia T un paso (0,25 s) y el cambio se refleja de inmediato. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-08](02-requisitos-funcionales.md#rf-bar-08) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo). R1: en la demo se cambian en vivo al menos 2 ajustes (tamaño de letra y alto contraste, más velocidad de barrido). |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-07"></a>
### RF-AJU-07 · Botones grandes

| Campo | Valor |
|---|---|
| ID | **RF-AJU-07** |
| Nombre | Botones grandes |
| Descripción | El sistema deberá ofrecer una opción «Botones grandes» que fije el tamaño mínimo de objetivos en 56 px. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Precisión reducida. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con la opción activa, el 100% de controles mide ≥ 56×56 px. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | SUPUESTO: 56 px. |
| Trazabilidad | WCAG: [2.5.8 Tamaño del objetivo (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-08"></a>
### RF-AJU-08 · Duración de la sesión

| Campo | Valor |
|---|---|
| ID | **RF-AJU-08** |
| Nombre | Duración de la sesión |
| Descripción | El sistema deberá permitir elegir una inactividad máxima de 30, 60 o 120 minutos. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. 2.2.1 (ajustar). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [L] |
| Criterio de aceptación | Con cada opción, la sesión expira en la duración elegida (reloj simulado). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BOR-07](02-requisitos-funcionales.md#rf-bor-07) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-09"></a>
### RF-AJU-09 · Aplicación inmediata

| Campo | Valor |
|---|---|
| ID | **RF-AJU-09** |
| Nombre | Aplicación inmediata |
| Descripción | El sistema deberá aplicar los cambios de ajustes en ≤ 300 ms sin recargar y sin perder el plan ni el foco. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. La consigna pide cambios en vivo de ≥ 2 ajustes. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D5) |
| Criterio de aceptación | En 5 cambios (tamaño, contraste, animación, velocidad, modo oscuro) medidos ≤ 300 ms y el plan permanece. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 300 ms (percepción de inmediatez). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-10"></a>
### RF-AJU-10 · Persistencia de ajustes

| Campo | Valor |
|---|---|
| ID | **RF-AJU-10** |
| Nombre | Persistencia de ajustes |
| Descripción | El sistema deberá recordar los ajustes del estudiante entre sesiones. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Evita reconfigurar con pulsador cada vez. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Tras cerrar y reingresar, los ajustes se conservan. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-11"></a>
### RF-AJU-11 · Restablecer ajustes

| Campo | Valor |
|---|---|
| ID | **RF-AJU-11** |
| Nombre | Restablecer ajustes |
| Descripción | El sistema deberá restablecer los valores predeterminados con un control. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Salida de configuraciones erróneas. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Una activación vuelve a los valores iniciales. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-12"></a>
### RF-AJU-12 · Panel operable por barrido y teclado

| Campo | Valor |
|---|---|
| ID | **RF-AJU-12** |
| Nombre | Panel operable por barrido y teclado |
| Descripción | El sistema deberá permitir operar todos los controles del panel por teclado y por barrido. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Si el panel falla, no se puede ajustar. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Todos los controles se cambian con una sola tecla (barrido) y con teclado. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-12](02-requisitos-funcionales.md#rf-bar-12) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.1.1 Teclado (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-13"></a>
### RF-AJU-13 · Respetar preferencias del sistema

| Campo | Valor |
|---|---|
| ID | **RF-AJU-13** |
| Nombre | Respetar preferencias del sistema |
| Descripción | El sistema deberá tomar como valores iniciales las preferencias de color, contraste y movimiento del sistema operativo. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Aprovecha lo ya configurado. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con tema oscuro y movimiento reducido en Windows, el portal inicia así. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-14"></a>
### RF-AJU-14 · Perfiles de uso

| Campo | Valor |
|---|---|
| ID | **RF-AJU-14** |
| Nombre | Perfiles de uso |
| Descripción | El sistema deberá ofrecer los perfiles «Pulsador con barrido» y «Voz o cabeza del sistema» que apliquen varios ajustes con una activación. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Reduce la configuración inicial. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | El primero activa barrido, 150% y botones grandes; el segundo desactiva barrido y aplica botones grandes (tabla en Doc. 01). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-15"></a>
### RF-AJU-15 · Controles de antirrebote y aceptación

| Campo | Valor |
|---|---|
| ID | **RF-AJU-15** |
| Nombre | Controles de antirrebote y aceptación |
| Descripción | El sistema deberá permitir ajustar el antirrebote y el tiempo de aceptación desde el panel. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Personalización del pulsador. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Los valores cambian el comportamiento descrito en BAR-26 y BAR-29. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-26](02-requisitos-funcionales.md#rf-bar-26), [RF-BAR-29](02-requisitos-funcionales.md#rf-bar-29) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-16"></a>
### RF-AJU-16 · Reposo tras selección ajustable

| Campo | Valor |
|---|---|
| ID | **RF-AJU-16** |
| Nombre | Reposo tras selección ajustable |
| Descripción | El sistema deberá permitir ajustar el tiempo de reposo entre 0 y 3 segundos. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Ritmo personal. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con 2 s, el primer avance tras activar ocurre ≥ 2 s después. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-24](02-requisitos-funcionales.md#rf-bar-24) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-17"></a>
### RF-AJU-17 · Ciclos antes de pausa

| Campo | Valor |
|---|---|
| ID | **RF-AJU-17** |
| Nombre | Ciclos antes de pausa |
| Descripción | El sistema deberá permitir ajustar entre 1 y 10 los ciclos sin selección antes de la pausa automática. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Personalización avanzada. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con 5 ciclos, la pausa ocurre al quinto ciclo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-22](02-requisitos-funcionales.md#rf-bar-22) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-aju-18"></a>
### RF-AJU-18 · Activar y calibrar entradas por cámara

| Campo | Valor |
|---|---|
| ID | **RF-AJU-18** |
| Nombre | Activar y calibrar entradas por cámara |
| Descripción | El sistema deberá permitir encender, calibrar y apagar el puntero con la cabeza desde la bienvenida y desde ajustes, apagado por defecto, con una calibración guiada por voz, una práctica y un mensaje claro cuando no hay permiso, cámara o rostro. El pulsador por gesto queda pospuesto (ADR-22) y no se ofrece. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Sin fijar el centro de cada persona el puntero no es fiable (postura, distancia, movilidad distinta). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | Voz Propia; ADR-22 (pospuesto); ADR-24 |
| Criterio de aceptación | Con instalación nueva la cámara no se pide; al elegir «Con la cabeza» la voz explica el permiso, pide mirar al centro y fija el centro en 2 segundos sin pulsar nada; si no ve el rostro lo dice y reintenta hasta 3 veces, y siempre se puede volver a las opciones; al guardar sigue una práctica sobre «Entendido»; en ajustes se puede recalibrar, cambiar la sensibilidad y apagarlo; si se niega el permiso se muestra el motivo y la opción queda apagada; teclado y Espacio siguen funcionando. |
| Verificación | Prueba + Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-AJU-12](02-requisitos-funcionales.md#rf-aju-12), [RF-BAR-39](02-requisitos-funcionales.md#rf-bar-39), [RF-VOZ-11](02-requisitos-funcionales.md#rf-voz-11) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo). Entra el 15-dic por pedido de alex. |
| Estado y versión | Propuesto, v0.3 (15-dic: el gesto sale del Release; queda el puntero) |


<a id="rf-aju-19"></a>
### RF-AJU-19 · Bienvenida y arranque sin manos

| Campo | Valor |
|---|---|
| ID | **RF-AJU-19** |
| Nombre | Bienvenida y arranque sin manos |
| Descripción | El sistema deberá mostrar en la primera visita una bienvenida que pregunte cómo se usará la matrícula y lleve al puntero con la cabeza sin usar las manos, y en las visitas siguientes deberá arrancar sola la cámara y la voz que la persona dejó encendidas. |
| Módulo | Panel de ajustes de accesibilidad |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Sin esto, una persona sin manos depende de otra cada vez que entra o para leer la página completa. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | Prueba de alex con su cámara (15-dic); ADR-25 |
| Criterio de aceptación | Con instalación nueva aparece una pantalla de inicio que se pasa con cualquier tecla, clic o toque en cualquier parte; luego la bienvenida lee con una sola voz (Sol) y resalta sola sus dos opciones («Con la cabeza» primero, luego teclado o ratón) y cualquier tecla o toque elige la resaltada; si nadie elige en una vuelta, empieza con la cabeza; «Con la cabeza» enciende la voz y calibra sin manos (RF-AJU-18), y tras calibrar hay una práctica «Así se usa» que se supera quedándose quieto 1,2 s sobre «Entendido»; quedan encendidos el puntero y la voz, con «Pausar» y «Centrar» abajo a la derecha; al recargar la página, sin tocar nada, la cámara arranca y el puntero sigue a la cabeza; la bienvenida no vuelve a salir y se puede abrir desde el ingreso. |
| Verificación | Prueba + Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-AJU-10](02-requisitos-funcionales.md#rf-aju-10), [RF-AJU-18](02-requisitos-funcionales.md#rf-aju-18), [RF-BAR-39](02-requisitos-funcionales.md#rf-bar-39) |
| Dependencia externa | — |
| Origen del umbral | 1,2 s: el mismo tiempo de permanencia del puntero (ADR-24). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 5. Personalización Inclusiva, peso 0,15<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A06 |
| Release | Release 1 (demo). Entra el 15-dic por pedido de alex. |
| Estado y versión | Propuesto, v0.2 (15-dic: dos opciones, el puntero reemplaza al gesto) |

<a id="dem"></a>
## DEM · Datos ficticios y modo demostración

Datos sintéticos y herramientas para demostrar y medir sin riesgo.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-DEM-01](#rf-dem-01) | Datos exclusivamente ficticios | Must |
| [RF-DEM-02](#rf-dem-02) | Aviso permanente de datos ficticios | Must |
| [RF-DEM-03](#rf-dem-03) | Cuentas de demostración por perfil | Should |
| [RF-DEM-04](#rf-dem-04) | Ingreso con cuenta de demostración | Should |
| [RF-DEM-05](#rf-dem-05) | Restablecer datos de demostración | Should |
| [RF-DEM-06](#rf-dem-06) | Tiempos acelerados para demostración | Should |
| [RF-DEM-07](#rf-dem-07) | Competencia simulada de cupos | Could |
| [RF-DEM-08](#rf-dem-08) | Métricas locales de sesión | Could |

<a id="rf-dem-01"></a>
### RF-DEM-01 · Datos exclusivamente ficticios

| Campo | Valor |
|---|---|
| ID | **RF-DEM-01** |
| Nombre | Datos exclusivamente ficticios |
| Descripción | El sistema deberá usar solo datos ficticios: al menos 25 cursos y 3 estudiantes. |
| Módulo | Datos ficticios y modo demostración |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Regla de la consigna y de la guía. |
| Actor o perfil | Presentador de la demostración |
| Fuente | GUI (reglas de calidad); VIS |
| Criterio de aceptación | Dos integrantes revisan el conjunto de datos: 0 nombres, documentos o códigos reales; todos los estudiantes marcados como ficticios. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A09 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-dem-02"></a>
### RF-DEM-02 · Aviso permanente de datos ficticios

| Campo | Valor |
|---|---|
| ID | **RF-DEM-02** |
| Nombre | Aviso permanente de datos ficticios |
| Descripción | El sistema deberá mostrar «Demostración con datos ficticios» de forma permanente en el encabezado o pie de toda pantalla. |
| Módulo | Datos ficticios y modo demostración |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must. Evita confusión y uso real. |
| Actor o perfil | Presentador de la demostración |
| Fuente | VIS |
| Criterio de aceptación | Presente en el 100% de pantallas con contraste ≥ 4.5:1. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [1.4.3 Contraste (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A09 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-dem-03"></a>
### RF-DEM-03 · Cuentas de demostración por perfil

| Campo | Valor |
|---|---|
| ID | **RF-DEM-03** |
| Nombre | Cuentas de demostración por perfil |
| Descripción | El sistema deberá ofrecer al menos dos cuentas de demostración con ajustes de perfil P1 y P2 precargados. |
| Módulo | Datos ficticios y modo demostración |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Permite cambiar de perfil en vivo. |
| Actor o perfil | Presentador de la demostración |
| Fuente | VIS |
| Criterio de aceptación | Al ingresar con cada cuenta se cargan los ajustes de su perfil (AJU-14). |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-AJU-14](02-requisitos-funcionales.md#rf-aju-14) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A09 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-dem-04"></a>
### RF-DEM-04 · Ingreso con cuenta de demostración

| Campo | Valor |
|---|---|
| ID | **RF-DEM-04** |
| Nombre | Ingreso con cuenta de demostración |
| Descripción | El sistema deberá ofrecer el botón «Usar cuenta de demostración» en el ingreso. |
| Módulo | Datos ficticios y modo demostración |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Ahorra tecleo en la demo (8 min de simulación). |
| Actor o perfil | Presentador de la demostración |
| Fuente | CON (4 min diapos + 8 min simulación); VIS |
| Criterio de aceptación | Una activación completa el ingreso con la cuenta demo. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A09 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-dem-05"></a>
### RF-DEM-05 · Restablecer datos de demostración

| Campo | Valor |
|---|---|
| ID | **RF-DEM-05** |
| Nombre | Restablecer datos de demostración |
| Descripción | El sistema deberá permitir restablecer los datos de demostración con un control. |
| Módulo | Datos ficticios y modo demostración |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Repetir la demo sin residuos. |
| Actor o perfil | Presentador de la demostración |
| Fuente | VIS |
| Criterio de aceptación | Tras restablecer, no hay borradores ni matrículas previas. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A09 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-dem-06"></a>
### RF-DEM-06 · Tiempos acelerados para demostración

| Campo | Valor |
|---|---|
| ID | **RF-DEM-06** |
| Nombre | Tiempos acelerados para demostración |
| Descripción | El sistema deberá permitir reducir en modo demostración los tiempos de reserva y de sesión a 60 segundos. |
| Módulo | Datos ficticios y modo demostración |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Should. Poder mostrar el aviso de expiración dentro de 8 min. |
| Actor o perfil | Presentador de la demostración |
| Fuente | CON |
| Criterio de aceptación | Con el modo activo, el aviso de reserva aparece a los 60 s y el flujo funciona igual. El aviso de sesión (RF-BOR-05) usa el mismo mecanismo cuando exista. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-10](02-requisitos-funcionales.md#rf-mat-10) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A09 |
| Release | Release 1 (demo). R1: solo acelera la reserva de cupo; el aviso de sesión llega con RF-BOR-05 (R2). |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-dem-07"></a>
### RF-DEM-07 · Competencia simulada de cupos

| Campo | Valor |
|---|---|
| ID | **RF-DEM-07** |
| Nombre | Competencia simulada de cupos |
| Descripción | El sistema deberá simular que otros estudiantes ficticios toman cupos con el paso del tiempo. |
| Módulo | Datos ficticios y modo demostración |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Muestra el valor de la reserva. |
| Actor o perfil | Presentador de la demostración |
| Fuente | VIS |
| Criterio de aceptación | Un curso con 1 cupo pasa a 0 en ≤ 2 min simulados si nadie lo reserva. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A09 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-dem-08"></a>
### RF-DEM-08 · Métricas locales de sesión

| Campo | Valor |
|---|---|
| ID | **RF-DEM-08** |
| Nombre | Métricas locales de sesión |
| Descripción | El sistema deberá registrar localmente el número de activaciones del pulsador y el tiempo por tarea, exportables a CSV, sin enviar datos a terceros. |
| Módulo | Datos ficticios y modo demostración |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Soporta los indicadores del plan de pruebas (GUI R08). |
| Actor o perfil | Presentador de la demostración |
| Fuente | GUI R08 |
| Criterio de aceptación | Tras un flujo completo el CSV contiene activaciones y tiempos; 0 solicitudes de red a terceros. |
| Verificación | Prueba + Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A09 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="voz"></a>
## VOZ · Voz sintética posterior (Sol AI) y exclusiones

MEJORA POSTERIOR, prioridad baja. Solo voz sintética; Sol AI no hace reconocimiento de voz. No es base del producto.

**Cambio del 15-dic (alex):** la guía hablada entra al Release 1 con la voz del propio navegador, sin Sol AI ni servidor (ADR-23): RF-VOZ-02, 07 y 09. El puntero facial (RF-VOZ-11) entra como puntero con la cabeza (ADR-24). El reconocimiento de voz (RF-VOZ-10) sigue fuera. Los demás quedan para cuando exista Sol AI.

| ID | Nombre | Prioridad |
|---|---|---|
| [RF-VOZ-01](#rf-voz-01) | Voz sintética de confirmaciones | Could |
| [RF-VOZ-02](#rf-voz-02) | Voz desactivada por defecto | Could |
| [RF-VOZ-03](#rf-voz-03) | Silencio de la voz | Could |
| [RF-VOZ-04](#rf-voz-04) | Equivalente textual de la voz | Could |
| [RF-VOZ-05](#rf-voz-05) | Sin datos personales al servicio de voz | Could |
| [RF-VOZ-06](#rf-voz-06) | Degradación sin servicio de voz | Could |
| [RF-VOZ-07](#rf-voz-07) | Lectura del cursor de barrido | Could |
| [RF-VOZ-08](#rf-voz-08) | Audios en caché | Could |
| [RF-VOZ-09](#rf-voz-09) | Sin doble lectura con lector de pantalla | Could |
| [RF-VOZ-10](#rf-voz-10) | Reconocimiento de voz propio | Won't |
| [RF-VOZ-11](#rf-voz-11) | Puntero facial propio | Must |
| [RF-VOZ-12](#rf-voz-12) | Volumen y velocidad de la voz | Could |

<a id="rf-voz-01"></a>
### RF-VOZ-01 · Voz sintética de confirmaciones

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-01** |
| Nombre | Voz sintética de confirmaciones |
| Descripción | El sistema deberá leer en voz sintética el mensaje de confirmación de la matrícula. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. MEJORA POSTERIOR; hace la web más humana. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; memoria del proyecto (Sol AI solo voz sintética) |
| Criterio de aceptación | Al confirmar, se reproduce el audio del mensaje (ver VOZ-04 y VOZ-05). |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Verificación de Sol AI (API, límites, clave, privacidad), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Posterior (bloque VOZ) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-voz-02"></a>
### RF-VOZ-02 · Voz desactivada por defecto

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-02** |
| Nombre | Voz desactivada por defecto |
| Descripción | El sistema deberá mantener la guía hablada desactivada hasta que el estudiante la active en ajustes. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Evita ruido y duplicación con lectores. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con instalación nueva no se reproduce ningún audio. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Release 1 (demo). Pasa al R1 el 15-dic con la voz del navegador (speechSynthesis), sin Sol AI (ADR-23). |
| Estado y versión | Propuesto, v0.2 |

<a id="rf-voz-03"></a>
### RF-VOZ-03 · Silencio de la voz

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-03** |
| Nombre | Silencio de la voz |
| Descripción | El sistema deberá permitir silenciar la voz con un único control. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Control del usuario. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Silenciar detiene el audio en ≤ 500 ms. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VOZ-01](02-requisitos-funcionales.md#rf-voz-01) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Posterior (bloque VOZ) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-voz-04"></a>
### RF-VOZ-04 · Equivalente textual de la voz

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-04** |
| Nombre | Equivalente textual de la voz |
| Descripción | El sistema deberá mostrar el texto equivalente de todo audio reproducido. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. La voz nunca debe ser el único canal. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Todo audio tiene texto visible simultáneo (inspección). |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | [RF-VOZ-01](02-requisitos-funcionales.md#rf-voz-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Posterior (bloque VOZ) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-voz-05"></a>
### RF-VOZ-05 · Sin datos personales al servicio de voz

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-05** |
| Nombre | Sin datos personales al servicio de voz |
| Descripción | El sistema deberá enviar al servicio de voz solo frases fijas y nombres de cursos, y ningún dato personal del estudiante. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Privacidad. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §3 (privacidad de voz); VIS |
| Criterio de aceptación | El tráfico de red hacia el servicio no contiene código ni nombre de estudiante (inspección de red). |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | [RF-VOZ-01](02-requisitos-funcionales.md#rf-voz-01) |
| Dependencia externa | Verificación de Sol AI (API, límites, clave, privacidad), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Posterior (bloque VOZ) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-voz-06"></a>
### RF-VOZ-06 · Degradación sin servicio de voz

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-06** |
| Nombre | Degradación sin servicio de voz |
| Descripción | El sistema deberá seguir operando con normalidad si el servicio de voz no responde. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Fiabilidad. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con el servicio bloqueado el flujo completo termina y se muestra aviso no modal. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VOZ-01](02-requisitos-funcionales.md#rf-voz-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Posterior (bloque VOZ) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-voz-07"></a>
### RF-VOZ-07 · Lectura del cursor de barrido

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-07** |
| Nombre | Lectura del cursor de barrido |
| Descripción | El sistema deberá leer en voz sintética el nombre del grupo o elemento resaltado por el barrido. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Barrido auditivo. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con la guía hablada activa se lee en voz alta cada grupo o elemento resaltado por el barrido; al apagarla, silencio. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VOZ-02](02-requisitos-funcionales.md#rf-voz-02), [RF-BAR-07](02-requisitos-funcionales.md#rf-bar-07) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Release 1 (demo). Pasa al R1 el 15-dic con la voz del navegador (speechSynthesis), sin Sol AI (ADR-23). |
| Estado y versión | Propuesto, v0.2 |

<a id="rf-voz-08"></a>
### RF-VOZ-08 · Audios en caché

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-08** |
| Nombre | Audios en caché |
| Descripción | El sistema deberá reproducir las frases fijas desde caché sin conexión. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Fiabilidad en la sala. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Sin internet se reproducen las frases fijas ya descargadas. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VOZ-01](02-requisitos-funcionales.md#rf-voz-01) |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente; Verificación de Sol AI (API, límites, clave, privacidad), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Posterior (bloque VOZ) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-voz-09"></a>
### RF-VOZ-09 · Sin doble lectura con lector de pantalla

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-09** |
| Nombre | Sin doble lectura con lector de pantalla |
| Descripción | El sistema deberá permitir silenciar la guía hablada para evitar doble lectura con un lector de pantalla, y avisar de ese riesgo junto al interruptor. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Conflicto con TA (C-12). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §(c) riesgo 3 [I] |
| Criterio de aceptación | Con NVDA activo y la voz silenciada solo habla NVDA. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VOZ-02](02-requisitos-funcionales.md#rf-voz-02) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Release 1 (demo). Pasa al R1 el 15-dic con la voz del navegador (speechSynthesis), sin Sol AI (ADR-23). |
| Estado y versión | Propuesto, v0.2 |

<a id="rf-voz-10"></a>
### RF-VOZ-10 · Reconocimiento de voz propio

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-10** |
| Nombre | Reconocimiento de voz propio |
| Descripción | El sistema deberá reconocer comandos de voz del estudiante en el navegador. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Won't (esta versión). Fuera de alcance: privacidad, español local y ruido (INV riesgo 2); Voice Access del sistema cumple la función. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §(c) riesgos 2 y 3 |
| Criterio de aceptación | Excluido en v1.0. |
| Verificación | Análisis. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Posterior (bloque VOZ) |
| Estado y versión | Propuesto, v0.1 |

<a id="rf-voz-11"></a>
### RF-VOZ-11 · Puntero facial propio

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-11** |
| Nombre | Puntero facial propio |
| Descripción | El sistema deberá permitir mover un puntero en pantalla con la cabeza, usando la cámara del equipo, y pulsar el elemento bajo el puntero al quedarse quieto o con el gesto calibrado. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Must (alex, 15-dic, 11:55 p. m.): es el modo principal sin manos y la primera opción de la bienvenida. Antes Should; entró el 15-dic por pedido de alex. Luz, fatiga, privacidad biométrica y rendimiento (INV riesgo 6) se tratan en ADR-24. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §(c) riesgo 6 |
| Criterio de aceptación | Con el puntero activo y calibrado, la persona lleva el puntero a un botón moviendo la cabeza y lo pulsa quedándose quieta 1,2 s (o con su gesto); sin rostro el puntero se detiene y se avisa; el barrido se pausa mientras se usa. |
| Verificación | Prueba (lógica sin cámara) + Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-AJU-18](02-requisitos-funcionales.md#rf-aju-18), [RF-BAR-32](02-requisitos-funcionales.md#rf-bar-32) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 1,2 s de permanencia y la escala de movimiento, tomados de Voz Propia; ajustar con una persona usuaria real. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Release 1 (demo). Pasa de Won't a R1 el 15-dic; sin prueba con una persona usuaria real todavía. |
| Estado y versión | Propuesto, v0.2 |

<a id="rf-voz-12"></a>
### RF-VOZ-12 · Volumen y velocidad de la voz

| Campo | Valor |
|---|---|
| ID | **RF-VOZ-12** |
| Nombre | Volumen y velocidad de la voz |
| Descripción | El sistema deberá permitir ajustar el volumen y la velocidad de la voz sintética. |
| Módulo | Voz sintética posterior (Sol AI) y exclusiones |
| Tipo | Funcional |
| Prioridad (MoSCoW) | Could. Control del usuario. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Cambiar cada valor modifica el audio siguiente. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VOZ-01](02-requisitos-funcionales.md#rf-voz-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A05 |
| Release | Posterior (bloque VOZ) |
| Estado y versión | Propuesto, v0.1 |
