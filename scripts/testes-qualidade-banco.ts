/**
 * Rodada Qualidade do Banco: integração da camada BCB no motor e
 * higiene das explicações expandidas (sem asserção de letra — a ordem
 * das alternativas é embaralhada na exibição).
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import { queryQuestionPage, type QuestionFilter } from '../src/data/questionEngine';
import {
  BCB_EXPLICACOES_EXPANDIDAS,
  BCB_QUARENTENA_QUALIDADE,
} from '../src/data/bcbQualidadeBanco';

const bcb = BUILTIN_CONTEST_CONFIGS['bcb-2026'];

const filter = (partial: Partial<QuestionFilter>): QuestionFilter => ({
  subjectId: 'all',
  topicId: 'all',
  difficulty: 'all',
  source: 'all',
  status: 'all',
  search: '',
  page: 0,
  pageSize: 100000,
  contestId: bcb.id,
  contestName: bcb.name,
  contestBanca: bcb.banca,
  onlyTargetedForContest: false,
  ...partial,
});

describe('qualidade do banco: camada BCB integrada', () => {
  test('quarentena BCB fora da seleção e dos contadores', () => {
    const page = queryQuestionPage(filter({}), {}, [], [], bcb.subjects);
    const ids = new Set(page.items.map((q) => q.id));
    for (const id of Object.keys(BCB_QUARENTENA_QUALIDADE)) {
      assert.ok(!ids.has(id), `${id} quarentenada servida no BCB`);
    }
    assert.equal(page.totalMatched, page.totalInBank);
  });

  test('gabarito corrigido e explicação expandida aplicados no BCB', () => {
    const page = queryQuestionPage(filter({ search: 'PDF-RLM-C07V-Q038' }), {}, [], [], bcb.subjects);
    const q = page.items.find((item) => item.id === 'PDF-RLM-C07V-Q038');
    assert.ok(q, 'questão corrigida presente');
    assert.equal(q.correctIndex, 0);
    const expanded = queryQuestionPage(filter({ search: 'FOCO-bcb-2026-13' }), {}, [], [], bcb.subjects);
    const foco = expanded.items.find((item) => item.id === 'FOCO-bcb-2026-13');
    assert.ok(foco && foco.explanation.length >= 150, 'explicação expandida aplicada');
  });

  test('explicação expandida não afirma letra de gabarito', () => {
    for (const [id, text] of Object.entries(BCB_EXPLICACOES_EXPANDIDAS)) {
      assert.ok(
        !/alternativa correta é a [A-E]\b/.test(text),
        `${id}: explicação afirma letra (embaralhamento a invalida)`
      );
      assert.ok(text.length >= 100, `${id}: explicação expandida curta demais`);
    }
  });
});
