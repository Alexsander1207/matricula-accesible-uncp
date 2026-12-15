import { useEffect } from 'react';
import type { ScanState } from '@uncp/scan-engine';
import { services } from '../../../application/container';
import { useSettingsStore } from '../../../application/stores';
import { copy } from '../../copy';
import { useUiStore } from '../../uiStore';

/**
 * Guía hablada (ADR-23, RF-VOZ-02, 07, 09): con el ajuste encendido, dice en voz alta el grupo o
 * el elemento que el barrido resalta, y avisa la pausa. Apagada por defecto. No dibuja nada:
 * el texto en pantalla y las regiones vivas siguen igual.
 */
export function SpokenGuide() {
  const on = useSettingsStore((s) => s.voiceGuide);

  useEffect(() => {
    const tts = services().tts;
    if (!on || !tts.available()) return;
    let last = '';
    const onState = (e: Event) => {
      // La bienvenida tiene su propia voz: no se pisan.
      if (useUiStore.getState().welcomeStep !== null) return;
      const s = (e as CustomEvent<ScanState>).detail;
      const said = s.status === 'paused' ? copy.voice.paused : s.status === 'off' ? '' : s.label;
      if (!said || said === last) return;
      last = said;
      tts.speak(said);
    };
    window.addEventListener('scan:state', onState);
    return () => {
      window.removeEventListener('scan:state', onState);
      tts.stop();
    };
  }, [on]);

  return null;
}
