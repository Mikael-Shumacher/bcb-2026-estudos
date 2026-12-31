import { Question } from '../types';
import rawQuestions from './pdfBookQuestions.json';

/**
 * Questões extraídas e verificadas de obras didáticas e cadernos de provas:
 * - "A Gramática" (Série Provas Concursos) — questões de concursos + gabarito comentado
 * - "Raciocínio Lógico e Matemática" — exercícios propostos e provas recentes + gabarito oficial
 * - "Apostila de Português para Concursos (PRF)" — exercícios + gabarito oficial
 *
 * Formatação preservada: <u> = trecho sublinhado na fonte, <b> = destaque em negrito.
 * Questões dependentes de figuras, quadros ou esquemas sem imagem fiel foram excluídas.
 */
export const PDF_BOOK_QUESTIONS: Question[] = rawQuestions as Question[];
