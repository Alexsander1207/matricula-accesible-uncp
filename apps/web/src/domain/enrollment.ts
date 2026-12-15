import type { Enrollment, PlanEntry } from './types';

/** Código de constancia: MAT-<periodo sin guion>-<6 dígitos>. */
export function enrollmentId(term: string, sequence: number): string {
  return `MAT-${term.replace('-', '')}-${String(sequence % 1_000_000).padStart(6, '0')}`;
}

export function createEnrollment(params: {
  id: string; studentCode: string; term: string; entries: PlanEntry[]; credits: number; now: Date;
}): Enrollment {
  if (params.entries.length === 0) throw new Error('No se puede confirmar una matrícula vacía');
  return {
    id: params.id,
    studentCode: params.studentCode,
    term: params.term,
    entries: [...params.entries],
    credits: params.credits,
    confirmedAt: params.now.toISOString(),
  };
}
