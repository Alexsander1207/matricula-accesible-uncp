import { z } from 'zod';
import type { SettingsRepository, UserSettings } from '../../application/ports';
import { StorageAdapter } from './StorageAdapter';

const KEY = 'settings';
const schema = z.object({
  schemaVersion: z.literal(1),
  theme: z.enum(['claro', 'oscuro', 'alto-contraste']),
  font: z.enum(['100', '125', '150', '200']),
  reduceMotion: z.boolean(),
  scanEnabled: z.boolean(),
  scanInterval: z.number(),
});

/** Ajustes en localStorage: se recuerdan en este equipo (RF-AJU-10). */
export class LocalSettingsRepository implements SettingsRepository {
  constructor(private readonly storage = StorageAdapter.local()) {}

  load(): UserSettings | undefined {
    const saved = this.storage.read(KEY, schema);
    if (!saved) return undefined;
    const { schemaVersion: _version, ...settings } = saved;
    return settings;
  }

  save(settings: UserSettings): void {
    this.storage.write(KEY, { schemaVersion: 1, ...settings });
  }
}
