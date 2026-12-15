import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { usePlanStore } from '../../application/planStore';
import { useReservationStore } from '../../application/reservationStore';
import { formatRemaining } from '../../domain/reservation';
import { announce } from '../a11y/announcer';
import { Dialog } from './Dialog';

/**
 * Mientras haya cursos en el plan, las vacantes quedan reservadas.
 * Ticker de 1 s; la actividad del usuario mantiene la reserva salvo durante el aviso;
 * el aviso (diálogo urgente) enfoca «Mantener mi reserva»; al vencer se liberan las vacantes.
 */
export function ReservationWatcher() {
  const planSize = usePlanStore((s) => s.entries.length);
  const { status, remaining, start, keep, stop, tick } = useReservationStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (planSize > 0) start();
    else stop();
  }, [planSize, start, stop]);

  useEffect(() => {
    if (status === 'none') return;
    const id = window.setInterval(() => {
      const before = useReservationStore.getState().status;
      const now = tick();
      if (now === 'warning' && before !== 'warning') announce('Tu reserva está por vencer.', 'assertive');
      if (now === 'expired') {
        stop();
        usePlanStore.getState().clearPlan();
        announce('Tu reserva venció y las vacantes se liberaron. Vuelve a agregar tus cursos.', 'assertive');
        navigate('/mi-plan');
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [status, tick, stop, navigate]);

  useEffect(() => {
    const onActivity = () => {
      if (useReservationStore.getState().status === 'active') keep();
    };
    window.addEventListener('keydown', onActivity);
    window.addEventListener('pointerdown', onActivity);
    window.addEventListener('scan:activity', onActivity);
    return () => {
      window.removeEventListener('keydown', onActivity);
      window.removeEventListener('pointerdown', onActivity);
      window.removeEventListener('scan:activity', onActivity);
    };
  }, [keep]);

  return (
    <Dialog open={status === 'warning'} onClose={() => keep()} labelledBy="reserva-titulo" urgent>
      <h2 id="reserva-titulo">Tu reserva está por vencer</h2>
      <p>Quedan <strong>{formatRemaining(remaining)}</strong>. Si no haces nada, tus vacantes se liberan.</p>
      <div className="row">
        {/* El foco inicial en «Mantener mi reserva» lo exige la especificación del aviso (ADR-12). */}
        {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
        <button type="button" className="btn btn-lg" autoFocus onClick={() => { keep(); announce('Reserva mantenida.'); }}>
          Mantener mi reserva
        </button>
      </div>
    </Dialog>
  );
}
