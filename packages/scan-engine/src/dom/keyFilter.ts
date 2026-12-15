/**
 * Filtro de teclas en fase de captura (regla H0, modo D): mientras el barrido está activo,
 * Espacio se consume en keydown Y keyup para que el navegador no active el elemento enfocado
 * (así cada pulsación produce exactamente una activación, la del motor).
 */
export interface KeyFilterHandlers {
  isActive(): boolean;
  onSwitch(): void;
  onManual(): void;
  onEscape(): boolean;
}

export function installKeyFilter(h: KeyFilterHandlers): () => void {
  let pendingKeyup = false;
  const down = (e: KeyboardEvent) => {
    if (!h.isActive()) return;
    if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      if (e.repeat) return;
      pendingKeyup = true;
      h.onSwitch();
      return;
    }
    if (e.key === 'Escape') {
      // Si hay un diálogo abierto, el navegador lo cierra; si no, se apaga el barrido.
      if (!document.querySelector('dialog[open]') && h.onEscape()) e.preventDefault();
      return;
    }
    if (e.key === 'Tab' || e.key.startsWith('Arrow')) h.onManual();
  };
  const up = (e: KeyboardEvent) => {
    if (e.key !== ' ' && e.code !== 'Space') return;
    if (h.isActive() || pendingKeyup) {
      // También se consume el keyup huérfano de la pulsación que apagó el barrido.
      e.preventDefault();
      e.stopPropagation();
      pendingKeyup = false;
    }
  };
  window.addEventListener('keydown', down, true);
  window.addEventListener('keyup', up, true);
  return () => {
    window.removeEventListener('keydown', down, true);
    window.removeEventListener('keyup', up, true);
  };
}

/** Gesto de activación: 3 Espacios en ≤3 s con el foco fuera de un control (§2). */
export interface TripleSpace {
  dispose(): void;
  /** Tras responder «No», ignora el gesto 3 s. */
  inhibit(): void;
}

export function installTripleSpace(onGesture: () => void, isScanActive: () => boolean): TripleSpace {
  let presses: number[] = [];
  let inhibitUntil = 0;
  const handler = (e: KeyboardEvent) => {
    if (isScanActive() || e.repeat || (e.key !== ' ' && e.code !== 'Space')) return;
    const t = performance.now();
    if (t < inhibitUntil) return;
    const target = document.activeElement as HTMLElement | null;
    const interactive = target?.closest('a[href],button,input,select,textarea,summary,[role="button"],[role="switch"],[contenteditable="true"]');
    if (interactive) {
      presses = [];
      return;
    }
    presses = [...presses.filter((p) => t - p <= 3000), t];
    if (presses.length >= 3) {
      presses = [];
      e.preventDefault();
      onGesture();
    }
  };
  window.addEventListener('keydown', handler, true);
  return {
    dispose: () => window.removeEventListener('keydown', handler, true),
    inhibit: () => {
      inhibitUntil = performance.now() + 3000;
    },
  };
}
