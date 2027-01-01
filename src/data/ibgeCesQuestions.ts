import { Question } from '../types';
import { IBGE_CES_TECNICOS_A } from './ibgeCesTecnicosA';
import { IBGE_CES_TECNICOS_B } from './ibgeCesTecnicosB';
import { IBGE_CES_MATEMATICA } from './ibgeCesMatematica';
import { IBGE_CES_PORTUGUES } from './ibgeCesPortugues';

/**
 * Lote Cesgranrio "anatomia da banca" para o IBGE Recenseador (12º Censo
 * Agro 2027), criado a pedido do Mikael em 2027-01-01 após pesquisa em
 * provas reais da Cesgranrio (Caixa 2024, Banco do Nordeste 2024):
 * contextualização detalhada primeiro, comando direto separado em
 * parágrafo próprio (\n\n) e 5 alternativas paralelas e próximas.
 * CT 42 (2+ por CT1–CT19), Matemática 28 (2 por MAT1–MAT14) e
 * Português 24 (2+ por LP1–LP11) — 94 questões, todas 'dificil',
 * autorais (nenhuma questão real copiada; a pesquisa foi de estilo).
 *
 * Anti-repetição: checado contra todo o banco IBGE (incl. ibge-hard-*)
 * e dentro do lote; scripts/verificar-questoes.ts mantém a trava.
 * examInfo.contestId = 'ibge-apm-2026' impede vazamento para outros
 * concursos.
 */
export const IBGE_CES_QUESTIONS: Question[] = [
  ...IBGE_CES_TECNICOS_A,
  ...IBGE_CES_TECNICOS_B,
  ...IBGE_CES_MATEMATICA,
  ...IBGE_CES_PORTUGUES,
];
