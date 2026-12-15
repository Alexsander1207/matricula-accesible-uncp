import { Link, useSearchParams } from 'react-router';
import { usePlanStore } from '../../application/planStore';
import { formatSession } from '../../domain/schedule';
import { courses } from '../../infrastructure/catalog';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { AddCourseButton } from '../components/AddCourseButton';

const PAGE_SIZE = 6;

export function CoursesView() {
  const heading = useViewLifecycle('Cursos');
  const [params, setParams] = useSearchParams();
  const view = params.get('vista') === 'todos' ? 'todos' : 'sugeridos';
  const list = view === 'todos' ? courses : courses.filter((c) => c.suggested);
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Number(params.get('pagina')) || 1));
  const visible = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const entries = usePlanStore((s) => s.entries);

  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Cursos</h1>
      <div className="row" role="group" aria-label="Qué cursos mostrar">
        <button type="button" className="btn btn-ghost" aria-pressed={view === 'sugeridos'} onClick={() => setParams({ vista: 'sugeridos' })}>Sugeridos para tu ciclo</button>
        <button type="button" className="btn btn-ghost" aria-pressed={view === 'todos'} onClick={() => setParams({ vista: 'todos' })}>Todos los cursos</button>
      </div>
      <ul className="courses" data-scan-group="cursos" data-scan-label="Agregar cursos" data-scan-in="agregar">
        {visible.map((course) => {
          const chosen = entries.find((e) => e.courseCode === course.code);
          const first = course.sections[0];
          return (
            <li key={course.code} className="card course">
              <h2><Link to={`/cursos/${course.code}`}>{course.name}</Link></h2>
              <p className="muted">{course.code} · {course.credits} créditos · {course.type}</p>
              {first && <p>Sección {first.id}: {first.sessions.map(formatSession).join(', ')}</p>}
              {chosen ? (
                <p className="ok">En tu plan (sección {chosen.sectionId})</p>
              ) : (
                <AddCourseButton course={course} />
              )}
            </li>
          );
        })}
      </ul>
      {pages > 1 && (
        <nav aria-label="Páginas" className="row">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link key={n} to={`/cursos?vista=${view}&pagina=${n}`} aria-current={n === page ? 'page' : undefined}>Página {n}</Link>
          ))}
        </nav>
      )}
      <p><Link to="/mi-plan" className="btn">Ir a Mi plan</Link></p>
    </>
  );
}
