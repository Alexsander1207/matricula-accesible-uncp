import type { GestureProfile } from '../camera/gestureModel';
import type { PointerGain, PointerProfile } from '../camera/headPointer';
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
  /** Pulsador por gesto de cámara (ADR-22). Apagado por defecto. */
  gestureEnabled: boolean;
  /** Gesto calibrado de la persona; null hasta calibrar. */
  gestureProfile: GestureProfile | null;
  /** Puntero con la cabeza (ADR-24). Apagado por defecto. */
  pointerEnabled: boolean;
  /** Posición neutra de la cabeza; null hasta calibrar. */
  pointerProfile: PointerProfile | null;
  /** Cuánto se mueve el puntero por cada giro de la cabeza. */
  pointerGain: PointerGain;
  /** Guía hablada de lo que resalta el barrido (ADR-23). Apagada por defecto. */
  voiceGuide: boolean;
}

export interface SettingsRepository {
  load(): UserSettings | undefined;
  save(settings: UserSettings): void;
}

/** Si la persona ya vio la bienvenida de la primera visita (ADR-25, RF-AJU-19). */
export interface OnboardingRepository {
  welcomeSeen(): boolean;
  markWelcomeSeen(): void;
}
