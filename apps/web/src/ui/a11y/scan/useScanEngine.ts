import { useCallback, useEffect, useRef, useState } from 'react';
import { createScanEngine, installTripleSpace, type ScanEngine, type ScanState, type TripleSpace } from '@uncp/scan-engine';
import { services } from '../../../application/container';
import { useSettingsStore } from '../../../application/stores';
import { announce } from '../announcer';

const PAUSED_BY_POINTER = 'Barrido en pausa mientras usas el puntero con la cabeza.';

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
  const pointerActive = useSettingsStore((s) => s.pointerEnabled && s.pointerProfile !== null);
  const update = useSettingsStore((s) => s.update);
  const pausedByPointer = useRef(false);
  const engine = useRef<ScanEngine | null>(null);
  const gesture = useRef<TripleSpace | null>(null);
  const [state, setState] = useState<ScanState | null>(null);
  const [askingToEnable, setAsking] = useState(false);

  useEffect(() => {
    // El resaltado espera a que la guía termine su frase: así nunca corre por delante de la voz (ADR-25).
    const e = createScanEngine({
      interval: useSettingsStore.getState().scanInterval,
      announce,
      hold: () => services().guideVoice.speaking(),
    });
    engine.current = e;
    const unsubscribe = e.subscribe((s) => {
      setState(s);
      // Esc o el botón «Salir» apagan el motor: el ajuste debe reflejarlo.
      // La pausa por el puntero con la cabeza no cuenta: el ajuste sigue encendido (RF-BAR-32).
      if (s.status === 'off' && useSettingsStore.getState().scanEnabled && !pausedByPointer.current) update({ scanEnabled: false });
    });
    gesture.current = installTripleSpace(() => setAsking(true), () => e.getState().status !== 'off');
    // Pulsador externo (gesto de cámara, ADR-22): misma acción que Espacio. Si el barrido está
    // apagado, el gesto lo enciende: quien usa la cámara no puede pulsar Espacio 3 veces.
    const onExternalSwitch = () => {
      if (e.press()) return;
      if (pausedByPointer.current) return;
      update({ scanEnabled: true });
    };
    window.addEventListener('scan:switch', onExternalSwitch);
    return () => {
      window.removeEventListener('scan:switch', onExternalSwitch);
      unsubscribe();
      gesture.current?.dispose();
      e.destroy();
    };
  }, [update]);

  useEffect(() => {
    const e = engine.current;
    if (!e) return;
    // Mientras se usa el puntero con la cabeza, el barrido queda en pausa y vuelve al apagarlo (ADR-24).
    const want = enabled && !pointerActive;
    if (want && e.getState().status === 'off') {
      pausedByPointer.current = false;
      e.enable();
    }
    if (!want && e.getState().status !== 'off') {
      pausedByPointer.current = enabled && pointerActive;
      e.disable(pausedByPointer.current ? PAUSED_BY_POINTER : undefined);
    }
  }, [enabled, pointerActive]);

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
