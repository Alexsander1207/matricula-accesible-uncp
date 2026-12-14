# 01 · Requisitos (v0.1, borrador para revisión)

Portal del estudiante accesible (UNCP, datos ficticios) para discapacidad motora severa en miembros superiores. Grupo 5, IS066B. Fase F1 del plan, actividad A01 de la guía.

| Archivo | Contenido |
|---|---|
| [00-vision.md](00-vision.md) | Visión, misión, alcance, fuera de alcance, objetivos medibles, stakeholders |
| [01-personas.md](01-personas.md) | Dos personas (P1 pulsador con barrido, P2 voz o cabeza) con recorridos y puntos de dolor |
| [02-requisitos-funcionales.md](02-requisitos-funcionales.md) | Fichas de requisitos funcionales por módulo |
| [03-requisitos-no-funcionales.md](03-requisitos-no-funcionales.md) | Fichas de requisitos no funcionales por característica ISO/IEC 25010:2023 |
| `Catalogo_de_requisitos.xlsx` (fuera de la repo) | **Catálogo para presentar**: tabla de funcionales, tabla de no funcionales (calidad o restricción) y una leyenda por tabla |
| Matriz CSV y catálogo en CSV (fuera de la repo) | Las tablas del catálogo y la matriz técnica completa (fuente, ISO, WCAG, dimensión, rúbrica, guía) se mantienen fuera de la repo; el catálogo para presentar está en Excel aparte |
| [05-supuestos-conflictos-preguntas.md](05-supuestos-conflictos-preguntas.md) | Modelo de costo, supuestos, conflictos, dependencias externas, riesgos y preguntas |
| [06-fuentes-y-leyendas.md](06-fuentes-y-leyendas.md) | Códigos de fuente, marcas, alineación con SWEBOK V4.0 y WCAG citados |
| [07-release-1-demo.md](07-release-1-demo.md) | Recorte Release 1 para la demo de 8 min, guion y qué falta para la etapa 2 |

## Cobertura
| | Must | Should | Could | Won't | Total |
|---|---|---|---|---|---|
| Funcionales | 90 | 73 | 22 | 4 | 189 |
| No funcionales | 39 | 32 | 7 | 0 | 78 |
| **Total** | 129 | 105 | 29 | 4 | 267 |

Verificador principal: pruebas funcionales 166, evaluación WCAG 80, desarrollo web 21, diseño inclusivo 0.

Estado de todos: Propuesto, v0.1. Ninguno fue validado con usuarios reales.

## Cómo se mantiene
Los .md se generan desde datos fuente que se mantienen fuera de la repo. Reglas de validación del generador: IDs únicos, dependencias existentes, subcaracterísticas ISO válidas y descripciones que empiecen con «El sistema deberá».

## Estándares usados
ISO/IEC/IEEE 29148 (estructura de requisitos), ISO/IEC 25010:2023 (calidad), SWEBOK V4.0 cap. 1 (proceso y clasificación), WCAG 2.2. Ver 06 para el alcance de la verificación de cada fuente.
