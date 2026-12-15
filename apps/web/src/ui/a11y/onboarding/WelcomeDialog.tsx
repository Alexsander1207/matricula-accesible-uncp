import { useEffect } from 'react';
import { Camera, Hand, Keyboard } from 'lucide-react';
import { services } from '../../../application/container';
import { useSettingsStore } from '../../../application/stores';
import { Dialog } from '../../components/Dialog';
import { copy } from '../../copy';
import { useUiStore } from '../../uiStore';
import w from '../../styles/modules/Welcome.module.css';
import { announce } from '../announcer';

/**
 * Bienvenida de la primera visita (ADR-25, RF-AJU-19): pregunta cómo se usará la matrícula y
 * configura el modo sin manos con un solo botón. No sale si ya hay un gesto o un puntero
 * calibrado; se vuelve a abrir desde el ingreso.
 */
export function WelcomeDialog() {
  const open = useUiStore((s) => s.welcomeOpen);
  const setOpen = useUiStore((s) => s.setWelcomeOpen);
  const setCalibrating = useUiStore((s) => s.setCalibrating);
  const update = useSettingsStore((s) => s.update);
  const t = copy.welcome;

  useEffect(() => {
    const { onboarding } = services();
    const s = useSettingsStore.getState();
    if (!onboarding.welcomeSeen() && !s.gestureProfile && !s.pointerProfile) setOpen(true);
  }, [setOpen]);

  const finish = () => {
    services().onboarding.markWelcomeSeen();
    setOpen(false);
  };

  const handsFree = () => {
    update({ voiceGuide: true });
    finish();
    // La calibración explica el permiso de cámara y al guardar enciende gesto y barrido.
    setCalibrating(true);
  };

  const withSwitch = () => {
    update({ scanEnabled: true, voiceGuide: true });
    finish();
    announce(t.switchOn);
    const { tts } = services();
    if (tts.available()) tts.speak(t.switchOn);
  };

  return (
    <Dialog open={open} onClose={finish} labelledBy="bienvenida-titulo" className={w.dialog}>
      <h2 id="bienvenida-titulo">{t.title}</h2>
      <p className={w.intro}>{t.intro}</p>
      <div className={w.options}>
        <button type="button" className={w.option} data-primary="" onClick={handsFree}>
          <Camera aria-hidden="true" size={32} />
          <span><span className={w.name}>{t.handsFree}</span><span className={w.sub}>{t.handsFreeSub}</span></span>
        </button>
        <button type="button" className={w.option} onClick={withSwitch}>
          <Hand aria-hidden="true" size={32} />
          <span><span className={w.name}>{t.switchUse}</span><span className={w.sub}>{t.switchSub}</span></span>
        </button>
        <button type="button" className={w.option} onClick={finish}>
          <Keyboard aria-hidden="true" size={32} />
          <span><span className={w.name}>{t.usual}</span><span className={w.sub}>{t.usualSub}</span></span>
        </button>
      </div>
      <p className={w.helper}>{t.helper}</p>
    </Dialog>
  );
}
