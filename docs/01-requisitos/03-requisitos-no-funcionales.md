---
name: Requisitos no funcionales del portal accesible de matrícula
description: Fichas de requisitos no funcionales mapeadas a ISO/IEC 25010:2023.
version: 0.2
estado: Propuesto (pendiente de revisión de alex)
fecha: 2026-12-14
---

# 03 · Requisitos no funcionales

**Modelo de calidad:** ISO/IEC 25010:2023 (segunda edición, 2023; sustituye a la de 2011). Cada requisito se mapea a una característica y subcaracterística. Los nombres de las subcaracterísticas de Adecuación funcional, Eficiencia de desempeño, Compatibilidad, Capacidad de interacción (parcial) y Protección (Safety) fueron contrastados con un extracto público de la norma; el resto proviene de conocimiento general y **no está verificado contra el texto completo (norma de pago)**: confirmar antes de citar en el informe. Clasificación según SWEBOK V4.0 cap. 1 §1.5 y §1.7 (restricciones de calidad de servicio). Leyenda en [06](06-fuentes-y-leyendas.md).

## Índice por característica

| Característica | Requisitos | Must | Should | Could |
|---|---|---|---|---|
| [ADE · Adecuación funcional (Functional suitability)](#ade) | 4 | 4 | 0 | 0 |
| [EFI · Eficiencia de desempeño (Performance efficiency)](#efi) | 7 | 2 | 4 | 1 |
| [COM · Compatibilidad (Compatibility)](#com) | 9 | 4 | 4 | 1 |
| [INT · Capacidad de interacción (Interaction capability)](#int) | 31 | 20 | 11 | 0 |
| [FIA · Fiabilidad (Reliability)](#fia) | 6 | 1 | 5 | 0 |
| [SEG · Seguridad de la información (Security)](#seg) | 7 | 3 | 3 | 1 |
| [MAN · Mantenibilidad (Maintainability)](#man) | 10 | 4 | 5 | 1 |
| [FLE · Flexibilidad (Flexibility)](#fle) | 4 | 1 | 1 | 2 |
| [PRO · Protección (Safety)](#pro) | 2 | 1 | 0 | 1 |
| **Total** | **80** | **40** | **33** | **7** |

**Cambio del 15 de diciembre de 2026:** se agregan RNF-SEG-07 y RNF-EFI-07 por las entradas con cámara (ADR-22 y ADR-24).

<a id="ade"></a>
## ADE · Adecuación funcional (Functional suitability)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-ADE-01](#rnf-ade-01) | Completitud de requisitos Must | Must |
| [RNF-ADE-02](#rnf-ade-02) | Corrección de la validación de cruces | Must |
| [RNF-ADE-03](#rnf-ade-03) | Corrección del cálculo de créditos | Must |
| [RNF-ADE-04](#rnf-ade-04) | Consistencia de horarios entre vistas | Must |

<a id="rnf-ade-01"></a>
### RNF-ADE-01 · Completitud de requisitos Must

| Campo | Valor |
|---|---|
| ID | **RNF-ADE-01** |
| Nombre | Completitud de requisitos Must |
| Descripción | El sistema deberá implementar el 100% de los requisitos funcionales Must antes de la exposición. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Adecuación funcional (Functional suitability) › Completitud funcional (functional completeness) |
| Prioridad (MoSCoW) | Must. Sin ellos la simulación es parcial (rúbrica C2). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | GUI R06; CON (Rúbrica) |
| Criterio de aceptación | Matriz del responsable de pruebas funcionales: 100% de RF Must con resultado «Aprobado» en la última ronda de pruebas. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-ade-02"></a>
### RNF-ADE-02 · Corrección de la validación de cruces

| Campo | Valor |
|---|---|
| ID | **RNF-ADE-02** |
| Nombre | Corrección de la validación de cruces |
| Descripción | El sistema deberá resolver correctamente el 100% de al menos 12 casos de borde de cruce de horario. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Adecuación funcional (Functional suitability) › Corrección funcional (functional correctness) |
| Prioridad (MoSCoW) | Must. Un cruce mal calculado invalida la matrícula. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | 12 casos (contiguos, solapados, mismo día, días distintos, secciones, curso de 1 sesión, de 3 sesiones): 12/12 correctos. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-VAL-01](02-requisitos-funcionales.md#rf-val-01) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-ade-03"></a>
### RNF-ADE-03 · Corrección del cálculo de créditos

| Campo | Valor |
|---|---|
| ID | **RNF-ADE-03** |
| Nombre | Corrección del cálculo de créditos |
| Descripción | El sistema deberá calcular correctamente el total de créditos en al menos 10 combinaciones de planes. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Adecuación funcional (Functional suitability) › Corrección funcional (functional correctness) |
| Prioridad (MoSCoW) | Must. El límite de créditos depende de él. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | 10/10 combinaciones correctas. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-MAT-04](02-requisitos-funcionales.md#rf-mat-04) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-ade-04"></a>
### RNF-ADE-04 · Consistencia de horarios entre vistas

| Campo | Valor |
|---|---|
| ID | **RNF-ADE-04** |
| Nombre | Consistencia de horarios entre vistas |
| Descripción | El sistema deberá mostrar el mismo horario para un curso en listado, detalle, plan, revisión y comprobante. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Adecuación funcional (Functional suitability) › Corrección funcional (functional correctness) |
| Prioridad (MoSCoW) | Must. Inconsistencia confunde y genera errores. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Para 10 cursos muestreados, 0 diferencias entre las 5 vistas. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |


<a id="efi"></a>
## EFI · Eficiencia de desempeño (Performance efficiency)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-EFI-01](#rnf-efi-01) | Carga del contenido principal | Should |
| [RNF-EFI-02](#rnf-efi-02) | Respuesta a la interacción | Must |
| [RNF-EFI-03](#rnf-efi-03) | Estabilidad visual del diseño | Should |
| [RNF-EFI-04](#rnf-efi-04) | Precisión temporal del barrido | Must |
| [RNF-EFI-05](#rnf-efi-05) | Barrido bajo carga de CPU | Should |
| [RNF-EFI-06](#rnf-efi-06) | Capacidad del catálogo | Could |
| [RNF-EFI-07](#rnf-efi-07) | Carga diferida del modelo de cámara | Should |

<a id="rnf-efi-01"></a>
### RNF-EFI-01 · Carga del contenido principal

| Campo | Valor |
|---|---|
| ID | **RNF-EFI-01** |
| Nombre | Carga del contenido principal |
| Descripción | El sistema deberá mostrar el contenido principal de cada pantalla en ≤ 2,5 s (LCP) en el equipo de referencia. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Eficiencia de desempeño (Performance efficiency) › Comportamiento temporal (time behaviour) |
| Prioridad (MoSCoW) | Should. Umbral «bueno» de Core Web Vitals [conocimiento general, no releído]. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto; web.dev (no releído) |
| Criterio de aceptación | LCP ≤ 2,5 s en 3 mediciones consecutivas por pantalla en Lighthouse. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | Umbral: Core Web Vitals. SUPUESTO equipo de referencia: Windows 11, Chrome, 4 núcleos, 8 GB RAM. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-efi-02"></a>
### RNF-EFI-02 · Respuesta a la interacción

| Campo | Valor |
|---|---|
| ID | **RNF-EFI-02** |
| Nombre | Respuesta a la interacción |
| Descripción | El sistema deberá responder visualmente a una activación en ≤ 100 ms. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Eficiencia de desempeño (Performance efficiency) › Comportamiento temporal (time behaviour) |
| Prioridad (MoSCoW) | Must. El barrido pierde su sentido si el sistema reacciona tarde. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Medición de 30 activaciones en el flujo de matrícula: percentil 95 ≤ 100 ms. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-09](02-requisitos-funcionales.md#rf-bar-09) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 100 ms; INP «bueno» ≤ 200 ms [conocimiento general]. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-efi-03"></a>
### RNF-EFI-03 · Estabilidad visual del diseño

| Campo | Valor |
|---|---|
| ID | **RNF-EFI-03** |
| Nombre | Estabilidad visual del diseño |
| Descripción | El sistema deberá mantener un CLS ≤ 0,1 en todas las pantallas. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Eficiencia de desempeño (Performance efficiency) › Comportamiento temporal (time behaviour) |
| Prioridad (MoSCoW) | Should. Un desplazamiento mueve el objetivo mientras el cursor se acerca. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | web.dev (no releído) |
| Criterio de aceptación | Lighthouse CLS ≤ 0,1 en el 100% de pantallas. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | Umbral Core Web Vitals [no releído]. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-efi-04"></a>
### RNF-EFI-04 · Precisión temporal del barrido

| Campo | Valor |
|---|---|
| ID | **RNF-EFI-04** |
| Nombre | Precisión temporal del barrido |
| Descripción | El sistema deberá mantener el intervalo real del barrido dentro de ±10% del configurado. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Eficiencia de desempeño (Performance efficiency) › Comportamiento temporal (time behaviour) |
| Prioridad (MoSCoW) | Must. Un barrido irregular genera errores de selección. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | 100 avances con T=2 s: desviación ≤ ±10% (±200 ms) en 95% de los avances. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-08](02-requisitos-funcionales.md#rf-bar-08) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-efi-05"></a>
### RNF-EFI-05 · Barrido bajo carga de CPU

| Campo | Valor |
|---|---|
| ID | **RNF-EFI-05** |
| Nombre | Barrido bajo carga de CPU |
| Descripción | El sistema deberá cumplir EFI-04 con la CPU limitada 4×. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Eficiencia de desempeño (Performance efficiency) › Utilización de recursos (resource utilization) |
| Prioridad (MoSCoW) | Should. Equipos modestos. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Con throttling 4× de las herramientas del navegador, EFI-04 se mantiene. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RNF-EFI-04](03-requisitos-no-funcionales.md#rnf-efi-04) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-efi-06"></a>
### RNF-EFI-06 · Capacidad del catálogo

| Campo | Valor |
|---|---|
| ID | **RNF-EFI-06** |
| Nombre | Capacidad del catálogo |
| Descripción | El sistema deberá operar con un catálogo de 200 cursos sin superar EFI-01 ni EFI-02. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Eficiencia de desempeño (Performance efficiency) › Capacidad (capacity) |
| Prioridad (MoSCoW) | Could. Escalabilidad de contenido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Con 200 cursos, los umbrales EFI-01 y EFI-02 se mantienen. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RNF-EFI-01](03-requisitos-no-funcionales.md#rnf-efi-01), [RNF-EFI-02](03-requisitos-no-funcionales.md#rnf-efi-02) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 200 cursos. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="rnf-efi-07"></a>
### RNF-EFI-07 · Carga diferida del modelo de cámara

| Campo | Valor |
|---|---|
| ID | **RNF-EFI-07** |
| Nombre | Carga diferida del modelo de cámara |
| Descripción | El sistema deberá descargar el modelo de la cámara (unos 19 MB) solo cuando la persona activa una entrada por cámara, y guardarlo para usarlo sin internet después. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Eficiencia de desempeño (Performance efficiency) › Utilización de recursos (resource utilization) |
| Prioridad (MoSCoW) | Should. Quien no usa la cámara no paga la descarga; la sala puede no tener buena red. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | ADR-22; Voz Propia |
| Criterio de aceptación | Con la cámara apagada, la carga inicial no pide archivos de /mediapipe; tras activarla una vez, la calibración funciona sin conexión. |
| Verificación | Prueba + Inspección. Verifica: responsable de desarrollo web |
| Dependencias | [RF-AJU-18](02-requisitos-funcionales.md#rf-aju-18) |
| Dependencia externa | — |
| Origen del umbral | Medido: 19 MB (modelo 3,8 MB y motor WebAssembly 15 MB). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo). Entra el 15-dic con la cámara. |
| Estado y versión | Propuesto, v0.2 |


<a id="com"></a>
## COM · Compatibilidad (Compatibility)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-COM-01](#rnf-com-01) | Navegador y sistema principales | Must |
| [RNF-COM-02](#rnf-com-02) | Compatibilidad con Windows Voice Access | Must |
| [RNF-COM-03](#rnf-com-03) | Compatibilidad con NVDA | Should |
| [RNF-COM-04](#rnf-com-04) | Navegadores secundarios | Should |
| [RNF-COM-05](#rnf-com-05) | Coexistencia con Voice Access | Must |
| [RNF-COM-06](#rnf-com-06) | Compatibilidad con interfaces de pulsador | Must |
| [RNF-COM-07](#rnf-com-07) | Gestores de contraseñas | Should |
| [RNF-COM-08](#rnf-com-08) | Escalado de Windows | Should |
| [RNF-COM-09](#rnf-com-09) | Uso en tabletas y móviles | Could |

<a id="rnf-com-01"></a>
### RNF-COM-01 · Navegador y sistema principales

| Campo | Valor |
|---|---|
| ID | **RNF-COM-01** |
| Nombre | Navegador y sistema principales |
| Descripción | El sistema deberá funcionar en la versión estable actual y la anterior de Chrome sobre Windows 10 y 11. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Interoperabilidad (interoperability) |
| Prioridad (MoSCoW) | Must. Entorno de la demostración. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; GUI PF-06 |
| Criterio de aceptación | Flujo de matrícula completo exitoso en cada combinación disponible. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-com-02"></a>
### RNF-COM-02 · Compatibilidad con Windows Voice Access

| Campo | Valor |
|---|---|
| ID | **RNF-COM-02** |
| Nombre | Compatibilidad con Windows Voice Access |
| Descripción | El sistema deberá permitir activar todos los controles con Voice Access de Windows mediante su nombre visible, sus números o la cuadrícula. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Interoperabilidad (interoperability) |
| Prioridad (MoSCoW) | Must. Perfil P2. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §3 (Voice Access) [L] |
| Criterio de aceptación | Con Voice Access en español (Windows 11 22H2+ [L]), 100% de controles del flujo de matrícula activados por voz. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.5.3 Etiqueta en el nombre (A)](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-com-03"></a>
### RNF-COM-03 · Compatibilidad con NVDA

| Campo | Valor |
|---|---|
| ID | **RNF-COM-03** |
| Nombre | Compatibilidad con NVDA |
| Descripción | El sistema deberá anunciar con NVDA en Chrome los controles, estados y mensajes del flujo de matrícula. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Interoperabilidad (interoperability) |
| Prioridad (MoSCoW) | Should. Consigna D4 menciona NVDA. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D4) |
| Criterio de aceptación | Recorrido con NVDA: 0 controles sin nombre, rol o estado y mensajes de estado anunciados. |
| Verificación | Demostración + Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [4.1.2 Nombre, función, valor (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html); [4.1.3 Mensajes de estado (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog). R2: NVDA no se prueba en la demo; la consigna lo menciona para la web, evaluar subirlo si hay tiempo. |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-com-04"></a>
### RNF-COM-04 · Navegadores secundarios

| Campo | Valor |
|---|---|
| ID | **RNF-COM-04** |
| Nombre | Navegadores secundarios |
| Descripción | El sistema deberá completar el flujo de matrícula en la versión estable actual de Edge y de Firefox. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Interoperabilidad (interoperability) |
| Prioridad (MoSCoW) | Should. Caso de prueba PF-07 de la guía. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | GUI PF-07 |
| Criterio de aceptación | Flujo exitoso en ambos navegadores. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-com-05"></a>
### RNF-COM-05 · Coexistencia con Voice Access

| Campo | Valor |
|---|---|
| ID | **RNF-COM-05** |
| Nombre | Coexistencia con Voice Access |
| Descripción | El sistema deberá permitir usar Voice Access con el barrido desactivado sin interferencias. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Coexistencia (co-existence) |
| Prioridad (MoSCoW) | Must. Dos perfiles, no simultáneos. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con barrido apagado y Voice Access activo, 0 conflictos de teclas en el flujo. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RNF-COM-02](03-requisitos-no-funcionales.md#rnf-com-02) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-com-06"></a>
### RNF-COM-06 · Compatibilidad con interfaces de pulsador

| Campo | Valor |
|---|---|
| ID | **RNF-COM-06** |
| Nombre | Compatibilidad con interfaces de pulsador |
| Descripción | El sistema deberá operar con interfaces de pulsador que emulan teclado (Espacio o Enter) o clic. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Interoperabilidad (interoperability) |
| Prioridad (MoSCoW) | Must. Perfil P1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §(d) pregunta 8 [NV] |
| Criterio de aceptación | Prueba con teclado simulando pulsador; con hardware real si el grupo lo consigue, de lo contrario se declara limitación. |
| Verificación | Prueba + Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | [I] Emulación de teclado por interfaces comerciales: no verificado. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo). R1: verificación con teclado simulando pulsador (tecla Espacio). Declarar la limitación en informe y diapositivas. |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-com-07"></a>
### RNF-COM-07 · Gestores de contraseñas

| Campo | Valor |
|---|---|
| ID | **RNF-COM-07** |
| Nombre | Gestores de contraseñas |
| Descripción | El sistema deberá permitir el uso de autocompletado y gestores de contraseñas en el ingreso. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Interoperabilidad (interoperability) |
| Prioridad (MoSCoW) | Should. 3.3.8. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) [L] |
| Criterio de aceptación | El gestor de Chrome rellena ambos campos. |
| Verificación | Demostración. Verifica: responsable de la evaluación WCAG |
| Dependencias | [RF-AUT-02](02-requisitos-funcionales.md#rf-aut-02) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.8 Autenticación accesible (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-com-08"></a>
### RNF-COM-08 · Escalado de Windows

| Campo | Valor |
|---|---|
| ID | **RNF-COM-08** |
| Nombre | Escalado de Windows |
| Descripción | El sistema deberá mantener el diseño sin pérdida al usar escalado de pantalla de Windows de 125% y 150% y zoom del navegador de 200%. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Interoperabilidad (interoperability) |
| Prioridad (MoSCoW) | Should. Usuarios con baja visión asociada. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Revisión visual en 3 pantallas: sin contenido cortado. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.4 Cambio de tamaño del texto (AA)](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-com-09"></a>
### RNF-COM-09 · Uso en tabletas y móviles

| Campo | Valor |
|---|---|
| ID | **RNF-COM-09** |
| Nombre | Uso en tabletas y móviles |
| Descripción | El sistema deberá permitir completar el flujo en Chrome de Android a 360 px de ancho. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Compatibilidad (Compatibility) › Interoperabilidad (interoperability) |
| Prioridad (MoSCoW) | Could. Responsivo secundario. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D1) |
| Criterio de aceptación | Flujo completo con teclado Bluetooth en emulación. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="int"></a>
## INT · Capacidad de interacción (Interaction capability)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-INT-01](#rnf-int-01) | Tamaño mínimo de objetivo | Must |
| [RNF-INT-02](#rnf-int-02) | Tamaño de diseño de objetivo | Must |
| [RNF-INT-03](#rnf-int-03) | Separación entre objetivos | Should |
| [RNF-INT-04](#rnf-int-04) | Contraste de texto | Must |
| [RNF-INT-05](#rnf-int-05) | Contraste de componentes | Must |
| [RNF-INT-06](#rnf-int-06) | Reflow a 320 px | Must |
| [RNF-INT-07](#rnf-int-07) | Texto ampliable al 200% | Must |
| [RNF-INT-08](#rnf-int-08) | Espaciado de texto | Should |
| [RNF-INT-09](#rnf-int-09) | Orientación libre | Should |
| [RNF-INT-10](#rnf-int-10) | Etiquetas visibles | Must |
| [RNF-INT-11](#rnf-int-11) | Nombre accesible con texto visible | Must |
| [RNF-INT-12](#rnf-int-12) | HTML semántico y landmarks | Must |
| [RNF-INT-13](#rnf-int-13) | Encabezados jerárquicos | Should |
| [RNF-INT-14](#rnf-int-14) | Título de página | Must |
| [RNF-INT-15](#rnf-int-15) | Idioma declarado | Must |
| [RNF-INT-16](#rnf-int-16) | Uso restringido de ARIA | Should |
| [RNF-INT-17](#rnf-int-17) | Nombre, rol y valor en componentes propios | Must |
| [RNF-INT-18](#rnf-int-18) | Mensajes de estado por regiones | Must |
| [RNF-INT-19](#rnf-int-19) | Tablas de datos accesibles | Should |
| [RNF-INT-20](#rnf-int-20) | Información no solo por color | Must |
| [RNF-INT-21](#rnf-int-21) | Sin movimiento automático prolongado | Must |
| [RNF-INT-22](#rnf-int-22) | Identificación coherente | Should |
| [RNF-INT-23](#rnf-int-23) | Costo en activaciones | Must |
| [RNF-INT-24](#rnf-int-24) | Tamaño de los grupos de barrido | Must |
| [RNF-INT-25](#rnf-int-25) | Paradas de foco por pantalla | Should |
| [RNF-INT-26](#rnf-int-26) | Inventario de temporizadores | Must |
| [RNF-INT-27](#rnf-int-27) | Sin controles nativos problemáticos | Should |
| [RNF-INT-28](#rnf-int-28) | Entrada redundante | Must |
| [RNF-INT-29](#rnf-int-29) | Lenguaje claro | Should |
| [RNF-INT-30](#rnf-int-30) | Aprendizaje del barrido | Should |
| [RNF-INT-31](#rnf-int-31) | Acciones irreversibles con doble paso | Must |

<a id="rnf-int-01"></a>
### RNF-INT-01 · Tamaño mínimo de objetivo

| Campo | Valor |
|---|---|
| ID | **RNF-INT-01** |
| Nombre | Tamaño mínimo de objetivo |
| Descripción | El sistema deberá dar a todo objetivo de puntero un tamaño de al menos 24×24 px CSS o cumplir una excepción del criterio. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Operabilidad (operability) |
| Prioridad (MoSCoW) | Must. WCAG 2.5.8 (criterio del grupo). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) [L]; CON |
| Criterio de aceptación | Medición automatizada: 0 objetivos < 24 px sin excepción documentada. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | WCAG 2.5.8 [L] |
| Trazabilidad | WCAG: [2.5.8 Tamaño del objetivo (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-02"></a>
### RNF-INT-02 · Tamaño de diseño de objetivo

| Campo | Valor |
|---|---|
| ID | **RNF-INT-02** |
| Nombre | Tamaño de diseño de objetivo |
| Descripción | El sistema deberá dar a los controles de los flujos obligatorios un tamaño de al menos 44×44 px CSS. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Operabilidad (operability) |
| Prioridad (MoSCoW) | Must. Objetivos mucho mayores que 24 px (visión). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; CON (D1) |
| Criterio de aceptación | Medición: 100% ≥ 44×44 px. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | SUPUESTO de diseño; 44 px proviene de 2.5.5 (AAA) y de la consigna móvil. |
| Trazabilidad | WCAG: [2.5.5 Tamaño del objetivo (mejorado) (AAA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-03"></a>
### RNF-INT-03 · Separación entre objetivos

| Campo | Valor |
|---|---|
| ID | **RNF-INT-03** |
| Nombre | Separación entre objetivos |
| Descripción | El sistema deberá separar los objetivos adyacentes al menos 8 px. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Operabilidad (operability) |
| Prioridad (MoSCoW) | Should. Reduce errores de pulsación. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Medición: ≥ 8 px entre bordes en el 100%. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | SUPUESTO: 8 px. |
| Trazabilidad | WCAG: [2.5.8 Tamaño del objetivo (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-04"></a>
### RNF-INT-04 · Contraste de texto

| Campo | Valor |
|---|---|
| ID | **RNF-INT-04** |
| Nombre | Contraste de texto |
| Descripción | El sistema deberá mantener un contraste de al menos 4,5:1 en texto normal y 3:1 en texto grande. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Must. 1.4.3. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | GUI Anexo 01; CON (D1) |
| Criterio de aceptación | Medición de todos los pares de la paleta y 10 pantallas. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.3 Contraste (mínimo) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-05"></a>
### RNF-INT-05 · Contraste de componentes

| Campo | Valor |
|---|---|
| ID | **RNF-INT-05** |
| Nombre | Contraste de componentes |
| Descripción | El sistema deberá mantener un contraste de al menos 3:1 en bordes, íconos y estados de componentes. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Must. 1.4.11. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) [no releído] |
| Criterio de aceptación | Medición en 100% de tipos de componente. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.11 Contraste no textual (AA)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-06"></a>
### RNF-INT-06 · Reflow a 320 px

| Campo | Valor |
|---|---|
| ID | **RNF-INT-06** |
| Nombre | Reflow a 320 px |
| Descripción | El sistema deberá presentarse a 320 px de ancho sin scroll horizontal y sin pérdida de contenido. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Must. Consigna D1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D1) |
| Criterio de aceptación | Revisión a 320 px del 100% de pantallas. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: [1.4.10 Reflow (AA)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-07"></a>
### RNF-INT-07 · Texto ampliable al 200%

| Campo | Valor |
|---|---|
| ID | **RNF-INT-07** |
| Nombre | Texto ampliable al 200% |
| Descripción | El sistema deberá permitir ampliar el texto hasta 200% sin pérdida de contenido o función. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Must. 1.4.4. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) [no releído] |
| Criterio de aceptación | Con 200% en el navegador, 100% de funciones operables. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.4 Cambio de tamaño del texto (AA)](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-08"></a>
### RNF-INT-08 · Espaciado de texto

| Campo | Valor |
|---|---|
| ID | **RNF-INT-08** |
| Nombre | Espaciado de texto |
| Descripción | El sistema deberá soportar el aumento del espaciado de texto sin pérdida de contenido. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Should. 1.4.12. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) [no releído] |
| Criterio de aceptación | Con el marcador de espaciado, 0 recortes. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.12 Espaciado del texto (AA)](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-09"></a>
### RNF-INT-09 · Orientación libre

| Campo | Valor |
|---|---|
| ID | **RNF-INT-09** |
| Nombre | Orientación libre |
| Descripción | El sistema no deberá restringir la orientación de la pantalla. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Should. 1.3.4. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §1 (W3C WAI) |
| Criterio de aceptación | Vista en vertical y horizontal sin bloqueo. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.3.4 Orientación (AA)](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-10"></a>
### RNF-INT-10 · Etiquetas visibles

| Campo | Valor |
|---|---|
| ID | **RNF-INT-10** |
| Nombre | Etiquetas visibles |
| Descripción | El sistema deberá asociar a cada control una etiqueta visible y programática. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Must. 3.3.2, 1.3.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §1 (W3C WAI) |
| Criterio de aceptación | Inspección automática: 0 controles sin etiqueta. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.2 Etiquetas o instrucciones (A)](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html); [1.3.1 Información y relaciones (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-11"></a>
### RNF-INT-11 · Nombre accesible con texto visible

| Campo | Valor |
|---|---|
| ID | **RNF-INT-11** |
| Nombre | Nombre accesible con texto visible |
| Descripción | El sistema deberá hacer que el nombre accesible de cada control contenga su texto visible. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Operabilidad (operability) |
| Prioridad (MoSCoW) | Must. Voice Access activa por texto visible. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §3 (BBC, BOIA) [L] |
| Criterio de aceptación | Verificación automática: 100% de coincidencias. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.5.3 Etiqueta en el nombre (A)](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-12"></a>
### RNF-INT-12 · HTML semántico y landmarks

| Campo | Valor |
|---|---|
| ID | **RNF-INT-12** |
| Nombre | HTML semántico y landmarks |
| Descripción | El sistema deberá usar elementos header, nav, main y footer, con un solo main por vista. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Must. Consigna D3. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D3) |
| Criterio de aceptación | Inspección: 100% de vistas con landmarks correctos. |
| Verificación | Inspección + Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.3.1 Información y relaciones (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-13"></a>
### RNF-INT-13 · Encabezados jerárquicos

| Campo | Valor |
|---|---|
| ID | **RNF-INT-13** |
| Nombre | Encabezados jerárquicos |
| Descripción | El sistema deberá tener un h1 por vista y encabezados sin saltos de nivel. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Should. 2.4.6. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D3) |
| Criterio de aceptación | Revisión automática: 0 saltos. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.4.6 Encabezados y etiquetas (AA)](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-14"></a>
### RNF-INT-14 · Título de página

| Campo | Valor |
|---|---|
| ID | **RNF-INT-14** |
| Nombre | Título de página |
| Descripción | El sistema deberá asignar a cada vista un título único y descriptivo. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Must. 2.4.2. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html) [no releído] |
| Criterio de aceptación | 100% de vistas con título único. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.4.2 Titulado de páginas (A)](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-15"></a>
### RNF-INT-15 · Idioma declarado

| Campo | Valor |
|---|---|
| ID | **RNF-INT-15** |
| Nombre | Idioma declarado |
| Descripción | El sistema deberá declarar el idioma español (es-PE) de las páginas. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Must. 3.1.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html) [no releído] |
| Criterio de aceptación | Atributo lang correcto en todas las vistas. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.1.1 Idioma de la página (A)](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-16"></a>
### RNF-INT-16 · Uso restringido de ARIA

| Campo | Valor |
|---|---|
| ID | **RNF-INT-16** |
| Nombre | Uso restringido de ARIA |
| Descripción | El sistema deberá emplear ARIA solo cuando el HTML nativo no baste y sin contradecir roles nativos. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Should. Primera regla de ARIA. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D3) |
| Criterio de aceptación | Auditoría automática: 0 violaciones de ARIA; revisión de 10 usos. |
| Verificación | Prueba + Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [4.1.2 Nombre, función, valor (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-17"></a>
### RNF-INT-17 · Nombre, rol y valor en componentes propios

| Campo | Valor |
|---|---|
| ID | **RNF-INT-17** |
| Nombre | Nombre, rol y valor en componentes propios |
| Descripción | El sistema deberá exponer nombre, rol y valor en los componentes personalizados. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Must. 4.1.2. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) [no releído] |
| Criterio de aceptación | Árbol de accesibilidad revisado: 100% componentes propios. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [4.1.2 Nombre, función, valor (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-18"></a>
### RNF-INT-18 · Mensajes de estado por regiones

| Campo | Valor |
|---|---|
| ID | **RNF-INT-18** |
| Nombre | Mensajes de estado por regiones |
| Descripción | El sistema deberá notificar los mensajes de estado mediante regiones aria-live sin mover el foco. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Must. 4.1.3. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) [no releído] |
| Criterio de aceptación | Los mensajes de estado se anuncian en NVDA. |
| Verificación | Demostración. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [4.1.3 Mensajes de estado (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-19"></a>
### RNF-INT-19 · Tablas de datos accesibles

| Campo | Valor |
|---|---|
| ID | **RNF-INT-19** |
| Nombre | Tablas de datos accesibles |
| Descripción | El sistema deberá marcar encabezados en tablas de datos. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Should. 1.3.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (D3) |
| Criterio de aceptación | Inspección: th con scope en todas las tablas. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.3.1 Información y relaciones (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-20"></a>
### RNF-INT-20 · Información no solo por color

| Campo | Valor |
|---|---|
| ID | **RNF-INT-20** |
| Nombre | Información no solo por color |
| Descripción | El sistema no deberá transmitir información solo mediante color. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Must. 1.4.1. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) [no releído] |
| Criterio de aceptación | Revisión en escala de grises: 0 casos. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [1.4.1 Uso del color (A)](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-21"></a>
### RNF-INT-21 · Sin movimiento automático prolongado

| Campo | Valor |
|---|---|
| ID | **RNF-INT-21** |
| Nombre | Sin movimiento automático prolongado |
| Descripción | El sistema no deberá incluir movimiento automático de más de 5 segundos sin control para pausarlo. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Must. 2.2.2. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) [no releído] |
| Criterio de aceptación | Inventario: 0 elementos. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.2.2 Pausar, detener, ocultar (A)](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-22"></a>
### RNF-INT-22 · Identificación coherente

| Campo | Valor |
|---|---|
| ID | **RNF-INT-22** |
| Nombre | Identificación coherente |
| Descripción | El sistema deberá usar el mismo nombre y texto para componentes con la misma función. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Autodescriptividad (self-descriptiveness) |
| Prioridad (MoSCoW) | Should. 3.2.4. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.2.4](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html) [no releído] |
| Criterio de aceptación | Glosario de nombres: 0 inconsistencias. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.2.4 Identificación coherente (AA)](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-23"></a>
### RNF-INT-23 · Costo en activaciones

| Campo | Valor |
|---|---|
| ID | **RNF-INT-23** |
| Nombre | Costo en activaciones |
| Descripción | El sistema deberá permitir completar el flujo (ingreso tecleando código de 8 dígitos y contraseña de 8 caracteres, 5 cursos, confirmación y comprobante) con un máximo de 80 activaciones de la tecla de selección. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Operabilidad (operability) |
| Prioridad (MoSCoW) | Must. Mide el esfuerzo real del pulsador y la viabilidad de la matrícula con un botón. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | análisis propio (doc. 05) |
| Criterio de aceptación | Contador de métricas (RF-DEM-08) en 3 corridas sin errores de selección: ≤ 80 activaciones. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-DEM-08](02-requisitos-funcionales.md#rf-dem-08), [RF-BAR-01](02-requisitos-funcionales.md#rf-bar-01) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 80. Estimación de diseño ≈ 62 activaciones (doc. 05, §modelo de costo); el margen cubre ~30% de selecciones erróneas. Recalibrar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog). R2: requiere el teclado en pantalla para medirse con credenciales tecleadas. |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-24"></a>
### RNF-INT-24 · Tamaño de los grupos de barrido

| Campo | Valor |
|---|---|
| ID | **RNF-INT-24** |
| Nombre | Tamaño de los grupos de barrido |
| Descripción | El sistema deberá limitar cada pantalla a 7 grupos de primer nivel y cada grupo a 8 elementos. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Operabilidad (operability) |
| Prioridad (MoSCoW) | Must. Mantiene bajo el tiempo medio de selección. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | análisis propio (doc. 05) |
| Criterio de aceptación | Auditoría automática en todas las pantallas: 0 incumplimientos. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | [RF-BAR-12](02-requisitos-funcionales.md#rf-bar-12) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO por modelo de costo (doc. 05). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-25"></a>
### RNF-INT-25 · Paradas de foco por pantalla

| Campo | Valor |
|---|---|
| ID | **RNF-INT-25** |
| Nombre | Paradas de foco por pantalla |
| Descripción | El sistema deberá tener como máximo 24 elementos enfocables por pantalla en los flujos obligatorios. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Operabilidad (operability) |
| Prioridad (MoSCoW) | Should. Pocas paradas de foco. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Conteo automatizado por pantalla ≤ 24. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 24. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-26"></a>
### RNF-INT-26 · Inventario de temporizadores

| Campo | Valor |
|---|---|
| ID | **RNF-INT-26** |
| Nombre | Inventario de temporizadores |
| Descripción | El sistema deberá permitir extender, desactivar o ajustar todo temporizador que afecte una acción obligatoria. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Inclusividad (inclusivity) |
| Prioridad (MoSCoW) | Must. Misión: nada depende de la velocidad. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [L]; VIS |
| Criterio de aceptación | Inventario completo de temporizadores: 100% extensibles. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.2.1 Tiempo ajustable (A)](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-27"></a>
### RNF-INT-27 · Sin controles nativos problemáticos

| Campo | Valor |
|---|---|
| ID | **RNF-INT-27** |
| Nombre | Sin controles nativos problemáticos |
| Descripción | El sistema no deberá usar listas desplegables nativas ni selectores de fecha en los flujos obligatorios. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Operabilidad (operability) |
| Prioridad (MoSCoW) | Should. Difíciles por barrido y voz. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Inspección: 0 elementos select o input date. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-28"></a>
### RNF-INT-28 · Entrada redundante

| Campo | Valor |
|---|---|
| ID | **RNF-INT-28** |
| Nombre | Entrada redundante |
| Descripción | El sistema no deberá solicitar dos veces un dato ya ingresado en la misma sesión. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Protección frente a errores de usuario (user error protection) |
| Prioridad (MoSCoW) | Must. 3.3.7. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.7](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html) [no releído] |
| Criterio de aceptación | Recorrido: 0 datos repetidos. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.7 Entrada redundante (A)](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-29"></a>
### RNF-INT-29 · Lenguaje claro

| Campo | Valor |
|---|---|
| ID | **RNF-INT-29** |
| Nombre | Lenguaje claro |
| Descripción | El sistema deberá redactar mensajes y etiquetas con frases de hasta 20 palabras. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Asistencia al usuario (user assistance) |
| Prioridad (MoSCoW) | Should. Reducir carga cognitiva y de lectura. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Revisión de 100% de mensajes: ≤ 20 palabras por frase. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 20 palabras. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-30"></a>
### RNF-INT-30 · Aprendizaje del barrido

| Campo | Valor |
|---|---|
| ID | **RNF-INT-30** |
| Nombre | Aprendizaje del barrido |
| Descripción | El sistema deberá permitir a una persona nueva completar la pantalla de práctica en ≤ 5 minutos. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Capacidad de aprendizaje (learnability) |
| Prioridad (MoSCoW) | Should. Aprendizaje rápido. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Con 5 voluntarios del grupo (no son usuarios reales), ≥ 4 completan ≤ 5 min. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BAR-33](02-requisitos-funcionales.md#rf-bar-33) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 5 min. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-int-31"></a>
### RNF-INT-31 · Acciones irreversibles con doble paso

| Campo | Valor |
|---|---|
| ID | **RNF-INT-31** |
| Nombre | Acciones irreversibles con doble paso |
| Descripción | El sistema deberá requerir al menos dos activaciones diferenciadas para toda acción irreversible. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Capacidad de interacción (Interaction capability) › Protección frente a errores de usuario (user error protection) |
| Prioridad (MoSCoW) | Must. Pulsaciones accidentales. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) |
| Criterio de aceptación | Inventario de acciones irreversibles: 100% con doble paso o deshacer. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [3.3.4 Prevención de errores (legales, financieros, datos) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |


<a id="fia"></a>
## FIA · Fiabilidad (Reliability)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-FIA-01](#rnf-fia-01) | Disponibilidad de la demostración | Should |
| [RNF-FIA-02](#rnf-fia-02) | Recuperación tras recarga | Must |
| [RNF-FIA-03](#rnf-fia-03) | Tolerancia a fallas de red | Should |
| [RNF-FIA-04](#rnf-fia-04) | Demostración sin conexión | Should |
| [RNF-FIA-05](#rnf-fia-05) | Sin errores de consola | Should |
| [RNF-FIA-06](#rnf-fia-06) | Barrido con pestaña oculta | Should |

<a id="rnf-fia-01"></a>
### RNF-FIA-01 · Disponibilidad de la demostración

| Campo | Valor |
|---|---|
| ID | **RNF-FIA-01** |
| Nombre | Disponibilidad de la demostración |
| Descripción | El sistema deberá estar disponible en su URL pública al menos 99% del tiempo en la semana de evaluación. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Fiabilidad (Reliability) › Disponibilidad (availability) |
| Prioridad (MoSCoW) | Should. Entrega virtual previa. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | GUI A08 |
| Criterio de aceptación | Monitor cada 5 min por 7 días ≥ 99%. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | SUPUESTO: 99%. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-fia-02"></a>
### RNF-FIA-02 · Recuperación tras recarga

| Campo | Valor |
|---|---|
| ID | **RNF-FIA-02** |
| Nombre | Recuperación tras recarga |
| Descripción | El sistema deberá perder como máximo la última acción del estudiante tras una recarga o cierre inesperado. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Fiabilidad (Reliability) › Recuperabilidad (recoverability) |
| Prioridad (MoSCoW) | Must. Misión. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | 20 recargas aleatorias: pérdida ≤ 1 acción. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | [RF-BOR-01](02-requisitos-funcionales.md#rf-bor-01) |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-fia-03"></a>
### RNF-FIA-03 · Tolerancia a fallas de red

| Campo | Valor |
|---|---|
| ID | **RNF-FIA-03** |
| Nombre | Tolerancia a fallas de red |
| Descripción | El sistema deberá conservar el plan local ante una falla de red. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Fiabilidad (Reliability) › Tolerancia a fallos (fault tolerance) |
| Prioridad (MoSCoW) | Should. Wi-Fi inestable en el aula. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | VIS |
| Criterio de aceptación | Con red desconectada, el plan persiste y se informa. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente; Decisión de backend (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-fia-04"></a>
### RNF-FIA-04 · Demostración sin conexión

| Campo | Valor |
|---|---|
| ID | **RNF-FIA-04** |
| Nombre | Demostración sin conexión |
| Descripción | El sistema deberá poder ejecutar la demostración sin conexión a internet. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Fiabilidad (Reliability) › Disponibilidad (availability) |
| Prioridad (MoSCoW) | Should. Riesgo de red en la exposición presencial. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | CON (Exposición presencial); GUI A09 |
| Criterio de aceptación | Con la red desactivada, el flujo de matrícula funciona completo. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A09 |
| Release | Release 1 (demo). R1: la demo debe poder correr sin internet (riesgo de red en la sala); depende de la decisión de stack. |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-fia-05"></a>
### RNF-FIA-05 · Sin errores de consola

| Campo | Valor |
|---|---|
| ID | **RNF-FIA-05** |
| Nombre | Sin errores de consola |
| Descripción | El sistema deberá completar el flujo de matrícula sin errores no capturados en consola. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Fiabilidad (Reliability) › Ausencia de fallos (faultlessness) |
| Prioridad (MoSCoW) | Should. Calidad básica. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | 0 errores en 3 corridas. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 2. Experiencia de Usuario (UX), peso 0,2<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A04 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-fia-06"></a>
### RNF-FIA-06 · Barrido con pestaña oculta

| Campo | Valor |
|---|---|
| ID | **RNF-FIA-06** |
| Nombre | Barrido con pestaña oculta |
| Descripción | El sistema deberá pausar el barrido cuando la pestaña no es visible y reanudarlo al volver. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Fiabilidad (Reliability) › Ausencia de fallos (faultlessness) |
| Prioridad (MoSCoW) | Should. Chrome ralentiza temporizadores en pestañas ocultas [conocimiento general]. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | supuesto |
| Criterio de aceptación | Al cambiar de pestaña el barrido se pausa y el cursor no avanza. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="seg"></a>
## SEG · Seguridad de la información (Security)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-SEG-01](#rnf-seg-01) | Conexión cifrada | Must |
| [RNF-SEG-02](#rnf-seg-02) | Sin servicios de terceros | Must |
| [RNF-SEG-03](#rnf-seg-03) | Cabeceras de seguridad | Should |
| [RNF-SEG-04](#rnf-seg-04) | Borrado local al cerrar sesión | Should |
| [RNF-SEG-05](#rnf-seg-05) | Escape de texto libre | Should |
| [RNF-SEG-06](#rnf-seg-06) | Sesión protegida | Could |
| [RNF-SEG-07](#rnf-seg-07) | Imagen de cámara solo en el equipo | Must |

<a id="rnf-seg-01"></a>
### RNF-SEG-01 · Conexión cifrada

| Campo | Valor |
|---|---|
| ID | **RNF-SEG-01** |
| Nombre | Conexión cifrada |
| Descripción | El sistema deberá servirse solo por HTTPS sin contenido mixto. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Seguridad de la información (Security) › Confidencialidad (confidentiality) |
| Prioridad (MoSCoW) | Must. Buena práctica mínima. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | Auditoría del navegador: 0 contenido mixto. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-seg-02"></a>
### RNF-SEG-02 · Sin servicios de terceros

| Campo | Valor |
|---|---|
| ID | **RNF-SEG-02** |
| Nombre | Sin servicios de terceros |
| Descripción | El sistema no deberá enviar datos del estudiante a servicios de terceros. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Seguridad de la información (Security) › Confidencialidad (confidentiality) |
| Prioridad (MoSCoW) | Must. Privacidad. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | VIS |
| Criterio de aceptación | Inspección de red: 0 solicitudes con datos del estudiante a terceros. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-seg-03"></a>
### RNF-SEG-03 · Cabeceras de seguridad

| Campo | Valor |
|---|---|
| ID | **RNF-SEG-03** |
| Nombre | Cabeceras de seguridad |
| Descripción | El sistema deberá enviar cabeceras CSP, X-Content-Type-Options y Referrer-Policy. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Seguridad de la información (Security) › Resistencia (resistance) |
| Prioridad (MoSCoW) | Should. Endurecimiento. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | Verificación con analizador de cabeceras: calificación ≥ B. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | SUPUESTO: B. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-seg-04"></a>
### RNF-SEG-04 · Borrado local al cerrar sesión

| Campo | Valor |
|---|---|
| ID | **RNF-SEG-04** |
| Nombre | Borrado local al cerrar sesión |
| Descripción | El sistema deberá borrar del dispositivo los datos del borrador al cerrar sesión en equipos compartidos. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Seguridad de la información (Security) › Confidencialidad (confidentiality) |
| Prioridad (MoSCoW) | Should. Privacidad. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | Tras cerrar sesión, 0 datos del borrador en almacenamiento local salvo con «Mantener sesión». |
| Verificación | Prueba. Verifica: responsable de desarrollo web |
| Dependencias | [RF-AUT-08](02-requisitos-funcionales.md#rf-aut-08) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-seg-05"></a>
### RNF-SEG-05 · Escape de texto libre

| Campo | Valor |
|---|---|
| ID | **RNF-SEG-05** |
| Nombre | Escape de texto libre |
| Descripción | El sistema deberá escapar toda salida del texto libre del trámite. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Seguridad de la información (Security) › Integridad (integrity) |
| Prioridad (MoSCoW) | Should. XSS. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | Con 5 cargas de prueba, 0 ejecuciones. |
| Verificación | Prueba. Verifica: responsable de desarrollo web |
| Dependencias | [RF-TRA-04](02-requisitos-funcionales.md#rf-tra-04) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-seg-06"></a>
### RNF-SEG-06 · Sesión protegida

| Campo | Valor |
|---|---|
| ID | **RNF-SEG-06** |
| Nombre | Sesión protegida |
| Descripción | El sistema deberá proteger el identificador de sesión del acceso por scripts. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Seguridad de la información (Security) › Autenticidad (authenticity) |
| Prioridad (MoSCoW) | Could. Si hay backend. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | Cookie HttpOnly y Secure. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-seg-07"></a>
### RNF-SEG-07 · Imagen de cámara solo en el equipo

| Campo | Valor |
|---|---|
| ID | **RNF-SEG-07** |
| Nombre | Imagen de cámara solo en el equipo |
| Descripción | El sistema deberá procesar la imagen de la cámara solo en el navegador, sin grabarla ni enviarla, pedir la cámara solo al activar una entrada por cámara y guardar únicamente la calibración (señal, umbrales y posición neutra). |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Seguridad de la información (Security) › Confidencialidad (confidentiality) |
| Prioridad (MoSCoW) | Must (si la cámara está activa). Privacidad biométrica (INV riesgo 6). |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | ADR-22; Voz Propia |
| Criterio de aceptación | Con la cámara activa no sale ninguna petición con imagen; el modelo se sirve desde el mismo dominio (sin CDN); la política de permisos solo deja usar la cámara al propio sitio; localStorage solo guarda números de calibración. |
| Verificación | Inspección + Prueba. Verifica: responsable de desarrollo web |
| Dependencias | [RNF-SEG-02](#rnf-seg-02), [RNF-SEG-03](#rnf-seg-03) |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 1 (demo). Entra el 15-dic con la cámara. |
| Estado y versión | Propuesto, v0.2 |


<a id="man"></a>
## MAN · Mantenibilidad (Maintainability)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-MAN-01](#rnf-man-01) | Instalación documentada | Must |
| [RNF-MAN-02](#rnf-man-02) | Auditoría automática de accesibilidad | Must |
| [RNF-MAN-03](#rnf-man-03) | Pruebas de extremo a extremo | Should |
| [RNF-MAN-04](#rnf-man-04) | Barrido desacoplado | Must |
| [RNF-MAN-05](#rnf-man-05) | Tokens de diseño | Should |
| [RNF-MAN-06](#rnf-man-06) | Parámetros externos del barrido | Should |
| [RNF-MAN-07](#rnf-man-07) | Registro de decisiones | Should |
| [RNF-MAN-08](#rnf-man-08) | Trazabilidad a pruebas | Must |
| [RNF-MAN-09](#rnf-man-09) | Estilo y calidad de código | Should |
| [RNF-MAN-10](#rnf-man-10) | Licencia y versiones | Could |

<a id="rnf-man-01"></a>
### RNF-MAN-01 · Instalación documentada

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-01** |
| Nombre | Instalación documentada |
| Descripción | El sistema deberá poder instalarse y ejecutarse localmente siguiendo el README en ≤ 15 minutos. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Analizabilidad (analysability) |
| Prioridad (MoSCoW) | Must. A08 y entregables. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | GUI A08 |
| Criterio de aceptación | Un integrante ajeno lo logra en ≤ 15 min. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO de verificación: las cifras del criterio (tiempos de respuesta, conteos, tamaños) son metas de prueba propuestas, sin fuente; ajustar tras el prototipo (F2). |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-02"></a>
### RNF-MAN-02 · Auditoría automática de accesibilidad

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-02** |
| Nombre | Auditoría automática de accesibilidad |
| Descripción | El sistema deberá superar con 0 violaciones críticas o serias una auditoría automatizada (p. ej. axe-core) en cada pantalla. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Capacidad de prueba (testability) |
| Prioridad (MoSCoW) | Must. Control continuo. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | Plan F4 |
| Criterio de aceptación | CI con 0 violaciones. |
| Verificación | Prueba. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A07 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-03"></a>
### RNF-MAN-03 · Pruebas de extremo a extremo

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-03** |
| Nombre | Pruebas de extremo a extremo |
| Descripción | El sistema deberá incluir pruebas automatizadas del flujo de matrícula por teclado y por barrido. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Capacidad de prueba (testability) |
| Prioridad (MoSCoW) | Should. Evita regresiones. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | Plan F4 |
| Criterio de aceptación | 2 pruebas E2E pasan en CI. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-04"></a>
### RNF-MAN-04 · Barrido desacoplado

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-04** |
| Nombre | Barrido desacoplado |
| Descripción | El sistema deberá implementar el barrido como módulo independiente de las pantallas, configurado por atributos declarativos. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Modularidad (modularity) |
| Prioridad (MoSCoW) | Must. Reutilización y prueba. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | VIS; supuesto |
| Criterio de aceptación | Inspección: 0 referencias a pantallas específicas dentro del módulo. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A07 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-05"></a>
### RNF-MAN-05 · Tokens de diseño

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-05** |
| Nombre | Tokens de diseño |
| Descripción | El sistema deberá definir colores, tamaños y tiempos de diseño en un solo lugar. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Modificabilidad (modifiability) |
| Prioridad (MoSCoW) | Should. Facilita ajustes. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | Plan F2 |
| Criterio de aceptación | 0 valores literales de color en componentes. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | Responsable de diseño inclusivo: guía de diseño web (J06) y matriz de personalización (J07), pendientes |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-06"></a>
### RNF-MAN-06 · Parámetros externos del barrido

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-06** |
| Nombre | Parámetros externos del barrido |
| Descripción | El sistema deberá leer los parámetros del barrido desde configuración. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Modificabilidad (modifiability) |
| Prioridad (MoSCoW) | Should. Calibración. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | VIS |
| Criterio de aceptación | Cambiar T no requiere modificar código. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-07"></a>
### RNF-MAN-07 · Registro de decisiones

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-07** |
| Nombre | Registro de decisiones |
| Descripción | El sistema deberá documentar cada decisión de arquitectura en un registro (ADR). |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Analizabilidad (analysability) |
| Prioridad (MoSCoW) | Should. Defensa técnica. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | Plan F3 |
| Criterio de aceptación | Una ADR por decisión de stack, hosting y backend. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A03 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-08"></a>
### RNF-MAN-08 · Trazabilidad a pruebas

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-08** |
| Nombre | Trazabilidad a pruebas |
| Descripción | El sistema deberá tener al menos un caso de prueba que referencie cada requisito Must. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Capacidad de prueba (testability) |
| Prioridad (MoSCoW) | Must. Entregable del responsable de pruebas funcionales. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | GUI R02 |
| Criterio de aceptación | 100% de Must con caso. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-09"></a>
### RNF-MAN-09 · Estilo y calidad de código

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-09** |
| Nombre | Estilo y calidad de código |
| Descripción | El sistema deberá pasar el linter configurado sin errores. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Analizabilidad (analysability) |
| Prioridad (MoSCoW) | Should. Mantenibilidad. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | 0 errores en CI. |
| Verificación | Prueba. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | Decisión de stack y hosting (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-man-10"></a>
### RNF-MAN-10 · Licencia y versiones

| Campo | Valor |
|---|---|
| ID | **RNF-MAN-10** |
| Nombre | Licencia y versiones |
| Descripción | El repositorio deberá declarar una licencia y un historial de cambios. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Mantenibilidad (Maintainability) › Analizabilidad (analysability) |
| Prioridad (MoSCoW) | Could. Higiene. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | Archivos LICENSE y CHANGELOG presentes. |
| Verificación | Inspección. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A08 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="fle"></a>
## FLE · Flexibilidad (Flexibility)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-FLE-01](#rnf-fle-01) | Sin instalación en el cliente | Must |
| [RNF-FLE-02](#rnf-fle-02) | Datos de dominio externos | Should |
| [RNF-FLE-03](#rnf-fle-03) | Capa de datos reemplazable | Could |
| [RNF-FLE-04](#rnf-fle-04) | Textos externos | Could |

<a id="rnf-fle-01"></a>
### RNF-FLE-01 · Sin instalación en el cliente

| Campo | Valor |
|---|---|
| ID | **RNF-FLE-01** |
| Nombre | Sin instalación en el cliente |
| Descripción | El sistema deberá ejecutarse en Chrome sin instalar extensiones ni software adicional. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Flexibilidad (Flexibility) › Instalabilidad (installability) |
| Prioridad (MoSCoW) | Must. Visión: funcionar con un solo botón sin software de apoyo. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | VIS |
| Criterio de aceptación | Un Chrome limpio ejecuta el flujo completo. |
| Verificación | Demostración. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 2. Simulación en vivo: aplicativo web<br>Guía: A05 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-fle-02"></a>
### RNF-FLE-02 · Datos de dominio externos

| Campo | Valor |
|---|---|
| ID | **RNF-FLE-02** |
| Nombre | Datos de dominio externos |
| Descripción | El sistema deberá leer cursos, horarios y límites desde datos reemplazables. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Flexibilidad (Flexibility) › Adaptabilidad (adaptability) |
| Prioridad (MoSCoW) | Should. Adaptabilidad. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | VIS |
| Criterio de aceptación | Reemplazar el dataset cambia el catálogo sin modificar código. |
| Verificación | Prueba. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A04 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-fle-03"></a>
### RNF-FLE-03 · Capa de datos reemplazable

| Campo | Valor |
|---|---|
| ID | **RNF-FLE-03** |
| Nombre | Capa de datos reemplazable |
| Descripción | El sistema deberá aislar el acceso a datos para sustituir datos simulados por una API. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Flexibilidad (Flexibility) › Reemplazabilidad (replaceability) |
| Prioridad (MoSCoW) | Could. Evolución. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | Existe una interfaz única de acceso a datos. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | Decisión de backend (fase F3), pendiente |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 3. Diapositivas y detalle de características<br>Guía: A03 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-fle-04"></a>
### RNF-FLE-04 · Textos externos

| Campo | Valor |
|---|---|
| ID | **RNF-FLE-04** |
| Nombre | Textos externos |
| Descripción | El sistema deberá mantener los textos de interfaz en archivos separados del código. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Flexibilidad (Flexibility) › Adaptabilidad (adaptability) |
| Prioridad (MoSCoW) | Could. Traducción futura. |
| Actor o perfil | Equipo de desarrollo y evaluación |
| Fuente | supuesto |
| Criterio de aceptación | 0 textos de interfaz en componentes. |
| Verificación | Inspección. Verifica: responsable de desarrollo web |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 3. Semántica y Arquitectura, peso 0,2<br>Rúbrica: 5. Entregables y sustentación<br>Guía: A07 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |


<a id="pro"></a>
## PRO · Protección (Safety)

| ID | Nombre | Prioridad |
|---|---|---|
| [RNF-PRO-01](#rnf-pro-01) | Sin destellos | Must |
| [RNF-PRO-02](#rnf-pro-02) | Recomendación de pausa | Could |

<a id="rnf-pro-01"></a>
### RNF-PRO-01 · Sin destellos

| Campo | Valor |
|---|---|
| ID | **RNF-PRO-01** |
| Nombre | Sin destellos |
| Descripción | El sistema no deberá contener contenido que destelle más de 3 veces por segundo. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Protección (Safety) › Identificación de riesgos (risk identification) |
| Prioridad (MoSCoW) | Must. 2.3.1; riesgo fotosensible. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | [WCAG 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) [no releído] |
| Criterio de aceptación | Inventario: 0 elementos con destellos. |
| Verificación | Inspección. Verifica: responsable de la evaluación WCAG |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | — |
| Trazabilidad | WCAG: [2.3.1 Umbral de tres destellos (A)](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)<br>Dimensión técnica (Excel): 1. Diseño de Interfaz (UI), peso 0,2<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A06 |
| Release | Release 1 (demo) |
| Estado y versión | Propuesto, v0.1 |

<a id="rnf-pro-02"></a>
### RNF-PRO-02 · Recomendación de pausa

| Campo | Valor |
|---|---|
| ID | **RNF-PRO-02** |
| Nombre | Recomendación de pausa |
| Descripción | El sistema deberá recomendar una pausa tras 20 minutos de uso continuo del barrido. |
| Módulo | Transversal |
| Tipo | No funcional |
| ISO/IEC 25010:2023 | Protección (Safety) › Advertencia de peligros (hazard warning) |
| Prioridad (MoSCoW) | Could. Fatiga [I]. |
| Actor o perfil | Estudiante (perfiles P1 y P2) |
| Fuente | INV §1 [I fatiga] |
| Criterio de aceptación | Tras 20 min simulados aparece un aviso no modal descartable. |
| Verificación | Prueba. Verifica: responsable de pruebas funcionales (QA) |
| Dependencias | — |
| Dependencia externa | — |
| Origen del umbral | SUPUESTO: 20 min. |
| Trazabilidad | WCAG: —<br>Dimensión técnica (Excel): 4. Tecnologías de Apoyo, peso 0,25<br>Rúbrica: 4. Cumplimiento WCAG 2.2 AA y tecnología de apoyo<br>Guía: A05 |
| Release | Release 2 (backlog) |
| Estado y versión | Propuesto, v0.1 |
