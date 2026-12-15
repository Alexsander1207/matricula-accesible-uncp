import { addToPlan, removeFromPlan, totalCredits, type AddResult } from '../../domain/plan';
import type { PlanEntry } from '../../domain/types';
import type { CatalogRepository, PlanRepository } from '../ports';

/** Armar el plan (RF-MAT-01…07): agregar, cambiar de sección, quitar y deshacer. */
export class PlanService {
  constructor(private readonly catalog: CatalogRepository, private readonly plans: PlanRepository) {}

  load(studentCode: string): PlanEntry[] {
    return this.plans.load(studentCode);
  }

  /** Aplica las reglas del dominio (cupo, créditos, cruces) y guarda solo si se puede. */
  add(studentCode: string | null, plan: PlanEntry[], entry: PlanEntry): AddResult {
    const { courses, maxCredits } = this.catalog.get();
    const result = addToPlan(courses, plan, entry, maxCredits);
    if (result.ok && studentCode) this.plans.save(studentCode, result.plan);
    return result;
  }

  remove(studentCode: string | null, plan: PlanEntry[], courseCode: string): PlanEntry[] {
    const next = removeFromPlan(plan, courseCode);
    if (studentCode) this.plans.save(studentCode, next);
    return next;
  }

  clear(studentCode: string | null): PlanEntry[] {
    if (studentCode) this.plans.save(studentCode, []);
    return [];
  }

  credits(plan: PlanEntry[]): number {
    return totalCredits(this.catalog.get().courses, plan);
  }
}
