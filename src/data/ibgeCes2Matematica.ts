/**
 * Questões DIFÍCEIS autorais de Matemática estilo Cesgranrio para o IBGE
 * Recenseador (Censo Agro 2027), lote 2: MAT1–MAT14, 2 por tópico = 28
 * questões, todas difficulty 'dificil' (ids ibge-ces2-matNN-01/02).
 *
 * Padrão Cesgranrio: enunciado em dois parágrafos (contextualização de
 * campo com dado distrator de base/unidade/período + comando direto
 * separado), 5 alternativas paralelas e distratores gerados por erros
 * clássicos. Cada cálculo foi conferido por script (assert do gabarito,
 * 28/28). Anti-repetição contra ibge-hard/ibge-ces de MAT/LP por
 * similaridade de Jaccard sobre enunciados normalizados, sem pares
 * acima de 0,55. examInfo.contestId = 'ibge-apm-2026' impede vazamento
 * para outros concursos. Arquivo ainda não integrado ao questionEngine.
 */

import { Question } from '../types';

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const MAT1 = "Números naturais: operações, propriedades, múltiplos e divisores";
const MAT2 = "Problemas com números naturais";
const MAT3 = "Números inteiros: operações e propriedades";
const MAT4 = "Números racionais: frações, decimais e problemas";
const MAT5 = "Razão, proporção e divisão proporcional";
const MAT6 = "Regra de três simples e grandezas proporcionais";
const MAT7 = "Porcentagem";
const MAT8 = "Equações do 1º grau e problemas";
const MAT9 = "Medidas e conversões no sistema métrico decimal";
const MAT10 = "Áreas e perímetros";
const MAT11 = "Volumes";
const MAT12 = "Leitura de tabelas e quadros informativos";
const MAT13 = "Leitura e interpretação de gráficos";
const MAT14 = "Mapas, croquis, esquemas e representações gráficas";

