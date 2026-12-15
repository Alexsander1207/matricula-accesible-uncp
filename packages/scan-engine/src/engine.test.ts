// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createScanEngine, type ScanEngine } from './index';

/** El pulsador externo (gesto de cámara, ADR-22) usa la misma ruta que Espacio. */
describe('[RF-BAR-03] press(): pulsador externo', () => {
  let engine: ScanEngine;
  const clicked = vi.fn();

  beforeEach(() => {
    HTMLElement.prototype.scrollIntoView = () => {};
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 10, height: 10 } as DOMRect);
    document.body.innerHTML = `
      <main><h1 tabindex="-1">Inicio</h1>
        <div data-scan-group data-scan-label="Opciones">
          <button id="a">Uno</button><button id="b">Dos</button>
        </div>
      </main>`;
    document.getElementById('a')!.addEventListener('click', clicked);
    clicked.mockClear();
    engine = createScanEngine({ interval: 2, reposeMs: 0, announce: () => {} });
  });
  afterEach(() => {
    engine.destroy();
    vi.restoreAllMocks();
  });

  it('con el barrido apagado no hace nada y lo informa', () => {
    expect(engine.press()).toBe(false);
    expect(engine.getState().status).toBe('off');
  });

  it('con el barrido activo entra al grupo y luego activa el elemento, igual que Espacio', async () => {
    engine.enable();
    await new Promise((r) => setTimeout(r, 5));
    expect(engine.press()).toBe(true);
    await new Promise((r) => setTimeout(r, 30));
    expect(engine.press()).toBe(true);
    expect(clicked).toHaveBeenCalledTimes(1);
  });
});
