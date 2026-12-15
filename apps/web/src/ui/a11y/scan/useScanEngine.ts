import { useCallback, useEffect, useRef, useState } from 'react';
import { createScanEngine, installTripleSpace, type ScanEngine, type ScanState, type TripleSpace } from '@uncp/scan-engine';
import { useSettingsStore } from '../../../application/stores';
import { announce } from '../announcer';

export interface ScanBridge {
  /** Estado del motor para el indicador; null antes de montar. */
  state: ScanState | null;
  /** El gesto de 3 Espacios pide confirmar la activación. */
  askingToEnable: boolean;
  confirmEnable: () => void;
  declineEnable: () => void;
  exit: () => void;
}

/**
 * Puente del barrido (C4 nivel 3): crea el motor una sola vez, le pasa el intervalo T
 * y announce(), sincroniza el ajuste «modo barrido» en ambos sentidos e instala el
 * gesto de 3 Espacios (RF-BAR-02, 16; RF-AJU-06).
 */
export function useScanEngine(): ScanBridge {
  const enabled = useSettingsStore((s) => s.scanEnabled);
  const interval = useSettingsStore((s) => s.scanInterval);
  const update = useSettingsStore((s) => s.update);
  const engine = useRef<ScanEngine | null>(null);
  const gesture = useRef<TripleSpace | null>(null);
  const [state, setState] = useState<ScanState | null>(null);
  const [askingToEnable, setAsking] = useState(false);

  useEffect(() => {
    const e = createScanEngine({ interval: useSettingsStore.getState().scanInterval, announce });
    engine.current = e;
    const unsubscribe = e.subscribe((s) => {
      setState(s);
      // Esc o el botón «Salir» apagan el motor: el ajuste debe reflejarlo.
      if (s.status === 'off' && useSettingsStore.getState().scanEnabled) update({ scanEnabled: false });
    });
    gesture.current = installTripleSpace(() => setAsking(true), () => e.getState().status !== 'off');
    return () => {
      unsubscribe();
      gesture.current?.dispose();
      e.destroy();
    };
  }, [update]);

  useEffect(() => {
    const e = engine.current;
    if (!e) return;
    if (enabled && e.getState().status === 'off') e.enable();
    if (!enabled && e.getState().status !== 'off') e.disable();
  }, [enabled]);

  useEffect(() => {
    engine.current?.setInterval(interval);
  }, [interval]);

  return {
    state,
    askingToEnable,
    confirmEnable: useCallback(() => {
      setAsking(false);
      update({ scanEnabled: true });
    }, [update]),
    declineEnable: useCallback(() => {
      setAsking(false);
      gesture.current?.inhibit();
    }, []),
    exit: useCallback(() => update({ scanEnabled: false }), [update]),
  };
}
