/**
 * QA+DESIGN — Edital/Estudos/Biblioteca/Livros/Vade/Drive/Vídeos/Redação/
 * Kanban/Lab Visual/ContestEmblem.
 *
 * Rodar: esbuild scripts/testes-qa-design-estudos.ts --bundle --platform=node
 *        --outfile=/tmp/qa-design-estudos.cjs && node /tmp/qa-design-estudos.cjs
 *
 * São testes de regressão estáticos (fonte TSX): cada um reproduz um bug de
 * layout/acessibilidade encontrado na auditoria visual — rolagem suave sem
 * reduced-motion, foco perdido ao desabilitar alternativa respondida,
 * exclusão destrutiva em 1 toque ao lado de botões vizinhos, ids de gradiente
 * duplicados no emblema, empty-state falso enquanto PDFs carregam, select do
 * Kanban com disciplina de outro concurso, controles sem nome acessível ou
 * sem estado (aria-pressed) e números sem tabular-nums.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

const src = (name: string) =>
  readFileSync(`${process.cwd()}/src/components/${name}`, 'utf8');

const edital = src('EditalView.tsx');
const library = src('StudyLibraryView.tsx');
const drive = src('DriveCatalogSection.tsx');
const videos = src('VideosView.tsx');
const essay = src('EssayView.tsx');
const kanban = src('KanbanBoardSection.tsx');
const lab = src('VisualLab.tsx');
const emblem = src('ContestEmblem.tsx');

describe('reduced-motion e foco', () => {
  test('Biblioteca: nenhuma rolagem suave ignora prefers-reduced-motion', () => {
    assert.ok(!library.includes("behavior: 'smooth'"), 'smooth fixo restante');
    assert.ok(library.includes('prefers-reduced-motion'));
  });

  test('Leitor: sumário move o foco para a seção (teclado não fica no chip)', () => {
    assert.ok(library.includes('focus({ preventScroll: true })'));
    assert.ok(library.includes('tabIndex={-1}'));
  });

  test('Atividades: alternativa respondida não é disabled (foco não cai no body)', () => {
    assert.ok(!library.includes('disabled={isAnswered}'));
    assert.ok(library.includes('aria-disabled={isAnswered || undefined}'));
  });

  test('Blocos de código/tabela larga são roláveis pelo teclado', () => {
    assert.ok(library.includes('tabIndex={0}'));
    assert.ok(videos.includes('tabIndex={0}'));
  });
});

describe('ações destrutivas e estados', () => {
  test('Redação: excluir pede confirmação no próprio botão (2 toques)', () => {
    assert.ok(essay.includes('pendingDeleteId'));
    assert.ok(essay.includes('Confirmar exclusão'));
  });

  test('Kanban: excluir tarefa pede confirmação no próprio botão', () => {
    assert.ok(kanban.includes('pendingDeleteId'));
  });

  test('Kanban: disciplina do formulário acompanha a troca de concurso', () => {
    assert.ok(kanban.includes('contestConfig.subjects.some'));
  });

  test('Kanban: aria-pressed do filtro bate com o rótulo exibido', () => {
    assert.ok(kanban.includes('aria-pressed={onlyThisContest}'));
  });

  test('PDFs offline: carregando ≠ vazio (sem empty-state falso)', () => {
    assert.ok(library.includes('pdfsLoaded'));
    assert.ok(library.includes('Carregando PDFs salvos'));
  });

  test('Toggles expõem aria-pressed (tema do leitor, CC, favoritos, trilha)', () => {
    assert.ok(library.includes("aria-pressed={readerTheme === 'default'}"));
    assert.ok(videos.includes('aria-pressed={captionsOn}'));
    assert.ok(videos.includes('aria-pressed={isFav}'));
    assert.ok(drive.includes('aria-pressed={track === t}'));
    assert.ok(essay.includes('aria-pressed={essayRunning}'));
    assert.ok(lab.includes('aria-pressed={speaking}'));
  });
});

describe('nomes acessíveis e teclado virtual', () => {
  test('Busca do Drive e formulário de vídeo têm nome acessível', () => {
    assert.ok(drive.includes('aria-label="Buscar no Drive e nos cursos"'));
    assert.ok(videos.includes('aria-label="Título da aula ou prefixo do lote"'));
    assert.ok(videos.includes('aria-label="Links do YouTube, um por linha"'));
  });

  test('Redação: textarea com correção pt-BR e status anunciado', () => {
    assert.ok(essay.includes('spellCheck'));
    assert.ok(essay.includes('autoCapitalize="sentences"'));
    assert.ok(essay.includes('role="status"'));
  });

  test('Anotação do tópico: Enter confirma e fecha o teclado', () => {
    assert.ok(edital.includes("e.key === 'Enter'"));
    assert.ok(edital.includes('enterKeyHint="done"'));
  });

  test('Quiz do Lab: radiogroup com resultado no nome da opção', () => {
    assert.ok(lab.includes('role="radiogroup"'));
    assert.ok(lab.includes('aria-checked={isSelected}'));
    assert.ok(lab.includes('resposta correta'));
  });

  test('Playlist: item anuncia vista/não vista e aula atual', () => {
    assert.ok(videos.includes("watched ? 'vista' : 'não vista'"));
  });

  test('Emblema decorativo: sem duplicar o nome do concurso no leitor de tela', () => {
    assert.ok(emblem.includes("'aria-hidden': true"));
    assert.ok(emblem.includes('useId'));
    assert.ok(!emblem.includes('id="emblem-'), 'id de gradiente fixo duplicado');
  });
});

describe('números tabulares', () => {
  test('Números dinâmicos com tabular-nums nas telas auditadas', () => {
    assert.ok(essay.includes('tabular">{stats.paragraphs}'));
    assert.ok(lab.includes('tabular">{fmt(sacFirst)}'));
    assert.ok(drive.includes('tabular">\n            <CheckCircle2') || drive.includes('pill tabular'));
  });
});
