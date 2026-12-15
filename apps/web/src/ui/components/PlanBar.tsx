import { Link, useLocation } from 'react-router';
import { CalendarCheck, Timer } from 'lucide-react';
import { usePlanStore } from '../../application/planStore';
import { useReservationStore } from '../../application/reservationStore';
import { formatRemaining } from '../../domain/reservation';
import { catalog } from '../../infrastructure/catalog';
import s from '../styles/modules/PlanBar.module.css';

const HIDDEN_ON = ['/mi-plan', '/revision', '/comprobante'];

/** Barra flotante: cursos, créditos y reserva, siempre a un paso de «Ver mi plan». */
export function PlanBar() {
  const count = usePlanStore((st) => st.entries.length);
  const credits = usePlanStore((st) => st.credits());
  const reservation = useReservationStore((st) => st);
  const { pathname } = useLocation();
  if (count === 0 || HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;
  const warning = reservation.status === 'warning';

  return (
    <aside className={s.bar} aria-label="Resumen de tu plan" data-scan-group="planbar" data-scan-label="Mi plan" data-scan-priority="15">
      <CalendarCheck className={s.icon} aria-hidden="true" size={26} />
      <div>
        <p className={s.title}>{count} {count === 1 ? 'curso' : 'cursos'} en tu plan</p>
        <p className={s.sub}>{credits} de {catalog.maxCredits} créditos</p>
      </div>
      {reservation.status !== 'none' && (
        <div className={s.timer} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Timer className={s.icon} aria-hidden="true" size={24} />
          <div role="timer" aria-label={`Reserva de cupos: quedan ${formatRemaining(reservation.remaining)}`}>
            <p className={s.title} aria-hidden="true">Reserva {formatRemaining(reservation.remaining)}</p>
            <p className={s.sub} aria-hidden="true">{warning ? 'Por vencer: toca cualquier tecla' : 'Tus cupos están apartados'}</p>
          </div>
        </div>
      )}
      <Link className={s.cta} to="/mi-plan" style={{ display: 'inline-grid', placeItems: 'center', textDecoration: 'none' }}>Ver mi plan</Link>
    </aside>
  );
}
