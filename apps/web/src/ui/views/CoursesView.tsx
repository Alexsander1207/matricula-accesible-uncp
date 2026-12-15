import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowRight, Ban, Check, ChevronLeft, ChevronRight, CircleCheck, Clock, House, Search, SearchX, Users } from 'lucide-react';
import { usePlanStore } from '../../application/stores';
import { alternativeSections } from '../../domain/plan';
import { summarizeSessions } from '../../domain/schedule';
import type { Course, PlanEntry } from '../../domain/types';
import { services } from '../../application/container';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { btn } from '../components/button';
import { CourseIcon, hueStyle } from '../components/CourseIcon';
import { cx } from '../components/cx';
import a from '../styles/modules/App.module.css';
import b from '../styles/modules/Badge.module.css';
import c from '../styles/modules/CourseCard.module.css';
import f from '../styles/modules/Field.module.css';

const catalog = services().catalog.catalog();
const courses = catalog.courses;

const PAGE_SIZE = 6;
type Filter = 'cupos' | 'cruces' | 'electivos';
const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: 'cupos', label: 'Con cupos' },
  { id: 'cruces', label: 'Sin cruces' },
  { id: 'electivos', label: 'Electivos' },
];

function seatsInfo(course: Course) {
  const best = [...course.sections].sort((x, y) => y.seats - x.seats)[0];
  if (!best || best.seats <= 0) return { text: 'Sin cupos', level: 'none' as const, fill: 1 };
  const fill = 1 - best.seats / best.capacity;
  if (best.seats <= 5) return { text: `Quedan ${best.seats} cupos`, level: 'low' as const, fill };
  return { text: `Desde ${best.seats} cupos libres`, level: undefined, fill };
}

function scheduleText(course: Course, entry?: PlanEntry) {
  const chosen = entry && course.sections.find((s) => s.id === entry.sectionId);
  if (chosen) return `Sección ${chosen.id}: ${summarizeSessions(chosen.sessions)}`;
  if (course.sections.length === 1) return `Sección ${course.sections[0]!.id}: ${summarizeSessions(course.sections[0]!.sessions)}`;
  return course.sections.map((s) => summarizeSessions(s.sessions)).join(' o ');
}

