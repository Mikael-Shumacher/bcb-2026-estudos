/**
 * Testes da rodada QA VISUAL (grupo Dashboard + Navegação).
 * Isolados como os demais testes-qa-*: rodar trocando o arquivo de
 * entrada do esbuild do `npm run testar`. Cobrem só os bugs corrigidos:
 * - nota/acertos projetados com ponto decimal e float cru (12.345678);
 * - prontidão vazia exibida como 0,0/0% e pill "Em Evolução" sem dados;
 * - calendário anunciando "3 provas" com 1 concurso;
 * - simulados do Plano misturando outros concursos;
 * - offline sem suporte abrindo painel vazio e título duplicado;
 * - paleta anunciando 35 resultados quando havia mais (corte silencioso);
 * - fade da tablist apagando a aba "Plano", topbar truncando o título
 *   com Pomodoro em 320–430px, safe-area lateral e loading sem girar.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';

import { formatScorePt } from '../src/components/DashboardView';

const read = (rel: string) => readFileSync(join(process.cwd(), rel), 'utf8');

describe('QA visual dashboard: números pt-BR', () => {
  test('vírgula decimal e arredondamento de float cru', () => {
    assert.equal(formatScorePt(7.5), '7,5');
    assert.equal(formatScorePt(12.345678), '12,3');
    assert.equal(formatScorePt(0), '0,0');
    assert.equal(formatScorePt(90, 0), '90');
  });

  test('NaN/Infinity viram travessão, nunca "NaN"', () => {
    assert.equal(formatScorePt(Number.NaN), '—');
    assert.equal(formatScorePt(Number.POSITIVE_INFINITY), '—');
  });

  test('Dashboard não exibe toFixed cru nem acertos projetados sem formato', () => {
    const dash = read('src/components/DashboardView.tsx');
    assert.ok(!dash.includes('.toFixed(1)'));
    assert.ok(dash.includes('formatScorePt(analytics.projectedGeraisHits)'));
    assert.ok(dash.includes('formatScorePt(analytics.projectedEspecificosHits)'));
  });
});

describe('QA visual dashboard: estados vazios honestos', () => {
  const dash = read('src/components/DashboardView.tsx');

  test('prontidão sem questões é travessão, não 0,0 com acerto 0%', () => {
    assert.ok(dash.includes("analytics.totalAnswered > 0 ? formatScorePt(analytics.projectedScore) : '—'"));
    assert.ok(dash.includes('Sem questões ainda — responda para projetar'));
    assert.ok(dash.includes("'Sem dados ainda'"));
  });

  test('calendário anuncia a quantidade real de provas', () => {
    assert.ok(!dash.includes('Foco nas 3 provas principais'));
    assert.ok(dash.includes('priorityContests.length === 1'));
  });

  test('simulados do Plano filtram o concurso ativo', () => {
    assert.ok(dash.includes('sim.contestId === contestConfig.id'));
    assert.ok(!dash.includes('Simulados Realizados ({state.simulados.length})'));
  });

  test('offline sem suporte explica em vez de painel vazio, sem título duplicado', () => {
    const offline = read('src/components/OfflineButton.tsx');
    assert.ok(!offline.includes("if (status?.state === 'unsupported') return null"));
    assert.ok(offline.includes('não suporta baixar o pacote offline'));
    assert.ok(!offline.includes('Estudar offline — {shortName}'));
  });
});

describe('QA visual navegação: paleta, topbar e CSS', () => {
  test('paleta conta o total antes do corte de 35', () => {
    const palette = read('src/components/CommandPalette.tsx');
    assert.ok(palette.includes('totalMatches'));
    assert.ok(palette.includes('Mostrando {filtered.length} de {totalMatches}'));
  });

  test('tema sistema tem ícone próprio e tooltip em português', () => {
    const app = read('src/App.tsx');
    assert.ok(app.includes('<Monitor size={15} />'));
    assert.ok(!app.includes('title={`Tema: ${theme}`}'));
  });

  test('CSS: sem fade nas abas em grade, topbar com Pomodoro e safe-area', () => {
    const css = read('src/styles/app.css');
    assert.ok(css.includes('.dashboard-header .tablist-row,\n.dash-week-tabs {\n  mask-image: none;'));
    assert.ok(css.includes('.topbar:has(.pomo-topbar-pill) .topbar-sync-btn'));
    assert.ok(css.includes('.topbar:has(.pomo-topbar-pill) .topbar-theme-btn'));
    assert.ok(css.includes('padding-left: max(6px, env(safe-area-inset-left, 0px))'));
    assert.ok(css.includes('.toast--loading .toast-icon svg'));
  });
});
