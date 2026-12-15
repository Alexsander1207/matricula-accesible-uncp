import { z } from 'zod';

/** Adaptadores Local* sobre Web Storage (ADR-14). Claves con prefijo y versión. */
export const STORAGE_PREFIX = 'uncp-matricula:v1:';

export function readJson<T>(storage: Storage, key: string, schema: z.ZodType<T>): T | undefined {
  try {
    const raw = storage.getItem(STORAGE_PREFIX + key);
    if (raw === null) return undefined;
    const parsed = schema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}

export function writeJson(storage: Storage, key: string, value: unknown): void {
  try {
    storage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // Almacenamiento lleno o bloqueado: la app sigue funcionando en memoria.
  }
}

export function removeKey(storage: Storage, key: string): void {
  try {
    storage.removeItem(STORAGE_PREFIX + key);
  } catch {
    /* sin efecto */
  }
}

export function clearAll(storage: Storage): void {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (k?.startsWith(STORAGE_PREFIX)) keys.push(k);
  }
  keys.forEach((k) => storage.removeItem(k));
}
