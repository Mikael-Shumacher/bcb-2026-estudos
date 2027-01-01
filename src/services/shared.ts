/**
 * Helpers e constantes compartilhados (antes duplicados em vários módulos).
 */

export const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const DAY_MS = 24 * 60 * 60 * 1000;

/** Data local (fuso do aparelho) em ISO yyyy-mm-dd — nunca UTC: à noite
 * em America/Fortaleza o ISO UTC já é "amanhã". */
export function localTodayISO(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

/** Normaliza texto para busca: minúsculas e sem acentos ("portugues" acha "Português"). */
export function normalizeSearch(text: string): string {
  // Dado vindo de sync/import pode não ser string em runtime; busca não
  // pode derrubar a tela por isso.
  if (typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/** Tokens normalizados de uma consulta ("crase portugues" → ['crase', 'portugues']). */
export function searchTokens(query: string): string[] {
  return normalizeSearch(typeof query === 'string' ? query.trim() : '')
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Todos os tokens presentes no haystack (já normalizado), em qualquer
 * ordem — "portugues crase" acha "Crase — Língua Portuguesa". Consulta
 * vazia casa com tudo.
 */
export function matchesSearchTokens(normalizedHaystack: string, tokens: string[]): boolean {
  return tokens.every((token) => normalizedHaystack.includes(token));
}

/** Baixa um arquivo gerado no navegador (JSON/CSV/ICS etc.). */
export function downloadFile(filename: string, content: BlobPart, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  // Alguns navegadores só disparam o download se o link estiver no DOM.
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Revogar na hora pode cancelar o download em alguns navegadores móveis.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
