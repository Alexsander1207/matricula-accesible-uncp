# 03 · Arquitectura

| Archivo | Contenido |
|---|---|
| [01-decisiones.md](01-decisiones.md) | 21 decisiones de arquitectura (ADR) con alternativas y consecuencias |
| [02-modelo-c4.md](02-modelo-c4.md) | Modelo C4: contexto, contenedores, componentes de la SPA y del motor de barrido |
| [03-uml.md](03-uml.md) | 9 diagramas UML: casos de uso, clases, secuencias, estados y despliegue |
| [06-implementacion.md](06-implementacion.md) | Del C4 al código: qué carpeta implementa cada componente y decisiones técnicas tomadas al programar (D1 a D10) |
| [diagramas/](diagramas/) | Fuente PlantUML del C4 (`c4-*.puml`) y del UML (`uml-*.puml`) |
| [figuras/](figuras/) | Figuras renderizadas (`C4_*.png`, `UML_*.png`) |

Regenerar figuras: `java -jar plantuml.jar -tpng -o ../figuras diagramas/*.puml` (requiere Graphviz).
