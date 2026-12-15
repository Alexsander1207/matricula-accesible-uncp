/**
 * Motor de barrido para un pulsador (docs/02-diseno/03-especificacion-barrido.md, ADR-10/11).
 * Núcleo puro (core/) + adaptadores DOM (dom/) + temporizador (timing/).
 */
import { current, focusOn, initialState, level, press, reconcile, start, tick, type MachineConfig, type MachineState } from './core/machine';
import { buildTree, type ScanNode } from './core/tree';
import { activeRoot, readGroups } from './dom/domTree';
import { createHighlighter, type Highlighter } from './dom/highlighter';
import { installKeyFilter } from './dom/keyFilter';
import { createScheduler } from './timing/scheduler';

export { installTripleSpace, type TripleSpace } from './dom/keyFilter';
export { buildTree, type ScanGroupSpec, type ScanNode } from './core/tree';
export * as machine from './core/machine';

export type ScanStatus = 'off' | 'scanning' | 'paused' | 'manual';

export interface ScanState {
  status: ScanStatus;
  intervalSeconds: number;
  /** Texto del elemento o grupo resaltado. */
  label: string;
}

export interface ScanEngineOptions {
  root?: HTMLElement;
  interval: number;
  reposeMs?: number;
  maxCycles?: number;
  /** Mientras devuelva true el resaltado no avanza (p. ej. la guía hablada aún explica, ADR-25). */
  hold?: () => boolean;
  announce: (message: string, politeness?: 'polite' | 'assertive') => void;
}

export interface ScanEngine {
  enable(): void;
  disable(reason?: string): void;
  setInterval(seconds: number): void;
  /**
   * Pulsación de un pulsador que no es el teclado (p. ej. un gesto de cámara, ADR-22).
   * Equivale a Espacio. Devuelve false si el barrido está apagado.
   */
  press(): boolean;
  getState(): ScanState;
  subscribe(listener: (state: ScanState) => void): () => void;
  destroy(): void;
}

export const MIN_INTERVAL = 0.5;
export const MAX_INTERVAL = 6;
export const INTERVAL_STEP = 0.25;
export const DEFAULT_INTERVAL = 2;
export const OFF_MESSAGE = 'Barrido desactivado. Pulsa Espacio 3 veces para volver a activarlo.';

export function clampInterval(seconds: number): number {
  const stepped = Math.round(seconds / INTERVAL_STEP) * INTERVAL_STEP;
  return Math.min(MAX_INTERVAL, Math.max(MIN_INTERVAL, stepped));
}

const TEXT_INPUT = 'input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=range]),textarea,[contenteditable="true"]';

