import { useEffect } from 'react';
import { Dialog } from '../../components/Dialog';
import { btn } from '../../components/button';
import sc from '../../styles/modules/Scan.module.css';
import { useSettingsStore } from '../../../application/stores';
import { useScanEngine } from './useScanEngine';

/** Indicador del modo barrido y diálogo «¿Activar modo barrido?». La lógica vive en useScanEngine. */
export function ScanLayer() {
  const { state, askingToEnable, confirmEnable, declineEnable, exit } = useScanEngine();
  const gesture = useSettingsStore((s) => s.gestureEnabled);
  const active = state && state.status !== 'off';
  const chooser = gesture ? 'Espacio o tu gesto eligen' : 'Espacio elige';
  const seconds = state ? state.intervalSeconds.toFixed(1).replace('.', ',') : '';

  // Con la barra fija abajo, la página reserva espacio para que nada enfocado quede tapado (WCAG 2.4.11).
  useEffect(() => {
    const root = document.documentElement;
    if (active) root.dataset.scanBar = '';
    else delete root.dataset.scanBar;
    return () => {
      delete root.dataset.scanBar;
    };
  }, [active]);

  return (
    <>
      {active && (
        <div className={sc.status} data-scan-skip="" style={state.status === 'paused' ? { opacity: 0.92 } : undefined}>
          <p aria-live="polite">
            {state.status === 'paused' ? 'Barrido en pausa' : state.status === 'manual' ? 'Barrido en espera' : 'Barrido activo'}
            <span className={sc.hint}>
              {' · '}{state.status === 'manual' ? 'usas el teclado; vuelve solo en unos segundos' : `${chooser} · ${seconds} s por paso`}
            </span>
          </p>
          <button type="button" className={sc.pause} data-scan-exit="" onClick={exit}>
            Salir del modo barrido
          </button>
          {state.label === 'Volver' && <span className={sc.hint} data-scan-back="" aria-hidden="true">Volver</span>}
        </div>
      )}
      <Dialog open={askingToEnable} onClose={declineEnable} labelledBy="barrido-pregunta">
        <h2 id="barrido-pregunta">¿Activar modo barrido?</h2>
        <p style={{ marginBlock: '12px 24px' }}>El resaltado recorrerá la pantalla por grupos. Pulsa Espacio para elegir lo resaltado y Esc para salir.</p>
        <div className="row">
          <button type="button" className={btn('primary', 'large')} onClick={confirmEnable}>Sí, activar</button>
          <button type="button" className={btn('secondary', 'large')} onClick={declineEnable}>No</button>
        </div>
      </Dialog>
    </>
  );
}
