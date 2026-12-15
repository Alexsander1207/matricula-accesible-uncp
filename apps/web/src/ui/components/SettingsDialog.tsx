import { useSettingsStore, type FontScale, type Theme } from '../../application/settingsStore';
import { INTERVAL_STEP } from '@uncp/scan-engine';
import { copy } from '../copy';
import { Dialog } from './Dialog';

const FONTS: FontScale[] = ['100', '125', '150', '200'];
const THEMES: Theme[] = ['claro', 'oscuro', 'alto-contraste'];

export function SettingsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = useSettingsStore();
  const t = copy.settings;
  return (
    <Dialog open={open} onClose={onClose} labelledBy="ajustes-titulo" className="side">
      <div className="side-head">
        <h2 id="ajustes-titulo">{t.title}</h2>
        <button type="button" className="btn btn-quiet" onClick={onClose} aria-label="Cerrar ajustes">✕</button>
      </div>
      <p className="muted">{t.intro}</p>

      <fieldset className="set-group" data-scan-group="aj-letra" data-scan-label={t.font}>
        <legend>{t.font}</legend>
        {FONTS.map((f) => (
          <label key={f} className="radio">
            <input type="radio" name="letra" value={f} checked={s.font === f} onChange={() => s.update({ font: f })} /> {f} %
          </label>
        ))}
      </fieldset>

      <fieldset className="set-group" data-scan-group="aj-tema" data-scan-label={t.theme}>
        <legend>{t.theme}</legend>
        {THEMES.map((th) => (
          <label key={th} className="radio">
            <input type="radio" name="tema" value={th} checked={s.theme === th} onChange={() => s.update({ theme: th })} /> {t.themes[th]}
          </label>
        ))}
      </fieldset>

      <div className="set-group" data-scan-group="aj-mov" data-scan-label="Movimiento">
        <button type="button" role="switch" className="switch" aria-checked={s.reduceMotion} onClick={() => s.update({ reduceMotion: !s.reduceMotion })}>
          {t.motion}: {s.reduceMotion ? 'Activado' : 'Desactivado'}
        </button>
      </div>

      <div className="set-group" data-scan-group="aj-barrido" data-scan-label="Modo de barrido">
        <button type="button" role="switch" className="switch" aria-checked={s.scanEnabled} onClick={() => s.update({ scanEnabled: !s.scanEnabled })}>
          {t.scan}: {s.scanEnabled ? 'Activado' : 'Desactivado'}
        </button>
        <p className="muted" id="vel-l">{t.speed}</p>
        <div className="row" role="group" aria-labelledby="vel-l">
          <button type="button" className="btn btn-ghost" data-scan-repeat="" onClick={() => s.update({ scanInterval: s.scanInterval + INTERVAL_STEP * 2 })}>{t.slower}</button>
          <output aria-live="polite">{s.scanInterval.toFixed(1).replace('.', ',')} s</output>
          <button type="button" className="btn btn-ghost" data-scan-repeat="" onClick={() => s.update({ scanInterval: s.scanInterval - INTERVAL_STEP * 2 })}>{t.faster}</button>
        </div>
      </div>

      <div className="row" data-scan-group="aj-fin" data-scan-label="Terminar">
        <button type="button" className="btn" onClick={onClose}>{t.done}</button>
        <button type="button" className="btn btn-quiet" onClick={s.restore}>{t.restore}</button>
      </div>
    </Dialog>
  );
}
