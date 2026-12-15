import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { ArrowLeft, CircleCheck, Info } from 'lucide-react';
import { usePlanStore } from '../../application/stores';
import { resolvePlan } from '../../domain/plan';
import { formatSession } from '../../domain/schedule';
import { services } from '../../application/container';
import { announce } from '../a11y/announcer';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { btn } from '../components/button';
import a from '../styles/modules/App.module.css';
import al from '../styles/modules/Alert.module.css';
import r from '../styles/modules/Review.module.css';

const catalog = services().catalog.catalog();
const courses = catalog.courses;

export function ReviewView() {
  const heading = useViewLifecycle('Revisa tu matrícula');
  const entries = usePlanStore((s) => s.entries);
  const credits = usePlanStore((s) => s.credits());
  const confirm = usePlanStore((s) => s.confirm);
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const plan = resolvePlan(courses, entries);
  if (plan.length === 0 && !busy) return <Navigate to="/mi-plan" replace />;

  return (
    <div className={r.wrap}>
      <div className={a.pageHead}>
        <p className={a.eyebrow}>Paso 3 de 4 · Revisa</p>
        <h1 ref={heading} tabIndex={-1}>Revisa tu matrícula</h1>
        <p className={a.lead}>Mira que todo esté bien. Cuando confirmes, guardamos tu matrícula y te damos una constancia.</p>
      </div>
      <table className={r.table}>
        <caption className="sr-only">Cursos del periodo {catalog.term}, {credits} créditos en total</caption>
        <thead>
          <tr><th scope="col">Curso</th><th scope="col">Sección</th><th scope="col">Horario</th><th scope="col" className={r.num}>Créditos</th></tr>
        </thead>
        <tbody>
          {plan.map(({ course, section }) => (
            <tr key={course.code}>
              <td data-label="Curso"><strong>{course.name}</strong><br /><span className="muted">{course.code} · {section.teacher}</span></td>
              <td data-label="Sección">{section.id}</td>
              <td data-label="Horario">{section.sessions.map(formatSession).join(', ')}</td>
              <td data-label="Créditos" className={r.num}>{course.credits}</td>
            </tr>
          ))}
          <tr className={r.total}>
            <td colSpan={3}>Total</td>
            <td data-label="Total de créditos" className={r.num}>{credits}</td>
          </tr>
        </tbody>
      </table>
      <div className={`${al.alert} ${al.info}`} style={{ marginTop: 20 }}>
        <Info className={al.icon} aria-hidden="true" size={24} />
        <div>
          <p className={al.title}>Puedes rectificar después</p>
          <p className={al.text}>Si cambias de idea, la rectificación abre el 29 de marzo.</p>
        </div>
      </div>
      <div className={r.actions} data-scan-group="decision" data-scan-label="Decisión" data-scan-priority="20">
        <Link className={btn('secondary', 'large')} to="/mi-plan"><ArrowLeft aria-hidden="true" size={20} />Volver a editar</Link>
        <button
          type="button"
          className={btn('primary', 'large')}
          aria-disabled={busy || undefined}
          onClick={() => {
            if (busy) return;
            setBusy(true);
            try {
              const enrollment = confirm();
              announce(`Matrícula confirmada. Constancia ${enrollment.id}.`, 'assertive');
              navigate(`/comprobante/${enrollment.id}`);
            } catch (error) {
              // RF-VAL-10: la revalidación encontró un problema; el plan queda como estaba.
              setBusy(false);
              announce(error instanceof Error ? `${error.message} Revisa tu plan.` : 'No pudimos confirmar. Revisa tu plan.', 'assertive');
            }
          }}
        >
          <CircleCheck aria-hidden="true" size={22} />Confirmar matrícula
        </button>
      </div>
    </div>
  );
}
