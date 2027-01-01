import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  ContestConfig,
  KanbanTaskItem,
  KanbanTaskStage,
  SubjectId,
  UserStudyState,
} from '../types';
import { SUBJECT_MAP } from '../data/syllabus';

interface KanbanBoardSectionProps {
  state: UserStudyState;
  contestId: string;
  contestConfig: ContestConfig;
  onUpsertKanbanTask?: (task: KanbanTaskItem) => void;
  onMoveKanbanTask?: (taskId: string, stage: KanbanTaskStage) => void;
  onDeleteKanbanTask?: (taskId: string) => void;
  onGenerateWeaknessKanbanTasks?: () => void;
}

const STAGES: { id: KanbanTaskStage; label: string; color: string }[] = [
  { id: 'todo', label: 'Pendente', color: 'var(--muted)' },
  { id: 'p25', label: '25%', color: '#d97706' },
  { id: 'p50', label: '50%', color: '#0284c7' },
  { id: 'p75', label: '75%', color: '#7c3aed' },
  { id: 'done', label: 'Concluído', color: 'var(--success)' },
];

/** Estágio vindo de sync/import fora da lista: a tarefa sumia de todas as
 *  colunas mas continuava contada no total. Cai em "Pendente". */
export function normalizeKanbanStage(stage: unknown): KanbanTaskStage {
  return STAGES.some((s) => s.id === stage) ? (stage as KanbanTaskStage) : 'todo';
}

const PRIORITY_META: Record<KanbanTaskItem['priority'], { label: string; color: string }> = {
  high: { label: 'Alta', color: 'var(--danger)' },
  medium: { label: 'Média', color: 'var(--warning)' },
  low: { label: 'Baixa', color: 'var(--muted)' },
};

