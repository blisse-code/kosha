// Dialog: the native <dialog> element opened with showModal(), so focus containment, Esc and the backdrop come free.
// A visible close button is part of the anatomy; focus returns to the opener when it closes.
import { useEffect, useId, useRef, type ReactNode } from 'react';
import './dialog.css';

export type DialogProps = { open: boolean; onClose: () => void; title: string; children: ReactNode; actions?: ReactNode; closeLabel?: string };

export function Dialog({ open, onClose, title, children, actions, closeLabel = 'Close' }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="ks-dialog" aria-labelledby={titleId} onClose={onClose}>
      <header className="ks-dialog__head">
        <h2 id={titleId} className="ks-dialog__title">{title}</h2>
        <button type="button" className="ks-dialog__close" onClick={onClose} aria-label={closeLabel}>×</button>
      </header>
      <div className="ks-dialog__body">{children}</div>
      {actions && <div className="ks-dialog__actions">{actions}</div>}
    </dialog>
  );
}
