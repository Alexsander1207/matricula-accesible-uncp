import { create } from 'zustand';
import type { FaceSourceError } from '../application/ports';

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
  /** Diálogo de calibración del gesto de cámara (ADR-22). */
  calibrating: boolean;
  setCalibrating: (open: boolean) => void;
  /** Diálogo de calibración del puntero con la cabeza (ADR-24). */
  pointerCalibrating: boolean;
  setPointerCalibrating: (open: boolean) => void;
  /** Último motivo por el que la cámara no quedó lista (se muestra en Ajustes). */
  /**
   * Bienvenida de la primera visita por fases (ADR-25): pantalla de inicio, opciones leídas,
   * calibración del gesto y práctica «Así se usa». `null` cuando no está en curso.
   */
  welcomeStep: WelcomeStep | null;
  setWelcomeStep: (step: WelcomeStep | null) => void;
  /** Abre la bienvenida (en las opciones, porque quien la abre ya tocó la página) o la cierra. */
  setWelcomeOpen: (open: boolean) => void;
  gestureError: FaceSourceError | null;
  setGestureError: (error: FaceSourceError | null) => void;
}

export type WelcomeStep = 'inicio' | 'elegir' | 'calibrando' | 'practica-gesto' | 'practica-pulsador';

let seq = 0;

/** Estado de interfaz que no es de dominio: diálogo de ajustes y aviso flotante. */
export const useUiStore = create<UiState>((set) => ({
  settingsOpen: false,
  openSettings: () => set({ settingsOpen: true }),
  closeSettings: () => set({ settingsOpen: false }),
  toast: null,
  showToast: (message, action) => set({ toast: { id: ++seq, message, action } }),
  dismissToast: () => set({ toast: null }),
  calibrating: false,
  setCalibrating: (calibrating) => set(calibrating ? { calibrating, gestureError: null } : { calibrating }),
  pointerCalibrating: false,
  setPointerCalibrating: (pointerCalibrating) => set(pointerCalibrating ? { pointerCalibrating, gestureError: null } : { pointerCalibrating }),
  welcomeStep: null,
  setWelcomeStep: (welcomeStep) => set({ welcomeStep }),
  setWelcomeOpen: (open) => set({ welcomeStep: open ? 'elegir' : null }),
  gestureError: null,
  setGestureError: (gestureError) => set({ gestureError }),
}));
