/**
 * Correções invisíveis mantidas da rodada de design (a parte visual
 * drástica — escalas de tokens de espaçamento/tipografia/raio — foi
 * revertida a pedido do Mikael; estes testes NÃO travam escala nenhuma).
 *
 * O que continua travado:
 * 1. Contraste AA (>= 4.5:1) dos pares de tokens de texto em todos
 *    os concursos x claro/escuro + sépia/OLED, resolvendo a cascata
 *    real (:root, [data-contest], [data-theme], especificidade).
 * 2. Dark explícito e prefers-color-scheme não divergem.
 * 3. Hover só onde há hover (sem hover grudado no toque); vh sempre
 *    com fallback dvh na mesma regra; safe-area nos fixos de borda.
 * 4. Utilitárias de tinta sem hex de baixo contraste.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

const css = readFileSync('src/styles/app.css', 'utf8');
const semComentarios = css.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));

interface Decl { prop: string; val: string }
interface Rule { ctx: string[]; sel: string; decls: Decl[] }

function parseRules(): Rule[] {
  const rules: Rule[] = [];
  const rec = (start: number, end: number, ctx: string[]): void => {
    let i = start;
    while (i < end) {
      let j = i;
      while (j < end && !'{};'.includes(semComentarios[j])) j += 1;
      if (j >= end) break;
      if (semComentarios[j] === ';') { i = j + 1; continue; }
      if (semComentarios[j] === '}') return;
      const prelude = semComentarios.slice(i, j).trim().replace(/\s+/g, ' ');
      let depth = 1;
      let k = j + 1;
      while (k < end && depth > 0) {
        if (semComentarios[k] === '{') depth += 1;
        else if (semComentarios[k] === '}') depth -= 1;
        k += 1;
      }
      if (prelude.startsWith('@media') || prelude.startsWith('@supports')) {
        rec(j + 1, k - 1, [...ctx, prelude]);
      } else {
        const body = semComentarios.slice(j + 1, k - 1);
        const decls: Decl[] = [];
        let pos = 0;
        let d = 0;
        const parts: Array<[number, number]> = [];
        for (let x = 0; x < body.length; x += 1) {
          if (body[x] === '(') d += 1;
          else if (body[x] === ')') d -= 1;
          else if (body[x] === ';' && d === 0) { parts.push([pos, x]); pos = x + 1; }
        }
        if (body.slice(pos).trim()) parts.push([pos, body.length]);
        for (const [a, b] of parts) {
          const m = body.slice(a, b).match(/^\s*([-\w]+)\s*:\s*([\s\S]*?)\s*$/);
          if (m) decls.push({ prop: m[1], val: m[2].replace(/\s+/g, ' ') });
        }
        rules.push({ ctx, sel: prelude, decls });
      }
      i = k;
    }
  };
  rec(0, semComentarios.length, []);
  return rules;
}

const rules = parseRules();
const styleRules = rules.filter((r) => !r.sel.startsWith('@'));


describe('layout: hover, viewport, safe-area', () => {
  test('toda regra :hover vive em @media (hover: hover)', () => {
    const fora = styleRules
      .filter((r) => r.sel.includes(':hover'))
      .filter((r) => !r.ctx.some((c) => c.includes('hover: hover')))
      .map((r) => r.sel);
    assert.deepEqual(fora, []);
  });

  test('vh sempre acompanhado de dvh na mesma regra (fallback + dinâmico)', () => {
    const fora: string[] = [];
    for (const r of styleRules) {
      const usaVh = r.decls.some((d) => /(?<![a-z])\d+vh\b/.test(d.val));
      const usaDvh = r.decls.some((d) => d.val.includes('dvh'));
      if (usaVh && !usaDvh) fora.push(r.sel);
    }
    assert.deepEqual(fora, []);
  });

  test('safe-area nos fixos de borda (toast, bottom-nav, filter-sheet, topbar)', () => {
    for (const sel of ['.toast-container', '.mobile-nav', '.filter-panel', '.topbar']) {
      const tem = styleRules
        .filter((r) => r.sel.split(',').map((s) => s.trim()).includes(sel))
        .some((r) => r.decls.some((d) => d.val.includes('safe-area-inset')));
      assert.ok(tem, `${sel} sem safe-area-inset`);
    }
  });

  test('reduced-motion global e focus-visible global continuam de pé', () => {
    const rm = styleRules.filter((r) => r.ctx.some((c) => c.includes('prefers-reduced-motion')));
    assert.ok(rm.some((r) => r.decls.some((d) => d.prop === 'transition-duration')));
    assert.ok(styleRules.some((r) => r.sel.includes('button:focus-visible')));
  });

  test('utilitárias de tinta usam tokens AA, não hex cru', () => {
    assert.match(css, /\.u-ink-emerald \{ color: var\(--success\); \}/);
    assert.match(css, /\.u-ink-amber \{ color: var\(--warning\); \}/);
  });
});

/* ---------------- Contraste AA dos tokens ---------------- */

