import { createEnrollment } from '../../domain/enrollment';
import { addToPlan, totalCredits } from '../../domain/plan';
import type { Enrollment, PlanEntry } from '../../domain/types';
import type { CatalogRepository, Clock, EnrollmentRepository, IdGenerator, PlanRepository } from '../ports';

export class EnrollmentError extends Error {
  constructor(public readonly reason: 'empty' | 'invalid', message: string) {
    super(message);
  }
}

/** Confirmar la matrícula (RF-CNF-*): revalida el plan, guarda y emite la constancia. */
export class EnrollmentService {
  constructor(
    private readonly catalog: CatalogRepository,
    private readonly plans: PlanRepository,
    private readonly enrollments: EnrollmentRepository,
    private readonly clock: Clock,
    private readonly ids: IdGenerator,
  ) {}

  list(): Enrollment[] {
    return this.enrollments.list();
  }

  find(id: string): Enrollment | undefined {
    return this.enrollments.list().find((e) => e.id === id);
  }

  /**
   * RF-VAL-10: antes de confirmar se vuelve a aplicar cada regla al plan completo,
   * por si el catálogo cambió desde que se armó.
   */
  confirm(studentCode: string, plan: PlanEntry[]): Enrollment {
    if (plan.length === 0) throw new EnrollmentError('empty', 'No hay cursos en tu plan.');
    const { courses, maxCredits, term } = this.catalog.get();
    let rebuilt: PlanEntry[] = [];
    for (const entry of plan) {
      const result = addToPlan(courses, rebuilt, entry, maxCredits);
      if (!result.ok) throw new EnrollmentError('invalid', `El curso ${entry.courseCode} ya no se puede matricular.`);
      rebuilt = result.plan;
    }
    const enrollment = createEnrollment({
      id: this.ids.enrollmentId(term),
      studentCode,
      term,
      entries: rebuilt,
      credits: totalCredits(courses, rebuilt),
      now: new Date(this.clock.now()),
    });
    this.enrollments.add(enrollment);
    this.plans.save(studentCode, []);
    return enrollment;
  }
}
