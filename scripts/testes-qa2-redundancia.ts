import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import { ERROR_REASONS, finiteOr, normalizeSearch, round2 } from '../src/services/shared';
import { IBGE_CES_MATEMATICA } from '../src/data/ibgeCesMatematica';
import { IBGE_CES_PORTUGUES } from '../src/data/ibgeCesPortugues';
import { IBGE_CES_TECNICOS_A } from '../src/data/ibgeCesTecnicosA';
import { IBGE_CES_TECNICOS_B } from '../src/data/ibgeCesTecnicosB';
import { IBGE_CES2_MATEMATICA } from '../src/data/ibgeCes2Matematica';
import { IBGE_CES2_PORTUGUES } from '../src/data/ibgeCes2Portugues';
import { IBGE_CES2_TECNICOS } from '../src/data/ibgeCes2Tecnicos';
import { IBGE_CES3_MATEMATICA } from '../src/data/ibgeCes3Matematica';
import { IBGE_CES3_PORTUGUES } from '../src/data/ibgeCes3Portugues';
import { IBGE_CES3_TECNICOS } from '../src/data/ibgeCes3Tecnicos';
import { IBGE_HARD_MATEMATICA_A } from '../src/data/ibgeHardMatematicaA';
import { IBGE_HARD_MATEMATICA_B } from '../src/data/ibgeHardMatematicaB';
import { IBGE_HARD_PORTUGUES } from '../src/data/ibgeHardPortugues';
import { IBGE_HARD_TECNICOS_A } from '../src/data/ibgeHardTecnicosA';
import { IBGE_HARD_TECNICOS_B } from '../src/data/ibgeHardTecnicosB';
import { IBGE_HARD_TECNICOS_C } from '../src/data/ibgeHardTecnicosC';

/**
 * QA redundâncias: prova de equivalência da consolidação do app.css e da
 * unificação dos lotes IBGE. O hash do mapa final do CSS é snapshot: se o
 * CSS mudar de propósito, recalcule e atualize EXPECTED_CSS_MAP_HASH.
 */

// ---------------------------------------------------------------------------
// Parser CSS mínimo (regras de estilo + @media; @keyframes fora do mapa)
// ---------------------------------------------------------------------------

interface Decl { prop: string; val: string; imp: boolean; seq: number }
interface Rule { context: string; sels: string[]; decls: Decl[] }

function normSel(p: string): string {
  return p.replace(/\s+/g, ' ').trim().replace(/\s*([>+~])\s*/g, '$1');
}

