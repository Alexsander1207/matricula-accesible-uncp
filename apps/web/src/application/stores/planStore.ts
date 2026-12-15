import { create } from 'zustand';
import type { AddResult } from '../../domain/plan';
import type { Enrollment, PlanEntry } from '../../domain/types';
import { services } from '../container';

interface PlanState {
  studentCode: string | null;
  entries: PlanEntry[];
  enrollments: Enrollment[];
  load: (studentCode: string) => void;
  add: (entry: PlanEntry) => AddResult;
  remove: (courseCode: string) => void;
  credits: () => number;
  confirm: () => Enrollment;
  clearPlan: () => void;
  reset: () => void;
}

/** Almacén del plan: guarda el estado para la UI y delega reglas y persistencia en PlanService y EnrollmentService. */
export const usePlanStore = create<PlanState>((set, get) => ({
  studentCode: null,
  entries: [],
  enrollments: services().enrollment.list(),
  load: (studentCode) => {
    set({ studentCode, entries: services().plan.load(studentCode), enrollments: services().enrollment.list() });
  },
  add: (entry) => {
    const result = services().plan.add(get().studentCode, get().entries, entry);
    if (result.ok) set({ entries: result.plan });
    return result;
  },
  remove: (courseCode) => set({ entries: services().plan.remove(get().studentCode, get().entries, courseCode) }),
  credits: () => services().plan.credits(get().entries),
  confirm: () => {
    const enrollment = services().enrollment.confirm(get().studentCode ?? '', get().entries);
    set({ entries: [], enrollments: services().enrollment.list() });
    return enrollment;
  },
  clearPlan: () => set({ entries: services().plan.clear(get().studentCode) }),
  reset: () => set({ entries: [], enrollments: [] }),
}));
