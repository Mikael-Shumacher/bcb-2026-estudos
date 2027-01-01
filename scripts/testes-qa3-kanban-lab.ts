/**
 * QA3 — Kanban/Lab/Patente/contraste (frente qa3-kanban-lab).
 *
 * Trava as correções sutis da rodada:
 * 1. Kanban: mover tarefa por toque (seletor de estágio no cartão), sem
 *    depender do arrastar HTML5 (inexistente no celular) nem só das
 *    setas de um em um; coluna vazia não diz "Solte aqui" no toque.
 * 2. Lab Visual: uma legenda só (blocos do palco OU lista, nunca os dois
 *    com o detalhe repetido).
 * 3. Heatmap de constância estica no desktop e fica intacto no mobile.
 * 4. Hero da Patente acompanha o tema do concurso (--hero-gradient /
 *    --hero-cta-*) com contraste AA recalculado nos 11 temas.
 * 5. Tag de disciplina/concurso: Dashboard 62% -> 45% e Edital 62% ->
 *    55% (receita de Questões), AA recalculado no pareamento real.
 *
 * Rodar avulso: esbuild scripts/testes-qa3-kanban-lab.ts --bundle
 * --platform=node --outfile=node_modules/.cache/qa3.cjs && node ...cjs
 * (o import em scripts/testes.ts é do coordenador da rodada).
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import { getContestTheme } from '../src/data/contestThemes';

const css = readFileSync('src/styles/app.css', 'utf8');
const kanban = readFileSync('src/components/KanbanBoardSection.tsx', 'utf8');
const lab = readFileSync('src/components/VisualLab.tsx', 'utf8');
const dashboard = readFileSync('src/components/DashboardView.tsx', 'utf8');
const edital = readFileSync('src/components/EditalView.tsx', 'utf8');
const questoes = readFileSync('src/components/QuestionsView.tsx', 'utf8');

/** Bloco append-only desta frente, até o próximo marcador qa* ou o fim. */
function qa3Block(): string {
  const start = css.indexOf('/* qa3-kanban-lab */');
  assert.ok(start >= 0, 'marcador /* qa3-kanban-lab */ ausente em app.css');
  const rest = css.slice(start);
  const next = rest.slice(10).search(/\n\/\* qa\d/);
  return next >= 0 ? rest.slice(0, next + 10) : rest;
}

// --- contraste (WCAG 2.x) -------------------------------------------------
type Rgb = [number, number, number];
const hex = (h: string): Rgb => {
  const n = h.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)) as Rgb;
};
const mix = (a: Rgb, b: Rgb, pctA: number): Rgb =>
  a.map((v, i) => (v * pctA + b[i] * (100 - pctA)) / 100) as Rgb;
const over = (fg: Rgb, alpha: number, bg: Rgb): Rgb =>
  fg.map((v, i) => v * alpha + bg[i] * (1 - alpha)) as Rgb;
