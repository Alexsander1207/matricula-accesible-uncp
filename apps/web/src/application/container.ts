import { createCameraController, type FrameLoop, type CameraController } from './camera';
import type {
  CatalogRepository, Clock, DemoEnvironment, EnrollmentRepository, FaceSource, IdGenerator, OnboardingRepository, PlanRepository,
  ReservationRepository, SessionGateway, SettingsRepository, StudentRepository, TtsPort, GuideVoicePort,
} from './ports';
import {
  AuthService, CatalogQueries, DemoService, EnrollmentService, PlanService, ReservationService,
} from './use-cases';

/** Implementaciones de los puertos que recibe la aplicación al arrancar (inyección manual). */
export interface Dependencies {
  catalog: CatalogRepository;
  students: StudentRepository;
  plans: PlanRepository;
  enrollments: EnrollmentRepository;
  reservations: ReservationRepository;
  settings: SettingsRepository;
  /** Bienvenida de la primera visita (ADR-25). */
  onboarding: OnboardingRepository;
  session: SessionGateway;
  clock: Clock;
  ids: IdGenerator;
  tts: TtsPort;
  /** Voz de la bienvenida con audios grabados (ADR-25). */
  guideVoice: GuideVoicePort;
  demo: DemoEnvironment;
  /** Cámara para el pulsador por gesto (ADR-22). */
  faceSource: FaceSource;
  frames: FrameLoop;
}

export interface Services {
  auth: AuthService;
  catalog: CatalogQueries;
  plan: PlanService;
  enrollment: EnrollmentService;
  reservation: ReservationService;
  demo: DemoService;
  settings: SettingsRepository;
  onboarding: OnboardingRepository;
  tts: TtsPort;
  guideVoice: GuideVoicePort;
  camera: CameraController;
}

let current: Services | null = null;

export function configure(deps: Dependencies): Services {
  const { reservationSeconds, reservationWarningSeconds } = deps.catalog.get();
  const demo = new DemoService(deps.demo, reservationSeconds);
  current = {
    auth: new AuthService(deps.students, deps.session),
    catalog: new CatalogQueries(deps.catalog),
    plan: new PlanService(deps.catalog, deps.plans),
    enrollment: new EnrollmentService(deps.catalog, deps.plans, deps.enrollments, deps.clock, deps.ids),
    reservation: new ReservationService(deps.clock, deps.reservations, () => demo.reservationDurationMs(), reservationWarningSeconds * 1000),
    demo,
    settings: deps.settings,
    onboarding: deps.onboarding,
    tts: deps.tts,
    guideVoice: deps.guideVoice,
    camera: createCameraController(deps.faceSource, deps.frames),
  };
  return current;
}

/** Punto de acceso a los casos de uso para los almacenes y la UI. */
export function services(): Services {
  if (!current) throw new Error('La aplicación no está configurada: importa src/bootstrap.ts antes que la UI.');
  return current;
}
