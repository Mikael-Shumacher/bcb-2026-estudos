import type {
  ContestConfig,
  ModuleType,
  Question,
  SimuladoQuestionDetail,
  SimuladoRecord,
  SubjectId,
  SubjectInfo,
} from '../types';

/**
 * Análise pós-simulado (pura e testável — sem React, sem banco de questões).
 *
 * COMO ERA: o `SimuladoRecord` guardava só agregados (score, gerais/esp,
 * `bySubject`, duração total). Sem lista de questões/respostas, sem
 * tópico, sem tempo por questão e sem `contestId` — impossível reconstruir
 * a análise de um simulado passado, e o tempo gravado em `state.answers`
 * era uma média fabricada (duração ÷ nº de respostas), sobrescrita a cada
 * nova resposta da mesma questão.
 *
 * SCHEMA NOVO (campos OPCIONAIS — coordenador: promover para `types.ts`):
 *
 * ```ts
 * // em SimuladoRecord (types.ts):
 * contestId?: string;
 * questionDetails?: SimuladoQuestionDetail[];
 * ```
 *
 * Enquanto `types.ts` não tem os campos, este módulo os declara via
 * interseção local (`SimuladoRecordWithDetail`). Os campos já persistem
 * hoje sem tocar storage/sync: `normalizeStudyState` passa `simulados`
 * como array sem filtrar campos e o merge de sync une registros inteiros
 * por id. Registro antigo sem os campos continua válido: a análise degrada
 * para o nível de disciplina (agregados) e declara `hasDetail: false`.
 * Merge tolerante: detalhe é imutável após finalizar; em conflito de id,
 * o registro vencedor do merge carrega (ou não) o próprio detalhe — nunca
 * misturar detalhe de um registro com agregados de outro.
 *
 * API PÚBLICA:
 * - `buildQuestionDetails(...)`  monta o detalhe a gravar ao finalizar.
 * - `analyzeSimulado(record, contest, history?, options?)` relatório completo.
 * - `evaluateCutoff(...)`        só a leitura contra os cortes oficiais.
 * - `compareWithPrevious(...)`   evolução vs. simulados anteriores.
 * - `buildReviewNext(analysis)`  fila "revisar antes do próximo" (também
 *   vem em `analysis.reviewNext`): itens ordenados por impacto (pontos
 *   perdidos ponderados). Consumidores (fila de revisão/recomendação)
 *   filtram por `kind`: `'topico'` (revisar o tópico; traz
 *   `wrongQuestionIds`) e `'questao'` (refazer a questão errada/em
 *   branco). Sem detalhe (registro antigo), emite itens `'disciplina'`.
 *   Não depende de nenhum módulo de fila — é só dado ordenado.
 */

export type { SimuladoQuestionDetail };
export type SimuladoRecordWithDetail = SimuladoRecord;

export interface SubjectAnalysis {
  subjectId: SubjectId;
  name: string;
  shortName: string;
  module: ModuleType;
  weight: number;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  /** 0–100, uma casa decimal. */
  pct: number;
  points: number;
  maxPoints: number;
  lostPoints: number;
  /** Média de tempo por questão cronometrada; null sem medição. */
  avgTimeSec: number | null;
  timedCount: number;
}

export interface TopicAnalysis {
  /** Tópico efetivo (resolvedTopicId ?? topicId). */
  topicId: string;
  originalTopicIds: string[];
  title: string;
  subjectId: SubjectId;
  subjectShortName: string;
  module: ModuleType;
  weight: number;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  pct: number;
  lostPoints: number;
  questionIds: string[];
  wrongQuestionIds: string[];
  avgTimeSec: number | null;
}

/** Onde o ponto foi perdido, ordenado por impacto ponderado. */
export interface PointLoss {
  kind: 'topico' | 'disciplina';
  id: string;
  label: string;
  subjectId: SubjectId;
  subjectShortName: string;
  lostPoints: number;
  /** % de todos os pontos perdidos no simulado. */
  shareOfLossPct: number;
  wrong: number;
  blank: number;
  total: number;
  pct: number;
}

export interface CutoffCheck {
  id: string;
  label: string;
  /** Exigido (questões, ou nota 0–10 no IPREV). */
  required: number;
  achieved: number;
  unit: 'questoes' | 'nota';
  passed: boolean;
  /** Quanto faltou (0 se passou), na unidade do check. */
  missing: number;
  /** Folga acima do mínimo (0 se não passou). */
  surplus: number;
}

export type CutoffRule = 'ibge' | 'bcb' | 'iprev' | 'generico';

