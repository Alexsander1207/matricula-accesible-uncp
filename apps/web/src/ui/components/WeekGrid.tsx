import type { ResolvedEntry } from '../../domain/schedule';
import { formatHour, WEEKDAYS, WEEKDAYS_SHORT } from '../../domain/schedule';
import type { Weekday } from '../../domain/types';
import s from '../styles/modules/WeekGrid.module.css';
import { hueStyle } from './CourseIcon';

const DAYS: Weekday[] = [1, 2, 3, 4, 5, 6];

/**
 * Horario semanal en CSS Grid (filas de 30 min). La cuadrícula es visual (aria-hidden);
 * la lista oculta al lado da el mismo contenido a lectores de pantalla.
 */
export function WeekGrid({ entries, label = 'Tu horario semanal' }: { entries: ResolvedEntry[]; label?: string }) {
  const sessions = entries.flatMap((e) => e.section.sessions.map((session) => ({ e, session })));
  const first = Math.min(8, ...sessions.map((x) => Math.floor(x.session.start)));
  const last = Math.max(18, ...sessions.map((x) => Math.ceil(x.session.end)));
  const row = (h: number) => Math.round((h - first) * 2) + 2;
  const hours: number[] = [];
  for (let h = first; h < last; h += 2) hours.push(h);

  return (
    <div className={s.wrap}>
      <ul className="sr-only" aria-label={label}>
        {sessions.length === 0 && <li>Sin clases todavía.</li>}
        {[...sessions]
          .sort((a, b) => a.session.day - b.session.day || a.session.start - b.session.start)
          .map(({ e, session }, i) => (
            <li key={i}>
              {WEEKDAYS[session.day]} de {formatHour(session.start)} a {formatHour(session.end)}: {e.course.name}, sección {e.section.id}
            </li>
          ))}
      </ul>
      <div className={s.grid} aria-hidden="true" style={{ gridTemplateRows: `auto repeat(${(last - first) * 2}, 17px)` }}>
        {DAYS.map((d, i) => (
          <div key={d} className={s.day} style={{ gridColumn: i + 2 }}>{WEEKDAYS_SHORT[d]}</div>
        ))}
        {hours.map((h) => (
          <div key={h} className={s.hour} style={{ gridRow: `${row(h)} / span 4` }}>{h}</div>
        ))}
        {sessions.map(({ e, session }, i) => {
          const hue = hueStyle(e.course.hue);
          return (
            <div
              key={i}
              className={s.session}
              style={{ gridColumn: session.day + 1, gridRow: `${row(session.start)} / ${row(session.end)}`, background: hue.background, color: hue.color }}
            >
              {e.course.shortName}
              <span>{formatHour(session.start)}–{formatHour(session.end)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
