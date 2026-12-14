---
name: Fuentes, leyendas y marcas de los requisitos
description: Qué significan los códigos de fuente y las marcas de verificación.
version: 0.1
estado: Propuesto (pendiente de revisión de alex)
fecha: 2026-12-14
---

# 06 · Fuentes, leyendas y marcas

## Marcas

- **[L]** leído en la fuente durante la investigación. **[no releído]** el criterio WCAG se cita por conocimiento general y no se releyó su página en esta sesión: el responsable de la evaluación WCAG debe confirmarlo. **[I]** inferencia. **[NV]** no verificado. **SUPUESTO** valor propuesto sin fuente, a validar.

## Códigos de fuente

| Código | Qué es |
|---|---|
| VIS | [00-vision.md](00-vision.md): visión cerrada del 2026-12-14 |
| INV | `/investigacion/estado_del_arte_web_accesible_motora.md` (§1 barreras, §3 técnico, §4 normativa, §(c) riesgos, §(d) preguntas) |
| GUI | Guía de tareas del Grupo 05 (actividades A01–A09, R01–R10, casos PF-01…PF-07, anexo 01) |
| CON | Consigna de trabajo final (hojas Consigna General, Distribución Grupos, Requisitos Técnicos D1–D5, Rúbrica) |
| Plan Fx | Fases del plan del proyecto (memoria del proyecto) |
| análisis propio | Modelo de costo de barrido en [05](05-supuestos-conflictos-preguntas.md), es un cálculo, no un dato medido |
| supuesto | Decisión de diseño o umbral propuesto, sin fuente |

## Fuentes externas citadas (todas vía INV)

- W3C WAI, barreras físicas: https://www.w3.org/WAI/people-use-web/abilities-barriers/physical [L]
- WebAIM, encuesta motora 2013 (n=46): https://webaim.org/projects/motordisabilitysurvey [L]
- Lewis y Venkatasubramanian, CHI 2021 (n=8): https://par.nsf.gov/servlets/purl/10296072 [L]
- BBC, pruebas con Voice Access Android: https://bbc.github.io/accessibility-news-and-you/assistive-technology/testing-steps/voice-access-android.html [L]
- Microsoft, Voice Access preguntas frecuentes: https://support.microsoft.com/en-US/accessibility/windows/voice-access/voice-access-frequently-asked-questions-faqs [L]
- Ley 29973 art. 23.2 y 38.1; RS 001-2025-PCM/SGTD (anexo no leído): ver INV §4
- ISO/IEC 25010:2023, extracto: https://cdn.standards.iteh.ai/samples/78176/13ff8ea97048443f99318920757df124/ISO-IEC-25010-2023.pdf (extracto parcial)
- SWEBOK V4.0, cap. 1 Software Requirements: https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics (índice de temas leído; contenido de los temas no leído)

## Alineación con SWEBOK V4.0 (cap. 1, Software Requirements)

Solo se usa el índice de temas verificado; no se cita contenido del libro.

| Tema SWEBOK V4.0 | Dónde se aplica |
|---|---|
| 1.4 Funcionales, 1.5 No funcionales, 1.6 Restricciones tecnológicas, 1.7 Restricciones de calidad de servicio | docs 02 y 03; restricciones tecnológicas diferidas a F3 (campo «Dependencia externa») |
| 2 Elicitación (fuentes, técnicas) | [01-personas.md](01-personas.md), investigación, guía y consigna; sin usuarios reales (limitación) |
| 3 Análisis (3.4 Conflictos) | [05](05-supuestos-conflictos-preguntas.md): conflictos y modelo de costo |
| 4 Especificación (4.2 lenguaje natural estructurado, 4.3 criterios de aceptación, 4.5 atributos adicionales) | fichas con descripción «El sistema deberá…», criterio Dado/Cuando/Entonces o umbral, y atributos |
| 5 Validación (5.1 revisiones, 5.3 prototipado) | fase F2 y revisión de alex; método de verificación por requisito |
| 6 Gestión (6.2 control de cambios) | campos estado y versión; cambios mediante pull request cuando exista la repo |
| 7.2 Priorización, 7.3 Trazabilidad | MoSCoW y `04-matriz-trazabilidad-completa.csv` (matriz técnica que se mantiene fuera de la repo) |

