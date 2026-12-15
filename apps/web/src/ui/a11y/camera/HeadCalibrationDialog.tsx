import { useEffect, useRef, useState } from 'react';
import { neutralFrom, type PointerProfile } from '../../../application/camera';
import { services } from '../../../application/container';
import type { HeadPoint } from '../../../application/ports';
import { useSettingsStore } from '../../../application/stores';
import { btn } from '../../components/button';
import { Dialog } from '../../components/Dialog';
import { copy } from '../../copy';
import { useUiStore } from '../../uiStore';
import g from '../../styles/modules/Gesture.module.css';
import { announce } from '../announcer';
import { GUION, type FraseId } from '../onboarding/guion';
import { CameraPreview } from './CameraPreview';

type Phase =
  | { kind: 'intro' }
  | { kind: 'loading' }
  | { kind: 'center' }
  | { kind: 'result'; profile: PointerProfile }
  | { kind: 'error'; message: string };

const CENTER_MS = 2000;
/** Desde la bienvenida, si no ve la cara reintenta solo estas veces antes de mostrar botones. */
const AUTO_TRIES = 3;

const speakLine = (id: FraseId) => services().guideVoice.say(id, GUION[id]);

/**
 * Calibración del puntero con la cabeza (ADR-24): 2 s mirando al centro fijan la posición neutra
 * (mediana de los cuadros). Al guardar, el puntero se enciende y la persona lo prueba en la página.
 * Desde la bienvenida va sola, sin tocar nada: la voz pide permiso para la cámara y mirar al
 * centro, guarda sola y pasa a la práctica. Si no ve la cara, lo dice y reintenta.
 */
export function HeadCalibrationDialog() {
  const open = useUiStore((s) => s.pointerCalibrating);
  const setOpen = useUiStore((s) => s.setPointerCalibrating);
  const update = useSettingsStore((s) => s.update);
  const [phase, setPhase] = useState<Phase>({ kind: 'intro' });
  const run = useRef(0);
  const t = copy.pointer.calibration;
  const fromWelcome = useUiStore((s) => s.welcomeStep === 'calibrando-cabeza');

  useEffect(() => {
    if (!open) return;
    setPhase({ kind: 'intro' });
    // Desde la bienvenida arranca sola: quien no usa las manos no puede pulsar «Empezar».
    if (useUiStore.getState().welcomeStep === 'calibrando-cabeza') void start(true);
    // start solo lee refs y servicios.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const text = (p: Phase): string => {
    switch (p.kind) {
      case 'intro': return t.intro;
      case 'loading': return t.loading;
      case 'center': return t.center;
      case 'result': return t.done;
      case 'error': return p.message;
    }
  };

  const go = (p: Phase) => {
    setPhase(p);
    if (p.kind !== 'intro') announce(text(p), p.kind === 'error' ? 'assertive' : 'polite');
  };

  const start = async (auto = false, tries = 1) => {
    const id = ++run.current;
    const alive = () => run.current === id;
    const camera = services().camera;
    go({ kind: 'loading' });
    // La voz explica el permiso mientras el navegador lo pide.
    const intro = auto && tries === 1 ? speakLine('cabeza-permiso') : Promise.resolve();
    const ok = await camera.open();
    await intro;
    if (!alive()) return;
    if (!ok) {
      go({ kind: 'error', message: copy.gesture.errors[camera.get().error ?? 'modelo'] });
      return;
    }
    camera.mute();
    go({ kind: 'center' });
    if (auto) await speakLine('cabeza-mira');
    if (!alive()) return;
    const points: HeadPoint[] = [];
    const stop = camera.watchHead((h) => {
      if (h) points.push(h);
    });
    await new Promise((r) => setTimeout(r, CENTER_MS));
    stop();
    if (!alive()) return;
    const neutral = neutralFrom(points);
    if (!neutral) {
      go({ kind: 'error', message: t.noFace });
      if (auto && tries < AUTO_TRIES) {
        await speakLine('cabeza-no-veo');
        if (alive()) void start(true, tries + 1);
      }
      return;
    }
    if (auto) {
      save({ neutral });
      return;
    }
    go({ kind: 'result', profile: { neutral } });
  };

  const close = () => {
    run.current++;
    services().guideVoice.stop();
    setOpen(false);
    // Cancelar en la bienvenida vuelve a las opciones (por ejemplo, para elegir teclado).
    const ui = useUiStore.getState();
    if (ui.welcomeStep === 'calibrando-cabeza') ui.setWelcomeStep('elegir');
  };

  const save = (profile: PointerProfile) => {
    run.current++;
    update({ pointerProfile: profile, pointerEnabled: true });
    useUiStore.getState().setPointerPaused(false);
    setOpen(false);
    const ui = useUiStore.getState();
    if (ui.welcomeStep === 'calibrando-cabeza') {
      ui.setWelcomeStep('practica-cabeza');
      return;
    }
    announce(`${t.saved} ${copy.pointer.on}`);
  };

  const camera = phase.kind === 'loading' || phase.kind === 'center' || phase.kind === 'result';

  return (
    <Dialog open={open} onClose={close} labelledBy="puntero-titulo" className={g.dialog}>
      <h2 id="puntero-titulo">{t.title}</h2>
      {phase.kind === 'intro' && (
        <>
          <p className={g.text}>{t.intro}</p>
          <p className={`${g.text} muted`}>{copy.gesture.privacy}</p>
        </>
      )}
      {camera && (
        <div className={g.stage}>
          <CameraPreview className={g.stagePreview} />
          <p className={phase.kind === 'center' ? g.instruction : g.text} data-phase={phase.kind === 'center' ? 'hold' : phase.kind}>{text(phase)}</p>
        </div>
      )}
      {phase.kind === 'error' && <p className={g.error}>{text(phase)}</p>}

      <div className="row" data-scan-group="puntero-acciones" data-scan-label="Acciones" style={{ marginTop: 24 }}>
        {phase.kind === 'intro' && (
          <button type="button" className={btn('primary', 'large')} onClick={() => void start()}>{t.start}</button>
        )}
        {phase.kind === 'result' && (
          <>
            <button type="button" className={btn('primary', 'large')} onClick={() => save(phase.profile)}>{t.save}</button>
            <button type="button" className={btn('secondary', 'large')} onClick={() => void start()}>{t.retry}</button>
          </>
        )}
        {phase.kind === 'error' && (
          <button type="button" className={btn('primary', 'large')} onClick={() => void start(fromWelcome)}>{t.retry}</button>
        )}
        <button type="button" className={btn('secondary', 'large')} onClick={close}>{fromWelcome ? t.cancelWelcome : t.cancel}</button>
      </div>
    </Dialog>
  );
}
