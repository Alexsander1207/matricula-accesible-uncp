import { useEffect } from 'react';
import { services } from '../../../application/container';
import { useSettingsStore } from '../../../application/stores';
import { btn } from '../../components/button';
import { copy } from '../../copy';
import { useUiStore } from '../../uiStore';
import g from '../../styles/modules/Gesture.module.css';
import { announce } from '../announcer';
import { CameraPreview } from './CameraPreview';
import { pressGesture, useCameraSnapshot } from './useCamera';

/** Saludo una sola vez por carga de página, cuando la cámara queda lista (ADR-25). */
let greeted = false;

/**
 * Entradas por cámara (ADR-22, ADR-24, C4 nivel 3): con el gesto o el puntero encendidos y
 * calibrados, enciende la cámara una sola vez. El gesto pulsa el barrido, o el control bajo el
 * puntero si este está activo. Muestra una tarjeta pequeña con la vista previa y el estado. Si la
 * cámara falla, apaga ambos ajustes, explica el motivo y Espacio sigue funcionando.
 */
export function CameraLayer() {
  const gestureOn = useSettingsStore((s) => s.gestureEnabled && s.gestureProfile !== null);
  const profile = useSettingsStore((s) => s.gestureProfile);
  const pointerOn = useSettingsStore((s) => s.pointerEnabled && s.pointerProfile !== null);
  const update = useSettingsStore((s) => s.update);
  const calibrating = useUiStore((s) => s.calibrating || s.pointerCalibrating);
  const setGestureError = useUiStore((s) => s.setGestureError);
  const snap = useCameraSnapshot();
  const t = copy.gesture;

  useEffect(() => {
    const camera = services().camera;
    if (calibrating) return; // Mientras se calibra, el diálogo usa la cámara.
    if (!gestureOn && !pointerOn) {
      camera.close();
      return;
    }
    let cancelled = false;
    void camera.open().then((ok) => {
      if (cancelled) return;
      if (!ok) {
        const reason = camera.get().error ?? 'modelo';
        setGestureError(reason);
        update({ gestureEnabled: false, pointerEnabled: false });
        announce(t.errors[reason], 'assertive');
        return;
      }
      // En la bienvenida, la práctica ya hace de saludo.
      if (!greeted && useUiStore.getState().welcomeStep === null) {
        greeted = true;
        const said = gestureOn ? copy.handsFree.gestureReady : copy.handsFree.pointerReady;
        announce(said);
        const { tts, guideVoice } = services();
        // Chrome no deja hablar hasta el primer toque en la página: el texto sí aparece siempre.
        if (useSettingsStore.getState().voiceGuide) {
          if (gestureOn) void guideVoice.say('gesto-listo', said);
          else if (tts.available()) tts.speak(said);
        }
      }
      if (gestureOn && profile) {
        camera.listen(profile.model, pressGesture, (paused) => {
          const said = paused ? t.pausedSay : t.resumedSay;
          announce(paused ? t.paused : said);
          const { tts } = services();
          if (useSettingsStore.getState().voiceGuide && tts.available()) tts.speak(said);
        });
      }
    });
    return () => {
      cancelled = true;
      camera.mute();
    };
  }, [gestureOn, pointerOn, profile, calibrating, update, setGestureError, t]);

  useEffect(() => () => services().camera.close(), []);

  if ((!gestureOn && !pointerOn) || calibrating || snap.status === 'apagado' || snap.status === 'error') return null;
  const percent = Math.round(Math.min(1, snap.level) * 100);
  const mark = snap.threshold !== null ? Math.round(Math.min(1, snap.threshold) * 100) : null;
  const text = snap.paused
    ? t.paused
    : pointerOn && (snap.status === 'listo' || snap.status === 'sin-rostro')
      ? copy.pointer.status[snap.status]
      : t.status[snap.status];

  const turnOffPointer = () => {
    update({ pointerEnabled: false });
    announce(copy.pointer.off);
  };

  return (
    <aside className={g.card} data-scan-skip="" aria-label={pointerOn ? copy.pointer.section : t.section}>
      <CameraPreview className={g.preview} />
      <div className={g.body}>
        <p role="status" className={snap.status === 'sin-rostro' ? g.warn : undefined}>{text}</p>
        {gestureOn && (
          <div className={g.meter} aria-hidden="true">
            <span className={g.level} style={{ inlineSize: `${percent}%` }} />
            {mark !== null && <span className={g.mark} style={{ insetInlineStart: `${mark}%` }} />}
          </div>
        )}
        {pointerOn && (
          <button type="button" className={btn('secondary', 'compact')} data-pointer-skip="" onClick={turnOffPointer}>{copy.pointer.turnOff}</button>
        )}
      </div>
    </aside>
  );
}
