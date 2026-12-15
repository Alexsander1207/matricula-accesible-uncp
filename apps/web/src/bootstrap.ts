/**
 * Raíz de composición (ADR-10): conecta los puertos de la aplicación con los
 * adaptadores locales. Es el único archivo que conoce ambas capas; para usar un
 * backend bastaría con pasar aquí adaptadores HTTP.
 */
import { configure, type Dependencies } from './application/container';
import { animationFrameLoop } from './application/camera';
import {
  LocalCatalogRepository, LocalDemoEnvironment, LocalEnrollmentRepository, LocalPlanRepository,
  LocalOnboardingRepository, LocalReservationRepository, LocalSessionGateway, LocalSettingsRepository, LocalStudentRepository,
  BrowserSpeechTts, MediaPipeFaceSource, SequentialIdGenerator, SystemClock,
} from './infrastructure/adapters';

export function localDependencies(overrides: Partial<Dependencies> = {}): Dependencies {
  const clock = overrides.clock ?? new SystemClock();
  return {
    catalog: new LocalCatalogRepository(),
    students: new LocalStudentRepository(),
    plans: new LocalPlanRepository(),
    enrollments: new LocalEnrollmentRepository(),
    reservations: new LocalReservationRepository(),
    settings: new LocalSettingsRepository(),
    onboarding: new LocalOnboardingRepository(),
    session: new LocalSessionGateway(),
    ids: new SequentialIdGenerator(clock),
    tts: new BrowserSpeechTts(),
    demo: new LocalDemoEnvironment(),
    faceSource: new MediaPipeFaceSource(),
    frames: animationFrameLoop,
    ...overrides,
    clock,
  };
}

configure(localDependencies());
