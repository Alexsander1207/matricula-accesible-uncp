import { create } from 'zustand';
import { z } from 'zod';
import type { Student } from '../domain/types';
import { demoStudent } from '../infrastructure/catalog';
import { readJson, removeKey, writeJson } from '../infrastructure/storage';

const sessionSchema = z.object({ studentCode: z.string() });

interface SessionState {
  student: Student | null;
  /** Autenticación simulada (ADR-15): cualquier código válido entra como el estudiante semilla. */
  signIn: (code: string) => void;
  signOut: () => void;
}

const stored = typeof sessionStorage !== 'undefined' ? readJson(sessionStorage, 'session', sessionSchema) : undefined;

export const useSessionStore = create<SessionState>((set) => ({
  student: stored ? { ...demoStudent, code: stored.studentCode } : null,
  signIn: (code) => {
    const student = { ...demoStudent, code: code.trim().toUpperCase() };
    writeJson(sessionStorage, 'session', { studentCode: student.code });
    set({ student });
  },
  signOut: () => {
    removeKey(sessionStorage, 'session');
    set({ student: null });
  },
}));
