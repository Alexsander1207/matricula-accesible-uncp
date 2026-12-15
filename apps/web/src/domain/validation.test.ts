import { describe, expect, it } from 'vitest';
import { createEnrollment, enrollmentId } from './enrollment';
import { validateLogin } from './validation';

describe('[RF-ING-01] validación de ingreso', () => {
  it('acepta código y contraseña válidos', () => expect(validateLogin('2023100587E', 'abcd')).toEqual({}));
  it('acepta la letra en minúscula', () => expect(validateLogin('2023100587e', 'abcd')).toEqual({}));
  it('rechaza un código corto', () => expect(validateLogin('20231005E', 'abcd').code).toBeDefined());
  it('rechaza un código sin letra final', () => expect(validateLogin('20231005870', 'abcd').code).toBeDefined());
  it('rechaza una contraseña corta', () => expect(validateLogin('2023100587E', 'abc').password).toBeDefined());
  it('reporta ambos errores a la vez', () => expect(Object.keys(validateLogin('', ''))).toHaveLength(2));
});

describe('[RF-CON-01] constancia de matrícula', () => {
  it('genera el código con el formato MAT-2027I-000123', () => expect(enrollmentId('2027-I', 123)).toBe('MAT-2027I-000123'));
  it('no permite confirmar una matrícula vacía', () => {
    expect(() => createEnrollment({ id: 'x', studentCode: 'y', term: '2027-I', entries: [], credits: 0, now: new Date() })).toThrow();
  });
  it('guarda la fecha de confirmación en ISO', () => {
    const now = new Date('2027-03-01T10:00:00Z');
    const m = createEnrollment({ id: 'x', studentCode: 'y', term: '2027-I', entries: [{ courseCode: 'IS-601', sectionId: 'A' }], credits: 4, now });
    expect(m.confirmedAt).toBe('2027-03-01T10:00:00.000Z');
  });
});
