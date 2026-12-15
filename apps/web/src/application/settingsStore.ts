import { create } from 'zustand';
import { z } from 'zod';
import { clampInterval } from '@uncp/scan-engine';
import { readJson, writeJson } from '../infrastructure/storage';

export type Theme = 'claro' | 'oscuro' | 'alto-contraste';
export type FontScale = '100' | '125' | '150' | '200';

const settingsSchema = z.object({
  schemaVersion: z.literal(1),
  theme: z.enum(['claro', 'oscuro', 'alto-contraste']),
  font: z.enum(['100', '125', '150', '200']),
  reduceMotion: z.boolean(),
  scanEnabled: z.boolean(),
  scanInterval: z.number(),
});
type Settings = Omit<z.infer<typeof settingsSchema>, 'schemaVersion'>;

export const DEFAULT_SETTINGS: Settings = {
  theme: 'claro',
  font: '100',
  reduceMotion: false,
  scanEnabled: false,
  scanInterval: 2,
};

interface SettingsState extends Settings {
  update: (patch: Partial<Settings>) => void;
  restore: () => void;
}

const initial = (typeof localStorage !== 'undefined' && readJson(localStorage, 'settings', settingsSchema)) || undefined;

export const useSettingsStore = create<SettingsState>((set, get) => {
  const save = () => {
    const { theme, font, reduceMotion, scanEnabled, scanInterval } = get();
    writeJson(localStorage, 'settings', { schemaVersion: 1, theme, font, reduceMotion, scanEnabled, scanInterval });
  };
  return {
    ...DEFAULT_SETTINGS,
    ...(initial ? { ...initial } : {}),
    update: (patch) => {
      set({ ...patch, ...(patch.scanInterval !== undefined ? { scanInterval: clampInterval(patch.scanInterval) } : {}) });
      save();
    },
    restore: () => {
      set(DEFAULT_SETTINGS);
      save();
    },
  };
});
