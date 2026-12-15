import { z } from 'zod';

/** Esquemas Zod de los datos semilla: se validan al cargar (RNF-FIA-02). */
const classSession = z
  .tuple([z.number().int().min(1).max(6), z.number(), z.number()])
  .transform(([day, start, end]) => ({ day: day as 1 | 2 | 3 | 4 | 5 | 6, start, end }));

export const catalogSchema = z.object({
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
          sessions: z.array(classSession),
          seats: z.number().int().min(0),
          capacity: z.number().int().positive(),
        }),
      ),
    }),
  ),
});

const student = z.object({
  firstName: z.string(),
  lastName: z.string(),
  code: z.string(),
  school: z.string(),
  cycle: z.string(),
  initials: z.string(),
  /** RF-DEM-01: toda cuenta de la demo está marcada como ficticia. */
  fictitious: z.literal(true),
});

export const studentsSchema = z.object({
  schemaVersion: z.literal(1),
  students: z.array(student).min(1),
});
