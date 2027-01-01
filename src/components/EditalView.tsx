import React, { useEffect, useState } from 'react';
import { BookOpen, CalendarCheck, CheckCircle2, ChevronDown, ExternalLink, HelpCircle, Play, Scale, Search } from 'lucide-react';
import { ContestConfig, SubjectId, TopicProgress, UserStudyState } from '../types';
import { BOOK_RESOURCES, INITIAL_VIDEOS, STUDY_ARTICLES } from '../data/studyLibrary';
import { FOCUSED_VIDEO_LESSONS } from '../data/focusedStudyAdditions';
import { ibgePlanDayFor } from '../data/ibgeStudyPlan';
import { trailDayFor } from '../data/studyTrail';
import { videoTopicIds } from '../data/videoTopicMap';
import { normalizeSearch } from '../services/shared';

interface EditalViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  onUpdateTopic: (topicId: string, patch: Partial<TopicProgress>) => void;
  onMarkTopicReviewedToday: (topicId: string) => void;
  onGoToQuestions: (subjectId: SubjectId, topicId?: string) => void;
  onOpenStudyLibrary?: (subjectId: SubjectId, topicId?: string) => void;
  onOpenVadeMecum?: (lawId?: string) => void;
}

export const EditalView: React.FC<EditalViewProps> = ({
  state,
  contestConfig,
  onUpdateTopic,
  onMarkTopicReviewedToday,
  onGoToQuestions,
  onOpenStudyLibrary,
  onOpenVadeMecum,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'started' | 'done' | 'review_due'>('all');
  const [editalQuery, setEditalQuery] = useState('');
  const [expandAllDetails, setExpandAllDetails] = useState(false);
  const [openDetailsMap, setOpenDetailsMap] = useState<Record<string, boolean>>({});
  const [openSubjectId, setOpenSubjectId] = useState<SubjectId | null>(contestConfig.subjects[0]?.id ?? 'portugues');

  useEffect(() => {
    if (!contestConfig.subjects.some((s) => s.id === openSubjectId)) {
      setOpenSubjectId(contestConfig.subjects[0]?.id ?? null);
    }
  }, [contestConfig, openSubjectId]);

  const now = Date.now();
  const queryNorm = normalizeSearch(editalQuery.trim());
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

  const topicVideoIds = new Set(
    [...FOCUSED_VIDEO_LESSONS, ...INITIAL_VIDEOS].flatMap((v) => videoTopicIds(v))
  );
  const ibgePlanDay = contestConfig.id === 'ibge-apm-2026' ? ibgePlanDayFor(new Date()) : null;
  const trailDay = trailDayFor(contestConfig, new Date());
  const planDay = ibgePlanDay
    ? { label: ibgePlanDay.label, topicIds: ibgePlanDay.topicIds }
    : trailDay
      ? { label: trailDay.label, topicIds: trailDay.topicIds }
      : null;
  const planTopics = (planDay?.topicIds ?? [])
    .map((id) => {
      for (const subj of contestConfig.subjects) {
        const topic = subj.topics.find((t) => t.id === id);
        if (topic) return { subj, topic };
      }
      return null;
    })
    .filter(Boolean) as { subj: (typeof contestConfig.subjects)[number]; topic: (typeof contestConfig.subjects)[number]['topics'][number] }[];
  const nextPending = contestConfig.subjects
    .flatMap((subj) => subj.topics.map((topic) => ({ subj, topic })))
    .find(({ topic }) => {
      const p = state.topicProgress[topic.id];
      return !(p && p.theoryDone && p.practiceDone);
    });

  const isTopicVisible = (subj: (typeof contestConfig.subjects)[number], topic: (typeof subj.topics)[number]) => {
    const p = state.topicProgress[topic.id];
    const isStarted = Boolean(p && (p.theoryDone || p.videoDone || p.reviewDone || p.practiceDone));
    const isFull = Boolean(p && p.theoryDone && p.reviewDone && p.practiceDone);
    const isDue = Boolean(isStarted && p?.nextReviewAt && p.nextReviewAt <= now);
    if (statusFilter === 'pending' && isStarted) return false;
    if (statusFilter === 'started' && !(isStarted && !isFull)) return false;
    if (statusFilter === 'done' && !isFull) return false;
    if (statusFilter === 'review_due' && !isDue) return false;
    if (queryNorm) {
      const hay = normalizeSearch(`${subj.name} ${topic.code} ${topic.title} ${topic.details}`);
      if (!hay.includes(queryNorm)) return false;
    }
    return true;
  };
  const hasVisibleTopics = contestConfig.subjects.some((subj) =>
    subj.topics.some((topic) => isTopicVisible(subj, topic))
  );

  const handleToggleAllDetails = () => {
    const next = !expandAllDetails;
    setExpandAllDetails(next);
    const updated: Record<string, boolean> = {};
    for (const s of contestConfig.subjects) {
      for (const t of s.topics) updated[t.id] = next;
    }
    setOpenDetailsMap(updated);
  };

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

          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--muted)',
              }}
            />
            <input
              type="search"
              className="input"
              style={{ paddingLeft: 32 }}
              placeholder="Buscar no edital (ex.: OAM, 7.4, 236, crase, LGPD)..."
              aria-label="Buscar no conteúdo programático do edital"
              value={editalQuery}
              onChange={(e) => setEditalQuery(e.target.value)}
            />
          </div>

          <button
            type="button"
            className={`btn btn-sm ${expandAllDetails ? 'btn-primary' : ''}`}
            aria-expanded={expandAllDetails}
            onClick={handleToggleAllDetails}
          >
            {expandAllDetails ? 'Recolher subitens' : 'Expandir todos os subitens'}
          </button>
        </div>
      </div>


      {(contestConfig.id === 'ibge-apm-2026' || trailDay) && (
        <section className="card callout-box" aria-label="Trilha de estudos" style={{ display: 'grid', gap: 10 }}>
          <strong style={{ color: 'var(--brand)', fontSize: '0.95rem' }}>
            {ibgePlanDay
              ? `Trilha de hoje (${String(ibgePlanDay.day).padStart(2, '0')}/01): ${ibgePlanDay.label}`
              : planDay
                ? `Trilha de hoje: ${planDay.label}`
                : 'Trilha IBGE até a prova de 31/01'}
          </strong>
          {planTopics.length > 0 ? (
            <div style={{ display: 'grid', gap: 8 }}>
              {planTopics.map(({ subj, topic }) => {
                const p = state.topicProgress[topic.id];
                const done = Boolean(p && p.theoryDone && p.practiceDone);
                return (
                  <div key={topic.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.88rem' }}>
                      <span style={{ color: 'var(--brand)', fontWeight: 700 }}>[{topic.code}]</span> {topic.title}
                      {done ? ' ✓' : ''}
                    </span>
                    <span style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap' }}>
                      {onOpenStudyLibrary && (
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenStudyLibrary(subj.id, topic.id)}>
                          <BookOpen size={14} /> Conteúdo + vídeo
                        </button>
                      )}
                      <button type="button" className="btn btn-sm" onClick={() => onGoToQuestions(subj.id, topic.id)}>
                        <HelpCircle size={14} /> Questões
                      </button>
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
              {ibgePlanDay
                ? 'Dia de simulado/revisão no plano — sem tópico novo. '
                : ''}
              {nextPending
                ? `Próximo tópico pendente: [${nextPending.topic.code}] ${nextPending.topic.title}.`
                : 'Todos os tópicos com leitura e questões concluídas. Reta final!'}
            </p>
          )}
          {planTopics.length === 0 && nextPending && onOpenStudyLibrary && (
            <div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenStudyLibrary(nextPending.subj.id, nextPending.topic.id)}>
                <BookOpen size={14} /> Estudar próximo tópico
              </button>
            </div>
          )}
        </section>
      )}

      {/* Diretrizes oficiais do conteúdo programático (legislação, doutrina e súmulas) */}
      {contestConfig.editalPreamble && contestConfig.editalPreamble.length > 0 && (
        <section
          className="card callout-box"
          aria-label="Diretrizes Oficiais do Conteúdo Programático"
          style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
        >
          <div className="header-top-row" style={{ gap: 8 }}>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--brand)', fontSize: '0.92rem' }}>
              <Scale size={16} /> Diretrizes Oficiais do Edital — Legislação, Doutrina e Súmulas
            </strong>
            {onOpenVadeMecum && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onOpenVadeMecum('law-sumulas-juris')}
              >
                <BookOpen size={14} /> Abrir Súmulas &amp; Jurisprudência
              </button>
            )}
          </div>
          {contestConfig.editalPreamble.map((line, i) => (
            <p key={i} style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
              {line}
            </p>
          ))}
        </section>
      )}

      {/* Acordeões limpos */}
      {!hasVisibleTopics && (
        <div className="card empty-state">
          <span>Nenhum tópico encontrado para esse filtro.</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              setStatusFilter('all');
              setEditalQuery('');
            }}
          >
            Limpar filtros
          </button>
        </div>
      )}
      <div className="view-stack" style={{ gap: 10 }}>
        {contestConfig.subjects.map((subj) => {
          const visibleTopics = subj.topics.filter((topic) => isTopicVisible(subj, topic));

          if (visibleTopics.length === 0) return null;

          const doneInSubj = subj.topics.filter((t) => {
            const p = state.topicProgress[t.id];
            return p && (p.theoryDone || p.videoDone || p.practiceDone);
          }).length;
          const pctSubj = Math.round((doneInSubj / subj.topics.length) * 100);
          const isOpen = openSubjectId === subj.id || statusFilter !== 'all' || queryNorm.length > 0 || expandAllDetails;

          return (
            <section key={subj.id} className="card accordion-card">
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenSubjectId(isOpen && !queryNorm && !expandAllDetails ? null : subj.id)}
              >
                <div style={{ minWidth: 0, flex: 1, textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 3 }}>
                    <span className="tag" style={{ color: `color-mix(in srgb, ${subj.color} 62%, var(--text))`, background: `color-mix(in srgb, ${subj.color} 14%, transparent)` }}>
                      {subj.module === 'gerais' ? 'Gerais' : 'Específicos'} • {subj.examQuestions > 0 ? `${subj.examQuestions}q` : 'quantidade não detalhada'}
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
                    const subItems = topic.details
                      .split(/[;.]\s+(?=\d|[A-Za-zÀ-ÿ])/)
                      .map((part) => part.trim().replace(/[;.]$/, ''))
                      .filter((part) => part.length > 2);
                    const detailsOpen = Boolean(openDetailsMap[topic.id] || queryNorm.length > 0);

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
                          {onOpenStudyLibrary && topicVideoIds.has(topic.id) && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => onOpenStudyLibrary(subj.id, topic.id)}
                              title="Abrir o tópico com a videoaula"
                            >
                              <Play size={14} /> Vídeo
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

                        <details
                          className="clean-details"
                          open={detailsOpen}
                          onToggle={(e) => {
                            const nextOpen = e.currentTarget.open;
                            setOpenDetailsMap((prev) => ({ ...prev, [topic.id]: nextOpen }));
                          }}
                        >
                          <summary>Subitens literais do edital ({subItems.length}) e anotações</summary>
                          <ul style={{ margin: '8px 0', paddingLeft: 18, display: 'grid', gap: 4, fontSize: '0.82rem', color: 'var(--muted)' }}>
                            {subItems.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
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
