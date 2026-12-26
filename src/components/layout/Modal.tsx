import { useLayoutEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface Props {
  labelId: string;
  closeLabel: string;
  heading: ReactNode;
  onClose: () => void;
  children: ReactNode;
  variant: "menu" | "study";
}

export function Modal({ labelId, closeLabel, heading, onClose, children, variant }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby={labelId}
      className={variant}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const stops = event.currentTarget.querySelectorAll<HTMLElement>("a[href],button:not(:disabled),input");
        const first = stops[0], last = stops[stops.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }}
    >
      <div className="dialog-content">
        <div className="dialog-heading">
          {heading}
          <button className="icon-button close" aria-label={closeLabel} onClick={onClose}><X /></button>
        </div>
        {children}
      </div>
    </dialog>,
    document.body,
  );
}
