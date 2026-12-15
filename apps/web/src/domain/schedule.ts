import type { ClassSession, Course, PlanEntry, Section, Weekday } from './types';

export const WEEKDAYS: Record<Weekday, string> = {
  1: 'Lunes', 2: 'Martes', 3: 'Miércoles', 4: 'Jueves', 5: 'Viernes', 6: 'Sábado',
};
export const WEEKDAYS_SHORT: Record<Weekday, string> = {
  1: 'Lun', 2: 'Mar', 3: 'Mié', 4: 'Jue', 5: 'Vie', 6: 'Sáb',
};

/** Dos sesiones se cruzan si son el mismo día y sus intervalos [inicio, fin) se solapan. */
export function sessionsOverlap(a: ClassSession, b: ClassSession): boolean {
  return a.day === b.day && a.start < b.end && b.start < a.end;
}

export interface Clash {
  courseCode: string;
  sectionId: string;
  session: ClassSession;
  with: ClassSession;
}

export interface ResolvedEntry {
  course: Course;
  section: Section;
}

export function resolveEntry(catalog: Course[], entry: PlanEntry): ResolvedEntry | undefined {
  const course = catalog.find((c) => c.code === entry.courseCode);
  const section = course?.sections.find((s) => s.id === entry.sectionId);
  return course && section ? { course, section } : undefined;
}

/** Cruces de horario entre una sección candidata y las secciones ya elegidas (excluye el mismo curso). */
export function findClashes(candidate: ResolvedEntry, plan: ResolvedEntry[]): Clash[] {
  const clashes: Clash[] = [];
  for (const planned of plan) {
    if (planned.course.code === candidate.course.code) continue;
    for (const mine of candidate.section.sessions) {
      for (const theirs of planned.section.sessions) {
        if (sessionsOverlap(mine, theirs)) {
          clashes.push({ courseCode: planned.course.code, sectionId: planned.section.id, session: mine, with: theirs });
        }
      }
    }
  }
  return clashes;
}

export function formatHour(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatSession(s: ClassSession): string {
  return `${WEEKDAYS[s.day]} ${formatHour(s.start)} a ${formatHour(s.end)}`;
}

/** Resumen corto de una sección: «Lun y Mié 08:00». Si las horas difieren, «Lun 08:00 y Mié 10:00». */
export function summarizeSessions(sessions: ClassSession[]): string {
  if (sessions.length === 0) return 'Sin horario';
  const sorted = [...sessions].sort((a, b) => a.day - b.day || a.start - b.start);
  const sameStart = sorted.every((s) => s.start === sorted[0]!.start);
  const join = (parts: string[]) => (parts.length > 1 ? `${parts.slice(0, -1).join(', ')} y ${parts.at(-1)}` : parts[0]!);
  if (sameStart) return `${join(sorted.map((s) => WEEKDAYS_SHORT[s.day]))} ${formatHour(sorted[0]!.start)}`;
  return join(sorted.map((s) => `${WEEKDAYS_SHORT[s.day]} ${formatHour(s.start)}`));
}
