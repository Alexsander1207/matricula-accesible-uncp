import { Link } from 'react-router';
import { useViewLifecycle } from '../a11y/useViewLifecycle';

export function NotFoundView() {
  const heading = useViewLifecycle('Página no encontrada');
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Página no encontrada</h1>
      <p><Link to="/inicio">Ir al inicio</Link></p>
    </>
  );
}
