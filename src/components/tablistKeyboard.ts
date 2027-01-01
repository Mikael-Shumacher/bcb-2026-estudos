import type React from 'react';

/**
 * Tabs com teclado (padrão ARIA tabs, ativação automática), compartilhado
 * pelas abas principais (App, Dashboard, Simulados) e pelas tablists
 * secundárias (Revisão, Vídeos, Sync, Biblioteca, Drive, Lab Visual,
 * Concursos, modal de importação): ←/→ circulam, Home/End vão aos
 * extremos e o clique no botão focado ativa a aba. Combinado ao roving
 * tabindex nas abas (só a selecionada entra no Tab: tabIndex 0 nela,
 * -1 nas demais).
 */

/** Próximo índice da tablist para a tecla, ou null se a tecla não navega. */
export function nextTabIndex(key: string, currentIndex: number, tabCount: number): number | null {
  if (tabCount <= 0 || currentIndex < 0 || currentIndex >= tabCount) return null;
  if (key === 'Home') return 0;
  if (key === 'End') return tabCount - 1;
  if (key === 'ArrowRight') return (currentIndex + 1) % tabCount;
  if (key === 'ArrowLeft') return (currentIndex - 1 + tabCount) % tabCount;
  return null;
}

export function handleTablistKeyDown(e: React.KeyboardEvent<HTMLDivElement>): void {
  const tabs = Array.from(
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')
  );
  const idx = tabs.indexOf(document.activeElement as HTMLButtonElement);
  const next = nextTabIndex(e.key, idx, tabs.length);
  if (next === null) return;
  e.preventDefault();
  tabs[next].focus();
  tabs[next].click();
}
