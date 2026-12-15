import { describe, expect, it } from 'vitest';
import { findClashes, formatHour, formatSession, sessionsOverlap, summarizeSessions } from './schedule';
import type { ClassSession, Course } from './types';

const s = (day: 1 | 2 | 3 | 4 | 5 | 6, start: number, end: number): ClassSession => ({ day, start, end });
const course = (code: string, sessions: ClassSession[]): Course => ({
  code, name: code, shortName: code, credits: 3, type: 'Obligatorio', cycle: 'VI', icon: 'x', hue: 1,
  suggested: true, prerequisite: '', description: '',
  sections: [{ id: 'A', teacher: '', room: '', sessions, seats: 10, capacity: 30 }],
});
const entry = (c: Course) => ({ course: c, section: c.sections[0]! });

describe('[RF-VAL-01] cruces de horario', () => {
  it('mismo día y mismo intervalo se cruza', () => expect(sessionsOverlap(s(1, 8, 10), s(1, 8, 10))).toBe(true));
  it('solape parcial al inicio se cruza', () => expect(sessionsOverlap(s(1, 8, 10), s(1, 9, 11))).toBe(true));
  it('solape parcial al final se cruza', () => expect(sessionsOverlap(s(1, 9, 11), s(1, 8, 10))).toBe(true));
  it('uno contenido en otro se cruza', () => expect(sessionsOverlap(s(3, 8, 13), s(3, 10, 11))).toBe(true));
  it('clases consecutivas (fin = inicio) no se cruzan', () => expect(sessionsOverlap(s(2, 8, 10), s(2, 10, 12))).toBe(false));
  it('consecutivas en orden inverso no se cruzan', () => expect(sessionsOverlap(s(2, 10, 12), s(2, 8, 10))).toBe(false));
  it('mismo horario en distinto día no se cruza', () => expect(sessionsOverlap(s(1, 8, 10), s(2, 8, 10))).toBe(false));
  it('medias horas que se solapan se cruzan', () => expect(sessionsOverlap(s(4, 8.5, 10), s(4, 9.5, 11))).toBe(true));
  it('medias horas consecutivas no se cruzan', () => expect(sessionsOverlap(s(4, 8, 9.5), s(4, 9.5, 11))).toBe(false));
  it('sábado también se evalúa', () => expect(sessionsOverlap(s(6, 10, 12), s(6, 11, 13))).toBe(true));

  it('detecta cruce con un curso del plan', () => {
    const a = course('A', [s(1, 8, 10)]);
    const b = course('B', [s(1, 9, 11)]);
    expect(findClashes(entry(b), [entry(a)])).toHaveLength(1);
  });
  it('ignora el mismo curso (cambio de sección)', () => {
    const a = course('A', [s(1, 8, 10)]);
    expect(findClashes(entry(a), [entry(a)])).toHaveLength(0);
  });
  it('reporta cada par de sesiones que choca', () => {
    const a = course('A', [s(1, 8, 10), s(3, 8, 10)]);
    const b = course('B', [s(1, 8, 10), s(3, 9, 10)]);
    expect(findClashes(entry(b), [entry(a)])).toHaveLength(2);
  });
  it('sin plan no hay cruces', () => expect(findClashes(entry(course('A', [s(1, 8, 10)])), [])).toEqual([]));
});

describe('formato de horario', () => {
  it('formatea horas enteras y medias', () => {
    expect(formatHour(8)).toBe('08:00');
    expect(formatHour(9.5)).toBe('09:30');
  });
  it('formatea una sesión legible', () => expect(formatSession(s(3, 14, 17))).toBe('Miércoles 14:00 a 17:00'));
});

describe('summarizeSessions', () => {
  it('agrupa días con la misma hora', () => {
    expect(summarizeSessions([{ day: 3, start: 8, end: 10 }, { day: 1, start: 8, end: 10 }])).toBe('Lun y Mié 08:00');
  });
  it('detalla horas distintas', () => {
    expect(summarizeSessions([{ day: 1, start: 9, end: 11 }, { day: 5, start: 8, end: 10 }])).toBe('Lun 09:00 y Vie 08:00');
  });
  it('sin sesiones', () => {
    expect(summarizeSessions([])).toBe('Sin horario');
  });
});
