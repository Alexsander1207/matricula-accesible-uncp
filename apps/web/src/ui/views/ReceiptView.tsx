import { Link, useParams } from 'react-router';
import { usePlanStore } from '../../application/planStore';
import { resolvePlan } from '../../domain/plan';
import { formatSession } from '../../domain/schedule';
import { courses } from '../../infrastructure/catalog';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { NotFoundView } from './NotFoundView';

export function ReceiptView() {
  const { id = '' } = useParams();
  const enrollment = usePlanStore((s) => s.enrollments.find((e) => e.id === id));
  const heading = useViewLifecycle('Matrícula confirmada');
  if (!enrollment) return <NotFoundView />;
  const plan = resolvePlan(courses, enrollment.entries);
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Matrícula confirmada</h1>
      <p>Constancia <strong>{enrollment.id}</strong> · {enrollment.credits} créditos · {new Date(enrollment.confirmedAt).toLocaleString('es-PE')}</p>
      <ul>
        {plan.map(({ course, section }) => (
          <li key={course.code}>{course.name}, sección {section.id}: {section.sessions.map(formatSession).join(', ')}</li>
        ))}
      </ul>
      <div className="row" data-scan-group="fin" data-scan-label="Ir al inicio">
        <Link className="btn" to="/inicio">Ir al inicio</Link>
        <button type="button" className="btn btn-ghost" onClick={() => window.print()}>Imprimir constancia</button>
      </div>
    </>
  );
}
