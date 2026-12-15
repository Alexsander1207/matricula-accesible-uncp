import { z } from 'zod';
import type { EnrollmentRepository } from '../../application/ports';
import type { Enrollment } from '../../domain/types';
import { StorageAdapter } from './StorageAdapter';

const KEY = 'matriculas';
const schema = z.object({
  schemaVersion: z.literal(1),
  items: z.array(
    z.object({
      id: z.string(),
      studentCode: z.string(),
      term: z.string(),
      entries: z.array(z.object({ courseCode: z.string(), sectionId: z.string() })),
      credits: z.number(),
      confirmedAt: z.string(),
    }),
  ),
});

export class LocalEnrollmentRepository implements EnrollmentRepository {
  constructor(private readonly storage = StorageAdapter.local()) {}

  list(): Enrollment[] {
    return this.storage.read(KEY, schema)?.items ?? [];
  }

  add(enrollment: Enrollment): void {
    this.storage.write(KEY, { schemaVersion: 1, items: [...this.list(), enrollment] });
  }

  clear(): void {
    this.storage.remove(KEY);
  }
}
