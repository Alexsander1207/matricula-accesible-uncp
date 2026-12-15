import { useEffect, useRef, useState } from 'react';
import { createScanEngine, installTripleSpace, type ScanEngine, type ScanState, type TripleSpace } from '@uncp/scan-engine';
import { useSettingsStore } from '../../application/settingsStore';
import { Dialog } from '../components/Dialog';
import { announce } from './announcer';
import { btn } from '../components/button';
import sc from '../styles/modules/Scan.module.css';

/**
 * Conecta el motor de barrido con la app: ajustes ↔ motor, gesto de 3 Espacios
 * con confirmación «¿Activar modo barrido?» y barra de estado con «Salir del modo barrido».
 */
export function ScanController() {
  const enabled = useSettingsStore((s) => s.scanEnabled);
  const interval = useSettingsStore((s) => s.scanInterval);
  const update = useSettingsStore((s) => s.update);
  const engine = useRef<ScanEngine | null>(null);
  const gesture = useRef<TripleSpace | null>(null);
  const [state, setState] = useState<ScanState | null>(null);
  const [askOpen, setAskOpen] = useState(false);

  useEffect(() => {
    const e = createScanEngine({ interval: useSettingsStore.getState().scanInterval, announce });
    engine.current = e;
    const unsubscribe = e.subscribe((s) => {
      setState(s);
      if (s.status === 'off' && useSettingsStore.getState().scanEnabled) update({ scanEnabled: false });
    });
    gesture.current = installTripleSpace(() => setAskOpen(true), () => e.getState().status !== 'off');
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

  const active = state && state.status !== 'off';
  const seconds = (state?.intervalSeconds ?? interval).toFixed(1).replace('.', ',');

  return (
    <>
      {active && (
        <div className={sc.status} data-scan-skip="" style={state.status === 'paused' ? { opacity: 0.92 } : undefined}>
          <p aria-live="polite">
            {state.status === 'paused' ? 'Barrido en pausa' : state.status === 'manual' ? 'Barrido en espera' : 'Barrido activo'}
            <span className={sc.hint}>
              {' · '}{state.status === 'manual' ? 'usas el teclado; vuelve solo en unos segundos' : `Espacio elige · ${seconds} s por paso`}
            </span>
          </p>
          <button type="button" className={sc.pause} data-scan-exit="" onClick={() => update({ scanEnabled: false })}>
            Salir del modo barrido
          </button>
          {state.label === 'Volver' && <span className={sc.hint} data-scan-back="" aria-hidden="true">Volver</span>}
        </div>
      )}
      <Dialog open={askOpen} onClose={() => setAskOpen(false)} labelledBy="barrido-pregunta">
        <h2 id="barrido-pregunta">¿Activar modo barrido?</h2>
        <p style={{ marginBlock: '12px 24px' }}>El resaltado recorrerá la pantalla por grupos. Pulsa Espacio para elegir lo resaltado y Esc para salir.</p>
        <div className="row">
          <button type="button" className={btn('primary', 'large')} onClick={() => { setAskOpen(false); update({ scanEnabled: true }); }}>
            Sí, activar
          </button>
          <button type="button" className={btn('secondary', 'large')} onClick={() => { setAskOpen(false); gesture.current?.inhibit(); }}>
            No
          </button>
        </div>
      </Dialog>
    </>
  );
}
