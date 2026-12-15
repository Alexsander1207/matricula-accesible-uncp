export { calibrate, gestureLabel, percentile, MIN_FRAMES, MIN_SEPARATION, type CalibrationResult, type Frame, type GestureProfile } from './calibration';
export { createSwitchDetector, type SwitchDetector, type SwitchDetectorOptions } from './detector';
export { animationFrameLoop, createCameraController, type FrameLoop, type CameraController, type CameraSnapshot, type CameraStatus } from './controller';
export {
  createDwellDetector, createPointerFilter, neutralFrom, toScreen, DEAD_ZONE, DWELL_MS, GAIN_FACTOR, SMOOTHING,
  type DwellDetector, type DwellState, type PointerFilter, type PointerGain, type PointerProfile,
} from './headPointer';
