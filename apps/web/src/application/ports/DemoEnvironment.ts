/** Entorno de la demo (ADR-21): modo presentador y borrado de los datos guardados. */
export interface DemoEnvironment {
  isPresenterMode(): boolean;
  clearAllData(): void;
}
