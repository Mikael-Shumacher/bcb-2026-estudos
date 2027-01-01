import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { parseGabaritoMap, parseQuestionsFromPdfText } from '../src/services/pdfExamImporter';
import {
  fetchEnemPublicQuestions,
  fetchExternalQuestionsApi,
  repairExistingEnemImages,
} from '../src/services/publicExamApi';
import { classifyQuestion } from '../src/services/questionClassifier';
import {
  localTodayISO,
  matchesSearchTokens,
  normalizeSearch,
  sanitizeDownloadFilename,
  searchTokens,
} from '../src/services/shared';

/**
 * QA2 filho C — FUZZING + ACESSIBILIDADE.
 * Entrada adversarial (lixo tipado, unicode/RTL, MBs, números extremos,
 * HTML/script) não pode quebrar, travar, injetar nem gravar lixo silencioso:
 * ou rejeita o item, ou sanitiza com teto. Contraste é calculado das
 * variáveis reais do CSS (temas × concursos × leitor).
 */

const root = process.cwd();
const read = (rel: string) => readFileSync(join(root, rel), 'utf8');

function mockFetch(payload: unknown) {
  (globalThis as { fetch: unknown }).fetch = async () => ({
    ok: true,
    status: 200,
    json: async () => payload,
  });
}
const ext = () =>
  fetchExternalQuestionsApi({ endpointUrl: 'https://api.example/questoes', targetSubjectId: 'portugues' });
const extItem = (extra: Record<string, unknown>) => ({
  statement: 'Pergunta válida aqui?',
  options: ['um', 'dois', 'tres', 'quatro'],
  ...extra,
});

describe('fuzz API externa: gabarito nunca é inventado', () => {
  test('gabarito ausente/inválido/extremo descarta o item (não vira "A")', async () => {
    for (const extra of [
      {},
      { gabarito: 'Z' },
      { gabarito: '' },
      { correctIndex: 99 },
      { correctIndex: -1 },
      { correctIndex: NaN },
      { correctIndex: Infinity },
      { correctIndex: 1.5 },
      { gabarito: 'E' }, // 4 alternativas
      { gabarito: null },
      { gabarito: { letra: 'B' } },
    ]) {
      mockFetch([extItem(extra)]);
      assert.deepEqual(await ext(), [], JSON.stringify(extra));
    }
  });
  test('gabarito válido por letra minúscula ou índice continua importando', async () => {
    mockFetch([extItem({ gabarito: 'b' }), extItem({ correctIndex: 3 })]);
    const qs = await ext();
    assert.deepEqual(qs.map((q) => q.correctIndex), [1, 3]);
  });
  test('endpoint lixo/esquema estranho rejeita com mensagem pt-BR', async () => {
    for (const endpointUrl of ['', '   ', 'não é url', 'javascript:alert(1)', 'data:text/html,x', 'file:///etc/passwd']) {
      await assert.rejects(
        fetchExternalQuestionsApi({ endpointUrl, targetSubjectId: 'portugues' }),
        /URL|Informe/,
        endpointUrl
      );
    }
    await assert.rejects(
      fetchExternalQuestionsApi({ endpointUrl: null as never, targetSubjectId: 'portugues' }),
      /Informe/
    );
  });
});

