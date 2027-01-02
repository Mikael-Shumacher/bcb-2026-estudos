import { Question } from '../types';
import { IBGE_CES4_TECNICOS } from './ibgeCes4Tecnicos';
import { IBGE_CES4_MATEMATICA } from './ibgeCes4Matematica';
import { IBGE_CES4_PORTUGUES } from './ibgeCes4Portugues';

/**
 * Quarto lote autoral no padrão Cesgranrio para o IBGE Recenseador
 * (2027-01-01, pedido de mais questões em padrão de prova real):
 * 180 questões autorais de treino — CT 91, Matemática 56, Português
 * 33 — distribuídas pela auditoria de profundidade do banco (CT vale
 * 30/60 na prova e tinha só 14–20 questões por tópico; LP1 tinha 30,
 * contra 350 de LP4). Dificuldade mista com peso difícil, ao
 * contrário dos lotes anteriores, todos 'dificil'. Nenhum enunciado
 * de prova real copiado; rotulagem honesta de autoral no padrão da
 * banca (ver ibgeCes4Seed.ts). Anti-repetição contra treino e
 * inéditas travada em scripts/verificar-questoes.ts.
 */
export const IBGE_CES4_QUESTIONS: Question[] = [
  ...IBGE_CES4_TECNICOS,
  ...IBGE_CES4_MATEMATICA,
  ...IBGE_CES4_PORTUGUES,
];