## Criterios WCAG 2.2 citados

| Criterio | Nivel | Releído en la investigación |
|---|---|---|
| [1.3.1 Información y relaciones](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) | A | No releído |
| [1.3.2 Secuencia con significado](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html) | A | No releído |
| [1.3.4 Orientación](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html) | AA | No releído |
| [1.3.5 Identificar el propósito de la entrada](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html) | AA | No releído |
| [1.4.1 Uso del color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | A | No releído |
| [1.4.3 Contraste (mínimo)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | AA | No releído |
| [1.4.4 Cambio de tamaño del texto](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) | AA | No releído |
| [1.4.6 Contraste (mejorado)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html) | AAA | No releído |
| [1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | AA | No releído |
| [1.4.11 Contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | AA | No releído |
| [1.4.12 Espaciado del texto](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) | AA | No releído |
| [1.4.13 Contenido con hover o foco](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) | AA | No releído |
| [2.1.1 Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) | A | No releído |
| [2.1.2 Sin trampas de teclado](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) | A | Sí [L] |
| [2.1.4 Atajos de teclas de carácter](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html) | A | No releído |
| [2.2.1 Tiempo ajustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) | A | Sí [L] |
| [2.2.2 Pausar, detener, ocultar](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) | A | No releído |
| [2.3.1 Umbral de tres destellos](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) | A | No releído |
| [2.3.3 Animación a partir de interacciones](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | AAA | No releído |
| [2.4.1 Evitar bloques](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html) | A | No releído |
| [2.4.2 Titulado de páginas](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html) | A | No releído |
| [2.4.3 Orden del foco](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) | A | No releído |
| [2.4.6 Encabezados y etiquetas](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) | AA | No releído |
| [2.4.7 Foco visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) | AA | Sí [L] |
| [2.4.11 Foco no oculto (mínimo)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | AA | No releído |
| [2.5.1 Gestos del puntero](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html) | A | Sí [L] |
| [2.5.2 Cancelación del puntero](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html) | A | No releído |
| [2.5.3 Etiqueta en el nombre](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) | A | No releído |
| [2.5.5 Tamaño del objetivo (mejorado)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | AAA | No releído |
| [2.5.7 Movimientos de arrastre](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) | AA | No releído |
| [2.5.8 Tamaño del objetivo (mínimo)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | AA | Sí [L] |
| [3.1.1 Idioma de la página](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html) | A | No releído |
| [3.2.1 Al recibir el foco](https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html) | A | No releído |
| [3.2.2 Al introducir datos](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html) | A | No releído |
| [3.2.3 Navegación coherente](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html) | AA | No releído |
| [3.2.4 Identificación coherente](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html) | AA | No releído |
| [3.2.6 Ayuda coherente](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html) | A | No releído |
| [3.3.1 Identificación de errores](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) | A | No releído |
| [3.3.2 Etiquetas o instrucciones](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) | A | No releído |
| [3.3.3 Sugerencias ante errores](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) | AA | No releído |
| [3.3.4 Prevención de errores (legales, financieros, datos)](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html) | AA | No releído |
| [3.3.7 Entrada redundante](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html) | A | No releído |
| [3.3.8 Autenticación accesible (mínimo)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) | AA | Sí [L] |
| [4.1.2 Nombre, función, valor](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) | A | No releído |
| [4.1.3 Mensajes de estado](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | AA | No releído |

Nota: 2.4.13 y 2.5.5 son AAA y se citan solo como referencia de diseño; el trabajo apunta a AA. Un cumplimiento AA completo no se declara solo con los cinco criterios prioritarios del grupo (advertencia de la guía a Franklin).