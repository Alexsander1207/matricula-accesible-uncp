import { useState } from 'react';
import { Camera, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { INTERVAL_STEP, MAX_INTERVAL, MIN_INTERVAL } from '@uncp/scan-engine';
import { services } from '../../application/container';
import { useSettingsStore, type FontScale, type Theme } from '../../application/stores';
import { announce } from '../a11y/announcer';
import { copy } from '../copy';
import { useUiStore } from '../uiStore';
import g from '../styles/modules/Gesture.module.css';
import s from '../styles/modules/SettingsDialog.module.css';
import { btn } from './button';
import { Dialog } from './Dialog';

const FONTS: FontScale[] = ['100', '125', '150', '200'];
const THEMES: Array<{ id: Theme; sub: string; swatch: [string, string] }> = [
  { id: 'claro', sub: 'Fondo claro, texto oscuro', swatch: ['#F4F7F5', '#17663A'] },
  { id: 'oscuro', sub: 'Menos brillo, para la noche', swatch: ['#0E1511', '#6FD39A'] },
  { id: 'alto-contraste', sub: 'Negro, blanco y amarillo', swatch: ['#000000', '#FFE600'] },
];

/** Ajustes de accesibilidad (ADR-06): se aplican al instante sobre <html> y se guardan en este equipo. */
/**
 * Restablecer datos (RF-DEM-05, ADR-21): solo en modo presentador. Pide confirmar en el mismo
 * panel y recarga en el ingreso, para que todos los almacenes arranquen vacíos.
 */
function DemoReset() {
  const t = copy.settings;
  const [asking, setAsking] = useState(false);
  const reset = () => {
    services().demo.resetAll();
    window.location.replace('/ingreso');
  };
  return (
    <div className={s.group} data-scan-group="aj-demo" data-scan-label={t.demo}>
      <p style={{ fontWeight: 800 }}>{t.demo}</p>
      <p className={s.optionSub}>{t.demoIntro}</p>
      {asking ? (
        <div role="group" aria-labelledby="demo-confirm" style={{ marginTop: 12 }}>
          <p id="demo-confirm" style={{ fontWeight: 800, marginBottom: 8 }}>{t.demoConfirm}</p>
          <div className="row">
            <button type="button" className={btn('danger', 'compact')} onClick={reset}>{t.demoYes}</button>
            <button type="button" className={btn('secondary', 'compact')} onClick={() => setAsking(false)}>{t.demoNo}</button>
          </div>
        </div>
      ) : (
        <button type="button" className={btn('secondary', 'compact')} style={{ marginTop: 12 }} onClick={() => setAsking(true)}>
          <RotateCcw aria-hidden="true" size={18} />{t.demoReset}
        </button>
      )}
    </div>
  );
}

const GAINS = ['baja', 'media', 'alta'] as const;

/**
 * Puntero con la cabeza (ADR-24, RF-VOZ-11): apagado por defecto. Sin calibrar, abre la
 * calibración. Mientras está encendido, el barrido queda en pausa (RF-BAR-32).
 */
function PointerSettings() {
  const enabled = useSettingsStore((st) => st.pointerEnabled);
  const profile = useSettingsStore((st) => st.pointerProfile);
  const gain = useSettingsStore((st) => st.pointerGain);
  const update = useSettingsStore((st) => st.update);
  const error = useUiStore((st) => st.gestureError);
  const setGestureError = useUiStore((st) => st.setGestureError);
  const setOpen = useUiStore((st) => st.setPointerCalibrating);
  const t = copy.pointer;

  const toggle = () => {
    if (enabled) {
      update({ pointerEnabled: false });
      announce(t.off);
    } else if (!profile) {
      setOpen(true);
    } else {
      setGestureError(null);
      update({ pointerEnabled: true });
      announce(t.on);
    }
  };

  return (
    <div className={s.group} data-scan-group="aj-puntero" data-scan-label={t.section}>
      <div className={s.switchRow}>
        <span id="puntero-l" style={{ fontWeight: 800 }}>{t.toggle}</span>
        <button type="button" role="switch" className={s.switch} aria-checked={enabled} aria-labelledby="puntero-l" aria-describedby="puntero-d" onClick={toggle} />
      </div>
      <p className={s.optionSub} id="puntero-d">{t.intro}</p>
      <p style={{ marginTop: 8, fontWeight: 700 }}>{profile ? t.ready : t.none}</p>
      {error && <p role="alert" className={g.error}>{copy.gesture.errors[error]}</p>}
      <fieldset style={{ marginTop: 12, border: 0, padding: 0 }}>
        <legend style={{ fontWeight: 700 }}>{t.gain}</legend>
        <div className={s.segmented}>
          {GAINS.map((k) => (
            <div key={k} className={s.segment}>
              <input type="radio" id={`ganancia-${k}`} name="ganancia" value={k} checked={gain === k} onChange={() => update({ pointerGain: k })} />
              <label htmlFor={`ganancia-${k}`}>{t.gains[k]}</label>
            </div>
          ))}
        </div>
        <p className={s.optionSub}>{t.gainSub[gain]}</p>
      </fieldset>
      <button type="button" className={btn('secondary', 'compact')} style={{ marginTop: 12 }} onClick={() => setOpen(true)}>
        <Camera aria-hidden="true" size={18} />{profile ? t.recalibrate : t.calibrate}
      </button>
    </div>
  );
}

/** Guía hablada con la voz del navegador (ADR-23): apagada por defecto, con aviso para lectores de pantalla. */
function VoiceSettings() {
  const on = useSettingsStore((st) => st.voiceGuide);
  const update = useSettingsStore((st) => st.update);
  const available = services().tts.available();
  const t = copy.voice;

  const toggle = () => {
    if (!available) return;
    update({ voiceGuide: !on });
    announce(on ? t.off : t.on);
  };

  return (
    <div className={s.group} data-scan-group="aj-voz" data-scan-label={t.section}>
      <div className={s.switchRow}>
        <span id="voz-l" style={{ fontWeight: 800 }}>{t.toggle}</span>
        <button type="button" role="switch" className={s.switch} aria-checked={on && available} aria-disabled={!available || undefined} aria-labelledby="voz-l" aria-describedby="voz-d" onClick={toggle} />
      </div>
      <p className={s.optionSub} id="voz-d">{t.intro} {available ? t.screenReader : t.unavailable}</p>
    </div>
  );
}

export function SettingsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const st = useSettingsStore();
  const t = copy.settings;
  const seconds = st.scanInterval.toFixed(2).replace(/0$/, '').replace('.', ',');

  return (
    <Dialog open={open} onClose={onClose} labelledBy="ajustes-titulo" className={s.dialog}>
      <div className={s.header}>
        <h2 id="ajustes-titulo" className={s.title}>{t.title}</h2>
        <button type="button" className={`${btn('ghost', 'iconOnly')} ${s.close}`} onClick={onClose} aria-label="Cerrar ajustes">
          <X aria-hidden="true" size={22} />
        </button>
      </div>
      <p className="muted" style={{ marginTop: 8 }}>{t.intro}</p>

      <fieldset className={s.group} data-scan-group="aj-letra" data-scan-label={t.font}>
        <legend className={s.legend}>{t.font}</legend>
        <div className={s.segmented}>
          {FONTS.map((f) => (
            <div key={f} className={s.segment}>
              <input type="radio" id={`letra-${f}`} name="letra" value={f} checked={st.font === f} onChange={() => st.update({ font: f })} />
              <label htmlFor={`letra-${f}`}>{f} %</label>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className={s.group} data-scan-group="aj-tema" data-scan-label={t.theme}>
        <legend className={s.legend}>{t.theme}</legend>
        {THEMES.map((th) => (
          <label key={th.id} className={s.option}>
            <input type="radio" name="tema" value={th.id} checked={st.theme === th.id} onChange={() => st.update({ theme: th.id })} />
            <span>
              <span style={{ display: 'block', fontWeight: 800 }}>{t.themes[th.id]}</span>
              <span className={s.optionSub}>{th.sub}</span>
            </span>
            <span aria-hidden="true" style={{ display: 'flex', gap: 4 }}>
              {th.swatch.map((c) => <span key={c} style={{ width: 20, height: 20, borderRadius: 6, background: c, border: '1px solid var(--border)' }} />)}
            </span>
          </label>
        ))}
      </fieldset>

      <div className={s.group} data-scan-group="aj-mov" data-scan-label="Movimiento">
        <div className={s.switchRow}>
          <span id="mov-l" style={{ fontWeight: 800 }}>{t.motion}</span>
          <button type="button" role="switch" className={s.switch} aria-checked={st.reduceMotion} aria-labelledby="mov-l" onClick={() => st.update({ reduceMotion: !st.reduceMotion })} />
        </div>
      </div>

      {/* El puntero con la cabeza es el modo principal sin manos (ADR-24): va antes que el barrido. */}
      <PointerSettings />

      <div className={s.group} data-scan-group="aj-barrido" data-scan-label="Modo de barrido">
        <div className={s.switchRow}>
          <span id="barrido-l" style={{ fontWeight: 800 }}>{t.scan}</span>
          <button type="button" role="switch" className={s.switch} aria-checked={st.scanEnabled} aria-labelledby="barrido-l" onClick={() => st.update({ scanEnabled: !st.scanEnabled })} />
        </div>
        <p className={s.optionSub} id="vel-l">{t.speed}</p>
        <div className="row" role="group" aria-labelledby="vel-l">
          <button
            type="button" className={btn('secondary', 'compact')} data-scan-repeat=""
            aria-disabled={st.scanInterval >= MAX_INTERVAL}
            onClick={() => { if (st.scanInterval < MAX_INTERVAL) st.update({ scanInterval: st.scanInterval + INTERVAL_STEP * 2 }); }}
          >
            <Plus aria-hidden="true" size={18} />{t.slower}
          </button>
          <output aria-live="polite" style={{ minWidth: '4.5rem', textAlign: 'center', fontWeight: 800, fontSize: '1.125rem' }}>{seconds} s</output>
          <button
            type="button" className={btn('secondary', 'compact')} data-scan-repeat=""
            aria-disabled={st.scanInterval <= MIN_INTERVAL}
            onClick={() => { if (st.scanInterval > MIN_INTERVAL) st.update({ scanInterval: st.scanInterval - INTERVAL_STEP * 2 }); }}
          >
            <Minus aria-hidden="true" size={18} />{t.faster}
          </button>
        </div>
      </div>

      {/* El gesto como pulsador salió del Release (ADR-22, pospuesto): no se ofrece aquí. */}
      <VoiceSettings />

      {services().demo.isPresenterMode() && <DemoReset />}

      <div className={s.footer} data-scan-group="aj-fin" data-scan-label="Terminar">
        <button type="button" className={btn('primary')} onClick={onClose}>{t.done}</button>
        <button type="button" className={btn('secondary')} onClick={() => { st.restore(); announce('Ajustes restablecidos.'); }}>{t.restore}</button>
      </div>
    </Dialog>
  );
}
