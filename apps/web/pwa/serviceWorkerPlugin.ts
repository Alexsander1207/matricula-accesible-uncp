import { createHash } from 'node:crypto';
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { Plugin } from 'vite';

/** Archivos de public/ (fuentes, favicon) que también se precargan. */
function listPublic(dir: string, root = dir): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? listPublic(full, root) : [relative(root, full).split(sep).join('/')];
  });
}

/**
 * Código del Service Worker (contenedor «Service Worker» del C4 nivel 2, RNF-FIA-04).
 * - Precarga el paquete completo al instalarse: la demo funciona sin conexión.
 * - Navegación: red primero y, sin red, el index.html guardado (la SPA enruta sola).
 * - Recursos: caché primero (sus nombres llevan hash, nunca cambian).
 * - Al activarse borra las cachés de versiones anteriores.
 */
export function serviceWorkerSource(version: string, files: string[]): string {
  return `/* Generado al compilar por pwa/serviceWorkerPlugin.ts. No editar. */
const CACHE = 'uncp-matricula-${version}';
const PRECACHE = ${JSON.stringify(['/', ...files.map((f) => `/${f}`)])};

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('uncp-matricula-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          if (response.ok) caches.open(CACHE).then((cache) => cache.put('/index.html', copy));
          return response;
        })
        .catch(() => caches.match('/index.html')),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => hit || fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    })),
  );
});
`;
}

/**
 * Archivos grandes que solo usa quien activa el gesto de cámara (unos 19 MB): no se precargan;
 * el Service Worker los guarda la primera vez que se piden (caché primero) y luego funcionan
 * sin conexión. Ver ADR-22.
 */
export function isOnDemand(file: string): boolean {
  return file.startsWith('mediapipe/');
}

/**
 * Plugin de Vite que escribe dist/sw.js con la lista de precarga del build.
 * Reemplaza a vite-plugin-pwa (ADR del stack): mismo comportamiento para la demo,
 * sin dependencias nuevas. Ver docs/03-arquitectura/06-implementacion.md (D9).
 */
export function serviceWorker(): Plugin {
  let outDir = 'dist';
  let publicDir = 'public';
  return {
    name: 'uncp:service-worker',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      outDir = config.build.outDir;
      publicDir = config.publicDir;
    },
    writeBundle(_options, bundle) {
      const files = [...new Set([...Object.keys(bundle), ...listPublic(publicDir)])]
        .filter((f) => !f.endsWith('.map') && f !== 'sw.js' && !isOnDemand(f))
        .sort();
      const version = createHash('sha256').update(files.join('\n')).digest('hex').slice(0, 12);
      writeFileSync(join(outDir, 'sw.js'), serviceWorkerSource(version, files));
    },
  };
}
