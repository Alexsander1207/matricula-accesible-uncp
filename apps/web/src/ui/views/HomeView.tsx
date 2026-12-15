import { Link } from 'react-router';
import { ArrowRight, BookOpen, CalendarClock, CalendarDays, Check, ScanFace, Sparkles, Timer } from 'lucide-react';
import { usePlanStore, useReservationStore, useSessionStore, useSettingsStore } from '../../application/stores';
import { resolvePlan } from '../../domain/plan';
import { formatRemaining } from '../../domain/reservation';
import { services } from '../../application/container';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { btn } from '../components/button';
import { hueStyle } from '../components/CourseIcon';
import { CreditRing } from '../components/CreditRing';
import { cx } from '../components/cx';
import { WeekGrid } from '../components/WeekGrid';
import { copy } from '../copy';
import { useUiStore } from '../uiStore';
import { announce } from '../a11y/announcer';
import a from '../styles/modules/App.module.css';
import b from '../styles/modules/Badge.module.css';
import h from '../styles/modules/Hero.module.css';

const catalog = services().catalog.catalog();
const courses = catalog.courses;

const STEPS = ['Elegir cursos', 'Armar horario', 'Revisar', 'Confirmar'] as const;

export function HomeView() {
  const student = useSessionStore((s) => s.student);
  const heading = useViewLifecycle('Inicio');
  const entries = usePlanStore((s) => s.entries);
  const credits = usePlanStore((s) => s.credits());
  const last = usePlanStore((s) => s.enrollments.filter((e) => e.studentCode === student?.code).at(-1));
  const reservation = useReservationStore((s) => s);
  const pointerOn = useSettingsStore((s) => s.pointerEnabled && s.pointerProfile !== null);
  const pointerProfile = useSettingsStore((s) => s.pointerProfile);
  const updateSettings = useSettingsStore((s) => s.update);
  const setPointerCalibrating = useUiStore((s) => s.setPointerCalibrating);
  // El puntero con la cabeza es el modo principal (ADR-24): sin calibrar, abre la calibración.
  const togglePointer = () => {
    if (pointerOn) {
      updateSettings({ pointerEnabled: false });
      announce(copy.pointer.off);
    } else if (!pointerProfile) {
      setPointerCalibrating(true);
    } else {
      updateSettings({ pointerEnabled: true });
      announce(copy.pointer.on);
    }
  };
  // Tras confirmar, el plan queda vacío: el inicio muestra lo matriculado y no «0 cursos».
  const enrolled = entries.length === 0 && last ? last : null;
  const shown = enrolled ? enrolled.entries : entries;
  const shownCredits = enrolled ? enrolled.credits : credits;
  const where = enrolled ? 'matriculados' : 'en tu plan';
  const plan = resolvePlan(courses, shown);

  // Paso actual: 0 elegir, 2 revisar, 4 = todo hecho.
  const current = last ? 4 : entries.length > 0 ? 2 : 0;
  const pending = 4 - current;
  const lead = last
    ? `Tu matrícula ${catalog.term} está confirmada. Puedes ver tu constancia cuando quieras.`
    : pending === 4
      ? `Empieza eligiendo tus cursos. Tienes hasta el ${catalog.closingDate} para confirmar.`
      : `Te ${pending === 1 ? 'falta 1 paso' : `faltan ${pending} pasos`}. Tienes hasta el ${catalog.closingDate} para confirmar.`;

  return (
    <div className="stack">
      <section className={h.hero} aria-labelledby="t-main" data-scan-group="matricula" data-scan-label="Matrícula">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className={cx(b.badge, b.accent)}><Sparkles aria-hidden="true" size={16} />Matrícula {catalog.term} abierta</span>
          <h1 id="t-main" ref={heading} tabIndex={-1} className={h.greeting} style={{ marginTop: 12 }}>Hola, {student?.firstName}</h1>
          <p className={h.lead}>{lead}</p>
          <ol className={h.steps} aria-label="Pasos de tu matrícula">
            {STEPS.map((label, i) => {
              const done = i < current;
              const isCurrent = i === current;
              return (
                <li key={label} className={h.step} data-state={done ? 'done' : undefined} aria-current={isCurrent ? 'step' : undefined}>
                  <span className={h.dot} aria-hidden="true">{done ? <Check size={18} strokeWidth={3} /> : i + 1}</span>
                  {label}
                  {done && <span className="sr-only"> (hecho)</span>}
                </li>
              );
            })}
          </ol>
          <div className={h.actions}>
            {last ? (
              <Link className={btn('primary', 'large')} to={`/comprobante/${last.id}`} style={{ background: 'var(--accent)', color: '#14201A' }}>
                Ver mi constancia<ArrowRight aria-hidden="true" size={20} />
              </Link>
            ) : entries.length > 0 ? (
              <>
                <Link className={btn('primary', 'large')} to="/revision" style={{ background: 'var(--accent)', color: '#14201A' }}>
                  Revisar mi matrícula<ArrowRight aria-hidden="true" size={20} />
                </Link>
                <Link className={cx(btn('secondary', 'large'), h.onDark)} to="/cursos"><BookOpen aria-hidden="true" size={20} />Seguir eligiendo</Link>
              </>
            ) : (
              <Link className={btn('primary', 'large')} to="/cursos" style={{ background: 'var(--accent)', color: '#14201A' }}>
                Elegir mis cursos<ArrowRight aria-hidden="true" size={20} />
              </Link>
            )}
          </div>
        </div>
        <div className={h.float}>
          <p className="muted" style={{ fontWeight: 700 }}>Créditos</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBlock: 12 }}>
            <CreditRing value={shownCredits} max={catalog.maxCredits} size={104} />
            <p><strong style={{ fontSize: '1.125rem' }}>{shown.length} {shown.length === 1 ? 'curso' : 'cursos'}</strong><br /><span className="muted">{enrolled ? (shown.length === 1 ? 'matriculado' : 'matriculados') : 'en tu plan'}</span></p>
          </div>
          <p className="sr-only">{shownCredits} de {catalog.maxCredits} créditos.</p>
          {reservation.status !== 'none' && (
            <span className={cx(b.badge, b.warning)}><Timer aria-hidden="true" size={16} />Reserva {formatRemaining(reservation.remaining)}</span>
          )}
        </div>
      </section>

      <ul className={a.stats} role="list" aria-label="Resumen">
        <li className={a.stat}>
          <div className={a.statTop}>
            <span className={a.statIcon} style={hueStyle(1)} aria-hidden="true"><BookOpen size={24} /></span>
            <Link className={a.statLink} to="/cursos">Ver catálogo</Link>
          </div>
          <p className={a.statLabel}>Cursos</p>
          <p className={a.statValue}>{shown.length} {where}</p>
        </li>
        <li className={a.stat}>
          <div className={a.statTop}>
            <span className={a.statIcon} style={hueStyle(2)} aria-hidden="true"><CalendarDays size={24} /></span>
            <Link className={a.statLink} to="/mi-plan">Ver mi plan</Link>
          </div>
          <p className={a.statLabel}>Horario</p>
          <p className={a.statValue}>{shown.length === 0 ? 'Aún vacío' : enrolled ? 'Confirmado' : 'Sin cruces'}</p>
        </li>
        <li className={a.stat}>
          <div className={a.statTop}>
            <span className={a.statIcon} style={hueStyle(3)} aria-hidden="true"><CalendarClock size={24} /></span>
            <a className={a.statLink} href="#fechas">Fechas</a>
          </div>
          <p className={a.statLabel}>Cierre</p>
          <p className={a.statValue}>{catalog.closingDate.charAt(0).toUpperCase() + catalog.closingDate.slice(1)}</p>
        </li>
        <li className={a.stat}>
          <div className={a.statTop}>
            <span className={a.statIcon} style={hueStyle(4)} aria-hidden="true"><ScanFace size={24} /></span>
            <button type="button" className={a.statButton} onClick={togglePointer}>
              {pointerOn ? 'Apagar' : 'Encender'}<span className="sr-only"> el puntero con la cabeza</span>
            </button>
          </div>
          <p className={a.statLabel}>Puntero con la cabeza</p>
          <p className={a.statValue}>{pointerOn ? 'Encendido' : 'Apagado'}</p>
        </li>
      </ul>

      <div className={a.twoCol}>
        <section aria-labelledby="t-semana">
          <div className={a.sectionHead}>
            <h2 id="t-semana">Tu semana</h2>
            {plan.length > 0 && !enrolled && <Link to="/mi-plan" className={a.statLink}>Ver horario completo</Link>}
          </div>
          {plan.length > 0 ? (
            <WeekGrid entries={plan} />
          ) : (
            <div className={a.empty}>
              <span className={a.emptyIcon} aria-hidden="true"><CalendarDays size={30} /></span>
              <p><strong>Tu semana está libre.</strong><br />Cuando elijas cursos, aquí verás tu horario.</p>
              <Link className={btn('primary')} to="/cursos">Ver cursos sugeridos</Link>
            </div>
          )}
        </section>
        <section aria-labelledby="fechas">
          <h2 id="fechas" tabIndex={-1} style={{ marginBottom: 12 }}>Fechas importantes</h2>
          <ul className={a.dates} role="list">
            {copy.keyDates.map((d) => (
              <li key={d.title} className={a.date}>
                <span className={a.dateBox} style={hueStyle(d.hue)} aria-hidden="true">
                  <span><span className={a.dateDay} style={{ display: 'block' }}>{d.day}</span><span className={a.dateMonth}>{d.month}</span></span>
                </span>
                <span>
                  <span className={a.dateTitle} style={{ display: 'block' }}>{d.title}</span>
                  <span className="sr-only">{d.day} de marzo. </span>
                  <span className={a.dateSub}>{d.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
