---
name: Visión, misión y alcance del portal accesible de matrícula
description: Visión cerrada, alcance, objetivos medibles y stakeholders (punto de partida de los requisitos).
version: 0.1
estado: Propuesto (visión cerrada por alex el 2026-12-14; redacción pendiente de revisión)
fecha: 2026-12-14
---
# 00 · Visión, misión y alcance

> Este documento recoge la visión **tal como la cerró alex** el 2026-12-14. No agrega decisiones nuevas; las marcas **[SUPUESTO]** indican lo que se propone y debe validarse.

## 1. Contexto
Trabajo final del curso Discapacidad y Accesibilidad (IS066B, UNCP, semestre 2026-II), Grupo 5. Discapacidad asignada: **discapacidad motora severa en extremidades superiores** (incluye cuadriplejia). alex es responsable de la solución **web** (actividades A01–A09 de la guía). La aplicación móvil «Voz Propia» ya existe y queda **fuera de alcance**.

## 2. Visión
Un portal del estudiante ambientado en la UNCP, con datos totalmente ficticios, con el que una persona con discapacidad motora severa en las extremidades superiores pueda **matricularse sola en sus cursos del semestre**, sin entregar sus credenciales a un cuidador y sin perder cupo por ser más lenta.

## 3. Misión
Que **ninguna acción obligatoria dependa de mouse, gestos, precisión ni velocidad**.

## 4. Principios de diseño derivados
1. Canal principal: teclado, foco y pulsador. La voz y la cabeza se logran con tecnología de apoyo del sistema, no con módulos propios.
2. **Modo de barrido propio** dentro de la web: recorre y selecciona con un solo botón, porque Windows no trae un equivalente de Switch Access de Android y la demostración será en laptop Windows con Chrome [decisión de alex].
3. Sin límite de tiempo rígido o con extensión; guardado de borrador; sesión extensible.
4. Nada de arrastrar, sin CAPTCHA, objetivos mucho mayores que 24 px.
5. Errores con corrección guiada y confirmación antes de enviar.
6. Pocas paradas de foco por pantalla y orden de foco lógico.
7. Nombre accesible que contenga el texto visible (WCAG 2.5.3), para Voice Access.

## 5. Alcance (versión 1.0)
- Matrícula de cursos: catálogo, selección, plan, validación de cruces de horario y cupos, reserva temporal de cupo, revisión, confirmación y comprobante.
- Un trámite corto: **solicitud de ajuste razonable** (justificación en 02, módulo TRA).
- Modo de barrido propio, teclado en pantalla, navegación por teclado y foco, panel de ajustes (tamaño de letra, contraste, animaciones, velocidad de barrido, sesión).
- Responsivo a 320 px; demostración principal en laptop Windows con Chrome.
- Datos ficticios, modo demostración y métricas locales.

