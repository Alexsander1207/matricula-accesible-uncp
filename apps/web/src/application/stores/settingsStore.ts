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
};

interface SettingsState extends UserSettings {
  update: (patch: Partial<UserSettings>) => void;
  restore: () => void;
}

const pick = ({ theme, font, reduceMotion, scanEnabled, scanInterval }: UserSettings): UserSettings =>
  ({ theme, font, reduceMotion, scanEnabled, scanInterval });

/** Almacén de ajustes (RF-AJU-*): se aplican al instante y se guardan en este equipo. */
export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...DEFAULT_SETTINGS,
  ...services().settings.load(),
  update: (patch) => {
    set({ ...patch, ...(patch.scanInterval !== undefined ? { scanInterval: clampInterval(patch.scanInterval) } : {}) });
    services().settings.save(pick(get()));
  },
  restore: () => {
    set(DEFAULT_SETTINGS);
    services().settings.save(DEFAULT_SETTINGS);
  },
}));
