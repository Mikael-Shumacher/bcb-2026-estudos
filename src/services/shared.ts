/**
 * Helpers e constantes compartilhados (antes duplicados em vários módulos).
 */

export const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const DAY_MS = 24 * 60 * 60 * 1000;

/** Normaliza texto para busca: minúsculas e sem acentos ("portugues" acha "Português"). */
export function normalizeSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/** Baixa um arquivo gerado no navegador (JSON/CSV/ICS etc.). */
export function downloadFile(filename: string, content: BlobPart, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  // Revogar na hora pode cancelar o download em alguns navegadores móveis.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