export function createScanEngine(options: ScanEngineOptions): ScanEngine {
  const root = options.root ?? document.body;
  const cfgBase = { maxCycles: options.maxCycles ?? 3, reposeMs: options.reposeMs ?? 1000, minPauseSteps: 8 };
  let interval = clampInterval(options.interval);
  let m: MachineState = { ...initialState };
  let tree: ScanNode[] = [];
  let elements = new Map<string, HTMLElement>();
  let urgent = false;
  let dialogStack: MachineState[] = [];
  let highlighter: Highlighter | null = null;
  let removeKeys: (() => void) | null = null;
  let observer: MutationObserver | null = null;
  let mutationTimer: ReturnType<typeof setTimeout> | undefined;
  let manualTimer: ReturnType<typeof setTimeout> | undefined;
  const listeners = new Set<(s: ScanState) => void>();
  const scheduler = createScheduler();
  const cfg = (): MachineConfig => ({ ...cfgBase, urgent });

  const state = (): ScanState => ({
    status: m.status,
    intervalSeconds: interval,
    label: current(tree, m)?.label ?? '',
  });
  const emit = () => {
    const s = state();
    listeners.forEach((l) => l(s));
    window.dispatchEvent(new CustomEvent('scan:state', { detail: s }));
  };

  const rebuild = () => {
    const { el, dialog } = activeRoot(root);
    urgent = !!dialog?.hasAttribute('data-scan-urgent');
    const read = readGroups(el);
    elements = read.elements;
    tree = buildTree(read.groups, { dialog: !!dialog });
    m = reconcile(tree, m);
  };

  const render = () => {
    if (!highlighter) return;
    if (m.status === 'off') {
      highlighter.showGroup(null, '');
      highlighter.showItem(null);
      return;
    }
    const node = current(tree, m);
    const groupNode = m.groupIndex !== null ? tree[m.groupIndex] : undefined;
    const groupEl = groupNode ? elements.get(groupNode.id.split('#')[0]!) ?? null : null;
    if (node?.kind === 'group') {
      highlighter.showGroup(elements.get(node.id.split('#')[0]!) ?? null, node.label);
      highlighter.showItem(null);
    } else {
      highlighter.showGroup(groupEl, groupNode?.label ?? '');
      const el = node && node.kind === 'item' ? elements.get(node.id) ?? null : null;
      highlighter.showItem(el);
      if (el) {
        // El foco real acompaña al resaltado (lectores de pantalla y estilos :focus-visible).
        el.focus({ preventScroll: true });
        el.scrollIntoView({ block: 'nearest' });
      } else if (node && (node.kind === 'exit' || node.kind === 'back')) {
        const bar = document.querySelector<HTMLElement>(node.kind === 'exit' ? '[data-scan-exit]' : '[data-scan-back]');
        highlighter.showItem(bar);
      }
    }
    emit();
  };

  const activate = (id: string) => {
    const el = elements.get(id);
    if (!el) return;
    window.dispatchEvent(new CustomEvent('scan:activity'));
    if (el.matches(TEXT_INPUT)) {
      el.focus();
      options.announce('Campo de texto listo. Escribe con el teclado y pulsa Tab para seguir.');
      enterManual();
      return;
    }
    el.click();
  };

  const step = () => {
    if (document.hidden || options.hold?.()) return;
    const [next, effects] = tick(tree, m, cfg());
    m = next;
    if (effects.some((e) => e.type === 'paused')) options.announce('Barrido en pausa. Pulsa Espacio para continuar.');
    render();
  };

  const onSwitch = () => {
    const [next, effects] = press(tree, m, performance.now(), cfg());
    const before = m;
    m = next;
    for (const e of effects) {
      if (e.type === 'activate') activate(e.id);
      if (e.type === 'exit') {
        disable();
        return;
      }
    }
    if (next !== before) scheduler.restart();
    // La activación puede cambiar el DOM (nueva vista, diálogo); se relee en el siguiente cuadro.
    requestAnimationFrame(() => {
      rebuild();
      render();
    });
  };

  const enterManual = () => {
    if (m.status === 'off') return;
    m = { ...m, status: 'manual' };
    emit();
    clearTimeout(manualTimer);
    // Sin teclas durante 2 pasos, el barrido continúa desde el elemento enfocado.
    manualTimer = setTimeout(resumeFromFocus, interval * 2000);
  };

  function resumeFromFocus() {
    if (m.status !== 'manual') return;
    clearTimeout(manualTimer);
    rebuild();
    const focused = document.activeElement as HTMLElement | null;
    const id = focused?.dataset.scanId;
    m = { ...m, status: 'scanning', cycles: 0 };
    if (id) m = focusOn(tree, m, id);
    scheduler.restart();
    render();
  }

  const onView = () => {
    if (m.status === 'off') return;
    dialogStack = [];
    rebuild();
    m = { ...m, groupIndex: null, index: 0, cycles: 0 };
    render();
  };
  const onDialogOpen = () => {
    if (m.status === 'off') return;
    dialogStack.push(m);
    requestAnimationFrame(() => {
      rebuild();
      m = { ...m, groupIndex: null, index: 0, cycles: 0, status: 'scanning' };
      render();
    });
  };
  const onDialogClose = () => {
    if (m.status === 'off') return;
    requestAnimationFrame(() => {
      const prev = dialogStack.pop();
      rebuild();
      if (prev) m = reconcile(tree, { ...prev, acceptAfter: m.acceptAfter });
      render();
    });
  };
  const onVisibility = () => {
    if (document.hidden) scheduler.stop();
    else if (m.status === 'scanning') scheduler.start(interval * 1000, step);
  };

  function disable(reason?: string) {
    if (m.status === 'off' && !highlighter) return;
    m = { ...initialState };
    scheduler.stop();
    clearTimeout(manualTimer);
    removeKeys?.();
    removeKeys = null;
    observer?.disconnect();
    highlighter?.destroy();
    highlighter = null;
    window.removeEventListener('scan:view', onView);
    window.removeEventListener('scan:dialog-open', onDialogOpen);
    window.removeEventListener('scan:dialog-close', onDialogClose);
    document.removeEventListener('visibilitychange', onVisibility);
    const h1 = document.querySelector<HTMLElement>('main h1, h1');
    h1?.focus();
    options.announce(reason ?? OFF_MESSAGE);
    emit();
  }

  return {
    enable() {
      if (m.status !== 'off') return;
      highlighter = createHighlighter();
      rebuild();
      m = start(performance.now(), cfg());
      removeKeys = installKeyFilter({
        isActive: () => m.status !== 'off' && m.status !== 'manual',
        onSwitch,
        onManual: enterManual,
        onEscape: () => {
          disable();
          return true;
        },
      });
      observer = new MutationObserver(() => {
        clearTimeout(mutationTimer);
        mutationTimer = setTimeout(() => {
          if (m.status === 'off') return;
          rebuild();
          render();
        }, 50);
      });
      observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'disabled', 'open', 'aria-hidden', 'aria-disabled'] });
      window.addEventListener('scan:view', onView);
      window.addEventListener('scan:dialog-open', onDialogOpen);
      window.addEventListener('scan:dialog-close', onDialogClose);
      document.addEventListener('visibilitychange', onVisibility);
      scheduler.start(interval * 1000, step);
      options.announce(`Barrido activado. Pulsa Espacio para elegir. ${level(tree, m).length} opciones.`);
      render();
    },
    disable,
    setInterval(seconds) {
      interval = clampInterval(seconds);
      scheduler.setInterval(interval * 1000);
      emit();
    },
    press() {
      if (m.status === 'off') return false;
      if (m.status === 'manual') {
        // En modo manual (escribiendo), el pulsador externo devuelve el control al barrido.
        resumeFromFocus();
        return true;
      }
      onSwitch();
      return true;
    },
    getState: state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    destroy() {
      if (m.status !== 'off') disable('');
      listeners.clear();
    },
  };
}
