import { Link } from 'react-router';
import { usePlanStore } from '../../application/planStore';
import { resolvePlan } from '../../domain/plan';
import { formatSession } from '../../domain/schedule';
import { catalog, courses } from '../../infrastructure/catalog';
import { announce } from '../a11y/announcer';
import { useViewLifecycle } from '../a11y/useViewLifecycle';

export function PlanView() {
  const heading = useViewLifecycle('Mi plan de matrícula');
  const entries = usePlanStore((s) => s.entries);
  const remove = usePlanStore((s) => s.remove);
  const credits = usePlanStore((s) => s.credits());
  const plan = resolvePlan(courses, entries);
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Mi plan de matrícula</h1>
      <p>{credits} de {catalog.maxCredits} créditos.</p>
      {plan.length === 0 ? (
        <p>Aún no elegiste cursos. <Link to="/cursos">Ver cursos sugeridos</Link></p>
      ) : (
        <>
          <ul className="plan-list" data-scan-group="plan" data-scan-label="Cursos">
            {plan.map(({ course, section }) => (
              <li key={course.code} className="card">
                <h2>{course.name}</h2>
                <p>Sección {section.id} · {section.teacher} · {course.credits} créditos</p>
                <p>{section.sessions.map(formatSession).join(', ')}</p>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    remove(course.code);
                    announce(`${course.name} quitado de tu plan.`);
                  }}
                >
                  Quitar <span className="sr-only">{course.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <p data-scan-group="acciones" data-scan-label="Revisar matrícula">
            <Link className="btn btn-lg" to="/revision">Revisar matrícula</Link>
          </p>
        </>
      )}
    </>
  );
}
