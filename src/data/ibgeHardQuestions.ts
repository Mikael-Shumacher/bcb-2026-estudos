import { Question } from '../types';
import { IBGE_HARD_TECNICOS_A } from './ibgeHardTecnicosA';
import { IBGE_HARD_TECNICOS_B } from './ibgeHardTecnicosB';
import { IBGE_HARD_TECNICOS_C } from './ibgeHardTecnicosC';
import { IBGE_HARD_MATEMATICA_A } from './ibgeHardMatematicaA';
import { IBGE_HARD_MATEMATICA_B } from './ibgeHardMatematicaB';
import { IBGE_HARD_PORTUGUES } from './ibgeHardPortugues';

/**
 * Lote de questões DIFÍCEIS autorais estilo Cesgranrio para o IBGE
 * Recenseador (Censo Agro 2027), criado a pedido do Mikael em 2027-01-01:
 * CT 61 (3+ por tópico CT1–CT19), Matemática 32 (2+ por MAT1–MAT14) e
 * Português 27 (2+ por LP1–LP11) — 120 questões, todas difficulty 'dificil'.
 *
 * Anti-repetição: cada enunciado foi checado (normalizado, números
 * mascarados, similaridade de tokens) contra todo o banco IBGE existente e
 * dentro do lote; scripts/verificar-questoes.ts mantém a trava para que
 * nenhuma questão futura do lote colida com o banco ou consigo mesma.
 * examInfo.contestId = 'ibge-apm-2026' impede vazamento para outros
 * concursos.
 */
export const IBGE_HARD_QUESTIONS: Question[] = [
  ...IBGE_HARD_TECNICOS_A,
  ...IBGE_HARD_TECNICOS_B,
  ...IBGE_HARD_TECNICOS_C,
  ...IBGE_HARD_MATEMATICA_A,
  ...IBGE_HARD_MATEMATICA_B,
  ...IBGE_HARD_PORTUGUES,
];
