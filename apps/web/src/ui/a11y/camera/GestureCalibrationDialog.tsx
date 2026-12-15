import { useEffect, useRef, useState } from 'react';
import { services } from '../../../application/container';
import { createTrainingSession, describeMovement, REPS, SCRIPT_SECONDS, type Cue, type GestureProfile } from '../../../application/camera';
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
  | { kind: 'training'; cue: Cue; stage: number; hearts: number }
  | { kind: 'result'; profile: GestureProfile; detected: number; total: number }
  | { kind: 'error'; message: string };

const t = copy.gesture.calibration;
const welcomeLines = copy.welcome;
/** Gestos de prueba que guardan la calibración cuando viene de la bienvenida. */
const AUTO_SAVE_GESTURES = 2;

function say(cue: Cue): string {
  switch (cue.kind) {
    case 'encuadre': return t.framing[cue.view];
    case 'reposo': return t.rest;
    case 'distraer': return t.distract;
    case 'hablar': return t.talk;
    case 'gesto': return t.gesture(cue.n, cue.of);
    case 'descanso': return t.relax;
    case 'aprendiendo': return t.learning;
  }
}

/**
 * Calibración del gesto (ADR-22, RF-AJU-18), con el guion de Voz Propia: revisa el encuadre,
 * graba el reposo, lo que no es el gesto (parpadear, mirar, hablar) y 5 repeticiones; una red
 * pequeña aprende el gesto en el equipo y se prueba con repeticiones que no vio antes de
 * aceptarlo. Cada indicación se muestra grande, se anuncia al lector y, con la guía hablada
 * encendida, se dice en voz alta. Quien acompaña maneja los botones; la persona solo se mueve.
 */
