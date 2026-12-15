import { z } from 'zod';
import type { PlanRepository } from '../../application/ports';
import type { PlanEntry } from '../../domain/types';
import { StorageAdapter } from './StorageAdapter';

const entry = z.object({ courseCode: z.string(), sectionId: z.string() });
const planSchema = z.object({ schemaVersion: z.literal(1), entries: z.array(entry) });

/** Plan por estudiante en localStorage: sobrevive al cierre de la pestaña. */
export class LocalPlanRepository implements PlanRepository {
  constructor(private readonly storage = StorageAdapter.local()) {}

  load(studentCode: string): PlanEntry[] {
    return this.storage.read(`plan:${studentCode}`, planSchema)?.entries ?? [];
  }

  save(studentCode: string, entries: PlanEntry[]): void {
    this.storage.write(`plan:${studentCode}`, { schemaVersion: 1, entries });
  }
}
