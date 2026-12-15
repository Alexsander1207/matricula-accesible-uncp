import type { Student } from '../../domain/types';
import type { SessionGateway, StudentRepository } from '../ports';

/** Autenticación simulada (ADR-15): cualquier código válido entra como el estudiante semilla. */
export class AuthService {
  constructor(private readonly students: StudentRepository, private readonly session: SessionGateway) {}

  current(): Student | null {
    const open = this.session.current();
    return open ? { ...this.students.demoStudent(), code: open.studentCode } : null;
  }

  signIn(code: string): Student {
    const student = { ...this.students.demoStudent(), code: code.trim().toUpperCase() };
    this.session.open(student.code);
    return student;
  }

  signOut(): void {
    this.session.close();
  }

  /** Cuenta de demostración para el «Ingreso rápido» del presentador. */
  demoAccount(): Student {
    return this.students.demoStudent();
  }
}