export function GestureCalibrationDialog() {
  const open = useUiStore((s) => s.calibrating);
  const setCalibrating = useUiStore((s) => s.setCalibrating);
  const update = useSettingsStore((s) => s.update);
  const [phase, setPhase] = useState<Phase>({ kind: 'intro' });
  const [count, setCount] = useState(0);
  const stopWatching = useRef<(() => void) | null>(null);
  const run = useRef(0);

  const speak = (text: string, urgent = false) => {
    announce(text, urgent ? 'assertive' : 'polite');
    const { tts } = services();
    if (useSettingsStore.getState().voiceGuide && tts.available()) tts.speak(text);
  };

  const stop = () => {
    run.current++;
    stopWatching.current?.();
    stopWatching.current = null;
    services().camera.mute();
  };

  useEffect(() => {
    if (open) {
      setPhase({ kind: 'intro' });
      setCount(0);
    }
    return () => {
      stopWatching.current?.();
      stopWatching.current = null;
    };
  }, [open]);

  // Desde la bienvenida (ADR-25) nadie tiene que pulsar «Empezar»: la voz avisa del permiso de
  // cámara y la calibración arranca sola.
  const fromWelcome = useUiStore((s) => s.welcomeStep === 'calibrando');
  useEffect(() => {
    if (!open || !fromWelcome) return;
    let alive = true;
    const said = welcomeLines.permission;
    announce(said);
    void services().guideVoice.say('camara-permiso', said).then(() => {
      if (alive) void start();
    });
    return () => {
      alive = false;
    };
    // start solo se llama una vez al abrir desde la bienvenida.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, fromWelcome]);

  // Desde la bienvenida, dos gestos de prueba guardan la calibración sin tocar nada.
  useEffect(() => {
    if (fromWelcome && phase.kind === 'result' && count >= AUTO_SAVE_GESTURES) save(phase.profile);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, fromWelcome, phase]);

  const start = async () => {
    stop();
    const id = run.current;
    const camera = services().camera;
    setCount(0);
    setPhase({ kind: 'loading' });
    speak(t.loading);
    const ok = await camera.open();
    if (run.current !== id) return;
    if (!ok) {
      const message = copy.gesture.errors[camera.get().error ?? 'modelo'];
      setPhase({ kind: 'error', message });
      speak(message, true);
      return;
    }
    camera.mute();
    const session = createTrainingSession();
    let shown = '';
    stopWatching.current = camera.watch((reading, now) => {
      if (run.current !== id) return;
      const u = session.step(reading?.features ?? null, reading?.framing ?? 'none', now);
      const text = say(u.cue);
      if (text !== shown) {
        shown = text;
        speak(text);
      }
      setPhase((p) => (p.kind === 'training' && p.cue === u.cue && p.stage === u.stage && p.hearts === u.hearts ? p : { kind: 'training', cue: u.cue, stage: u.stage, hearts: u.hearts }));
      if (!u.result) return;
      stopWatching.current?.();
      stopWatching.current = null;
      const r = u.result;
      if (!r.ok) {
        const message = r.reason === 'sin-rostro' ? t.noFace : t.unclear;
        setPhase({ kind: 'error', message });
        speak(message, true);
        return;
      }
      const movement = describeMovement(camera.names()[r.model.keep[0]!] ?? '');
      const profile: GestureProfile = { model: r.model, movement };
      // Prueba antes de guardar: cada gesto corto sube el contador.
      camera.listen(r.model, () => setCount((c) => c + 1));
      setPhase({ kind: 'result', profile, detected: r.evaluation.detected, total: r.evaluation.total });
      const fromWelcomeNow = useUiStore.getState().welcomeStep === 'calibrando';
      speak(`${t.found(movement, r.evaluation.detected, r.evaluation.total)} ${fromWelcomeNow ? t.testToContinue(AUTO_SAVE_GESTURES) : t.test}`);
    });
  };

  const close = () => {
    stop();
    setCalibrating(false);
    const ui = useUiStore.getState();
    if (ui.welcomeStep === 'calibrando') {
      services().onboarding.markWelcomeSeen();
      ui.setWelcomeStep(null);
    }
  };

  const save = (profile: GestureProfile) => {
    stop();
    update({ gestureProfile: profile, gestureEnabled: true, scanEnabled: true });
    setCalibrating(false);
    const ui = useUiStore.getState();
    if (ui.welcomeStep === 'calibrando') ui.setWelcomeStep('practica-gesto');
    else announce(t.saved);
  };

  const camera = phase.kind === 'loading' || phase.kind === 'training' || phase.kind === 'result';
  const big = phase.kind === 'training';
  const stage = phase.kind === 'training' ? phase.stage : phase.kind === 'result' ? 3 : -1;

  return (
    <Dialog open={open} onClose={close} labelledBy="gesto-titulo" className={g.dialog}>
      <h2 id="gesto-titulo">{t.title}</h2>
      {phase.kind === 'intro' && (
        <>
          <p className={g.text}>{t.intro(SCRIPT_SECONDS)}</p>
          <p className={g.text}>{t.steps}</p>
          <p className={`${g.text} muted`}>{copy.gesture.privacy}</p>
        </>
      )}
      {stage >= 0 && (
        <ol className={g.steps} aria-label="Pasos de la calibración">
          {t.steps4.map((name, i) => (
            <li key={name} aria-current={i === stage ? 'step' : undefined} data-done={i < stage || undefined}>{i + 1}. {name}</li>
          ))}
        </ol>
      )}
      {camera && (
        <div className={g.stage}>
          <CameraPreview className={g.stagePreview} />
          {phase.kind === 'loading' && <p className={g.text}>{t.loading}</p>}
          {phase.kind === 'training' && (
            <p className={big ? g.instruction : g.text} data-phase={phase.cue.kind === 'gesto' ? 'hold' : phase.cue.kind}>{say(phase.cue)}</p>
          )}
          {phase.kind === 'training' && phase.stage === 2 && (
            <p className={g.hearts} aria-label={t.reps(phase.hearts, REPS)}>
              <span aria-hidden="true">{'♥'.repeat(phase.hearts)}{'♡'.repeat(REPS - phase.hearts)}</span>
            </p>
          )}
          {phase.kind === 'result' && <p className={g.text}>{t.found(phase.profile.movement, phase.detected, phase.total)} {fromWelcome ? t.testToContinue(AUTO_SAVE_GESTURES) : t.test}</p>}
        </div>
      )}
      {phase.kind === 'result' && (
        <p className={g.counter} aria-live="polite"><strong>{t.count(count)}</strong></p>
      )}
      {phase.kind === 'error' && <p className={g.error}>{phase.message}</p>}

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
