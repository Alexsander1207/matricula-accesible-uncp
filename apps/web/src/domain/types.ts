/** Modelo de dominio puro (ADR-03). Sin dependencias de React ni del navegador. */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6;

export interface ClassSession {
  day: Weekday;
  /** Hora de inicio en horas (8 = 08:00). */
  start: number;
  /** Hora de fin en horas, exclusiva. */
  end: number;
}

export interface Section {
  id: string;
  teacher: string;
  room: string;
  sessions: ClassSession[];
  seats: number;
  capacity: number;
}

export type CourseType = 'Obligatorio' | 'Electivo';

export interface Course {
  code: string;
  name: string;
  shortName: string;
  credits: number;
  type: CourseType;
  cycle: string;
  icon: string;
  hue: number;
  suggested: boolean;
  prerequisite: string;
  description: string;
  sections: Section[];
}

export interface Student {
  firstName: string;
  lastName: string;
  code: string;
  school: string;
  cycle: string;
  initials: string;
}

/** Una sección elegida dentro del plan de matrícula. */
export interface PlanEntry {
  courseCode: string;
  sectionId: string;
}

export interface Enrollment {
  id: string;
  studentCode: string;
  term: string;
  entries: PlanEntry[];
  credits: number;
  confirmedAt: string;
}

/** Catálogo de un periodo: reglas del periodo y cursos ofertados. */
export interface Catalog {
  term: string;
  /** Fecha de cierre de la matrícula, AAAA-MM-DD. */
  closingDate: string;
  maxCredits: number;
  reservationSeconds: number;
  reservationWarningSeconds: number;
  courses: Course[];
}
