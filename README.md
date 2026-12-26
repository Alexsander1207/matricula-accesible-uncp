# Portal de matrícula accesible (UNCP)

Trabajo académico del curso **Discapacidad y Accesibilidad (IS066B)**, UNCP, Grupo 5. Propone un portal del estudiante en el que una persona con **discapacidad motora severa en miembros superiores** pueda matricularse en cursos sola, sin cuidador y sin perder cupo.

**Demo en línea:** https://matricula-accesible-uncp.vercel.app

> Proyecto académico. El portal está ambientado en la UNCP solo como contexto; no es un sistema oficial de la universidad.

## Qué hace

- **Barrido con un solo botón:** un motor propio recorre la página por grupos y elementos, y la persona elige con un pulsador. En la demo el pulsador es la tecla Espacio.
- **Puntero con la cabeza:** con la cámara, la persona mueve el puntero con la cabeza y selecciona al detenerse unos 2 segundos (MediaPipe Face Landmarker, servido desde el propio dominio).
- **Guía hablada:** la bienvenida explica cómo usar el portal en voz alta.
- **Matrícula completa:** cursos, secciones con aviso de cruce de horario, plan semanal, revisión y comprobante, con reserva de cupo por tiempo limitado.
- **Ajustes:** alto contraste y tamaño de letra.
- Criterios WCAG 2.2 prioritarios: 2.1.1, 2.1.2, 2.4.7, 2.5.1 y 2.5.8.

## Stack

React 19 · TypeScript 6 estricto · Vite 8 · Zustand · Zod · React Router · MediaPipe Tasks Vision · Vitest · Playwright con axe-core · Vercel. Monorepo con pnpm: `apps/web` (la app) y `packages/scan-engine` (motor de barrido en TypeScript puro, sin dependencias).

## Cómo correrlo

```bash
pnpm install
pnpm dev          # http://localhost:5173
pnpm test         # pruebas unitarias
pnpm typecheck
npx playwright test   # pruebas de punta a punta y de accesibilidad
```

Requiere Node 24 y pnpm 10.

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
