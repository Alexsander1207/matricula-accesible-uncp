import { useEffect, useRef, type ReactNode } from 'react';
import { focusManager } from '../a11y/focusManager';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  urgent?: boolean;
  children: ReactNode;
}

/** Diálogo nativo con showModal() (ADR-07): foco atrapado, Esc y devolución de foco. */
export function Dialog({ open, onClose, labelledBy, className, urgent, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const restoreFocus = useRef<(() => void) | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      restoreFocus.current = focusManager.rememberReturn();
      dialog.showModal();
      window.dispatchEvent(new CustomEvent('scan:dialog-open', { detail: { urgent: !!urgent } }));
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, urgent]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby={labelledBy}
      role={urgent ? 'alertdialog' : undefined}
      data-scan-urgent={urgent ? '' : undefined}
      onClose={() => {
        window.dispatchEvent(new CustomEvent('scan:dialog-close'));
        restoreFocus.current?.();
        restoreFocus.current = null;
        onClose();
      }}
    >
      {children}
    </dialog>
  );
}
