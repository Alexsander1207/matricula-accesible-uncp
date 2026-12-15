import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Keyboard, ScanFace } from 'lucide-react';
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

type Choice = 'cabeza' | 'teclado';

/**
 * Dos opciones (ADR-24): la cabeza es el modo principal sin manos y va primero; el teclado, el
 * ratón y el toque quedan para quien usa la página como cualquier otra. El gesto como pulsador
 * salió del Release (ADR-22, pospuesto) y el barrido con Espacio sigue en Ajustes, sin ofrecerse aquí.
 */
const OPTIONS: { id: Choice; frase: FraseId; name: string; sub: string; Icon: typeof Keyboard }[] = [
  { id: 'cabeza', frase: 'opcion-cabeza', name: t.head, sub: t.headSub, Icon: ScanFace },
  { id: 'teclado', frase: 'opcion-teclado', name: t.usual, sub: t.usualSub, Icon: Keyboard },
];

/** Tiempo mínimo que cada opción queda resaltada, aunque la voz termine antes o no haya voz. */
const MIN_DWELL_MS = 3500;
/** Pausa tras leer cada opción, para dar tiempo a elegirla. */
const PAUSE_MS = 1500;
/** Si se elige justo después de que el resaltado avanzó, se toma la opción anterior. */
const GRACE_MS = 700;
/** Vueltas a las opciones sin elegir antes de empezar con la cabeza (quien no usa las manos no puede elegir). */
const LOOPS_BEFORE_HEAD = 1;
/** Audio de 0,05 s en silencio: si suena sin tocar la página, el navegador deja hablar desde el inicio. */
const SILENCE = 'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRAAAACAgICAgICAgICAgICAgICA';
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
 *    Tras una vuelta sin elegir, empieza con la cabeza.
 * 3. **calibrando-cabeza:** la calibración del puntero va sola (HeadCalibrationDialog).
 * 4. **práctica:** «Así se usa» y una práctica real con el puntero: quedarse quieto sobre «Entendido».
 */
export function WelcomeDialog() {
  const step = useUiStore((s) => s.welcomeStep);
  const setStep = useUiStore((s) => s.setWelcomeStep);
  const setPointerCalibrating = useUiStore((s) => s.setPointerCalibrating);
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
  /** La elección automática de la cabeza ocurre una sola vez: si la persona vuelve, elige ella. */
  const autoChosen = useRef(false);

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

  // Pantalla de inicio: cualquier tecla o toque en cualquier parte de la ventana empieza, aunque
  // el foco no esté en el diálogo. Si el navegador ya deja sonar audio sin un toque (por ejemplo,
  // en un equipo donde la página se usó antes), empieza sola.
  useEffect(() => {
    if (step !== 'inicio') return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (IGNORED_KEYS.has(e.key)) return;
      e.preventDefault();
      begin();
    };
    const onDown = () => begin(true);
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onDown, true);
    let alive = true;
    // Las pruebas automáticas (navigator.webdriver) revisan la pantalla de inicio tal cual.
    if (!navigator.webdriver) {
      try {
        const probe = new Audio(SILENCE);
        void probe.play().then(() => { if (alive) begin(); }, () => undefined);
      } catch {
        /* sin audio: espera el toque */
      }
    }
    return () => {
      alive = false;
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onDown, true);
    };
    // begin solo lee el estado y servicios estables.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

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
    // Quien ya eligió una vez (o volvió de la calibración) elige a su ritmo: no se elige por ella.
    autoChosen.current = true;
    services().guideVoice.stop();
    if (id === 'cabeza') {
      // El puntero reemplaza al barrido: se apaga para que no compitan.
      update({ voiceGuide: true, scanEnabled: false });
      setStep('calibrando-cabeza');
      setPointerCalibrating(true);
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
      // Quien vuelve (por ejemplo, desde la cámara) ya oyó la presentación: se leen solo las opciones.
      const intro = !autoChosen.current;
      if (intro && !skipIntro.current && !manualRef.current) await speakLine('inicio-hola');
      if (!alive) return;
      if (intro && !skipIntro.current && !manualRef.current) await speakLine('elegir-opciones');
      if (!alive || manualRef.current) return;
      // Con el barrido ya encendido (bienvenida abierta de nuevo), el motor hace el recorrido.
      let loops = 0;
      for (let i = 0; alive && !manualRef.current && !useSettingsStore.getState().scanEnabled; i = (i + 1) % OPTIONS.length) {
        lastMove.current = { prev: highlightRef.current < 0 ? i : highlightRef.current, at: Date.now() };
        mark(i);
        await Promise.all([speakLine(OPTIONS[i]!.frase), wait(MIN_DWELL_MS)]);
        if (!alive || manualRef.current) return;
        await wait(PAUSE_MS);
        if (!alive || manualRef.current) return;
        if (i === OPTIONS.length - 1 && ++loops >= LOOPS_BEFORE_HEAD && !autoChosen.current) {
          // Nadie eligió: quien no usa las manos no puede, así que se empieza con la cabeza.
          autoChosen.current = true;
          choose('cabeza');
          return;
        }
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
    if (step !== 'practica-gesto' && step !== 'practica-pulsador' && step !== 'practica-cabeza') return;
    let alive = true;
    const lines: readonly FraseId[] = step === 'practica-cabeza'
      ? ['cabeza-lista', 'asi-cabeza', 'asi-cabeza-subir', 'practica-cabeza']
      : ['asi-luz', 'asi-subir-bajar', 'asi-volver', step];
    const run = async () => {
      for (const id of lines) {
        await speakLine(id);
        if (!alive) return;
      }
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

  const practicing = step === 'practica-gesto' || step === 'practica-pulsador' || step === 'practica-cabeza';
  const byHead = step === 'practica-cabeza';
  const calibratingNow = step === 'calibrando' || step === 'calibrando-cabeza';

  return (
    <Dialog
      open={step !== null && !calibratingNow}
      onClose={() => {
        const now = useUiStore.getState().welcomeStep;
        if (now !== 'calibrando' && now !== 'calibrando-cabeza') finish();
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
                  data-primary={o.id === 'cabeza' ? '' : undefined}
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
              {(byHead ? t.howHead : t.how).map((line) => <li key={line}>{line}</li>)}
            </ol>
            <p className={w.practice}>{byHead ? t.practiceHead : step === 'practica-gesto' ? t.practiceGesture : t.practiceSwitch}</p>
            <div className={byHead ? w.practiceTarget : 'row'} data-scan-group="bienvenida-practica" data-scan-label={t.understood}>
              <button type="button" className={`${btn('primary', 'large')} ${byHead ? w.bigTarget : ''}`} onClick={understood}>{t.understood}</button>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
