import { useEffect, useRef } from 'react';

/**
 * Sincroniza um <dialog> nativo com a prop `open` (showModal/close).
 *
 * O <dialog> modal já prende o foco, fecha com Esc e devolve o foco ao
 * elemento que o abriu. Complementos aqui:
 * - foco inicial no título do diálogo (antes caía no botão "Fechar", o
 *   primeiro focável, sem anunciar o contexto);
 * - retorno de foco explícito quando o navegador não devolve (ex.: quem
 *   abriu foi desmontado/recriado durante a navegação) — só restaura se o
 *   foco ficou órfão no <body>, nunca rouba de outro modal já aberto.
 */
export function useModalDialog(open: boolean) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      const active = document.activeElement;
      openerRef.current = active instanceof HTMLElement && active !== document.body ? active : null;
      try {
        dlg.showModal();
      } catch {
        return; // diálogo desconectado/já aberto: não derruba a tela
      }
      const heading = dlg.querySelector<HTMLElement>('h1, h2');
      if (heading && !dlg.querySelector('[autofocus]')) {
        heading.tabIndex = -1;
        heading.focus();
      }
    } else if (!open && dlg.open) {
      dlg.close();
      const opener = openerRef.current;
      openerRef.current = null;
      if (opener) {
        window.requestAnimationFrame(() => {
          if (document.activeElement === document.body && opener.isConnected) {
            opener.focus();
          }
        });
      }
    }
  }, [open]);

  return dialogRef;
}
