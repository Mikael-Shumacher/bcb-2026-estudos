/**
 * Testes da rodada QA+DESIGN (grupo Dashboard/diálogos/palette/toasts).
 * O coordenador integra em scripts/testes.ts; aqui ficam isolados p/ rodar
 * com o mesmo esbuild do `npm run testar`, trocando o arquivo de entrada.
 *
 * Cobrem os bugs de sistema corrigidos nesta rodada:
 * - ProgressBar com NaN/Infinity gerava width "NaN%" e aria-valuenow inválido;
 * - campos numéricos de Configurações gravavam a cada tecla (limpar o campo
 *   saltava p/ o padrão; digitar 30 virava 5 -> 50);
 * - SettingsDialog desmontava o <dialog> ao fechar (return null), então o
 *   useModalDialog nunca restaurava o foco;
 * - SyncDialog escondia o input de arquivo com `hidden` (inalcançável por
 *   teclado);
 * - pilha de toasts sem teto cobria a tela em rajadas de ações.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';

import { clampProgressPct } from '../src/components/ProgressBar';
import { parseSettingsNumber } from '../src/components/SettingsDialog';
import { MAX_VISIBLE_TOASTS } from '../src/components/ToastContext';

function sourceOf(file: string): string {
  return readFileSync(join(process.cwd(), 'src', 'components', file), 'utf8');
}

describe('QA+design dashboard: ProgressBar', () => {
  test('percentual limitado a 0–100 e arredondado', () => {
    assert.equal(clampProgressPct(0), 0);
    assert.equal(clampProgressPct(42.6), 43);
    assert.equal(clampProgressPct(150), 100);
    assert.equal(clampProgressPct(-20), 0);
  });

  test('NaN/Infinity viram 0 (sem width "NaN%" nem aria inválido)', () => {
    assert.equal(clampProgressPct(Number.NaN), 0);
    assert.equal(clampProgressPct(Number.POSITIVE_INFINITY), 0);
    assert.equal(clampProgressPct(Number.NEGATIVE_INFINITY), 0);
  });
});

describe('QA+design dashboard: campos numéricos de Configurações', () => {
  test('rascunho válido confirma com clamp nos limites', () => {
    assert.equal(parseSettingsNumber('30', 5, 300), 30);
    assert.equal(parseSettingsNumber('3', 5, 300), 5);
    assert.equal(parseSettingsNumber('9999', 5, 300), 300);
    assert.equal(parseSettingsNumber('90', 15, 600), 90);
  });

  test('campo limpo/inválido mantém o valor atual (null), sem saltar p/ padrão', () => {
    assert.equal(parseSettingsNumber('', 5, 300), null);
    assert.equal(parseSettingsNumber('abc', 5, 300), null);
    assert.equal(parseSettingsNumber('0', 5, 300), null);
    assert.equal(parseSettingsNumber('-10', 5, 300), null);
  });

  test('passo decimal (min/questão) aceita vírgula e arredonda no passo', () => {
    assert.equal(parseSettingsNumber('2,5', 1, 6, 0.5), 2.5);
    assert.equal(parseSettingsNumber('2.7', 1, 6, 0.5), 2.5);
    assert.equal(parseSettingsNumber('9', 1, 6, 0.5), 6);
  });
});

describe('QA+design dashboard: diálogos e toasts (regressões de estrutura)', () => {
  test('SettingsDialog mantém o <dialog> montado (foco restaurável)', () => {
    assert.ok(!sourceOf('SettingsDialog.tsx').includes('if (!open) return null'));
  });

  test('SyncDialog: input de arquivo focável (sem atributo hidden)', () => {
    const sync = sourceOf('SyncDialog.tsx');
    assert.ok(sync.includes('file-input-hidden'));
    assert.ok(!/type="file"[^>]*\shidden[\s/>]/.test(sync));
  });

  test('teto da pilha de toasts é pequeno o bastante p/ 320px', () => {
    assert.ok(MAX_VISIBLE_TOASTS >= 1 && MAX_VISIBLE_TOASTS <= 4);
  });
});
