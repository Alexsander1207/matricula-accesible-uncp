import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { services } from '../../../application/container';
import { useSettingsStore } from '../../../application/stores';
import { copy } from '../../copy';
import sc from '../../styles/modules/Scroll.module.css';
import { announce } from '../announcer';
import { atBottom, atTop, scrollDelta, type ScrollDirection } from './scrollMath';

function position() {
  return { top: window.scrollY, viewport: window.innerHeight, height: document.documentElement.scrollHeight };
}

/**
 * Desplazamiento sin manos (ADR-25, RF-NAV-20): «Subir» y «Bajar» fijos a la derecha, visibles solo
 * con un modo sin manos encendido. El puntero con la cabeza los pulsa por permanencia y repite
 * mientras sigue encima (data-pointer-repeat); el barrido los ofrece como el grupo «Desplazar la página».
 */
export function ScrollRail() {
  const on = useSettingsStore(
    (s) => s.scanEnabled || (s.gestureEnabled && s.gestureProfile !== null) || (s.pointerEnabled && s.pointerProfile !== null),
  );
  const reduced = useSettingsStore((s) => s.reduceMotion);
  const [edges, setEdges] = useState({ top: true, bottom: true });

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.dataset.scrollRail = '';
    const measure = () => {
      const p = position();
      setEdges({ top: atTop(p), bottom: atBottom(p) });
    };
    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => {
      delete root.dataset.scrollRail;
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      observer.disconnect();
    };
  }, [on]);

  if (!on) return null;
  const t = copy.scroll;

  const move = (direction: ScrollDirection) => {
    const delta = scrollDelta(direction, position());
    if (delta === 0) {
      const said = direction === 'subir' ? t.atTop : t.atBottom;
      announce(said);
      const { tts } = services();
      if (useSettingsStore.getState().voiceGuide && tts.available()) tts.speak(said);
      return;
    }
    window.scrollBy({ top: delta, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className={sc.rail} role="group" aria-label={t.label} data-scan-group="desplazar" data-scan-label={t.label} data-scan-priority="15">
      <button type="button" className={sc.button} data-pointer-repeat="" data-scan-repeat="" aria-disabled={edges.top || undefined} onClick={() => move('subir')}>
        <ChevronUp aria-hidden="true" size={28} />{t.up}
      </button>
      <button type="button" className={sc.button} data-pointer-repeat="" data-scan-repeat="" aria-disabled={edges.bottom || undefined} onClick={() => move('bajar')}>
        <ChevronDown aria-hidden="true" size={28} />{t.down}
      </button>
    </div>
  );
}
