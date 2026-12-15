import type { StudentRepository } from '../../application/ports';
import type { Student } from '../../domain/types';
import raw from '../seed/students.json';
import { studentsSchema } from '../seed/schemas';

/** Estudiantes ficticios de la demo (RF-DEM-01). El primero es la cuenta de demostración (RF-DEM-04). */
export class LocalStudentRepository implements StudentRepository {
  private readonly students: Student[];

  constructor(source: unknown = raw) {
    this.students = studentsSchema.parse(source).students.map(({ fictitious: _f, ...student }) => student);
  }

  demoStudent(): Student {
    return this.students[0]!;
  }

  findByCode(code: string): Student | undefined {
    return this.students.find((s) => s.code === code);
  }
}
