import { Question } from '../types';
import { IBGE_CES2_TECNICOS } from './ibgeCes2Tecnicos';
import { IBGE_CES2_MATEMATICA } from './ibgeCes2Matematica';
import { IBGE_CES2_PORTUGUES } from './ibgeCes2Portugues';

/**
 * Segundo lote Cesgranrio para o IBGE Recenseador (2027-01-01, pedido do
 * Mikael): 88 questões autorais 'dificil', 2 por tópico nos 44 do edital
 * (CT 38, Matemática 28, Português 22), contextualização de campo →
 * comando direto em parágrafo próprio (\n\n) → 5 alternativas paralelas.
 * Anti-repetição contra todo o banco IBGE (incl. ibge-hard/ibge-ces) e
 * dentro do lote; scripts/verificar-questoes.ts mantém a trava.
 */
export const IBGE_CES2_QUESTIONS: Question[] = [
  ...IBGE_CES2_TECNICOS,
  ...IBGE_CES2_MATEMATICA,
  ...IBGE_CES2_PORTUGUES,
];
