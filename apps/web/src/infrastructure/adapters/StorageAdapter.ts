import type { z } from 'zod';

/** Prefijo y versión de todas las claves (ADR-11). */
export const STORAGE_PREFIX = 'uncp-matricula:v1:';

/**
 * Envoltura segura de Web Storage: valida con Zod al leer y nunca lanza
 * (almacenamiento lleno, bloqueado o ausente: la app sigue en memoria).
 */
export class StorageAdapter {
  constructor(private readonly resolve: () => Storage | undefined) {}

  static local(): StorageAdapter {
    return new StorageAdapter(() => (typeof localStorage === 'undefined' ? undefined : localStorage));
  }

  static session(): StorageAdapter {
    return new StorageAdapter(() => (typeof sessionStorage === 'undefined' ? undefined : sessionStorage));
  }

  read<T>(key: string, schema: z.ZodType<T>): T | undefined {
    try {
      const raw = this.resolve()?.getItem(STORAGE_PREFIX + key);
      if (raw == null) return undefined;
      const parsed = schema.safeParse(JSON.parse(raw));
      return parsed.success ? parsed.data : undefined;
    } catch {
      return undefined;
    }
  }

  write(key: string, value: unknown): void {
    try {
      this.resolve()?.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch {
      /* sin espacio o bloqueado */
    }
  }

  remove(key: string): void {
    try {
      this.resolve()?.removeItem(STORAGE_PREFIX + key);
    } catch {
      /* sin efecto */
    }
  }

  /** Borra solo las claves de esta app. */
  clear(): void {
    const storage = this.resolve();
    if (!storage) return;
    const keys: string[] = [];
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (k?.startsWith(STORAGE_PREFIX)) keys.push(k);
    }
    keys.forEach((k) => storage.removeItem(k));
  }
}