describe('fuzz API externa: lixo tipado, HTML e tamanhos', () => {
  test('objeto/array onde devia ser texto não vira "[object Object]"', async () => {
    mockFetch([
      extItem({
        gabarito: 'B',
        banca: { nome: 'FGV' },
        topicTitle: ['a', 'b'],
        explanation: { texto: 'x' },
        lawRef: 42,
        ano: 'lixo',
        id: '<script>alert(1)</script>' + 'x'.repeat(5000),
      }),
    ]);
    const [q] = await ext();
    assert.ok(q);
    for (const field of [q.banca, q.topicTitle, q.explanation, q.lawRef, q.statement]) {
      assert.ok(!field.includes('[object Object]'), field);
    }
    assert.ok(q.id.length <= 120, `id com ${q.id.length} caracteres`);
    assert.equal(q.correctIndex, 1);
  });
  test('tetos: 1500 itens viram 1000; enunciado/opção truncados', async () => {
    mockFetch(
      Array.from({ length: 1500 }, (_, i) =>
        extItem({ statement: `P${i} ` + 'x'.repeat(40000), options: ['a'.repeat(9000), 'b', 'c', 'd'], gabarito: 'A' })
      )
    );
    const qs = await ext();
    assert.equal(qs.length, 1000);
    assert.ok(qs[0].statement.length <= 30100);
    assert.ok(qs[0].options[0].length <= 5000);
  });
  test('imagens: javascript/SVG/base64 gigante fora; https e PNG pequeno dentro', async () => {
    mockFetch([
      extItem({
        gabarito: 'A',
        images: [
          'javascript:alert(1)',
          'data:image/svg+xml;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==',
          'data:image/png;base64,' + 'A'.repeat(2_000_000),
          'data:image/png;base64,iVBORw0KGgo=',
          'https://img.example/figura.png',
          'https://img.example/' + 'a'.repeat(3000),
        ],
      }),
    ]);
    const [q] = await ext();
    assert.deepEqual(q.images, [
      'data:image/png;base64,iVBORw0KGgo=',
      'https://img.example/figura.png',
    ]);
  });
  test('unicode/emoji/RTL legítimos preservados; bidi override removido', async () => {
    mockFetch([
      extItem({
        statement: 'Questão 😀 sobre \u05E9\u05DC\u05D5\u05DD e \u202Etexto invertido\u202C aqui?',
        gabarito: 'A',
      }),
    ]);
    const [q] = await ext();
    assert.ok(q.statement.includes('😀'));
    assert.ok(q.statement.includes('\u05E9\u05DC\u05D5\u05DD'));
    assert.ok(!q.statement.includes('\u202E'));
  });
});

const alt = (letter: string, text: string, file: string | null = null) => ({
  letter,
  text,
  file,
  isCorrect: false,
});
const enemBase = {
  title: 'Q1',
  index: 1,
  discipline: 'linguagens',
  language: 'portugues',
  year: 2024,
  context: 'Contexto suficientemente longo para a questão de interpretação proposta.',
  files: [],
  alternativesIntroduction: 'Assinale a correta.',
  correctAlternative: 'B',
};
const enem = () => fetchEnemPublicQuestions({ year: 2024, discipline: 'all', limit: 5 });

describe('fuzz API ENEM', () => {
  test('alternativas fora de ordem são ordenadas por letra (gabarito = letra exibida)', async () => {
    mockFetch({
      questions: [
        {
          ...enemBase,
          alternatives: [alt('B', 'dois'), alt('A', 'um'), alt('E', 'cinco'), alt('C', 'tres'), alt('D', 'quatro')],
        },
      ],
    });
    const [q] = await enem();
    assert.deepEqual(q.options, ['um', 'dois', 'tres', 'quatro', 'cinco']);
    assert.equal(q.correctIndex, 1);
    assert.ok(q.explanation.includes('alternativa B'));
  });
  test('letra duplicada/ausente descarta; imagem javascript: não entra', async () => {
    mockFetch({
      questions: [
        { ...enemBase, alternatives: [alt('A', 'um'), alt('A', 'dois'), alt('C', 'tres'), alt('D', 'quatro')] },
      ],
    });
    assert.deepEqual(await enem(), []);
    mockFetch({
      questions: [
        {
          ...enemBase,
          alternatives: [
            alt('A', 'um', 'javascript:alert(1)'),
            alt('B', 'dois'),
            alt('C', 'tres'),
            alt('D', 'quatro'),
            alt('E', 'cinco'),
          ],
        },
      ],
    });
    const [q] = await enem();
    assert.ok(!q.optionImages?.some((u) => u?.includes('javascript:')));
  });
  test('contexto de 3MB truncado; ano extremo rejeitado antes da URL', async () => {
    mockFetch({
      questions: [
        {
          ...enemBase,
          context: 'x'.repeat(3_000_000),
          alternatives: [alt('A', 'um'), alt('B', 'dois'), alt('C', 'tres'), alt('D', 'quatro'), alt('E', 'cinco')],
        },
      ],
    });
    const [q] = await enem();
    assert.ok(q.statement.length <= 30100, String(q.statement.length));
    for (const year of [NaN, Infinity, 1e308, -5, 2024.5]) {
      await assert.rejects(
        fetchEnemPublicQuestions({ year, discipline: 'all', limit: 5 }),
        /Ano da prova/,
        String(year)
      );
    }
  });
  test('repair tolera item null/id não-string', async () => {
    mockFetch({});
    const r = await repairExistingEnemImages([null as never, { id: 42 } as never]);
    assert.equal(r.fixedCount, 0);
  });
});