export interface CutoffReading {
  rule: CutoffRule;
  /** false em treino reduzido/focado: mínimos escalados proporcionalmente. */
  isOfficialSize: boolean;
  /** false quando o modo não permite ler o corte (ex.: só uma disciplina). */
  applicable: boolean;
  /** null quando não aplicável ou sem mínimo configurado. */
  passed: boolean | null;
  checks: CutoffCheck[];
  /** Nota 0–10 ponderada (IPREV); null nos demais. */
  grade10: number | null;
  /**
   * IPREV abaixo do corte: mínimo de acertos adicionais para atingir
   * 6,00 no melhor caso (convertendo primeiro as de maior peso).
   */
  missingQuestionsBestCase: number | null;
  summary: string;
  notes: string[];
}

export interface TimeAnalysis {
  totalSec: number;
  /** 'por-questao' = medido; 'total' = só duração ÷ questões; 'ausente'. */
  source: 'por-questao' | 'total' | 'ausente';
  timedQuestions: number;
  coveragePct: number;
  avgPerQuestionSec: number | null;
  /** Questões mais demoradas (até 5), só com medição por questão. */
  slowest: {
    questionId: string;
    subjectId: SubjectId;
    subjectShortName: string;
    topicId: string;
    topicTitle: string;
    timeSpentSec: number;
    isCorrect: boolean;
    blank: boolean;
  }[];
  /** Tempo médio nas erradas vs. nas certas (null sem medição). */
  avgWrongSec: number | null;
  avgCorrectSec: number | null;
}

export interface ReviewNextItem {
  kind: 'topico' | 'questao' | 'disciplina';
  subjectId: SubjectId;
  subjectShortName: string;
  topicId?: string;
  questionId?: string;
  title: string;
  reason: string;
  /** Impacto: pontos perdidos ponderados (ordenação da fila). */
  priority: number;
  wrong: number;
  blank: number;
  total: number;
  pct: number;
  wrongQuestionIds: string[];
  suggestedAction: 'revisar-topico' | 'refazer-questao' | 'treinar-disciplina';
}

export interface PreviousComparison {
  /** Simulados anteriores considerados (mesmo concurso; ver opções). */
  previousCount: number;
  usedLegacyRecords: boolean;
  previous: {
    id: string;
    title: string;
    mode: SimuladoRecord['mode'];
    createdAt: number;
    scorePct: number;
    correctPct: number;
    sameMode: boolean;
  } | null;
  /** Pontos percentuais vs. o anterior de referência (null sem anterior). */
  deltaScorePct: number | null;
  deltaCorrectPct: number | null;
  /** Série cronológica (até 6, incluindo o atual) para mini-gráfico. */
  trend: { id: string; createdAt: number; scorePct: number; correctPct: number; isCurrent: boolean }[];
  bySubjectDelta: {
    subjectId: SubjectId;
    shortName: string;
    currentPct: number;
    previousPct: number | null;
    deltaPct: number | null;
    /** Média dos anteriores nesta disciplina. */
    previousAvgPct: number | null;
    deltaVsAvgPct: number | null;
  }[];
  bestScorePct: number;
  isBest: boolean;
}

export interface SimuladoAnalysis {
  recordId: string;
  contestId: string | null;
  title: string;
  mode: SimuladoRecord['mode'];
  createdAt: number;
  /** false = registro antigo sem detalhe: só agregados por disciplina. */
  hasDetail: boolean;
  totalQuestions: number;
  answered: number;
  correct: number;
  wrong: number;
  blank: number;
  correctPct: number;
  score: number;
  maxScore: number;
  scorePct: number;
  lostPoints: number;
  bySubject: SubjectAnalysis[];
  /** Vazio sem detalhe. Ordenado por impacto (pontos perdidos). */
  byTopic: TopicAnalysis[];
  /** Tópicos (ou disciplinas, sem detalhe) onde perdeu ponto, por impacto. */
  pointLosses: PointLoss[];
  cutoff: CutoffReading;
  time: TimeAnalysis;
  reviewNext: ReviewNextItem[];
  comparison: PreviousComparison | null;
  /** Próximo passo sugerido (ação primária da tela). */
  nextStep: { kind: 'revisar-erros' | 'revisar-topico' | 'novo-simulado'; label: string; detail: string };
}

export interface AnalyzeOptions {
  /**
   * Incluir no comparativo registros antigos sem `contestId` (não dá para
   * saber de qual concurso eram). Padrão false; a UI só liga com aviso.
   */
  includeLegacyInComparison?: boolean;
  maxReviewTopics?: number;
  maxReviewQuestions?: number;
}

// ---------------------------------------------------------------------------
// Utilidades numéricas (tolerantes a dado externo/legado)
// ---------------------------------------------------------------------------

