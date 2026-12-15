import { create } from 'zustand';

/** Regiones vivas montadas desde el inicio (ADR-09): polite y assertive. */
interface AnnouncerState {
  polite: string;
  assertive: string;
  announce: (message: string, politeness?: 'polite' | 'assertive') => void;
  clear: () => void;
}

export const useAnnouncer = create<AnnouncerState>((set) => ({
  polite: '',
  assertive: '',
  announce: (message, politeness = 'polite') => {
    // Vaciar y volver a escribir hace que el lector repita mensajes iguales.
    set({ [politeness]: '' } as Pick<AnnouncerState, 'polite'>);
    window.setTimeout(() => set({ [politeness]: message } as Pick<AnnouncerState, 'polite'>), 50);
  },
  clear: () => set({ polite: '', assertive: '' }),
}));

export const announce = (message: string, politeness?: 'polite' | 'assertive') =>
  useAnnouncer.getState().announce(message, politeness);
