import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { CircleCheck, X } from 'lucide-react';
import { useUiStore } from '../uiStore';
import a from '../styles/modules/App.module.css';
import { btn } from './button';

const VISIBLE_MS = 8000;

/**
 * Aviso flotante breve (confirma una acción y ofrece el siguiente paso o «Deshacer»).
 * No es región viva: el mismo mensaje se anuncia con announce(). Se queda mientras
 * tenga el foco o el puntero encima (WCAG 2.2.1).
 */
export function Toast() {
  const toast = useUiStore((s) => s.toast);
  const dismiss = useUiStore((s) => s.dismissToast);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toast) return;
    let id = window.setTimeout(tryClose, VISIBLE_MS);
    function tryClose() {
      const el = ref.current;
      if (el && (el.matches(':hover') || el.contains(document.activeElement))) {
        id = window.setTimeout(tryClose, 2000);
        return;
      }
      dismiss();
    }
    return () => window.clearTimeout(id);
  }, [toast, dismiss]);

  if (!toast) return null;
  const action = toast.action;
  return (
    <div ref={ref} key={toast.id} className={a.toast} data-scan-group="aviso" data-scan-label="Aviso">
      <CircleCheck aria-hidden="true" size={22} color="var(--success-text)" />
      <span>{toast.message}</span>
      {action && 'to' in action && (
        <Link className={btn('soft', 'compact')} to={action.to} onClick={dismiss}>{action.label}</Link>
      )}
      {action && 'run' in action && (
        <button type="button" className={btn('soft', 'compact')} onClick={() => { action.run(); dismiss(); }}>{action.label}</button>
      )}
      <button type="button" className={btn('ghost', 'iconOnly')} onClick={dismiss} aria-label="Cerrar aviso">
        <X aria-hidden="true" size={20} />
      </button>
    </div>
  );
}