function splitSelectors(sel: string): string[] {
  const parts: string[] = [];
  let depthP = 0; let depthB = 0; let inStr: string | null = null; let cur = '';
  for (const c of sel) {
    if (inStr) { cur += c; if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'") { inStr = c; cur += c; continue; }
    if (c === '(') depthP++;
    else if (c === ')') depthP--;
    else if (c === '[') depthB++;
    else if (c === ']') depthB--;
    if (c === ',' && depthP === 0 && depthB === 0) { parts.push(cur); cur = ''; }
    else cur += c;
  }
  parts.push(cur);
  return parts.map(normSel).filter(Boolean);
}

function parseCss(src: string): Rule[] {
  const rules: Rule[] = [];
  let seq = 0;
  const walk = (start: number, end: number, context: string): void => {
    let i = start;
    while (i < end) {
      while (i < end) {
        if (/\s/.test(src[i])) i++;
        else if (src.startsWith('/*', i)) { const j = src.indexOf('*/', i); i = j < 0 ? end : j + 2; }
        else break;
      }
      if (i >= end) break;
      const preStart = i;
      let depthP = 0; let depthB = 0; let inStr: string | null = null;
      while (i < end) {
        const c = src[i];
        if (inStr) { if (c === '\\') { i += 2; continue; } if (c === inStr) inStr = null; }
        else if (src.startsWith('/*', i)) { const j = src.indexOf('*/', i); i = j < 0 ? end : j + 2; continue; }
        else if (c === '"' || c === "'") inStr = c;
        else if (c === '(') depthP++;
        else if (c === ')') depthP--;
        else if (c === '[') depthB++;
        else if (c === ']') depthB--;
        else if (depthP === 0 && depthB === 0 && (c === '{' || c === ';')) break;
        i++;
      }
      const prelude = src.slice(preStart, i).trim();
      if (i >= end) break;
      if (src[i] === ';') { i++; continue; }
      const blockStart = i + 1;
      let depth = 1; i++; inStr = null;
      while (i < end && depth > 0) {
        const c = src[i];
        if (inStr) { if (c === '\\') { i += 2; continue; } if (c === inStr) inStr = null; }
        else if (src.startsWith('/*', i)) { const j = src.indexOf('*/', i); i = j < 0 ? end : j + 2; continue; }
        else if (c === '"' || c === "'") inStr = c;
        else if (c === '{') depth++;
        else if (c === '}') { depth--; if (depth === 0) break; }
        i++;
      }
      const blockEnd = i; i++;
      const low = prelude.toLowerCase();
      if (/^@(media|supports|layer|container|scope)\b/.test(low)) {
        walk(blockStart, blockEnd, context ? `${context} > ${prelude.replace(/\s+/g, ' ')}` : prelude.replace(/\s+/g, ' '));
      } else if (!low.startsWith('@')) {
        const decls: Decl[] = [];
        let j = blockStart;
        while (j < blockEnd) {
          while (j < blockEnd) {
            if (/\s/.test(src[j]) || src[j] === ';') j++;
            else if (src.startsWith('/*', j)) { const k = src.indexOf('*/', j); j = k < 0 ? blockEnd : k + 2; }
            else break;
          }
          if (j >= blockEnd) break;
          const dStart = j;
          let dp = 0; let ds: string | null = null;
          while (j < blockEnd) {
            const c = src[j];
            if (ds) { if (c === '\\') { j += 2; continue; } if (c === ds) ds = null; }
            else if (src.startsWith('/*', j)) { const k = src.indexOf('*/', j); j = k < 0 ? blockEnd : k + 2; continue; }
            else if (c === '"' || c === "'") ds = c;
            else if (c === '(') dp++;
            else if (c === ')') dp--;
            else if (dp === 0 && c === ';') break;
            j++;
          }
          const clean = src.slice(dStart, j).replace(/\/\*.*?\*\//gs, '').trim();
          const colon = clean.indexOf(':');
          if (colon > 0) {
            const rawProp = clean.slice(0, colon).trim();
            const prop = rawProp.startsWith('--') ? rawProp : rawProp.toLowerCase();
            let val = clean.slice(colon + 1).trim();
            const imp = /!\s*important\s*$/i.test(val);
            if (imp) val = val.replace(/!\s*important\s*$/i, '').trim();
            decls.push({ prop, val: val.replace(/\s+/g, ' '), imp, seq: seq++ });
          }
          if (j < blockEnd && src[j] === ';') j++;
        }
        rules.push({ context, sels: splitSelectors(prelude), decls });
      }
    }
  };
  walk(0, src.length, '');
  return rules;
}

/** Mapa final (contexto|seletor) -> propriedade -> [valor, important]. */
function finalMap(rules: Rule[]): Map<string, Map<string, [string, boolean]>> {
  const map = new Map<string, Map<string, [string, boolean]>>();
  for (const rule of rules) {
    for (const sel of rule.sels) {
      const key = `${rule.context}|${sel}`;
      let entry = map.get(key);
      if (!entry) { entry = new Map(); map.set(key, entry); }
      for (const d of rule.decls) {
        const cur = entry.get(d.prop);
        if (!cur || d.imp || !cur[1]) entry.set(d.prop, [d.val, d.imp]);
      }
    }
  }
  return map;
}

function mapHash(map: Map<string, Map<string, [string, boolean]>>): string {
  const canonical = [...map.keys()].sort().map((key) => [
    key,
    [...(map.get(key) as Map<string, [string, boolean]>).entries()].sort((a, b) => a[0].localeCompare(b[0])),
  ]);
  return createHash('sha256').update(JSON.stringify(canonical)).digest('hex');
}

const FEATURES = ['var(', 'env(', 'color-mix(', 'oklch(', 'oklab(', 'lab(', 'lch(', 'hwb(',
  'clamp(', 'min(', 'max(', 'calc(', 'dvh', 'svh', 'lvh', 'dvw', 'svw', 'lvw', '-webkit-',
  '-moz-', '-ms-', 'gradient(', 'image-set(', 'light-dark(', 'attr(', 'url(', 'rgb(', 'rgba(',
  'hsl(', 'hsla(', 'blur(', 'brightness(', 'balance', 'pretty', 'subgrid', 'fit-content',
  'max-content', 'min-content', 'currentcolor', 'cqw', 'cqh'];
const featsOf = (v: string): Set<string> => new Set(FEATURES.filter((f) => v.toLowerCase().includes(f)));

/**
 * Declarações mortas removíveis com prova: mesmo contexto+seletor+propriedade
 * vencido sempre (ordem/!important), sem fallback potencial — o vencedor não
 * introduz feature que o perdedor não tinha (custom properties são sempre
 * seguras: o valor é token stream e a substituição acontece no uso).
 */
function safeDeadDecls(rules: Rule[]): string[] {
  const index = new Map<string, Decl[]>();
  for (const rule of rules) {
    for (const d of rule.decls) {
      for (const sel of rule.sels) {
        const key = `${rule.context}|${sel}|${d.prop}`;
        const list = index.get(key) ?? [];
        list.push(d);
        index.set(key, list);
      }
    }
  }
  const dead: string[] = [];
  for (const rule of rules) {
    for (const d of rule.decls) {
      const beaters: Decl[] = [];
      let beatenEverywhere = true;
      for (const sel of rule.sels) {
        const cand = (index.get(`${rule.context}|${sel}|${d.prop}`) ?? []).find((o) =>
          o !== d && ((o.seq > d.seq && (o.imp || !d.imp)) || (o.seq < d.seq && o.imp && !d.imp)));
        if (!cand) { beatenEverywhere = false; break; }
        beaters.push(cand);
      }
      if (!beatenEverywhere) continue;
      const identical = beaters.every((b) => b.val === d.val && b.imp === d.imp);
      const newFeature = beaters.some((b) => [...featsOf(b.val)].some((f) => !featsOf(d.val).has(f)));
      if (identical || !newFeature || d.prop.startsWith('--')) {
        dead.push(`${rule.context}|${rule.sels.join(',')}|${d.prop}:${d.val}`);
      }
    }
  }
  return dead;
}

// Baseline = CSS do PR #24 + correções invisíveis mantidas
// (hover:hover, contraste AA, safe-area, dvh, foco/overflow) + FLUIDEZ
// 2A (detalhes sutis pedidos pelo Mikael, sem nova cor/seção/geometria:
// fade de troca de tela, :active onde só havia hover, backdrop/drawer,
// scroll-padding, overscroll em listas, seleção/caret, toast both,
// tom da barra de progresso). A escala de tokens da rodada de design
// foi revertida. Estudo profundo de bugs visuais (4 grupos, só bug claro):
// appends escopados p/ overflow 320px, contraste AA, hover de alternativa
// revelada, chip pressed, feedback de erro, safe-area e alvos de toque —
// sem redesign. QA 3 (pendências/sistemas, appends qa3-* escopados:
// vídeos, diálogos/offline, kanban/lab/patente, print) + remoção das 7
// declarações originais que os overrides tornaram mortas. Qualquer mudança
// visual nova quebra este hash de propósito — recalcule só para mudança
// intencional e documente aqui.
const EXPECTED_CSS_MAP_HASH = '426dc50013a800a347f81a92167cd29878007ed17f9238f81cbd926d689531e8';

describe('app.css consolidado (QA redundâncias)', () => {
  const css = readFileSync(`${process.cwd()}/src/styles/app.css`, 'utf8');
  const rules = parseCss(css);

  test('mapa final seletor→declarações idêntico ao baseline PR #24 + invisíveis + fluidez 2A + bugs visuais + QA3', () => {
    const map = finalMap(rules);
    assert.equal(map.size, 1224);
    assert.equal([...map.values()].reduce((n, v) => n + v.size, 0), 4410);
    assert.equal(mapHash(map), EXPECTED_CSS_MAP_HASH);
  });

  test('fluidez 2A: microinterações presentes e reduced-motion respeitado', () => {
    // Troca de tela com fade só de opacity (transform quebraria sticky).
    assert.ok(css.includes('@keyframes fluidez-view-in'));
    assert.ok(css.includes('.page-wrap > :not(.error-banner)'));
    // Toast com delay não pisca antes de animar.
    assert.ok(css.includes('animation: toastSlideIn 0.22s ease-out both'));
    // Toque responde onde só havia hover; sem flash cinza.
    assert.ok(css.includes('.option-btn:active:not(:disabled):not(.selected)'));
    assert.ok(css.includes('-webkit-tap-highlight-color: transparent'));
    assert.ok(css.includes('scroll-padding-top: calc(72px'));
    // Reduced-motion reafirmado para as animações novas.
    const reduced = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
    assert.ok(reduced.includes('dialog.nav-drawer:modal[open]'));
    // App não força rolagem suave para quem pediu reduced-motion.
    const app = readFileSync(`${process.cwd()}/src/App.tsx`, 'utf8');
    assert.ok(!app.includes("behavior: 'smooth'"), 'smooth fixo no App');
    assert.ok(app.includes('behavior: scrollBehavior()'));
  });

  test('nenhuma declaração morta removível restou; sem regras vazias', () => {
    assert.deepEqual(safeDeadDecls(rules), []);
    assert.equal(rules.filter((r) => r.decls.length === 0).length, 0);
    assert.ok(!/@media[^{]+\{\s*\}/.test(css), 'sem @media vazio');
  });
});

describe('lotes IBGE unificados em ibgeSeedShared', () => {
  // Hashes do JSON dos exports (434 questões); atualizados na rodada de
  // qualidade do banco (examInfo autoral honesto em ibgeSeedShared).
  const expected: [string, unknown[], string][] = [
    ['IBGE_CES_MATEMATICA', IBGE_CES_MATEMATICA, 'f0ad3f0e88e675d818fbf64297c64297abd9e3be428da7a582a8a1709d387cf3'],
    ['IBGE_CES_PORTUGUES', IBGE_CES_PORTUGUES, '87b71bb8e2de248e815cea3fcebc0fd0034def3197612af8103e8675058a8fcd'],
    ['IBGE_CES_TECNICOS_A', IBGE_CES_TECNICOS_A, '5882357fa1cd4b373d13786e9d2811578f366b5e4a1afade8ae9493f3722c2f6'],
    ['IBGE_CES_TECNICOS_B', IBGE_CES_TECNICOS_B, 'a76c9d76ec327fd73b52076dc9dc42258439050ed033c0b510d4d9da8a0652b3'],
    ['IBGE_CES2_MATEMATICA', IBGE_CES2_MATEMATICA, '30ddc6b7172fa0b68a128f8f22aae1ccfea374f96da483344ee3fc6f3853605d'],
    ['IBGE_CES2_PORTUGUES', IBGE_CES2_PORTUGUES, '27b103b9c94d73af6627063a6133114c9ab27e33bef19c3c411ef1a62e489208'],
    ['IBGE_CES2_TECNICOS', IBGE_CES2_TECNICOS, '39903e6813e992299fe10a6521b983cc1809f82ac163f7ce33a9411ce0e15fad'],
    ['IBGE_CES3_MATEMATICA', IBGE_CES3_MATEMATICA, '763b562d2594b3f0e7931f8e793ce9163c5f33b8eeac3c87fd293309308c6ac0'],
    ['IBGE_CES3_PORTUGUES', IBGE_CES3_PORTUGUES, 'b8620004c0b7134c85109c3e053f4fbd8ba787ac91df039dbc562d0bf486c049'],
    ['IBGE_CES3_TECNICOS', IBGE_CES3_TECNICOS, 'f72162e8b3d351c67d0ded846645cd56fa77308e177591fe137acbb600888773'],
    ['IBGE_HARD_MATEMATICA_A', IBGE_HARD_MATEMATICA_A, 'c981165efdf1f497dbf14dbeac9a4d585b664b48b23127ad05709d23eab40b0c'],
    ['IBGE_HARD_MATEMATICA_B', IBGE_HARD_MATEMATICA_B, 'a273f5791cebdd25004cf6cda31b81e43871ff36087d9b8c33022b3ced4732f6'],
    ['IBGE_HARD_PORTUGUES', IBGE_HARD_PORTUGUES, '1e5169982e97ae742c50139401e9eb806edfeba6bad0bde4184ec2a6a6ca3260'],
    ['IBGE_HARD_TECNICOS_A', IBGE_HARD_TECNICOS_A, 'cb8a2d44265b73db333528c9d2eb51cce3c591695460fe823d63d1c6dcbd245c'],
    ['IBGE_HARD_TECNICOS_B', IBGE_HARD_TECNICOS_B, '6faacdd2a48dd0cc197671e479c9b13270dc8d9753822eeaf8afd2f6e1ee6d4f'],
    ['IBGE_HARD_TECNICOS_C', IBGE_HARD_TECNICOS_C, '03193246678b390434433fede6c5d9ee7b84c4b88550194db8b9c457fd1d727a'],
  ];

  test('exports byte-idênticos aos builders copiados (ids, ordem, gabaritos)', () => {
    let total = 0;
    for (const [name, val, hash] of expected) {
      total += val.length;
      assert.equal(createHash('sha256').update(JSON.stringify(val)).digest('hex'), hash, name);
    }
    assert.equal(total, 434);
  });
});

describe('shared: finiteOr/round2/ERROR_REASONS/normalizeSearch', () => {
  test('finiteOr = finite/finiteOr duplicados anteriores', () => {
    assert.equal(finiteOr(3.5), 3.5);
    assert.equal(finiteOr(0, 9), 0);
    assert.equal(finiteOr(NaN), 0);
    assert.equal(finiteOr(Infinity, 7), 7);
    assert.equal(finiteOr('5', 7), 7);
    assert.equal(finiteOr(null, 7), 7);
    assert.equal(finiteOr(undefined), 0);
  });

  test('round2 idêntico ao duplicado em cutoff/simuladoAnalysis', () => {
    assert.equal(round2(1.234), 1.23);
    assert.equal(round2(1.235), 1.24);
    assert.equal(round2(-0.004), -0);
  });

  test('ERROR_REASONS: ids do storage + labels da UI, sem divergência', () => {
    assert.deepEqual(ERROR_REASONS.map((r) => r.id), ['teoria', 'pegadinha', 'desatencao', 'lei_formula']);
    assert.deepEqual(ERROR_REASONS.map((r) => r.label),
      ['Falta de Teoria', 'Pegadinha da Banca', 'Desatenção', 'Esqueci Lei/Fórmula']);
  });

  test('normalizeSearch = normalize dos topic maps (string válida)', () => {
    assert.equal(normalizeSearch('Português ÇÃÕ'), 'portugues cao');
    assert.equal(normalizeSearch('Regência'), 'regencia');
  });
});
