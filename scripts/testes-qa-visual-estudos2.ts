/**
 * QA VISUAL — grupo ESTUDOS (Edital/Leitor/Biblioteca/Livros/Vade/Vídeos),
 * rodada 2: regressões dos bugs visuais corrigidos nesta auditoria.
 *
 * Rodar: esbuild scripts/testes-qa-visual-estudos2.ts --bundle
 *        --platform=node --outfile=/tmp/qa-visual-estudos2.cjs
 *        && node /tmp/qa-visual-estudos2.cjs
 *
 * Testes estáticos de fonte (mesmo padrão de testes-qa-design-estudos.ts):
 * cada um trava um bug claro — controle morto, rótulo que não bate com a
 * ação, estado invisível, plural errado, empty-state duplicado.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

const src = (name: string) =>
  readFileSync(`${process.cwd()}/src/components/${name}`, 'utf8');

const edital = src('EditalView.tsx');
const library = src('StudyLibraryView.tsx');
const videos = src('VideosView.tsx');
const app = readFileSync(`${process.cwd()}/src/App.tsx`, 'utf8');
const css = readFileSync(`${process.cwd()}/src/styles/app.css`, 'utf8');

describe('controles que não faziam o que prometiam', () => {
  test('Edital: botão Vídeo chega com autoplay (opts não se perde no App)', () => {
    assert.ok(app.includes('handleOpenStudyLibrary(subj, topicId, opts)'));
  });

  test('Biblioteca: barra de filtros só nas abas onde ela age (não Vade/PDFs)', () => {
    assert.ok(library.includes("tab === 'apostilas' || tab === 'livros'"));
    assert.ok(!library.includes("tab !== 'labvisual' && tab !== 'drive'"));
  });

  test('Acordeões recolhem mesmo com filtro/busca forçando abertura', () => {
    assert.ok(edital.includes('collapsedSubjects'));
    assert.ok(library.includes('collapsedGroups'));
  });

  test('Vade: busca global com termo de 1 caractere não cai só na lei atual', () => {
    assert.ok(library.includes('vadeSearchAllLaws && vadeTokens.length > 0'));
    assert.ok(!library.includes('q.length >= 2'));
  });

  test('Vídeos: chip de disciplina ativo desliga no 2º toque e tem estilo', () => {
    assert.ok(videos.includes("prev === item.id ? 'all'"));
    assert.ok(css.includes('.video-summary-chip[aria-pressed="true"]'));
  });

  test('Vídeos: tocar na playlist (1 coluna) rola até o player', () => {
    assert.ok(videos.includes('playerCardRef'));
    assert.ok(videos.includes("matchMedia('(max-width: 1080px)')"));
    assert.ok(videos.includes('onClick={() => selectVideo(vid)}'));
  });

  test('Leitor: A-/A+ desabilitam nos limites (85%/135%) nos dois leitores', () => {
    assert.equal(library.split('disabled={fontScale <= 85}').length - 1, 2);
    assert.equal(library.split('disabled={fontScale >= 135}').length - 1, 2);
  });

  test('Leitor: seção do sumário é focável (foco não era no-op)', () => {
    assert.ok(library.includes('id={`reader-sec-${idx}`}\n              tabIndex={-1}'));
  });

  test('Leitor: abrir outro capítulo não herda vídeo tocando (autoplay)', () => {
    assert.ok(library.includes('setPlayingVideoId(null);\n    setOpenArticle(art);'));
  });

  test('Atividade respondida: alternativa morta sem hover/cursor de clique', () => {
    assert.ok(css.includes('.activity-card .option-btn[aria-disabled="true"]'));
  });
});

describe('rótulos, números e duplicados', () => {
  test('Edital: progresso consolidado clampado em 100%', () => {
    assert.ok(edital.includes('Math.min(100, Math.max(0, Math.round((completedChecklistItems'));
  });

  test('Plurais: disciplina(s), vez(es), aula(s), artigo(s), capítulo detalhado', () => {
    assert.ok(edital.includes("=== 1 ? 'disciplina' : 'disciplinas'"));
    assert.ok(edital.includes("? 'vez' : 'vezes'"));
    assert.ok(videos.includes("=== 1 ? 'aula' : 'aulas'"));
    assert.ok(library.includes("=== 1 ? 'artigo' : 'artigos'"));
    assert.ok(library.includes("'capítulo detalhado' : 'capítulos detalhados'"));
    assert.ok(!library.includes('artigo(s)'));
  });

  test('Vídeos: empty-state único (player), sem duplicar na playlist', () => {
    assert.equal(videos.split('Nenhuma aula encontrada com esse filtro').length - 1, 1);
  });

  test('Vídeos: nota do formulário cita o botão que existe (Abrir acervo geral)', () => {
    assert.ok(!videos.includes('Incluir aulas gerais'));
    assert.ok(videos.includes('Abrir acervo geral'));
  });

  test('Vídeos: select de disciplina não diz "do Concurso" no acervo completo', () => {
    assert.ok(videos.includes("'Todas as disciplinas' : 'Todas do Concurso'"));
  });

  test('Leitor: tema padrão não se chama "Claro" (segue o tema do app)', () => {
    assert.ok(library.includes('        Padrão\n'));
  });

  test('Vade global: botão de áudio diz "Ouvir Resultados", contagem cita a lei', () => {
    assert.ok(library.includes('Ouvir Resultados'));
    assert.ok(library.includes('lidos em {currentLaw.shortTitle}'));
  });
});
