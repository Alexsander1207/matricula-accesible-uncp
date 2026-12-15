import { useState, type ReactNode } from 'react';
import { TriangleAlert } from 'lucide-react';
import { usePlanStore } from '../../application/stores';
import { alternativeSections, type AddResult } from '../../domain/plan';
import { formatSession } from '../../domain/schedule';
import type { Course } from '../../domain/types';
import { services } from '../../application/container';
import { announce } from '../a11y/announcer';
import { useUiStore } from '../uiStore';
import { btn } from './button';
import { Dialog } from './Dialog';

const catalog = services().catalog.catalog();
const findCourse = (code: string) => services().catalog.findCourse(code);

interface Props {
  course: Course;
  sectionId?: string;
  children?: ReactNode;
  variant?: 'primary' | 'secondary';
}

/**
 * Agrega una sección al plan (o cambia a ella). Si choca, abre un diálogo que explica
 * el cruce y ofrece las secciones que sí entran; si supera créditos o no hay cupos, lo dice al lado.
 */
export function AddCourseButton({ course, sectionId, children, variant = 'primary' }: Props) {
  const add = usePlanStore((s) => s.add);
  const entries = usePlanStore((s) => s.entries);
  const showToast = useUiStore((s) => s.showToast);
  const [problem, setProblem] = useState<Exclude<AddResult, { ok: true }> | null>(null);
  const target = sectionId ?? course.sections.find((s) => s.seats > 0)?.id ?? course.sections[0]?.id;
  const full = course.sections.every((s) => s.seats <= 0);

  const tryAdd = (sid: string) => {
    const wasIn = entries.some((e) => e.courseCode === course.code);
    const result = add({ courseCode: course.code, sectionId: sid });
    if (result.ok) {
      setProblem(null);
      const msg = wasIn ? `Cambiaste ${course.shortName} a la sección ${sid}.` : `${course.name}, sección ${sid}, agregado a tu plan.`;
      announce(msg);
      showToast(wasIn ? `Ahora estás en la sección ${sid}` : `${course.shortName} está en tu plan`, { label: 'Ver mi plan', to: '/mi-plan' });
    } else {
      setProblem(result);
      if (result.reason === 'clash') announce('Cruce de horario. Te muestro las opciones.', 'assertive');
      if (result.reason === 'credits') announce(`No se puede agregar: superarías ${result.limit} créditos.`, 'assertive');
      if (result.reason === 'full') announce('Esta sección no tiene cupos.', 'assertive');
    }
  };

  if (!target || full) return null;
  const alternatives = problem?.reason === 'clash' ? alternativeSections(catalog.courses, entries, course.code, catalog.maxCredits) : [];
  const errorId = `err-${course.code}-${target}`;
  const inline = problem && problem.reason !== 'clash';

  return (
    <>
      <button
        type="button"
        className={btn(variant, 'block')}
        onClick={() => tryAdd(target)}
        aria-describedby={inline ? errorId : undefined}
      >
        {children ?? <>Agregar <span className="sr-only">{course.name}</span></>}
      </button>
      {inline && (
        <p id={errorId} role="alert" style={{ display: 'flex', gap: 8, color: 'var(--error-text)', fontWeight: 700, fontSize: '.875rem' }}>
          <TriangleAlert aria-hidden="true" size={18} />
          {problem.reason === 'credits' ? `Superarías el máximo de ${problem.limit} créditos. Quita un curso de tu plan primero.` : 'Esta sección ya no tiene cupos.'}
        </p>
      )}
      <Dialog open={problem?.reason === 'clash'} onClose={() => setProblem(null)} labelledBy={`cruce-${course.code}`}>
        <div style={{ display: 'grid', placeItems: 'center', width: 56, height: 56, borderRadius: '50%', background: 'var(--error-bg)', color: 'var(--error-text)', marginBottom: 12 }} aria-hidden="true">
          <TriangleAlert size={28} />
        </div>
        <h2 id={`cruce-${course.code}`}>Cruce de horario</h2>
        {problem?.reason === 'clash' && (
          <ul style={{ marginBlock: 12, paddingInlineStart: '1.2rem' }}>
            {problem.clashes.map((c, i) => (
              <li key={i}>
                {course.shortName} ({formatSession(c.session)}) se cruza con <strong>{findCourse(c.courseCode)?.shortName}</strong> ({formatSession(c.with)}).
              </li>
            ))}
          </ul>
        )}
        <p style={{ marginBottom: 20 }}>
          {alternatives.length > 0 ? 'Estas secciones sí entran en tu horario:' : 'Ninguna otra sección de este curso entra en tu horario. Puedes quitar el curso que se cruza desde Mi plan.'}
        </p>
        <div className="row">
          {alternatives.map((sid) => (
            <button key={sid} type="button" className={btn('primary')} onClick={() => tryAdd(sid)}>Usar sección {sid}</button>
          ))}
          <button type="button" className={btn('secondary')} onClick={() => setProblem(null)}>Cerrar</button>
        </div>
      </Dialog>
    </>
  );
}
