import { describe, expect, it } from 'vitest';
import catalogJson from '../infrastructure/seed/catalog.json';
import { addToPlan, alternativeSections, removeFromPlan, totalCredits } from './plan';
import type { Course, PlanEntry } from './types';

const courses = catalogJson.courses.map((c) => ({
  ...c,
  sections: c.sections.map((sec) => ({
    ...sec,
    sessions: sec.sessions.map(([day, start, end]) => ({ day: day as 1, start: start!, end: end! })),
  })),
})) as Course[];
const MAX = catalogJson.maxCredits;
const e = (courseCode: string, sectionId = 'A'): PlanEntry => ({ courseCode, sectionId });

describe('[RF-VAL-02] créditos', () => {
  it('plan vacío suma 0', () => expect(totalCredits(courses, [])).toBe(0));
  it('suma créditos de un curso', () => expect(totalCredits(courses, [e('IS-601')])).toBe(4));
  it('suma créditos de varios cursos', () => expect(totalCredits(courses, [e('IS-601'), e('IS-603'), e('IS-608')])).toBe(9));
  it('ignora entradas inexistentes', () => expect(totalCredits(courses, [e('XX-000')])).toBe(0));
  it('permite llegar exactamente al tope', () => {
    const r = addToPlan(courses, [], e('IS-601'), 4);
    expect(r.ok).toBe(true);
  });
  it('rechaza superar el tope', () => {
    const r = addToPlan(courses, [e('IS-601')], e('IS-605'), 6);
    expect(r).toMatchObject({ ok: false, reason: 'credits', total: 7, limit: 6 });
  });
  it('cambiar de sección no duplica créditos', () => {
    const r = addToPlan(courses, [e('IS-601', 'A')], e('IS-601', 'B'), 4);
    expect(r.ok).toBe(true);
  });
  it('el tope del periodo es 22', () => expect(MAX).toBe(22));
  it('quitar un curso descuenta sus créditos', () => {
    const plan = removeFromPlan([e('IS-601'), e('IS-603')], 'IS-601');
    expect(totalCredits(courses, plan)).toBe(3);
  });
  it('quitar un curso que no está no cambia el plan', () => {
    expect(removeFromPlan([e('IS-601')], 'IS-999')).toEqual([e('IS-601')]);
  });
});

describe('[RF-PLN-01] agregar al plan', () => {
  it('agrega un curso sin cruces', () => {
    const r = addToPlan(courses, [], e('IS-601'), MAX);
    expect(r).toEqual({ ok: true, plan: [e('IS-601')] });
  });
  it('rechaza una sección sin vacantes', () => {
    expect(addToPlan(courses, [], e('IS-604'), MAX)).toEqual({ ok: false, reason: 'full' });
  });
  it('rechaza un curso inexistente', () => {
    expect(addToPlan(courses, [], e('XX-000'), MAX)).toEqual({ ok: false, reason: 'not-found' });
  });
  it('[RF-VAL-01] Redes A (Lun 9-11) choca con Ing. Software II A (Lun 8-10)', () => {
    const r = addToPlan(courses, [e('IS-601', 'A')], e('IS-603', 'A'), MAX);
    expect(r.ok).toBe(false);
    if (!r.ok && r.reason === 'clash') expect(r.clashes[0]?.courseCode).toBe('IS-601');
  });
  it('ofrece la sección B de Redes como alternativa sin cruce', () => {
    expect(alternativeSections(courses, [e('IS-601', 'A')], 'IS-603', MAX)).toEqual(['B']);
  });
  it('reemplaza la sección cuando el curso ya estaba', () => {
    const r = addToPlan(courses, [e('IS-603', 'A')], e('IS-603', 'B'), MAX);
    expect(r).toEqual({ ok: true, plan: [e('IS-603', 'B')] });
  });
});
