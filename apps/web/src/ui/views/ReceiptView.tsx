import { Link, useParams } from 'react-router';
import { Check, House, Printer } from 'lucide-react';
import { usePlanStore } from '../../application/stores';
import { resolvePlan } from '../../domain/plan';
import { summarizeSessions } from '../../domain/schedule';
import { services } from '../../application/container';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { btn } from '../components/button';
import { CourseIcon } from '../components/CourseIcon';
import a from '../styles/modules/App.module.css';
import cc from '../styles/modules/CourseCard.module.css';
import p from '../styles/modules/Plan.module.css';
import rc from '../styles/modules/Receipt.module.css';
import { NotFoundView } from './NotFoundView';

const catalog = services().catalog.catalog();
const courses = catalog.courses;

const PIECES = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 6) * 120}ms`,
  hue: (i % 6) + 1,
  rotate: `${(i * 47) % 360}deg`,
}));

export function ReceiptView() {
  const { id = '' } = useParams();
  const enrollment = usePlanStore((s) => s.enrollments.find((e) => e.id === id));
  const heading = useViewLifecycle('Matrícula confirmada');
  if (!enrollment) return <NotFoundView />;
  const plan = resolvePlan(courses, enrollment.entries);
  const when = new Date(enrollment.confirmedAt).toLocaleString('es-PE', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Lima' });
  return (
    <div className={rc.wrap}>
      <section className={rc.success} aria-labelledby="confirmada">
        <div className={rc.confetti} aria-hidden="true">
          {PIECES.map((c, i) => (
            <span key={i} className={a.confettiPiece} style={{ left: c.left, animationDelay: c.delay, background: `var(--hue-${c.hue})`, rotate: c.rotate }} />
          ))}
        </div>
        <span className={rc.check} aria-hidden="true"><Check size={40} strokeWidth={3} /></span>
        <p className="sr-only">Paso 4 de 4</p>
        <h1 id="confirmada" ref={heading} tabIndex={-1}>¡Listo! Tu matrícula está confirmada</h1>
        <p>Periodo {catalog.term} · {enrollment.credits} créditos · {when}</p>
        <p className={rc.code}>Constancia {enrollment.id}</p>
      </section>
      <section className={rc.ticket} aria-labelledby="tus-cursos">
        <h2 id="tus-cursos" style={{ marginBottom: 12 }}>Tus cursos</h2>
        <ul className={p.list} role="list">
          {plan.map(({ course, section }) => (
            <li key={course.code} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <CourseIcon course={course} className={cc.iconBox} size={22} />
              <div>
                <p className={p.itemName}>{course.name}</p>
                <p className={p.itemMeta}>Sección {section.id} · {summarizeSessions(section.sessions)} · {section.room}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <div className={rc.actions} data-scan-group="fin" data-scan-label="Acciones finales">
        <button type="button" className={btn('secondary', 'large')} onClick={() => window.print()}>
          <Printer aria-hidden="true" size={20} />Imprimir constancia
        </button>
        <Link className={btn('primary', 'large')} to="/inicio"><House aria-hidden="true" size={20} />Ir al inicio</Link>
      </div>
    </div>
  );
}