function CourseCard({ course, entry }: { course: Course; entry?: PlanEntry }) {
  const seats = seatsInfo(course);
  const titleId = `curso-${course.code}`;
  return (
    <li className={c.card}>
      <div className={c.head}>
        <CourseIcon course={course} className={c.iconBox} />
        <div>
          <p className={c.code}>{course.code} · {course.credits} créditos</p>
          <h2 id={titleId} className={c.name}>{course.name}</h2>
        </div>
      </div>
      <div className={c.meta}>
        <span className={b.badge} style={hueStyle(course.hue)}>{course.type}</span>
        <span className={b.badge}><Users aria-hidden="true" size={16} />{course.sections.length} {course.sections.length === 1 ? 'sección' : 'secciones'}</span>
      </div>
      <p className={c.row}><Clock aria-hidden="true" size={18} />{scheduleText(course, entry)}</p>
      <p className={cx(c.row, c.seats)} data-level={seats.level}>
        {seats.level === 'none' ? <Ban aria-hidden="true" size={18} /> : <Users aria-hidden="true" size={18} />}{seats.text}
      </p>
      <div className={c.bar} aria-hidden="true"><div className={c.barFill} style={{ width: `${Math.round(seats.fill * 100)}%` }} /></div>
      <div className={c.footer}>
        {entry ? (
          <div className={c.inPlan}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CircleCheck aria-hidden="true" size={22} />En tu plan</span>
            <Link to={`/cursos/${course.code}`} style={{ color: 'inherit', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
              Cambiar<span className="sr-only"> sección de {course.name}</span>
            </Link>
          </div>
        ) : seats.level === 'none' ? (
          <Link className={btn('secondary', 'block')} to={`/cursos/${course.code}`}>
            Ver detalle<span className="sr-only"> de {course.name}</span>
          </Link>
        ) : (
          <Link className={btn('primary', 'block')} to={`/cursos/${course.code}`}>
            Ver secciones<span className="sr-only"> de {course.name}</span><ArrowRight aria-hidden="true" size={20} />
          </Link>
        )}
      </div>
    </li>
  );
}

export function CoursesView() {
  const heading = useViewLifecycle('Cursos');
  const [params, setParams] = useSearchParams();
  const entries = usePlanStore((s) => s.entries);
  const [filters, setFilters] = useState<Set<Filter>>(new Set());
  const [query, setQuery] = useState('');
  const view = params.get('vista') === 'todos' ? 'todos' : 'sugeridos';

  const suggested = courses.filter((x) => x.suggested);
  const base = view === 'todos' ? courses : suggested;
  const q = query.trim().toLowerCase();
  const list = base.filter((course) => {
    const entry = entries.find((e) => e.courseCode === course.code);
    if (q && !`${course.name} ${course.code} ${course.shortName}`.toLowerCase().includes(q)) return false;
    if (filters.has('cupos') && !course.sections.some((s) => s.seats > 0)) return false;
    if (filters.has('electivos') && course.type !== 'Electivo') return false;
    if (filters.has('cruces') && !entry && alternativeSections(courses, entries, course.code, catalog.maxCredits).length === 0) return false;
    return true;
  });
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Number(params.get('pagina')) || 1));
  const visible = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const toggle = (id: Filter) => {
    setFilters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setParams({ vista: view });
  };
  const pageUrl = (n: number) => `/cursos?vista=${view}&pagina=${n}`;

  return (
    <>
      <nav aria-label="Estás en">
        <ol className={a.crumbs}>
          <li><Link to="/inicio"><House aria-hidden="true" size={18} />Inicio</Link></li>
          <li aria-hidden="true"><ChevronRight size={16} /></li>
          <li aria-current="page">Cursos</li>
        </ol>
      </nav>
      <div className={a.pageHead}>
        <p className={a.eyebrow}>Paso 1 de 4</p>
        <h1 ref={heading} tabIndex={-1}>Elige tus cursos</h1>
        <p className={a.lead}>Te mostramos primero los cursos sugeridos para tu ciclo. Puedes agregar hasta {catalog.maxCredits} créditos.</p>
      </div>

      <div className={a.toolbar} data-scan-group="filtros" data-scan-label="Filtros">
        <div className={b.tabs} role="group" aria-label="Qué cursos mostrar">
          <button type="button" className={cx(b.tab, a.tabBtn)} aria-pressed={view === 'sugeridos'} onClick={() => setParams({ vista: 'sugeridos' })}>
            Sugeridos ({suggested.length})
          </button>
          <button type="button" className={cx(b.tab, a.tabBtn)} aria-pressed={view === 'todos'} onClick={() => setParams({ vista: 'todos' })}>
            Todos ({courses.length})
          </button>
        </div>
        <div className={b.filters} role="group" aria-label="Filtrar">
          {FILTERS.map((x) => (
            <button key={x.id} type="button" className={b.filter} aria-pressed={filters.has(x.id)} onClick={() => toggle(x.id)}>
              {filters.has(x.id) && <Check aria-hidden="true" size={16} />}{x.label}
            </button>
          ))}
        </div>
        <div className={cx(f.field, f.search, a.grow)}>
          <label htmlFor="buscar" className="sr-only">Buscar curso por nombre o código</label>
          <div className={f.control}>
            <Search className={f.icon} aria-hidden="true" size={20} />
            <input
              id="buscar" type="search" className={f.input} placeholder="Buscar por nombre o código"
              value={query} onChange={(e) => { setQuery(e.target.value); setParams({ vista: view }); }}
            />
          </div>
        </div>
      </div>

      {visible.length > 0 ? (
        <ul className={c.grid} role="list" data-scan-group="cursos" data-scan-label="Cursos">
          {visible.map((course) => (
            <CourseCard key={course.code} course={course} entry={entries.find((e) => e.courseCode === course.code)} />
          ))}
        </ul>
      ) : (
        <div className={a.empty}>
          <span className={a.emptyIcon} aria-hidden="true"><SearchX size={30} /></span>
          <p><strong>No hay cursos con esos filtros.</strong><br />Prueba con otra búsqueda o quita los filtros.</p>
          <button type="button" className={btn('secondary')} onClick={() => { setFilters(new Set()); setQuery(''); }}>Quitar filtros</button>
        </div>
      )}

      <div className={a.pager}>
        <p className="muted" role="status">
          Mostrando {visible.length} de {list.length} {view === 'todos' ? 'cursos' : 'cursos sugeridos'}
        </p>
        {pages > 1 && (
          <nav aria-label="Páginas de cursos" data-scan-group="paginas" data-scan-label="Páginas">
            <ul className={a.pages}>
              {page > 1 && (
                <li><Link className={a.pageLink} to={pageUrl(page - 1)} aria-label="Página anterior"><ChevronLeft aria-hidden="true" size={20} /></Link></li>
              )}
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <li key={n}>
                  <Link className={a.pageLink} to={pageUrl(n)} aria-current={n === page ? 'page' : undefined}>
                    <span className="sr-only">Página </span>{n}
                  </Link>
                </li>
              ))}
              {page < pages && (
                <li><Link className={a.pageLink} to={pageUrl(page + 1)}>Siguiente<ChevronRight aria-hidden="true" size={20} /></Link></li>
              )}
            </ul>
          </nav>
        )}
      </div>
    </>
  );
}
