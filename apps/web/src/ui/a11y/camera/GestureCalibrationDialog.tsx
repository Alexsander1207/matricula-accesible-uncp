import { useEffect, useRef, useState } from 'react';
import { services } from '../../../application/container';
import { calibrate, gestureLabel, type Frame, type GestureProfile } from '../../../application/camera';
import { useSettingsStore } from '../../../application/stores';
import { btn } from '../../components/button';
import { Dialog } from '../../components/Dialog';
import { copy } from '../../copy';
import { useUiStore } from '../../uiStore';
import g from '../../styles/modules/Gesture.module.css';
import { announce } from '../announcer';
import { CameraPreview } from './CameraPreview';

type Phase =
  | { kind: 'intro' }
  | { kind: 'loading' }
  | { kind: 'rest' }
  | { kind: 'ready'; n: number }
  | { kind: 'hold'; n: number }
  | { kind: 'release' }
  | { kind: 'result'; profile: GestureProfile }
  | { kind: 'error'; message: string };

const REST_MS = 4000;
const READY_MS = 1200;
const HOLD_MS = 2200;
const RELEASE_MS = 900;
const REPS = 3;
/** Si más del 40 % de los cuadros no mostró un rostro, la calibración no es confiable. */
const MAX_MISSING = 0.4;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Calibración del gesto (ADR-22): unos 15 s. La persona se queda en reposo (parpadear y mirar
 * cuentan como reposo) y luego hace su gesto 3 veces; la lógica pura elige la señal facial que
 * mejor separa ambas cosas. Al final puede probarlo antes de guardar. Quien acompaña maneja los
 * botones con teclado o barrido; la persona solo hace el gesto.
 */
export function GestureCalibrationDialog() {
  const open = useUiStore((s) => s.calibrating);
  const setCalibrating = useUiStore((s) => s.setCalibrating);
  const update = useSettingsStore((s) => s.update);
  const [phase, setPhase] = useState<Phase>({ kind: 'intro' });
  const [count, setCount] = useState(0);
  const run = useRef(0);
  const t = copy.gesture.calibration;

  useEffect(() => {
    if (open) {
      setPhase({ kind: 'intro' });
      setCount(0);
    }
  }, [open]);

  const instruction = (p: Phase): string => {
    switch (p.kind) {
      case 'intro': return t.intro;
      case 'loading': return t.loading;
      case 'rest': return t.rest;
      case 'ready': return t.ready(p.n);
      case 'hold': return t.hold(p.n);
      case 'release': return t.release;
      case 'result': return `${t.found(gestureLabel(p.profile.signal))} ${t.test}`;
      case 'error': return p.message;
    }
  };

  const go = (p: Phase) => {
    setPhase(p);
    if (p.kind !== 'intro') announce(instruction(p), p.kind === 'error' ? 'assertive' : 'polite');
  };

  const start = async () => {
    const id = ++run.current;
    const alive = () => run.current === id;
    const gesture = services().camera;
    setCount(0);
    go({ kind: 'loading' });
    const ok = await gesture.open();
    if (!alive()) return;
    if (!ok) {
      go({ kind: 'error', message: copy.gesture.errors[gesture.get().error ?? 'modelo'] });
      return;
    }
    gesture.mute();
    go({ kind: 'rest' });
    const rest = await gesture.record(REST_MS);
    let missing = rest.missing;
    const reps: Frame[][] = [];
    for (let n = 1; n <= REPS; n++) {
      if (!alive()) return;
      go({ kind: 'ready', n });
      await wait(READY_MS);
      if (!alive()) return;
      go({ kind: 'hold', n });
      const rep = await gesture.record(HOLD_MS);
      reps.push(rep.frames);
      missing += rep.missing;
      if (!alive()) return;
      go({ kind: 'release' });
      await wait(RELEASE_MS);
    }
    if (!alive()) return;
    const seen = rest.frames.length + reps.reduce((sum, r) => sum + r.length, 0);
    const result = calibrate(gesture.names(), rest.frames, reps);
    if (missing > (seen + missing) * MAX_MISSING || (!result.ok && result.reason === 'sin-rostro')) {
      go({ kind: 'error', message: t.noFace });
      return;
    }
    if (!result.ok) {
      go({ kind: 'error', message: t.unclear });
      return;
    }
    gesture.listen(result.profile, () => setCount((c) => c + 1));
    go({ kind: 'result', profile: result.profile });
  };

  const close = () => {
    run.current++;
    services().camera.mute();
    setCalibrating(false);
  };

  const save = (profile: GestureProfile) => {
    run.current++;
    services().camera.mute();
    update({ gestureProfile: profile, gestureEnabled: true, scanEnabled: true });
    setCalibrating(false);
    announce(t.saved);
  };

  const camera = phase.kind !== 'intro' && phase.kind !== 'error';
  const big = phase.kind === 'hold' || phase.kind === 'ready' || phase.kind === 'rest' || phase.kind === 'release';

  return (
    <Dialog open={open} onClose={close} labelledBy="gesto-titulo" className={g.dialog}>
      <h2 id="gesto-titulo">{t.title}</h2>
      {phase.kind === 'intro' && (
        <>
          <p className={g.text}>{t.intro}</p>
          <p className={g.text}>{t.steps}</p>
          <p className={`${g.text} muted`}>{copy.gesture.privacy}</p>
        </>
      )}
      {camera && (
        <div className={g.stage}>
          <CameraPreview className={g.stagePreview} />
          <p className={big ? g.instruction : g.text} data-phase={phase.kind}>{instruction(phase)}</p>
        </div>
      )}
      {phase.kind === 'result' && (
        <p className={g.counter}><strong>{t.count(count)}</strong></p>
      )}
      {phase.kind === 'error' && <p className={g.error}>{instruction(phase)}</p>}

      <div className="row" data-scan-group="gesto-acciones" data-scan-label="Acciones" style={{ marginTop: 24 }}>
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
          <button type="button" className={btn('primary', 'large')} onClick={() => void start()}>{t.retry}</button>
        )}
        <button type="button" className={btn('secondary', 'large')} onClick={close}>{t.cancel}</button>
      </div>
    </Dialog>
  );
}
