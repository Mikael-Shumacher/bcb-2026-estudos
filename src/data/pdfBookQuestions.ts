import { Question } from '../types';
import portuguesRaw from './pdfBookPortugues.json';
import rlmRaw from './pdfBookRlm.json';

/**
 * Questões extraídas e verificadas de obras didáticas e cadernos de provas:
 * - "A Gramática" (Série Provas Concursos) — questões de concursos + gabarito comentado
 * - "Raciocínio Lógico e Matemática" — exercícios propostos e provas recentes + gabarito oficial
 * - "Apostila de Português para Concursos (PRF)" — exercícios + gabarito oficial
 *
 * Formatação preservada: <u> = trecho sublinhado na fonte, <b> = destaque em negrito.
 * Questões dependentes de figuras, quadros ou esquemas sem imagem fiel foram excluídas.
 *
 * O acervo era um JSON único de 1,9 MB baixado por qualquer concurso ao
 * abrir Questões/Simulados. Foi particionado por disciplina (conteúdo e IDs
 * idênticos, só muda o arquivo): Português (1.344q, ~1,58 MB) e RLM (656q,
 * ~0,40 MB). O questionEngine carrega cada fatia sob demanda conforme o
 * concurso (IBGE/ITA não usam a fatia de RLM genérica; OAB não usa nenhuma).
 * Este módulo mantém a exportação combinada para consumidores que precisam
 * do acervo inteiro (ex.: scripts/verificar-questoes.ts).
 */
export const PDF_BOOK_PORTUGUES_QUESTIONS: Question[] = portuguesRaw as Question[];
export const PDF_BOOK_RLM_QUESTIONS: Question[] = rlmRaw as Question[];
export const PDF_BOOK_QUESTIONS: Question[] = [
  ...PDF_BOOK_PORTUGUES_QUESTIONS,
  ...PDF_BOOK_RLM_QUESTIONS,
];
