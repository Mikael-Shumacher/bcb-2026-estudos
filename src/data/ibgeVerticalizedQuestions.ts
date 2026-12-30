import { Question, SubjectId } from '../types';
import { IBGE_RECENSEADOR_TOPICS } from './ibgeRecenseadorProgram';

const groups: Array<{ subjectId: SubjectId; topics: typeof IBGE_RECENSEADOR_TOPICS.portugues }> = [
  { subjectId: 'portugues', topics: IBGE_RECENSEADOR_TOPICS.portugues },
  { subjectId: 'rlm', topics: IBGE_RECENSEADOR_TOPICS.rlm },
  { subjectId: 'ibge_tecnicos', topics: IBGE_RECENSEADOR_TOPICS.ibge_tecnicos },
];

const bank: Question[] = [];

for (const group of groups) {
  for (const [topicIndex, topic] of group.topics.entries()) {
    const alternatives = group.topics
      .filter((candidate) => candidate.id !== topic.id)
      .map((candidate) => candidate.details);
    const prompts = [
      { stem: `Sobre “${topic.title}”, qual alternativa resume corretamente o conteúdo estudado?`, answer: topic.details },
      { stem: `Considere o tópico “${topic.title}”. Qual situação ou aplicação está de acordo com ele?`, answer: topic.example },
      { stem: `Ao resolver uma questão sobre “${topic.title}”, qual cuidado deve ser observado?`, answer: topic.alert },
    ];

    prompts.forEach((prompt, version) => {
      const wrong = Array.from({ length: 4 }, (_, offset) => alternatives[(topicIndex + version * 3 + offset) % alternatives.length]);
      const correctIndex = (topicIndex + version) % 5;
      const options = [...wrong];
      options.splice(correctIndex, 0, prompt.answer);
      bank.push({
        id: `IBGE-VERT-${topic.id}-${version + 1}`,
        subjectId: group.subjectId,
        topicId: topic.id,
        topicTitle: topic.title,
        difficulty: version === 0 ? 'medio' : 'facil',
        source: 'curada',
        banca: 'Treino autoral — Edital IBGE 03/2026',
        statement: prompt.stem,
        options,
        correctIndex,
        explanation: `${prompt.answer} A questão está vinculada ao tópico “${topic.title}” da trilha verticalizada do Recenseador.`,
        examInfo: {
          banca: 'Fundação Cesgranrio',
          orgao: 'IBGE',
          ano: 2026,
          cargo: 'Recenseador — 12º Censo Agro',
          contestId: 'ibge-apm-2026',
        },
      });
    });
  }
}

export const IBGE_VERTICALIZED_QUESTIONS = bank;
