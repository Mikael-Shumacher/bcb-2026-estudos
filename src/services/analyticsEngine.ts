import { ContestConfig, ErrorReason, SubjectId, UserStudyState } from '../types';
import { EXAM_METADATA, SUBJECT_MAP } from '../data/syllabus';
import { BUILTIN_CONTEST_CONFIGS } from '../data/contestEngine';
import { ARTICLE_INDEX, BOOK_INDEX, VIDEO_INDEX } from '../data/materialsIndex';
import { INITIAL_FLASHCARDS } from '../data/reviewContent';
import { effectivePassedCutoffForRecord, getTodayISO } from './storage';
import { answerTopicIdInContest } from './topicMastery';
import { evaluateCutoff } from './cutoff';
import { DAY_MS } from './shared';


export interface SubjectAnalytics {
  subjectId: SubjectId;
  name: string;
  shortName: string;
  module: 'gerais' | 'especificos';
  weight: number;
  examQuestions: number;
  maxPoints: number;
  color: string;
  answered: number;
  correct: number;
  accuracy: number | null;
  avgTimeSec: number;
  topicsSeen: number;
  topicsTotal: number;
  projectedPoints: number;
  weakestTopic: { title: string; accuracy: number; answered: number } | null;
}

export interface StudyAnalyticsSummary {
  totalAnswered: number;
  totalCorrect: number;
  accuracy: number;
  avgTimeSec: number;
  totalStudyMinutes: number;
  streak: number;
  daysToExam: number;
  todayQuestions: number;
  todayMinutes: number;
  todayFlashcards: number;
  editalSeenTopics: number;
  editalTotalTopics: number;
  editalCoveragePct: number;
  overallProgressPct: number;
  dueReviewsCount: number;
  dueFlashcardsCount: number;
  masteredFlashcardsCount: number;
  projectedScore: number;
  projectedGeraisHits: number;
  projectedEspecificosHits: number;
  projectedCutoffPass: boolean;
  readinessIndex: number; // 0..100
  bySubject: SubjectAnalytics[];
  topWeaknesses: SubjectAnalytics[];
  last14Days: { iso: string; label: string; answered: number; correct: number; minutes: number }[];
  heatmap84Days: {
    iso: string;
    label: string;
    score: number;
    level: 0 | 1 | 2 | 3 | 4;
    answered: number;
    minutes: number;
    flashcards: number;
  }[];
  accuracyByDifficulty: {
    difficulty: 'facil' | 'medio' | 'dificil';
    label: string;
    answered: number;
    correct: number;
    accuracy: number | null;
  }[];
  errorReasonStats: {
    reason: ErrorReason;
    label: string;
    count: number;
    pct: number;
  }[];
  simuladoTrend: {
    id: string;
    label: string;
    dateLabel: string;
    pct: number;
    passed: boolean | null;
    scoreText: string;
  }[];
  weeklyPlan: {
    dayLabel: string;
    primarySubject: SubjectAnalytics;
    secondarySubject: SubjectAnalytics;
    focusAction: string;
  }[];
  nextRecommendedAction: {
    title: string;
    subtitle: string;
    targetSection: 'painel' | 'estudar' | 'questoes' | 'revisar';
    subjectId?: SubjectId;
  };
}