## 6. Mejora posterior (prioridad baja, bloque VOZ)
Voz sintética con **Sol AI** (https://www.buildsol.ai/) para hacer la web más humana. Solo voz sintética; no es reconocimiento de voz. Requiere verificar API, límites, clave y privacidad **[no verificado]**.

## 7. Fuera de alcance
| Elemento | Motivo |
|---|---|
| Aplicación móvil Voz Propia | Ya existe; es de otros integrantes |
| Reconocimiento de voz propio (Web Speech) | Riesgos de privacidad, español local y ruido; Voice Access del sistema cumple la función (INV §c) |
| ~~Puntero facial propio~~ (entra el 15 de diciembre) | Luz, fatiga, privacidad biométrica y rendimiento (INV §c) eran el motivo de excluirlo. Por pedido de alex la cámara entra como **pulsador** del barrido (ADR-22) y como **puntero con la cabeza** (ADR-24), con esos riesgos tratados; la guía hablada usa la voz del navegador (ADR-23). Espacio sigue como respaldo |
| Voice Access, NVDA y demás tecnologías de apoyo | No se implementan; se prueba compatibilidad |
| Datos reales, integración con sistemas UNCP reales | Regla de la guía: datos ficticios |
| Recuperación de contraseña, adjuntar archivos, 2FA | Requieren backend real o diálogos del sistema; diferidos |
| Decisión de stack, hosting y backend | Fase F3; los requisitos solo marcan dependencia |
| Pruebas con personas con discapacidad real | No hay acceso previsto; cualquier afirmación de «accesible» es hipótesis hasta probarla (INV §c, riesgo 10) |

## 8. Objetivos medibles
| ID | Objetivo | Medida de éxito | Requisitos |
|---|---|---|---|
| OBJ-01 | Matrícula completa con un solo botón | 3 de 3 ejecuciones consecutivas del flujo con solo la tecla Espacio | RF-BAR-01 |
| OBJ-02 | Esfuerzo acotado | ≤ 80 activaciones del pulsador (supuesto, ver doc. 05) | RNF-INT-23 |
| OBJ-03 | Nada depende de la velocidad | 100% de los temporizadores extensibles; 0 mensajes que desaparezcan solos | RNF-INT-26, RF-ERR-07 |
| OBJ-04 | No perder el trabajo | 0 pérdidas en 20 recargas con autoguardado | RF-BOR-01, RNF-FIA-02 |
| OBJ-05 | Criterios WCAG del grupo | 2.1.1, 2.1.2, 2.4.7, 2.5.1 y 2.5.8 con evidencia reproducible (responsable de la evaluación WCAG) | RF-NAV-01…03, RF-NAV-13, RNF-INT-01 |
| OBJ-06 | Compatibilidad con voz del sistema | 100% de controles del flujo activables con Voice Access de Windows | RNF-COM-02 |
| OBJ-07 | Personalización demostrable | Cambio en vivo de ≥ 2 ajustes en ≤ 300 ms durante la demo | RF-AJU-09 |
| OBJ-08 | Calidad verificable | 100% de requisitos Must con caso de prueba | RNF-MAN-08 |

## 9. Stakeholders
| Quién | Rol | Interés |
|---|---|---|
| alex (responsable de la web) | Responsable de la web; decide el alcance | Entregar web, documentación y repo defendibles |
| Responsable de diseño inclusivo | Tecnologías de apoyo y diseño inclusivo | Su guía de diseño (J06) y matriz de personalización (J07) alimentan los umbrales de UI |
| Responsable de la evaluación WCAG | Evaluación WCAG 2.2 AA | Define procedimientos (F03) y ejecuta la matriz WCAG web (F06) |
| Responsable de pruebas funcionales | Calidad y pruebas funcionales | Casos y resultados (R02, R06); verifica los funcionales |
| Responsable de investigación y consolidación del informe | Investigación y consolidación del informe | Recibe las secciones web para Word y Canva |
| Responsable de documentación móvil | Documentación móvil | Dependencia mínima; evitar contradicciones con Voz Propia |
| Docente de IS066B | Evalúa con la rúbrica | Criterios C2 (simulación web), C3, C4, C5 |
| Estudiantes con discapacidad motora severa (usuarios finales) | Beneficiarios | **No participan en este trabajo**; sus necesidades provienen de literatura (doc. 01) |

## 10. Restricciones conocidas
- Tiempo y alcance del curso; exposición presencial de 10 min (4 diapositivas + 8 simulación + 3 preguntas, según la hoja del docente); la guía dice 6 integrantes y la consigna 5 (pregunta abierta).
- Rúbrica: 5 criterios de 4 puntos; las 5 dimensiones técnicas pesan 0,20, 0,20, 0,20, 0,25 y 0,15.
- Marco normativo: Ley 29973 y RS 001-2025-PCM/SGTD (anexo técnico **no leído**; no afirmar nivel de conformidad exigido).
- La guía advierte: no declarar conformidad AA completa solo por cinco criterios.