type RGB = [number, number, number];

function hexRgb(h: string): RGB {
  const s = h.replace('#', '');
  const full = s.length === 3 ? [...s].map((c) => c + c).join('') : s;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as RGB;
}

function luminancia([r, g, b]: RGB): number {
  const f = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function razao(a: RGB, b: RGB): number {
  const [la, lb] = [luminancia(a), luminancia(b)];
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const rootRules = styleRules
  .map((r, i) => ({ ...r, ordem: i }))
  .filter((r) => r.sel.startsWith(':root') && !r.sel.includes(','))
  .map((r) => ({
    ...r,
    props: Object.fromEntries(
      r.decls.filter((d) => d.prop.startsWith('--')).map((d) => [d.prop, d.val])),
  }))
  .filter((r) => Object.keys(r.props).length > 0);

const concursos = [...new Set(rootRules
  .map((r) => r.sel.match(/data-contest="(\w+)"/)?.[1])
  .filter((c): c is string => Boolean(c)))].sort();

function especificidade(sel: string): number {
  return (sel.match(/:root/g) ?? []).length
    + (sel.match(/\[/g) ?? []).length
    + (sel.includes(':not(') ? 1 : 0);
}

/** Resolve os tokens de um cenário (concurso x tema explícito). */
function resolver(concurso: string | null, tema: 'light' | 'dark'): Record<string, string> {
  const camadas = rootRules.filter((r) => {
    if (r.ctx.length > 0) return false; // prefers-color-scheme = dark explícito (testado abaixo)
    const m = r.sel.match(/data-contest="(\w+)"/);
    if (m && m[1] !== concurso) return false;
    if (r.sel.includes('data-theme="dark"') && tema !== 'dark') return false;
    if (r.sel.includes('data-theme="light"') && tema !== 'light') return false;
    return true;
  });
  const tokens: Record<string, string> = {};
  for (const r of camadas.sort((a, b) =>
    especificidade(a.sel) - especificidade(b.sel) || a.ordem - b.ordem)) {
    Object.assign(tokens, r.props);
  }
  return tokens;
}

function corDe(tokens: Record<string, string>, nome: string, profundidade = 0): RGB | null {
  const v = (tokens[nome] ?? '').trim();
  if (/^#[0-9a-fA-F]{3,6}$/.test(v)) return hexRgb(v);
  const varRef = v.match(/^var\((--[\w-]+)\)$/);
  if (varRef && profundidade < 5) return corDe(tokens, varRef[1], profundidade + 1);
  const mix = v.match(/^color-mix\(in srgb, var\((--[\w-]+)\) (\d+)%, var\((--[\w-]+)\)\)$/);
  if (mix && profundidade < 5) {
    const a = corDe(tokens, mix[1], profundidade + 1);
    const b = corDe(tokens, mix[3], profundidade + 1);
    const p = Number(mix[2]) / 100;
    if (a && b) return a.map((c, i) => Math.round(c * p + b[i] * (1 - p))) as RGB;
  }
  return null;
}

const PARES: Array<[string, string]> = [
  ['--text', '--bg'], ['--text', '--surface'], ['--text', '--surface-2'],
  ['--muted', '--bg'], ['--muted', '--surface'], ['--muted', '--surface-2'],
  ['--brand', '--surface'], ['--brand', '--bg'], ['--brand-contrast', '--brand'],
  ['--accent-ink', '--surface'], ['--accent-ink', '--surface-2'],
  ['--success', '--surface'], ['--danger', '--surface'], ['--warning', '--surface'],
  ['--on-success', '--success'], ['--on-danger', '--danger'],
];

describe('contraste AA (>= 4.5:1) dos tokens de texto', () => {
  test('todos os concursos x claro/escuro (+ base)', () => {
    const falhas: string[] = [];
    for (const concurso of [null, ...concursos]) {
      for (const tema of ['light', 'dark'] as const) {
        const tokens = resolver(concurso, tema);
        for (const [fg, bg] of PARES) {
          const a = corDe(tokens, fg);
          const b = corDe(tokens, bg);
          assert.ok(a && b, `${concurso ?? 'base'}/${tema}: ${fg} sobre ${bg} não resolve`);
          const r = razao(a, b);
          if (r < 4.5) falhas.push(`${concurso ?? 'base'}/${tema} ${fg} sobre ${bg}: ${r.toFixed(2)}:1`);
        }
        // Sidebar: texto sobre cada parada do gradiente de fundo.
        const paradas = (tokens['--sidebar-bg'] ?? '').match(/#[0-9a-fA-F]{6}/g) ?? [];
        for (const fg of ['--sidebar-text', '--sidebar-muted']) {
          const a = corDe(tokens, fg);
          if (!a || paradas.length === 0) continue;
          const r = Math.min(...paradas.map((p) => razao(a, hexRgb(p))));
          if (r < 4.5) falhas.push(`${concurso ?? 'base'}/${tema} ${fg} sobre sidebar-bg: ${r.toFixed(2)}:1`);
        }
        // Item ativo da sidebar sobre o próprio fundo (quando gradiente).
        const paradasAtivo = (tokens['--sidebar-active-bg'] ?? '').match(/#[0-9a-fA-F]{6}/g) ?? [];
        const ativo = corDe(tokens, '--sidebar-active-text');
        if (ativo && paradasAtivo.length > 0) {
          const r = Math.min(...paradasAtivo.map((p) => razao(ativo, hexRgb(p))));
          if (r < 4.5) falhas.push(`${concurso ?? 'base'}/${tema} --sidebar-active-text: ${r.toFixed(2)}:1`);
        }
      }
    }
    assert.deepEqual(falhas, []);
  });

  test('leitor sépia e OLED', () => {
    const falhas: string[] = [];
    for (const cls of ['.reader-theme-sepia', '.reader-theme-oled']) {
      const tokens = resolver(null, 'light');
      for (const r of styleRules) {
        if (r.sel !== cls) continue;
        for (const d of r.decls) if (d.prop.startsWith('--')) tokens[d.prop] = d.val;
      }
      for (const [fg, bg] of PARES) {
        if (bg === '--bg') continue; // leitor pinta a própria superfície
        const a = corDe(tokens, fg);
        const b = corDe(tokens, bg);
        assert.ok(a && b, `${cls}: ${fg} sobre ${bg} não resolve`);
        const r = razao(a, b);
        if (r < 4.5) falhas.push(`${cls} ${fg} sobre ${bg}: ${r.toFixed(2)}:1`);
      }
    }
    assert.deepEqual(falhas, []);
  });

  test('dark explícito e prefers-color-scheme definem os mesmos tokens', () => {
    const explicito = new Map<string, Record<string, string>>();
    const sistema = new Map<string, Record<string, string>>();
    for (const r of rootRules) {
      const concurso = r.sel.match(/data-contest="(\w+)"/)?.[1] ?? 'base';
      if (r.ctx.length === 0 && r.sel.includes('data-theme="dark"')) {
        explicito.set(concurso, { ...explicito.get(concurso), ...r.props });
      }
      if (r.ctx.some((c) => c.includes('prefers-color-scheme: dark'))
        && r.sel.includes(':not([data-theme="light"])')) {
        sistema.set(concurso, { ...sistema.get(concurso), ...r.props });
      }
    }
    for (const [concurso, props] of explicito) {
      assert.deepEqual(sistema.get(concurso), props,
        `${concurso}: dark do sistema diverge do dark explícito`);
    }
  });
});
