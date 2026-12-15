import { useSyncExternalStore } from 'react';
import { services } from '../../../application/container';
import type { CameraSnapshot } from '../../../application/camera';
import { useSettingsStore } from '../../../application/stores';

/** Estado de la cámara para la UI (se actualiza con cada cambio). */
export function useCameraSnapshot(): CameraSnapshot {
  const camera = services().camera;
  return useSyncExternalStore(camera.subscribe, camera.get);
}

/** Avisa al barrido de una pulsación externa (mismo efecto que Espacio). */
export function pressSwitch(): void {
  window.dispatchEvent(new CustomEvent('scan:switch'));
}

/** Evento con el que el gesto pulsa el control que está bajo el puntero con la cabeza. */
export const POINTER_PRESS = 'pointer:press';

/** Un gesto calibrado: pulsa bajo el puntero si está activo; si no, pulsa el barrido (ADR-22, ADR-24). */
export function pressGesture(): void {
  const s = useSettingsStore.getState();
  if (s.pointerEnabled && s.pointerProfile) window.dispatchEvent(new CustomEvent(POINTER_PRESS));
  else pressSwitch();
}