function finite(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function pctOf(correct: number, total: number): number {
  return total > 0 ? round1((correct / total) * 100) : 0;
}

/** Detalhe válido do registro, ou null (registro antigo/malformado). */
export function getQuestionDetails(
  record: SimuladoRecordWithDetail | null | undefined
): SimuladoQuestionDetail[] | null {
  const raw = record?.questionDetails;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const clean = raw.filter(
    (d): d is SimuladoQuestionDetail =>
      Boolean(d) &&
      typeof d.questionId === 'string' &&
      typeof d.subjectId === 'string' &&
      typeof d.topicId === 'string' &&
      typeof d.correctIndex === 'number'
  );
  return clean.length > 0 ? clean : null;
}

/**
 * Monta o detalhe a gravar no registro ao finalizar. `resolveTopicId`
 * é injetado pela tela (ex.: `resolveQuestionTopicIdForContest`) para o
 * serviço não depender do banco de questões.
 */
export function buildQuestionDetails(input: {
  questions: Question[];
  selections: Record<string, number>;
  markedForReview?: Record<string, boolean>;
  timeByQuestionId?: Record<string, number>;
  visitsByQuestionId?: Record<string, number>;
  subjects: SubjectInfo[];
  resolveTopicId?: (question: Question) => string;
}): SimuladoQuestionDetail[] {
  const subjectMap = new Map(input.subjects.map((s) => [s.id, s]));
  return input.questions.map((q) => {
    const subject = subjectMap.get(q.subjectId);
    const selected = input.selections[q.id];
    const resolved = input.resolveTopicId?.(q);
    const time = input.timeByQuestionId?.[q.id];
    const visits = input.visitsByQuestionId?.[q.id];
    return {
      questionId: q.id,
      subjectId: q.subjectId,
      topicId: q.topicId,
      ...(resolved && resolved !== q.topicId ? { resolvedTopicId: resolved } : {}),
      topicTitle: q.topicTitle,
      module: subject?.module ?? 'gerais',
      weight: subject?.weight ?? 1,
      selectedIndex: selected === undefined ? null : selected,
      correctIndex: q.correctIndex,
      isCorrect: selected === q.correctIndex,
      ...(input.markedForReview?.[q.id] ? { markedForReview: true } : {}),
      ...(typeof time === 'number' && Number.isFinite(time) && time > 0
        ? { timeSpentSec: Math.round(time) }
        : {}),
      ...(typeof visits === 'number' && visits > 0 ? { visits } : {}),
    };
  });
}

// ---------------------------------------------------------------------------
// Cortes oficiais
// ---------------------------------------------------------------------------

export interface CutoffInput {
  contest: ContestConfig;
  mode: SimuladoRecord['mode'];
  totalQuestions: number;
  geraisCorrect: number;
  geraisTotal: number;
  especificosCorrect: number;
  especificosTotal: number;
  /** Acertos por disciplina (para o mínimo ≥1/disciplina do IBGE). */
  bySubjectCorrect?: Partial<Record<SubjectId, { correct: number; total: number }>>;
}

function check(
  id: string,
  label: string,
  required: number,
  achieved: number,
  unit: CutoffCheck['unit']
): CutoffCheck {
  const passed = achieved >= required;
  return {
    id,
    label,
    required: round2(required),
    achieved: round2(achieved),
    unit,
    passed,
    missing: passed ? 0 : round2(required - achieved),
    surplus: passed ? round2(achieved - required) : 0,
  };
}

/**
 * Leitura contra os mínimos/cortes oficiais do concurso:
 * - IBGE Recenseador (60 = 15+15+30): ≥18 acertos no total E ≥1 por disciplina.
 * - BCB (80 = 30 gerais peso 1,0 + 50 específicos peso 1,2): ≥15 nos
 *   Gerais E ≥25 nos Específicos (discursiva fora do objetivo).
 * - IPREV (50 = 20 peso 1 + 30 peso 2): média ponderada ≥6,00, sem
 *   mínimo por bloco.
 * - Demais: percentuais `minGeraisPct`/`minEspecificosPct` do config.
 * Em treino reduzido os mínimos de questões escalam proporcionalmente
 * (teto) e `isOfficialSize` é false — nunca apresenta treino como oficial.
 */
export function evaluateCutoff(input: CutoffInput): CutoffReading {
  const { contest } = input;
  const geraisTotal = Math.max(0, finite(input.geraisTotal));
  const espTotal = Math.max(0, finite(input.especificosTotal));
  const total = Math.max(0, finite(input.totalQuestions)) || geraisTotal + espTotal;
  const correct = finite(input.geraisCorrect) + finite(input.especificosCorrect);
  const isOfficialSize = input.mode === 'completo_80' && total === contest.totalQuestions;
  const applicable = geraisTotal > 0 && espTotal > 0;
  const scaleNote = isOfficialSize
    ? []
    : ['Treino reduzido: mínimos escalados proporcionalmente ao tamanho deste simulado.'];

  if (!applicable) {
    return {
      rule: ruleOf(contest.id),
      isOfficialSize,
      applicable: false,
      passed: null,
      checks: [],
      grade10: null,
      missingQuestionsBestCase: null,
      summary: 'Corte oficial não se aplica a este formato (simulado de um bloco/disciplina só).',
      notes: scaleNote,
    };
  }

  if (contest.id === 'ibge-apm-2026') {
    const requiredTotal = Math.ceil((18 * total) / 60);
    const checks: CutoffCheck[] = [
      check('total', `Total (mínimo ${isOfficialSize ? '18 de 60' : `${requiredTotal} de ${total}`})`, requiredTotal, correct, 'questoes'),
    ];
    for (const subject of contest.subjects) {
      const info = input.bySubjectCorrect?.[subject.id];
      if (!info || info.total <= 0) continue;
      checks.push(
        check(`disciplina:${subject.id}`, `${subject.shortName} (mínimo 1)`, 1, info.correct, 'questoes')
      );
    }
    const passed = checks.every((c) => c.passed);
    const failed = checks.filter((c) => !c.passed);
    return {
      rule: 'ibge',
      isOfficialSize,
      applicable: true,
      passed,
      checks,
      grade10: null,
      missingQuestionsBestCase: null,
      summary: passed
        ? `Habilitado no critério IBGE: ${correct}/${total} (mínimo ${requiredTotal}) e pelo menos 1 acerto em cada disciplina.`
        : `Fora do critério IBGE: faltou ${failed
            .map((c) => (c.id === 'total' ? `${c.missing} acerto(s) no total` : `1 acerto em ${c.label.replace(' (mínimo 1)', '')}`))
            .join(' e ')}.`,
      notes: scaleNote,
    };
  }

  if (contest.id === 'iprev-ma-2026') {
    const grade10 = ((input.geraisCorrect / geraisTotal) * 10 + (input.especificosCorrect / espTotal) * 10 * 2) / 3;
    const passed = grade10 >= 6;
    // Melhor caso: converter erradas de Específicos (peso 2) antes das de Gerais.
    let missingQuestionsBestCase: number | null = null;
    if (!passed) {
      let g = input.geraisCorrect;
      let e = input.especificosCorrect;
      let added = 0;
      const grade = () => ((g / geraisTotal) * 10 + (e / espTotal) * 10 * 2) / 3;
      while (grade() < 6 && (e < espTotal || g < geraisTotal)) {
        if (e < espTotal) e += 1;
        else g += 1;
        added += 1;
      }
      missingQuestionsBestCase = added;
    }
    return {
      rule: 'iprev',
      isOfficialSize,
      applicable: true,
      passed,
      checks: [check('media', 'Média ponderada (mínimo 6,00)', 6, grade10, 'nota')],
      grade10: round2(grade10),
      missingQuestionsBestCase,
      summary: passed
        ? `Habilitado: média ponderada ${grade10.toFixed(2).replace('.', ',')} (mínimo 6,00), sem mínimo por bloco.`
        : `Abaixo da habilitação: média ${grade10.toFixed(2).replace('.', ',')} de 6,00 — faltaram ${round2(6 - grade10)
            .toFixed(2)
            .replace('.', ',')} ponto(s) de média (≈${missingQuestionsBestCase} acerto(s) a mais no melhor caso, priorizando Específicos de peso 2).`,
      notes: scaleNote,
    };
  }

  const isBcb = contest.id === 'bcb-2026';
  const requiredGerais = isBcb
    ? Math.ceil((15 * geraisTotal) / 30)
    : Math.ceil((geraisTotal * contest.minGeraisPct) / 100);
  const requiredEsp = isBcb
    ? Math.ceil((25 * espTotal) / 50)
    : Math.ceil((espTotal * contest.minEspecificosPct) / 100);
  if (!isBcb && contest.minGeraisPct <= 0 && contest.minEspecificosPct <= 0) {
    return {
      rule: 'generico',
      isOfficialSize,
      applicable: true,
      passed: null,
      checks: [],
      grade10: null,
      missingQuestionsBestCase: null,
      summary: 'Este concurso não tem mínimo eliminatório configurado no app.',
      notes: scaleNote,
    };
  }
  const checks = [
    check('gerais', `Gerais (mínimo ${requiredGerais} de ${geraisTotal})`, requiredGerais, input.geraisCorrect, 'questoes'),
    check('especificos', `Específicos (mínimo ${requiredEsp} de ${espTotal})`, requiredEsp, input.especificosCorrect, 'questoes'),
  ];
  const passed = checks.every((c) => c.passed);
  const failed = checks.filter((c) => !c.passed);
  return {
    rule: isBcb ? 'bcb' : 'generico',
    isOfficialSize,
    applicable: true,
    passed,
    checks,
    grade10: null,
    missingQuestionsBestCase: null,
    summary: passed
      ? `Acima dos mínimos eliminatórios: Gerais ${input.geraisCorrect}/${geraisTotal} (mín. ${requiredGerais}) e Específicos ${input.especificosCorrect}/${espTotal} (mín. ${requiredEsp}).`
      : `Eliminado pelo mínimo de bloco: faltou ${failed
          .map((c) => `${c.missing} acerto(s) em ${c.id === 'gerais' ? 'Gerais' : 'Específicos'}`)
          .join(' e ')} (Gerais ${input.geraisCorrect}/${geraisTotal}, Específicos ${input.especificosCorrect}/${espTotal}).`,
    notes: [
      ...scaleNote,
      ...(isBcb
        ? ['Discursiva do BCB (60 pontos, mínimo 30) não entra neste simulado objetivo.']
        : []),
    ],
  };
}

function ruleOf(contestId: string): CutoffRule {
  if (contestId === 'ibge-apm-2026') return 'ibge';
  if (contestId === 'bcb-2026') return 'bcb';
  if (contestId === 'iprev-ma-2026') return 'iprev';
  return 'generico';
}

// ---------------------------------------------------------------------------
// Comparação com anteriores
// ---------------------------------------------------------------------------

function scorePctOf(record: SimuladoRecord): number {
  return record.maxScore > 0 ? round1((record.score / record.maxScore) * 100) : 0;
}

function correctPctOf(record: SimuladoRecord): number {
  const correct = finite(record.geraisCorrect) + finite(record.especificosCorrect);
  return record.totalQuestions > 0 ? round1((correct / record.totalQuestions) * 100) : 0;
}

export function compareWithPrevious(
  current: SimuladoRecordWithDetail,
  history: SimuladoRecordWithDetail[],
  contest: ContestConfig,
  options: AnalyzeOptions = {}
): PreviousComparison {
  const currentContestId = current.contestId ?? contest.id;
  let usedLegacyRecords = false;
  const previous = (history ?? [])
    .filter((r) => r && r.id !== current.id && finite(r.createdAt) < finite(current.createdAt))
    .filter((r) => {
      if (r.contestId) return r.contestId === currentContestId;
      if (options.includeLegacyInComparison) {
        usedLegacyRecords = true;
        return true;
      }
      return false;
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  // Referência: anterior mais recente do mesmo modo; senão o mais recente.
  const reference = previous.find((r) => r.mode === current.mode) ?? previous[0] ?? null;
  const chronological = [...previous].sort((a, b) => a.createdAt - b.createdAt);
  const trend = [...chronological.slice(-5), current].map((r) => ({
    id: r.id,
    createdAt: r.createdAt,
    scorePct: scorePctOf(r),
    correctPct: correctPctOf(r),
    isCurrent: r.id === current.id,
  }));

  const bySubjectDelta = contest.subjects
    .filter((s) => (current.bySubject?.[s.id]?.total ?? 0) > 0)
    .map((subject) => {
      const cur = current.bySubject[subject.id]!;
      const currentPct = pctOf(cur.correct, cur.total);
      const refInfo = reference?.bySubject?.[subject.id];
      const previousPct = refInfo && refInfo.total > 0 ? pctOf(refInfo.correct, refInfo.total) : null;
      const pastPcts = previous
        .map((r) => r.bySubject?.[subject.id])
        .filter((info): info is { correct: number; total: number } => Boolean(info) && info!.total > 0)
        .map((info) => (info.correct / info.total) * 100);
      const previousAvgPct =
        pastPcts.length > 0 ? round1(pastPcts.reduce((a, b) => a + b, 0) / pastPcts.length) : null;
      return {
        subjectId: subject.id,
        shortName: subject.shortName,
        currentPct,
        previousPct,
        deltaPct: previousPct === null ? null : round1(currentPct - previousPct),
        previousAvgPct,
        deltaVsAvgPct: previousAvgPct === null ? null : round1(currentPct - previousAvgPct),
      };
    });

  const bestScorePct = Math.max(scorePctOf(current), ...previous.map(scorePctOf));
  return {
    previousCount: previous.length,
    usedLegacyRecords,
    previous: reference
      ? {
          id: reference.id,
          title: reference.title,
          mode: reference.mode,
          createdAt: reference.createdAt,
          scorePct: scorePctOf(reference),
          correctPct: correctPctOf(reference),
          sameMode: reference.mode === current.mode,
        }
      : null,
    deltaScorePct: reference ? round1(scorePctOf(current) - scorePctOf(reference)) : null,
    deltaCorrectPct: reference ? round1(correctPctOf(current) - correctPctOf(reference)) : null,
    trend,
    bySubjectDelta,
    bestScorePct,
    isBest: previous.length > 0 && scorePctOf(current) >= bestScorePct,
  };
}

// ---------------------------------------------------------------------------
// Análise completa
// ---------------------------------------------------------------------------

export function analyzeSimulado(
  record: SimuladoRecordWithDetail,
  contest: ContestConfig,
  history: SimuladoRecordWithDetail[] = [],
  options: AnalyzeOptions = {}
): SimuladoAnalysis {
  const detail = getQuestionDetails(record);
  const subjectMap = new Map(contest.subjects.map((s) => [s.id, s]));
  const subjectMeta = (id: SubjectId, fallback?: Partial<SubjectInfo>) => {
    const found = subjectMap.get(id);
    return {
      name: found?.name ?? fallback?.name ?? id,
      shortName: found?.shortName ?? fallback?.shortName ?? id,
      module: found?.module ?? fallback?.module ?? ('gerais' as ModuleType),
      weight: found?.weight ?? fallback?.weight ?? 1,
    };
  };

  // --- Por disciplina (detalhe quando existe; senão agregados) ---
  const subjectAgg = new Map<
    SubjectId,
    { correct: number; wrong: number; blank: number; total: number; timeSum: number; timed: number; weight: number; module: ModuleType }
  >();
  const ensureSubject = (id: SubjectId, weight: number, module: ModuleType) => {
    let agg = subjectAgg.get(id);
    if (!agg) {
      agg = { correct: 0, wrong: 0, blank: 0, total: 0, timeSum: 0, timed: 0, weight, module };
      subjectAgg.set(id, agg);
    }
    return agg;
  };

  if (detail) {
    for (const d of detail) {
      const meta = subjectMeta(d.subjectId, { weight: d.weight, module: d.module });
      const agg = ensureSubject(d.subjectId, finite(d.weight, meta.weight) || meta.weight, d.module ?? meta.module);
      agg.total += 1;
      if (d.isCorrect) agg.correct += 1;
      else if (d.selectedIndex === null || d.selectedIndex === undefined) agg.blank += 1;
      else agg.wrong += 1;
      if (typeof d.timeSpentSec === 'number' && d.timeSpentSec > 0) {
        agg.timeSum += d.timeSpentSec;
        agg.timed += 1;
      }
    }
  } else {
    for (const [id, info] of Object.entries(record.bySubject ?? {})) {
      if (!info || info.total <= 0) continue;
      const meta = subjectMeta(id as SubjectId);
      const agg = ensureSubject(id as SubjectId, meta.weight, meta.module);
      agg.total = info.total;
      agg.correct = Math.min(info.correct, info.total);
      agg.wrong = info.total - agg.correct; // branco não era distinguido
    }
  }

  const bySubject: SubjectAnalysis[] = [...subjectAgg.entries()]
    .map(([subjectId, agg]) => {
      const meta = subjectMeta(subjectId, { weight: agg.weight, module: agg.module });
      const weight = agg.weight || meta.weight;
      return {
        subjectId,
        name: meta.name,
        shortName: meta.shortName,
        module: agg.module,
        weight,
        correct: agg.correct,
        wrong: agg.wrong,
        blank: agg.blank,
        total: agg.total,
        pct: pctOf(agg.correct, agg.total),
        points: round2(agg.correct * weight),
        maxPoints: round2(agg.total * weight),
        lostPoints: round2((agg.total - agg.correct) * weight),
        avgTimeSec: agg.timed > 0 ? Math.round(agg.timeSum / agg.timed) : null,
        timedCount: agg.timed,
      };
    })
    .sort((a, b) => b.lostPoints - a.lostPoints || a.pct - b.pct);

  // --- Por tópico (só com detalhe) ---
  const topicAgg = new Map<string, TopicAnalysis & { timeSum: number; timed: number }>();
  if (detail) {
    for (const d of detail) {
      const topicId = d.resolvedTopicId || d.topicId;
      const meta = subjectMeta(d.subjectId, { weight: d.weight, module: d.module });
      let topic = topicAgg.get(topicId);
      if (!topic) {
        topic = {
          topicId,
          originalTopicIds: [],
          title: d.topicTitle || topicId,
          subjectId: d.subjectId,
          subjectShortName: meta.shortName,
          module: d.module ?? meta.module,
          weight: finite(d.weight, meta.weight) || meta.weight,
          correct: 0,
          wrong: 0,
          blank: 0,
          total: 0,
          pct: 0,
          lostPoints: 0,
          questionIds: [],
          wrongQuestionIds: [],
          avgTimeSec: null,
          timeSum: 0,
          timed: 0,
        };
        topicAgg.set(topicId, topic);
      }
      if (!topic.originalTopicIds.includes(d.topicId)) topic.originalTopicIds.push(d.topicId);
      topic.total += 1;
      topic.questionIds.push(d.questionId);
      if (d.isCorrect) topic.correct += 1;
      else {
        topic.wrongQuestionIds.push(d.questionId);
        if (d.selectedIndex === null || d.selectedIndex === undefined) topic.blank += 1;
        else topic.wrong += 1;
      }
      if (typeof d.timeSpentSec === 'number' && d.timeSpentSec > 0) {
        topic.timeSum += d.timeSpentSec;
        topic.timed += 1;
      }
    }
  }
  const byTopic: TopicAnalysis[] = [...topicAgg.values()]
    .map(({ timeSum, timed, ...topic }) => ({
      ...topic,
      pct: pctOf(topic.correct, topic.total),
      lostPoints: round2((topic.total - topic.correct) * topic.weight),
      avgTimeSec: timed > 0 ? Math.round(timeSum / timed) : null,
    }))
    .sort((a, b) => b.lostPoints - a.lostPoints || a.pct - b.pct || b.total - a.total);

  const correct = detail
    ? detail.filter((d) => d.isCorrect).length
    : finite(record.geraisCorrect) + finite(record.especificosCorrect);
  const totalQuestions = detail ? detail.length : Math.max(0, finite(record.totalQuestions));
  const blank = detail
    ? detail.filter((d) => !d.isCorrect && (d.selectedIndex === null || d.selectedIndex === undefined)).length
    : 0;
  const wrong = Math.max(0, totalQuestions - correct - blank);
  const lostPoints = round2(Math.max(0, finite(record.maxScore) - finite(record.score)));

  const pointLosses: PointLoss[] =
    byTopic.length > 0
      ? byTopic
          .filter((t) => t.lostPoints > 0)
          .map((t) => ({
            kind: 'topico' as const,
            id: t.topicId,
            label: t.title,
            subjectId: t.subjectId,
            subjectShortName: t.subjectShortName,
            lostPoints: t.lostPoints,
            shareOfLossPct: lostPoints > 0 ? round1((t.lostPoints / lostPoints) * 100) : 0,
            wrong: t.wrong,
            blank: t.blank,
            total: t.total,
            pct: t.pct,
          }))
      : bySubject
          .filter((s) => s.lostPoints > 0)
          .map((s) => ({
            kind: 'disciplina' as const,
            id: s.subjectId,
            label: s.shortName,
            subjectId: s.subjectId,
            subjectShortName: s.shortName,
            lostPoints: s.lostPoints,
            shareOfLossPct: lostPoints > 0 ? round1((s.lostPoints / lostPoints) * 100) : 0,
            wrong: s.wrong,
            blank: s.blank,
            total: s.total,
            pct: s.pct,
          }));

  // --- Tempo ---
  const timed = (detail ?? []).filter(
    (d) => typeof d.timeSpentSec === 'number' && d.timeSpentSec > 0
  );
  const avgOf = (items: SimuladoQuestionDetail[]) =>
    items.length > 0
      ? Math.round(items.reduce((a, d) => a + (d.timeSpentSec ?? 0), 0) / items.length)
      : null;
  const time: TimeAnalysis = {
    totalSec: Math.max(0, finite(record.durationSec)),
    source: timed.length > 0 ? 'por-questao' : record.durationSec > 0 ? 'total' : 'ausente',
    timedQuestions: timed.length,
    coveragePct: totalQuestions > 0 ? round1((timed.length / totalQuestions) * 100) : 0,
    avgPerQuestionSec:
      timed.length > 0
        ? avgOf(timed)
        : record.durationSec > 0 && totalQuestions > 0
          ? Math.round(record.durationSec / totalQuestions)
          : null,
    slowest: [...timed]
      .sort((a, b) => (b.timeSpentSec ?? 0) - (a.timeSpentSec ?? 0))
      .slice(0, 5)
      .map((d) => ({
        questionId: d.questionId,
        subjectId: d.subjectId,
        subjectShortName: subjectMeta(d.subjectId).shortName,
        topicId: d.resolvedTopicId || d.topicId,
        topicTitle: d.topicTitle || d.resolvedTopicId || d.topicId,
        timeSpentSec: Math.round(d.timeSpentSec ?? 0),
        isCorrect: d.isCorrect,
        blank: d.selectedIndex === null || d.selectedIndex === undefined,
      })),
    avgWrongSec: avgOf(timed.filter((d) => !d.isCorrect)),
    avgCorrectSec: avgOf(timed.filter((d) => d.isCorrect)),
  };

  const cutoff = evaluateCutoff({
    contest,
    mode: record.mode,
    totalQuestions,
    geraisCorrect: finite(record.geraisCorrect),
    geraisTotal: finite(record.geraisTotal),
    especificosCorrect: finite(record.especificosCorrect),
    especificosTotal: finite(record.especificosTotal),
    bySubjectCorrect: Object.fromEntries(
      bySubject.map((s) => [s.subjectId, { correct: s.correct, total: s.total }])
    ),
  });

  const analysis: SimuladoAnalysis = {
    recordId: record.id,
    contestId: record.contestId ?? null,
    title: record.title,
    mode: record.mode,
    createdAt: record.createdAt,
    hasDetail: Boolean(detail),
    totalQuestions,
    answered: totalQuestions - blank,
    correct,
    wrong,
    blank,
    correctPct: pctOf(correct, totalQuestions),
    score: finite(record.score),
    maxScore: finite(record.maxScore),
    scorePct: scorePctOf(record),
    lostPoints,
    bySubject,
    byTopic,
    pointLosses,
    cutoff,
    time,
    reviewNext: [],
    comparison: history.length > 0 ? compareWithPrevious(record, history, contest, options) : null,
    nextStep: { kind: 'novo-simulado', label: 'Fazer o próximo simulado', detail: '' },
  };
  analysis.reviewNext = buildReviewNext(analysis, detail, options);
  analysis.nextStep = suggestNextStep(analysis);
  return analysis;
}

function suggestNextStep(analysis: SimuladoAnalysis): SimuladoAnalysis['nextStep'] {
  const missed = analysis.wrong + analysis.blank;
  const topTopic = analysis.reviewNext.find((item) => item.kind === 'topico');
  if (missed > 0 && analysis.hasDetail) {
    return {
      kind: 'revisar-erros',
      label: `Revisar os ${missed} erro(s)/branco(s)`,
      detail: topTopic
        ? `Comece por ${topTopic.title} (${topTopic.subjectShortName}): ${topTopic.reason}.`
        : 'Leia o comentário de cada questão errada antes do próximo simulado.',
    };
  }
  if (topTopic || analysis.reviewNext.length > 0) {
    const item = topTopic ?? analysis.reviewNext[0];
    return {
      kind: 'revisar-topico',
      label: `Revisar ${item.title}`,
      detail: item.reason,
    };
  }
  return {
    kind: 'novo-simulado',
    label: 'Fazer o próximo simulado',
    detail: 'Sem erros para revisar neste simulado — suba o nível no próximo caderno.',
  };
}

/**
 * Fila "revisar antes do próximo", ordenada por impacto ponderado.
 * Tópicos fracos primeiro (com as questões erradas deles), depois as
 * questões erradas/em branco uma a uma (maior peso e mais demoradas
 * antes). Sem detalhe, disciplinas fracas viram itens 'disciplina'.
 */
export function buildReviewNext(
  analysis: SimuladoAnalysis,
  detail?: SimuladoQuestionDetail[] | null,
  options: AnalyzeOptions = {}
): ReviewNextItem[] {
  const maxTopics = options.maxReviewTopics ?? 8;
  const maxQuestions = options.maxReviewQuestions ?? 30;
  const items: ReviewNextItem[] = [];

  if (analysis.byTopic.length > 0) {
    for (const topic of analysis.byTopic.filter((t) => t.lostPoints > 0).slice(0, maxTopics)) {
      items.push({
        kind: 'topico',
        subjectId: topic.subjectId,
        subjectShortName: topic.subjectShortName,
        topicId: topic.topicId,
        title: topic.title,
        reason: `${topic.correct}/${topic.total} acertos (${topic.pct}%) — perdeu ${topic.lostPoints} pt(s) aqui`,
        priority: topic.lostPoints,
        wrong: topic.wrong,
        blank: topic.blank,
        total: topic.total,
        pct: topic.pct,
        wrongQuestionIds: topic.wrongQuestionIds,
        suggestedAction: 'revisar-topico',
      });
    }
    const missed = (detail ?? [])
      .filter((d) => !d.isCorrect)
      .sort(
        (a, b) =>
          finite(b.weight, 1) - finite(a.weight, 1) ||
          finite(b.timeSpentSec) - finite(a.timeSpentSec)
      )
      .slice(0, maxQuestions);
    for (const d of missed) {
      const isBlank = d.selectedIndex === null || d.selectedIndex === undefined;
      items.push({
        kind: 'questao',
        subjectId: d.subjectId,
        subjectShortName:
          analysis.bySubject.find((s) => s.subjectId === d.subjectId)?.shortName ?? d.subjectId,
        topicId: d.resolvedTopicId || d.topicId,
        questionId: d.questionId,
        title: d.topicTitle || d.resolvedTopicId || d.topicId,
        reason: isBlank
          ? `Em branco — valia ${finite(d.weight, 1)} pt(s)${d.markedForReview ? ', marcada para revisar' : ''}`
          : `Errou — perdeu ${finite(d.weight, 1)} pt(s)${d.markedForReview ? ', marcada para revisar' : ''}`,
        priority: finite(d.weight, 1),
        wrong: isBlank ? 0 : 1,
        blank: isBlank ? 1 : 0,
        total: 1,
        pct: 0,
        wrongQuestionIds: [d.questionId],
        suggestedAction: 'refazer-questao',
      });
    }
    return items;
  }

  for (const subject of analysis.bySubject.filter((s) => s.lostPoints > 0).slice(0, maxTopics)) {
    items.push({
      kind: 'disciplina',
      subjectId: subject.subjectId,
      subjectShortName: subject.shortName,
      title: subject.name,
      reason: `${subject.correct}/${subject.total} acertos (${subject.pct}%) — perdeu ${subject.lostPoints} pt(s) aqui (simulado antigo, sem detalhe por tópico)`,
      priority: subject.lostPoints,
      wrong: subject.wrong,
      blank: subject.blank,
      total: subject.total,
      pct: subject.pct,
      wrongQuestionIds: [],
      suggestedAction: 'treinar-disciplina',
    });
  }
  return items;
}
