import { Link, useParams } from 'react-router';
import { Ban, ChevronRight, CircleCheck, Clock, House, MapPin, TriangleAlert, Users } from 'lucide-react';
import { usePlanStore } from '../../application/stores';
import { addToPlan } from '../../domain/plan';
import { formatSession, summarizeSessions } from '../../domain/schedule';
import type { Course, Section } from '../../domain/types';
import { services } from '../../application/container';
import { announce } from '../a11y/announcer';
import { focusManager } from '../a11y/focusManager';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { AddCourseButton } from '../components/AddCourseButton';
import { btn } from '../components/button';
import { CourseIcon, hueStyle } from '../components/CourseIcon';
import { cx } from '../components/cx';
import { useUiStore } from '../uiStore';
import a from '../styles/modules/App.module.css';
import b from '../styles/modules/Badge.module.css';
import cc from '../styles/modules/CourseCard.module.css';
import sc from '../styles/modules/SectionCard.module.css';
import { NotFoundView } from './NotFoundView';

const catalog = services().catalog.catalog();
const courses = catalog.courses;
const findCourse = (code: string) => services().catalog.findCourse(code);

function SectionCard({ course, section }: { course: Course; section: Section }) {
  const entries = usePlanStore((s) => s.entries);
  const remove = usePlanStore((s) => s.remove);
  const add = usePlanStore((s) => s.add);
  const showToast = useUiStore((s) => s.showToast);
  const current = entries.find((e) => e.courseCode === course.code);
  const chosen = current?.sectionId === section.id;
  const check = chosen ? null : addToPlan(courses, entries, { courseCode: course.code, sectionId: section.id }, catalog.maxCredits);
  const clash = check && !check.ok && check.reason === 'clash' ? check.clashes : [];
  const level = section.seats <= 0 ? 'none' : section.seats <= 5 ? 'low' : undefined;
  const titleId = `sec-${section.id}`;

  const onRemove = (trigger: HTMLElement) => {
    focusManager.afterRemoval(trigger);
    const removed = { courseCode: course.code, sectionId: section.id };
    remove(course.code);
    announce(`${course.name} quitado de tu plan.`);
    showToast(`Quitaste ${course.shortName}`, { label: 'Deshacer', run: () => { add(removed); announce(`${course.name} volvió a tu plan.`); } });
  };

  return (
    <li className={sc.card} data-clash={clash.length > 0 ? 'true' : undefined} aria-labelledby={titleId}>
      <div className={sc.head}>
        <span className={sc.letter} aria-hidden="true">{section.id}</span>
        <div>
          <h3 id={titleId} className={sc.title}>Sección {section.id}</h3>
          <p className={sc.teacher}>{section.teacher}</p>
        </div>
      </div>
      <ul className={sc.facts}>
        <li><Clock aria-hidden="true" size={20} />{section.sessions.map(formatSession).join(' · ')}</li>
        <li><MapPin aria-hidden="true" size={20} />{section.room}</li>
        <li className={cc.seats} data-level={level} style={{ fontSize: '1rem' }}>
          {level === 'none' ? <Ban aria-hidden="true" size={20} /> : <Users aria-hidden="true" size={20} />}
          {section.seats > 0 ? `${section.seats} de ${section.capacity} cupos libres` : 'Sin cupos'}
        </li>
      </ul>
      {clash.length > 0 && (
        <p style={{ display: 'flex', gap: 8, padding: '10px 12px', borderRadius: 12, background: 'var(--error-bg)', color: 'var(--error-text)', fontWeight: 700, fontSize: '.9375rem' }}>
          <TriangleAlert aria-hidden="true" size={20} style={{ flex: 'none' }} />
          <span>Se cruza con {clash.map((x) => `${findCourse(x.courseCode)?.shortName} (${formatSession(x.with)})`).join(' y ')}.</span>
        </p>
      )}
      <div style={{ marginTop: 'auto' }}>
        {chosen ? (
          <div className={cx(cc.inPlan, a.fadeIn)}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CircleCheck aria-hidden="true" size={22} />En tu plan</span>
            <button type="button" className={btn('ghost', 'compact')} style={{ color: 'inherit' }} onClick={(event) => onRemove(event.currentTarget)}>
              Quitar<span className="sr-only"> {course.name}</span>
            </button>
          </div>
        ) : section.seats > 0 ? (
          <AddCourseButton course={course} sectionId={section.id} variant={clash.length > 0 ? 'secondary' : 'primary'}>
            {current ? `Cambiar a la sección ${section.id}` : `Elegir sección ${section.id}`}
          </AddCourseButton>
        ) : null}
      </div>
    </li>
  );
}

export function CourseDetailView() {
  const { codigo = '' } = useParams();
  const course = findCourse(codigo);
  const heading = useViewLifecycle(course?.name ?? 'Curso no encontrado');
  if (!course) return <NotFoundView />;
  return (
    <>
      <nav aria-label="Estás en">
        <ol className={a.crumbs}>
          <li><Link to="/inicio"><House aria-hidden="true" size={18} />Inicio</Link></li>
          <li aria-hidden="true"><ChevronRight size={16} /></li>
          <li><Link to="/cursos">Cursos</Link></li>
          <li aria-hidden="true"><ChevronRight size={16} /></li>
          <li aria-current="page">{course.shortName}</li>
        </ol>
      </nav>
      <div className={a.pageHead}>
        <p className={a.eyebrow}>Paso 2 de 4 · Arma tu horario</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <CourseIcon course={course} className={cc.iconBox} size={28} />
          <div>
            <p className={cc.code}>{course.code} · {course.credits} créditos · Ciclo {course.cycle}</p>
            <h1 ref={heading} tabIndex={-1}>{course.name}</h1>
          </div>
        </div>
        <div className={cc.meta}>
          <span className={b.badge} style={hueStyle(course.hue)}>{course.type}</span>
          <span className={b.badge}>Prerrequisito: {course.prerequisite}</span>
        </div>
        <p className={a.lead}>{course.description}</p>
      </div>
      <h2 style={{ marginBottom: 12 }}>Elige una sección</h2>
      <p className="muted" style={{ marginBottom: 16 }}>
        Te avisamos antes si una sección se cruza con tu horario. Horario resumido: {course.sections.map((s) => `sección ${s.id}, ${summarizeSessions(s.sessions)}`).join('; ')}.
      </p>
      <ul className={sc.list} role="list" data-scan-group="secciones" data-scan-label="Secciones">
        {course.sections.map((s) => <SectionCard key={s.id} course={course} section={s} />)}
      </ul>
      <p style={{ marginTop: 32 }}><Link className={btn('secondary')} to="/cursos">Volver a cursos</Link></p>
    </>
  );
}
