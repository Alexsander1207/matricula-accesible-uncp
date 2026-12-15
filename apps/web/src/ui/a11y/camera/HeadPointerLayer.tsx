import { useEffect, useRef } from 'react';
import { createDwellDetector, createPointerFilter, toScreen } from '../../../application/camera';
import { services } from '../../../application/container';
import { useSettingsStore } from '../../../application/stores';
import { useUiStore } from '../../uiStore';
import g from '../../styles/modules/Gesture.module.css';
import { POINTER_PRESS } from './useCamera';

/** Lo que el puntero puede pulsar: los mismos controles que se usan con el teclado. */
const ACTIONABLE = [
  'button:not([disabled])', 'a[href]', 'input:not([disabled]):not([type=hidden])', 'select:not([disabled])',
  'textarea:not([disabled])', 'label', 'summary', '[role="button"]', '[role="switch"]', '[role="radio"]',
  '[role="checkbox"]', '[role="tab"]', '[role="option"]',
].join(',');
const TEXT_INPUT = 'input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=range]),textarea';

function actionableAt(x: number, y: number): HTMLElement | null {
  const hit = document.elementFromPoint(x, y);
  return hit instanceof Element ? (hit.closest<HTMLElement>(ACTIONABLE) ?? null) : null;
}

function activate(el: HTMLElement): void {
  el.focus({ preventScroll: true });
  if (!el.matches(TEXT_INPUT)) el.click();
}

/**
 * Puntero con la cabeza (ADR-24, RF-VOZ-11): sigue la cabeza con suavizado y pulsa el control
 * que queda 1,2 s bajo el puntero, o el que está bajo él cuando la persona hace su gesto. El
 * puntero es solo visual (aria-hidden): el foco real va al control pulsado. La posición se
 * escribe directo en el estilo para no volver a dibujar React en cada cuadro.
 */
export function HeadPointerLayer() {
  const enabled = useSettingsStore((s) => s.pointerEnabled);
  const profile = useSettingsStore((s) => s.pointerProfile);
  const gain = useSettingsStore((s) => s.pointerGain);
  const reduced = useSettingsStore((s) => s.reduceMotion);
  const calibrating = useUiStore((s) => s.calibrating || s.pointerCalibrating);
  const dot = useRef<HTMLDivElement>(null);
  const active = enabled && profile !== null && !calibrating;

  useEffect(() => {
    const el = dot.current;
    if (!active || !profile || !el) return;
    const filter = createPointerFilter();
    const dwell = createDwellDetector();
    let target: HTMLElement | null = null;

    const mark = (next: HTMLElement | null) => {
      if (next === target) return;
      target?.removeAttribute('data-pointer-target');
      next?.setAttribute('data-pointer-target', '');
      target = next;
    };

    const stop = services().camera.watchHead((head, now) => {
      const p = filter.update(head ? toScreen(head, profile, gain) : null);
      const x = p.x * window.innerWidth;
      const y = p.y * window.innerHeight;
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.dataset.face = head ? 'si' : 'no';
      mark(head ? actionableAt(x, y) : null);
      const d = dwell.update(target, now);
      // Con «Reducir animaciones» el anillo avanza por cuartos, sin llenado continuo.
      const shown = reduced ? Math.floor(d.progress * 4) / 4 : d.progress;
      el.style.setProperty('--dwell', String(shown));
      if (d.fire && target) {
        activate(target);
        // Subir y Bajar se repiten mientras el puntero sigue encima (ADR-25).
        if (target.hasAttribute('data-pointer-repeat')) dwell.reset();
      }
    });
    const onPress = () => {
      if (target) activate(target);
    };
    window.addEventListener(POINTER_PRESS, onPress);
    return () => {
      stop();
      window.removeEventListener(POINTER_PRESS, onPress);
      mark(null);
    };
  }, [active, profile, gain, reduced]);

  if (!active) return null;
  return (
    <div ref={dot} className={g.pointer} aria-hidden="true" data-face="si">
      <span className={g.ring} />
    </div>
  );
}
