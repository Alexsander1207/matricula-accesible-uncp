import { describe, expect, it } from 'vitest';
import { isOnDemand, serviceWorkerSource } from './serviceWorkerPlugin';

describe('[RNF-FIA-04] Service Worker generado', () => {
  const source = serviceWorkerSource('abc123', ['index.html', 'assets/app-1a2b.js', 'fonts/x.woff2']);
  it('precarga la raíz y cada archivo del build', () => {
    expect(source).toContain(`const PRECACHE = ["/","/index.html","/assets/app-1a2b.js","/fonts/x.woff2"]`);
  });
  it('versiona la caché y borra las anteriores', () => {
    expect(source).toContain(`const CACHE = 'uncp-matricula-abc123'`);
    expect(source).toContain('caches.delete');
  });
  it('sin red responde la navegación con el index.html guardado', () => {
    expect(source).toContain(`.catch(() => caches.match('/index.html'))`);
  });
  it('no precarga el modelo de cámara: se guarda al usarlo por primera vez (ADR-22)', () => {
    expect(isOnDemand('mediapipe/face_landmarker.task')).toBe(true);
    expect(isOnDemand('mediapipe/wasm/vision_wasm_internal.wasm')).toBe(true);
    expect(isOnDemand('assets/app-1a2b.js')).toBe(false);
  });
});
