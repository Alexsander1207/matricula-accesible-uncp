/** Genera el código de constancia de una matrícula. */
export interface IdGenerator {
  enrollmentId(term: string): string;
}
