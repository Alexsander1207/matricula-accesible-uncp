import { Link } from 'react-router';
import { House, SearchX } from 'lucide-react';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { btn } from '../components/button';
import a from '../styles/modules/App.module.css';

export function NotFoundView() {
  const heading = useViewLifecycle('Página no encontrada');
  return (
    <div className={a.empty} style={{ marginTop: 32 }}>
      <span className={a.emptyIcon} aria-hidden="true"><SearchX size={30} /></span>
      <h1 ref={heading} tabIndex={-1}>No encontramos esta página</h1>
      <p className="muted">Puede que el enlace haya cambiado. Vuelve al inicio para seguir con tu matrícula.</p>
      <Link className={btn('primary', 'large')} to="/inicio"><House aria-hidden="true" size={20} />Ir al inicio</Link>
    </div>
  );
}
