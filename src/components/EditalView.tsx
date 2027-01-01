import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Award, BookOpen, CalendarCheck, ChevronDown, CircleDashed, Crown, ExternalLink, HelpCircle, Leaf, Play, Scale, Sprout } from 'lucide-react';
import { ContestConfig, SubjectId, TopicProgress, UserStudyState } from '../types';
// Índice leve em vez de studyLibrary: esta tela só precisa de
// id/disciplina dos materiais para contagens e do botão de vídeo por
// tópico. Importar o acervo inteiro arrastava ~882 KB gzip de apostilas
// para abrir o checklist (medido no build).
import { ARTICLE_INDEX, BOOK_INDEX, FOCUSED_VIDEO_INDEX, VIDEO_INDEX } from '../data/materialsIndex';
import { ibgePlanDayFor } from '../data/ibgeStudyPlan';
import { trailDayFor } from '../data/studyTrail';
import { VIDEO_TOPIC_ASSIGNMENTS } from '../data/videoTopicMap';
import { aggregateAnswersByTopic, computeTopicMastery, isTopicSeen, MASTERY_LEVELS, type MasteryLevel } from '../services/topicMastery';
import { normalizeSearch } from '../services/shared';
import { ProgressBar } from './ProgressBar';
import { SearchInput } from './SearchInput';

const MASTERY_ICONS: Record<MasteryLevel, React.ReactNode> = {
  0: <CircleDashed size={12} aria-hidden="true" />,
  1: <Sprout size={12} aria-hidden="true" />,
  2: <Leaf size={12} aria-hidden="true" />,
  3: <Award size={12} aria-hidden="true" />,
  4: <Crown size={12} aria-hidden="true" />,
};

/**
 * Anotação do tópico com rascunho local: salva ao sair do campo (e ao
 * desmontar), não a cada tecla — antes cada caractere gravava o estado
 * inteiro e contava como pendência de sync (mesmo padrão da nota de
 * questão em QuestionsView).
 */
