import { useEffect, useRef } from 'react';
import { services } from '../../../application/container';
import { useCameraSnapshot } from './useCamera';

/**
 * Vista previa de la cámara, en espejo, para encuadrarse. Es solo visual (aria-hidden): el
 * estado se dice en texto al lado. No se graba nada.
 */
export function CameraPreview({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const { status } = useCameraSnapshot();
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const stream = services().camera.stream;
    if (video.srcObject !== stream) video.srcObject = stream;
    if (stream) void video.play().catch(() => {});
  }, [status]);
  return <video ref={ref} className={className} muted playsInline aria-hidden="true" tabIndex={-1} />;
}
