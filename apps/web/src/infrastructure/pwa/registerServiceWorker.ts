/**
 * Registra el Service Worker en producción (C4 nivel 2, RNF-FIA-04).
 * En desarrollo y en pruebas no se registra, para no servir archivos viejos.
 */
export function registerServiceWorker(): void {
  if (!import.meta.env.PROD || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* Sin Service Worker la app funciona igual, solo que necesita red. */
    });
  });
}
