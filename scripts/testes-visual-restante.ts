/**
 * Regressões da auditoria visual do grupo Restante (Redação/Kanban/Sync/
 * Concursos): registros corrompidos de sync/import não podem virar
 * "NaN", "Invalid Date", tarefa invisível nem data embaralhada na tela.
 * Rodar: esbuild scripts/testes-visual-restante.ts --bundle
 *   --platform=node --outfile=node_modules/.cache/testes-visual-restante.cjs
 *   && node node_modules/.cache/testes-visual-restante.cjs
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { essaySavedMeta, formatEssayScore } from '../src/components/EssayView';
import { normalizeKanbanStage } from '../src/components/KanbanBoardSection';
import { syncDeviceDateLabel } from '../src/components/SyncDialog';
import { contestExamDateLabel } from '../src/components/ContestDialog';
import type { EssayDraft } from '../src/types';

describe('auditoria visual restante', () => {
  test('nota da redação usa vírgula decimal e nunca exibe NaN', () => {
    assert.equal(formatEssayScore(54), '54,0');
    assert.equal(formatEssayScore(7.5), '7,5');
    assert.equal(formatEssayScore(Number.NaN), '0,0');
    assert.equal(formatEssayScore(undefined), '0,0');
  });

  test('redação salva corrompida ganha rótulos legíveis', () => {
    const broken = {
      id: 'x',
      promptId: 'p',
      promptTitle: '',
      text: 'texto',
      lineCount: undefined,
      totalScore: Number.NaN,
      updatedAt: Number.NaN,
    } as unknown as EssayDraft;
    assert.deepEqual(essaySavedMeta(broken), {
      title: 'Redação sem título',
      dateLabel: 'data não registrada',
      lines: 0,
      total: 0,
    });
  });

  test('tarefa Kanban com estágio inválido cai em Pendente (não some)', () => {
    assert.equal(normalizeKanbanStage('done'), 'done');
    assert.equal(normalizeKanbanStage('p50'), 'p50');
    assert.equal(normalizeKanbanStage('arquivada'), 'todo');
    assert.equal(normalizeKanbanStage(undefined), 'todo');
  });

  test('dispositivo com lastSeenAt inválido não exibe Invalid Date', () => {
    assert.equal(syncDeviceDateLabel(Number.NaN), 'sem registro');
    assert.equal(syncDeviceDateLabel(undefined), 'sem registro');
    assert.match(syncDeviceDateLabel(new Date(2027, 0, 1).getTime()), /2027/);
  });

  test('data de prova inválida não vira texto embaralhado', () => {
    assert.equal(contestExamDateLabel('2027-04-11', '2027-01-01'), 'Prova: 11/04/2027');
    assert.equal(
      contestExamDateLabel('2026-11-01', '2027-01-01'),
      'Aguardando novo edital (última prova 01/11/2026)'
    );
    assert.equal(contestExamDateLabel('em breve', '2027-01-01'), 'Data da prova a definir');
    assert.equal(contestExamDateLabel(undefined, '2027-01-01'), 'Data da prova a definir');
  });
});
