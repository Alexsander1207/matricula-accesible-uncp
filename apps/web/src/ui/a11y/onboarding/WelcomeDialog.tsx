import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Camera, Hand, Keyboard } from 'lucide-react';
import { services } from '../../../application/container';
import { useSettingsStore } from '../../../application/stores';
import { btn } from '../../components/button';
import { Dialog } from '../../components/Dialog';
import { copy } from '../../copy';
import { useUiStore } from '../../uiStore';
import w from '../../styles/modules/Welcome.module.css';
import { announce } from '../announcer';
import { GUION, type FraseId } from './guion';

const t = copy.welcome;

type Choice = 'sin-manos' | 'pulsador' | 'teclado';

const OPTIONS: { id: Choice; frase: FraseId; name: string; sub: string; Icon: typeof Camera }[] = [
  { id: 'sin-manos', frase: 'opcion-sin-manos', name: t.handsFree, sub: t.handsFreeSub, Icon: Camera },
  { id: 'pulsador', frase: 'opcion-pulsador', name: t.switchUse, sub: t.switchSub, Icon: Hand },
  { id: 'teclado', frase: 'opcion-teclado', name: t.usual, sub: t.usualSub, Icon: Keyboard },
];

/** Tiempo mínimo que cada opción queda resaltada, aunque la voz termine antes o no haya voz. */
const MIN_DWELL_MS = 3500;
/** Pausa tras leer cada opción, para dar tiempo a elegirla. */
const PAUSE_MS = 1500;
/** Si se elige justo después de que el resaltado avanzó, se toma la opción anterior. */
const GRACE_MS = 700;
/** Teclas que no eligen: salir o modificadores. */
const IGNORED_KEYS = new Set(['Escape', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock']);

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const speakLine = (id: FraseId, text: string = GUION[id]) => services().guideVoice.say(id, text);

/**
 * Bienvenida de la primera visita (ADR-25, RF-AJU-19), por fases:
 * 1. **inicio:** pantalla completa que se pasa con cualquier tecla, clic o toque. Ese único toque
 *    es el que el navegador exige para hablar y pedir la cámara.
 * 2. **elegir:** la voz lee cada opción mientras la resalta (el foco va con ella); cualquier tecla,
 *    toque o pulsador elige la resaltada. Tab y las flechas permiten elegir a su ritmo.
 * 3. **calibrando:** la calibración del gesto arranca sola (GestureCalibrationDialog).
 * 4. **práctica:** «Así se usa» en tres frases y una práctica real con el barrido: elegir «Entendido».
 */
export function WelcomeDialog() {
  const step = useUiStore((s) => s.welcomeStep);
  const setStep = useUiStore((s) => s.setWelcomeStep);
  const setCalibrating = useUiStore((s) => s.setCalibrating);
  const update = useSettingsStore((s) => s.update);
  const scanOn = useSettingsStore((s) => s.scanEnabled);
  // -1: ninguna opción resaltada todavía (la voz se está presentando).
  const [highlight, setHighlight] = useState(-1);
  const [manual, setManualState] = useState(false);
  /** Con Tab o flechas la persona va a su ritmo: el recorrido automático se detiene del todo. */
  const manualRef = useRef(false);
  const setManual = (on: boolean) => {
    manualRef.current = on;
    setManualState(on);
  };
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const highlightRef = useRef(-1);
  /** Una tecla o un toque durante la presentación la salta y empieza a leer las opciones. */
  const skipIntro = useRef(false);
  /** Título de «elegir»: recibe el foco para que la primera tecla llegue aunque no haya opción resaltada. */
  const titleRef = useRef<HTMLHeadingElement>(null);
  /** Opción resaltada antes de la actual y cuándo avanzó el recorrido automático. */
  const lastMove = useRef({ prev: 0, at: 0 });
  const chosen = useRef(false);
  const readyAt = useRef(0);
  /** El toque que pasó la pantalla de inicio no debe elegir la opción que quede debajo. */
  const startedByPointer = useRef(false);

  // Primera visita: sin bienvenida vista y sin cámara calibrada.
  useEffect(() => {
    const { onboarding } = services();
    const s = useSettingsStore.getState();
    if (!onboarding.welcomeSeen() && !s.gestureProfile && !s.pointerProfile) {
      setStep('inicio');
      // Mientras la persona lee la pantalla de inicio, se descargan las frases: así la voz
      // empieza al instante y no se mezcla con la del navegador.
      services().guideVoice.preload(Object.keys(GUION));
    }
  }, [setStep]);

  const mark = (i: number) => {
    highlightRef.current = i;
    setHighlight(i);
    optionRefs.current[i]?.focus();
  };

  const finish = () => {
    services().onboarding.markWelcomeSeen();
    setStep(null);
  };

  const begin = (byPointer = false) => {
    if (useUiStore.getState().welcomeStep !== 'inicio') return;
    startedByPointer.current = byPointer;
    services().guideVoice.unlock();
    setStep('elegir');
  };

  /** Opción que la persona quiso elegir con una tecla, un toque o el pulsador. */
  const intended = () => (Date.now() - lastMove.current.at < GRACE_MS ? lastMove.current.prev : highlightRef.current);

  /** Tecla, toque o pulsador en la fase «elegir»: salta la presentación o elige la resaltada. */
  const press = () => {
    if (highlightRef.current < 0) {
      skipIntro.current = true;
      services().guideVoice.stop();
      return;
    }
    choose(OPTIONS[intended()]!.id);
  };

  const choose = (id: Choice) => {
    if (chosen.current) return;
    chosen.current = true;
    services().guideVoice.stop();
    if (id === 'sin-manos') {
      update({ voiceGuide: true });
      setStep('calibrando');
      setCalibrating(true);
    } else if (id === 'pulsador') {
      update({ scanEnabled: true, voiceGuide: true });
      setStep('practica-pulsador');
    } else {
      finish();
      announce(GUION['teclado-listo']);
      void speakLine('teclado-listo');
    }
  };

  // Fase «elegir»: la voz se presenta y luego lee y resalta las opciones en bucle.
  useEffect(() => {
    if (step !== 'elegir') return;
    chosen.current = false;
    readyAt.current = Date.now() + 600;
    skipIntro.current = false;
    highlightRef.current = -1;
    setHighlight(-1);
    setManual(false);
    services().guideVoice.preload(Object.keys(GUION));
    titleRef.current?.focus({ preventScroll: true });
    let alive = true;
    const run = async () => {
      // Primero la voz se presenta; recién después se resaltan las opciones, una por una.
      if (!skipIntro.current && !manualRef.current) await speakLine('inicio-hola');
      if (!alive) return;
      if (!skipIntro.current && !manualRef.current) await speakLine('elegir-intro');
      if (!alive || manualRef.current) return;
      // Con el barrido ya encendido (bienvenida abierta de nuevo), el motor hace el recorrido.
      for (let i = 0; alive && !manualRef.current && !useSettingsStore.getState().scanEnabled; i = (i + 1) % OPTIONS.length) {
        lastMove.current = { prev: highlightRef.current < 0 ? i : highlightRef.current, at: Date.now() };
        mark(i);
        await Promise.all([speakLine(OPTIONS[i]!.frase), wait(MIN_DWELL_MS)]);
        if (!alive || manualRef.current) return;
        await wait(PAUSE_MS);
      }
    };
    void run();
    // Un pulsador externo elige la opción resaltada.
    const onSwitch = () => press();
    window.addEventListener('scan:switch', onSwitch);
    return () => {
      alive = false;
      window.removeEventListener('scan:switch', onSwitch);
      services().guideVoice.stop();
    };
    // choose y mark solo leen refs y setters estables.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  // Fase de práctica: la voz explica y pide elegir «Entendido» con el barrido.
  useEffect(() => {
    if (step !== 'practica-gesto' && step !== 'practica-pulsador') return;
    let alive = true;
    const run = async () => {
      for (const id of ['asi-luz', 'asi-subir-bajar', 'asi-volver'] as const) {
        await speakLine(id);
        if (!alive) return;
      }
      await speakLine(step);
    };
    void run();
    return () => {
      alive = false;
    };
  }, [step]);

  const understood = () => {
    finish();
    announce(t.done);
    void speakLine('practica-bien', t.done);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (step === 'inicio') {
      if (IGNORED_KEYS.has(e.key)) return;
      e.preventDefault();
      begin();
      return;
    }
    if (step !== 'elegir') return;
    if (e.key === 'Tab' || e.key.startsWith('Arrow')) {
      // Quien navega con el teclado elige a su ritmo: el recorrido automático se detiene.
      setManual(true);
      services().guideVoice.stop();
      if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        const delta = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1;
        const from = highlightRef.current < 0 ? (delta > 0 ? -1 : OPTIONS.length) : highlightRef.current;
        mark((from + delta + OPTIONS.length) % OPTIONS.length);
      }
      return;
    }
    if (IGNORED_KEYS.has(e.key) || e.repeat) return;
    // Cualquier otra tecla elige la opción con el foco (o la resaltada).
    e.preventDefault();
    // Quien navega a su ritmo elige la opción con el foco; si no, la que la voz está leyendo.
    const focused = optionRefs.current.findIndex((el) => el === document.activeElement);
    if (manual && focused >= 0) choose(OPTIONS[focused]!.id);
    else press();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (step === 'inicio') {
      e.preventDefault();
      begin(true);
      return;
    }
    // Un toque fuera de las opciones elige la resaltada; sobre una opción, elige esa.
    if (step !== 'elegir' || Date.now() < readyAt.current) return;
    if ((e.target as HTMLElement).closest('[data-opcion]')) return;
    press();
  };

  const practicing = step === 'practica-gesto' || step === 'practica-pulsador';

  return (
    <Dialog
      open={step !== null && step !== 'calibrando'}
      onClose={() => {
        if (useUiStore.getState().welcomeStep !== 'calibrando') finish();
      }}
      labelledBy="bienvenida-titulo"
      className={step === 'inicio' ? `${w.dialog} ${w.start}` : w.dialog}
    >
      {/* Toda la superficie escucha teclas y toques: no hace falta apuntar (ADR-25). */}
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
      <div className={step === 'inicio' ? w.startBody : undefined} onKeyDown={onKeyDown} onPointerDown={onPointerDown}>
        {step === 'inicio' && (
          <>
            <h2 id="bienvenida-titulo" className={w.startTitle}>{t.startTitle}</h2>
            <p className={w.startHint}>{t.startHint}</p>
            <p className={w.startSub}>{t.startSub}</p>
            {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
            <button type="button" className={btn('primary', 'large')} autoFocus onClick={() => begin()}>{t.start}</button>
          </>
        )}

        {step === 'elegir' && (
          <>
            <h2 id="bienvenida-titulo" ref={titleRef} tabIndex={-1}>{t.title}</h2>
            <p className={w.intro}>{t.intro}</p>
            <div className={w.options}>
              {OPTIONS.map((o, i) => (
                <button
                  key={o.id}
                  ref={(el) => { optionRefs.current[i] = el; }}
                  type="button"
                  className={w.option}
                  data-opcion=""
                  data-primary={o.id === 'sin-manos' ? '' : undefined}
                  data-resaltado={!manual && !scanOn && i === highlight ? '' : undefined}
                  onClick={(e) => {
                    // La tecla o el toque que pasó la pantalla de inicio no debe elegir al soltarse.
                    const fromStart = e.detail === 0 || startedByPointer.current;
                    if (fromStart && Date.now() < readyAt.current) return;
                    choose(o.id);
                  }}
                >
                  <o.Icon aria-hidden="true" size={32} />
                  <span><span className={w.name}>{o.name}</span><span className={w.sub}>{o.sub}</span></span>
                </button>
              ))}
            </div>
            <p className={w.helper}>{t.helper}</p>
          </>
        )}

        {practicing && (
          <>
            <h2 id="bienvenida-titulo">{t.howTitle}</h2>
            <ol className={w.how}>
              {t.how.map((line) => <li key={line}>{line}</li>)}
            </ol>
            <p className={w.practice}>{step === 'practica-gesto' ? t.practiceGesture : t.practiceSwitch}</p>
            <div className="row" data-scan-group="bienvenida-practica" data-scan-label={t.understood}>
              <button type="button" className={btn('primary', 'large')} onClick={understood}>{t.understood}</button>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
