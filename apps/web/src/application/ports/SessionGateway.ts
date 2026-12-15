/** Puerto de sesión (ADR-15): hoy simulado en sessionStorage; mañana, un proveedor real. */
export interface SessionGateway {
  current(): { studentCode: string } | undefined;
  open(studentCode: string): void;
  close(): void;
}
