/**
 * QA+Design (Questões/Simulado/Revisão): regressões de layout/a11y que
 * dá para travar sem DOM — estrutura do TSX (sem botão dentro de botão,
 * estados anunciados) e
 * o parser de texto (incisos longos não estouram a estrutura).
 * Rodar: esbuild scripts/testes-qa-design-questoes.ts --bundle
 *   --platform=node --outfile=/tmp/qa-design.cjs && node /tmp/qa-design.cjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import { parseQuestionText } from '../src/components/FormattedText';

// Rodar da raiz do repo (como os demais scripts/testes-qa-*.ts).
const src = (name: string) =>
  readFileSync(`${process.cwd()}/src/components/${name}`, 'utf8');

const questions = src('QuestionsView.tsx');
const simulados = src('SimuladosView.tsx');
const analysis = src('SimuladoAnalysis.tsx');
const review = src('ReviewView.tsx');
const media = src('QuestionMedia.tsx');
const characterization = src('QuestionCharacterizationReview.tsx');

describe('alternativas com figura: sem botão dentro de botão', () => {
  // QuestionOptionMedia tem botão "Ampliar"; dentro do <button class=
  // "option-btn"> vira interativo aninhado (HTML inválido, leitor de
  // tela confuso). A figura tem que ser irmã do botão da alternativa.
  for (const [name, code] of [
    ['QuestionsView', questions],
    ['SimuladosView', simulados],
    ['ReviewView', review],
  ] as const) {
    test(`${name}: figura fora do option-btn`, () => {
      const mediaAt = code.indexOf('<QuestionOptionMedia');
      assert.ok(mediaAt > 0, 'uso de QuestionOptionMedia não encontrado');
      const before = code.slice(Math.max(0, mediaAt - 900), mediaAt);
      assert.ok(
        before.includes('</button>'),
        'QuestionOptionMedia ainda está dentro do botão da alternativa',
      );
    });
  }
});

describe('estados anunciados e foco', () => {
  test('simulado: alternativa selecionada tem aria-pressed', () => {
    assert.match(simulados, /aria-pressed=\{selections\[q\.id\] === idx\}/);
  });

  test('simulado: barra de progresso é progressbar de verdade', () => {
    assert.match(simulados, /role="progressbar"[^>]*aria-valuenow=\{progressPct\}/s);
  });

  test('flashcard: aria-label não esconde o conteúdo do cartão', () => {
    assert.doesNotMatch(review, /aria-label=\{\s*flipped \? 'Cartão virado/);
    assert.doesNotMatch(review, /aria-label=\{flipped \? 'Cartão virado/);
  });

  test('atalhos globais não agem com dialog aberto (zoom/importar)', () => {
    for (const code of [questions, simulados, review]) {
      assert.match(code, /dialog\[open\]/);
    }
  });

  test('filtro de questões aberto bloqueia atalhos da questão atrás', () => {
    assert.match(questions, /if \(importOpen \|\| showFilters\) return;/);
  });
});

describe('classificação de questões (caderno de erros/importadas)', () => {
  test('salvar a sugestão da IA é possível sem editar nada', () => {
    assert.doesNotMatch(
      characterization,
      /disabled=\{cur\.subjectId === suggestion\.subjectId/,
    );
    assert.match(characterization, /handleSave\(question\.id, cur\)/);
  });

  test('trocar disciplina semeia pending e troca o tópico junto', () => {
    assert.match(characterization, /handleSelectSubject\(question\.id, suggestion,/);
    assert.match(characterization, /topics\[0\]\?\.id/);
  });

  test('labels associados aos selects (htmlFor/id)', () => {
    assert.match(characterization, /htmlFor=\{`\$\{uid\}-subj-\$\{question\.id\}`\}/);
    assert.match(characterization, /id=\{`\$\{uid\}-topic-\$\{question\.id\}`\}/);
  });
});

describe('mídia da questão', () => {
  test('figura de alternativa: erro não vaza para a próxima questão', () => {
    assert.match(media, /useEffect\(\(\) => \{\s*setFailed\(false\);/);
  });

  test('zoom: título não é segundo h1 da página', () => {
    assert.doesNotMatch(media, /<h1 id=\{titleId\}/);
  });
});

describe('análise pós-simulado: números seguros', () => {
  test('fmt/Bar toleram NaN/Infinity (registro antigo corrompido)', () => {
    assert.match(analysis, /Number\.isFinite\(value\)/);
    assert.match(analysis, /Number\.isFinite\(rawPct\)/);
  });

  test('scroll até a revisão respeita reduced-motion', () => {
    assert.match(simulados, /prefers-reduced-motion: reduce/);
  });
});

describe('parser: alternativas/enunciado longos', () => {
  test('incisos longos continuam itens com marcador (hanging indent)', () => {
    const long = 'palavra '.repeat(40).trim();
    const blocks = parseQuestionText(
      `Analise as afirmativas: I. ${long}; II. ${long}. Assinale a correta.`,
    );
    const items = blocks.find((b) => b.kind === 'items');
    assert.ok(items && items.kind === 'items' && items.items.length === 2);
    assert.equal(items.items[0].marker, 'I.');
  });

  test('texto vazio não gera bloco (sem caixa vazia na tela)', () => {
    assert.deepEqual(parseQuestionText('   '), []);
  });
});
