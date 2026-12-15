import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { usePlanStore } from '../../application/planStore';
import { useSessionStore } from '../../application/sessionStore';
import { announce } from '../a11y/announcer';
import { copy } from '../copy';
import { SettingsDialog } from '../components/SettingsDialog';
import { ReservationWatcher } from '../components/ReservationWatcher';
import { ScanController } from '../a11y/ScanController';
import { useReservationStore } from '../../application/reservationStore';
import { formatRemaining } from '../../domain/reservation';

/** AppShell (ADR-09): enlace de salto, cabecera, navegación, main y pie. */
export function AppShell() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const student = useSessionStore((s) => s.student);
  const signOut = useSessionStore((s) => s.signOut);
  const planCount = usePlanStore((s) => s.entries.length);
  const navigate = useNavigate();
  const reservationLeft = useReservationStore((s) => (s.status === 'none' ? null : s.remaining));

  return (
    <>
      <a className="skip-link" href="#contenido" data-scan-skip="">{copy.skipLink}</a>
      <header className="topbar" data-scan-group="menu" data-scan-label="Menú">
        <div className="wrap topbar-inner">
          <NavLink to="/inicio" className="brand">
            <span className="brand-name">{copy.appName}</span>
            <span className="brand-sub">{copy.appSub}</span>
          </NavLink>
          <nav aria-label={copy.nav.label} className="nav">
            <NavLink to="/inicio">{copy.nav.home}</NavLink>
            <NavLink to="/cursos">{copy.nav.courses}</NavLink>
            <NavLink to="/mi-plan">
              {copy.nav.plan}
              {planCount > 0 && <span className="badge" aria-label={`, ${planCount} cursos`}>{planCount}</span>}
            </NavLink>
          </nav>
          <div className="row">
            {reservationLeft !== null && (
              <span className="timer-pill" role="timer" aria-label={`Reserva de vacantes: quedan ${formatRemaining(reservationLeft)}`}>
                Reserva {formatRemaining(reservationLeft)}
              </span>
            )}
            <button type="button" className="btn btn-ghost" onClick={() => setSettingsOpen(true)}>{copy.nav.settings}</button>
            {student && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  signOut();
                  announce('Sesión cerrada.');
                  navigate('/ingreso');
                }}
              >
                {copy.nav.signOut}
              </button>
            )}
          </div>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} className="wrap main">
        <Outlet />
      </main>
      <footer className="foot">
        <div className="wrap"><p>{copy.footerHint}</p></div>
      </footer>
      {student && <ReservationWatcher />}
      <ScanController />
      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
