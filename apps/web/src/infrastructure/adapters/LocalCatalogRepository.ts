import type { CatalogRepository } from '../../application/ports';
import type { Catalog, Course } from '../../domain/types';
import raw from '../seed/catalog.json';
import { catalogSchema } from '../seed/schemas';

/** Catálogo desde el JSON semilla, validado una vez al crear el repositorio. */
export class LocalCatalogRepository implements CatalogRepository {
  private readonly catalog: Catalog;

  constructor(source: unknown = raw) {
    const { schemaVersion: _version, ...catalog } = catalogSchema.parse(source);
    this.catalog = catalog;
  }

  get(): Catalog {
    return this.catalog;
  }

  findCourse(code: string): Course | undefined {
    return this.catalog.courses.find((c) => c.code === code);
  }
}
