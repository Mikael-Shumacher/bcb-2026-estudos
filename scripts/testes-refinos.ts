/**
 * Refino (rodada continuação): navegação por teclado das tablists
 * secundárias (mesmo helper das principais) e aviso visível quando o
 * salvamento local falha totalmente (IndexedDB + localStorage).
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { nextTabIndex } from '../src/components/tablistKeyboard';
import {
  createInitialStudyState,
  saveStudyState,
  subscribePersistStatus,
} from '../src/services/storage';

describe('tablist: setas/Home/End com circulação', () => {
  test('ArrowRight/ArrowLeft circulam nas pontas', () => {
    assert.equal(nextTabIndex('ArrowRight', 0, 4), 1);
    assert.equal(nextTabIndex('ArrowRight', 3, 4), 0);
    assert.equal(nextTabIndex('ArrowLeft', 0, 4), 3);
    assert.equal(nextTabIndex('ArrowLeft', 2, 4), 1);
  });

  test('Home/End vão aos extremos; outra tecla não navega', () => {
    assert.equal(nextTabIndex('Home', 2, 4), 0);
    assert.equal(nextTabIndex('End', 1, 4), 3);
    assert.equal(nextTabIndex('Tab', 1, 4), null);
    assert.equal(nextTabIndex('a', 1, 4), null);
  });

  test('índice fora da lista ou lista vazia não navega', () => {
    assert.equal(nextTabIndex('ArrowRight', -1, 4), null);
    assert.equal(nextTabIndex('ArrowRight', 0, 0), null);
    assert.equal(nextTabIndex('End', 4, 4), null);
  });
});

describe('aviso de salvamento', () => {
  test('falha total (sem IndexedDB nem localStorage) avisa o ouvinte', async () => {
    // Simula quota cheia/modo privado: sem IndexedDB e com o
    // localStorage lançando ao gravar — as duas cópias falham e o
    // aviso precisa disparar (antes ia só para o console).
    const events: Array<{ failed: boolean; key: string }> = [];
    const unsubscribe = subscribePersistStatus((status) => events.push(status));
    const originalLocalStorage = (globalThis as Record<string, unknown>).localStorage;
    (globalThis as Record<string, unknown>).localStorage = {
      getItem: () => null,
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
      removeItem: () => undefined,
    };
    try {
      await saveStudyState(createInitialStudyState());
    } finally {
      (globalThis as Record<string, unknown>).localStorage = originalLocalStorage;
      unsubscribe();
    }
    assert.equal(events.length, 1);
    assert.equal(events[0].failed, true);
    assert.ok(events[0].key.length > 0);
  });

  test('cancelar a escuta para de receber avisos', async () => {
    const events: Array<{ failed: boolean; key: string }> = [];
    const unsubscribe = subscribePersistStatus((status) => events.push(status));
    unsubscribe();
    await saveStudyState(createInitialStudyState());
    assert.equal(events.length, 0);
  });
});
