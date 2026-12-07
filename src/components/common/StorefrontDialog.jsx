import React, { useLayoutEffect, useRef } from 'react';

export default function StorefrontDialog({ labelledBy, onDismiss, className, children }) {
  const dialogRef = useRef(null);
  const startedOnBackdrop = useRef(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    dialog.querySelector('[data-dialog-close]')?.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      className={`storefront-dialog fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 outline-none backdrop:backdrop-blur-sm open:flex ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onPointerDown={(event) => {
        startedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (startedOnBackdrop.current && event.target === event.currentTarget) onDismiss();
      }}
    >
      {children}
    </dialog>
  );
}
