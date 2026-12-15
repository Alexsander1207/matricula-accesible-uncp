// @vitest-environment jsdom
/**
 * Prueba de humo: cada ruta se dibuja sin errores y deja un único h1 y un único main.
 * No reemplaza las pruebas e2e con axe; atrapa vistas rotas antes de desplegar.
 */
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { usePlanStore, useSessionStore } from '../application/stores';
import { services } from '../application/container';
import { routes } from './router';

const catalog = services().catalog.catalog();
const courses = catalog.courses;
const demoStudent = services().auth.demoAccount();

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

beforeAll(() => {
  window.matchMedia ??= ((query: string) => ({
    matches: false, media: query, onchange: null,
    addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };
  window.scrollTo = () => {};
});

let root: Root | undefined;
let host: HTMLElement | undefined;

afterEach(() => {
  act(() => root?.unmount());
  host?.remove();
});

function render(path: string) {
  host = document.createElement('div');
  document.body.append(host);
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  act(() => {
    root = createRoot(host!);
    root.render(<RouterProvider router={router} />);
  });
  return router;
}

const first = courses.find((c) => c.sections.some((s) => s.seats > 0))!;

describe('rutas', () => {
  it('ingreso sin sesión muestra el formulario', () => {
    render('/ingreso');
    expect(document.querySelectorAll('h1')).toHaveLength(1);
    expect(document.querySelectorAll('main')).toHaveLength(1);
    expect(document.querySelector('#codigo')).not.toBeNull();
  });

  describe('con sesión', () => {
    beforeAll(() => {
      useSessionStore.getState().signIn(demoStudent.code);
      usePlanStore.getState().load(demoStudent.code);
    });

    it.each(['/inicio', '/cursos', '/cursos?vista=todos&pagina=2', `/cursos/${first.code}`, '/mi-plan', '/no-existe'])('%s se dibuja', (path) => {
      render(path);
      expect(document.querySelectorAll('h1')).toHaveLength(1);
      expect(document.querySelectorAll('main')).toHaveLength(1);
    });

    it('mi plan, revisión y comprobante con un curso', () => {
      const section = first.sections.find((s) => s.seats > 0)!;
      act(() => { usePlanStore.getState().add({ courseCode: first.code, sectionId: section.id }); });
      render('/mi-plan');
      expect(document.body.textContent).toContain(first.name);
      act(() => root?.unmount()); host?.remove();
      render('/revision');
      expect(document.querySelector('table')).not.toBeNull();
      act(() => root?.unmount()); host?.remove();
      const enrollment = usePlanStore.getState().confirm();
      render(`/comprobante/${enrollment.id}`);
      expect(document.body.textContent).toContain(enrollment.id);
    });
  });
});
