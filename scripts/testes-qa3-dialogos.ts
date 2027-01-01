/**
 * QA3 — offline honesto + diálogos/importação (sem DOM):
 * 1. falha ao baixar o banco de questões vira estado de erro com retry,
 *    não tela vazia culpando os filtros;
 * 2. pill Online/Offline visível no mobile (ícone, sem estourar 320px);
 * 3. cabeçalho de diálogo sticky (fechar sempre visível);
 * 4. "Criar Concurso" manual sem padrões inventados virando dado real;
 * 5. importação "Substituir tudo" só aplica após confirmação;
 * 6. feedback erro x sucesso com cores distintas no Criar/Importar;
 * 7. ContestDialog sem o width fantasma de 740px (CSS limita a 540px).
 * Rodar avulso:
 *   esbuild scripts/testes-qa3-dialogos.ts --bundle --platform=node
 *     --outfile=/tmp/qa3-dialogos.cjs && node --test /tmp/qa3-dialogos.cjs
 * Integração (coordenador): importar em scripts/testes.ts.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import { attemptQuestionBankLoad } from '../src/components/QuestionBankGate';
import { buildCustomContestProfile } from '../src/components/ContestDialog';
import { describeReplaceImport } from '../src/components/SettingsDialog';
import type { UserStudyState } from '../src/types';

// Rodar da raiz do repo (como os demais scripts/testes-qa-*.ts).
const src = (name: string) =>
  readFileSync(`${process.cwd()}/src/components/${name}`, 'utf8');
const gate = src('QuestionBankGate.tsx');
const questions = src('QuestionsView.tsx');
const contest = src('ContestDialog.tsx');
const settings = src('SettingsDialog.tsx');
const app = readFileSync(`${process.cwd()}/src/App.tsx`, 'utf8');
const css = readFileSync(`${process.cwd()}/src/styles/app.css`, 'utf8');
const qa3Css = css.slice(css.indexOf('/* qa3-dialogos */'));

