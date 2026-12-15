import type { StudentRepository } from '../../application/ports';
import type { Student } from '../../domain/types';
import raw from '../seed/student.json';
import { studentSchema } from '../seed/schemas';

export class LocalStudentRepository implements StudentRepository {
  private readonly student: Student;

  constructor(source: unknown = raw) {
    const { schemaVersion: _version, ...student } = studentSchema.parse(source);
    this.student = student;
  }

  demoStudent(): Student {
    return this.student;
  }
}
