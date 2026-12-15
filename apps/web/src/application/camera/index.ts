export {
  accepts, describeMovement, evaluate, framing, predict, rebase, recentre, stepSwitch, train,
  OFF, ON, PAUSE_MS, PRESS_MS, STUCK_MS, SWITCH_START, WEAK_GESTURE,
  type Evaluation, type Frame, type Framing, type GestureModel, type GestureProfile, type SwitchEvent, type SwitchState,
} from './gestureModel';
export { createTrainingSession, REPS, SCRIPT_SECONDS, type Cue, type TrainingResult, type TrainingSession, type TrainingUpdate } from './gestureTraining';
export { animationFrameLoop, createCameraController, type FrameLoop, type CameraController, type CameraSnapshot, type CameraStatus } from './controller';
export {
  createDwellDetector, createPointerFilter, neutralFrom, toScreen, DEAD_ZONE, DWELL_MS, GAIN_FACTOR, SMOOTHING,
  type DwellDetector, type DwellState, type PointerFilter, type PointerGain, type PointerProfile,
} from './headPointer';
