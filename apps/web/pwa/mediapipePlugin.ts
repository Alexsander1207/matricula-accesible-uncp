import { copyFileSync, createReadStream, existsSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/** Runtime de MediaPipe que la web sirve desde su propio dominio (ADR-22): sin CDN. */
export const MEDIAPIPE_WASM = ['vision_wasm_internal.js', 'vision_wasm_internal.wasm'] as const;

function source(file: string): string {
  return createRequire(import.meta.url).resolve(`@mediapipe/tasks-vision/${file}`);
}

/**
 * Copia el wasm de @mediapipe/tasks-vision a dist/mediapipe/wasm al compilar y lo sirve en
 * desarrollo. Así la cámara funciona sin internet después del primer uso (el Service Worker
 * lo guarda al pedirlo) y la CSP solo necesita 'self' más 'wasm-unsafe-eval'.
 */
export function mediapipe(): Plugin {
  let outDir = 'dist';
  return {
    name: 'uncp:mediapipe',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    configureServer(server) {
      server.middlewares.use('/mediapipe/wasm', (req, res, next) => {
        const name = (req.url ?? '').replace(/^\//, '').split('?')[0] ?? '';
        if (!MEDIAPIPE_WASM.includes(name as (typeof MEDIAPIPE_WASM)[number])) return next();
        res.setHeader('Content-Type', name.endsWith('.wasm') ? 'application/wasm' : 'text/javascript');
        createReadStream(source(name)).pipe(res);
      });
    },
    writeBundle() {
      const dir = join(outDir, 'mediapipe', 'wasm');
      mkdirSync(dir, { recursive: true });
      for (const file of MEDIAPIPE_WASM) {
        const from = source(file);
        if (!existsSync(from)) throw new Error(`Falta ${file} de @mediapipe/tasks-vision`);
        copyFileSync(from, join(dir, file));
      }
    },
  };
}
