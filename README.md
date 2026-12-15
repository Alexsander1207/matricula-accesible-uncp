# Portal de matrícula accesible (UNCP)

Trabajo académico del curso **Discapacidad y Accesibilidad (IS066B)**, UNCP, Grupo 5. Propone un portal del estudiante en el que una persona con **discapacidad motora severa en miembros superiores** pueda matricularse en cursos sola, sin cuidador y sin perder cupo.

> **Todos los datos son ficticios.** El portal está ambientado en la UNCP solo como contexto de la demostración; no es un sistema oficial ni usa datos reales de estudiantes.

## Estado

Fase de **requisitos** (v0.1, propuesto, en revisión). Todavía no hay código. Siguientes etapas: diseño (sistema de diseño y prototipos), arquitectura (ADR y diagramas C4) e implementación.

## Idea central

- Canal principal: teclado, foco visible y **pulsador**. En la demostración el pulsador se simula con la tecla Espacio (limitación declarada).
- **Modo de barrido propio** dentro de la web, que recorre y selecciona con un solo botón.
- Voz sintética y otras mejoras quedan para una etapa posterior.
- Criterios WCAG 2.2 prioritarios del grupo: 2.1.1, 2.1.2, 2.4.7, 2.5.1 y 2.5.8.

## Estructura

```
docs/
├── 00-investigacion/   Estado del arte de web accesible para discapacidad motora
├── 01-requisitos/      Visión, personas, requisitos funcionales y no funcionales,
│                       supuestos, fuentes y recorte del Release 1 (demo)
├── 02-diseno/          User flow, sistema de diseño, contraste y modo de barrido
└── 03-arquitectura/    ADR, modelo C4, UML e implementación (D1 a D10)
```

Empieza por [docs/01-requisitos/README.md](docs/01-requisitos/README.md). Las tablas CSV y el catálogo en Excel se mantienen fuera de la repo.

## Voz de Sol (bienvenida)

La bienvenida habla con la voz de Sol a través de la función `api/voz.ts` (ADR-25). La clave va solo en Vercel:

1. Vercel → proyecto → **Settings → Environment Variables** → `SOL_API_KEY` (marcada como *Sensitive*), para Production y Preview. Opcional: `SOL_VOICE_ID` con un id del catálogo de Sol.
2. Volver a desplegar para que la función la lea.
3. Probar: `https://<dominio>/api/voz?id=inicio-hola` debe devolver un MP3. Sin clave responde 503 y la app usa la voz del navegador.

Nunca pongas la clave con prefijo `VITE_` ni en el repositorio: `.env.example` la deja vacía.
