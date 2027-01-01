import { useEffect, useRef } from 'react';

/** Sincroniza um <dialog> nativo com a prop `open` (showModal/close). */
export function useModalDialog(open: boolean) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  return dialogRef;
}
