import { StudyArticle } from '../types';
import { IBGE_RECENSEADOR_TOPICS, VerticalTopic } from './ibgeRecenseadorProgram';
import { IBGE_DEEP_PORTUGUES } from './ibgeDeepPortugues';
import { IBGE_DEEP_MATEMATICA } from './ibgeDeepMatematica';
import { IBGE_DEEP_TECNICOS } from './ibgeDeepTecnicos';
import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Guias de estudo por tópico do IBGE Recenseador, em módulo separado do
 * programa (tópicos/disciplinas) para o conteúdo aprofundado (~500 KB de
 * texto) ficar no chunk preguiçoso da biblioteca de estudos, fora do
 * bundle inicial.
 */
const IBGE_DEEP_CONTENT: Record<'portugues' | 'rlm' | 'ibge_tecnicos', IbgeDeepContentMap> = {
  portugues: IBGE_DEEP_PORTUGUES,
  rlm: IBGE_DEEP_MATEMATICA,
  ibge_tecnicos: IBGE_DEEP_TECNICOS,
};

function buildSubjectGuide(subjectId: 'portugues' | 'rlm' | 'ibge_tecnicos', topic: VerticalTopic, index: number): StudyArticle {
  // Conteúdo aprofundado específico do tópico (ibgeDeep*.ts): explicação
  // completa, exemplos resolvidos, pegadinhas e 4 atividades de fixação.
  // O template genérico abaixo é só rede de segurança para tópico futuro
  // ainda sem conteúdo profundo — o verificar reprova se ele for usado.
  const deep = IBGE_DEEP_CONTENT[subjectId][topic.id];
  if (deep) {
    const subjectLabel =
      subjectId === 'portugues'
        ? 'Língua Portuguesa'
        : subjectId === 'rlm'
          ? 'Matemática'
          : 'Conhecimentos Técnicos';
    return {
      id: `guide-${topic.id}`,
      subjectId,
      topicId: topic.id,
      editalCode: topic.code,
      title: topic.title,
      subtitle: `${subjectLabel} — Trilha verticalizada do Edital IBGE 03/2026`,
      readTimeMin: deep.readTimeMin,
      tags: ['IBGE', 'Recenseador', 'Censo Agro 2027', topic.code, 'Conteúdo aprofundado', 'Atividades de fixação'],
      sections: deep.sections,
      glossary: deep.glossary,
      concreteExample: deep.concreteExample,
      fgvTrap: deep.trap,
      activities: deep.activities,
    };
  }

  const subjectLabel =
    subjectId === 'portugues'
      ? 'Língua Portuguesa'
      : subjectId === 'rlm'
        ? 'Matemática'
        : 'Conhecimentos Técnicos';

  const firstSteps =
    subjectId === 'portugues'
      ? [
          'Leia o enunciado inteiro antes de examinar as alternativas.',
          'Localize o termo, a relação sintática ou o recurso solicitado pelo edital.',
          'Retorne ao contexto original e confirme a interpretação com as regras da norma-padrão.',
          'Elimine alternativas que falam de um assunto relacionado, mas não respondem ao que foi pedido.',
          'Selecione apenas a opção compatível com o sentido do texto e com a estrutura gramatical.',
        ]
      : subjectId === 'rlm'
        ? [
          'Identifique as grandezas, unidades e dados fornecidos.',
          'Separe o que é conhecido do que precisa ser calculado.',
          'Escolha o método mais direto e mantenha as unidades iguais.',
          'Execute a conta por etapas, anotando o significado de cada resultado.',
          'Confira se o número final responde à pergunta e não a uma etapa intermediária.',
        ]
        : [
          'Leia o cenário e identifique o instrumento, o setor ou a situação envolvida.',
          'Determine qual regra oficial e qual referência temporal se aplicam.',
          'Diferencie fato observado de suposição ou consequência.',
          'Verifique se a solução está dentro da cadeia operacional e respeita os limites censitários.',
          'Descubra se há omissão, duplicidade, alteração indevida ou risco de classificação equivocada.',
        ];

  const proofMethod =
    subjectId === 'portugues'
      ? 'Na prova, leia a palavra ou a construção dentro de seu contexto completo. Em questões de gramática, confirme sujeito, verbo, complemento e relação entre os termos antes de escolher.'
      : subjectId === 'rlm'
        ? 'Na prova, escreva uma mini-equação ou um esquema antes de calcular. Depois de obter o resultado, use estimativa ou substituição para confirmar a coerência.'
        : 'Na prova, transforme o enunciado em três informações: situação do campo, regra aplicável e decisão correta. Desconfie de alternativas que misturem instrumentos ou ignorem a supervisão.';

  const glossary =
    subjectId === 'portugues'
      ? [
          { term: 'Contexto', definition: 'Conjunto das palavras e relações que determina o sentido preciso de uma expressão.', example: 'Uma palavra pode ser sinônima em uma frase e não em outra.' },
          { term: 'Coesão', definition: 'Mecanismo que liga partes do texto por pronomes, conectivos, referência e repetição planejada.', example: 'O pronome “que” pode retomar um termo anterior.' },
          { term: 'Norma-padrão', definition: 'Variante escrita que organiza grafia, acentuação, concordância, regência e construção das frases.', example: 'Ela é usada como referência em questões formais de concurso.' },
        ]
      : subjectId === 'rlm'
        ? [
          { term: 'Grandeza', definition: 'Característica que pode ser medida ou contada e relacionada a uma unidade.', example: 'Distância, tempo, área, quantidade e valor são grandezas.' },
          { term: 'Razão', definition: 'Comparação entre duas grandezas por divisão.', example: 'A razão 2:3 indica duas partes para cada três partes.' },
          { term: 'Unidade', definition: 'Padrão usado para expressar uma medida, como metro, litro, hora ou real.', example: 'Não some valores expressos em unidades diferentes sem converter.' },
        ]
        : [
          { term: 'Setor censitário', definition: 'Recorte territorial atribuído para a coleta e identificado pelo geocódigo.', example: 'O recenseador cobre o setor que lhe foi atribuído.' },
          { term: 'Posto censitário', definition: 'Base operacional de apoio e gerenciamento temporário da coleta.', example: 'O posto não substitui a área territorial do setor.' },
          { term: 'ACS', definition: 'Agente Censitário Supervisor responsável pela supervisão direta dos recenseadores.', example: 'Dúvidas de campo são encaminhadas ao ACS.' },
        ];

  const activityObjects = [
    {
      id: `act-${topic.id}-1`,
      type: 'quiz' as const,
      prompt: `Qual primeiro procedimento ajuda a dominar “${topic.title}”?`,
      options: [
        'Memorizar o nome do tópico sem ler o enunciado.',
        'Separar conceito, regra, exemplo e condição de aplicação.',
        'Pular a explicação e decorar alternativas.',
        'Ignorar unidade e contexto.',
      ] as [string, string, string, string],
      correctIndex: 1,
      feedback: 'O estudo eficiente exige entender o conceito, identificar as condições de aplicação e resolver exemplos.',
    },
    {
      id: `act-${topic.id}-2`,
      type: 'quiz' as const,
      prompt: `Qual alternativa representa melhor a aplicação correta deste tópico?`,
      options: [
        'Usar a regra apenas quando houver palavras-chave literais.',
        'Aplicar o conceito ao cenário e confirmar a informação no conteúdo do edital.',
        'Escolher a opção mais longa.',
        'Considerar apenas a aparência do exemplo.',
      ] as [string, string, string, string],
      correctIndex: 1,
      feedback: 'Palavras-chave ajudam, mas a decisão deve seguir o conceito, o contexto e o procedimento oficial.',
    },
  ];

  return {
    id: `guide-${topic.id}`,
    subjectId,
    topicId: topic.id,
    editalCode: topic.code,
    title: topic.title,
    subtitle: `${subjectLabel} — Trilha verticalizada do Edital IBGE 03/2026`,
    readTimeMin: 10 + (index % 4),
    tags: ['IBGE', 'Recenseador', 'Censo Agro 2027', topic.code, 'Conteúdo explicado'],
    sections: [
      {
        heading: '1. Conceito essencial',
        body: topic.details,
        keyPoints: [
          `Este tópico cobre ${subjectLabel.toLowerCase()} e pertence ao item ${topic.code} do edital.`,
          'O objetivo não é decorar exemplos isolados: é identificar o conceito, a condição de aplicação e a consequência da regra.',
        ],
      },
      {
        heading: '2. Como o assunto funciona',
        body: subjectId === 'portugues'
          ? 'Comece pelo sentido do texto ou pela função da palavra na frase. Depois, aplique apenas a regra que explica a construção observada. Alterar o contexto pode mudar o sentido e também a classificação da palavra.'
          : subjectId === 'rlm'
            ? 'Organize os dados em uma estrutura curta: grandeza, unidade, operação e resultado. Sempre transforme o enunciado em uma relação matemática antes de procurar a alternativa. Se houver porcentagem, fração ou proporção, verifique sobre qual base cada cálculo foi aplicado.'
            : 'Separe o instrumento utilizado da ação realizada em campo. O mapa, o descritivo, o DMC, o MME e o manual têm funções diferentes e não substituem uns aos outros. A decisão deve seguir os limites oficiais e a cadeia operacional.',
        keyPoints: [
          subjectId === 'ibge_tecnicos'
            ? 'Instrumento ajuda a planejar ou localizar; supervisão aprova decisões operacionais; setor define o espaço da coleta.'
            : 'Não confunda informação parecida com informação equivalente.',
        ],
      },
      {
        heading: '3. Método de resolução',
        body: firstSteps.join(' '),
        keyPoints: [
          proofMethod,
          `Ponto de atenção: ${topic.alert}`,
        ],
      },
      {
        heading: '4. Exemplo comentado',
        body: topic.example,
        keyPoints: [
          'Primeiro: identifique a pergunta real e os dados relevantes.',
          'Segundo: aplique o conceito ou a operação correspondente.',
          'Terceiro: verifique se a conclusão respeita o contexto e o limite do edital.',
        ],
        callout: 'Uma alternativa pode conter parte da verdade e ainda assim estar errada por ampliar o conceito além do que o caso permite.',
      },
      {
        heading: '5. Erros a evitar',
        body: 'Evite substituir o conceito pelo exemplo, confundir parte do procedimento com o procedimento completo e excluir uma situação sem verificar as regras. Em Conhecimentos Técnicos, não redesenhe setor, não ignore limite nem tome decisão individual sobre divergência.',
        keyPoints: [
          'Não inferir além do enunciado.',
          'Não misturar unidades ou períodos.',
          'Não confundir aparência ou palavra-chave com a regra.',
          'Não alterar os dados oficiais por estimativa.',
        ],
      },
      {
        heading: '6. Roteiro rápido de revisão',
        body: 'Anote o conceito em uma frase própria, grave um exemplo que ilustre o método e registre uma pegadinha em que você poderia errar. Refaça uma questão do tópico 24 horas depois e novamente em uma revisão espaçada.',
        keyPoints: [
          'Definição: o que é.',
          'Critério: quando aplicar.',
          'Procedimento: como resolver.',
          'Pegadinha: como não ser induzido ao erro.',
        ],
      },
    ],
    glossary,
    concreteExample: {
      title: `Aplicação prática: ${topic.title}`,
      scenario: topic.example,
      resolution: `${topic.details} O raciocínio esperado é: 1) reconhecer o assunto; 2) verificar as condições descritas; 3) aplicar a regra sem extrapolar o enunciado; 4) revisar unidades, contexto e consequência. ${topic.alert}`,
    },
    fgvTrap: topic.alert,
    activities: activityObjects,
  };
}

export const IBGE_RECENSEADOR_GUIDES: StudyArticle[] = (
  Object.entries(IBGE_RECENSEADOR_TOPICS).flatMap(([subjectId, topics]) =>
    topics.map((topic, index) =>
      buildSubjectGuide(subjectId as 'portugues' | 'rlm' | 'ibge_tecnicos', topic, index)
    )
  )
);
