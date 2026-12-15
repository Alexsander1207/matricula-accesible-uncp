export const STUDENT_CODE_PATTERN = /^\d{10}[A-Za-z]$/;
export const MIN_PASSWORD_LENGTH = 4;

export interface LoginErrors {
  code?: string;
  password?: string;
}

export function validateLogin(code: string, password: string): LoginErrors {
  const errors: LoginErrors = {};
  if (!STUDENT_CODE_PATTERN.test(code.trim())) {
    errors.code = 'Escribe tu código de 10 números y una letra, por ejemplo 2023100587E.';
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Escribe tu contraseña (mínimo ${MIN_PASSWORD_LENGTH} caracteres).`;
  }
  return errors;
}
