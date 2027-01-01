import { Question } from '../types';

/**
 * Lote A de questões DIFÍCEIS autorais de Matemática estilo Cesgranrio para
 * o IBGE Recenseador (Censo Agro 2027): MAT1–MAT7, 2 por tópico + 1 extra
 * em MAT7 = 15 questões, todas difficulty 'dificil'.
 *
 * Anti-repetição: enunciados normalizados (minúsculas, sem acentos, números
 * mascarados como #) comparados por similaridade de Jaccard contra
 * /tmp/ibge-bank-index.json e entre si; nenhum par acima de 0,55.
 * examInfo.contestId = 'ibge-apm-2026' impede vazamento para outros
 * concursos.
 */

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const MAT1 = 'Números naturais: operações, propriedades, múltiplos e divisores';
const MAT2 = 'Problemas com números naturais';
const MAT3 = 'Números inteiros: operações e propriedades';
const MAT4 = 'Números racionais: frações, decimais e problemas';
const MAT5 = 'Razão, proporção e divisão proporcional';
const MAT6 = 'Regra de três simples e grandezas proporcionais';
const MAT7 = 'Porcentagem';

const SEEDS: Seed[] = [
  // ---------------- MAT1 ----------------
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1,
    statement: 'Um supervisor de coleta retorna ao setor rural Alfa a cada 12 dias e ao setor Beta a cada 18 dias. Hoje ele visitou os dois setores. Nos próximos 180 dias, sem contar o dia de hoje, em quantos dias ele voltará a visitar Alfa e Beta na mesma data?',
    correct: '5 dias',
    distractors: ['6 dias', '30 dias', '4 dias', '10 dias'],
    explanation: 'As visitas coincidem nos múltiplos comuns de 12 e 18. O menor deles é o MMC(12, 18) = 36, pois 12 = 2²·3 e 18 = 2·3², logo MMC = 2²·3² = 36. As coincidências ocorrem nos dias 36, 72, 108, 144 e 180: ao todo 180 ÷ 36 = 5 dias. O distrator mais atraente é 30, obtido por quem usa o MDC(12, 18) = 6 no lugar do MMC e calcula 180 ÷ 6 = 30 — mas 6 dias não é múltiplo nem de 12 nem de 18, portanto não pode ser dia de visita a nenhum dos setores. Quem marca 6 contou também o dia de hoje, que o enunciado manda excluir.',
  },
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1,
    statement: 'Um posto de coleta dispõe de 144 questionários do tipo A e 96 do tipo B. Eles serão montados em pacotes idênticos, cada pacote contendo questionários dos dois tipos, sem sobrar nenhum, usando o maior número possível de pacotes. Quantos questionários haverá em cada pacote?',
    correct: '5 questionários',
    distractors: ['48 questionários', '3 questionários', '2 questionários', '240 questionários'],
    explanation: 'O maior número de pacotes idênticos sem sobra é o MDC(144, 96). Como 144 = 48·3 e 96 = 48·2, o MDC é 48, ou seja, serão 48 pacotes. Cada pacote recebe 144 ÷ 48 = 3 questionários do tipo A e 96 ÷ 48 = 2 do tipo B, totalizando 3 + 2 = 5 questionários. O distrator mais atraente é 48: é o número de pacotes, não a quantidade por pacote — quem para no MDC responde outra pergunta. Marcar 3 ou 2 considera só um dos tipos, e 240 é a soma de todos os questionários, sem repartição alguma.',
  },
  // ---------------- MAT2 ----------------
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: 'Um setor censitário possui 1.247 domicílios para entrevistar. A equipe responsável visita exatamente 85 domicílios por dia e já trabalhou 3 dias nesse setor. Mantido esse ritmo, quantos dias ainda serão necessários para concluir as entrevistas de todos os domicílios restantes?',
    correct: '12 dias',
    distractors: ['11 dias', '15 dias', '13 dias', '10 dias'],
    explanation: 'Nos 3 dias já trabalhados foram visitados 3 × 85 = 255 domicílios, restando 1.247 − 255 = 992. Dividindo pelo ritmo diário: 992 ÷ 85 ≈ 11,67. Como não existe fração de dia de trabalho para concluir o serviço, é preciso arredondar para cima: em 11 dias a equipe visita 11 × 85 = 935 domicílios, insuficientes; em 12 dias, 1.020, o que cobre os 992 restantes. O distrator mais atraente é 11, de quem trunca a divisão em vez de perceber que o resto exige um dia adicional. Já 15 dias seria o prazo total desde o início, ignorando os 3 dias já cumpridos.',
  },
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: 'Em um município, o setor Norte tem 348 domicílios, quantidade que supera em 76 domicílios a do setor Sul. O setor Leste, por sua vez, possui exatamente a metade dos domicílios do setor Sul. Somados os três setores, quantos domicílios há no total?',
    correct: '756 domicílios',
    distractors: ['984 domicílios', '620 domicílios', '1.164 domicílios', '688 domicílios'],
    explanation: 'Se o Norte supera o Sul em 76, então Sul = 348 − 76 = 272 domicílios. O Leste tem a metade do Sul: 272 ÷ 2 = 136. Somando os três: 348 + 272 + 136 = 756 domicílios. O distrator mais atraente é 984, gerado por quem inverte a relação de comparação e soma 348 + 76 = 424 para o Sul (e 212 para o Leste): "superar em 76" significa que o Norte é o maior, logo o Sul se obtém subtraindo. Quem marca 620 esqueceu o setor Leste, e 1.164 dobra o Sul em vez de tomar sua metade.',
  },
  // ---------------- MAT3 ----------------
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: 'Durante um dia de coleta em região serrana, o termômetro do posto marcava −4 °C ao amanhecer. Ao longo da manhã a temperatura subiu 9 °C; à tarde, caiu 12 °C; e no início da noite subiu novamente 5 °C. Qual foi a amplitude térmica do dia, isto é, a diferença entre a maior e a menor temperatura registradas nesses momentos?',
    correct: '12 °C',
    distractors: ['10 °C', '2 °C', '14 °C', '26 °C'],
    explanation: 'Acompanhe a temperatura passo a passo: começa em −4 °C; subindo 9, vai a −4 + 9 = +5 °C; caindo 12, vai a 5 − 12 = −7 °C; subindo 5, termina em −7 + 5 = −2 °C. A maior temperatura foi +5 °C e a menor, −7 °C. A amplitude é 5 − (−7) = 5 + 7 = 12 °C. O distrator mais atraente é 10 °C, de quem faz 5 − (−5) ou subtrai os módulos ignorando que a mínima foi −7, e não −5. Já 26 °C soma os módulos das três variações (9 + 12 + 5), que mede o caminho percorrido pelo termômetro, não a distância entre extremos; e 2 °C é apenas o módulo da temperatura final.',
  },
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: 'Em uma planilha de controle de pendências, um técnico registrou a expressão (−8) × (9 − 16) − (−24) para calcular o saldo de ajustes do dia. Qual é o valor correto dessa expressão?',
    correct: '80',
    distractors: ['32', '−32', '−80', '104'],
    explanation: 'Resolva primeiro o parêntese: 9 − 16 = −7. Depois a multiplicação, respeitando a regra de sinais: (−8) × (−7) = +56, pois sinais iguais geram produto positivo. Por fim, subtrair um número negativo equivale a somar: 56 − (−24) = 56 + 24 = 80. O distrator mais atraente é 32, obtido por quem acerta o produto mas trata − (−24) como −24, fazendo 56 − 24. Quem erra o sinal do produto chega a −56 + 24 = −32, e quem erra os dois sinais obtém −80.',
  },
  // ---------------- MAT4 ----------------
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: 'Um estoque de formulários de papel foi consumido assim: na primeira semana de coleta, usaram-se 3/5 do estoque inicial; na segunda semana, usou-se 1/4 do que havia restado. Ao final da segunda semana, sobraram 90 formulários. Quantos formulários havia no estoque inicial?',
    correct: '300 formulários',
    distractors: ['600 formulários', '225 formulários', '360 formulários', '150 formulários'],
    explanation: 'Após a primeira semana restou 1 − 3/5 = 2/5 do estoque. Na segunda, consumiu-se 1/4 desse restante, sobrando 3/4 de 2/5, ou seja, 3/4 × 2/5 = 6/20 = 3/10 do estoque inicial. Como 3/10 do total corresponde a 90 formulários, o total é 90 ÷ (3/10) = 90 × 10/3 = 300. O distrator mais atraente é 600, de quem soma as frações como se ambas fossem do total (3/5 + 1/4 = 17/20, restando 3/20, donde 90 ÷ 3/20 = 600) — o erro é ignorar que o 1/4 incide sobre o restante, não sobre o estoque inicial. Quem marca 225 desconsiderou o consumo da segunda semana.',
  },
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: 'Para abastecer o barco usado nas visitas a comunidades ribeirinhas, um recenseador despejou no tanque 3/4 de litro de combustível de um galão, depois mais 5/8 de litro de outro, e em seguida retirou 1/2 litro para um gerador. Quantos mililitros de combustível restaram no tanque após essas operações?',
    correct: '875 mL',
    distractors: ['700 mL', '1.125 mL', '625 mL', '780 mL'],
    explanation: 'Iguale os denominadores para 8: 3/4 = 6/8 e 1/2 = 4/8. Então 6/8 + 5/8 − 4/8 = 7/8 de litro. Convertendo para mililitros: 7/8 × 1.000 = 875 mL. O distrator mais atraente é 700 mL, gerado pelo erro clássico de somar numeradores e denominadores separadamente: (3 + 5 − 1)/(4 + 8 − 2) = 7/10 de litro = 700 mL — frações só se somam com denominadores iguais. Quem marca 1.125 mL somou as duas parcelas e esqueceu a retirada de 1/2 litro (9/8 de litro), e 625 mL corresponde apenas aos 5/8 de litro da segunda parcela.',
  },
  // ---------------- MAT5 ----------------
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: 'Uma gratificação de R$ 4.800,00 será repartida entre três recenseadores em partes diretamente proporcionais aos números 2, 3 e 7, conforme a produtividade de cada um. Qual é a diferença entre a maior e a menor parte dessa repartição?',
    correct: 'R$ 2.000,00',
    distractors: ['R$ 2.800,00', 'R$ 1.200,00', 'R$ 2.400,00', 'R$ 1.600,00'],
    explanation: 'Some as partes da proporção: 2 + 3 + 7 = 12 partes. Cada parte vale 4.800 ÷ 12 = R$ 400,00. A menor parte é 2 × 400 = R$ 800,00 e a maior é 7 × 400 = R$ 2.800,00. A diferença pedida é 2.800 − 800 = R$ 2.000,00. O distrator mais atraente é R$ 2.800,00, que é apenas a maior parte: quem para aí não fez a subtração final. Já R$ 1.600,00 é a diferença entre a maior e a parte intermediária (3 × 400 = 1.200), e R$ 2.400,00 é a metade da gratificação, sem relação com a proporção dada.',
  },
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: 'Em um setor censitário, a razão entre o número de moradores e o número de domicílios é de 7 para 2. Sabendo que o setor tem 1.260 moradores e que 45 dos domicílios estão vagos, quantos domicílios ocupados há nesse setor?',
    correct: '315 domicílios',
    distractors: ['4.410 domicílios', '405 domicílios', '360 domicílios', '270 domicílios'],
    explanation: 'A razão moradores : domicílios = 7 : 2 significa que cada grupo de 7 moradores corresponde a 2 domicílios. Com 1.260 moradores, há 1.260 ÷ 7 = 180 grupos, logo 180 × 2 = 360 domicílios no total. Descontando os 45 vagos: 360 − 45 = 315 domicílios ocupados. O distrator mais atraente é 4.410, obtido por quem inverte a razão e calcula 1.260 × 7/2, como se houvesse mais domicílios do que moradores. Quem marca 360 parou no total de domicílios sem excluir os vagos, e 405 somou os vagos em vez de subtraí-los.',
  },
  // ---------------- MAT6 ----------------
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: 'Seis recenseadores, trabalhando no mesmo ritmo, concluiriam a coleta de um grande setor em 15 dias. A coordenação já conta com 10 recenseadores para esse setor, mas o prazo foi reduzido para 8 dias. Quantos recenseadores a mais, além dos 10 já escalados, serão necessários para cumprir o novo prazo?',
    correct: '2 recenseadores',
    distractors: ['1 recenseador', '3 recenseadores', '5 recenseadores', '12 recenseadores'],
    explanation: 'Número de recenseadores e prazo são grandezas inversamente proporcionais: o trabalho total é 6 × 15 = 90 recenseador-dias. Para executá-lo em 8 dias, são necessários 90 ÷ 8 = 11,25 recenseadores; como não existe fração de pessoa, arredonda-se para 12. Como já há 10 escalados, faltam 12 − 10 = 2 recenseadores. O distrator mais atraente é 1, de quem trunca 11,25 para 11 e conclui que falta só um — mas 11 recenseadores em 8 dias entregam 88 recenseador-dias, menos que os 90 exigidos. Quem marca 12 respondeu o total necessário, sem descontar os já escalados.',
  },
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: 'A motocicleta usada por um recenseador em área rural consome 9 litros de combustível a cada 180 km percorridos. Para um roteiro de visitas de 420 km, com o litro custando R$ 5,80, qual será o custo do combustível consumido nesse percurso?',
    correct: 'R$ 121,80',
    distractors: ['R$ 21,00', 'R$ 116,00', 'R$ 127,60', 'R$ 104,40'],
    explanation: 'Consumo e distância são diretamente proporcionais: 9 litros estão para 180 km assim como x litros estão para 420 km. Logo x = 9 × 420 ÷ 180 = 21 litros. Multiplicando pelo preço: 21 × 5,80 = R$ 121,80. O distrator mais atraente é R$ 21,00, que confunde a quantidade de litros (21) com o custo em reais, parando na metade da conta. Os valores R$ 116,00 e R$ 127,60 correspondem a 20 e 22 litros, respectivamente, e R$ 104,40 a apenas 18 litros, como se o percurso fosse o dobro de 180 km.',
  },
  // ---------------- MAT7 ----------------
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: 'O aluguel mensal do imóvel que abriga um posto de coleta era de R$ 1.250,00. No reajuste anual, o valor sofreu aumento de 12%; em seguida, após negociação, o novo valor recebeu um desconto de 10%. Qual é o aluguel mensal após essas duas alterações sucessivas?',
    correct: 'R$ 1.260,00',
    distractors: ['R$ 1.275,00', 'R$ 1.250,00', 'R$ 1.400,00', 'R$ 1.125,00'],
    explanation: 'Aplique cada taxa sobre a base atualizada. Primeiro o aumento: 1.250 × 1,12 = R$ 1.400,00. Depois o desconto de 10% sobre esse novo valor: 1.400 × 0,90 = R$ 1.260,00. O distrator mais atraente é R$ 1.275,00, de quem soma as taxas (+12% − 10% = +2%) e aplica 2% sobre o valor original: porcentagens sucessivas não se somam, porque a segunda incide sobre uma base diferente da primeira. Quem marca R$ 1.400,00 parou após o aumento, e R$ 1.125,00 aplicou só o desconto sobre o aluguel inicial.',
  },
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: 'Uma impressora para o posto de coleta foi comprada com desconto de 15% sobre o preço de tabela, e o valor efetivamente pago foi de R$ 510,00. Qual era o preço de tabela dessa impressora, antes do desconto?',
    correct: 'R$ 600,00',
    distractors: ['R$ 586,50', 'R$ 525,00', 'R$ 595,00', 'R$ 612,00'],
    explanation: 'Se houve desconto de 15%, o valor pago corresponde a 100% − 15% = 85% do preço de tabela. Chamando o preço de tabela de P: 0,85 × P = 510, logo P = 510 ÷ 0,85 = R$ 600,00. Confira: 15% de 600 é 90, e 600 − 90 = 510. O distrator mais atraente é R$ 586,50, obtido por quem "desfaz" o desconto somando 15% sobre o valor pago (510 × 1,15): o erro é que os 15% do desconto incidiram sobre o preço de tabela, maior que 510, e não sobre o valor pago. Quem marca R$ 525,00 somou apenas 15 reais, confundindo taxa com valor absoluto.',
  },
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: 'Um setor censitário reúne 800 domicílios. Desses, 35% estão em área rural. Entre os domicílios rurais, 40% não possuem ligação de energia elétrica. Quantos domicílios rurais sem energia elétrica há nesse setor?',
    correct: '112 domicílios',
    distractors: ['320 domicílios', '280 domicílios', '600 domicílios', '168 domicílios'],
    explanation: 'Primeiro calcule os domicílios rurais: 35% de 800 = 0,35 × 800 = 280. Depois, os sem energia são 40% desse subgrupo, e não do total: 0,40 × 280 = 112 domicílios. Equivalentemente, 0,35 × 0,40 = 0,14, ou seja, 14% dos 800 domicílios. O distrator mais atraente é 320, de quem aplica os 40% diretamente sobre os 800 domicílios do setor, ignorando que a taxa vale só para os rurais. Quem marca 280 parou no número de domicílios rurais, 168 calculou os rurais com energia (60% de 280) e 600 somou as taxas (35% + 40% = 75% de 800).',
  },
];

const counters = new Map<string, number>();

export const IBGE_HARD_MATEMATICA_A: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-hard-mat${topicNumber}-${String(next).padStart(2, '0')}`,
    subjectId: 'rlm',
    topicId: seed.topicId,
    topicTitle: seed.topicTitle,
    difficulty: 'dificil',
    source: 'curada',
    banca: 'Estilo Cesgranrio • IBGE Recenseador',
    statement: seed.statement,
    options,
    correctIndex: correctPosition,
    explanation: seed.explanation,
    examInfo: {
      banca: 'Cesgranrio',
      orgao: 'IBGE',
      ano: 2027,
      cargo: 'Recenseador',
      contestId: 'ibge-apm-2026',
    },
  };
});
