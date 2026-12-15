import { Crosshair, Pause, Play } from 'lucide-react';
import { neutralFrom } from '../../../application/camera';
import { services } from '../../../application/container';
import type { HeadPoint } from '../../../application/ports';
import { useSettingsStore } from '../../../application/stores';
import { copy } from '../../copy';
import { useUiStore } from '../../uiStore';
import sc from '../../styles/modules/Scroll.module.css';
import { announce } from '../announcer';
import { GUION } from '../onboarding/guion';

/** Tiempo mirando al centro para volver a fijarlo (igual que en la calibración). */
const CENTER_MS = 2000;

const say = (text: string) => {
  announce(text);
  const { tts } = services();
  if (tts.available()) tts.speak(text);
};

/**
 * Controles del puntero con la cabeza (ADR-24), todos pulsables por permanencia, sin manos:
 * - **Pausar / Seguir:** en pausa el puntero no pulsa nada salvo «Seguir», para descansar o
 *   mirar la pantalla sin elegir por error.
 * - **Centrar:** vuelve a fijar el centro en 2 s si la persona cambió de postura y el puntero
 *   ya no llega a los bordes. Si no ve la cara, deja el centro como estaba.
 * Van abajo a la derecha, con blancos de 72 px, junto a «Subir» y «Bajar».
 */
export function PointerControls() {
  const on = useSettingsStore((s) => s.pointerEnabled && s.pointerProfile !== null);
  const calibrating = useUiStore((s) => s.calibrating || s.pointerCalibrating);
  const paused = useUiStore((s) => s.pointerPaused);
  const recentering = useUiStore((s) => s.pointerRecentering);
  const t = copy.pointer;
  if (!on || calibrating) return null;

  const togglePause = () => {
    const ui = useUiStore.getState();
    ui.setPointerPaused(!ui.pointerPaused);
    say(ui.pointerPaused ? t.resumedSay : t.pausedSay);
  };

  const recenter = async () => {
    const ui = useUiStore.getState();
    if (ui.pointerRecentering) return;
    ui.setPointerRecentering(true);
    const { camera, guideVoice } = services();
    announce(t.recentering);
    await guideVoice.say('cabeza-recentrar', GUION['cabeza-recentrar']);
    const points: HeadPoint[] = [];
    const stop = camera.watchHead((h) => {
      if (h) points.push(h);
    });
    await new Promise((r) => setTimeout(r, CENTER_MS));
    stop();
    const neutral = neutralFrom(points);
    if (neutral) {
      useSettingsStore.getState().update({ pointerProfile: { neutral } });
      say(t.recentered);
    } else {
      say(t.recenterFail);
    }
    useUiStore.getState().setPointerRecentering(false);
  };

  return (
    <div className={`${sc.rail} ${sc.controls}`} role="group" aria-label={t.controls} data-scan-skip="">
      <button
        type="button"
        className={sc.button}
        data-active={paused ? "" : undefined}
        data-pointer-resume=""
        onClick={togglePause}
      >
        {paused ? <Play aria-hidden="true" size={28} /> : <Pause aria-hidden="true" size={28} />}
        {paused ? t.resume : t.pause}
      </button>
      <button type="button" className={sc.button} aria-disabled={paused || recentering || undefined} onClick={() => { if (!paused) void recenter(); }}>
        <Crosshair aria-hidden="true" size={28} />{t.recenter}
      </button>
    </div>
  );
}
