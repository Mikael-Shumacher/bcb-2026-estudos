import React, { useEffect, useState } from 'react';
import { BookOpen, CalendarCheck, CheckCircle2, ChevronDown, ExternalLink, HelpCircle } from 'lucide-react';
import { ContestConfig, SubjectId, TopicProgress, UserStudyState } from '../types';
import { BOOK_RESOURCES, INITIAL_VIDEOS, STUDY_ARTICLES } from '../data/studyLibrary';

interface EditalViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  onUpdateTopic: (topicId: string, patch: Partial<TopicProgress>) => void;
  onMarkTopicReviewedToday: (topicId: string) => void;
  onGoToQuestions: (subjectId: SubjectId, topicId?: string) => void;
  onOpenStudyLibrary?: (subjectId: SubjectId, topicId?: string) => void;
}

export const EditalView: React.FC<EditalViewProps> = ({
  state,
  contestConfig,
  onUpdateTopic,
  onMarkTopicReviewedToday,
  onGoToQuestions,
  onOpenStudyLibrary,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'started' | 'done' | 'review_due'>('all');
  const [openSubjectId, setOpenSubjectId] = useState<SubjectId | null>(contestConfig.subjects[0]?.id ?? 'portugues');

  useEffect(() => {
    if (!contestConfig.subjects.some((s) => s.id === openSubjectId)) {
      setOpenSubjectId(contestConfig.subjects[0]?.id ?? null);
    }
  }, [contestConfig, openSubjectId]);

  const now = Date.now();
  const activeSubjectIds = new Set<string>(contestConfig.subjects.map((s) => s.id));
  const totalTopics = contestConfig.subjects.reduce((acc, s) => acc + s.topics.length, 0);
  const contestTopicIds = new Set(contestConfig.subjects.flatMap((s) => s.topics.map((t) => t.id)));
  const seenTopics = Object.entries(state.topicProgress).filter(
    ([id, t]) => contestTopicIds.has(id) && (t.theoryDone || t.videoDone || t.practiceDone || t.reviewDone)
  ).length;

  const contestArticles = STUDY_ARTICLES.filter(
    (a) => activeSubjectIds.has(a.subjectId) || (contestConfig.hasDiscursiva && a.subjectId === 'redacao')
  );
  const contestBooks = BOOK_RESOURCES.filter((b) => activeSubjectIds.has(b.subjectId));
  const contestVideos = INITIAL_VIDEOS.filter(
    (v) => activeSubjectIds.has(v.subjectId) || (contestConfig.hasDiscursiva && v.subjectId === 'redacao')
  );
  const articleSet = new Set(contestArticles.map((a) => a.id));
  const bookSet = new Set(contestBooks.map((b) => b.id));
  const videoSet = new Set(contestVideos.map((v) => v.id));

  const totalChecklistItems = totalTopics + contestArticles.length + contestBooks.length + contestVideos.length;
  const completedChecklistItems =
    seenTopics +
    state.readArticles.filter((id) => articleSet.has(id)).length +
    state.readBooks.filter((id) => bookSet.has(id)).length +
    state.watchedVideos.filter((id) => videoSet.has(id)).length;
  const globalPct = Math.round((completedChecklistItems / Math.max(1, totalChecklistItems)) * 100);

  return (
    <div className="view-stack">
      {/* Resumo limpo */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="header-top-row">
          <div>
            <h2 className="section-h2">Checklist de Conteúdos Já Vistos — {contestConfig.name}</h2>
            <p className="page-sub">
              {contestConfig.subjects.length} disciplinas • Banca {contestConfig.banca} • Toque em uma disciplina para marcar progresso
            </p>
          </div>
          {contestConfig.portalUrl && (
            <a href={contestConfig.portalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              <ExternalLink size={14} /> Portal {contestConfig.banca}
            </a>
          )}
        </div>

        <div className="goal-block">
          <div className="goal-row">
            <span>Progresso Consolidado neste Concurso (Tópicos + Livros + Vídeos)</span>
            <strong className="tabular">{globalPct}%</strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${globalPct}%`, background: 'var(--success)' }} />
          </div>
        </div>

        <div className="filter-bar">
          <select
            className="select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            aria-label="Filtrar checklist por status"
          >
            <option value="all">Mostrar: Todos os tópicos ({totalTopics})</option>
            <option value="pending">Ainda não vistos</option>
            <option value="started">Em andamento</option>
            <option value="done">Concluídos</option>
            <option value="review_due">Revisão pendente hoje</option>
          </select>
        </div>
      </div>

      {/* Acordeões limpos — 1 disciplina aberta por vez! */}
      <div className="view-stack" style={{ gap: 10 }}>
        {contestConfig.subjects.map((subj) => {
          const visibleTopics = subj.topics.filter((topic) => {
            const p = state.topicProgress[topic.id];
            const isStarted = Boolean(p && (p.theoryDone || p.videoDone || p.reviewDone || p.practiceDone));
            const isFull = Boolean(p && p.theoryDone && p.reviewDone && p.practiceDone);
            const isDue = Boolean(isStarted && p?.nextReviewAt && p.nextReviewAt <= now);

            if (statusFilter === 'pending') return !isStarted;
            if (statusFilter === 'started') return isStarted && !isFull;
            if (statusFilter === 'done') return isFull;
            if (statusFilter === 'review_due') return isDue;
            return true;
          });

          if (visibleTopics.length === 0) return null;

          const doneInSubj = subj.topics.filter((t) => {
            const p = state.topicProgress[t.id];
            return p && (p.theoryDone || p.videoDone || p.practiceDone);
          }).length;
          const pctSubj = Math.round((doneInSubj / subj.topics.length) * 100);
          const isOpen = openSubjectId === subj.id || statusFilter !== 'all';

          return (
            <section key={subj.id} className="card accordion-card">
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenSubjectId(isOpen ? null : subj.id)}
              >
                <div style={{ minWidth: 0, flex: 1, textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 3 }}>
                    <span className="tag" style={{ color: subj.color, background: `color-mix(in srgb, ${subj.color} 14%, transparent)` }}>
                      {subj.module === 'gerais' ? 'Gerais' : 'Específicos'} • {subj.examQuestions}q
                    </span>
                    <span className="tag tabular">{doneInSubj}/{subj.topics.length} vistos ({pctSubj}%)</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{subj.name}</div>
                </div>
                <ChevronDown
                  size={18}
                  style={{
                    flexShrink: 0,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>

              {isOpen && (
                <div className="accordion-body">
                  <div className="header-top-row" style={{ marginBottom: 4 }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Marque cada etapa concluída:</span>
                    <button type="button" className="btn btn-sm" onClick={() => onGoToQuestions(subj.id)}>
                      Praticar {subj.shortName}
                    </button>
                  </div>

                  {visibleTopics.map((topic) => {
                    const tp: TopicProgress = state.topicProgress[topic.id] ?? {
                      theoryDone: false,
                      videoDone: false,
                      reviewDone: false,
                      practiceDone: false,
                      notes: '',
                      updatedAt: 0,
                    };
                    const isMastered = tp.theoryDone && tp.reviewDone && tp.practiceDone;

                    return (
                      <div key={topic.id} className="topic-item-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <strong style={{ fontSize: '0.9rem' }}>
                            <span style={{ color: 'var(--brand)' }}>[{topic.code}]</span> {topic.title}
                          </strong>
                          {isMastered && (
                            <span className="tag" style={{ color: 'var(--success)' }}>
                              <CheckCircle2 size={12} /> Concluído
                            </span>
                          )}
                        </div>

                        <div className="checklist-controls">
                          <label className="check-chip">
                            <input
                              type="checkbox"
                              checked={tp.theoryDone}
                              onChange={(e) => onUpdateTopic(topic.id, { theoryDone: e.target.checked })}
                            />
                            Leitura
                          </label>
                          <label className="check-chip">
                            <input
                              type="checkbox"
                              checked={Boolean(tp.videoDone)}
                              onChange={(e) => onUpdateTopic(topic.id, { videoDone: e.target.checked })}
                            />
                            Vídeo
                          </label>
                          <label className="check-chip">
                            <input
                              type="checkbox"
                              checked={tp.reviewDone}
                              onChange={(e) => onUpdateTopic(topic.id, { reviewDone: e.target.checked })}
                            />
                            Revisão
                          </label>
                          <label className="check-chip">
                            <input
                              type="checkbox"
                              checked={tp.practiceDone}
                              onChange={(e) => onUpdateTopic(topic.id, { practiceDone: e.target.checked })}
                            />
                            Questões
                          </label>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => onMarkTopicReviewedToday(topic.id)}
                          >
                            <CalendarCheck size={14} /> Revisado ({tp.reviewCount ?? 0}x)
                          </button>
                          {onOpenStudyLibrary && (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => onOpenStudyLibrary(subj.id, topic.id)}
                            >
                              <BookOpen size={14} /> Estudar Tópico
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => onGoToQuestions(subj.id, topic.id)}
                          >
                            <HelpCircle size={14} /> Questões do Tópico
                          </button>
                        </div>

                        <details className="clean-details">
                          <summary>Detalhes do edital e anotações</summary>
                          <p style={{ margin: '8px 0', fontSize: '0.82rem', color: 'var(--muted)' }}>{topic.details}</p>
                          <input
                            type="text"
                            className="input"
                            style={{ fontSize: '0.82rem' }}
                            placeholder="Sua anotação sobre este tópico..."
                            value={tp.notes}
                            onChange={(e) => onUpdateTopic(topic.id, { notes: e.target.value })}
                          />
                        </details>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