const TopicNoteInput: React.FC<{
  topicId: string;
  topicTitle: string;
  initial: string;
  onSave: (topicId: string, notes: string) => void;
}> = ({ topicId, topicTitle, initial, onSave }) => {
  const [draft, setDraft] = useState(initial);
  const draftRef = useRef(draft);
  draftRef.current = draft;
  const savedRef = useRef(initial);
  useEffect(() => {
    return () => {
      if (draftRef.current !== savedRef.current) onSave(topicId, draftRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId]);
  return (
    <input
      type="text"
      className="input"
      placeholder="Sua anotação sobre este tópico..."
      aria-label={`Anotação sobre ${topicTitle}`}
      value={draft}
      enterKeyHint="done"
      autoCapitalize="sentences"
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={(e) => {
        // Sem <form>, Enter não fazia nada e o teclado virtual ficava aberto
        // cobrindo os próximos tópicos; confirmar = sair do campo (salva).
        if (e.key === 'Enter') e.currentTarget.blur();
      }}
      onBlur={() => {
        if (draft !== savedRef.current) {
          savedRef.current = draft;
          onSave(topicId, draft);
        }
      }}
    />
  );
};

interface EditalViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  /**
   * Deep-link de tópico (recomendação/Seu dia/CommandPalette): abre o
   * acordeão da disciplina, expande os subitens e rola/foca/destaca o
   * card do tópico. nonce muda a cada pedido; tópico fora do concurso
   * ativo é ignorado (troca de concurso limpa o pedido no App).
   */
  navRequest?: { subjectId?: SubjectId; topicId?: string; nonce: number };
  onUpdateTopic: (topicId: string, patch: Partial<TopicProgress>) => void;
  onMarkTopicReviewedToday: (topicId: string) => void;
  onGoToQuestions: (subjectId: SubjectId, topicId?: string) => void;
  onOpenStudyLibrary?: (subjectId: SubjectId, topicId?: string, opts?: { autoplayVideo?: boolean }) => void;
  onOpenVadeMecum?: (lawId?: string) => void;
}

// Nonce já consumido (módulo, não ref): voltar manualmente à aba
// não re-rola/re-foca o destino de um deep-link antigo.
let lastHandledEditalNavNonce = 0;

export const EditalView: React.FC<EditalViewProps> = ({
  state,
  contestConfig,
  navRequest,
  onUpdateTopic,
  onMarkTopicReviewedToday,
  onGoToQuestions,
  onOpenStudyLibrary,
  onOpenVadeMecum,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'started' | 'done' | 'review_due'>('all');
  const [editalQuery, setEditalQuery] = useState('');
  const deferredEditalQuery = useDeferredValue(editalQuery);
  const [expandAllDetails, setExpandAllDetails] = useState(false);
  const [openDetailsMap, setOpenDetailsMap] = useState<Record<string, boolean>>({});
  const [openSubjectId, setOpenSubjectId] = useState<SubjectId | null>(contestConfig.subjects[0]?.id ?? 'portugues');
  // Acordeão recolhido manualmente enquanto filtro/busca/expandir força
  // todos abertos: sem isto o trigger (aria-expanded=true) era um botão
  // morto durante a busca. Limpa quando a força acaba.
  const [collapsedSubjects, setCollapsedSubjects] = useState<Record<string, boolean>>({});
  const [highlightTopicId, setHighlightTopicId] = useState<string | null>(null);
  const topicCardRefs = useRef(new Map<string, HTMLDivElement>());

  // Deep-link: limpa filtros que esconderiam o tópico, abre acordeão +
  // subitens e, após o render, rola até o card e foca nele (tabIndex -1)
  // com destaque temporário. Reduced-motion: salto direto, sem animação.
  useEffect(() => {
    const topicId = navRequest?.topicId;
    if (!topicId || !navRequest || navRequest.nonce === lastHandledEditalNavNonce) return;
    const owner = contestConfig.subjects.find((subj) => subj.topics.some((t) => t.id === topicId));
    if (!owner) return;
    lastHandledEditalNavNonce = navRequest.nonce;
    setStatusFilter('all');
    setEditalQuery('');
    setOpenSubjectId(owner.id);
    setOpenDetailsMap((prev) => ({ ...prev, [topicId]: true }));
    setHighlightTopicId(topicId);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = topicCardRefs.current.get(topicId);
        if (!el) return;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
        el.focus({ preventScroll: true });
      });
    });
    const timer = window.setTimeout(() => setHighlightTopicId(null), 2800);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
    // contestConfig entra pela busca do dono do tópico; o nonce é o gatilho.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navRequest?.nonce, navRequest?.topicId]);

  useEffect(() => {
    if (statusFilter === 'all' && !deferredEditalQuery.trim() && !expandAllDetails) {
      setCollapsedSubjects((prev) => (Object.keys(prev).length ? {} : prev));
    }
  }, [statusFilter, deferredEditalQuery, expandAllDetails]);

  useEffect(() => {
    if (!contestConfig.subjects.some((s) => s.id === openSubjectId)) {
      setOpenSubjectId(contestConfig.subjects[0]?.id ?? null);
    }
  }, [contestConfig, openSubjectId]);

  const now = Date.now();
  const queryNorm = normalizeSearch(deferredEditalQuery.trim());
  const activeSubjectIds = new Set<string>(contestConfig.subjects.map((s) => s.id));
  const totalTopics = contestConfig.subjects.reduce((acc, s) => acc + s.topics.length, 0);
  const contestTopicIds = new Set(contestConfig.subjects.flatMap((s) => s.topics.map((t) => t.id)));
  const seenTopics = Object.entries(state.topicProgress).filter(
    ([id, t]) => contestTopicIds.has(id) && (t.theoryDone || t.videoDone || t.practiceDone || t.reviewDone)
  ).length;

  const contestArticles = ARTICLE_INDEX.filter(
    (a) => activeSubjectIds.has(a.subjectId) || (contestConfig.hasDiscursiva && a.subjectId === 'redacao')
  );
  const contestBooks = BOOK_INDEX.filter((b) => activeSubjectIds.has(b.subjectId));
  const contestVideos = VIDEO_INDEX.filter(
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
  // Clamp: ids duplicados em readArticles/readBooks/watchedVideos
  // (sync/import) inflavam o numerador e mostravam >100%.
  const globalPct = Math.min(100, Math.max(0, Math.round((completedChecklistItems / Math.max(1, totalChecklistItems)) * 100)));

  // Mesmo conjunto que videoTopicIds() sobre os vídeos completos
  // (topicId + alsoTopicIds + atribuições), a partir do índice leve.
  const topicVideoIds = useMemo(() => {
    const ids = new Set<string>();
    for (const v of [...VIDEO_INDEX, ...FOCUSED_VIDEO_INDEX]) {
      if (v.topicId) ids.add(v.topicId);
      for (const id of v.alsoTopicIds ?? []) ids.add(id);
      for (const a of VIDEO_TOPIC_ASSIGNMENTS[v.id] ?? []) {
        ids.add(a.topicId);
        for (const id of a.alsoTopicIds ?? []) ids.add(id);
      }
    }
    return ids;
  }, []);

  // Acertos por tópico para o nível de domínio: resolvedTopicId quando a
  // questão genérica foi mapeada para este concurso, senão o topicId
  // original (histórico antigo conta como antes, sem duplicar).
  const answersByTopic = useMemo(() => {
    return aggregateAnswersByTopic(state.answers, contestTopicIds);
    // contestTopicIds é derivado de contestConfig a cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.answers, contestConfig.subjects]);

  const masteryCounts = useMemo(() => {
    const counts = [0, 0, 0, 0, 0];
    for (const subj of contestConfig.subjects) {
      for (const topic of subj.topics) {
        const m = computeTopicMastery(state.topicProgress[topic.id], answersByTopic.get(topic.id));
        counts[m.level] += 1;
      }
    }
    return counts;
  }, [contestConfig.subjects, state.topicProgress, answersByTopic]);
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
      <div className="card u-stack-12">
        <div className="header-top-row">
          <div>
            <h2 className="section-h2">Checklist de Conteúdos Já Vistos — {contestConfig.name}</h2>
            <p className="page-sub tabular">
              {contestConfig.subjects.length} {contestConfig.subjects.length === 1 ? 'disciplina' : 'disciplinas'} • Banca {contestConfig.banca} • Toque em uma disciplina para marcar progresso
            </p>
          </div>
          {contestConfig.portalUrl && (
            <a href={contestConfig.portalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              <ExternalLink size={14} aria-hidden="true" /> Portal {contestConfig.banca}
            </a>
          )}
        </div>

        <div className="goal-block">
          <div className="goal-row">
            <span>Progresso Consolidado neste Concurso (Tópicos + Livros + Vídeos)</span>
            <strong className="tabular">{globalPct}%</strong>
          </div>
          <ProgressBar value={globalPct} label="Progresso consolidado neste concurso" />
        </div>

        <div className="mastery-legend" aria-label="Níveis de domínio dos tópicos deste concurso">
          {MASTERY_LEVELS.map((entry) => (
            <span
              key={entry.level}
              className={`mastery-badge mastery-l${entry.level}`}
              title={entry.hint}
              aria-label={`${entry.label}: ${masteryCounts[entry.level]} ${masteryCounts[entry.level] === 1 ? 'tópico' : 'tópicos'}. ${entry.hint}`}
            >
              {MASTERY_ICONS[entry.level]} {entry.label}
              <strong className="tabular">{masteryCounts[entry.level]}</strong>
            </span>
          ))}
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

          <SearchInput
            value={editalQuery}
            onChange={setEditalQuery}
            placeholder="Buscar no edital (ex.: OAM, 7.4, 236, crase, LGPD)..."
            ariaLabel="Buscar no conteúdo programático do edital"
          />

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
        <section className="card trail-card" aria-label="Trilha de estudos">
          <strong className="trail-title">
            {ibgePlanDay
              ? `Trilha de hoje (${String(ibgePlanDay.day).padStart(2, '0')}/01): ${ibgePlanDay.label}`
              : planDay
                ? `Trilha de hoje: ${planDay.label}`
                : 'Trilha IBGE até a prova de 31/01'}
          </strong>
          {planTopics.length > 0 ? (
            <div className="trail-topics">
              {planTopics.map(({ subj, topic }) => {
                const p = state.topicProgress[topic.id];
                const done = Boolean(p && p.theoryDone && p.practiceDone);
                return (
                  <div key={topic.id} className={`trail-topic${done ? ' is-done' : ''}`}>
                    <span className="trail-topic-title">
                      <span style={{ color: 'var(--contest-ink, var(--brand))', fontWeight: 700 }}>[{topic.code}]</span> {topic.title}
                      {done ? ' ✓' : ''}
                    </span>
                    <span className="trail-topic-actions">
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
            <p className="trail-empty">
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

      {/* Diretrizes oficiais do conteúdo programático (legislação, doutrina e
          súmulas) — recolhidas: é texto de referência longo; a tela abre no
          checklist/trilha e as diretrizes ficam a 1 toque. */}
      {contestConfig.editalPreamble && contestConfig.editalPreamble.length > 0 && (
        <details
          className="card callout-box edital-preamble"
          aria-label="Diretrizes Oficiais do Conteúdo Programático"
        >
          <summary
            style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, minHeight: 44, cursor: 'pointer' }}
          >
            <strong className="edital-preamble-title">
              <Scale size={16} /> Diretrizes Oficiais do Edital — Legislação, Doutrina e Súmulas
            </strong>
            <span className="u-note-78">toque para ler</span>
          </summary>
          {contestConfig.editalPreamble.map((line, i) => (
            <p key={i}>
              {line}
            </p>
          ))}
          {onOpenVadeMecum && (
            <div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onOpenVadeMecum('law-sumulas-juris')}
              >
                <BookOpen size={14} /> Abrir Súmulas &amp; Jurisprudência
              </button>
            </div>
          )}
        </details>
      )}

      {/* Acordeões limpos */}
      {!hasVisibleTopics && (
        <div className="card empty-state">
          <span>Nenhum tópico encontrado para esse filtro. Limpe a busca para ver o edital verticalizado completo.</span>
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
      <div className="view-stack u-gap-10">
        {contestConfig.subjects.map((subj) => {
          const visibleTopics = subj.topics.filter((topic) => isTopicVisible(subj, topic));

          if (visibleTopics.length === 0) return null;

          // isTopicSeen: mesma definição do "Edital visto" do Dashboard
          // (tópico só com Revisão marcada conta nos dois).
          const doneInSubj = subj.topics.filter((t) =>
            isTopicSeen(state.topicProgress[t.id])
          ).length;
          const pctSubj = Math.round((doneInSubj / subj.topics.length) * 100);
          const masteredInSubj = subj.topics.filter(
            (t) => computeTopicMastery(state.topicProgress[t.id], answersByTopic.get(t.id)).level === 4
          ).length;
          const forcedOpen = statusFilter !== 'all' || queryNorm.length > 0 || expandAllDetails;
          const isOpen = (openSubjectId === subj.id || forcedOpen) && !collapsedSubjects[subj.id];

          return (
            <section key={subj.id} className="card accordion-card">
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                onClick={() => {
                  if (isOpen && forcedOpen) {
                    setCollapsedSubjects((prev) => ({ ...prev, [subj.id]: true }));
                  } else if (isOpen) {
                    setOpenSubjectId(null);
                  } else {
                    setCollapsedSubjects((prev) => ({ ...prev, [subj.id]: false }));
                    setOpenSubjectId(subj.id);
                  }
                }}
              >
                <div style={{ minWidth: 0, flex: 1, textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 3 }}>
                    {/* 55% como em Questões: a 62% o pior caso (ITA escuro) era
                        4,41:1; a 55% o pior entre as disciplinas do concurso
                        ativo x claro/escuro é 5,05:1 (AA). Ver testes-qa3. */}
                    <span className="tag" style={{ color: `color-mix(in srgb, ${subj.color} 55%, var(--text))`, background: `color-mix(in srgb, ${subj.color} 14%, transparent)` }}>
                      {subj.module === 'gerais' ? 'Gerais' : 'Específicos'} • {subj.examQuestions > 0 ? `${subj.examQuestions}q` : 'quantidade não detalhada'}
                    </span>
                    <span className="tag tabular">{doneInSubj}/{subj.topics.length} vistos ({pctSubj}%)</span>
                    {masteredInSubj > 0 && (
                      <span className="tag mastery-subj-tag tabular">
                        <Crown size={12} aria-hidden="true" /> {masteredInSubj} dominado{masteredInSubj === 1 ? '' : 's'}
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', overflowWrap: 'break-word' }}>{subj.name}</div>
                  <div className="subject-progress" aria-hidden="true">
                    <ProgressBar value={pctSubj} label={`Progresso em ${subj.name}`} size="xs" />
                  </div>
                </div>
                <ChevronDown size={18} className={`accordion-chevron${isOpen ? ' is-open' : ''}`} aria-hidden="true" />
              </button>

              {isOpen && (
                <div className="accordion-body">
                  <div className="header-top-row" style={{ marginBottom: 4 }}>
                    <span className="u-note-80">Marque cada etapa concluída:</span>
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
                    const mastery = computeTopicMastery(tp, answersByTopic.get(topic.id));
                    const subItems = topic.details
                      .split(/[;.]\s+(?=\d|[A-Za-zÀ-ÿ])/)
                      .map((part) => part.trim().replace(/[;.]$/, ''))
                      .filter((part) => part.length > 2);
                    const detailsOpen = Boolean(openDetailsMap[topic.id] || queryNorm.length > 0);

                    return (
                      <div
                        key={topic.id}
                        ref={(el) => {
                          if (el) topicCardRefs.current.set(topic.id, el);
                          else topicCardRefs.current.delete(topic.id);
                        }}
                        tabIndex={-1}
                        role="group"
                        aria-label={`Tópico ${topic.code}: ${topic.title}`}
                        className={`topic-item-card${isMastered ? ' is-mastered' : ''}${highlightTopicId === topic.id ? ' refino-topic-highlight' : ''}`}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <strong className="topic-title u-fs-90">
                            <span className="u-ink-brand">[{topic.code}]</span> {topic.title}
                          </strong>
                          <span
                            className={`mastery-badge mastery-l${mastery.level}`}
                            aria-label={`Domínio: ${mastery.label}. ${MASTERY_LEVELS[mastery.level].hint}`}
                            title={`${MASTERY_LEVELS[mastery.level].hint} • ${mastery.stepsDone}/4 etapas${
                              mastery.answered > 0
                                ? ` • ${mastery.correct}/${mastery.answered} acertos neste tópico`
                                : ''
                            }`}
                          >
                            {MASTERY_ICONS[mastery.level]} {mastery.label}
                          </span>
                        </div>

                        <div className="mastery-row">
                          <div
                            className="mastery-segments"
                            role="progressbar"
                            aria-label={`Domínio de ${topic.title}: ${mastery.label}, ${mastery.stepsDone} de 4 etapas`}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={mastery.scorePct}
                          >
                            {[0, 1, 2, 3].map((i) => (
                              <span key={i} className={`mastery-segment${i < mastery.stepsDone ? ' is-filled' : ''}`} />
                            ))}
                          </div>
                          <span className="mastery-meta tabular">
                            {mastery.stepsDone}/4 etapas
                            {mastery.answered > 0 &&
                              ` • ${mastery.correct}/${mastery.answered} acertos (${Math.round((mastery.accuracy ?? 0) * 100)}%)`}
                          </span>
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
                            aria-label={`Marcar ${topic.title} como revisado hoje (já revisado ${tp.reviewCount ?? 0} ${(tp.reviewCount ?? 0) === 1 ? 'vez' : 'vezes'})`}
                          >
                            <CalendarCheck size={14} aria-hidden="true" /> Revisado ({tp.reviewCount ?? 0}x)
                          </button>
                          {onOpenStudyLibrary && (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => onOpenStudyLibrary(subj.id, topic.id)}
                            >
                              <BookOpen size={14} aria-hidden="true" /> Estudar Tópico
                            </button>
                          )}
                          {onOpenStudyLibrary && topicVideoIds.has(topic.id) && (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => onOpenStudyLibrary(subj.id, topic.id, { autoplayVideo: true })}
                              title="Abrir o tópico já tocando a videoaula"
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
                          <TopicNoteInput
                            key={topic.id}
                            topicId={topic.id}
                            topicTitle={topic.title}
                            initial={tp.notes}
                            onSave={(id, notes) => onUpdateTopic(id, { notes })}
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
