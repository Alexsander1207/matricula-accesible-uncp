import { describe, expect, it } from 'vitest';
import type { Enrollment, PlanEntry } from '../../domain/types';
import { LocalCatalogRepository, LocalStudentRepository } from '../../infrastructure/adapters';
import type { EnrollmentRepository, PlanRepository, SessionGateway } from '../ports';
import { AuthService } from './AuthService';
import { EnrollmentError, EnrollmentService } from './EnrollmentService';
import { PlanService } from './PlanService';

/** Dobles en memoria de los puertos: prueban los casos de uso sin navegador. */
const memoryPlans = (): PlanRepository & { saved: Map<string, PlanEntry[]> } => {
  const saved = new Map<string, PlanEntry[]>();
  return { saved, load: (c) => saved.get(c) ?? [], save: (c, e) => void saved.set(c, e) };
};
const memoryEnrollments = (): EnrollmentRepository => {
  let items: Enrollment[] = [];
  return { list: () => items, add: (e) => void (items = [...items, e]), clear: () => void (items = []) };
};
const catalog = new LocalCatalogRepository();
const e = (courseCode: string, sectionId = 'A'): PlanEntry => ({ courseCode, sectionId });

describe('[RF-MAT-01…07] PlanService', () => {
  it('agrega, guarda y suma créditos', () => {
    const plans = memoryPlans();
    const service = new PlanService(catalog, plans);
    const result = service.add('2023100587E', [], e('IS-601'));
    expect(result.ok).toBe(true);
    expect(plans.saved.get('2023100587E')).toEqual([e('IS-601')]);
    expect(service.credits([e('IS-601')])).toBe(4);
  });
  it('no guarda si hay cruce de horario', () => {
    const plans = memoryPlans();
    const service = new PlanService(catalog, plans);
    const result = service.add('X', [e('IS-601')], e('IS-603'));
    expect(result).toMatchObject({ ok: false, reason: 'clash' });
    expect(plans.saved.has('X')).toBe(false);
  });
  it('quitar deja el plan guardado sin el curso', () => {
    const plans = memoryPlans();
    const service = new PlanService(catalog, plans);
    expect(service.remove('X', [e('IS-601'), e('IS-603', 'B')], 'IS-601')).toEqual([e('IS-603', 'B')]);
    expect(plans.saved.get('X')).toEqual([e('IS-603', 'B')]);
  });
});

describe('[RF-CNF-*, RF-VAL-10] EnrollmentService', () => {
  const make = () => {
    const plans = memoryPlans();
    const enrollments = memoryEnrollments();
    const service = new EnrollmentService(catalog, plans, enrollments, { now: () => Date.UTC(2026, 11, 15, 17) }, { enrollmentId: () => 'MAT-2027I-000001' });
    return { plans, enrollments, service };
  };
  it('confirma, guarda la constancia y vacía el plan', () => {
    const { plans, service } = make();
    const enrollment = service.confirm('X', [e('IS-601')]);
    expect(enrollment).toMatchObject({ id: 'MAT-2027I-000001', credits: 4, confirmedAt: '2026-12-15T17:00:00.000Z' });
    expect(service.find('MAT-2027I-000001')).toEqual(enrollment);
    expect(plans.saved.get('X')).toEqual([]);
  });
  it('rechaza un plan vacío', () => {
    expect(() => make().service.confirm('X', [])).toThrow(EnrollmentError);
  });
  it('revalida antes de confirmar: un plan con cruce no se guarda', () => {
    const { service, enrollments } = make();
    expect(() => service.confirm('X', [e('IS-601'), e('IS-603')])).toThrow(EnrollmentError);
    expect(enrollments.list()).toEqual([]);
  });
});

describe('[RF-AUT-*] AuthService', () => {
  it('abre y cierra la sesión simulada', () => {
    let open: { studentCode: string } | undefined;
    const gateway: SessionGateway = { current: () => open, open: (c) => void (open = { studentCode: c }), close: () => void (open = undefined) };
    const auth = new AuthService(new LocalStudentRepository(), gateway);
    expect(auth.current()).toBeNull();
    expect(auth.signIn(' 2023100587e ').code).toBe('2023100587E');
    expect(auth.current()?.firstName).toBe(auth.demoAccount().firstName);
    auth.signOut();
    expect(auth.current()).toBeNull();
  });
  it('[RF-DEM-01] un código de la semilla entra como ese estudiante ficticio', () => {
    let open: { studentCode: string } | undefined;
    const gateway: SessionGateway = { current: () => open, open: (c) => void (open = { studentCode: c }), close: () => void (open = undefined) };
    const auth = new AuthService(new LocalStudentRepository(), gateway);
    expect(auth.signIn('2022100341C').firstName).toBe('Lucía');
    expect(auth.current()?.cycle).toBe('VII');
  });
});

describe('[RF-DEM-01] datos semilla', () => {
  it('tienen al menos 25 cursos y 3 estudiantes ficticios', () => {
    expect(new LocalCatalogRepository().get().courses.length).toBeGreaterThanOrEqual(25);
    const students = new LocalStudentRepository();
    for (const code of ['2023100587E', '2022100341C', '2024100912A']) expect(students.findByCode(code)).toBeDefined();
  });
});
