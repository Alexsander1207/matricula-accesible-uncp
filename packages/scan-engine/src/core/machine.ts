import type { ScanNode } from './tree';

/** Máquina de estados del barrido (especificación §4–§6). Pura y determinista. */
export type Status = 'off' | 'scanning' | 'paused' | 'manual';

export interface MachineState {
  status: Status;
  /** Índice del grupo abierto en la raíz, o null si se barre la raíz. */
  groupIndex: number | null;
  index: number;
  /** Vueltas completas sin actividad en el nivel actual. */
  cycles: number;
  /** Instante (ms) desde el que se aceptan pulsaciones (reposo D). */
  acceptAfter: number;
}

export type Effect =
  | { type: 'activate'; id: string }
  | { type: 'exit' }
  | { type: 'paused' }
  | { type: 'resumed' };

export interface MachineConfig {
  maxCycles: number;
  reposeMs: number;
  /** En diálogos urgentes no se pausa por inactividad. */
  urgent: boolean;
  /**
   * Pasos mínimos antes de pausar. Con una sola opción (p. ej. «Entendido» en la práctica)
   * 3 vueltas serían solo 3 pasos; así la persona siempre tiene tiempo de pulsar.
   */
  minPauseSteps?: number;
}

export const initialState: MachineState = { status: 'off', groupIndex: null, index: 0, cycles: 0, acceptAfter: 0 };

export function level(root: ScanNode[], s: MachineState): ScanNode[] {
  if (s.groupIndex === null) return root;
  const g = root[s.groupIndex];
  return g && g.kind === 'group' ? g.children : root;
}

export function current(root: ScanNode[], s: MachineState): ScanNode | undefined {
  return level(root, s)[s.index];
}

export function start(now: number, cfg: MachineConfig): MachineState {
  return { status: 'scanning', groupIndex: null, index: 0, cycles: 0, acceptAfter: now + cfg.reposeMs };
}

/** Avance automático de un paso. */
export function tick(root: ScanNode[], s: MachineState, cfg: MachineConfig): [MachineState, Effect[]] {
  if (s.status !== 'scanning') return [s, []];
  const list = level(root, s);
  if (list.length === 0) return [s, []];
  const next = s.index + 1;
  if (next < list.length) return [{ ...s, index: next }, []];
  const cycles = s.cycles + 1;
  if (!cfg.urgent && cycles >= cfg.maxCycles && cycles * list.length >= (cfg.minPauseSteps ?? 0)) {
    return [{ ...s, status: 'paused', index: 0, cycles }, [{ type: 'paused' }]];
  }
  return [{ ...s, index: 0, cycles }, []];
}

/** Pulsación del conmutador. */
export function press(root: ScanNode[], s: MachineState, now: number, cfg: MachineConfig): [MachineState, Effect[]] {
  if (s.status === 'off' || s.status === 'manual') return [s, []];
  if (now < s.acceptAfter) return [s, []];
  const rested = now + cfg.reposeMs;
  if (s.status === 'paused') {
    return [{ ...s, status: 'scanning', cycles: 0, acceptAfter: rested }, [{ type: 'resumed' }]];
  }
  const list = level(root, s);
  const node = list[s.index];
  if (!node) return [{ ...s, index: 0 }, []];
  switch (node.kind) {
    case 'group':
      return [{ ...s, groupIndex: s.index, index: 0, cycles: 0, acceptAfter: rested }, []];
    case 'back': {
      const from = s.groupIndex ?? 0;
      return [{ ...s, groupIndex: null, index: (from + 1) % Math.max(1, root.length), cycles: 0, acceptAfter: rested }, []];
    }
    case 'exit':
      return [{ ...initialState }, [{ type: 'exit' }]];
    case 'item': {
      const index = node.repeat ? s.index : (s.index + 1) % list.length;
      return [{ ...s, index, cycles: 0, acceptAfter: rested }, [{ type: 'activate', id: node.id }]];
    }
  }
}

/** Tras cambiar el árbol (mutaciones), conserva la posición dentro de los límites (E-10). */
export function reconcile(root: ScanNode[], s: MachineState): MachineState {
  if (s.groupIndex !== null) {
    const g = root[s.groupIndex];
    if (!g || g.kind !== 'group') return { ...s, groupIndex: null, index: Math.min(s.groupIndex, Math.max(0, root.length - 1)) };
  }
  const len = level(root, s).length;
  return len === 0 ? { ...s, index: 0 } : { ...s, index: Math.min(s.index, len - 1) };
}

/** Coloca el cursor en el nodo que contiene el id indicado (p. ej. el elemento enfocado). */
export function focusOn(root: ScanNode[], s: MachineState, id: string): MachineState {
  for (let gi = 0; gi < root.length; gi++) {
    const n = root[gi]!;
    if (n.id === id) return { ...s, groupIndex: null, index: gi };
    if (n.kind === 'group') {
      const ci = n.children.findIndex((c) => c.id === id);
      if (ci >= 0) return { ...s, groupIndex: gi, index: ci };
    }
  }
  return s;
}
