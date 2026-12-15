import { describe, expect, it } from 'vitest';
import { current, focusOn, initialState, press, reconcile, start, tick, type MachineConfig } from './machine';
import { buildTree, EXIT_LABEL, type ScanGroupSpec } from './tree';

const items = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => ({ id: `${prefix}${i}`, label: `${prefix}${i}` }));
const G = (id: string, priority: number, n: number): ScanGroupSpec => ({ id, label: id, priority, items: items(id, n) });
const cfg: MachineConfig = { maxCycles: 3, reposeMs: 1000, urgent: false };

describe('árbol de barrido', () => {
  it('ordena por prioridad y agrega «Salir» al final', () => {
    const t = buildTree([G('menu', 30, 3), G('main', 10, 2)]);
    expect(t.map((n) => n.id)).toEqual(['main', 'menu', '__exit']);
    expect(t.at(-1)?.label).toBe(EXIT_LABEL);
  });
  it('agrega «Volver» al final de cada grupo', () => {
    const t = buildTree([G('main', 10, 2)]);
    const g = t[0]!;
    expect(g.kind === 'group' && g.children.at(-1)?.kind).toBe('back');
  });
  it('colapsa grupos de un solo elemento', () => {
    const t = buildTree([G('solo', 10, 1)]);
    expect(t[0]).toMatchObject({ kind: 'item', id: 'solo0' });
  });
  it('omite grupos vacíos', () => expect(buildTree([G('vacio', 10, 0)]).map((n) => n.kind)).toEqual(['exit']));
  it('divide grupos con más de 7 elementos para no pasar de 8 con «Volver»', () => {
    const t = buildTree([G('main', 10, 10)]);
    for (const n of t) if (n.kind === 'group') expect(n.children.length).toBeLessThanOrEqual(8);
  });
  it('nunca pasa de 7 entradas en la raíz contando «Salir»', () => {
    const groups = Array.from({ length: 10 }, (_, i) => G(`g${i}`, i, 2));
    expect(buildTree(groups).length).toBeLessThanOrEqual(7);
  });
  it('en diálogos pequeños barre plano y sin «Salir»', () => {
    const t = buildTree([G('a', 10, 2), G('b', 20, 2)], { dialog: true });
    expect(t.map((n) => n.kind)).toEqual(['item', 'item', 'item', 'item']);
  });
});

describe('máquina de estados', () => {
  const root = buildTree([G('main', 10, 3), G('menu', 30, 2)]);
  it('empieza en el primer grupo (contenido principal)', () => {
    expect(current(root, start(0, cfg))?.id).toBe('main');
  });
  it('avanza con cada paso y da la vuelta', () => {
    let s = start(0, cfg);
    [s] = tick(root, s, cfg);
    expect(current(root, s)?.id).toBe('menu');
    [s] = tick(root, s, cfg);
    [s] = tick(root, s, cfg);
    expect(s.index).toBe(0);
    expect(s.cycles).toBe(1);
  });
  it('se pausa tras 3 vueltas sin actividad', () => {
    let s = start(0, cfg);
    const effects: string[] = [];
    for (let i = 0; i < 9; i++) {
      const [n, e] = tick(root, s, cfg);
      s = n;
      effects.push(...e.map((x) => x.type));
    }
    expect(s.status).toBe('paused');
    expect(effects).toContain('paused');
  });
  it('con una sola opción da al menos 8 pasos antes de pausar', () => {
    const one = buildTree([G('solo', 10, 1)]).slice(0, 1);
    const slow = { ...cfg, minPauseSteps: 8 };
    let s = start(0, slow);
    for (let i = 0; i < 7; i++) [s] = tick(one, s, slow);
    expect(s.status).toBe('scanning');
    [s] = tick(one, s, slow);
    expect(s.status).toBe('paused');
  });
  it('no se pausa en diálogos urgentes', () => {
    const urgent = { ...cfg, urgent: true };
    let s = start(0, urgent);
    for (let i = 0; i < 30; i++) [s] = tick(root, s, urgent);
    expect(s.status).toBe('scanning');
  });
  it('ignora pulsaciones durante el reposo de 1 s', () => {
    const s = start(0, cfg);
    const [after] = press(root, s, 500, cfg);
    expect(after).toEqual(s);
  });
  it('entrar a un grupo y activar un elemento lleva el cursor al siguiente', () => {
    let s = start(0, cfg);
    [s] = press(root, s, 1000, cfg);
    expect(s.groupIndex).toBe(0);
    const [s2, e] = press(root, s, 2000, cfg);
    expect(e).toEqual([{ type: 'activate', id: 'main0' }]);
    expect(current(root, s2)?.id).toBe('main1');
  });
  it('un elemento con repetición deja el cursor en el mismo lugar', () => {
    const r = buildTree([{ id: 'v', label: 'v', priority: 10, items: [{ id: 'mas', label: 'más', repeat: true }, { id: 'x', label: 'x' }] }]);
    let s = start(0, cfg);
    [s] = press(r, s, 1000, cfg);
    const [s2] = press(r, s, 2000, cfg);
    expect(current(r, s2)?.id).toBe('mas');
  });
  it('«Volver» regresa a la raíz en el grupo siguiente', () => {
    let s = start(0, cfg);
    [s] = press(root, s, 1000, cfg);
    s = { ...s, index: 3 }; // «Volver»
    [s] = press(root, s, 2000, cfg);
    expect(s.groupIndex).toBeNull();
    expect(current(root, s)?.id).toBe('menu');
  });
  it('«Salir» apaga el barrido', () => {
    let s = { ...start(0, cfg), index: 2 };
    const [off, e] = press(root, s, 2000, cfg);
    s = off;
    expect(s.status).toBe('off');
    expect(e).toEqual([{ type: 'exit' }]);
  });
  it('una pulsación en pausa reanuda sin activar nada', () => {
    const s = { ...start(0, cfg), status: 'paused' as const };
    const [r, e] = press(root, s, 2000, cfg);
    expect(r.status).toBe('scanning');
    expect(e).toEqual([{ type: 'resumed' }]);
  });
  it('apagado no reacciona', () => expect(press(root, initialState, 5000, cfg)[0]).toEqual(initialState));
  it('conserva el índice si desaparece un elemento (E-10)', () => {
    const s = { ...start(0, cfg), groupIndex: 0, index: 2 };
    const smaller = buildTree([G('main', 10, 2), G('menu', 30, 2)]);
    expect(reconcile(smaller, s).index).toBe(2);
    const tiny = buildTree([G('main', 10, 1)]);
    expect(reconcile(tiny, s).groupIndex).toBeNull();
  });
  it('se ubica en el elemento enfocado al volver del modo manual', () => {
    const s = focusOn(root, start(0, cfg), 'menu1');
    expect(current(root, s)?.id).toBe('menu1');
  });
});