describe('fuzz importador PDF (parser puro)', () => {
  const q = (n: number, stem: string) =>
    `Questão ${n} ${stem} A) um B) dois C) tres D) quatro`;
  test('enunciado gigante descarta a questão; lote tem teto de 500', () => {
    const big = q(1, 'enunciado '.repeat(5000));
    assert.deepEqual(parseQuestionsFromPdfText(big, '', { subjectId: 'portugues', bancaName: 'X' }), []);
    const many = Array.from({ length: 600 }, (_, i) =>
      q((i % 200) + 1, `Enunciado suficientemente longo da pergunta ${i} aqui?`)
    ).join(' ');
    assert.equal(
      parseQuestionsFromPdfText(many, '', { subjectId: 'portugues', bancaName: 'X' }).length,
      500
    );
  });
  test('banca com script/bidi/10 mil caracteres é sanitizada e limitada', () => {
    const [item] = parseQuestionsFromPdfText(
      q(1, 'Enunciado suficientemente longo da pergunta aqui?'),
      '',
      { subjectId: 'portugues', bancaName: '\u202E<script>' + 'B'.repeat(10000) }
    );
    assert.ok(item.banca.length <= 120);
    assert.ok(!item.banca.includes('\u202E'));
    assert.ok(item.statement.length < 400);
  });
  test('params lixo não lança; gabarito adversarial termina', () => {
    assert.deepEqual(parseQuestionsFromPdfText('Questão 1 texto', '', null as never), []);
    assert.deepEqual(parseGabaritoMap('Questão '.repeat(100000) + '1 '.repeat(100000)), {});
    assert.deepEqual(parseGabaritoMap('a1-'.repeat(300000)), {});
  });
});

