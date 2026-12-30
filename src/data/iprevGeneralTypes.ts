import { SyllabusTopic } from '../types';

export type IprevGeneralSubjectId = 'portugues' | 'rlm' | 'historia_geo_ma' | 'tecnologia';

export type IprevGeneralTopic = SyllabusTopic & {
  subjectId: IprevGeneralSubjectId;
  introduction: string;
  explanation: string;
  method: string;
  example: string;
  resolution: string;
  trap: string;
  review: string;
  terms: [string, string, string][];
};

export type GeneralSeed = {
  id: string;
  code: string;
  subjectId: IprevGeneralSubjectId;
  title: string;
  details: string;
  explanation: string;
  example: string;
  trap: string;
  terms?: [string, string, string][];
};

export const makeGeneralTopic = (seed: GeneralSeed): IprevGeneralTopic => ({
  ...seed,
  introduction: seed.details,
  method: `Leia o comando e identifique o que se pede sobre ${seed.title.toLowerCase()}. Separe conceito, dado e condição antes de analisar as alternativas.`,
  resolution: `Aplique o conteúdo de ${seed.title.toLowerCase()} ao caso apresentado e justifique as alternativas com base no enunciado.`,
  review: `Explique ${seed.title.toLowerCase()} com suas palavras, refaça um exercício e revise os erros em revisão espaçada.`,
  terms: seed.terms ?? [[seed.title, seed.details, seed.example]],
});

export const generalTopic = (
  subjectId: IprevGeneralSubjectId,
  code: string,
  id: string,
  title: string,
  details: string,
  explanation: string,
  example: string,
  trap: string
): GeneralSeed => ({ subjectId, code, id, title, details, explanation, example, trap });
