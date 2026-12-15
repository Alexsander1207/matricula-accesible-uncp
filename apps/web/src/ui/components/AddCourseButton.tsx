import { useState } from 'react';
import { usePlanStore } from '../../application/planStore';
import { alternativeSections, type AddResult } from '../../domain/plan';
import { formatSession } from '../../domain/schedule';
import type { Course } from '../../domain/types';
import { catalog, findCourse } from '../../infrastructure/catalog';
import { announce } from '../a11y/announcer';
import { Dialog } from './Dialog';

/** Agrega la primera sección con vacantes; si choca, explica el cruce y ofrece alternativas. */
export function AddCourseButton({ course, sectionId }: { course: Course; sectionId?: string }) {
  const add = usePlanStore((s) => s.add);
  const entries = usePlanStore((s) => s.entries);
  const [problem, setProblem] = useState<Exclude<AddResult, { ok: true }> | null>(null);
  const target = sectionId ?? course.sections.find((s) => s.seats > 0)?.id ?? course.sections[0]?.id;
  const full = course.sections.every((s) => s.seats <= 0);

  const tryAdd = (sid: string) => {
    const result = add({ courseCode: course.code, sectionId: sid });
    if (result.ok) {
      setProblem(null);
      announce(`${course.name}, sección ${sid}, agregado a tu plan.`);
    } else {
      setProblem(result);
      if (result.reason === 'credits') announce(`No se puede agregar: superarías ${result.limit} créditos.`, 'assertive');
      if (result.reason === 'full') announce('Esta sección no tiene vacantes.', 'assertive');
    }
  };

  if (!target || full) return <p className="muted">Sin vacantes</p>;
  const alternatives = problem?.reason === 'clash' ? alternativeSections(catalog.courses, entries, course.code, catalog.maxCredits) : [];

  return (
    <>
      <button type="button" className="btn" onClick={() => tryAdd(target)}>
        Agregar <span className="sr-only">{course.name}</span>
      </button>
      {problem && problem.reason !== 'clash' && (
        <p className="err" role="alert">
          {problem.reason === 'credits' ? `Superarías el máximo de ${problem.limit} créditos.` : 'Esta sección no tiene vacantes.'}
        </p>
      )}
      <Dialog open={problem?.reason === 'clash'} onClose={() => setProblem(null)} labelledBy={`cruce-${course.code}`}>
        <h2 id={`cruce-${course.code}`}>Cruce de horario</h2>
        {problem?.reason === 'clash' && (
          <ul>
            {problem.clashes.map((c, i) => (
              <li key={i}>
                {course.shortName} ({formatSession(c.session)}) se cruza con {findCourse(c.courseCode)?.shortName} ({formatSession(c.with)}).
              </li>
            ))}
          </ul>
        )}
        <div className="row">
          {alternatives.map((sid) => (
            <button key={sid} type="button" className="btn" onClick={() => tryAdd(sid)}>Usar sección {sid}</button>
          ))}
          <button type="button" className="btn btn-ghost" onClick={() => setProblem(null)}>Cerrar</button>
        </div>
      </Dialog>
    </>
  );
}