describe('fuzz classificador e busca', () => {
  test('classificador: texto gigante não trava e allSubjects lixo não gera topicId undefined', () => {
    assert.equal(classifyQuestion('palavra '.repeat(250000)), null);
    const r = classifyQuestion('ortografia e acentuação', undefined, [
      { id: 'portugues', name: 'PT', topics: 'abc' },
    ] as never);
    assert.equal(typeof r?.topicId, 'string');
    assert.ok(r?.topicId);
  });
  test('busca: caracteres de regex são literais, sem ReDoS', () => {
    const evil = '[.*+?^${}()|\\';
    assert.deepEqual(searchTokens(evil), ['[.*+?^${}()|\\']);
    assert.ok(matchesSearchTokens(normalizeSearch(`preço ${evil} fim`), searchTokens(evil)));
    assert.ok(!matchesSearchTokens('qualquer texto', searchTokens('(a+)+$')));
  });
  test('busca: consulta colada gigante tem teto de tokens/tamanho', () => {
    const tokens = searchTokens('termo '.repeat(100000));
    assert.ok(tokens.length <= 16);
    assert.ok(searchTokens('x'.repeat(100000))[0].length <= 64);
    assert.equal(matchesSearchTokens(null as never, null as never), false);
    assert.equal(normalizeSearch('😀 Português \u05E9\u05DC\u05D5\u05DD'), '😀 portugues \u05E9\u05DC\u05D5\u05DD');
  });
  test('data inválida não vira NaN-NaN-NaN; nome de download sanitizado', () => {
    assert.match(localTodayISO(new Date('lixo')), /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(sanitizeDownloadFilename('../../etc/passwd'), 'etc-passwd');
    assert.equal(sanitizeDownloadFilename(''), 'arquivo');
    assert.ok(sanitizeDownloadFilename('a'.repeat(500)).length <= 120);
  });
});

// ---------- Contraste calculado das variáveis do CSS ----------
type Vars = Record<string, string>;
function cssBlocks(css: string, selector: RegExp): Vars[] {
  const out: Vars[] = [];
  for (const m of css.matchAll(new RegExp(selector.source + String.raw`\s*\{([^}]*)\}`, 'gm'))) {
    const vars: Vars = {};
    for (const v of m[1].matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) vars[v[1]] = v[2];
    out.push(vars);
  }
  return out;
}
function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}
function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function mix(a: string, b: string, p: number): string {
  return (
    '#' +
    [1, 3, 5]
      .map((i) =>
        Math.round(parseInt(a.slice(i, i + 2), 16) * p + parseInt(b.slice(i, i + 2), 16) * (1 - p))
          .toString(16)
          .padStart(2, '0')
      )
      .join('')
  );
}

