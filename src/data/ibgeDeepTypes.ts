import type { StudyActivity, StudyGlossaryItem } from '../types';

/**
 * Conteúdo aprofundado por tópico do edital verticalizado do IBGE
 * (Recenseador, Edital 03/2026). Cada tópico tem explicação específica,
 * exemplos resolvidos, pegadinhas e atividades de fixação próprias —
 * nada de template genérico igual para todos os tópicos.
 */
export interface IbgeDeepTopicContent {
  /** Tempo estimado de leitura em minutos. */
  readTimeMin: number;
  sections: {
    heading: string;
    /** Texto da seção; parágrafos separados por linha em branco. */
    body: string;
    keyPoints?: string[];
    callout?: string;
    codeBlock?: string;
  }[];
  glossary: StudyGlossaryItem[];
  concreteExample: {
    title: string;
    scenario: string;
    resolution: string;
  };
  /** Pegadinha típica da banca neste tópico específico. */
  trap: string;
  /** Atividades de fixação do tópico (mínimo 3, com gabarito comentado). */
  activities: StudyActivity[];
}

export type IbgeDeepContentMap = Record<string, IbgeDeepTopicContent>;