export const KanbanBoardSection: React.FC<KanbanBoardSectionProps> = ({
  state,
  contestId,
  contestConfig,
  onUpsertKanbanTask,
  onMoveKanbanTask,
  onDeleteKanbanTask,
  onGenerateWeaknessKanbanTasks,
}) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<KanbanTaskItem['priority']>('medium');
  const [subj, setSubj] = useState<SubjectId | 'redacao' | 'geral'>(contestConfig.subjects[0]?.id ?? 'geral');
  const [onlyThisContest, setOnlyThisContest] = useState(true);
  const [dragTaskId, setDragTaskId] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  // Trocar de concurso com disciplina do anterior selecionada: o select
  // mostrava a 1ª opção, mas a tarefa nascia na disciplina errada.
  useEffect(() => {
    if (
      subj !== 'geral' &&
      subj !== 'redacao' &&
      !contestConfig.subjects.some((s) => s.id === subj)
    ) {
      setSubj(contestConfig.subjects[0]?.id ?? 'geral');
    }
  }, [contestConfig.subjects, subj]);
  const [dropStage, setDropStage] = useState<KanbanTaskStage | null>(null);

  const allTasks = state.kanbanTasks ?? [];
  const tasks = useMemo(
    () =>
      allTasks.filter((t) => {
        if (!onlyThisContest) return true;
        return !t.contestId || t.contestId === contestId;
      }),
    [allTasks, onlyThisContest, contestId]
  );

  const doneCount = tasks.filter((t) => normalizeKanbanStage(t.stage) === 'done').length;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean || !onUpsertKanbanTask) return;
    onUpsertKanbanTask({
      id: `kb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: clean,
      priority,
      stage: 'todo',
      subjectId: subj,
      contestId,
      updatedAt: Date.now(),
    });
    setTitle('');
  };

  const priorityRank = (p: KanbanTaskItem['priority']) => (p === 'high' ? 0 : p === 'medium' ? 1 : 2);

  return (
    <section className="card u-stack-14">
      <div className="header-top-row u-align-flex-start">
        <div>
          <h2 className="section-h2">Quadro Kanban de Estudos (Evolução do EstudaComigo)</h2>
          <p className="page-sub">
            Arraste os cartões no computador ou, no celular, use as setas ← / → ou o seletor de
            estágio no cartão.{' '}
            <strong className="tabular">{doneCount}/{tasks.length} concluídas</strong>.
          </p>
        </div>
        <div className="btn-row">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onGenerateWeaknessKanbanTasks?.()}
            disabled={!onGenerateWeaknessKanbanTasks}
          >
            <Sparkles size={14} /> ⚡ Gerar Tarefas das Minhas Dificuldades
          </button>
          <button
            type="button"
            className={`btn btn-sm ${onlyThisContest ? '' : 'btn-primary'}`}
            aria-pressed={onlyThisContest}
            onClick={() => setOnlyThisContest((v) => !v)}
          >
            {onlyThisContest ? 'Só este concurso' : 'Todos concursos'}
          </button>
        </div>
      </div>

      <form onSubmit={handleAdd} className="kanban-form">
        <input
          type="text"
          className="input u-flex-220"
          aria-label="Título da nova tarefa"
          placeholder="Nova tarefa (ex: Resolver 15 questões de Trigonometria ITA)..."
          required
          enterKeyHint="done"
          autoCapitalize="sentences"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="select kanban-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value as KanbanTaskItem['priority'])}
          aria-label="Prioridade da tarefa"
        >
          <option value="high">Alta</option>
          <option value="medium">Média</option>
          <option value="low">Baixa</option>
        </select>
        <select
          className="select kanban-select"
          value={subj}
          onChange={(e) => setSubj(e.target.value as SubjectId | 'redacao' | 'geral')}
          aria-label="Disciplina da tarefa"
        >
          <option value="geral">Geral</option>
          {contestConfig.subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.shortName}
            </option>
          ))}
          <option value="redacao">Redação</option>
        </select>
        <button type="submit" className="btn btn-primary btn-sm">
          <Plus size={14} /> Adicionar
        </button>
      </form>

      {/* Container com scroll horizontal isolado para nunca quebrar 375px */}
      <div
        className="kanban-scroll"
        tabIndex={0}
        role="region"
        aria-label="Quadro Kanban: role horizontalmente para ver as colunas"
      >
        <div className="kanban-board"
        >
          {STAGES.map((stage, stageIdx) => {
            const colTasks = tasks
              .filter((t) => normalizeKanbanStage(t.stage) === stage.id)
              .sort((a, b) => priorityRank(a.priority) - priorityRank(b.priority) || b.updatedAt - a.updatedAt);
            const isOver = dropStage === stage.id;
            return (
              <div
                key={stage.id}
                role="group"
                aria-label={`Coluna ${stage.label}: ${colTasks.length} tarefa(s)`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDropStage(stage.id);
                }}
                onDragLeave={() => setDropStage((cur) => (cur === stage.id ? null : cur))}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData('text/plain') || dragTaskId;
                  if (id && onMoveKanbanTask) onMoveKanbanTask(id, stage.id);
                  setDropStage(null);
                  setDragTaskId(null);
                }}
                style={{
                  background: isOver ? 'var(--surface)' : 'var(--surface-2)',
                  border: `1px solid ${isOver ? 'var(--brand)' : 'var(--border)'}`,
                  borderTop: `3px solid ${stage.color}`,
                  borderRadius: 12,
                  padding: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  minHeight: 210,
                  scrollSnapAlign: 'start',
                }}
              >
                <div className="u-between-0">
                  <strong className="u-fs-84">{stage.label}</strong>
                  <span className="tag tabular">{colTasks.length}</span>
                </div>

                {colTasks.length === 0 ? (
                  <div className="kanban-empty">
                    {/* Arrastar (HTML5) não existe no toque: lá a coluna vazia
                        não pede "solte", só constata e aponta o seletor. */}
                    <span className="kanban-empty-drag">Solte aqui</span>
                    <span className="kanban-empty-touch">
                      Nenhuma tarefa — mova pelo seletor no cartão
                    </span>
                  </div>
                ) : (
                  colTasks.map((task) => {
                    const pMeta = PRIORITY_META[task.priority] ?? PRIORITY_META.medium;
                    const subjLabel =
                      task.subjectId && task.subjectId !== 'geral' && task.subjectId !== 'redacao'
                        ? (SUBJECT_MAP[task.subjectId]?.shortName ?? task.subjectId)
                        : task.subjectId === 'redacao'
                          ? 'Redação'
                          : 'Geral';
                    const taskTitle =
                      typeof task.title === 'string' && task.title.trim()
                        ? task.title
                        : 'Tarefa sem título';
                    return (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={(e) => {
                          setDragTaskId(task.id);
                          e.dataTransfer.setData('text/plain', task.id);
                        }}
                        onDragEnd={() => {
                          setDragTaskId(null);
                          setDropStage(null);
                        }} className="kanban-task"
                      >
                        <div className="u-flex-wrap-5-between">
                          <span className="tag" style={{ fontSize: '0.68rem', color: pMeta.color }}>
                            {pMeta.label}
                          </span>
                          <span className="tag kanban-tag">
                            {subjLabel}
                          </span>
                        </div>
                        <div className="kanban-task-title" style={{ overflowWrap: 'anywhere' }}>
                          {taskTitle}
                        </div>
                        <div className="u-between-gap4">
                          <div className="u-flex-4">
                            <button
                              type="button"
                              className="btn btn-sm kanban-move-btn"
                              disabled={stageIdx === 0}
                              onClick={() => onMoveKanbanTask?.(task.id, STAGES[stageIdx - 1].id)}
                              aria-label={
                                stageIdx > 0
                                  ? `Mover "${taskTitle}" para ${STAGES[stageIdx - 1].label}`
                                  : `Mover "${taskTitle}" para estágio anterior`
                              }
                            >
                              <ArrowLeft size={12} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm kanban-move-btn"
                              disabled={stageIdx === STAGES.length - 1}
                              onClick={() => onMoveKanbanTask?.(task.id, STAGES[stageIdx + 1].id)}
                              aria-label={
                                stageIdx < STAGES.length - 1
                                  ? `Avançar "${taskTitle}" para ${STAGES[stageIdx + 1].label}`
                                  : `Avançar "${taskTitle}" para próximo estágio`
                              }
                            >
                              <ArrowRight size={12} />
                            </button>
                          </div>
                          {/* Toque direto para qualquer estágio (o arrastar não
                              funciona no celular e as setas andam de um em um):
                              o seletor nativo abre a lista do sistema. */}
                          <select
                            className="select kanban-stage-select"
                            value={stage.id}
                            onChange={(e) =>
                              onMoveKanbanTask?.(task.id, e.target.value as KanbanTaskStage)
                            }
                            aria-label={`Estágio de "${taskTitle}": toque para mover`}
                          >
                            {STAGES.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.label}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            className="btn btn-sm kanban-move-btn u-ink-danger"
                            onClick={() => {
                              if (pendingDeleteId !== task.id) {
                                setPendingDeleteId(task.id);
                                return;
                              }
                              setPendingDeleteId(null);
                              onDeleteKanbanTask?.(task.id);
                            }}
                            onBlur={() =>
                              setPendingDeleteId((cur) => (cur === task.id ? null : cur))
                            }
                            aria-label={
                              pendingDeleteId === task.id
                                ? `Confirmar exclusão da tarefa "${taskTitle}"`
                                : `Excluir tarefa "${taskTitle}"`
                            }
                          >
                            <Trash2 size={12} aria-hidden="true" />
                            {pendingDeleteId === task.id ? ' Excluir?' : ''}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
