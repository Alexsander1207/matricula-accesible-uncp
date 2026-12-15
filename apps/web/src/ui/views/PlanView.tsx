import { Link } from 'react-router';
import { ArrowRight, BookOpen, CalendarDays, ChevronRight, Clock, House, ListChecks, Timer, Trash2 } from 'lucide-react';
import { usePlanStore, useReservationStore } from '../../application/stores';
import { resolvePlan } from '../../domain/plan';
import { formatRemaining } from '../../domain/reservation';
import { summarizeSessions } from '../../domain/schedule';
import { services } from '../../application/container';
import { announce } from '../a11y/announcer';
import { focusManager } from '../a11y/focusManager';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { btn } from '../components/button';
import { CourseIcon } from '../components/CourseIcon';
import { CreditRing } from '../components/CreditRing';
import { WeekGrid } from '../components/WeekGrid';
import { useUiStore } from '../uiStore';
import a from '../styles/modules/App.module.css';
import al from '../styles/modules/Alert.module.css';
import cc from '../styles/modules/CourseCard.module.css';
import p from '../styles/modules/Plan.module.css';

const catalog = services().catalog.catalog();
const courses = catalog.courses;

export function PlanView() {
  const heading = useViewLifecycle('Mi plan de matrícula');
  const entries = usePlanStore((s) => s.entries);
  const remove = usePlanStore((s) => s.remove);
  const add = usePlanStore((s) => s.add);
  const credits = usePlanStore((s) => s.credits());
  const reservation = useReservationStore((s) => s.status);
  const remaining = useReservationStore((s) => s.remaining);
  const showToast = useUiStore((s) => s.showToast);
  const plan = resolvePlan(courses, entries);
  const left = catalog.maxCredits - credits;

  const onRemove = (trigger: HTMLElement, courseCode: string, sectionId: string, name: string, shortName: string) => {
    focusManager.afterRemoval(trigger);
    remove(courseCode);
    announce(`${name} quitado de tu plan. Puedes deshacerlo.`);
    showToast(`Quitaste ${shortName}`, {
      label: 'Deshacer',
      run: () => {
        add({ courseCode, sectionId });
        announce(`${name} volvió a tu plan.`);
      },
    });
  };

  return (
    <>
      <nav aria-label="Estás en">
        <ol className={a.crumbs}>
          <li><Link to="/inicio"><House aria-hidden="true" size={18} />Inicio</Link></li>
          <li aria-hidden="true"><ChevronRight size={16} /></li>
          <li aria-current="page">Mi plan</li>
        </ol>
      </nav>
      <div className={a.pageHead}>
        <p className={a.eyebrow}>Paso 2 de 4 · Arma tu horario</p>
        <h1 ref={heading} tabIndex={-1}>Mi plan de matrícula</h1>
        <p className={a.lead}>
          {plan.length === 0
            ? 'Todavía no elegiste cursos. Empieza por los sugeridos para tu ciclo.'
            : `Llevas ${plan.length} ${plan.length === 1 ? 'curso' : 'cursos'} y ${credits} créditos. ${left > 0 ? `Puedes sumar hasta ${left} más.` : 'Llegaste al máximo de créditos.'}`}
        </p>
      </div>

      {plan.length === 0 ? (
        <div className={a.empty}>
          <span className={a.emptyIcon} aria-hidden="true"><BookOpen size={30} /></span>
          <h2>Tu plan está vacío</h2>
          <p className="muted">Elige cursos y te mostramos tu horario aquí mismo.</p>
          <Link className={btn('primary', 'large')} to="/cursos">Ver cursos sugeridos<ArrowRight aria-hidden="true" size={20} /></Link>
        </div>
      ) : (
        <div className={p.layout}>
          <div className="stack">
            {reservation !== 'none' && reservation !== 'expired' && (
              <div className={`${al.alert} ${reservation === 'warning' ? al.warning : al.info}`}>
                <Timer className={al.icon} aria-hidden="true" size={24} />
                <div>
                  <p className={al.title}>Tus cupos están reservados</p>
                  <p className={al.text}>
                    Quedan <span role="timer" aria-label={`Reserva de cupos: quedan ${formatRemaining(remaining)}`}>{formatRemaining(remaining)}</span> para confirmar sin perderlos.
                  </p>
                </div>
              </div>
            )}
            <ul className={p.list} role="list" data-scan-group="plan" data-scan-label="Cursos elegidos">
              {plan.map(({ course, section }) => (
                <li key={course.code} className={`${p.item} ${a.fadeIn}`}>
                  <CourseIcon course={course} className={cc.iconBox} size={24} />
                  <div>
                    <h2 className={p.itemName}>{course.name}</h2>
                    <p className={p.itemMeta}>Sección {section.id} · {section.teacher} · {course.credits} créditos</p>
                    <p className={p.itemMeta}><Clock aria-hidden="true" size={16} />{summarizeSessions(section.sessions)}</p>
                  </div>
                  <div className={p.itemActions}>
                    <Link className={btn('secondary', 'compact')} to={`/cursos/${course.code}`}>
                      Cambiar<span className="sr-only"> sección de {course.name}</span>
                    </Link>
                    <button type="button" className={btn('danger', 'compact')} onClick={(event) => onRemove(event.currentTarget, course.code, section.id, course.name, course.shortName)}>
                      <Trash2 aria-hidden="true" size={18} />Quitar<span className="sr-only"> {course.name}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <section aria-labelledby="semana">
              <h2 id="semana" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <CalendarDays aria-hidden="true" size={22} />Tu semana
              </h2>
              <WeekGrid entries={plan} />
            </section>
          </div>
          <aside className="stack" aria-label="Resumen del plan">
            <div className={p.credits}>
              <CreditRing value={credits} max={catalog.maxCredits} />
              <div>
                <h2>Créditos</h2>
                <p className="muted">{credits} de {catalog.maxCredits} permitidos este periodo.</p>
              </div>
            </div>
            <div data-scan-group="acciones" data-scan-label="Revisar matrícula" data-scan-priority="20">
              <Link className={btn('primary', 'large', 'block')} to="/revision">
                <ListChecks aria-hidden="true" size={22} />Revisar matrícula
              </Link>
              <p className="muted" style={{ marginTop: 8, textAlign: 'center' }}>Aún no se confirma nada. Revisarás todo antes.</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
