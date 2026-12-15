import { Link, useParams } from 'react-router';
import { usePlanStore } from '../../application/planStore';
import { formatSession } from '../../domain/schedule';
import { findCourse } from '../../infrastructure/catalog';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { AddCourseButton } from '../components/AddCourseButton';
import { NotFoundView } from './NotFoundView';

export function CourseDetailView() {
  const { codigo = '' } = useParams();
  const course = findCourse(codigo);
  const heading = useViewLifecycle(course?.name ?? 'Curso no encontrado');
  const chosen = usePlanStore((s) => s.entries.find((e) => e.courseCode === codigo));
  if (!course) return <NotFoundView />;
  return (
    <>
      <p><Link to="/cursos">Volver a cursos</Link></p>
      <h1 ref={heading} tabIndex={-1}>{course.name}</h1>
      <p className="muted">{course.code} · {course.credits} créditos · {course.type} · Ciclo {course.cycle}</p>
      <p>{course.description}</p>
      <p><strong>Prerrequisito:</strong> {course.prerequisite}</p>
      <h2>Secciones</h2>
      <ul className="sections" data-scan-group="secciones" data-scan-label="Secciones">
        {course.sections.map((s) => (
          <li key={s.id} className="card">
            <h3>Sección {s.id}</h3>
            <p>{s.teacher} · {s.room}</p>
            <p>{s.sessions.map(formatSession).join(', ')}</p>
            <p>{s.seats > 0 ? `${s.seats} de ${s.capacity} vacantes` : 'Sin vacantes'}</p>
            {chosen?.sectionId === s.id ? <p className="ok">En tu plan</p> : s.seats > 0 && <AddCourseButton course={course} sectionId={s.id} />}
          </li>
        ))}
      </ul>
    </>
  );
}