export function computeStudyAnalytics(
  state: UserStudyState,
  contestConfig?: ContestConfig
): StudyAnalyticsSummary {
  const cfg = contestConfig ?? BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'];
  const activeSubjects = cfg.subjects;
  const activeSubjectIds = new Set<string>(activeSubjects.map((s) => s.id));
  const now = Date.now();
  const allAnswers = Object.values(state.answers);
  const contestAnswers = allAnswers.filter((a) => activeSubjectIds.has(a.subjectId));
  const totalAnswered = contestAnswers.length;
  const totalCorrect = contestAnswers.filter((a) => a.isCorrect).length;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  // Tempo médio só das medições reais (> 0 e finitas): tempo zero ou
  // ausente virava 35s fabricado por questão (média exibida sem medição).
  const avgTimeOf = (answers: typeof contestAnswers): number => {
    const timed = answers.filter(
      (a) => typeof a.timeSpentSec === 'number' && Number.isFinite(a.timeSpentSec) && a.timeSpentSec > 0
    );
    return timed.length > 0
      ? Math.round(timed.reduce((acc, a) => acc + a.timeSpentSec, 0) / timed.length)
      : 0;
  };
  const avgTimeSec = avgTimeOf(contestAnswers);

  const totalStudyMinutes = state.studySessions.reduce((acc, s) => acc + s.minutes, 0);

  // Streak
  let streak = 0;
  const todayDate = new Date();
  for (let d = 0; d < 365; d++) {
    const dt = new Date(todayDate);
    dt.setDate(todayDate.getDate() - d);
    const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    const act = state.dailyActivity[iso];
    if (act && (act.questionsAnswered > 0 || act.studyMinutes > 0 || (act.flashcardsReviewed ?? 0) > 0)) {
      streak++;
    } else if (d > 0) {
      break;
    }
  }

  // Last 14 days
  const last14Days = [];
  for (let d = 13; d >= 0; d--) {
    const dt = new Date(todayDate);
    dt.setDate(todayDate.getDate() - d);
    const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    const act = state.dailyActivity[iso];
    last14Days.push({
      iso,
      label: `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`,
      answered: act?.questionsAnswered ?? 0,
      correct: act?.questionsCorrect ?? 0,
      minutes: act?.studyMinutes ?? 0,
    });
  }

  // Heatmap 84 days (12 weeks, GitHub-style)
  const heatmap84Days: StudyAnalyticsSummary['heatmap84Days'] = [];
  for (let d = 83; d >= 0; d--) {
    const dt = new Date(todayDate);
    dt.setDate(todayDate.getDate() - d);
    const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    const act = state.dailyActivity[iso];
    const answered = act?.questionsAnswered ?? 0;
    const minutes = act?.studyMinutes ?? 0;
    const flashcards = act?.flashcardsReviewed ?? 0;
    const score = answered * 2 + Math.round(minutes / 10) + flashcards;
    const level: 0 | 1 | 2 | 3 | 4 =
      score === 0 ? 0 : score <= 6 ? 1 : score <= 18 ? 2 : score <= 36 ? 3 : 4;
    heatmap84Days.push({
      iso,
      label: `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`,
      score,
      level,
      answered,
      minutes,
      flashcards,
    });
  }

  // Accuracy by difficulty
  const diffMeta: { difficulty: 'facil' | 'medio' | 'dificil'; label: string }[] = [
    { difficulty: 'facil', label: 'Fácil' },
    { difficulty: 'medio', label: 'Médio' },
    { difficulty: 'dificil', label: 'Difícil' },
  ];
  const accuracyByDifficulty = diffMeta.map(({ difficulty, label }) => {
    const subset = contestAnswers.filter((a) => (a.difficulty ?? 'medio') === difficulty);
    const ok = subset.filter((a) => a.isCorrect).length;
    return {
      difficulty,
      label,
      answered: subset.length,
      correct: ok,
      accuracy: subset.length > 0 ? Math.round((ok / subset.length) * 100) : null,
    };
  });

  // Error reason stats
  const reasonLabels: { reason: ErrorReason; label: string }[] = [
    { reason: 'teoria', label: 'Falta de Teoria' },
    { reason: 'pegadinha', label: 'Pegadinha da Banca' },
    { reason: 'desatencao', label: 'Desatenção' },
    { reason: 'lei_formula', label: 'Esqueci Lei/Fórmula' },
  ];
  const wrongWithReason = contestAnswers.filter((a) => !a.isCorrect && a.errorReason);
  const errorReasonStats = reasonLabels.map(({ reason, label }) => {
    const count = wrongWithReason.filter((a) => a.errorReason === reason).length;
    const pct = wrongWithReason.length > 0 ? Math.round((count / wrongWithReason.length) * 100) : 0;
    return { reason, label, count, pct };
  });

  // Simulado trend (last 10 chronological) — só do concurso ativo:
  // misturava simulados de outros concursos (trocar p/ IBGE mostrava a
  // evolução do BCB como se fosse do IBGE). Registro antigo sem
  // contestId fica fora: não dá p/ saber de qual concurso era (o
  // storage já infere o IBGE inequívoco na normalização).
  const simuladoTrend = [...state.simulados]
    .filter((sim) => sim && sim.contestId === cfg.id)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 10)
    .reverse()
    .map((sim, i) => {
      const dt = new Date(sim.createdAt);
      const score = typeof sim.score === 'number' && Number.isFinite(sim.score) ? sim.score : 0;
      const maxScore =
        typeof sim.maxScore === 'number' && Number.isFinite(sim.maxScore) ? sim.maxScore : 0;
      const pct = maxScore > 0 ? Math.min(100, Math.max(0, Math.round((score / maxScore) * 100))) : 0;
      return {
        id: sim.id,
        label: `S${i + 1}`,
        dateLabel: `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`,
        pct,
        passed: effectivePassedCutoffForRecord(sim, state.contests),
        scoreText: `${score.toFixed(1)}/${maxScore.toFixed(1)}`,
      };
    });

  // Subject & topic breakdown + adaptive contest score projection
  let projectedScore = 0;
  let projectedGeraisHits = 0;
  let projectedEspecificosHits = 0;
  let totalGeraisQ = 0;
  let totalEspecificosQ = 0;
  const projectedBySubject: Partial<Record<SubjectId, { correct: number; total: number }>> = {};
  let editalSeenTopics = 0;
  let editalTotalTopics = 0;
  let dueReviewsCount = 0;

  // Questões por disciplina na prova: edital que só divulga o total
  // por bloco (IPREV: examQuestions = 0 em todas) distribui o bloco
  // igualmente entre as disciplinas do módulo — sem isso a projeção
  // do IPREV era sempre 0 acertos/0 pontos, com qualquer desempenho.
  const effectiveExamQuestions = (subj: (typeof activeSubjects)[number]): number => {
    if (subj.examQuestions > 0) return subj.examQuestions;
    const blockTotal =
      subj.module === 'gerais' ? (cfg.generalQuestions ?? 0) : (cfg.specificQuestions ?? 0);
    const blockSubjects = activeSubjects.filter((s) => s.module === subj.module).length;
    return blockTotal > 0 && blockSubjects > 0 ? blockTotal / blockSubjects : 0;
  };

  const bySubject: SubjectAnalytics[] = activeSubjects.map((subj) => {
    const ans = allAnswers.filter((a) => a.subjectId === subj.id);
    const ok = ans.filter((a) => a.isCorrect).length;
    const acc = ans.length > 0 ? Math.round((ok / ans.length) * 100) : null;
    const subAvgSec = avgTimeOf(ans);

    let topicsSeen = 0;
    for (const t of subj.topics) {
      editalTotalTopics++;
      const tp = state.topicProgress[t.id];
      if (tp && (tp.theoryDone || tp.videoDone || tp.reviewDone || tp.practiceDone)) {
        topicsSeen++;
        editalSeenTopics++;
        // Mesmo fallback da Agenda (ReviewView): sem nextReviewAt, vence
        // 1 dia após a última atualização — senão os contadores divergem.
        const nextReviewAt = tp.nextReviewAt ?? tp.updatedAt + DAY_MS;
        if (nextReviewAt <= now) dueReviewsCount++;
      }
    }

    // Weakest topic inside this subject. Conta pelo tópico do edital
    // (resolvido se for deste concurso, senão o original — mesma regra
    // do mastery): responder no IBGE (resolvido LP) e olhar no BCB
    // (original pt-*) perdia a resposta do tópico fraco.
    const subjectTopicIds = new Set(subj.topics.map((t) => t.id));
    let weakestTopic: SubjectAnalytics['weakestTopic'] = null;
    for (const t of subj.topics) {
      const tAns = ans.filter((a) => answerTopicIdInContest(a, subjectTopicIds) === t.id);
      if (tAns.length > 0) {
        const tAcc = Math.round((tAns.filter((a) => a.isCorrect).length / tAns.length) * 100);
        if (!weakestTopic || tAcc < weakestTopic.accuracy) {
          weakestTopic = { title: t.title, accuracy: tAcc, answered: tAns.length };
        }
      }
    }

    const examQuestions = effectiveExamQuestions(subj);
    const effectiveRate = acc !== null ? acc / 100 : 0;
    const expectedHits = examQuestions * effectiveRate;
    projectedBySubject[subj.id] = { correct: expectedHits, total: examQuestions };
    const projPts = Math.round(expectedHits * subj.weight * 10) / 10;
    projectedScore += projPts;
    if (subj.module === 'gerais') {
      projectedGeraisHits += expectedHits;
      totalGeraisQ += examQuestions;
    } else {
      projectedEspecificosHits += expectedHits;
      totalEspecificosQ += examQuestions;
    }

    return {
      subjectId: subj.id,
      name: subj.name,
      shortName: subj.shortName,
      module: subj.module,
      weight: subj.weight,
      examQuestions,
      maxPoints: subj.maxPoints > 0 ? subj.maxPoints : Math.round(examQuestions * subj.weight * 10) / 10,
      color: subj.color,
      answered: ans.length,
      correct: ok,
      accuracy: acc,
      avgTimeSec: subAvgSec,
      topicsSeen,
      topicsTotal: subj.topics.length,
      projectedPoints: projPts,
      weakestTopic,
    };
  });

  projectedScore = Math.round(projectedScore * 10) / 10;
  // Projeção contra o corte OFICIAL do concurso (evaluateCutoff), com
  // acertos projetados SEM arredondar: pelos percentuais do config,
  // IBGE/IPREV (minGeraisPct/minEspecificosPct = 0) projetavam "Acima
  // do Corte" até com 0% de acerto, e 17,6 projetados viravam 18.
  const projectedCutoffPass =
    totalAnswered >= 20 &&
    evaluateCutoff({
      contest: cfg,
      mode: 'completo_80',
      totalQuestions: totalGeraisQ + totalEspecificosQ,
      geraisCorrect: projectedGeraisHits,
      geraisTotal: totalGeraisQ,
      especificosCorrect: projectedEspecificosHits,
      especificosTotal: totalEspecificosQ,
      bySubjectCorrect: projectedBySubject,
    }).passed === true;
  projectedGeraisHits = Math.round(projectedGeraisHits);
  projectedEspecificosHits = Math.round(projectedEspecificosHits);

  // Flashcards due & mastered (scoped to active contest)
  const seenCardIds = new Set<string>();
  const allFlashcards = [...state.customFlashcards, ...INITIAL_FLASHCARDS].filter((fc) => {
    if (!activeSubjectIds.has(fc.subjectId) || seenCardIds.has(fc.id)) return false;
    seenCardIds.add(fc.id);
    return true;
  });
  let dueFlashcardsCount = 0;
  let masteredFlashcardsCount = 0;
  for (const fc of allFlashcards) {
    const p = state.flashcardProgress[fc.id];
    // Só cartão já iniciado e vencido (mesma regra da fila unificada):
    // cartão nunca visto inflava o contador com o catálogo inteiro.
    if (p && Number.isFinite(p.nextReviewAt) && p.nextReviewAt <= now) dueFlashcardsCount++;
    if (p && p.level >= 3) masteredFlashcardsCount++;
  }

  const editalCoveragePct = Math.round((editalSeenTopics / Math.max(1, editalTotalTopics)) * 100);
  const contestArticles = ARTICLE_INDEX.filter(
    (a) => activeSubjectIds.has(a.subjectId) || (cfg.hasDiscursiva && a.subjectId === 'redacao')
  );
  const contestBooks = BOOK_INDEX.filter((b) => activeSubjectIds.has(b.subjectId));
  const contestVideos = VIDEO_INDEX.filter(
    (v) => activeSubjectIds.has(v.subjectId) || (cfg.hasDiscursiva && v.subjectId === 'redacao')
  );
  const totalMaterials =
    editalTotalTopics + contestArticles.length + contestBooks.length + contestVideos.length;
  const articleSet = new Set(contestArticles.map((a) => a.id));
  const bookSet = new Set(contestBooks.map((b) => b.id));
  const videoSet = new Set(contestVideos.map((v) => v.id));
  const uniqueSeen = (ids: string[], allowed: Set<string>) =>
    new Set(ids.filter((id) => allowed.has(id))).size;
  const seenMaterials =
    editalSeenTopics +
    uniqueSeen(state.readArticles, articleSet) +
    uniqueSeen(state.readBooks, bookSet) +
    uniqueSeen(state.watchedVideos, videoSet);
  const overallProgressPct = Math.min(
    100,
    Math.round((seenMaterials / Math.max(1, totalMaterials)) * 100)
  );

  // Readiness index: 50% accuracy (scaled by confidence), 30% edital coverage, 20% practice volume (up to 400q)
  const volumeFactor = Math.min(1, totalAnswered / 400);
  const readinessIndex = Math.min(
    100,
    Math.round(accuracy * 0.5 * Math.min(1, totalAnswered / 30) + editalCoveragePct * 0.3 + volumeFactor * 20)
  );

  // Top 3 weaknesses prioritized by low accuracy & high exam weight
  const topWeaknesses = [...bySubject]
    .sort((a, b) => {
      const scoreA = a.accuracy === null ? -10 : a.accuracy;
      const scoreB = b.accuracy === null ? -10 : b.accuracy;
      return scoreA - scoreB || b.maxPoints - a.maxPoints;
    })
    .slice(0, 3);

  // Smart Weekly Study Plan (Seg–Sáb)
  const sortedForPlan = [...bySubject].sort(
    (a, b) => (a.accuracy ?? -5) - (b.accuracy ?? -5) || b.maxPoints - a.maxPoints
  );
  const dayNames = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const weeklyPlan = sortedForPlan.length === 0 ? [] : dayNames.map((dayLabel, idx) => {
    const primary = sortedForPlan[idx % sortedForPlan.length];
    const secondary = sortedForPlan[(idx + 3) % sortedForPlan.length];
    const focusAction =
      idx === 5
        ? cfg.hasDiscursiva
          ? `Simulado ${cfg.banca} + Revisão 1-7-15-30d + Discursiva`
          : `Simulado ${cfg.banca} + Revisão Espaçada 1-7-15-30d`
        : primary.answered < 10
          ? 'Ler apostila/aula + 15 questões comentadas'
          : (primary.accuracy ?? 0) < 70
            ? 'Reforço no Caderno de Erros + Flashcards'
            : `Manutenção com 20 questões ${cfg.banca} + Revisão`;
    return { dayLabel, primarySubject: primary, secondarySubject: secondary, focusAction };
  });

  const todayAct = state.dailyActivity[getTodayISO()];
  const todayQuestions = todayAct?.questionsAnswered ?? 0;
  const todayMinutes = todayAct?.studyMinutes ?? 0;
  const todayFlashcards = todayAct?.flashcardsReviewed ?? 0;

  // Diferença em dias de calendário local: parsear 'YYYY-MM-DD' como UTC
  // fazia "faltam 0 dias" já na véspera à noite (UTC-3).
  const examIso = cfg.examDate || EXAM_METADATA.dataProva;
  const examMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(examIso);
  const daysToExam = examMatch
    ? Math.max(
        0,
        Math.round(
          (Date.UTC(Number(examMatch[1]), Number(examMatch[2]) - 1, Number(examMatch[3])) -
            Date.UTC(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate())) /
            DAY_MS
        )
      )
    : Math.max(0, Math.ceil((new Date(examIso).getTime() - now) / DAY_MS));

  // Smart next step
  let nextRecommendedAction: StudyAnalyticsSummary['nextRecommendedAction'];
  if (dueReviewsCount > 0) {
    nextRecommendedAction = {
      title: `Revisar ${dueReviewsCount} tópico(s) pendente(s) hoje`,
      subtitle: 'Sua agenda de repetição espaçada (1-7-15-30 dias) tem conteúdos prontos para fixação.',
      targetSection: 'revisar',
    };
  } else if (todayQuestions < state.dailyGoalQuestions && topWeaknesses[0]) {
    nextRecommendedAction = {
      title: `Treinar ${topWeaknesses[0].shortName} (${state.dailyGoalQuestions - todayQuestions}q restantes na meta)`,
      subtitle:
        topWeaknesses[0].accuracy === null
          ? 'Você ainda não resolveu questões desta disciplina de alto peso no edital.'
          : `Sua taxa atual é ${topWeaknesses[0].accuracy}% — elevar para 75%+ gera forte ganho de nota.`,
      targetSection: 'questoes',
      subjectId: topWeaknesses[0].subjectId,
    };
  } else {
    nextRecommendedAction = {
      title: 'Avançar na leitura silenciosa ou videoaulas',
      subtitle: 'Meta de questões de hoje concluída! Aproveite para avançar no conteúdo teórico e checklist.',
      targetSection: 'estudar',
    };
  }

  return {
    totalAnswered,
    totalCorrect,
    accuracy,
    avgTimeSec,
    totalStudyMinutes,
    streak,
    daysToExam,
    todayQuestions,
    todayMinutes,
    todayFlashcards,
    editalSeenTopics,
    editalTotalTopics,
    editalCoveragePct,
    overallProgressPct,
    dueReviewsCount,
    dueFlashcardsCount,
    masteredFlashcardsCount,
    projectedScore,
    projectedGeraisHits,
    projectedEspecificosHits,
    projectedCutoffPass,
    readinessIndex,
    bySubject,
    topWeaknesses,
    last14Days,
    heatmap84Days,
    accuracyByDifficulty,
    errorReasonStats,
    simuladoTrend,
    weeklyPlan,
    nextRecommendedAction,
  };
}

export function exportAnalyticsCSV(state: UserStudyState): string {
  const header = 'Data;QuestaoID;Disciplina;Topico;Acertou;TempoSegundos';
  const cell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = Object.values(state.answers)
    .sort((a, b) => b.answeredAt - a.answeredAt)
    .map((a) => {
      const dt = new Date(a.answeredAt);
      const dateStr = Number.isNaN(dt.getTime())
        ? ''
        : `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
      const subj = SUBJECT_MAP[a.subjectId]?.name ?? a.subjectId;
      return [dateStr, cell(a.questionId), cell(subj), cell(a.topicId), a.isCorrect ? 'SIM' : 'NAO', String(a.timeSpentSec ?? '')].join(';');
    });
  return [header, ...rows].join('\n');
}
