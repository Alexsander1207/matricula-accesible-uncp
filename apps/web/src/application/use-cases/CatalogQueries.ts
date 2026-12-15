import type { Catalog, Course } from '../../domain/types';
import type { CatalogRepository } from '../ports';

/** Consultas de solo lectura sobre el catálogo del periodo. */
export class CatalogQueries {
  constructor(private readonly repository: CatalogRepository) {}

  catalog(): Catalog {
    return this.repository.get();
  }

  courses(): Course[] {
    return this.repository.get().courses;
  }

  findCourse(code: string): Course | undefined {
    return this.repository.findCourse(code);
  }
}
