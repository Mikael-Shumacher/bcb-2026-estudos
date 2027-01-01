/**
 * Helpers e constantes compartilhados (antes duplicados em vários módulos).
 */

export const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const DAY_MS = 24 * 60 * 60 * 1000;

/** Número finito ou fallback (dado externo/legado: NaN, string, null…). */
export function finiteOr(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

/** Arredonda para 2 casas (notas/percentuais de simulado). */
export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Motivos de erro marcáveis numa questão (UI + saneamento no storage). */
export const ERROR_REASONS: { id: import('../types').ErrorReason; label: string }[] = [
  { id: 'teoria', label: 'Falta de Teoria' },
  { id: 'pegadinha', label: 'Pegadinha da Banca' },
  { id: 'desatencao', label: 'Desatenção' },
  { id: 'lei_formula', label: 'Esqueci Lei/Fórmula' },
];

/** Data local (fuso do aparelho) em ISO yyyy-mm-dd — nunca UTC: à noite
 * em America/Fortaleza o ISO UTC já é "amanhã". */
export function localTodayISO(now: Date = new Date()): string {
  // Data inválida (new Date('lixo') vindo de sync/import) gerava
  // "NaN-NaN-NaN" e envenenava comparações de calendário.
  const d = now instanceof Date && Number.isFinite(now.getTime()) ? now : new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Remove controles e marcas bidi (U+202E etc.) que invertem/escondem texto exibido. */
export function stripUnsafeTextControls(text: string): string {
  return text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '');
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
  // Consulta colada gigante (1MB / 100 mil tokens) travava a busca a cada
  // tecla: normalizar + includes por token em centenas de itens. Teto
  // generoso p/ uso real (16 termos de até 64 caracteres).
  const raw = typeof query === 'string' ? query.slice(0, 512).trim() : '';
  return normalizeSearch(raw)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 16)
    .map((token) => token.slice(0, 64));
}

/**
 * Todos os tokens presentes no haystack (já normalizado), em qualquer
 * ordem — "portugues crase" acha "Crase — Língua Portuguesa". Consulta
 * vazia casa com tudo.
 */
export function matchesSearchTokens(normalizedHaystack: string, tokens: string[]): boolean {
  if (typeof normalizedHaystack !== 'string' || !Array.isArray(tokens)) return false;
  return tokens
    .slice(0, 16)
    .every((token) => typeof token === 'string' && normalizedHaystack.includes(token));
}

/** Nome de download seguro: sem caminho, controles nem tamanho absurdo. */
export function sanitizeDownloadFilename(filename: string): string {
  const clean = stripUnsafeTextControls(typeof filename === 'string' ? filename : '')
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\.{2,}/g, '.')
    .replace(/^[.-]+/, '')
    .trim()
    .slice(0, 120);
  return clean || 'arquivo';
}

/** Baixa um arquivo gerado no navegador (JSON/CSV/ICS etc.). */
export function downloadFile(filename: string, content: BlobPart, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = sanitizeDownloadFilename(filename);
  // Alguns navegadores só disparam o download se o link estiver no DOM.
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Revogar na hora pode cancelar o download em alguns navegadores móveis.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
