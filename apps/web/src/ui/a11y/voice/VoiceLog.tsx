import { useEffect, useState } from 'react';
import type { VoiceEvent } from '../../../application/ports';
import s from '../../styles/modules/VoiceLog.module.css';

const FLAG = 'uncp-matricula:voz-registro';

/** ¿Se pidió el registro con `?voz=registro`? Se recuerda en la pestaña hasta cerrarla. */
function wanted(): boolean {
  try {
    if (new URLSearchParams(window.location.search).get('voz') === 'registro') sessionStorage.setItem(FLAG, '1');
    return sessionStorage.getItem(FLAG) === '1';
  } catch {
    return false;
  }
}

/**
 * Registro de voz para pruebas (ADR-25): con `?voz=registro` muestra qué frase empieza y termina,
 * con qué voz (grabada, Sol o navegador) y en qué segundo. Sirve para comprobar sin parlantes que
 * nunca suenan dos voces a la vez. No aparece en el uso normal.
 */
export function VoiceLog() {
  const [on] = useState(wanted);
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    if (!on) return;
    const onVoice = (e: Event) => {
      const d = (e as CustomEvent<VoiceEvent>).detail;
      const at = (performance.now() / 1000).toFixed(1);
      setLines((l) => [...l.slice(-11), `${at} s · ${d.fuente} · ${d.fase} · ${d.id ?? d.texto}`]);
    };
    window.addEventListener('voz:estado', onVoice);
    return () => window.removeEventListener('voz:estado', onVoice);
  }, [on]);

  if (!on) return null;
  return (
    <aside className={s.log} aria-label="Registro de voz">
      <ol>{lines.map((l, i) => <li key={`${i}-${l}`}>{l}</li>)}</ol>
    </aside>
  );
}
