/** Modo presentador (ADR-21): VITE_PRESENTER_TOOLS=true o ?presentador=1 (se recuerda en la pestaña). */
const KEY = 'uncp-matricula:v1:presentador';

export function isPresenterMode(): boolean {
  if (import.meta.env.VITE_PRESENTER_TOOLS === 'true') return true;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('presentador') === '1') sessionStorage.setItem(KEY, '1');
    if (params.get('presentador') === '0') sessionStorage.removeItem(KEY);
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}