function luminance([r, g, b]: Rgb): number {
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// --- tokens de tema resolvidos da cascata real -----------------------------
const cssSemComentarios = css.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));
function varsOf(selectorPattern: RegExp): Record<string, string> {
  const m = cssSemComentarios.match(selectorPattern);
  if (!m) return {};
  return Object.fromEntries(
    [...m[1].matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((d) => [d[1], d[2].trim()])
  );
}
const rootVars: Record<string, string> = {};
for (const m of cssSemComentarios.matchAll(/(?<!\S):root\s*\{([^}]*)\}/g)) {
  Object.assign(
    rootVars,
    Object.fromEntries([...m[1].matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((d) => [d[1], d[2].trim()]))
  );
}
const genericDark = varsOf(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/);
const THEMES = [
  'bcb', 'iprev', 'ibge', 'enem', 'ita', 'oab',
  'tribunal', 'controle', 'transito', 'bancario', 'previdencia',
] as const;
function themeVars(theme: string, dark: boolean): Record<string, string> {
  const light = { ...rootVars, ...varsOf(new RegExp(`:root\\[data-contest="${theme}"\\]\\s*\\{([^}]*)\\}`)) };
  if (!dark) return light;
  return {
    ...light,
    ...genericDark,
    ...varsOf(new RegExp(`:root\\[data-contest="${theme}"\\]\\[data-theme="dark"\\]\\s*\\{([^}]*)\\}`)),
  };
}

describe('QA3 Kanban: mover por toque', () => {
  test('cartão tem seletor de estágio que move para qualquer coluna', () => {
    assert.match(kanban, /className="select kanban-stage-select"/);
    assert.match(kanban, /value=\{stage\.id\}/);
    assert.match(kanban, /onMoveKanbanTask\?\.\(task\.id, e\.target\.value as KanbanTaskStage\)/);
    assert.match(kanban, /aria-label=\{`Estágio de "\$\{taskTitle\}": toque para mover`\}/);
    // Opções vêm da mesma lista de estágios das colunas (sem divergir).
    assert.match(kanban, /\{STAGES\.map\(\(s\) => \(\s*<option key=\{s\.id\} value=\{s\.id\}>/);
  });

  test('coluna vazia: "Solte aqui" só com mouse; no toque aponta o seletor', () => {
    assert.match(kanban, /kanban-empty-drag">Solte aqui</);
    assert.match(kanban, /kanban-empty-touch">\s*Nenhuma tarefa — mova pelo seletor no cartão/);
    const block = qa3Block();
    assert.match(block, /\.kanban-empty-touch \{ display: none; \}/);
    const coarse = block.slice(block.indexOf('@media (pointer: coarse)'));
    assert.ok(coarse.includes('.kanban-empty-drag { display: none; }'));
    assert.ok(coarse.includes('.kanban-empty-touch { display: inline; }'));
  });

  test('alvos de toque do cartão têm 44px no ponteiro grosso', () => {
    const block = qa3Block();
    assert.match(block, /@media \(pointer: coarse\) \{\s*\.kanban-stage-select \{ min-height: 44px;/);
    assert.match(block, /\.kanban-move-btn \{ min-width: 44px; min-height: 44px; \}/);
  });
});

describe('QA3 Lab Visual: uma legenda só', () => {
  test('lista da legenda só aparece quando o palco não mostra os blocos', () => {
    assert.match(
      lab,
      /const stageShowsLegendBlocks = !\(sceneId === 'memory_palace' && subjectStats\.length > 0\);/
    );
    // Palco e lista usam a mesma condição (não podem coexistir).
    assert.match(lab, /\{!stageShowsLegendBlocks \? \(/);
    assert.match(lab, /\{stageShowsLegendBlocks \? \(/);
    // Blocos do palco + lista = 2 renders da legenda, um de cada vez.
    assert.equal(lab.match(/activeMeta\.legend\.map/g)?.length, 2);
    assert.equal(lab.match(/legend-item-btn/g)?.length, 1);
  });

  test('detalhe do item selecionado aparece uma vez, com dica quando nada foi tocado', () => {
    // selectedLegend.detail: leitura em voz alta + caixa de detalhe.
    assert.equal(lab.match(/selectedLegend\.detail/g)?.length, 2);
    assert.match(lab, /Toque em um bloco do diagrama para ver o detalhe dele aqui\./);
  });
});

describe('QA3 heatmap de constância no desktop', () => {
  test('>=769px: grade fluida de 12 colunas ocupando o card', () => {
    const block = qa3Block();
    assert.match(block, /@media \(min-width: 769px\) \{/);
    assert.match(block, /\.heatmap-grid \{\s*width: 100%;\s*grid-template-columns: repeat\(12, minmax\(0, 1fr\)\);/);
    assert.match(block, /\.heatmap-grid \.heatmap-cell \{\s*width: auto;\s*height: auto;/);
    // Célula da legenda (fora da grade) não é esticada junto.
    assert.doesNotMatch(block, /(?<!\.heatmap-grid )\.heatmap-cell \{[^}]*width: auto/);
  });

  test('mobile intacto: base continua 14px com scroll horizontal', () => {
    assert.match(css, /\.heatmap-grid \{\s*display: grid;\s*grid-template-rows: repeat\(7, 14px\);\s*grid-auto-flow: column;\s*grid-auto-columns: 14px;/);
    assert.match(css, /\.heatmap-scroll \{\s*overflow-x: auto;/);
  });
});

describe('QA3 hero da Patente acompanha o tema', () => {
  const block = qa3Block();

  test('usa os tokens do tema, sem navy/dourado fixos no bloco', () => {
    assert.match(block, /\.prog-hero \{\s*background:[\s\S]*?var\(--hero-gradient\);/);
    assert.match(block, /border-color: var\(--hero-border\);/);
    assert.match(block, /\.prog-hero-tag,\s*\.prog-hero-xp \{\s*background: var\(--hero-cta-bg\);\s*color: var\(--hero-cta-text\);/);
    assert.match(block, /\.prog-hero \.progress-fill \{\s*background: var\(--hero-cta-bg\);/);
    assert.doesNotMatch(block, /#0a2d4c|#071b2f|#f7d16c/i);
  });

  test('contraste AA recalculado nos 11 temas (pior fundo do gradiente)', () => {
    // Scrim e alfas de texto lidos do próprio bloco, não copiados.
    const scrimAlphas = [...block.matchAll(/rgb\(3 10 20 \/ ([\d.]+)\)/g)].map((m) => Number(m[1]));
    assert.ok(scrimAlphas.length >= 3, 'scrim do hero não encontrado');
    const scrimMin = Math.min(...scrimAlphas.slice(0, 3));
    const nextAlpha = Number(block.match(/\.prog-hero-next \{ color: rgb\(255 255 255 \/ ([\d.]+)\)/)?.[1]);
    const legacyAlpha = Number(block.match(/\.prog-hero-legacy \{ color: rgb\(255 255 255 \/ ([\d.]+)\)/)?.[1]);
    const trackAlpha = Number(
      block.match(/\.prog-hero \.progress-track \{\s*background: rgb\(3 10 20 \/ ([\d.]+)\)/)?.[1]
    );
    const white: Rgb = [255, 255, 255];
    const scrim: Rgb = [3, 10, 20];

    for (const theme of THEMES) {
      // Hero não muda no escuro: nenhum bloco dark redefine os tokens.
      const darkVars = varsOf(
        new RegExp(`:root\\[data-contest="${theme}"\\]\\[data-theme="dark"\\]\\s*\\{([^}]*)\\}`)
      );
      assert.equal(darkVars['--hero-gradient'], undefined, `${theme}: dark redefine hero`);

      const vars = themeVars(theme, false);
      const gradient = vars['--hero-gradient'];
      const stops = [...gradient.matchAll(/#[0-9a-f]{6}/gi)].map((m) => hex(m[0]));
      const overlays = [...gradient.matchAll(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/g)].map(
        (m) => ({ rgb: [Number(m[1]), Number(m[2]), Number(m[3])] as Rgb, alpha: Number(m[4]) })
      );
      assert.ok(stops.length >= 2, `${theme}: stops do hero`);
      // Pior fundo conservador: overlay cheio sobre cada stop, sob o
      // trecho mais leve do scrim.
      const bgs = [...stops, ...overlays.flatMap((o) => stops.map((s) => over(o.rgb, o.alpha, s)))].map(
        (b) => over(scrim, scrimMin, b)
      );
      const worst = (fg: (bg: Rgb) => Rgb) => Math.min(...bgs.map((bg) => contrast(fg(bg), bg)));
      assert.ok(worst(() => white) >= 4.5, `${theme}: nome da patente ${worst(() => white).toFixed(2)}`);
      assert.ok(
        worst((bg) => over(white, nextAlpha, bg)) >= 4.5,
        `${theme}: próximo nível ${worst((bg) => over(white, nextAlpha, bg)).toFixed(2)}`
      );
      assert.ok(
        worst((bg) => over(white, legacyAlpha, bg)) >= 4.5,
        `${theme}: nota/legado ${worst((bg) => over(white, legacyAlpha, bg)).toFixed(2)}`
      );
      // Tag/XP: texto CTA sobre o gradiente CTA do tema.
      const ctaStops = [...vars['--hero-cta-bg'].matchAll(/#[0-9a-f]{6}/gi)].map((m) => hex(m[0]));
      const ctaText = hex(vars['--hero-cta-text']);
      const tagWorst = Math.min(...ctaStops.map((s) => contrast(ctaText, s)));
      assert.ok(tagWorst >= 4.5, `${theme}: tag/XP ${tagWorst.toFixed(2)}`);
      // Barra: preenchimento distinguível do trilho (>= 3:1, não-texto).
      const fillWorst = Math.min(
        ...ctaStops.flatMap((fill) => bgs.map((bg) => contrast(fill, over(scrim, trackAlpha, bg))))
      );
      assert.ok(fillWorst >= 3, `${theme}: barra/trilho ${fillWorst.toFixed(2)}`);
    }
  });
});

describe('QA3 tag de disciplina/concurso: AA recalculado', () => {
  const dashPct = Number(
    dashboard.match(/const themeInk = \(rawColor: string\) => `color-mix\(in srgb, \$\{rawColor\} (\d+)%/)?.[1]
  );
  const editalPct = Number(
    edital.match(/color: `color-mix\(in srgb, \$\{subj\.color\} (\d+)%, var\(--text\)\)`/)?.[1]
  );
  const questoesPct = Number(
    questoes.match(/color: `color-mix\(in srgb, \$\{SUBJECT_MAP\[currentQuestion\.subjectId\]\?\.color \?\? '#888'\} (\d+)%/)?.[1]
  );

  test('percentuais saíram dos 62% e o Edital segue a receita de Questões', () => {
    assert.ok(dashPct > 0 && dashPct < 62, `Dashboard themeInk ${dashPct}%`);
    assert.equal(editalPct, questoesPct, `Edital ${editalPct}% vs Questões ${questoesPct}%`);
  });

  test('Edital: disciplinas do concurso ativo x tema dele, claro/escuro >= 4.5', () => {
    let worst = { ratio: Infinity, where: '' };
    for (const cfg of Object.values(BUILTIN_CONTEST_CONFIGS)) {
      const theme = getContestTheme(cfg).themeKey;
      for (const dark of [false, true]) {
        const vars = themeVars(theme, dark);
        const text = hex(vars['--text']);
        const surface = hex(vars['--surface']);
        for (const subj of cfg.subjects) {
          const color = hex(subj.color);
          const ratio = contrast(mix(color, text, editalPct), over(color, 0.14, surface));
          if (ratio < worst.ratio) worst = { ratio, where: `${cfg.id}/${dark ? 'escuro' : 'claro'}/${subj.id}` };
          assert.ok(ratio >= 4.5, `${cfg.id} ${dark ? 'escuro' : 'claro'} ${subj.id}: ${ratio.toFixed(2)}`);
        }
      }
    }
    assert.ok(worst.ratio >= 4.5, `pior caso ${worst.where}: ${worst.ratio.toFixed(2)}`);
  });

  test('Dashboard: cor de cada concurso x qualquer tema ativo, claro/escuro >= 4.5', () => {
    // A lista de concursos mostra todas as cores sob o tema ativo; o fundo
    // da tag é surface-2 a 60% sobre o card (surface, ou brand a 7% no
    // concurso atual).
    let worst = { ratio: Infinity, where: '' };
    for (const cfg of Object.values(BUILTIN_CONTEST_CONFIGS)) {
      const color = hex(cfg.color);
      for (const theme of THEMES) {
        for (const dark of [false, true]) {
          const vars = themeVars(theme, dark);
          const text = hex(vars['--text']);
          const surface = hex(vars['--surface']);
          const surface2 = hex(vars['--surface-2']);
          const brand = hex(vars['--brand']);
          for (const parent of [surface, over(brand, 0.07, surface)]) {
            const ratio = contrast(mix(color, text, dashPct), over(surface2, 0.6, parent));
            if (ratio < worst.ratio) {
              worst = { ratio, where: `${cfg.id} no tema ${theme}/${dark ? 'escuro' : 'claro'}` };
            }
            assert.ok(
              ratio >= 4.5,
              `${cfg.id} no tema ${theme} ${dark ? 'escuro' : 'claro'}: ${ratio.toFixed(2)}`
            );
          }
        }
      }
    }
    assert.ok(worst.ratio >= 4.5, `pior caso ${worst.where}: ${worst.ratio.toFixed(2)}`);
  });
});
