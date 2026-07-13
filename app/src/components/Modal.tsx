"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = { title: string; open: boolean; onClose: () => void; children: ReactNode; wide?: boolean };

export function Modal({ title, open, onClose, children, wide }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className={`modal ${wide ? "modal--wide" : ""}`} onClose={onClose} aria-labelledby="modal-title">
      <header className="modal__header">
        <h2 id="modal-title">{title}</h2>
        <button className="icon-button" onClick={onClose} aria-label="關閉">×</button>
      </header>
      <div className="modal__body">{children}</div>
    </dialog>
  );
}
