import { ContestConfig } from '../types';

/**
 * Trilha de estudos por data para BCB e IPREV-MA (prova prevista em
 * 11/04/2027 nos dois editais do repo). Começa em 01/02/2027 — depois da
 * prova do IBGE (31/01) — e distribui os tópicos do edital, intercalando
 * as disciplinas (round-robin), até 04/04/2027. De 05 a 10/04 é reta
 * final (revisão/simulado, sem tópico novo) e 11/04 é a prova.
 * Fora dessa janela a tela mostra o próximo tópico pendente.
 */
export const TRAIL_START = '2027-02-01';
export const TRAIL_STUDY_END = '2027-04-04';
export const TRAIL_EXAM = '2027-04-11';

export interface TrailDay {
  /** Data ISO (yyyy-mm-dd) do dia da trilha. */
  date: string;
  label: string;
  topicIds: string[];
  phase: 'antes' | 'estudo' | 'reta-final' | 'prova' | 'depois';
  daysToExam: number;
}

function isoDay(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function dayDiff(fromIso: string, toIso: string): number {
  const ms = Date.parse(`${toIso}T12:00:00Z`) - Date.parse(`${fromIso}T12:00:00Z`);
  return Math.round(ms / 86_400_000);
}

/** Tópicos intercalando disciplinas: 1º de cada uma, depois o 2º, etc. */
export function interleavedTopicIds(config: ContestConfig): string[] {
  const queues = config.subjects.map((s) => s.topics.map((t) => t.id));
  const out: string[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const q of queues) {
      const id = q.shift();
      if (id) {
        out.push(id);
        added = true;
      }
    }
  }
  return out;
}

/**
 * Dia da trilha para BCB/IPREV. Retorna null para outros concursos
 * (o IBGE tem plano próprio em ibgeStudyPlan.ts).
 */
export function trailDayFor(config: ContestConfig, date: Date): TrailDay | null {
  if (config.id !== 'bcb-2026' && config.id !== 'iprev-ma-2026') return null;
  const today = isoDay(date);
  const daysToExam = dayDiff(today, TRAIL_EXAM);
  const nome = config.id === 'bcb-2026' ? 'Banco Central' : 'IPREV-MA';
  if (today < TRAIL_START) {
    return {
      date: today,
      label: `Trilha ${nome} começa em 01/02 (após a prova do IBGE) — prova em 11/04/2027`,
      topicIds: [],
      phase: 'antes',
      daysToExam,
    };
  }
  if (today === TRAIL_EXAM) {
    return { date: today, label: 'PROVA — boa sorte!', topicIds: [], phase: 'prova', daysToExam };
  }
  if (today > TRAIL_EXAM) {
    return { date: today, label: `Prova do ${nome} já passou (11/04/2027)`, topicIds: [], phase: 'depois', daysToExam };
  }
  if (today > TRAIL_STUDY_END) {
    return {
      date: today,
      label: `Reta final ${nome}: revisão, caderno de erros e simulado — faltam ${daysToExam} dia(s) para a prova`,
      topicIds: [],
      phase: 'reta-final',
      daysToExam,
    };
  }
  const studyDays = dayDiff(TRAIL_START, TRAIL_STUDY_END) + 1;
  const dayIndex = dayDiff(TRAIL_START, today);
  const topics = interleavedTopicIds(config);
  // Tópico i cai no dia floor(i * studyDays / total): o primeiro dia já tem
  // tópico mesmo quando há mais dias que tópicos (BCB), e os dias sem
  // tópico novo viram revisão espaçada.
  const topicIds = topics.filter(
    (_, i) => Math.floor((i * studyDays) / topics.length) === dayIndex
  );
  const codes = topicIds
    .map((id) => {
      for (const subj of config.subjects) {
        const t = subj.topics.find((topic) => topic.id === id);
        if (t) return t.code;
      }
      return id;
    })
    .join(' · ');
  return {
    date: today,
    label: topicIds.length
      ? `${codes} — faltam ${daysToExam} dias para a prova`
      : `Revisão espaçada — faltam ${daysToExam} dias para a prova`,
    topicIds,
    phase: 'estudo',
    daysToExam,
  };
}
