import { z } from 'zod';
import raw from '../data/catalog.json';
import studentRaw from '../data/student.json';
import type { Course, Student } from '../domain/types';

const sessionSchema = z
  .tuple([z.number().int().min(1).max(6), z.number(), z.number()])
  .transform(([day, start, end]) => ({ day: day as 1 | 2 | 3 | 4 | 5 | 6, start, end }));

const catalogSchema = z.object({
  schemaVersion: z.literal(1),
  term: z.string(),
  closingDate: z.string(),
  maxCredits: z.number().int().positive(),
  reservationSeconds: z.number().int().positive(),
  reservationWarningSeconds: z.number().int().positive(),
  courses: z.array(
    z.object({
      code: z.string(),
      name: z.string(),
      shortName: z.string(),
      credits: z.number().int().positive(),
      type: z.enum(['Obligatorio', 'Electivo']),
      cycle: z.string(),
      icon: z.string(),
      hue: z.number().int(),
      suggested: z.boolean(),
      prerequisite: z.string(),
      description: z.string(),
      sections: z.array(
        z.object({
          id: z.string(),
          teacher: z.string(),
          room: z.string(),
          sessions: z.array(sessionSchema),
          seats: z.number().int().min(0),
          capacity: z.number().int().positive(),
        }),
      ),
    }),
  ),
});

const studentSchema = z.object({
  schemaVersion: z.literal(1),
  firstName: z.string(),
  lastName: z.string(),
  code: z.string(),
  school: z.string(),
  cycle: z.string(),
  initials: z.string(),
});

/** CatalogRepository local: datos semilla validados con Zod al cargar. */
export const catalog = catalogSchema.parse(raw);
export const courses: Course[] = catalog.courses;
export const demoStudent: Student = studentSchema.parse(studentRaw);

export function findCourse(code: string): Course | undefined {
  return courses.find((c) => c.code === code);
}
