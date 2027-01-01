/**
 * Trilha de 30 dias até a prova do IBGE Recenseador (31/01/2027),
 * espelhando o plano entregue ao aluno: fundação (01–10/01), fechar o
 * edital (11–17/01), revisão espaçada (18–24/01) e reta final (25–31/01).
 * Dias de simulado/revisão não trazem tópico novo — a tela mostra o
 * próximo tópico pendente nesses dias.
 */
export interface IbgePlanDay {
  /** Dia do mês de janeiro/2027. */
  day: number;
  label: string;
  topicIds: string[];
}

const ct = (n: number) => `ibge-rec-ct-${String(n).padStart(2, '0')}`;
const mat = (n: number) => `ibge-rec-mat-${String(n).padStart(2, '0')}`;
const lp = (n: number) => `ibge-rec-pt-${String(n).padStart(2, '0')}`;

export const IBGE_STUDY_PLAN: IbgePlanDay[] = [
  { day: 1, label: 'Diagnóstico + CT1', topicIds: [ct(1)] },
  { day: 2, label: 'CT2–CT3 · MAT1 · LP1', topicIds: [ct(2), ct(3), mat(1), lp(1)] },
  { day: 3, label: 'CT4–CT5 · MAT2 · LP2', topicIds: [ct(4), ct(5), mat(2), lp(2)] },
  { day: 4, label: 'CT6 · MAT3 · LP3', topicIds: [ct(6), mat(3), lp(3)] },
  { day: 5, label: 'CT7 · MAT4 · LP4', topicIds: [ct(7), mat(4), lp(4)] },
  { day: 6, label: 'CT8 · MAT5 · LP5', topicIds: [ct(8), mat(5), lp(5)] },
  { day: 7, label: 'CT9 · MAT6 · LP6', topicIds: [ct(9), mat(6), lp(6)] },
  { day: 8, label: 'CT10 · MAT7 · LP7', topicIds: [ct(10), mat(7), lp(7)] },
  { day: 9, label: 'Revisão da semana só por questões', topicIds: [] },
  { day: 10, label: 'Simulado completo 1 + correção', topicIds: [] },
  { day: 11, label: 'CT11 · MAT8 · LP8', topicIds: [ct(11), mat(8), lp(8)] },
  { day: 12, label: 'CT12 · MAT9 · LP9', topicIds: [ct(12), mat(9), lp(9)] },
  { day: 13, label: 'CT13 · MAT10 · LP10', topicIds: [ct(13), mat(10), lp(10)] },
  { day: 14, label: 'CT14 · MAT11 · LP11', topicIds: [ct(14), mat(11), lp(11)] },
  { day: 15, label: 'CT15 · MAT12 · revisão LP1–LP4', topicIds: [ct(15), mat(12)] },
  { day: 16, label: 'CT16 · MAT13 · revisão LP5–LP8', topicIds: [ct(16), mat(13)] },
  { day: 17, label: 'Simulado completo 2 + correção', topicIds: [] },
  { day: 18, label: 'CT17 · MAT14 · revisão LP9–LP11', topicIds: [ct(17), mat(14)] },
  { day: 19, label: 'CT18 · revisão MAT1–MAT7', topicIds: [ct(18)] },
  { day: 20, label: 'CT19 · revisão MAT8–MAT14', topicIds: [ct(19)] },
  { day: 21, label: 'Revisão CT1–CT10 por questões', topicIds: [] },
  { day: 22, label: 'Revisão CT11–CT19 por questões', topicIds: [] },
  { day: 23, label: 'Revisão LP geral + caderno de erros', topicIds: [] },
  { day: 24, label: 'Simulado completo 3 + correção', topicIds: [] },
  { day: 25, label: 'Caderno de erros de CT', topicIds: [] },
  { day: 26, label: 'Caderno de erros de Matemática', topicIds: [] },
  { day: 27, label: 'Caderno de erros de Português + pegadinhas de CT', topicIds: [] },
  { day: 28, label: 'Simulado focado de CT (30 questões)', topicIds: [] },
  { day: 29, label: 'Passada final nos resumos dos 44 tópicos', topicIds: [] },
  { day: 30, label: 'Leve: resumos, documento e local da prova', topicIds: [] },
  { day: 31, label: 'PROVA — boa sorte!', topicIds: [] },
];

/** Dia do plano para uma data; fora de janeiro/2027 retorna null. */
export function ibgePlanDayFor(date: Date): IbgePlanDay | null {
  if (date.getFullYear() !== 2027 || date.getMonth() !== 0) return null;
  return IBGE_STUDY_PLAN.find((d) => d.day === date.getDate()) ?? null;
}
