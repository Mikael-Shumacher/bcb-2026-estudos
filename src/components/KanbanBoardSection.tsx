import React, { useMemo, useState } from 'react';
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

  const doneCount = tasks.filter((t) => t.stage === 'done').length;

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
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="header-top-row" style={{ alignItems: 'flex-start' }}>
        <div>
          <h2 className="section-h2">Quadro Kanban de Estudos (Evolução do EstudaComigo)</h2>
          <p className="page-sub">
            Arraste os cartões no computador ou use as setas ← / → no celular.{' '}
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
            onClick={() => setOnlyThisContest((v) => !v)}
          >
            {onlyThisContest ? 'Só este concurso' : 'Todos concursos'}
          </button>
        </div>
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <input
          type="text"
          className="input"
          style={{ flex: '1 1 220px' }}
          placeholder="Nova tarefa (ex: Resolver 15 questões de Trigonometria ITA)..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="select"
          style={{ flex: '1 1 140px', width: 'auto' }}
          value={priority}
          onChange={(e) => setPriority(e.target.value as KanbanTaskItem['priority'])}
          aria-label="Prioridade da tarefa"
        >
          <option value="high">Alta</option>
          <option value="medium">Média</option>
          <option value="low">Baixa</option>
        </select>
        <select
          className="select"
          style={{ flex: '1 1 140px', width: 'auto' }}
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
        style={{
          overflowX: 'auto',
          scrollSnapType: 'x proximity',
          WebkitOverflowScrolling: 'touch',
          paddingBottom: 6,
          maxWidth: '100%',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(170px, 1fr))',
            gap: 10,
            minWidth: 890,
          }}
        >
          {STAGES.map((stage, stageIdx) => {
            const colTasks = tasks
              .filter((t) => t.stage === stage.id)
              .sort((a, b) => priorityRank(a.priority) - priorityRank(b.priority) || b.updatedAt - a.updatedAt);
            const isOver = dropStage === stage.id;
            return (
              <div
                key={stage.id}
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.84rem' }}>{stage.label}</strong>
                  <span className="tag tabular">{colTasks.length}</span>
                </div>

                {colTasks.length === 0 ? (
                  <div style={{ fontSize: '0.76rem', color: 'var(--muted)', padding: '14px 4px', textAlign: 'center' }}>
                    Solte aqui
                  </div>
                ) : (
                  colTasks.map((task) => {
                    const pMeta = PRIORITY_META[task.priority];
                    const subjLabel =
                      task.subjectId && task.subjectId !== 'geral' && task.subjectId !== 'redacao'
                        ? SUBJECT_MAP[task.subjectId]?.shortName
                        : task.subjectId === 'redacao'
                          ? 'Redação'
                          : 'Geral';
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
                        }}
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          borderRadius: 10,
                          padding: '9px 10px',
                          display: 'grid',
                          gap: 6,
                          cursor: 'grab',
                        }}
                      >
                        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', justifyContent: 'space-between' }}>
                          <span className="tag" style={{ fontSize: '0.68rem', color: pMeta.color }}>
                            {pMeta.label}
                          </span>
                          <span className="tag" style={{ fontSize: '0.68rem' }}>
                            {subjLabel}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600, lineHeight: 1.35, wordBreak: 'break-word' }}>
                          {task.title}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
                          <div style={{ display: 'flex', gap: 4 }}>
                            <button
                              type="button"
                              className="btn btn-sm"
                              style={{ padding: '3px 6px' }}
                              disabled={stageIdx === 0}
                              onClick={() => onMoveKanbanTask?.(task.id, STAGES[stageIdx - 1].id)}
                              aria-label={`Mover "${task.title}" para estágio anterior`}
                            >
                              <ArrowLeft size={12} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm"
                              style={{ padding: '3px 6px' }}
                              disabled={stageIdx === STAGES.length - 1}
                              onClick={() => onMoveKanbanTask?.(task.id, STAGES[stageIdx + 1].id)}
                              aria-label={`Avançar "${task.title}" para próximo estágio`}
                            >
                              <ArrowRight size={12} />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="btn btn-sm"
                            style={{ padding: '3px 6px', color: 'var(--danger)' }}
                            onClick={() => onDeleteKanbanTask?.(task.id)}
                            aria-label={`Excluir tarefa "${task.title}"`}
                          >
                            <Trash2 size={12} />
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
