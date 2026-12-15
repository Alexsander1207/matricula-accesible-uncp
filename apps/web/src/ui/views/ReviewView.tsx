import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { usePlanStore } from '../../application/planStore';
import { resolvePlan } from '../../domain/plan';
import { formatSession } from '../../domain/schedule';
import { catalog, courses } from '../../infrastructure/catalog';
import { announce } from '../a11y/announcer';
import { useViewLifecycle } from '../a11y/useViewLifecycle';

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
    <>
      <h1 ref={heading} tabIndex={-1}>Revisa tu matrícula</h1>
      <table className="review-table">
        <caption>Cursos del periodo {catalog.term} · {credits} créditos</caption>
        <thead>
          <tr><th scope="col">Curso</th><th scope="col">Sección</th><th scope="col">Horario</th><th scope="col">Créditos</th></tr>
        </thead>
        <tbody>
          {plan.map(({ course, section }) => (
            <tr key={course.code}>
              <th scope="row">{course.name}</th>
              <td>{section.id}</td>
              <td>{section.sessions.map(formatSession).join(', ')}</td>
              <td>{course.credits}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="row decision" data-scan-group="decision" data-scan-label="Decisión">
        <Link className="btn btn-ghost" to="/mi-plan">Volver a editar</Link>
        <button
          type="button"
          className="btn btn-lg"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            const enrollment = confirm();
            announce(`Matrícula confirmada. Constancia ${enrollment.id}.`, 'assertive');
            navigate(`/comprobante/${enrollment.id}`);
          }}
        >
          Confirmar matrícula
        </button>
      </div>
    </>
  );
}
