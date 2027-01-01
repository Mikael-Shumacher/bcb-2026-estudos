import type {
  ContestConfig,
  SimuladoQuestionDetail,
  SimuladoRecord,
  SubjectId,
} from '../types';

/**
 * Cortes oficiais e releitura do selo gravado (passedCutoff) — módulo
 * leve, separado da análise pós-simulado: o storage (chunk inicial)
 * normaliza o selo na leitura sem arrastar a análise inteira p/ a
 * primeira tela. simuladoAnalysis re-exporta tudo daqui.
 */

export type SimuladoRecordWithDetail = SimuladoRecord;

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
  /**
   * null quando não aplicável, sem mínimo configurado ou sem dado
   * suficiente para decidir (ex.: IBGE oficial sem o acerto de uma
   * disciplina no registro) — null nunca é aprovado nem reprovado.
   */
  passed: boolean | null;
  checks: CutoffCheck[];
  /** IBGE: disciplinas do edital sem dado no registro (ver passed). */
  missingSubjects?: SubjectId[];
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

function finite(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Detalhe válido do registro, ou null (registro antigo/malformado). */
export function getQuestionDetails(
  record: SimuladoRecordWithDetail | null | undefined
): SimuladoQuestionDetail[] | null {
  const raw = record?.questionDetails;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const clean = raw
    .filter(
      (d): d is SimuladoQuestionDetail =>
        Boolean(d) &&
        typeof d.questionId === 'string' &&
        typeof d.subjectId === 'string' &&
        typeof d.topicId === 'string' &&
        typeof d.correctIndex === 'number' &&
        Number.isFinite(d.correctIndex)
    )
    .map((d) => {
      // isCorrect é derivado de selectedIndex × correctIndex quando a
      // seleção está gravada: detalhe corrompido/sincronizado com
      // isCorrect=true e selectedIndex=null (branco) contava como
      // acerto respondido na análise e no selo. Sem seleção gravada
      // (undefined, registro antigo), mantém o isCorrect como está.
      if (typeof d.selectedIndex === 'number' || d.selectedIndex === null) {
        const derived = d.selectedIndex === d.correctIndex;
        return derived === d.isCorrect ? d : { ...d, isCorrect: derived };
      }
      return d;
    });
  return clean.length > 0 ? clean : null;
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
  // Acertos saneados (finito, 0..total do bloco): NaN vazava p/ a nota
  // do IPREV ("média NaN, faltaram ≈0 acertos") e p/ os checks do BCB,
  // e acerto > total aprovava com folga inventada. Quem tem registro
  // gravado inconsistente é barrado antes, em readStoredCutoff.
  const geraisCorrect = Math.min(geraisTotal, Math.max(0, finite(input.geraisCorrect)));
  const especificosCorrect = Math.min(
    espTotal,
    Math.max(0, finite(input.especificosCorrect))
  );
  const correct = geraisCorrect + especificosCorrect;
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
    const missingSubjects: SubjectId[] = [];
    for (const subject of contest.subjects) {
      const info = input.bySubjectCorrect?.[subject.id];
      if (!info || !(finite(info.total) > 0)) {
        // Disciplina sem dado no registro. Em treino reduzido ela pode
        // simplesmente não ter entrado na composição (fora da leitura);
        // em tamanho oficial, ausência é falta de dado — não é acerto.
        missingSubjects.push(subject.id);
        continue;
      }
      checks.push(
        check(
          `disciplina:${subject.id}`,
          `${subject.shortName} (mínimo 1)`,
          1,
          Math.min(finite(info.total), Math.max(0, finite(info.correct))),
          'questoes'
        )
      );
    }
    const failed = checks.filter((c) => !c.passed);
    // Reprovado é determinável mesmo com disciplina faltando (total
    // abaixo do mínimo ou disciplina conhecida zerada). Aprovado, não:
    // sem o dado de uma disciplina do tamanho oficial, a leitura é
    // indeterminada (null) em vez de aprovar por omissão — era assim
    // que o selo antigo do IBGE saía sempre "aprovado".
    const indeterminate = failed.length === 0 && isOfficialSize && missingSubjects.length > 0;
    const passed = indeterminate ? null : failed.length === 0;
    const missingNames = contest.subjects
      .filter((s) => missingSubjects.includes(s.id))
      .map((s) => s.shortName)
      .join(', ');
    return {
      rule: 'ibge',
      isOfficialSize,
      applicable: true,
      passed,
      checks,
      ...(missingSubjects.length > 0 ? { missingSubjects } : {}),
      grade10: null,
      missingQuestionsBestCase: null,
      summary: indeterminate
        ? `Sem leitura de corte IBGE: ${correct}/${total} atinge o mínimo de ${requiredTotal}, mas o registro não traz o acerto de ${missingNames} para conferir o mínimo de 1 por disciplina.`
        : passed
          ? `Habilitado no critério IBGE: ${correct}/${total} (mínimo ${requiredTotal}) e pelo menos 1 acerto em cada disciplina${isOfficialSize ? '' : ' presente neste treino'}.`
          : `Fora do critério IBGE: faltou ${failed
              .map((c) => (c.id === 'total' ? `${c.missing} acerto(s) no total` : `1 acerto em ${c.label.replace(' (mínimo 1)', '')}`))
              .join(' e ')}.`,
      notes: [
        ...scaleNote,
        ...(missingSubjects.length > 0 && !isOfficialSize
          ? [`Disciplina(s) fora deste treino, sem leitura do mínimo de 1: ${missingNames}.`]
          : []),
      ],
    };
  }

  if (contest.id === 'iprev-ma-2026') {
    const grade10 = ((geraisCorrect / geraisTotal) * 10 + (especificosCorrect / espTotal) * 10 * 2) / 3;
    const passed = grade10 >= 6;
    // Melhor caso: converter erradas de Específicos (peso 2) antes das de Gerais.
    let missingQuestionsBestCase: number | null = null;
    if (!passed) {
      let g = geraisCorrect;
      let e = especificosCorrect;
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
    check('gerais', `Gerais (mínimo ${requiredGerais} de ${geraisTotal})`, requiredGerais, geraisCorrect, 'questoes'),
    check('especificos', `Específicos (mínimo ${requiredEsp} de ${espTotal})`, requiredEsp, especificosCorrect, 'questoes'),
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
      ? `Acima dos mínimos eliminatórios: Gerais ${geraisCorrect}/${geraisTotal} (mín. ${requiredGerais}) e Específicos ${especificosCorrect}/${espTotal} (mín. ${requiredEsp}).`
      : `Eliminado pelo mínimo de bloco: faltou ${failed
          .map((c) => `${c.missing} acerto(s) em ${c.id === 'gerais' ? 'Gerais' : 'Específicos'}`)
          .join(' e ')} (Gerais ${geraisCorrect}/${geraisTotal}, Específicos ${especificosCorrect}/${espTotal}).`,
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
// Selo gravado (passedCutoff) relido com a regra correta
// ---------------------------------------------------------------------------

export type StoredCutoffReason =
  /** Recalculado dos dados gravados (passed é boolean). */
  | 'recalculado'
  /** Registro sem contestId e sem concurso informado: regra desconhecida. */
  | 'sem-concurso'
  /** O concurso informado não é o do registro (contestId diverge). */
  | 'concurso-divergente'
  /** Treino de um bloco/disciplina só: corte oficial não se aplica. */
  | 'sem-corte-aplicavel'
  /** Concurso sem mínimo eliminatório configurado. */
  | 'sem-minimo-configurado'
  /** Falta dado p/ decidir (ex.: IBGE sem acerto de uma disciplina). */
  | 'detalhe-insuficiente'
  /** Agregados impossíveis (acertos > total, negativos, não-numéricos). */
  | 'dados-inconsistentes';

export interface StoredCutoffReading {
  /**
   * Leitura correta do corte, ou null quando o registro não permite
   * decidir. null é "sem leitura" — exibir como tal, nunca como
   * aprovado/reprovado.
   */
  passed: boolean | null;
  /** Selo como está gravado no registro (null se ausente/não-boolean). */
  storedPassed: boolean | null;
  /** true quando o recálculo difere do selo gravado. */
  corrected: boolean;
  reason: StoredCutoffReason;
  /** Leitura completa do corte, quando houve recálculo. */
  reading: CutoffReading | null;
  contestId: string | null;
}

/**
 * Relê o selo de corte de um simulado já gravado, recalculando com a
 * regra do concurso a partir do que o registro guarda:
 * - com `questionDetails` íntegro, blocos e disciplinas vêm do detalhe;
 * - sem detalhe, dos agregados (`gerais/especificosCorrect/Total` +
 *   `bySubject`) — suficiente para BCB (≥15 Gerais e ≥25 Específicos,
 *   escalado em treino reduzido), IPREV (média ponderada ≥6,00) e IBGE
 *   (≥18 e ≥1/disciplina) quando `bySubject` cobre as disciplinas.
 *
 * Degrada com honestidade (passed: null) em vez de inventar:
 * registro sem `contestId` (não dá para saber a regra — o chamador só
 * deve passar `contest` quando ele é o concurso do registro), treino
 * de um bloco só, IBGE em tamanho oficial sem o acerto de uma
 * disciplina e ainda assim acima do total mínimo, ou agregados
 * inconsistentes. Reprovado determinável continua reprovado mesmo com
 * detalhe faltando (total abaixo do mínimo, disciplina zerada).
 *
 * Não muta o registro: quem migra é a normalização do storage, que
 * preserva o selo original em `passedCutoffAsRecorded`.
 */
export function readStoredCutoff(
  record: SimuladoRecordWithDetail | null | undefined,
  contest?: ContestConfig | null
): StoredCutoffReading {
  const storedPassed =
    record && typeof record.passedCutoff === 'boolean' ? record.passedCutoff : null;
  const base = { storedPassed, corrected: false, reading: null };
  if (!record || typeof record !== 'object') {
    return { ...base, passed: null, reason: 'dados-inconsistentes', contestId: null };
  }
  if (!contest) {
    return { ...base, passed: null, reason: 'sem-concurso', contestId: record.contestId ?? null };
  }
  if (record.contestId && record.contestId !== contest.id) {
    return { ...base, passed: null, reason: 'concurso-divergente', contestId: record.contestId };
  }
  if (!record.contestId) {
    // Sem contestId não há como saber que este registro era deste
    // concurso; aplicar a regra do concurso ativo inventaria o selo.
    // (O storage infere IBGE só pela assinatura inequívoca de
    // disciplinas e grava o contestId antes de chamar aqui.)
    return { ...base, passed: null, reason: 'sem-concurso', contestId: null };
  }

  // Fonte dos números: detalhe íntegro manda; senão, agregados.
  const detail = getQuestionDetails(record);
  const detailUsable =
    detail !== null &&
    (detail.length === finite(record.totalQuestions) ||
      detail.length === finite(record.geraisTotal) + finite(record.especificosTotal));
  let geraisCorrect = finite(record.geraisCorrect, NaN);
  let geraisTotal = finite(record.geraisTotal, NaN);
  let especificosCorrect = finite(record.especificosCorrect, NaN);
  let especificosTotal = finite(record.especificosTotal, NaN);
  let bySubjectCorrect = record.bySubject ?? {};
  if (detailUsable && detail) {
    geraisCorrect = 0;
    geraisTotal = 0;
    especificosCorrect = 0;
    especificosTotal = 0;
    const fromDetail: Partial<Record<SubjectId, { correct: number; total: number }>> = {};
    for (const d of detail) {
      const entry = (fromDetail[d.subjectId] ??= { correct: 0, total: 0 });
      entry.total += 1;
      if (d.isCorrect) entry.correct += 1;
      if (d.module === 'especificos') {
        especificosTotal += 1;
        if (d.isCorrect) especificosCorrect += 1;
      } else {
        geraisTotal += 1;
        if (d.isCorrect) geraisCorrect += 1;
      }
    }
    bySubjectCorrect = fromDetail;
  }

  const inconsistent =
    [geraisCorrect, geraisTotal, especificosCorrect, especificosTotal].some(
      (v) => !Number.isFinite(v) || v < 0
    ) ||
    geraisCorrect > geraisTotal ||
    especificosCorrect > especificosTotal ||
    Object.values(bySubjectCorrect).some(
      (info) =>
        !info ||
        !Number.isFinite(info.correct) ||
        !Number.isFinite(info.total) ||
        info.correct < 0 ||
        info.total < 0 ||
        info.correct > info.total
    );
  // bySubject cobrindo TODAS as disciplinas do edital tem de fechar
  // com os agregados: sem isso, um bySubject inventado/corrompido
  // (1 acerto em cada disciplina somando 3, com 18 nos agregados)
  // aprovava no IBGE pelo mínimo de 1/disciplina que nunca existiu.
  // Cobertura parcial continua valendo (disciplina fora do treino).
  const subjectInfos = contest.subjects.map((s) => bySubjectCorrect[s.id]);
  const bySubjectInconsistent =
    subjectInfos.every((info) => info && info.total > 0) &&
    (subjectInfos.reduce((sum, info) => sum + (info?.total ?? 0), 0) !==
      geraisTotal + especificosTotal ||
      subjectInfos.reduce((sum, info) => sum + (info?.correct ?? 0), 0) !==
        geraisCorrect + especificosCorrect);
  if (inconsistent || bySubjectInconsistent) {
    return { ...base, passed: null, reason: 'dados-inconsistentes', contestId: contest.id };
  }
  if (record.mode === 'materia' || geraisTotal <= 0 || especificosTotal <= 0) {
    return { ...base, passed: null, reason: 'sem-corte-aplicavel', contestId: contest.id };
  }

  const reading = evaluateCutoff({
    contest,
    mode: record.mode,
    totalQuestions: geraisTotal + especificosTotal,
    geraisCorrect,
    geraisTotal,
    especificosCorrect,
    especificosTotal,
    bySubjectCorrect,
  });
  if (reading.passed === null) {
    return {
      ...base,
      passed: null,
      reason: reading.missingSubjects?.length
        ? 'detalhe-insuficiente'
        : 'sem-minimo-configurado',
      reading,
      contestId: contest.id,
    };
  }
  return {
    passed: reading.passed,
    storedPassed,
    corrected: storedPassed !== null && storedPassed !== reading.passed,
    reason: 'recalculado',
    reading,
    contestId: contest.id,
  };
}

/**
 * Selo efetivo de um registro gravado: boolean quando determinável,
 * null quando não há leitura honesta. É o que a exibição deve usar
 * (null → "sem leitura de corte"), nunca `record.passedCutoff` direto.
 */
export function effectivePassedCutoff(
  record: SimuladoRecordWithDetail | null | undefined,
  contest?: ContestConfig | null
): boolean | null {
  return readStoredCutoff(record, contest).passed;
}
