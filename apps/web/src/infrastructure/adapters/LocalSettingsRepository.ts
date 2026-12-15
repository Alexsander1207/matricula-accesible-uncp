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
  // Campos nuevos con valor por defecto: los ajustes ya guardados siguen siendo válidos.
  gestureEnabled: z.boolean().default(false),
  // La red del gesto (ADR-22). Un perfil del formato anterior (umbral) se descarta: hay que calibrar de nuevo.
  gestureProfile: z
    .object({
      movement: z.string(),
      model: z.object({
        baseline: z.array(z.number()), keep: z.array(z.number().int()), scale: z.array(z.number()),
        hidden: z.array(z.array(z.number())), hiddenBias: z.array(z.number()), out: z.array(z.number()), outBias: z.number(),
      }),
    })
    .nullable()
    .catch(null)
    .default(null),
  pointerEnabled: z.boolean().default(false),
  pointerProfile: z.object({ neutral: z.object({ x: z.number(), y: z.number() }) }).nullable().default(null),
  pointerGain: z.enum(['baja', 'media', 'alta']).default('media'),
  voiceGuide: z.boolean().default(false),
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