describe('1. banco de questões: erro de carga honesto com retry', () => {
  test('carga que resolve -> ready; que rejeita -> error (sem lançar)', async () => {
    assert.equal(await attemptQuestionBankLoad(async () => {}), 'ready');
    assert.equal(
      await attemptQuestionBankLoad(async () => {
        throw new Error('offline');
      }),
      'error'
    );
  });

  test('retry após falha pode dar certo (não fica preso no erro)', async () => {
    let calls = 0;
    const flaky = async () => {
      calls += 1;
      if (calls === 1) throw new Error('rede caiu');
    };
    assert.equal(await attemptQuestionBankLoad(flaky), 'error');
    assert.equal(await attemptQuestionBankLoad(flaky), 'ready');
  });

  test('gate distingue loading/ready/error e tenta de novo ao reconectar', () => {
    assert.match(gate, /type QuestionBankStatus = 'loading' \| 'ready' \| 'error'/);
    assert.match(gate, /window\.addEventListener\('online', onOnline\)/);
    // O finally que liberava a tela em silêncio não existe mais.
    assert.doesNotMatch(gate, /\.finally\(/);
  });

  test('Questões: banner de erro + vazio de erro ≠ vazio de filtro', () => {
    assert.match(questions, /<QuestionBankErrorBanner/);
    assert.match(questions, /bankError \? \(/);
    assert.match(questions, /O banco de questões não foi baixado/);
    assert.match(questions, /Isso não é efeito dos filtros/);
    assert.match(questions, /Tentar baixar de novo/);
    // O vazio de filtro continua existindo para quando o banco carregou.
    assert.match(questions, /Nenhuma questão encontrada para esses filtros\./);
  });
});

describe('2. pill Online/Offline visível no mobile', () => {
  test('bloco qa3 reexibe a pill ≤768px compacta (sem min 44px)', () => {
    assert.match(
      qa3Css,
      /@media \(max-width: 768px\) \{\s*\.topbar-actions \.topbar-online-pill \{\s*display: inline-flex;\s*min-width: 0;\s*min-height: 0;/
    );
  });

  test('pill tem role/aria-label (ícone sozinho no mobile)', () => {
    assert.match(app, /role="status"\s*\n\s*aria-label=\{isOnline \? 'Online' : 'Offline'\}/);
  });
});

describe('3. diálogos longos: cabeçalho sticky', () => {
  test('.dialog-head cola no topo do dialog com fundo opaco', () => {
    assert.match(
      qa3Css,
      /dialog:modal \.dialog-head \{\s*position: sticky;\s*top: 0;\s*z-index: 2;\s*background: var\(--surface\);/
    );
  });
});

describe('4. criar concurso manual sem dado inventado', () => {
  test('campos em branco viram "A definir"/data vazia, sem tópicos', () => {
    const created = buildCustomContestProfile(
      { name: ' Meu Concurso ', orgao: '', cargo: ' ', banca: '', examDate: '', color: '#000', rawTopics: '' },
      1700000000000
    );
    assert.equal(created.name, 'Meu Concurso');
    assert.equal(created.orgao, 'A definir');
    assert.equal(created.cargo, 'A definir');
    assert.equal(created.banca, 'A definir');
    assert.equal(created.examDate, '');
    assert.deepEqual(created.customTopics, []);
  });

  test('o que o usuário digitou é preservado (incl. tópicos)', () => {
    const created = buildCustomContestProfile(
      {
        name: 'TJ Exemplo',
        orgao: 'Tribunal',
        cargo: 'Técnico',
        banca: 'FCC',
        examDate: '2027-05-01',
        color: '#111',
        rawTopics: 'Português: Crase\nRedação oficial',
      },
      1700000000000
    );
    assert.equal(created.banca, 'FCC');
    assert.equal(created.examDate, '2027-05-01');
    assert.deepEqual(
      created.customTopics.map((t) => [t.subject, t.title]),
      [
        ['Português', 'Crase'],
        ['Edital', 'Redação oficial'],
      ]
    );
  });

  test('aba se chama "Criar Concurso" e não há padrões pré-preenchidos', () => {
    assert.match(contest, /Criar Concurso/);
    assert.doesNotMatch(contest, /Importar Edital/);
    assert.doesNotMatch(contest, /useState\('FGV'\)|useState\('2027-08-15'\)/);
    assert.doesNotMatch(contest, /'Órgão Público'|'Cargo Alvo'|'2027-10-01'|'2027-09-20'/);
    assert.match(contest, /Cadastro <strong>manual<\/strong>/);
  });
});

describe('5. "Substituir tudo" exige confirmação do que será apagado', () => {
  test('resumo lista contagens reais do aparelho', () => {
    const fake = {
      answers: { a: {}, b: {}, c: {} },
      simulados: [{}, {}],
      customQuestions: [{}],
      customFlashcards: [],
      contests: [{}, {}, {}, {}],
      essays: [{}],
      kanbanTasks: [{}, {}, {}],
    } as unknown as UserStudyState;
    const lines = describeReplaceImport(fake).join('\n');
    assert.match(lines, /3 questões respondidas/);
    assert.match(lines, /2 simulados/);
    assert.match(lines, /1 questões próprias\/importadas/);
    assert.match(lines, /4 concursos cadastrados/);
    assert.match(lines, /favoritos, anotações/);
  });

  test('arquivo em modo replace fica pendente; só o botão aplica', () => {
    assert.match(settings, /setPendingReplace\(\{ candidate, fileName: file\.name \}\)/);
    assert.match(settings, /onImportState\(pendingReplace\.candidate, 'replace'\)/);
    assert.match(settings, /Sim, substituir tudo/);
    assert.match(settings, /Cancelar e manter meus dados/);
    // O ramo replace retorna antes de aplicar (merge segue direto).
    assert.match(
      settings,
      /if \(importMode === 'replace'\) \{[^}]*setPendingReplace\(\{ candidate, fileName: file\.name \}\);\s*return;/
    );
  });
});

describe('6. feedback erro x sucesso com cores distintas', () => {
  test('Criar/Importar: kind decide classe e role; erros marcados', () => {
    assert.match(questions, /kind: 'success' \| 'error' \| 'info'/);
    assert.match(questions, /className=\{`import-feedback is-\$\{importFeedback\.kind\}`\}/);
    assert.match(questions, /role=\{importFeedback\.kind === 'error' \? 'alert' : 'status'\}/);
    const errorCalls = questions.match(/setImportFeedback\([^\n]*, 'error'\)/g) ?? [];
    assert.ok(errorCalls.length >= 10, `esperava ≥10 erros marcados, achei ${errorCalls.length}`);
    assert.doesNotMatch(questions, /u-fs84-600-brand/);
  });

  test('CSS: sucesso verde, erro vermelho, info marca', () => {
    assert.match(qa3Css, /\.import-feedback \{[^}]*var\(--success\)/);
    assert.match(qa3Css, /\.import-feedback\.is-error \{[^}]*var\(--danger\)/);
    assert.match(qa3Css, /\.import-feedback\.is-info \{[^}]*var\(--brand\)/);
  });
});

describe('7. largura do ContestDialog sem fantasma', () => {
  test('sem width inline de 740px; vale o limite de 540px do CSS', () => {
    assert.doesNotMatch(contest, /width: 'min\(740px/);
    assert.match(css, /dialog:modal \{\s*max-width: min\(540px/);
  });
});
