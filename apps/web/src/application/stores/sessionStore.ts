import { create } from 'zustand';
import type { Student } from '../../domain/types';
import { services } from '../container';

interface SessionState {
  student: Student | null;
  signIn: (code: string) => void;
  signOut: () => void;
}

/** Almacén de sesión: delega en AuthService. */
export const useSessionStore = create<SessionState>((set) => ({
  student: services().auth.current(),
  signIn: (code) => set({ student: services().auth.signIn(code) }),
  signOut: () => {
    services().auth.signOut();
    set({ student: null });
  },
}));
