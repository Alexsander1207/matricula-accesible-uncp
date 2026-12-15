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
  BrowserSpeechTts, ClipGuideVoice, MediaPipeFaceSource, SequentialIdGenerator, SystemClock,
} from './infrastructure/adapters';

export function localDependencies(overrides: Partial<Dependencies> = {}): Dependencies {
  const clock = overrides.clock ?? new SystemClock();
  // Canal único de voz (ADR-25): la guía y el resto de la app nunca hablan a la vez.
  const voice = new ClipGuideVoice(overrides.tts ?? new BrowserSpeechTts());
  return {
    tts: voice.free,
    guideVoice: voice,
    catalog: new LocalCatalogRepository(),
    students: new LocalStudentRepository(),
    plans: new LocalPlanRepository(),
    enrollments: new LocalEnrollmentRepository(),
    reservations: new LocalReservationRepository(),
    settings: new LocalSettingsRepository(),
    onboarding: new LocalOnboardingRepository(),
    session: new LocalSessionGateway(),
    ids: new SequentialIdGenerator(clock),
    demo: new LocalDemoEnvironment(),
    faceSource: new MediaPipeFaceSource(),
    frames: animationFrameLoop,
    ...overrides,
    clock,
  };
}

configure(localDependencies());
