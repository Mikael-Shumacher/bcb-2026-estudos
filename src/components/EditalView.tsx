import React, { useState } from 'react';
import { CalendarCheck, CheckCircle2, CheckSquare, ExternalLink, MapPin, Shield } from 'lucide-react';
import { SubjectId, TopicProgress, UserStudyState } from '../types';
import { EXAM_METADATA, SUBJECTS } from '../data/syllabus';
import { BOOK_RESOURCES, INITIAL_VIDEOS, STUDY_ARTICLES } from '../data/studyLibrary';

interface EditalViewProps {
  state: UserStudyState;
  onUpdateTopic: (topicId: string, patch: Partial<TopicProgress>) => void;
  onMarkTopicReviewedToday: (topicId: string) => void;
  onGoToQuestions: (subjectId: SubjectId) => void;
}

export const EditalView: React.FC<EditalViewProps> = ({
  state,
  onUpdateTopic,
  onMarkTopicReviewedToday,
  onGoToQuestions,
}) => {
  const [expandedSubj, setExpandedSubj] = useState<SubjectId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'started' | 'done' | 'review_due'>('all');

  const now = Date.now();
  const totalTopics = SUBJECTS.reduce((acc, s) => acc + s.topics.length, 0);
  const allProgress = Object.values(state.topicProgress);
  const theoryCount = allProgress.filter((t) => t.theoryDone).length;
  const videoCount = allProgress.filter((t) => t.videoDone).length;
  const reviewCount = allProgress.filter((t) => t.reviewDone).length;
  const practiceCount = allProgress.filter((t) => t.practiceDone).length;
  const seenTopics = allProgress.filter((t) => t.theoryDone || t.videoDone || t.practiceDone || t.reviewDone).length;

  const totalChecklistItems = totalTopics + STUDY_ARTICLES.length + BOOK_RESOURCES.length + INITIAL_VIDEOS.length;
  const completedChecklistItems =
    seenTopics + state.readArticles.length + state.readBooks.length + state.watchedVideos.length;
  const globalPct = Math.round((completedChecklistItems / Math.max(1, totalChecklistItems)) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Resumo Unificado de Conteúdos Já Vistos */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ margin: '0 0 4px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckSquare size={20} color="var(--brand)" /> Checklist de Conteúdos Já Vistos — Edital BCB 02/2026
            </h1>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
              Controle completo do que você já leu, assistiu, revisou e praticou nos {totalTopics} blocos do Anexo I.
            </div>
          </div>
          <a href={EXAM_METADATA.portalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
            <ExternalLink size={14} /> Página Oficial FGV
          </a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700 }}>
            <span>Progresso Consolidado de Conteúdos Vistos</span>
            <span className="tabular">{globalPct}% ({completedChecklistItems}/{totalChecklistItems} itens)</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${globalPct}%`, background: 'var(--success)' }} />
          </div>
        </div>

        <div className="grid-4">
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Teoria / Leitura</div>
            <div style={{ fontWeight: 800, fontSize: '1.15rem' }} className="tabular">
              {theoryCount}/{totalTopics}
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Videoaulas (Tópicos)</div>
            <div style={{ fontWeight: 800, fontSize: '1.15rem' }} className="tabular">
              {videoCount}/{totalTopics}
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Revisões Feitas</div>
            <div style={{ fontWeight: 800, fontSize: '1.15rem' }} className="tabular">
              {reviewCount}/{totalTopics}
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Questões Praticadas</div>
            <div style={{ fontWeight: 800, fontSize: '1.15rem' }} className="tabular">
              {practiceCount}/{totalTopics}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', fontSize: '0.8rem' }}>
          <span className="tag">Apostilas: {state.readArticles.length}/{STUDY_ARTICLES.length}</span>
          <span className="tag">Livros/Leis: {state.readBooks.length}/{BOOK_RESOURCES.length}</span>
          <span className="tag">Vídeos: {state.watchedVideos.length}/{INITIAL_VIDEOS.length}</span>
          <span className="tag"><MapPin size={12} /> Lotações: 10 capitais (Anexo IV)</span>
          <span className="tag"><Shield size={12} /> 3ª Fase: Sindicância (Deseg/BCB)</span>
        </div>

        <div className="filter-bar">
          <select
            className="select"
            value={expandedSubj}
            onChange={(e) => setExpandedSubj(e.target.value as SubjectId | 'all')}
            aria-label="Filtrar edital por disciplina"
          >
            <option value="all">Todas as 10 Disciplinas</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          <select
            className="select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            aria-label="Filtrar por status do conteúdo"
          >
            <option value="all">Status: Todos os tópicos</option>
            <option value="pending">Ainda não vistos</option>
            <option value="started">Em andamento (parcialmente vistos)</option>
            <option value="done">Concluídos (Teoria + Revisão + Questões)</option>
            <option value="review_due">Com revisão pendente hoje</option>
          </select>
        </div>
      </div>

      {/* Disciplinas e Tópicos */}
      {SUBJECTS.filter((s) => expandedSubj === 'all' || s.id === expandedSubj).map((subj) => {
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

        return (
          <section key={subj.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                  <span className="tag" style={{ background: `color-mix(in srgb, ${subj.color} 15%, transparent)`, color: subj.color }}>
                    {subj.module === 'gerais' ? 'Conhecimentos Gerais' : 'Conhecimentos Específicos'}
                  </span>
                  <span className="tag">{subj.examQuestions}q • peso {subj.weight.toFixed(1)}</span>
                  <span className="tag">{doneInSubj}/{subj.topics.length} já vistos</span>
                </div>
                <h2 style={{ margin: 0, fontSize: '1.08rem' }}>{subj.name}</h2>
              </div>
              <button type="button" className="btn btn-sm" onClick={() => onGoToQuestions(subj.id)}>
                Resolver Questões
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
                const isDue = Boolean(tp.nextReviewAt && tp.nextReviewAt <= now);

                return (
                  <div
                    key={topic.id}
                    style={{
                      border: `1px solid ${isMastered ? 'color-mix(in srgb, var(--success) 45%, var(--border))' : 'var(--border)'}`,
                      borderRadius: 12,
                      padding: '12px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
                      <div style={{ flex: '1 1 260px' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <span style={{ color: 'var(--brand)' }}>[{topic.code}]</span> {topic.title}
                          {isMastered && (
                            <span className="tag" style={{ color: 'var(--success)', background: 'color-mix(in srgb, var(--success) 14%, transparent)' }}>
                              <CheckCircle2 size={12} /> Concluído
                            </span>
                          )}
                          {isDue && (
                            <span className="tag" style={{ color: 'var(--warning)' }}>
                              Revisar Hoje
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 2 }}>
                          {topic.details}
                        </div>
                      </div>

                      <div className="checklist-controls">
                        <label className="check-chip">
                          <input
                            type="checkbox"
                            checked={tp.theoryDone}
                            onChange={(e) => onUpdateTopic(topic.id, { theoryDone: e.target.checked })}
                          />
                          Leitura/Teoria
                        </label>
                        <label className="check-chip">
                          <input
                            type="checkbox"
                            checked={Boolean(tp.videoDone)}
                            onChange={(e) => onUpdateTopic(topic.id, { videoDone: e.target.checked })}
                          />
                          Videoaula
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
                          title="Registrar revisão hoje e agendar próximo ciclo (1→7→15→30 dias)"
                        >
                          <CalendarCheck size={14} /> Revisado ({tp.reviewCount ?? 0}x)
                        </button>
                      </div>
                    </div>

                    {tp.nextReviewAt && (
                      <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                        Próxima revisão espaçada: <strong>{new Date(tp.nextReviewAt).toLocaleDateString('pt-BR')}</strong>
                        {tp.lastReviewedAt ? ` • Última: ${new Date(tp.lastReviewedAt).toLocaleDateString('pt-BR')}` : ''}
                      </div>
                    )}

                    <input
                      type="text"
                      className="input"
                      style={{ fontSize: '0.82rem', padding: '8px 10px' }}
                      placeholder="Anotação rápida ou ponto de revisão deste tópico..."
                      value={tp.notes}
                      onChange={(e) => onUpdateTopic(topic.id, { notes: e.target.value })}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
