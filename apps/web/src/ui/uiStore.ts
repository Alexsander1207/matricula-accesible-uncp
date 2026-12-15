import { create } from 'zustand';

export interface Toast {
  id: number;
  message: string;
  action?: { label: string; run: () => void } | { label: string; to: string };
}

interface UiState {
  settingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  toast: Toast | null;
  /** Aviso visual breve. El texto para lectores de pantalla va aparte, con announce(). */
  showToast: (message: string, action?: Toast['action']) => void;
  dismissToast: () => void;
}

let seq = 0;

/** Estado de interfaz que no es de dominio: diálogo de ajustes y aviso flotante. */
export const useUiStore = create<UiState>((set) => ({
  settingsOpen: false,
  openSettings: () => set({ settingsOpen: true }),
  closeSettings: () => set({ settingsOpen: false }),
  toast: null,
  showToast: (message, action) => set({ toast: { id: ++seq, message, action } }),
  dismissToast: () => set({ toast: null }),
}));
