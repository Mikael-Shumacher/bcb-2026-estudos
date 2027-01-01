/**
 * Regressões da auditoria visual Questões+Simulado+Revisão (sem DOM):
 * rótulos/números errados, empty-state mentiroso, truncamento silencioso,
 * contraste da tag de disciplina no tema escuro e os estados/overflow do
 * bloco append-only no fim do app.css.
 * Rodar: esbuild scripts/testes-qa-visual-questoes.ts --bundle
 *   --platform=node --outfile=/tmp/qa-visual-questoes.cjs
 *   && node --test /tmp/qa-visual-questoes.cjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import { CHEAT_SHEETS } from '../src/data/reviewContent';

// Rodar da raiz do repo (como os demais scripts/testes-qa-*.ts).
const src = (name: string) =>
  readFileSync(`${process.cwd()}/src/components/${name}`, 'utf8');
const questions = src('QuestionsView.tsx');
const simulados = src('SimuladosView.tsx');
const review = src('ReviewView.tsx');
const analysis = src('SimuladoAnalysis.tsx');
const media = src('QuestionMedia.tsx');
const css = readFileSync(`${process.cwd()}/src/styles/app.css`, 'utf8');

describe('rótulos e números', () => {
  test('dificuldade com acento (não FACIL/MEDIO/DIFICIL)', () => {
    assert.doesNotMatch(questions, /difficulty\.toUpperCase\(\)/);
    assert.match(questions, /facil: 'FÁCIL', medio: 'MÉDIO', dificil: 'DIFÍCIL'/);
  });

  test('timer da questão em m:ss, não segundos crus (125s)', () => {
    assert.doesNotMatch(questions, /\{questionSec\}s/);
    assert.match(questions, /Math\.floor\(questionSec \/ 60\)/);
  });

  test('banca do IBGE é Cesgranrio, não FGV', () => {
    assert.doesNotMatch(questions, /FGV \(IBGE/);
    assert.match(questions, /Cesgranrio \(IBGE \/ Banco do Brasil\)/);
  });

  test('nota/peso do simulado com vírgula decimal (pt-BR)', () => {
    assert.doesNotMatch(simulados, /\.toFixed\(1\)\} \//);
    assert.match(simulados, /score\.toFixed\(1\)\.replace\('\.', ','\)/);
    assert.match(simulados, /weight\.toFixed\(1\)\.replace\('\.', ','\)/);
  });

  test('decorebas: contagem de matérias é derivada, não "18" fixo', () => {
    assert.doesNotMatch(review, /18 matérias/);
    assert.match(review, /new Set\(CHEAT_SHEETS\.map\(\(cs\) => cs\.subjectId\)\)\.size/);
    // Hoje são 23 matérias com tabela (o rótulo antigo dizia 18).
    assert.equal(new Set(CHEAT_SHEETS.map((cs) => cs.subjectId)).size, 23);
  });
});

describe('empty-state e truncamento honestos', () => {
  test('flashcards: matéria sem cartões não diz "tudo revisado" nem tem botão morto', () => {
    assert.match(review, /Nenhum flashcard nesta matéria/);
    assert.match(review, /onlyDue && subjectHasCards/);
    // O botão de saída limpa matéria E "apenas pendentes".
    assert.match(review, /setOnlyDue\(false\);\s*setSubjectFilter\('all'\);/);
  });

  test('stat "Revisar Hoje (fila)" muda de cor pelo total da fila', () => {
    assert.match(review, /color: due\.total > 0 \? 'var\(--warning\)'/);
  });

  test('listas cortadas avisam (histórico 10, agenda 12, perdas top 5)', () => {
    assert.match(simulados, /Mostrando os 10 mais recentes de/);
    assert.match(review, /Mostrando as 12 próximas de/);
    assert.match(analysis, /maiores de \$\{analysis\.pointLosses\.length\}/);
  });

  test('PDFs de outro concurso (fallback) são identificados como tal', () => {
    assert.match(simulados, /relatedPapers\.length === 0/);
    assert.match(simulados, /Ainda não há caderno oficial deste concurso/);
  });

  test('feedback do importar não vaza para outra aba do modal', () => {
    assert.equal(
      (questions.match(/setImportFeedback\(null\); \}\}/g) ?? []).length,
      5,
    );
  });
});

describe('contraste da tag de disciplina (tema escuro)', () => {
  // Pior caso medido: cor #1e3a8a misturada ao texto claro sobre fundo
  // tingido — 62% da cor dava 4,05:1 (< AA 4,5); 55% dá 4,78:1.
  const rgb = (hex: string) =>
    [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const mix = (a: string, b: string, pctA: number) => {
    const ca = rgb(a);
    const cb = rgb(b);
    return ca.map((v, i) => (pctA / 100) * v + (1 - pctA / 100) * cb[i]);
  };
  const lum = (c: number[]) => {
    const f = (x: number) =>
      x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  };
  const contrast = (a: number[], b: number[]) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };

  test('55% da cor da disciplina passa AA no pior caso escuro', () => {
    const text = '#e6f4fc'; // IBGE escuro
    const surface = '#0b2030';
    const worst = '#1e3a8a';
    const bg = mix(worst, surface, 15);
    assert.ok(contrast(mix(worst, text, 62), bg) < 4.5);
    assert.ok(contrast(mix(worst, text, 55), bg) >= 4.5);
    for (const code of [questions, simulados, review]) {
      assert.doesNotMatch(code, /62%, var\(--text\)/);
      assert.match(code, /55%, var\(--text\)/);
    }
  });
});

describe('CSS append-only da auditoria', () => {
  test('sticky do simulado compacta em 320–480px sem esconder texto', () => {
    assert.match(css, /@media \(max-width: 480px\) \{\s*\.simulado-sticky-bar/);
    assert.match(css, /@media \(max-width: 360px\) \{[^}]*\.simulado-sticky-bar \.pill svg/);
  });

  test('alternativa travada (aria-disabled) sem hover/cursor de clicável', () => {
    assert.match(css, /\.option-btn\[aria-disabled="true"\] \{\s*cursor: default;/);
  });

  test('folha de filtros: safe-area lateral e sticky sem corte', () => {
    assert.match(css, /\.filter-panel \{\s*padding-left: calc\(16px \+ env\(safe-area-inset-left/);
    assert.match(css, /\.filter-sheet-foot \{\s*margin-bottom: calc\(-14px/);
  });

  test('chip de filtro com alvo de toque ≥40px; details com chevron', () => {
    assert.match(css, /@media \(pointer: coarse\) \{\s*\.filter-chip \{\s*min-height: 40px;/);
    assert.match(css, /\.sim-details-summary::after/);
    assert.equal((simulados.match(/sim-details-summary/g) ?? []).length, 3);
  });

  test('figura da questão reserva altura (sem layout shift ao carregar)', () => {
    assert.match(media, /minHeight: 120/);
  });

  test('folha de filtros mobile prende o foco e devolve ao fechar', () => {
    assert.match(questions, /filterPanelRef/);
    assert.match(questions, /filterBtnRef\.current\?\.focus/);
  });
});