describe('acessibilidade: contraste AA de temas × concursos × leitor', () => {
  const css = read('src/styles/app.css').replace(/\/\*[\s\S]*?\*\//g, '');
  // Mescla todos os blocos :root puros em ordem de cascata (variáveis de
  // superfície podem viver num bloco posterior ao de texto).
  const merge = (blocks: Vars[]): Vars => Object.assign({}, ...blocks);
  const baseLight = merge(cssBlocks(css, /:root/));
  const baseDark = { ...baseLight, ...merge(cssBlocks(css, /:root\[data-theme="dark"\]/)) };
  const themes: Record<string, Vars> = { 'base-claro': baseLight, 'base-escuro': baseDark };
  for (const contest of ['bcb', 'iprev', 'ibge', 'enem', 'ita', 'oab', 'tribunal', 'controle']) {
    const light = cssBlocks(css, new RegExp(String.raw`:root\[data-contest="${contest}"\]`))[0];
    const dark = cssBlocks(css, new RegExp(String.raw`:root\[data-contest="${contest}"\]\[data-theme="dark"\]`))[0];
    if (light) themes[`${contest}-claro`] = { ...baseLight, ...light };
    if (dark) themes[`${contest}-escuro`] = { ...baseDark, ...light, ...dark };
  }
  // Leitor: fundo é --surface (background !important), não --bg da página.
  for (const [name, sel] of [['leitor-sepia', /\.reader-theme-sepia/], ['leitor-oled', /\.reader-theme-oled/]] as const) {
    const block = cssBlocks(css, sel)[0];
    themes[name] = { ...baseLight, ...block, '--bg': block['--surface'] };
  }
  const accentInkPct = Number(/--accent-ink: color-mix\(in srgb, var\(--accent\) (\d+)%/.exec(css)?.[1]) / 100;

  test('texto normal >= 4,5:1 em todos os pares de tokens', () => {
    const failures: string[] = [];
    for (const [name, vars] of Object.entries(themes)) {
      const v = { ...vars, '--accent-ink': mix(vars['--accent'], vars['--text'], accentInkPct) };
      const pairs: [string, string][] = [];
      for (const fg of ['--text', '--muted', '--brand', '--accent-ink', '--success', '--danger', '--warning']) {
        for (const bg of ['--bg', '--surface', '--surface-2']) pairs.push([fg, bg]);
      }
      pairs.push(
        ['--brand-contrast', '--brand'],
        ['--on-success', '--success'],
        ['--on-danger', '--danger']
      );
      for (const [fg, bg] of pairs) {
        if (!v[fg] || !v[bg]) continue;
        const r = ratio(v[fg], v[bg]);
        if (r < 4.5) failures.push(`${name} ${fg} sobre ${bg} = ${r.toFixed(2)}:1`);
      }
    }
    assert.deepEqual(failures, []);
  });

  test('outline de foco (brand a 80%) >= 3:1 sobre a superfície', () => {
    assert.ok(css.includes('color-mix(in srgb, var(--brand) 80%, transparent)'));
    for (const [name, vars] of Object.entries(themes)) {
      const r = ratio(mix(vars['--brand'], vars['--surface'], 0.8), vars['--surface']);
      assert.ok(r >= 3, `${name}: foco ${r.toFixed(2)}:1`);
    }
  });
});

describe('acessibilidade: modais, toasts, busca e movimento (estático)', () => {
  const css = read('src/styles/app.css');
  test('toast anuncia uma vez só: erro=alert, demais=status, sem live no contêiner', () => {
    const toast = read('src/components/Toast.tsx');
    assert.ok(!toast.includes('aria-live'));
    assert.ok(toast.includes("t.kind === 'error' ? 'alert' : 'status'"));
  });
  test('paleta: opções fora da tabulação, grupos rotulados, contagem anunciada', () => {
    const palette = read('src/components/CommandPalette.tsx');
    assert.ok(palette.includes('tabIndex={-1}'));
    assert.ok(palette.includes('role="group" aria-label={category}'));
    assert.ok(palette.includes('className="sr-only" role="status"'));
    assert.ok(palette.includes('maxLength={200}'));
    assert.ok(css.includes('.sr-only {'));
  });
  test('modal nativo: foco inicial no título e retorno ao abridor', () => {
    const hook = read('src/components/useModalDialog.ts');
    assert.ok(hook.includes('showModal()'));
    assert.ok(hook.includes("querySelector<HTMLElement>('h1, h2')"));
    assert.ok(hook.includes('opener.isConnected'));
    const app = read('src/App.tsx');
    assert.ok(app.includes('aria-labelledby="characterization-dialog-title"'));
    assert.ok(app.includes('id="characterization-dialog-title"'));
  });
  test('veredito de questão já é anunciado (role=status)', () => {
    for (const file of ['src/components/QuestionsView.tsx', 'src/components/ReviewView.tsx']) {
      const src = read(file);
      assert.ok(src.includes('verdict-success" role="status"'), file);
      assert.ok(src.includes('verdict-danger" role="status"'), file);
    }
  });
  test('reduced-motion cobre duração e delay; 320px sem rolagem da página', () => {
    assert.ok(css.includes('animation-delay: 0ms !important'));
    assert.ok(css.includes('transition-delay: 0ms !important'));
    assert.ok(css.includes('overflow-x: clip'));
    assert.ok(css.includes('max-width: min(540px, calc(100vw - 24px - env(safe-area-inset-left')); // dialog
    assert.ok(css.includes('max-width: min(620px, calc(100vw - 24px - env(safe-area-inset-left')); // paleta
    // Única rolagem horizontal é interna e contida (kanban/abas/heatmap).
    assert.ok(css.includes('.kanban-scroll {'));
  });
  test('nenhum HTML de usuário é injetado (sem dangerouslySetInnerHTML)', () => {
    for (const file of [
      'src/components/FormattedText.tsx',
      'src/components/CommandPalette.tsx',
      'src/components/Toast.tsx',
    ]) {
      assert.ok(!/dangerouslySetInnerHTML\s*[=:{]/.test(read(file)), file);
    }
  });
});
