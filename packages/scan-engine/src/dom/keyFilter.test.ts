// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { installKeyFilter, installTripleSpace } from './keyFilter';

const key = (type: 'keydown' | 'keyup', init: KeyboardEventInit = {}) => {
  const e = new KeyboardEvent(type, { key: ' ', code: 'Space', bubbles: true, cancelable: true, ...init });
  document.activeElement?.dispatchEvent(e) ?? window.dispatchEvent(e);
  return e;
};

describe('[RF-BAR-03] filtro de Espacio en captura (regla H0)', () => {
  let dispose: () => void = () => {};
  afterEach(() => dispose());

  it('consume keydown y keyup de Espacio y llama una vez al motor', () => {
    const onSwitch = vi.fn();
    dispose = installKeyFilter({ isActive: () => true, onSwitch, onManual: vi.fn(), onEscape: () => true });
    const button = document.createElement('button');
    const native = vi.fn();
    button.addEventListener('keydown', native);
    button.addEventListener('keyup', native);
    document.body.append(button);
    button.focus();
    const d = key('keydown');
    const u = key('keyup');
    expect(d.defaultPrevented).toBe(true);
    expect(u.defaultPrevented).toBe(true);
    expect(native).not.toHaveBeenCalled();
    expect(onSwitch).toHaveBeenCalledTimes(1);
  });
  it('ignora la autorrepetición de la tecla', () => {
    const onSwitch = vi.fn();
    dispose = installKeyFilter({ isActive: () => true, onSwitch, onManual: vi.fn(), onEscape: () => true });
    key('keydown');
    key('keydown', { repeat: true });
    expect(onSwitch).toHaveBeenCalledTimes(1);
  });
  it('consume el keyup huérfano de la pulsación que apagó el barrido', () => {
    let active = true;
    dispose = installKeyFilter({ isActive: () => active, onSwitch: () => (active = false), onManual: vi.fn(), onEscape: () => true });
    key('keydown');
    expect(key('keyup').defaultPrevented).toBe(true);
  });
  it('apagado no interfiere con Espacio', () => {
    dispose = installKeyFilter({ isActive: () => false, onSwitch: vi.fn(), onManual: vi.fn(), onEscape: () => true });
    expect(key('keydown').defaultPrevented).toBe(false);
  });
  it('Tab pasa a modo manual', () => {
    const onManual = vi.fn();
    dispose = installKeyFilter({ isActive: () => true, onSwitch: vi.fn(), onManual, onEscape: () => true });
    key('keydown', { key: 'Tab', code: 'Tab' });
    expect(onManual).toHaveBeenCalled();
  });
});

describe('[RF-BAR-01] gesto de 3 Espacios', () => {
  it('3 pulsaciones con el foco fuera de un control abren la confirmación', () => {
    const onGesture = vi.fn();
    const g = installTripleSpace(onGesture, () => false);
    (document.activeElement as HTMLElement | null)?.blur();
    key('keydown');
    key('keydown');
    key('keydown');
    expect(onGesture).toHaveBeenCalledTimes(1);
    g.dispose();
  });
  it('no se dispara con el foco en un botón', () => {
    const onGesture = vi.fn();
    const g = installTripleSpace(onGesture, () => false);
    const b = document.createElement('button');
    document.body.append(b);
    b.focus();
    key('keydown');
    key('keydown');
    key('keydown');
    expect(onGesture).not.toHaveBeenCalled();
    g.dispose();
  });
  it('tras responder «No» se inhibe 3 s', () => {
    const onGesture = vi.fn();
    const g = installTripleSpace(onGesture, () => false);
    (document.activeElement as HTMLElement | null)?.blur();
    g.inhibit();
    key('keydown');
    key('keydown');
    key('keydown');
    expect(onGesture).not.toHaveBeenCalled();
    g.dispose();
  });
});
