import { Question } from '../types';
import { IBGE_CES3_TECNICOS } from './ibgeCes3Tecnicos';
import { IBGE_CES3_MATEMATICA } from './ibgeCes3Matematica';
import { IBGE_CES3_PORTUGUES } from './ibgeCes3Portugues';

/**
 * Terceiro lote Cesgranrio para o IBGE Recenseador (2027-01-01, pedido
 * do Mikael): 132 questões autorais 'dificil', 3 por tópico nos 44 do
 * edital (CT 57, Matemática 42, Português 33), contextualização de
 * campo → comando direto em parágrafo próprio (\n\n) → 5 alternativas
 * paralelas. Anti-repetição contra todo o banco IBGE de treino e os
 * cadernos exclusivos inéditos; scripts/verificar-questoes.ts mantém a
 * trava após o registro pelo coordenador.
 */
export const IBGE_CES3_QUESTIONS: Question[] = [
  ...IBGE_CES3_TECNICOS,
  ...IBGE_CES3_MATEMATICA,
  ...IBGE_CES3_PORTUGUES,
];
