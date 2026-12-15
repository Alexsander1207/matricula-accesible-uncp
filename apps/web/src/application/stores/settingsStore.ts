import { create } from 'zustand';
import { clampInterval } from '@uncp/scan-engine';
import type { UserSettings } from '../ports';
import { services } from '../container';

export type Theme = UserSettings['theme'];
export type FontScale = UserSettings['font'];

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'claro',
  font: '100',
  reduceMotion: false,
  scanEnabled: false,
  scanInterval: 2,
  gestureEnabled: false,
  gestureProfile: null,
  pointerEnabled: false,
  pointerProfile: null,
  pointerGain: 'media',
  voiceGuide: false,
};

interface SettingsState extends UserSettings {
  update: (patch: Partial<UserSettings>) => void;
  restore: () => void;
}

const pick = (s: UserSettings): UserSettings => ({
  theme: s.theme, font: s.font, reduceMotion: s.reduceMotion, scanEnabled: s.scanEnabled, scanInterval: s.scanInterval,
  gestureEnabled: s.gestureEnabled, gestureProfile: s.gestureProfile,
  pointerEnabled: s.pointerEnabled, pointerProfile: s.pointerProfile, pointerGain: s.pointerGain, voiceGuide: s.voiceGuide,
});

/** Almacén de ajustes (RF-AJU-*): se aplican al instante y se guardan en este equipo. */
export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...DEFAULT_SETTINGS,
  ...services().settings.load(),
  update: (patch) => {
    set({ ...patch, ...(patch.scanInterval !== undefined ? { scanInterval: clampInterval(patch.scanInterval) } : {}) });
    services().settings.save(pick(get()));
  },
  restore: () => {
    // Las calibraciones son de la persona, no preferencias: se conservan (apagadas).
    const next = { ...DEFAULT_SETTINGS, gestureProfile: get().gestureProfile, pointerProfile: get().pointerProfile };
    set(next);
    services().settings.save(next);
  },
}));
