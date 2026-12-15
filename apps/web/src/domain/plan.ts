import { findClashes, resolveEntry, type Clash, type ResolvedEntry } from './schedule';
import type { Course, PlanEntry } from './types';

export type AddResult =
  | { ok: true; plan: PlanEntry[] }
  | { ok: false; reason: 'not-found' }
  | { ok: false; reason: 'full' }
  | { ok: false; reason: 'credits'; total: number; limit: number }
  | { ok: false; reason: 'clash'; clashes: Clash[] };

export function resolvePlan(catalog: Course[], plan: PlanEntry[]): ResolvedEntry[] {
  return plan.map((e) => resolveEntry(catalog, e)).filter((e): e is ResolvedEntry => e !== undefined);
}

export function totalCredits(catalog: Course[], plan: PlanEntry[]): number {
  return resolvePlan(catalog, plan).reduce((sum, e) => sum + e.course.credits, 0);
}

/**
 * Agrega (o cambia de sección) un curso al plan aplicando las reglas R1:
 * sección con vacantes, tope de créditos y ausencia de cruces.
 * Si el curso ya estaba con otra sección, se reemplaza.
 */
export function addToPlan(catalog: Course[], plan: PlanEntry[], entry: PlanEntry, maxCredits: number): AddResult {
  const candidate = resolveEntry(catalog, entry);
  if (!candidate) return { ok: false, reason: 'not-found' };
  if (candidate.section.seats <= 0) return { ok: false, reason: 'full' };
  const rest = plan.filter((e) => e.courseCode !== entry.courseCode);
  const total = totalCredits(catalog, rest) + candidate.course.credits;
  if (total > maxCredits) return { ok: false, reason: 'credits', total, limit: maxCredits };
  const clashes = findClashes(candidate, resolvePlan(catalog, rest));
  if (clashes.length > 0) return { ok: false, reason: 'clash', clashes };
  return { ok: true, plan: [...rest, entry] };
}

export function removeFromPlan(plan: PlanEntry[], courseCode: string): PlanEntry[] {
  return plan.filter((e) => e.courseCode !== courseCode);
}

/** Secciones alternativas del mismo curso que sí entran en el plan actual. */
export function alternativeSections(catalog: Course[], plan: PlanEntry[], courseCode: string, maxCredits: number): string[] {
  const course = catalog.find((c) => c.code === courseCode);
  if (!course) return [];
  return course.sections
    .filter((s) => addToPlan(catalog, plan, { courseCode, sectionId: s.id }, maxCredits).ok)
    .map((s) => s.id);
}
