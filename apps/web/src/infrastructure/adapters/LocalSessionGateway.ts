import { z } from 'zod';
import type { SessionGateway } from '../../application/ports';
import { StorageAdapter } from './StorageAdapter';

const KEY = 'session';
const schema = z.object({ studentCode: z.string() });

/** Sesión simulada en sessionStorage: se cierra con la pestaña (ADR-15). */
export class LocalSessionGateway implements SessionGateway {
  constructor(private readonly storage = StorageAdapter.session()) {}

  current() {
    return this.storage.read(KEY, schema);
  }

  open(studentCode: string): void {
    this.storage.write(KEY, { studentCode });
  }

  close(): void {
    this.storage.remove(KEY);
  }
}