const SEEDS: Seed[] = [
  // ---------------- MAT1 ----------------
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1,
    statement: "Ao organizar os lotes de mudas que serão distribuídos a produtores de um assentamento, a equipe do posto de coleta precisa completar o código de identificação de um lote registrado na ficha como 4.7?2, em que o sinal de interrogação representa um algarismo apagado pela umidade. O código completo tem quatro algarismos, o lote reúne 1.260 mudas de três espécies diferentes e, por regra interna de conferência, o número formado pelo código deve ser divisível por 9.\n\nNesse caso, o algarismo apagado é igual a:",
    correct: "5",
    distractors: ["4", "2", "8", "3"],
    explanation: "Pelo critério de divisibilidade por 9, a soma dos algarismos do código deve ser um múltiplo de 9. Os algarismos conhecidos somam 4 + 7 + 2 = 13, de modo que o algarismo apagado deve levar essa soma a 18, o primeiro múltiplo de 9 alcançável com um único algarismo: 18 − 13 = 5. Confira: 4.752 ÷ 9 = 528, divisão exata. A pegadinha é confundir o critério do 9 com o do 3: com o algarismo 2 ou 8, a soma seria 15 ou 21, múltiplos de 3, mas não de 9. Já o algarismo 4 daria soma 17, e o 3 daria soma 16, nenhum deles múltiplo de 9. A quantidade de mudas e o número de espécies são dados distratores.",
  },
  // ---------------- MAT1 ----------------
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1,
    statement: "Para cercar dois canteiros de uma horta comunitária atendida pela equipe de coleta, um produtor dispõe de duas cordas, uma com 84 metros e outra com 126 metros de comprimento. Ele pretende cortá-las em pedaços todos do mesmo comprimento, o maior possível, sem desperdiçar nenhum trecho das duas cordas, para amarrar as estacas dos canteiros, que ficam a 15 metros um do outro.\n\nNesse caso, a quantidade total de pedaços obtidos é igual a:",
    correct: "5 pedaços",
    distractors: ["42 pedaços", "7 pedaços", "10 pedaços", "3 pedaços"],
    explanation: "O maior comprimento comum que divide exatamente 84 e 126 é o MDC(84, 126). Como 84 = 42 × 2 e 126 = 42 × 3, e 2 e 3 não têm divisor comum maior que 1, o MDC é 42 metros. A primeira corda rende 84 ÷ 42 = 2 pedaços, e a segunda, 126 ÷ 42 = 3 pedaços, totalizando 2 + 3 = 5 pedaços. A pegadinha clássica é parar no MDC e responder 42, que é o comprimento de cada pedaço, e não a quantidade de pedaços pedida. Quem usa um divisor comum menor, como 21 metros, obtém 4 + 6 = 10 pedaços, mas descumpre a exigência do maior comprimento possível; 7 e 3 resultam de somar ou contar apenas parte dos cortes.",
  },
  // ---------------- MAT2 ----------------
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: "Para uma reunião de apresentação dos resultados parciais da coleta, 347 produtores de comunidades rurais de um município serão transportados até a sede, onde o auditório comporta 600 pessoas sentadas. O transporte será feito por vans com capacidade para 28 passageiros cada uma, sem contar o motorista, e cada van fará apenas uma viagem de ida com lotação máxima permitida.\n\nNesse caso, a quantidade mínima de vans necessária para transportar todos os produtores é igual a:",
    correct: "13 vans",
    distractors: ["12 vans", "14 vans", "17 vans", "11 vans"],
    explanation: "Dividindo os 347 produtores pela capacidade de cada van, obtém-se 347 ÷ 28 = 12,39, ou seja, 12 vans cheias transportam 12 × 28 = 336 produtores e ainda restam 347 − 336 = 11 produtores sem transporte. Como ninguém pode ficar para trás, é necessária uma van adicional para esses 11, totalizando 13 vans. A pegadinha é truncar a divisão e responder 12, esquecendo o resto da divisão, erro típico em problemas de agrupamento com sobra. A capacidade do auditório é um dado distrator de base: quem a usa como se fosse a capacidade do transporte chega a valores sem sentido, como 17 ou 11 vans, e 14 vans acrescenta um veículo além do necessário.",
  },
  // ---------------- MAT2 ----------------
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: "Na feira de um povoado visitado pela equipe de coleta, um produtor levou 23 caixas de frutas para vender, algumas com 5 quilogramas e outras com 8 quilogramas, todas completamente cheias. Ao passar pela balança da cooperativa, que também pesou os 12 quilogramas da estrutura de madeira do carrinho em outra pesagem, o conjunto das 23 caixas totalizou 145 quilogramas.\n\nDe acordo com esses dados, a quantidade de caixas de 8 quilogramas levadas pelo produtor é igual a:",
    correct: "10 caixas",
    distractors: ["13 caixas", "9 caixas", "15 caixas", "18 caixas"],
    explanation: "Se todas as 23 caixas tivessem 5 quilogramas, o total seria 23 × 5 = 115 quilogramas. Como o total real é 145, há 145 − 115 = 30 quilogramas a mais, e cada caixa de 8 quilogramas, no lugar de uma de 5, acrescenta 3 quilogramas. Logo, são 30 ÷ 3 = 10 caixas de 8 quilogramas. Confira: 10 × 8 + 13 × 5 = 80 + 65 = 145 quilogramas em 23 caixas. A pegadinha é responder 13, que é a quantidade de caixas de 5 quilogramas, trocando o grupo pedido pelo complementar. Quem inclui os 12 quilogramas do carrinho na conta distorce a base do problema e chega a valores como 15 ou 18 caixas, incompatíveis com o total pesado.",
  },
  // ---------------- MAT3 ----------------
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: "Em um ponto de monitoramento instalado na margem de um rio que corta o setor de coleta, o nível da água é registrado em centímetros em relação a uma marca de referência pintada em uma estaca. Na segunda-feira, o nível estava 18 centímetros abaixo da marca. Ao longo da semana, o rio subiu 47 centímetros, depois desceu 63 centímetros e, por fim, subiu novamente 29 centímetros, enquanto a equipe fazia visitas às comunidades da margem oposta.\n\nNesse caso, ao final dessas variações, o nível do rio ficou:",
    correct: "5 centímetros abaixo da marca de referência.",
    distractors: ["5 centímetros acima da marca de referência.", "13 centímetros abaixo da marca de referência.", "31 centímetros acima da marca de referência.", "157 centímetros acima da marca de referência."],
    explanation: "Represente as posições em relação à marca com sinais: começar 18 centímetros abaixo é −18; subir é somar e descer é subtrair. A sequência é −18 + 47 = +29; depois, +29 − 63 = −34; por fim, −34 + 29 = −5. O sinal negativo indica posição abaixo da marca, a 5 centímetros dela. A pegadinha é acertar o valor absoluto e inverter o lado da referência, respondendo 5 centímetros acima, como se o sinal final fosse positivo. Quem soma apenas os módulos das variações obtém 157, ignorando que subidas e descidas se compensam parcialmente, e os demais distratores nascem de trocar o sinal de uma das parcelas no caminho.",
  },
  // ---------------- MAT3 ----------------
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: "Para conferir a consistência de um lote de registros transmitidos ao fim do dia, o sistema do posto de coleta calcula um índice a partir da expressão [ (−36) ÷ 4 − (−7) ] × (−3), anotada pelo técnico em uma folha de controle que acompanha outros 58 lotes já validados na semana. O índice só é aceito se o cálculo respeitar a ordem das operações e as regras de sinais dos números inteiros.\n\nO valor correto desse índice de conferência é igual a:",
    correct: "6",
    distractors: ["−6", "48", "−48", "−15"],
    explanation: "Resolva primeiro o interior dos colchetes: (−36) ÷ 4 = −9, pois sinais diferentes na divisão dão resultado negativo. Em seguida, −9 − (−7) = −9 + 7 = −2, porque subtrair um número negativo equivale a somar o seu oposto. Por fim, (−2) × (−3) = +6, pois o produto de dois números negativos é positivo. A pegadinha está justamente no trecho “− (−7)”: quem o trata como −7 obtém −9 − 7 = −16 e, multiplicando por −3, chega a 48. Quem erra o sinal do produto final responde −6, e quem ignora os colchetes e opera da esquerda para a direita sem prioridade também se afasta do valor correto.",
  },
  // ---------------- MAT4 ----------------
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: "O tanque de combustível do barco usado nas visitas a comunidades ribeirinhas estava completamente cheio no início da semana, quando a equipe também carregou 40 quilogramas de material de coleta. No primeiro trecho do roteiro, foram consumidos 3/8 do combustível do tanque; no segundo trecho, foram consumidos 2/5 do combustível que ainda restava após o primeiro trecho. Ao retornar ao posto, restavam 189 litros no tanque.\n\nNesse caso, a capacidade total do tanque do barco é igual a:",
    correct: "504 litros",
    distractors: ["315 litros", "756 litros", "432 litros", "630 litros"],
    explanation: "Acompanhe a fração que resta a cada etapa. Após consumir 3/8, restam 5/8 do tanque. No segundo trecho, consomem-se 2/5 desse restante, ou seja, restam 3/5 de 5/8, o que equivale a 3/5 × 5/8 = 3/8 da capacidade total. Como esses 3/8 correspondem a 189 litros, cada oitavo vale 189 ÷ 3 = 63 litros, e a capacidade total é 8 × 63 = 504 litros. A pegadinha é aplicar a segunda fração sobre o tanque cheio, e não sobre o restante: somando 3/8 + 2/5 como se fossem partes do todo, obtém-se uma fração restante errada e valores como 756 ou 630 litros. Já 315 litros trata os 189 litros como se fossem 3/5 do total, ignorando o primeiro consumo.",
  },
  // ---------------- MAT4 ----------------
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: "Em uma loja de insumos de um município atendido pela coleta, o mesmo adubo é vendido em duas embalagens: a menor, com 1,5 quilograma, custa R$ 18,00, e a maior, com 2,25 quilogramas, custa R$ 24,75. Um produtor que cultiva 6 hectares de mandioca pretende comprar exatamente 7 quilogramas desse adubo e quer optar pela embalagem de menor preço por quilograma, pagando proporcionalmente à quantidade comprada.\n\nNesse caso, a economia do produtor, em comparação com a embalagem mais cara por quilograma, é igual a:",
    correct: "R$ 7,00",
    distractors: ["R$ 5,25", "R$ 1,00", "R$ 10,50", "R$ 3,50"],
    explanation: "Calcule o preço por quilograma de cada embalagem. A menor custa 18,00 ÷ 1,5 = R$ 12,00 por quilograma. A maior custa 24,75 ÷ 2,25 = R$ 11,00 por quilograma, pois 2,25 × 11 = 24,75. A diferença é de R$ 1,00 por quilograma, e, para 7 quilogramas, a economia é 7 × 1,00 = R$ 7,00. A pegadinha é responder R$ 1,00, que é apenas a diferença unitária, sem multiplicar pela quantidade comprada. Quem compara os preços das embalagens sem converter para a mesma base conclui, erradamente, que a embalagem menor é mais barata porque custa menos no total, e os demais distratores aplicam a diferença sobre quantidades diferentes dos 7 quilogramas pedidos.",
  },
  // ---------------- MAT5 ----------------
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: "Três produtores de um assentamento contrataram juntos um caminhão para transportar a colheita até a cooperativa, ao custo total de R$ 4.500,00, a ser dividido em partes diretamente proporcionais à carga de cada um. As cargas são de 300 quilogramas, 500 quilogramas e 700 quilogramas, e o caminhão, cuja capacidade é de 2.000 quilogramas, fará uma única viagem de 86 quilômetros.\n\nNesse caso, a diferença entre o maior e o menor valor pagos pelos produtores é igual a:",
    correct: "R$ 1.200,00",
    distractors: ["R$ 2.100,00", "R$ 900,00", "R$ 1.500,00", "R$ 600,00"],
    explanation: "Some as cargas: 300 + 500 + 700 = 1.500 quilogramas. Como o frete é de R$ 4.500,00, cada quilograma custa 4.500 ÷ 1.500 = R$ 3,00. Assim, os produtores pagam 300 × 3 = R$ 900,00, 500 × 3 = R$ 1.500,00 e 700 × 3 = R$ 2.100,00. A diferença entre o maior e o menor valor é 2.100 − 900 = R$ 1.200,00. A pegadinha é entregar apenas uma das partes, como R$ 2.100,00 ou R$ 900,00, sem fazer a subtração pedida, ou dividir o frete igualmente entre os três, o que daria R$ 1.500,00 para cada um e ignoraria a proporcionalidade às cargas. A capacidade do caminhão e a distância da viagem são dados distratores.",
  },
  // ---------------- MAT5 ----------------
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: "Para preparar a adubação de um canteiro experimental acompanhado pela equipe de coleta, um técnico mistura fertilizante nitrogenado e fertilizante potássico na razão de 3 para 5, isto é, 3 partes do primeiro para cada 5 partes do segundo. Ele preparou, ao todo, 96 quilogramas dessa mistura, que será aplicada em canteiros que somam 1.200 metros quadrados.\n\nNesse caso, a quantidade de fertilizante potássico presente na mistura supera a de fertilizante nitrogenado em:",
    correct: "24 quilogramas",
    distractors: ["60 quilogramas", "36 quilogramas", "12 quilogramas", "48 quilogramas"],
    explanation: "A razão 3 para 5 divide a mistura em 3 + 5 = 8 partes iguais, cada uma valendo 96 ÷ 8 = 12 quilogramas. O fertilizante nitrogenado corresponde a 3 partes, ou 36 quilogramas, e o potássico, a 5 partes, ou 60 quilogramas. A diferença pedida é 60 − 36 = 24 quilogramas. A pegadinha é responder 60 ou 36 quilogramas, que são as quantidades de cada componente, e não o quanto um supera o outro. Quem trata a diferença de 2 partes como se valesse uma parte só responde 12 quilogramas, e quem dobra a diferença correta, aplicando a razão sobre o dobro da mistura, chega a 48 quilogramas. A área dos canteiros é um dado distrator.",
  },
  // ---------------- MAT6 ----------------
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: "Uma equipe de 8 trabalhadores, todos com o mesmo ritmo, foi contratada para construir a cerca de um curral comunitário em 12 dias de trabalho. Depois de 3 dias, porém, 4 trabalhadores precisaram deixar o serviço para atender a outra frente, e os 4 restantes seguiram sozinhos, mantendo o mesmo ritmo individual, até concluir a cerca, que terá 640 metros de comprimento.\n\nNesse caso, a quantidade de dias adicionais necessária para concluir a cerca, contada a partir da saída dos 4 trabalhadores, é igual a:",
    correct: "18 dias",
    distractors: ["9 dias", "12 dias", "24 dias", "6 dias"],
    explanation: "O trabalho total equivale a 8 trabalhadores × 12 dias = 96 dias de trabalho de um único trabalhador. Nos 3 primeiros dias, a equipe completa executou 8 × 3 = 24 dessas unidades, restando 96 − 24 = 72. Com apenas 4 trabalhadores, o tempo para executar o restante é 72 ÷ 4 = 18 dias adicionais. A pegadinha é aplicar a regra de três inversa sobre o prazo inteiro, como se nenhum trabalho tivesse sido feito: metade da equipe levaria o dobro de 12 dias, ou seja, 24 dias, ignorando os 3 dias já cumpridos. Quem responde 9 dias apenas subtrai os dias decorridos do prazo original, sem considerar a redução da equipe, e o comprimento da cerca é um dado distrator.",
  },
  // ---------------- MAT6 ----------------
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: "Em uma pequena indústria de polpa de frutas de um município da área de coleta, 5 máquinas envasadoras idênticas, trabalhando ao mesmo tempo, envasam 1.200 garrafas em 4 horas de funcionamento contínuo. Para atender a uma encomenda de uma feira regional, a indústria colocará 8 máquinas do mesmo modelo para trabalhar durante 6 horas, mantido o ritmo de cada máquina e sem interrupções.\n\nNesse caso, a quantidade de garrafas envasadas nesse período será igual a:",
    correct: "2.880 garrafas",
    distractors: ["1.920 garrafas", "2.400 garrafas", "3.600 garrafas", "1.800 garrafas"],
    explanation: "Primeiro, encontre o ritmo de cada máquina: 5 máquinas em 4 horas somam 20 horas de máquina para 1.200 garrafas, ou seja, cada máquina envasa 1.200 ÷ 20 = 60 garrafas por hora. Na nova situação, são 8 máquinas × 6 horas = 48 horas de máquina, que produzem 48 × 60 = 2.880 garrafas. A pegadinha é considerar apenas uma das grandezas que mudaram: quem ajusta só o número de máquinas obtém 1.920 garrafas, e quem ajusta só o tempo obtém 1.800 garrafas, pois a produção é diretamente proporcional às duas grandezas ao mesmo tempo. Já 2.400 garrafas apenas dobra a produção original, sem relação com os fatores 8/5 e 6/4 que deveriam ser aplicados.",
  },
  // ---------------- MAT7 ----------------
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: "O preço de um saco de ração vendido na cooperativa de um município da área de coleta era de R$ 800,00 no início do ano, quando foram vendidos 340 sacos no mês. Em seguida, o preço sofreu um aumento de 15% e, meses depois, sobre o novo preço, foi concedido um desconto promocional de 10% para os produtores cadastrados na cooperativa.\n\nNesse caso, o preço final do saco de ração, com o desconto, passou a ser igual a:",
    correct: "R$ 828,00",
    distractors: ["R$ 840,00", "R$ 920,00", "R$ 720,00", "R$ 836,00"],
    explanation: "Aplique as taxas em sequência, sempre sobre a base atualizada. Com o aumento de 15%, o preço vai a 800 × 1,15 = R$ 920,00. Com o desconto de 10% sobre esse novo preço, o valor final é 920 × 0,90 = R$ 828,00, o que representa um aumento líquido de 3,5% sobre o preço inicial. A pegadinha clássica é somar as taxas como se atuassem sobre a mesma base: +15% − 10% = +5%, o que daria R$ 840,00. Quem para no meio do caminho responde R$ 920,00, apenas com o aumento, e quem aplica só o desconto sobre o preço inicial obtém R$ 720,00. A quantidade de sacos vendidos é um dado distrator.",
  },
  // ---------------- MAT7 ----------------
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: "Em um município da área de coleta, o relatório semanal do posto informava que 72% dos estabelecimentos agropecuários previstos já haviam sido recenseados, restando ainda 1.176 estabelecimentos para visitar nas semanas seguintes. O município possui 38 setores censitários, e a meta de encerramento da coleta foi mantida pela coordenação.\n\nDe acordo com esses dados, a quantidade de estabelecimentos já recenseados nesse município é igual a:",
    correct: "3.024 estabelecimentos",
    distractors: ["4.200 estabelecimentos", "1.176 estabelecimentos", "2.592 estabelecimentos", "3.360 estabelecimentos"],
    explanation: "Se 72% já foram recenseados, os estabelecimentos restantes correspondem a 100% − 72% = 28% do total. Como 28% do total equivalem a 1.176, o total é 1.176 ÷ 0,28 = 4.200 estabelecimentos. Os já recenseados são 72% de 4.200, ou seja, 0,72 × 4.200 = 3.024, o que também sai de 4.200 − 1.176. A pegadinha de base é responder 4.200, que é o total previsto, e não a parte já concluída pedida no comando. Quem aplica 72% diretamente sobre os 1.176 restantes, trocando a base do percentual, obtém um valor próximo de 847 e se perde; já 2.592 e 3.360 correspondem a percentuais diferentes do total, como 61,7% e 80%.",
  },
  // ---------------- MAT8 ----------------
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: "Em uma comunidade rural visitada pela equipe de coleta, dois irmãos dividem a administração de estabelecimentos agropecuários vizinhos. O irmão mais velho administra uma quantidade de estabelecimentos igual ao triplo da quantidade administrada pelo irmão mais novo, diminuída de 40 unidades, e, somadas, as quantidades dos dois irmãos totalizam 560 estabelecimentos, espalhados por 9 povoados da região.\n\nNesse caso, a quantidade de estabelecimentos administrados pelo irmão mais velho é igual a:",
    correct: "410 estabelecimentos",
    distractors: ["150 estabelecimentos", "420 estabelecimentos", "380 estabelecimentos", "280 estabelecimentos"],
    explanation: "Chame de x a quantidade do irmão mais novo. O mais velho administra 3x − 40, e a soma é x + (3x − 40) = 560, ou seja, 4x = 600 e x = 150. O irmão mais velho administra, portanto, 3 × 150 − 40 = 450 − 40 = 410 estabelecimentos. Confira: 410 + 150 = 560. A pegadinha é responder 150, que é a quantidade do irmão mais novo, parando na primeira incógnita encontrada sem voltar ao comando, que pede a do mais velho. Quem esquece de subtrair as 40 unidades responde 420, e quem divide o total igualmente entre os dois, ignorando a relação de triplo, obtém 280 estabelecimentos para cada um.",
  },
  // ---------------- MAT8 ----------------
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: "Uma recenseadora estabeleceu uma meta de entrevistas para a semana de trabalho em um setor rural com 14 povoados. Na segunda-feira, ela cumpriu 2/5 dessa meta e, na terça-feira, realizou outras 84 entrevistas. Ao conferir o relatório do aparelho na terça-feira à noite, percebeu que ainda faltava exatamente 1/4 da meta semanal para concluir o trabalho programado.\n\nNesse caso, a meta semanal de entrevistas estabelecida pela recenseadora era igual a:",
    correct: "240 entrevistas",
    distractors: ["210 entrevistas", "336 entrevistas", "180 entrevistas", "280 entrevistas"],
    explanation: "Chame a meta de x. O que foi cumprido é 2x/5 + 84, e o que falta é x/4, de modo que 2x/5 + 84 + x/4 = x. Passando os termos com x para um lado: 84 = x − 2x/5 − x/4 = (20x − 8x − 5x)/20 = 7x/20. Logo, x = 84 × 20 ÷ 7 = 240 entrevistas. Confira: 2/5 de 240 são 96; somando 84, chega-se a 180, e faltam 60, que é exatamente 1/4 de 240. A pegadinha é tratar as 84 entrevistas como se fossem a fração que falta ou somar as frações 2/5 e 1/4 sem perceber que entre elas há uma quantidade absoluta, o que gera valores como 210 ou 336 entrevistas.",
  },
  // ---------------- MAT9 ----------------
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: "Um produtor de um assentamento acompanhado pela equipe de coleta reservou uma área de 2,4 hectares de sua propriedade para o plantio de hortaliças. Dessa área, ele destinou 3.500 metros quadrados para a construção de um galpão de armazenamento e de um pátio de manobras para o trator, restando o restante exclusivamente para os canteiros de plantio.\n\nNesse caso, a área restante para os canteiros, expressa em metros quadrados, é igual a:",
    correct: "20.500 metros quadrados",
    distractors: ["2.050 metros quadrados", "24.000 metros quadrados", "20.500 hectares", "17.500 metros quadrados"],
    explanation: "Converta primeiro a área total para metros quadrados: 1 hectare equivale a 10.000 metros quadrados, logo 2,4 hectares são 2,4 × 10.000 = 24.000 metros quadrados. Subtraindo os 3.500 metros quadrados do galpão e do pátio, restam 24.000 − 3.500 = 20.500 metros quadrados para os canteiros. A pegadinha de unidade é responder 2.050 metros quadrados, tratando o hectare como se valesse 1.000 metros quadrados, ou entregar o número certo com a unidade errada, em hectares. Quem responde 24.000 metros quadrados fez a conversão, mas esqueceu de subtrair a área construída, e 17.500 metros quadrados subtrai a área do galpão duas vezes.",
  },
  // ---------------- MAT9 ----------------
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: "Para chegar ao primeiro estabelecimento de um setor rural, um recenseador sai do posto de coleta às 7h40 e percorre 18 quilômetros por estrada de terra, mantendo velocidade média constante de 45 quilômetros por hora. No caminho, ele faz uma parada de 0,35 hora em um povoado para confirmar o endereço de uma família, antes de seguir até o destino.\n\nNesse caso, o horário de chegada do recenseador ao estabelecimento é igual a:",
    correct: "8h25",
    distractors: ["8h04", "8h40", "9h00", "7h64"],
    explanation: "O tempo de deslocamento é a distância dividida pela velocidade: 18 ÷ 45 = 0,4 hora, que corresponde a 0,4 × 60 = 24 minutos. A parada de 0,35 hora equivale a 0,35 × 60 = 21 minutos. Somando, o trajeto completo leva 24 + 21 = 45 minutos, e, saindo às 7h40, a chegada ocorre às 8h25. A pegadinha é ler as frações de hora como se fossem minutos: tratar 0,4 hora como 40 minutos e 0,35 hora como 35 minutos levaria a um total de 75 minutos e à chegada às 8h55, ou a registros impossíveis como 7h64. Quem ignora a parada responde 8h04, e quem considera apenas a parada, sem o deslocamento, chega a horários como 8h01 ou 8h40.",
  },
  // ---------------- MAT10 ----------------
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: "Um terreno em forma de retângulo, com 30 metros de comprimento por 18 metros de largura, será usado para o plantio de uma horta comunitária em um assentamento visitado pela equipe de coleta. Em um dos cantos do terreno, há uma construção retangular de 12 metros por 8 metros, ocupada por um depósito de ferramentas, onde não será feito plantio algum.\n\nNesse caso, a área do terreno disponível para o plantio é igual a:",
    correct: "444 metros quadrados",
    distractors: ["540 metros quadrados", "96 metros quadrados", "636 metros quadrados", "420 metros quadrados"],
    explanation: "A área total do terreno é 30 × 18 = 540 metros quadrados. A construção ocupa 12 × 8 = 96 metros quadrados, que devem ser retirados da área plantável: 540 − 96 = 444 metros quadrados. A pegadinha é responder 540 metros quadrados, a área do terreno inteiro, ignorando o canto ocupado pelo depósito, ou responder 96 metros quadrados, que é justamente a área excluída, trocando a parte pedida pelo seu complemento. Quem soma as duas áreas, em vez de subtrair, obtém 636 metros quadrados, como se a construção estivesse fora do terreno e acrescentasse superfície ao plantio.",
  },
  // ---------------- MAT10 ----------------
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: "Um produtor pretende cercar um pasto retangular de 45 metros de comprimento por 28 metros de largura, localizado às margens da estrada por onde a equipe de coleta acessa o setor. A cerca será feita com 3 voltas completas de fio ao redor do pasto, mas, no trecho de 4 metros correspondente ao portão de entrada, não haverá fio em nenhuma das voltas.\n\nNesse caso, a quantidade total de fio necessária para cercar o pasto é igual a:",
    correct: "426 metros",
    distractors: ["438 metros", "142 metros", "450 metros", "414 metros"],
    explanation: "O perímetro do pasto é 2 × (45 + 28) = 2 × 73 = 146 metros. Descontando os 4 metros do portão, cada volta de fio mede 146 − 4 = 142 metros. Como são 3 voltas, o total é 3 × 142 = 426 metros de fio. A pegadinha é descontar o portão uma única vez do total, fazendo 3 × 146 − 4 = 434 metros, ou nem descontá-lo, obtendo 3 × 146 = 438 metros, que é o distrator mais atraente. Quem responde 142 metros calculou apenas uma volta de fio, esquecendo as 3 voltas previstas, e 414 metros desconta o portão em dobro em cada volta.",
  },
  // ---------------- MAT11 ----------------
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: "Um reservatório em forma de paralelepípedo, instalado em uma propriedade rural visitada pela equipe de coleta, mede internamente 2,5 metros de comprimento, 1,6 metro de largura e 1,2 metro de altura. Em uma manhã de trabalho, o reservatório estava com água até 3/4 de sua capacidade total, e o produtor pretendia completá-lo com água de um poço artesiano de 38 metros de profundidade.\n\nNesse caso, a quantidade de água necessária para encher completamente o reservatório é igual a:",
    correct: "1.200 litros",
    distractors: ["3.600 litros", "4.800 litros", "1.600 litros", "900 litros"],
    explanation: "O volume total do reservatório é 2,5 × 1,6 × 1,2 = 4,8 metros cúbicos, o que corresponde a 4.800 litros, pois 1 metro cúbico equivale a 1.000 litros. Como ele já está com 3/4 da capacidade, falta 1/4 do total: 4.800 ÷ 4 = 1.200 litros. A pegadinha é responder 3.600 litros, que é a quantidade de água já presente no reservatório, trocando a parte que falta pela parte já ocupada. Quem responde 4.800 litros calculou a capacidade total e ignorou o nível atual, e os demais distratores aplicam frações diferentes sobre o volume, como 1/3 ou 3/16 do total. A profundidade do poço é um dado distrator.",
  },
  // ---------------- MAT11 ----------------
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: "Após a colheita, um produtor armazenou os grãos em um monte em forma de pirâmide de base retangular, medindo 6 metros de comprimento por 4 metros de largura na base e 1,5 metro de altura, em um galpão de uma propriedade do setor de coleta. Os grãos serão ensacados em sacas que comportam, cada uma, 0,04 metro cúbico de grãos, sem perdas no processo de ensacamento.\n\nNesse caso, a quantidade de sacas necessárias para ensacar todos os grãos do monte é igual a:",
    correct: "300 sacas",
    distractors: ["900 sacas", "450 sacas", "150 sacas", "600 sacas"],
    explanation: "O volume de uma pirâmide é um terço do produto da área da base pela altura: (6 × 4 × 1,5) ÷ 3 = 36 ÷ 3 = 12 metros cúbicos de grãos. Dividindo pela capacidade de cada saca, obtém-se 12 ÷ 0,04 = 300 sacas. A pegadinha clássica é esquecer a divisão por 3 na fórmula da pirâmide e calcular o volume como se o monte fosse um paralelepípedo de 36 metros cúbicos, o que triplica o resultado para 900 sacas. Quem divide por 2, confundindo a pirâmide com um prisma triangular, obtém 450 sacas, e quem aplica a divisão por 3 duas vezes chega a apenas 150 sacas, insuficientes para os grãos armazenados.",
  },
  // ---------------- MAT12 ----------------
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: "A tabela a seguir apresenta a produção de mandioca, em toneladas, de três municípios de uma mesma região atendida pela coleta, em dois anos consecutivos. Município Alfa: 480 toneladas no primeiro ano e 552 toneladas no segundo ano. Município Beta: 610 toneladas no primeiro ano e 549 toneladas no segundo ano. Município Gama: 390 toneladas no primeiro ano e 468 toneladas no segundo ano.\n\nDe acordo com os dados apresentados, a produção de mandioca do município Alfa, do primeiro para o segundo ano, apresentou um aumento percentual igual a:",
    correct: "15%",
    distractors: ["13,0%", "10%", "20%", "16%"],
    explanation: "A produção do município Alfa passou de 480 para 552 toneladas, um aumento absoluto de 552 − 480 = 72 toneladas. O aumento percentual é calculado sobre o valor inicial: 72 ÷ 480 = 0,15, ou seja, 15%. A pegadinha de base é dividir o aumento pelo valor final, fazendo 72 ÷ 552 ≈ 13,0%, como se a referência fosse o segundo ano. Quem responde 16% arredonda a taxa para cima sem base no cálculo, e quem usa os dados de outro município, como o Gama, cujo aumento foi de 20%, ou uma média entre os municípios, também se afasta do comando, que pede especificamente a variação do município Alfa entre os dois anos.",
  },
  // ---------------- MAT12 ----------------
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: "A tabela a seguir mostra, para três postos de coleta de um mesmo município, a quantidade de questionários transmitidos em uma semana e, entre eles, a quantidade que apresentou pendência de crítica. Posto P: 450 questionários transmitidos, dos quais 18 com pendência. Posto Q: 420 questionários transmitidos, dos quais 21 com pendência. Posto R: 320 questionários transmitidos, dos quais 16 com pendência.\n\nDe acordo com os dados apresentados, o posto com a menor taxa percentual de pendências e essa taxa são, respectivamente, iguais a:",
    correct: "Posto P; 4%",
    distractors: ["Posto R; 5%", "Posto Q; 5%", "Posto P; 18%", "Posto R; 4%"],
    explanation: "Calcule a taxa de cada posto dividindo as pendências pelo total transmitido. Posto P: 18 ÷ 450 = 0,04, ou 4%. Posto Q: 21 ÷ 420 = 0,05, ou 5%. Posto R: 16 ÷ 320 = 0,05, ou 5%. A menor taxa é a do posto P, com 4%. A pegadinha é comparar apenas as quantidades absolutas de pendências e concluir que o posto R, com 16 pendências, é o melhor, sem considerar que ele também transmitiu menos questionários: em termos percentuais, sua taxa é de 5%, maior que a do posto P. Quem responde 18% confunde a quantidade de pendências do posto P com o seu percentual, trocando a unidade da informação lida na tabela.",
  },
  // ---------------- MAT13 ----------------
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: "Um gráfico de linhas apresenta a quantidade de entrevistas concluídas por uma equipe de coleta ao longo de quatro semanas de trabalho em um setor rural. Os valores lidos nos pontos do gráfico são: primeira semana, 640 entrevistas; segunda semana, 800 entrevistas; terceira semana, 680 entrevistas; quarta semana, 850 entrevistas. A meta semanal da equipe era de 900 entrevistas.\n\nDe acordo com os dados apresentados, da segunda para a terceira semana, a quantidade de entrevistas concluídas apresentou uma queda percentual igual a:",
    correct: "15%",
    distractors: ["17,6%", "12%", "20%", "25%"],
    explanation: "Da segunda para a terceira semana, as entrevistas caíram de 800 para 680, uma redução absoluta de 800 − 680 = 120 entrevistas. A queda percentual é calculada sobre o valor de partida, o da segunda semana: 120 ÷ 800 = 0,15, ou seja, 15%. A pegadinha de base é dividir a queda pelo valor final, fazendo 120 ÷ 680 ≈ 17,6%, como se a referência fosse a terceira semana. Quem responde 20% divide a queda por 600, base que não aparece no gráfico, e quem compara a terceira semana com a meta de 900 entrevistas, dado distrator do enunciado, obtém percentuais que não correspondem à variação pedida entre as duas semanas indicadas.",
  },
  // ---------------- MAT13 ----------------
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: "Um gráfico de linhas mostra o volume de água armazenado, em milhares de litros, em um reservatório comunitário ao longo de cinco dias de uma semana de coleta. Os valores lidos nos pontos do gráfico são: segunda-feira, 120; terça-feira, 150; quarta-feira, 135; quinta-feira, 180; sexta-feira, 162. A capacidade máxima do reservatório é de 250 milhares de litros.\n\nDe acordo com os dados apresentados, o maior aumento do volume armazenado entre dois dias consecutivos ocorreu:",
    correct: "da quarta-feira para a quinta-feira, com aumento de 45 mil litros.",
    distractors: ["da segunda-feira para a terça-feira, com aumento de 30 mil litros.", "da quarta-feira para a quinta-feira, com aumento de 33,3 mil litros.", "da segunda-feira para a quinta-feira, com aumento de 60 mil litros.", "da quinta-feira para a sexta-feira, com aumento de 18 mil litros."],
    explanation: "Calcule as variações entre dias consecutivos: de segunda para terça, +30 mil litros; de terça para quarta, −15 mil litros; de quarta para quinta, 180 − 135 = +45 mil litros; de quinta para sexta, −18 mil litros. O maior aumento entre dias consecutivos é o de quarta para quinta, de 45 mil litros. A pegadinha é responder 33,3 mil litros, que é o aumento percentual daquele trecho (45 ÷ 135 ≈ 33,3%), trocando a unidade pedida. Quem compara segunda com quinta, obtendo 60 mil litros, ignora a exigência de dias consecutivos, e quem aponta a quinta para a sexta confunde uma queda de 18 mil litros com aumento. A capacidade máxima é um dado distrator.",
  },
  // ---------------- MAT14 ----------------
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: "Em um mapa de um setor censitário rural desenhado na escala 1:30.000, a distância em linha reta entre o posto de coleta e a sede de um estabelecimento, medida com a régua sobre o papel, é de 7 centímetros. Como não há estrada direta entre os dois pontos, o recenseador precisa seguir por um caminho de terra cujo comprimento real é 40% maior que a distância em linha reta entre eles.\n\nNesse caso, o comprimento real do caminho de terra percorrido pelo recenseador é igual a:",
    correct: "2,94 quilômetros",
    distractors: ["2,10 quilômetros", "9,80 quilômetros", "0,84 quilômetro", "2,50 quilômetros"],
    explanation: "Na escala 1:30.000, cada centímetro do mapa corresponde a 30.000 centímetros reais, ou seja, 300 metros. A distância em linha reta é, portanto, 7 × 300 = 2.100 metros, ou 2,10 quilômetros. Como o caminho de terra é 40% maior, seu comprimento é 2,10 × 1,40 = 2,94 quilômetros. A pegadinha é parar na distância em linha reta e responder 2,10 quilômetros, ignorando o acréscimo do caminho real, ou somar 40% como se fossem 0,40 quilômetro, chegando a 2,50 quilômetros. Quem entrega apenas o acréscimo, 0,84 quilômetro, esquece de somá-lo à distância de referência, e 9,80 quilômetros resulta de aplicar o percentual sobre uma base errada.",
  },
  // ---------------- MAT14 ----------------
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: "Em um croqui quadriculado de um povoado rural, as ruas formam uma grade regular e cada quadrícula representa um quadrado de 200 metros de lado no terreno. A casa de uma família a ser entrevistada está localizada em um cruzamento da grade, e o posto de coleta está em outro cruzamento, deslocado de 5 quadrículas para leste e de 3 quadrículas para o norte em relação à casa. O recenseador só pode se deslocar pelas ruas do povoado, seguindo as linhas da grade.\n\nNesse caso, o comprimento do menor caminho pelas ruas, entre a casa da família e o posto de coleta, é igual a:",
    correct: "1,6 quilômetro",
    distractors: ["1,17 quilômetro", "1,0 quilômetro", "0,6 quilômetro", "8,0 quilômetros"],
    explanation: "Seguindo as ruas da grade, o recenseador precisa percorrer 5 quadrículas no sentido leste-oeste e 3 quadrículas no sentido norte-sul, em qualquer ordem, totalizando 5 + 3 = 8 quadrículas. Como cada quadrícula vale 200 metros, o caminho mede 8 × 200 = 1.600 metros, ou 1,6 quilômetro. A pegadinha é calcular a distância em linha reta entre os cruzamentos, pela hipotenusa de catetos 5 e 3, que vale aproximadamente 5,83 quadrículas, ou 1,17 quilômetro: esse trajeto cortaria as quadras por dentro, o que o enunciado proíbe ao restringir o deslocamento às ruas. Quem considera só um dos deslocamentos responde 1,0 ou 0,6 quilômetro, e 8,0 quilômetros entrega o número de quadrículas como se fosse a distância, sem aplicar a escala da grade.",
  },
];

const counters = new Map<string, number>();

export const IBGE_CES2_MATEMATICA: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces2-mat${topicNumber}-${String(next).padStart(2, '0')}`,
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
