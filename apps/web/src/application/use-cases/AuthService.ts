import type { Student } from '../../domain/types';
import type { SessionGateway, StudentRepository } from '../ports';

/**
 * Autenticación simulada (ADR-15): un código de la semilla entra como ese estudiante;
 * cualquier otro código válido entra con los datos de la cuenta de demostración.
 */
export class AuthService {
  constructor(private readonly students: StudentRepository, private readonly session: SessionGateway) {}

  current(): Student | null {
    const open = this.session.current();
    return open ? this.resolve(open.studentCode) : null;
  }

  signIn(code: string): Student {
    const student = this.resolve(code.trim().toUpperCase());
    this.session.open(student.code);
    return student;
  }

  private resolve(code: string): Student {
    return this.students.findByCode(code) ?? { ...this.students.demoStudent(), code };
  }

  signOut(): void {
    this.session.close();
  }

  /** Cuenta de demostración para el «Ingreso rápido» del presentador. */
  demoAccount(): Student {
    return this.students.demoStudent();
  }
}
