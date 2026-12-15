import { create } from 'zustand';
import { z } from 'zod';
import { addToPlan, removeFromPlan, totalCredits, type AddResult } from '../domain/plan';
import { createEnrollment, enrollmentId } from '../domain/enrollment';
import type { Enrollment, PlanEntry } from '../domain/types';
import { catalog, courses } from '../infrastructure/catalog';
import { readJson, writeJson } from '../infrastructure/storage';

const planSchema = z.object({
  schemaVersion: z.literal(1),
  entries: z.array(z.object({ courseCode: z.string(), sectionId: z.string() })),
});
const enrollmentsSchema = z.object({
  schemaVersion: z.literal(1),
  items: z.array(
    z.object({
      id: z.string(),
      studentCode: z.string(),
      term: z.string(),
      entries: z.array(z.object({ courseCode: z.string(), sectionId: z.string() })),
      credits: z.number(),
      confirmedAt: z.string(),
    }),
  ),
});

interface PlanState {
  studentCode: string | null;
  entries: PlanEntry[];
  enrollments: Enrollment[];
  load: (studentCode: string) => void;
  add: (entry: PlanEntry) => AddResult;
  remove: (courseCode: string) => void;
  credits: () => number;
  confirm: (now?: Date) => Enrollment;
  clearPlan: () => void;
  reset: () => void;
}

const loadEnrollments = (): Enrollment[] => readJson(localStorage, 'matriculas', enrollmentsSchema)?.items ?? [];

export const usePlanStore = create<PlanState>((set, get) => {
  const persist = (entries: PlanEntry[]) => {
    const code = get().studentCode;
    if (code) writeJson(localStorage, `plan:${code}`, { schemaVersion: 1, entries });
  };
  return {
    studentCode: null,
    entries: [],
    enrollments: typeof localStorage !== 'undefined' ? loadEnrollments() : [],
    load: (studentCode) => {
      const saved = readJson(localStorage, `plan:${studentCode}`, planSchema);
      set({ studentCode, entries: saved?.entries ?? [], enrollments: loadEnrollments() });
    },
    add: (entry) => {
      const result = addToPlan(courses, get().entries, entry, catalog.maxCredits);
      if (result.ok) {
        set({ entries: result.plan });
        persist(result.plan);
      }
      return result;
    },
    remove: (courseCode) => {
      const entries = removeFromPlan(get().entries, courseCode);
      set({ entries });
      persist(entries);
    },
    credits: () => totalCredits(courses, get().entries),
    confirm: (now = new Date()) => {
      const { entries, studentCode, enrollments } = get();
      const enrollment = createEnrollment({
        id: enrollmentId(catalog.term, Math.floor(now.getTime() / 1000)),
        studentCode: studentCode ?? '',
        term: catalog.term,
        entries,
        credits: totalCredits(courses, entries),
        now,
      });
      const items = [...enrollments, enrollment];
      writeJson(localStorage, 'matriculas', { schemaVersion: 1, items });
      set({ enrollments: items, entries: [] });
      persist([]);
      return enrollment;
    },
    clearPlan: () => {
      set({ entries: [] });
      persist([]);
    },
    reset: () => {
      set({ entries: [], enrollments: [] });
    },
  };
});
