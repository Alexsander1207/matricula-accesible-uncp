import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { BookOpen, CalendarDays, GraduationCap, House, LogOut, Settings } from 'lucide-react';
import { usePlanStore, useSessionStore } from '../../application/stores';
import { services } from '../../application/container';
import { announce } from '../a11y/announcer';
import { GestureCalibrationDialog } from '../a11y/camera/GestureCalibrationDialog';
import { CameraLayer } from '../a11y/camera/CameraLayer';
import { HeadCalibrationDialog } from '../a11y/camera/HeadCalibrationDialog';
import { HeadPointerLayer } from '../a11y/camera/HeadPointerLayer';
import { PointerControls } from '../a11y/camera/PointerControls';
import { SpokenGuide } from '../a11y/voice/SpokenGuide';
import { VoiceLog } from '../a11y/voice/VoiceLog';
import { WelcomeDialog } from '../a11y/onboarding/WelcomeDialog';
import { ScrollRail } from '../a11y/scroll/ScrollRail';
import { ScanLayer } from '../a11y/scan/ScanLayer';
import { copy } from '../copy';
import { btn } from '../components/button';
import { cx } from '../components/cx';
import { PlanBar } from '../components/PlanBar';
import { ReservationWatcher } from '../components/ReservationWatcher';
import { SettingsDialog } from '../components/SettingsDialog';
import { Toast } from '../components/Toast';
import { useUiStore } from '../uiStore';
import a from '../styles/modules/App.module.css';
import s from '../styles/modules/AppShell.module.css';

const catalog = services().catalog.catalog();

/** Cuenta del plan que «salta» un instante cuando cambia (se apaga con movimiento reducido). */
function PlanCount({ count, className }: { count: number; className?: string }) {
  const [bump, setBump] = useState(false);
  const prev = useRef(count);
  useEffect(() => {
    if (count === prev.current) return;
    prev.current = count;
    setBump(true);
    const id = window.setTimeout(() => setBump(false), 500);
    return () => window.clearTimeout(id);
  }, [count]);
  if (count === 0) return null;
  return (
    <span className={cx(className, bump && a.bump)}>
      {count}<span className="sr-only"> {count === 1 ? 'curso' : 'cursos'}</span>
    </span>
  );
}

const navClass = ({ isActive }: { isActive: boolean }) => cx(s.navLink, isActive && 'active');

/** AppShell (ADR-09): enlace de salto, cabecera, navegación, main, pie y barra del plan. */
export function AppShell() {
  const student = useSessionStore((st) => st.student);
  const signOut = useSessionStore((st) => st.signOut);
  const planCount = usePlanStore((st) => st.entries.length);
  const settingsOpen = useUiStore((st) => st.settingsOpen);
  const openSettings = useUiStore((st) => st.openSettings);
  const closeSettings = useUiStore((st) => st.closeSettings);
  const navigate = useNavigate();

  const leave = () => {
    signOut();
    announce('Sesión cerrada.');
    navigate('/ingreso');
  };

  const dialogs = (
    <>
      <ScanLayer />
      <CameraLayer />
      <HeadPointerLayer />
      <SpokenGuide />
      <VoiceLog />
      <ScrollRail />
      <PointerControls />
      <WelcomeDialog />
      <SettingsDialog open={settingsOpen} onClose={closeSettings} />
      <GestureCalibrationDialog />
      <HeadCalibrationDialog />
      <Toast />
    </>
  );

  if (!student) {
    return (
      <>
        <a className="skip-link" href="#contenido" data-scan-skip="">{copy.skipLink}</a>
        <main id="contenido" tabIndex={-1}><Outlet /></main>
        {dialogs}
      </>
    );
  }

  return (
    <div className={s.shell}>
      <a className="skip-link" href="#contenido" data-scan-skip="">{copy.skipLink}</a>
      <header className={s.topbar} data-scan-group="menu" data-scan-label="Menú">
        <NavLink to="/inicio" className={s.brand}>
          <span className={s.brandMark} aria-hidden="true"><GraduationCap size={24} /></span>
          <span>
            <span className={s.brandName} style={{ display: 'block' }}>{copy.appName}</span>
            <span className={s.brandSub}>Periodo {catalog.term}</span>
            <span className="sr-only">, ir al inicio</span>
          </span>
        </NavLink>
        <nav aria-label={copy.nav.label} className={s.nav}>
          <NavLink to="/inicio" className={navClass}><House aria-hidden="true" size={20} />{copy.nav.home}</NavLink>
          <NavLink to="/cursos" className={navClass}><BookOpen aria-hidden="true" size={20} />{copy.nav.courses}</NavLink>
          <NavLink to="/mi-plan" className={navClass}>
            <CalendarDays aria-hidden="true" size={20} />{copy.nav.plan}<PlanCount count={planCount} className={s.count} />
          </NavLink>
        </nav>
        <div className={s.user}>
          <span className={s.avatar} aria-hidden="true">{student.initials}</span>
          <span className={s.userText}>
            <span className={s.userName} style={{ display: 'block' }}>{student.firstName} {student.lastName}</span>
            <span className={s.userMeta}>{student.code} · Ciclo {student.cycle}</span>
          </span>
          <button type="button" className={btn('secondary', 'iconOnly')} onClick={openSettings} aria-label={copy.settings.title}>
            <Settings aria-hidden="true" size={22} />
          </button>
          <button type="button" className={cx(btn('ghost', 'compact'), s.logout)} onClick={leave}>
            <LogOut aria-hidden="true" size={20} />Salir
          </button>
        </div>
      </header>

      <main id="contenido" tabIndex={-1} className={s.main}>
        <Outlet />
      </main>
      <footer className={a.footer}><p>{copy.footerHint}</p></footer>

      <nav aria-label="Principal, abajo" className={s.bottomNav} data-scan-group="menu-movil" data-scan-label="Menú">
        <NavLink to="/inicio" className={s.bottomLink}><span className={s.bottomIcon}><House aria-hidden="true" size={22} /></span>{copy.nav.home}</NavLink>
        <NavLink to="/cursos" className={s.bottomLink}><span className={s.bottomIcon}><BookOpen aria-hidden="true" size={22} /></span>{copy.nav.courses}</NavLink>
        <NavLink to="/mi-plan" className={s.bottomLink}>
          <span className={s.bottomIcon}><CalendarDays aria-hidden="true" size={22} /></span>{copy.nav.plan}
          {planCount > 0 && <span className="sr-only">, {planCount} {planCount === 1 ? 'curso' : 'cursos'}</span>}
        </NavLink>
        <button type="button" className={s.bottomLink} style={{ border: 0, background: 'transparent' }} onClick={openSettings}>
          <span className={s.bottomIcon}><Settings aria-hidden="true" size={22} /></span>{copy.nav.settings}
        </button>
      </nav>

      <PlanBar />
      <ReservationWatcher />
      {dialogs}
    </div>
  );
}
