import type { Catalog, Course, Enrollment, PlanEntry, Student } from '../../domain/types';
import type { Reservation } from '../../domain/reservation';

/**
 * Puertos de persistencia (ADR-10). La capa de aplicación depende solo de estas
 * interfaces; los adaptadores locales las implementan sobre JSON y Web Storage, y un
 * adaptador HTTP podría reemplazarlos sin tocar el dominio ni los casos de uso.
 */
export interface CatalogRepository {
  get(): Catalog;
  findCourse(code: string): Course | undefined;
}

export interface StudentRepository {
  /** Estudiante semilla de la demo (RF-DEM-01). */
  demoStudent(): Student;
  findByCode(code: string): Student | undefined;
}

export interface PlanRepository {
  load(studentCode: string): PlanEntry[];
  save(studentCode: string, entries: PlanEntry[]): void;
}

export interface EnrollmentRepository {
  list(): Enrollment[];
  add(enrollment: Enrollment): void;
  clear(): void;
}

export interface ReservationRepository {
  load(): Reservation | undefined;
  save(reservation: Reservation | null): void;
}

export interface UserSettings {
  theme: 'claro' | 'oscuro' | 'alto-contraste';
  font: '100' | '125' | '150' | '200';
  reduceMotion: boolean;
  scanEnabled: boolean;
  scanInterval: number;
}

export interface SettingsRepository {
  load(): UserSettings | undefined;
  save(settings: UserSettings): void;
}
