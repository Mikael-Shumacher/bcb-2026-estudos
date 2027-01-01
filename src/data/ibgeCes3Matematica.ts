/**
 * Questões DIFÍCEIS autorais de Matemática estilo Cesgranrio para o IBGE
 * Recenseador (Censo Agro 2027), lote 3: MAT1–MAT14, 3 por tópico = 42
 * questões, todas difficulty 'dificil' (ids ibge-ces3-matNN-01/02/03).
 *
 * Padrão Cesgranrio: enunciado em dois parágrafos (contextualização de
 * campo com dado distrator de base/unidade/período + comando direto
 * separado), 5 alternativas paralelas e distratores gerados por erros
 * clássicos. Cada cálculo foi conferido por script (assert do gabarito,
 * 42/42). Anti-repetição contra todo o banco IBGE de treino e os
 * cadernos exclusivos inéditos por similaridade de Jaccard sobre
 * enunciados normalizados. examInfo.contestId = 'ibge-apm-2026' impede
 * vazamento para outros concursos. Arquivo ainda não integrado ao
 * questionEngine (integração a cargo do coordenador).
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

const MAT1 = 'Números naturais: operações, propriedades, múltiplos e divisores';
const MAT2 = 'Problemas com números naturais';
const MAT3 = 'Números inteiros: operações e propriedades';
const MAT4 = 'Números racionais: frações, decimais e problemas';
const MAT5 = 'Razão, proporção e divisão proporcional';
const MAT6 = 'Regra de três simples e grandezas proporcionais';
const MAT7 = 'Porcentagem';
const MAT8 = 'Equações do 1º grau e problemas';
const MAT9 = 'Medidas e conversões no sistema métrico decimal';
const MAT10 = 'Áreas e perímetros';
const MAT11 = 'Volumes';
const MAT12 = 'Leitura de tabelas e quadros informativos';
const MAT13 = 'Leitura e interpretação de gráficos';
const MAT14 = 'Mapas, croquis, esquemas e representações gráficas';

const SEEDS: Seed[] = [
  // ---------------- MAT1 ----------------
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1,
    statement: 'Três equipes de campo visitam um mesmo povoado em ritmos diferentes: a primeira retorna a cada 12 dias, a segunda, a cada 18 dias, e a terceira, a cada 20 dias. Hoje as três equipes estiveram juntas no povoado, que fica a 34 quilômetros do posto de coleta e reúne 210 famílias cadastradas para acompanhamento.\n\nNesse caso, as três equipes voltarão a estar juntas no povoado, pela primeira vez, daqui a:',
    correct: '180 dias',
    distractors: ['60 dias', '90 dias', '120 dias', '240 dias'],
    explanation: 'O retorno conjunto acontece no menor múltiplo comum dos três intervalos, o MMC(12, 18, 20).\n\n— <b>Fatoração:</b> 12 = 2² × 3; 18 = 2 × 3²; 20 = 2² × 5.\n— <b>MMC:</b> 2² × 3² × 5 = 4 × 9 × 5 = 180 dias.\n\nConfira: 180 é divisível por 12 (15 retornos), por 18 (10 retornos) e por 20 (9 retornos). A pegadinha é tomar um múltiplo comum qualquer, como 360, ou o MMC de apenas dois intervalos — 36, 60 ou 90 dias — esquecendo o terceiro ritmo. Distância do posto e número de famílias são dados distratores.',
  },
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1,
    statement: 'Um supervisor precisa embalar 360 etiquetas de identificação em pacotes todos com a mesma quantidade de etiquetas, sem sobrar nenhuma, para distribuir entre os 14 recenseadores da equipe. Por norma de organização do material, cada pacote deve ter no mínimo 15 e no máximo 30 etiquetas, e ele quer usar pacotes com a maior quantidade permitida dentro desse intervalo.\n\nNesse caso, a quantidade de pacotes formados é igual a:',
    correct: '12 pacotes',
    distractors: ['15 pacotes', '18 pacotes', '24 pacotes', '10 pacotes'],
    explanation: 'A quantidade de etiquetas por pacote precisa ser um divisor de 360 entre 15 e 30. Os divisores de 360 nesse intervalo são 15, 18, 20, 24 e 30.\n\n— <b>Maior quantidade permitida:</b> 30 etiquetas por pacote.\n— <b>Pacotes:</b> 360 ÷ 30 = 12 pacotes.\n\nA pegadinha é responder a quantidade de etiquetas por pacote ou usar um divisor menor: pacotes de 15, 20 ou 24 etiquetas gerariam 24, 18 ou 15 pacotes, descumprindo a exigência da maior quantidade permitida. O número de recenseadores é dado distrator: quem divide 360 por 14 não encontra divisão exata nem atende à norma dos pacotes.',
  },
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1,
    statement: 'Uma cooperativa vai distribuir mudas a produtores de um assentamento em 47 caixas idênticas, cada uma com 99 mudas, e ainda acrescentará 47 mudas avulsas, uma para cada caixa, para compensar perdas no transporte. O assentamento tem 38 famílias, e o caminhão que fará a entrega comporta 5.000 mudas por viagem.\n\nNesse caso, a quantidade total de mudas distribuídas é igual a:',
    correct: '4.700 mudas',
    distractors: ['4.653 mudas', '4.747 mudas', '4.600 mudas', '470 mudas'],
    explanation: 'O total é 47 × 99 + 47. Pela propriedade distributiva, 47 × 99 + 47 × 1 = 47 × (99 + 1) = 47 × 100 = 4.700 mudas.\n\n— <b>Caixas:</b> 47 × 99 = 4.653 mudas.\n— <b>Avulsas:</b> + 47 mudas, totalizando 4.700.\n\nA pegadinha é parar no produto das caixas e responder 4.653, esquecendo as mudas avulsas, ou somar 47 duas vezes e chegar a 4.747. O número de famílias e a capacidade do caminhão são dados distratores de base: a conta pedida é a do total distribuído, não a de viagens nem a de mudas por família.',
  },

  // ---------------- MAT2 ----------------
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: 'Para recuperar a margem de um córrego que atravessa um assentamento, serão plantadas mudas de árvores nativas ao longo de uma faixa reta de 660 metros, em apenas um dos lados do córrego, espaçadas de 30 metros uma da outra, incluindo uma muda no início e outra no fim da faixa. O viveiro do assentamento dispõe de 400 mudas de 12 espécies diferentes para o plantio.\n\nNesse caso, a quantidade de mudas plantadas nessa faixa é igual a:',
    correct: '23 mudas',
    distractors: ['21 mudas', '22 mudas', '24 mudas', '44 mudas'],
    explanation: 'A faixa de 660 metros dividida em intervalos de 30 metros gera 660 ÷ 30 = 22 intervalos. Como há muda no início e no fim, a quantidade de mudas é o número de intervalos mais um.\n\n— <b>Intervalos:</b> 660 ÷ 30 = 22.\n— <b>Mudas:</b> 22 + 1 = 23 mudas.\n\nA pegadinha clássica dos problemas de cerca e de plantio em linha é responder o número de intervalos, 22, esquecendo a muda do extremo final. Quem dobra o resultado, como se fossem os dois lados do córrego, chega a 44 mudas, ignorando que o plantio é em apenas um lado. Estoque do viveiro e número de espécies são dados distratores.',
  },
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: 'Duas equipes de coleta concluíram juntas 312 entrevistas numa semana de trabalho em setores vizinhos. A equipe do setor norte, que tinha 9 recenseadores, realizou 48 entrevistas a mais que a equipe do setor sul, que tinha 7 recenseadores e enfrentou dois dias de chuva forte no período.\n\nDe acordo com esses dados, a quantidade de entrevistas realizadas pela equipe do setor norte é igual a:',
    correct: '180 entrevistas',
    distractors: ['156 entrevistas', '164 entrevistas', '192 entrevistas', '132 entrevistas'],
    explanation: 'Chamando de x as entrevistas da equipe do sul, a do norte fez x + 48, e a soma é 312.\n\n— <b>Equação:</b> x + (x + 48) = 312, ou seja, 2x = 264 e x = 132.\n— <b>Equipe do norte:</b> 132 + 48 = 180 entrevistas.\n\nConfira: 180 + 132 = 312, e a diferença é 48. A pegadinha é dividir o total ao meio e responder 156, ignorando a diferença informada, ou somar a diferença inteira à metade, chegando a 204, ou responder 132, que é o total da equipe do sul. Número de recenseadores e dias de chuva são dados distratores.',
  },
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: 'Um produtor colheu 1.420 quilogramas de feijão e reservou 270 quilogramas para o consumo da família e para as sementes do próximo plantio. O restante será ensacado em sacos com capacidade para 48 quilogramas cada um, todos completamente cheios, podendo o último ficar parcialmente cheio, para ser vendido na feira do município.\n\nNesse caso, a quantidade de sacos necessária para ensacar o feijão destinado à venda é igual a:',
    correct: '24 sacos',
    distractors: ['23 sacos', '25 sacos', '29 sacos', '30 sacos'],
    explanation: 'Primeiro, separe a reserva: 1.420 − 270 = 1.150 quilogramas para a venda. Depois, divida pela capacidade de cada saco.\n\n— <b>Divisão:</b> 1.150 ÷ 48 = 23,95, ou seja, 23 sacos cheios somam 1.104 quilogramas.\n— <b>Resto:</b> 1.150 − 1.104 = 46 quilogramas, que exigem um saco adicional: 24 sacos.\n\nA pegadinha é dupla: truncar a divisão e responder 23, esquecendo o resto, ou ensacar a colheita inteira sem descontar a reserva, chegando a 30 sacos (1.420 ÷ 48 ≈ 29,6, arredondado para cima). Quem arredonda duas vezes responde 25.',
  },

  // ---------------- MAT3 ----------------
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: 'O nível da água de um reservatório comunitário, medido em centímetros em relação a uma marca de referência, sofreu as seguintes variações ao longo de quatro dias de monitoramento: caiu 18 centímetros no primeiro dia, subiu 47 centímetros no segundo, caiu 29 centímetros no terceiro e subiu 12 centímetros no quarto. A capacidade total do reservatório é de 90 mil litros.\n\nDe acordo com essas variações, a variação total do nível da água nos quatro dias foi de:',
    correct: '+12 centímetros',
    distractors: ['−12 centímetros', '+106 centímetros', '+41 centímetros', '−41 centímetros'],
    explanation: 'Some as variações com os sinais: −18 + 47 − 29 + 12.\n\n— <b>Subidas:</b> 47 + 12 = 59 centímetros.\n— <b>Quedas:</b> −18 − 29 = −47 centímetros.\n— <b>Variação total:</b> 59 − 47 = +12 centímetros, ou seja, o nível terminou 12 centímetros acima do inicial.\n\nA pegadinha é somar os módulos das variações e responder 106, como se todas fossem no mesmo sentido, ou trocar o sinal do resultado. Quem soma apenas as três primeiras variações obtém 0 e, ao incluir a última com sinal trocado, chega a −12. A capacidade do reservatório é dado distrator de unidade.',
  },
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: 'Para conferir a consistência de um lote de registros, o sistema de um posto de coleta calcula um índice de conferência a partir de dois códigos internos: multiplica o código −6 pelo código +8 e, do resultado, subtrai o código −15. O lote tem 240 registros, transmitidos em 3 remessas ao longo do dia de trabalho da equipe.\n\nNesse caso, o índice de conferência calculado pelo sistema é igual a:',
    correct: '−33',
    distractors: ['+33', '−63', '+63', '−48'],
    explanation: 'Respeite a ordem das operações e as regras de sinais.\n\n— <b>Produto:</b> (−6) × (+8) = −48, pois sinais diferentes dão resultado negativo.\n— <b>Subtração:</b> −48 − (−15) = −48 + 15 = −33.\n\nA pegadinha é tratar a subtração de um número negativo como soma de negativos, chegando a −63, ou inverter todos os sinais e responder +33. Quem para no produto responde −48, esquecendo a segunda operação. Quantidade de registros e de remessas são dados distratores.',
  },
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: 'Num ponto de monitoramento instalado na margem de um rio, a régua de medição marca valores positivos acima do nível de referência e negativos abaixo dele. Pela manhã, a leitura era de −35 centímetros; à tarde, depois da chuva nas cabeceiras, a leitura passou a +28 centímetros. A régua tem 2 metros de comprimento total e fica a 15 metros da margem.\n\nNesse caso, a elevação do nível do rio entre as duas leituras foi de:',
    correct: '63 centímetros',
    distractors: ['7 centímetros', '−7 centímetros', '−63 centímetros', '35 centímetros'],
    explanation: 'A elevação é a diferença entre a leitura final e a inicial, na reta numérica: +28 − (−35).\n\n— <b>Cálculo:</b> 28 + 35 = 63 centímetros.\n— <b>Na reta:</b> de −35 até 0 são 35 centímetros; de 0 até +28, outros 28; total, 63.\n\nA pegadinha é subtrair os módulos, 35 − 28 = 7, como se as leituras estivessem do mesmo lado do zero, ou entregar o resultado com sinal negativo, confundindo elevação com variação de sinal trocado. Comprimento da régua e distância da margem são dados distratores.',
  },

  // ---------------- MAT4 ----------------
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: 'A caixa d’água de uma escola rural estava completamente cheia no início do dia letivo. No período da manhã, foram consumidos 2/5 da capacidade da caixa; no período da tarde, foi consumido 1/3 da água que ainda restava na caixa. A escola atende a 180 alunos e recebe reposição de água duas vezes por semana.\n\nAo fim do dia, a fração da capacidade da caixa que ainda restava de água era de:',
    correct: '2/5',
    distractors: ['1/5', '4/15', '3/5', '1/3'],
    explanation: 'Trabalhe sempre sobre a base indicada em cada etapa.\n\n— <b>Após a manhã:</b> restou 1 − 2/5 = 3/5 da capacidade.\n— <b>Consumo da tarde:</b> 1/3 de 3/5 = 3/15 = 1/5 da capacidade.\n— <b>Restante final:</b> 3/5 − 1/5 = 2/5 da capacidade.\n\nA pegadinha é aplicar o 1/3 sobre a capacidade total, e não sobre o que restava: quem faz 3/5 − 1/3 obtém 4/15. Quem responde 3/5 parou no fim da manhã, e quem responde 1/5 entregou o consumo da tarde em vez do restante. Número de alunos e frequência de reposição são dados distratores.',
  },
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: 'Numa casa de rações de um povoado da área de coleta, a mesma ração para aves é vendida em duas embalagens: a menor, com 750 gramas, custa R$ 9,60; a maior, com 3,2 quilogramas, custa R$ 36,80. Uma produtora que cria galinhas caipiras quer comparar o preço por quilograma das duas embalagens antes de decidir qual comprar para o mês.\n\nNesse caso, o preço por quilograma da embalagem maior é igual a:',
    correct: 'R$ 11,50',
    distractors: ['R$ 10,50', 'R$ 12,50', 'R$ 12,80', 'R$ 18,40'],
    explanation: 'Divida o preço da embalagem maior pela sua massa em quilogramas: R$ 36,80 ÷ 3,2 = R$ 11,50 por quilograma.\n\n— <b>Conferência:</b> 11,50 × 3,2 = 36,80.\n— <b>Comparação:</b> a embalagem menor sai a 9,60 ÷ 0,75 = R$ 12,80 por quilograma, mais cara por unidade de massa.\n\nA pegadinha é responder R$ 12,80, que é o preço por quilograma da embalagem menor, ou dividir por 2 em vez de 3,2, obtendo R$ 18,40. Converter 750 gramas para 0,75 quilograma é a etapa que separa as duas embalagens na comparação.',
  },
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: 'Um produtor reservou dois talhões para o plantio de hortaliças: um de 5/6 de hectare e outro de 3/8 de hectare. Dessa área total reservada, ele decidiu deixar 1/12 de hectare em pousio para recuperação do solo, plantando o restante com as culturas da estação. A propriedade inteira tem 4 hectares, dos quais 1 hectare é de mata preservada.\n\nNesse caso, a área efetivamente plantada com hortaliças é igual a:',
    correct: '9/8 de hectare',
    distractors: ['7/8 de hectare', '13/12 de hectare', '5/4 de hectare', '1 hectare'],
    explanation: 'Iguale os denominadores para somar e subtrair as frações: o denominador comum de 6, 8 e 12 é 24.\n\n— <b>Conversão:</b> 5/6 = 20/24; 3/8 = 9/24; 1/12 = 2/24.\n— <b>Cálculo:</b> 20/24 + 9/24 − 2/24 = 27/24 = 9/8 de hectare.\n\nA pegadinha é somar numeradores e denominadores separadamente, ou esquecer de descontar o pousio e responder 29/24, ou ainda descontar o pousio duas vezes e chegar a 25/24. Área total da propriedade e mata preservada são dados distratores de base: a conta é só sobre os talhões reservados.',
  },

  // ---------------- MAT5 ----------------
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: 'Uma associação de produtores vai repartir 1.260 quilogramas de sementes entre três comunidades rurais, em partes diretamente proporcionais às áreas de plantio de cada uma: a primeira comunidade plantará 3 hectares, a segunda, 4 hectares, e a terceira, 7 hectares. As três comunidades juntas reúnem 96 famílias e receberão as sementes em sacos de 30 quilogramas.\n\nNesse caso, a diferença entre a maior e a menor quantidade de sementes recebidas pelas comunidades é igual a:',
    correct: '360 quilogramas',
    distractors: ['270 quilogramas', '450 quilogramas', '540 quilogramas', '630 quilogramas'],
    explanation: 'A razão da divisão é 3:4:7, totalizando 3 + 4 + 7 = 14 partes.\n\n— <b>Valor de cada parte:</b> 1.260 ÷ 14 = 90 quilogramas.\n— <b>Comunidades:</b> 3 × 90 = 270; 4 × 90 = 360; 7 × 90 = 630 quilogramas.\n— <b>Diferença pedida:</b> 630 − 270 = 360 quilogramas.\n\nConfira: 270 + 360 + 630 = 1.260. A pegadinha é responder a maior quantidade, 630, ou a menor, 270, em vez da diferença entre elas. Número de famílias e tamanho dos sacos são dados distratores.',
  },
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: 'Para preparar a calda de um pulverizador usado numa horta comunitária, um técnico mistura água e concentrado na razão de 7 para 2, nessa ordem. Ele precisa preparar 45 litros de calda para a aplicação do dia, e o reservatório do pulverizador comporta 60 litros no total.\n\nNesse caso, a quantidade de concentrado usada na mistura é igual a:',
    correct: '10 litros',
    distractors: ['9 litros', '12 litros', '14 litros', '35 litros'],
    explanation: 'A razão água:concentrado é 7:2, totalizando 7 + 2 = 9 partes para 45 litros de calda.\n\n— <b>Valor de cada parte:</b> 45 ÷ 9 = 5 litros.\n— <b>Concentrado:</b> 2 × 5 = 10 litros; água: 7 × 5 = 35 litros.\n\nConfira: 35 + 10 = 45, e 35:10 simplifica para 7:2. A pegadinha é inverter a razão e responder 35 litros, que é a quantidade de água, ou dividir o total apenas pelo 7 ou pelo 2 da razão. A capacidade do reservatório é dado distrator de base.',
  },
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: 'Um veículo de apoio à coleta percorreu 156 quilômetros entre o posto censitário e um povoado afastado, em 2 horas e 36 minutos de viagem por estrada de terra, transportando 4 recenseadores e o material da semana. Na volta, o mesmo trajeto foi feito em 3 horas, por causa da chuva.\n\nNesse caso, a velocidade média do veículo no trajeto de ida foi de:',
    correct: '60 quilômetros por hora',
    distractors: ['52 quilômetros por hora', '58 quilômetros por hora', '62 quilômetros por hora', '65 quilômetros por hora'],
    explanation: 'Velocidade média é a razão entre distância e tempo, com o tempo convertido para horas.\n\n— <b>Conversão:</b> 2 horas e 36 minutos = 2 + 36/60 = 2,6 horas.\n— <b>Velocidade:</b> 156 ÷ 2,6 = 60 quilômetros por hora.\n\nConfira: 60 × 2,6 = 156. A pegadinha é tratar 2h36 como 2,36 horas, o que daria aproximadamente 66 quilômetros por hora, ou usar o tempo da volta, 3 horas, obtendo 52 quilômetros por hora. Número de recenseadores e material transportado são dados distratores.',
  },

  // ---------------- MAT6 ----------------
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: 'Uma equipe de 9 trabalhadores, todos com o mesmo ritmo, foi contratada para fazer a colheita de uma área de milho em 20 dias. Antes do início da colheita, o produtor decidiu reforçar a equipe para 15 trabalhadores, mantido o mesmo ritmo individual de trabalho e o mesmo tamanho de área a colher.\n\nNesse caso, o prazo para concluir a colheita com a equipe reforçada é de:',
    correct: '12 dias',
    distractors: ['10 dias', '15 dias', '18 dias', '33 dias'],
    explanation: 'Trabalhadores e prazo são grandezas inversamente proporcionais: mais gente, menos dias, para a mesma colheita.\n\n— <b>Trabalho total:</b> 9 × 20 = 180 dias de um trabalhador.\n— <b>Novo prazo:</b> 180 ÷ 15 = 12 dias.\n\nA pegadinha é montar a regra de três como se fosse direta, multiplicando 20 por 15/9 e respondendo cerca de 33 dias — prazo maior com equipe maior, o que denuncia o erro. Antes da conta, decida o sentido da variação: as grandezas variam em sentidos opostos quando a obra é a mesma.',
  },
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: 'Num posto de coleta, 3 impressoras idênticas, trabalhando 6 horas por dia, imprimem 2.700 etiquetas de identificação de questionários. O posto recebeu mais 2 impressoras iguais às existentes e passará a imprimir durante 4 horas por dia, mantido o mesmo ritmo de produção de cada impressora.\n\nNesse caso, a produção diária de etiquetas do posto passará a ser de:',
    correct: '3.000 etiquetas',
    distractors: ['2.250 etiquetas', '3.750 etiquetas', '4.500 etiquetas', '5.400 etiquetas'],
    explanation: 'A produção é diretamente proporcional ao número de impressoras e às horas trabalhadas.\n\n— <b>Ritmo de cada impressora:</b> 2.700 ÷ (3 × 6) = 150 etiquetas por hora.\n— <b>Nova produção:</b> 5 impressoras × 4 horas × 150 = 3.000 etiquetas por dia.\n\nA pegadinha é considerar só uma das grandezas: quem olha apenas as impressoras, de 3 para 5, responde 4.500 etiquetas, ignorando a redução das horas; quem olha apenas as horas, de 6 para 4, responde 1.800. As duas variações atuam juntas e em sentidos contrários sobre a produção.',
  },
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: 'A ração armazenada num galpão é suficiente para alimentar 24 animais durante 30 dias, mantida a mesma quantidade diária por animal. Antes de começar a usar a ração, o produtor vendeu 6 animais do lote, e o estoque armazenado permaneceu o mesmo, sem nenhuma compra adicional no período.\n\nNesse caso, a ração armazenada será suficiente para alimentar os animais restantes durante:',
    correct: '40 dias',
    distractors: ['24 dias', '36 dias', '38 dias', '45 dias'],
    explanation: 'Animais e duração do estoque são grandezas inversamente proporcionais: menos animais, mais dias de ração.\n\n— <b>Consumo total:</b> 24 × 30 = 720 dias de ração de um animal.\n— <b>Animais restantes:</b> 24 − 6 = 18.\n— <b>Duração:</b> 720 ÷ 18 = 40 dias.\n\nA pegadinha é montar a proporção como direta, respondendo 30 × 18/24 = 22,5 dias, ou apenas somar os animais vendidos aos dias, chegando a 36. Quem esquece de descontar os animais vendidos e divide por 16 obtém 45 dias. Antes da conta, verifique o sentido: o estoque é fixo, logo a duração cresce quando o lote diminui.',
  },

  // ---------------- MAT7 ----------------
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: 'O preço de uma caixa de mudas de café vendido num viveiro da região era de R$ 640,00 no início do ano. Em abril, o preço sofreu um aumento de 25%; em julho, sobre o preço já aumentado, o viveiro concedeu um desconto de 10% para os produtores que comprassem acima de dez caixas.\n\nNesse caso, o preço da caixa de mudas após o desconto de julho passou a ser de:',
    correct: 'R$ 720,00',
    distractors: ['R$ 576,00', 'R$ 640,00', 'R$ 704,00', 'R$ 800,00'],
    explanation: 'Aumento e desconto sucessivos incidem sobre bases diferentes; não se somam nem se cancelam.\n\n— <b>Após o aumento:</b> 640 × 1,25 = R$ 800,00.\n— <b>Após o desconto:</b> 800 × 0,90 = R$ 720,00.\n\nA pegadinha é somar as taxas, +25% − 10% = +15%, e aplicar sobre o preço inicial, obtendo R$ 736,00, ou supor que o preço voltou ao inicial. O desconto de julho é calculado sobre R$ 800,00, base maior que a de janeiro, por isso retira R$ 80,00. Quem responde R$ 800,00 parou na primeira operação.',
  },
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: 'Uma produtora de queijo artesanal vendeu um lote para uma mercearia com desconto de 15% sobre o preço de tabela, recebendo R$ 340,00 pelo lote. Ela quer registrar no caderno de controle qual era o preço de tabela antes do desconto, para comparar com o preço praticado na feira de domingo, onde vende o mesmo queijo a R$ 42,00 o quilograma.\n\nNesse caso, o preço de tabela do lote, antes do desconto, era de:',
    correct: 'R$ 400,00',
    distractors: ['R$ 357,00', 'R$ 380,00', 'R$ 391,00', 'R$ 425,00'],
    explanation: 'Se o desconto foi de 15%, o valor recebido corresponde a 85% do preço de tabela.\n\n— <b>Equação:</b> 0,85 × preço = 340.\n— <b>Preço de tabela:</b> 340 ÷ 0,85 = R$ 400,00.\n\nConfira: 15% de 400 = 60, e 400 − 60 = 340. A pegadinha é somar 15% sobre o valor já descontado, 340 × 1,15 = R$ 391,00, aplicando a taxa sobre a base errada. O preço do quilograma na feira é dado distrator: a conta é sobre o lote e o desconto concedido.',
  },
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: 'A produção de leite de uma propriedade acompanhada pela equipe de coleta passou de 240 litros por dia, no início da estação chuvosa, para 300 litros por dia, dois meses depois, com a melhora das pastagens. No mesmo período, o preço do litro pago pelo laticínio subiu de R$ 2,10 para R$ 2,31.\n\nNesse caso, o aumento percentual da produção diária de leite foi de:',
    correct: '25%',
    distractors: ['15%', '20%', '30%', '60%'],
    explanation: 'A variação percentual é calculada sobre o valor inicial, que é a base da comparação.\n\n— <b>Aumento absoluto:</b> 300 − 240 = 60 litros por dia.\n— <b>Aumento percentual:</b> 60 ÷ 240 = 0,25 = 25%.\n\nA pegadinha é dividir o aumento pelo valor final, 60 ÷ 300 = 20%, trocando a base do cálculo, ou responder o aumento absoluto como se fosse percentual, 60%. O preço do litro é dado distrator: ele subiu 10% no período, mas a pergunta é sobre a produção, não sobre a receita.',
  },

  // ---------------- MAT8 ----------------
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: 'Um terreno retangular destinado ao plantio de hortaliças tem o comprimento 14 metros maior que a largura, e o perímetro do terreno mede 116 metros. O produtor pretende cercar o terreno com tela de arame de 1,5 metro de altura, comprada em rolos de 50 metros, e plantar canteiros ocupando toda a área interna.\n\nNesse caso, a área do terreno é igual a:',
    correct: '792 metros quadrados',
    distractors: ['484 metros quadrados', '660 metros quadrados', '720 metros quadrados', '1.056 metros quadrados'],
    explanation: 'Chame a largura de x; o comprimento é x + 14. O perímetro soma os quatro lados.\n\n— <b>Equação:</b> 2x + 2(x + 14) = 116, ou seja, 4x + 28 = 116 e 4x = 88.\n— <b>Lados:</b> largura x = 22 metros; comprimento 22 + 14 = 36 metros.\n— <b>Área:</b> 22 × 36 = 792 metros quadrados.\n\nConfira: 2 × 22 + 2 × 36 = 44 + 72 = 116 metros de perímetro. A pegadinha é responder a área de um quadrado de lado 22, ou multiplicar o perímetro por um dos lados. Altura da tela e tamanho dos rolos são dados distratores para a área pedida.',
  },
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: 'Numa comunidade rural visitada pela equipe de coleta, uma produtora tem hoje o triplo da idade da filha, que a ajuda no trabalho da horta. Há 5 anos, a idade da produtora era o quádruplo da idade da filha. A horta da família ocupa 2 hectares, e a filha concluiu o ensino fundamental no ano passado.\n\nDe acordo com esses dados, a idade atual da produtora é igual a:',
    correct: '45 anos',
    distractors: ['36 anos', '40 anos', '50 anos', '60 anos'],
    explanation: 'Chame a idade atual da filha de x; a da produtora é 3x. Há 5 anos, as duas tinham 5 anos a menos.\n\n— <b>Equação:</b> 3x − 5 = 4(x − 5), ou seja, 3x − 5 = 4x − 20.\n— <b>Solução:</b> x = 15 anos; a produtora tem 3 × 15 = 45 anos.\n\nConfira: há 5 anos, a filha tinha 10 e a produtora, 40, que é o quádruplo de 10. A pegadinha é subtrair os 5 anos de apenas um dos lados da equação, ou responder a idade da filha, 15, ou a da produtora há 5 anos, 40. Área da horta e escolaridade são dados distratores.',
  },
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: 'Uma recenseadora estabeleceu uma meta de entrevistas para a semana de trabalho num setor rural com 14 povoados. Na segunda-feira, ela concluiu um terço da meta; na terça-feira, concluiu um quarto da meta; e, somadas as entrevistas dos dois dias, foram 84 entrevistas concluídas, restando o restante da meta para os demais dias da semana.\n\nNesse caso, a meta total de entrevistas da semana é igual a:',
    correct: '144 entrevistas',
    distractors: ['96 entrevistas', '112 entrevistas', '126 entrevistas', '168 entrevistas'],
    explanation: 'Chame a meta total de x. Os dois dias somam x/3 + x/4 = 84.\n\n— <b>Denominador comum:</b> 4x/12 + 3x/12 = 7x/12 = 84.\n— <b>Solução:</b> x = 84 × 12 ÷ 7 = 144 entrevistas.\n\nConfira: um terço de 144 é 48; um quarto é 36; 48 + 36 = 84. A pegadinha é somar as frações como 1/3 + 1/4 = 2/7 e dividir 84 por esse resultado, ou tratar 84 como a meta inteira e responder valores menores. O número de povoados do setor é dado distrator.',
  },

  // ---------------- MAT9 ----------------
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: 'Uma produtora de um assentamento acompanhado pela equipe de coleta reservou uma área de 1,45 hectare de sua propriedade para o plantio de café na próxima estação. A propriedade inteira tem 7 hectares, e a área de mata preservada junto ao córrego corresponde a 2,1 hectares do total.\n\nNesse caso, a área reservada para o plantio de café, em metros quadrados, é igual a:',
    correct: '14.500 metros quadrados',
    distractors: ['145 metros quadrados', '1.450 metros quadrados', '14,5 metros quadrados', '145.000 metros quadrados'],
    explanation: 'Um hectare corresponde a 10.000 metros quadrados, que é a área de um quadrado de 100 metros de lado.\n\n— <b>Conversão:</b> 1,45 × 10.000 = 14.500 metros quadrados.\n\nA pegadinha é deslocar a vírgula pelo número errado de casas: multiplicar por 100 gera 145 metros quadrados, como se hectare fosse conversão de comprimento; multiplicar por 1.000 gera 1.450; e por 100.000, 145.000. Em medidas de superfície, cada mudança de unidade multiplica ou divide por 100, e o hectare já nasce como 10.000 metros quadrados. Área total e mata preservada são dados distratores.',
  },
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: 'Uma caixa de transporte de mudas, em forma de paralelepípedo, mede internamente 90 centímetros de comprimento, 60 centímetros de largura e 40 centímetros de altura. A tampa da caixa tem 3 centímetros de espessura, e cada muda transportada ocupa, em média, 2 litros do espaço interno com o torrão de terra.\n\nNesse caso, o volume interno da caixa, em litros, é igual a:',
    correct: '216 litros',
    distractors: ['21,6 litros', '360 litros', '540 litros', '2.160 litros'],
    explanation: 'Multiplique as três dimensões internas, todas na mesma unidade.\n\n— <b>Volume em centímetros cúbicos:</b> 90 × 60 × 40 = 216.000 centímetros cúbicos.\n— <b>Conversão:</b> 1 litro = 1.000 centímetros cúbicos, logo 216.000 ÷ 1.000 = 216 litros.\n\nConfira em metros: 0,9 × 0,6 × 0,4 = 0,216 metro cúbico, e 0,216 × 1.000 = 216 litros. A pegadinha é errar a conversão de volume por uma casa decimal, respondendo 21,6 ou 2.160 litros. Espessura da tampa e espaço por muda são dados distratores para o volume interno.',
  },
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: 'Um veículo de apoio à coleta trafegava por uma rodovia a uma velocidade constante de 90 quilômetros por hora, transportando 4 recenseadores, quando o motorista avistou a placa de entrada do ramal de acesso ao setor, situada a 750 metros adiante. Ele manteve a velocidade constante até o início do ramal, onde reduziu para entrar na estrada de terra.\n\nNesse caso, o tempo que o veículo levou para percorrer os 750 metros até o ramal foi de:',
    correct: '30 segundos',
    distractors: ['12,5 segundos', '25 segundos', '45 segundos', '60 segundos'],
    explanation: 'Converta a velocidade para metros por segundo antes de relacioná-la à distância em metros.\n\n— <b>Conversão:</b> 90 quilômetros por hora = 90.000 metros em 3.600 segundos = 25 metros por segundo.\n— <b>Tempo:</b> 750 ÷ 25 = 30 segundos.\n\nA pegadinha é responder 25 segundos, entregando o valor da velocidade convertida como se fosse o tempo, ou dividir 750 por 90 sem converter as unidades. Para passar de quilômetros por hora a metros por segundo, divide-se por 3,6. Número de recenseadores transportados é dado distrator.',
  },

  // ---------------- MAT10 ----------------
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: 'Um piquete de pastagem em forma de triângulo tem base de 36 metros, altura correspondente de 20 metros e os outros dois lados medindo 26 metros cada um. O produtor pretende cercar todo o contorno do piquete com arame farpado e semear capim ocupando a área interna, deixando apenas um cocho junto à base.\n\nNesse caso, a área do piquete triangular é igual a:',
    correct: '360 metros quadrados',
    distractors: ['88 metros quadrados', '180 metros quadrados', '260 metros quadrados', '720 metros quadrados'],
    explanation: 'A área do triângulo é metade do produto da base pela altura correspondente.\n\n— <b>Cálculo:</b> 36 × 20 ÷ 2 = 720 ÷ 2 = 360 metros quadrados.\n— <b>Perímetro, para conferir:</b> 36 + 26 + 26 = 88 metros.\n\nA pegadinha é responder 88, que é o perímetro, comprimento do contorno, e não a área; ou esquecer de dividir por 2 e responder 720, área do retângulo de mesma base e altura. Os lados de 26 metros servem ao cálculo da cerca, não ao da área, e o cocho é dado distrator, pois a pergunta é pela área do piquete.',
  },
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: 'Um terreno retangular de 32 metros de comprimento por 18 metros de largura será usado para o plantio de uma horta comunitária. Ao redor de todo o terreno, por dentro dele, será deixada uma faixa de 2 metros de largura para circulação e acesso aos canteiros, e o plantio ocupará apenas a área interna restante.\n\nNesse caso, a área efetivamente plantada da horta é igual a:',
    correct: '392 metros quadrados',
    distractors: ['448 metros quadrados', '476 metros quadrados', '504 metros quadrados', '576 metros quadrados'],
    explanation: 'A faixa de circulação desconta 2 metros de cada lado do retângulo interno.\n\n— <b>Dimensões internas:</b> comprimento 32 − 2 − 2 = 28 metros; largura 18 − 2 − 2 = 14 metros.\n— <b>Área plantada:</b> 28 × 14 = 392 metros quadrados.\n\nConfira: a área total é 32 × 18 = 576 metros quadrados, dos quais a faixa ocupa 576 − 392 = 184. A pegadinha é descontar a faixa de um lado só, calculando 30 × 16 = 480, ou de apenas uma dimensão, chegando a 448 (32 × 14) ou 504 (28 × 18). Área mede superfície; o desconto precisa acontecer nos dois sentidos.',
  },
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: 'No pátio de uma escola rural visitada pela equipe de coleta, será construído um canteiro circular de hortaliças com raio de 10 metros, cercado por uma tela ao longo de toda a circunferência. Considere π = 3,14. O pátio da escola tem 60 metros de comprimento e 12 turmas de alunos que cuidarão dos canteiros.\n\nNesse caso, a área ocupada pelo canteiro circular é igual a, aproximadamente:',
    correct: '314 metros quadrados',
    distractors: ['31,4 metros quadrados', '62,8 metros quadrados', '157 metros quadrados', '628 metros quadrados'],
    explanation: 'A área do círculo é π vezes o quadrado do raio.\n\n— <b>Cálculo:</b> 3,14 × 10² = 3,14 × 100 = 314 metros quadrados.\n— <b>Circunferência, para conferir:</b> 2 × 3,14 × 10 = 62,8 metros, que é o comprimento da tela.\n\nA pegadinha é responder 62,8, comprimento da circunferência, no lugar da área, ou usar o diâmetro como raio e quadruplicar o resultado. Área se mede em metros quadrados e cresce com o quadrado do raio; perímetro se mede em metros e cresce linearmente. Dimensões do pátio e número de turmas são dados distratores.',
  },

  // ---------------- MAT11 ----------------
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: 'Um silo de armazenamento de grãos em forma de paralelepípedo, construído sobre uma base de concreto de 30 centímetros de altura numa propriedade rural, mede internamente 4 metros de comprimento, 2,5 metros de largura e 2 metros de altura. A colheita da propriedade foi de 18 toneladas de milho, ensacadas em sacos de 60 quilogramas.\n\nNesse caso, a capacidade total do silo, em litros, é igual a:',
    correct: '20.000 litros',
    distractors: ['2.000 litros', '9.000 litros', '18.000 litros', '25.000 litros'],
    explanation: 'O volume do paralelepípedo é o produto das três dimensões internas.\n\n— <b>Volume:</b> 4 × 2,5 × 2 = 20 metros cúbicos.\n— <b>Conversão:</b> 1 metro cúbico = 1.000 litros, logo 20 × 1.000 = 20.000 litros.\n\nA pegadinha é errar a conversão de volume por uma casa decimal e responder 2.000 litros, ou multiplicar apenas duas dimensões, como se fosse área. Altura da base de concreto, tonelagem da colheita e tamanho dos sacos são dados distratores: volume usa unidades cúbicas, e a base não faz parte da capacidade interna.',
  },
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: 'Uma caixa d’água cilíndrica, instalada sobre uma torre de concreto numa propriedade rural visitada pela equipe de coleta, tem raio interno de 1,5 metro e altura interna de 2 metros. Considere π = 3,14. A propriedade consome, em média, 700 litros de água por dia entre a casa e a criação de animais.\n\nNesse caso, o volume interno da caixa d’água é igual a, aproximadamente:',
    correct: '14,13 metros cúbicos',
    distractors: ['4,71 metros cúbicos', '7,07 metros cúbicos', '9,42 metros cúbicos', '28,26 metros cúbicos'],
    explanation: 'O volume do cilindro é a área da base circular multiplicada pela altura.\n\n— <b>Área da base:</b> 3,14 × 1,5² = 3,14 × 2,25 = 7,065 metros quadrados.\n— <b>Volume:</b> 7,065 × 2 = 14,13 metros cúbicos.\n\nA pegadinha é parar na área da base e responder aproximadamente 7,07, esquecendo a altura, ou esquecer de elevar o raio ao quadrado, calculando 3,14 × 1,5 × 2 = 9,42. Volume usa unidades cúbicas; consumo diário da propriedade é dado distrator para a capacidade da caixa.',
  },
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: 'Após a colheita, um produtor armazenou areia de construção num monte em forma de pirâmide de base quadrada, com lado da base medindo 6 metros e altura de 4 metros, ao lado do galpão onde guarda os implementos. A areia será usada na construção de um novo curral, com 30 metros de cerca ao redor.\n\nNesse caso, o volume do monte de areia é igual a:',
    correct: '48 metros cúbicos',
    distractors: ['24 metros cúbicos', '36 metros cúbicos', '72 metros cúbicos', '144 metros cúbicos'],
    explanation: 'O volume da pirâmide é um terço do produto da área da base pela altura.\n\n— <b>Área da base:</b> 6 × 6 = 36 metros quadrados.\n— <b>Volume:</b> 36 × 4 ÷ 3 = 144 ÷ 3 = 48 metros cúbicos.\n\nA pegadinha é esquecer o terço e responder 144 metros cúbicos, volume do prisma de mesma base e altura, ou dividir por 2 em vez de 3, obtendo 72. Quem responde 36 entregou a área da base como se fosse volume. Comprimento da cerca do curral é dado distrator.',
  },

  // ---------------- MAT12 ----------------
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: 'A tabela a seguir apresenta a produção de ovos, em dúzias por mês, de três granjas de um município da área de coleta, em dois anos consecutivos. Granja A: 150 dúzias em 2025 e 180 dúzias em 2026. Granja B: 90 dúzias em 2025 e 117 dúzias em 2026. Granja C: 240 dúzias em 2025 e 276 dúzias em 2026. O preço da dúzia permaneceu o mesmo nos dois anos.\n\nDe acordo com a tabela, a granja que apresentou o maior crescimento percentual de produção de 2025 para 2026 foi:',
    correct: 'a granja B, com crescimento de 30%.',
    distractors: [
      'a granja A, com crescimento de 30%.',
      'a granja C, com crescimento de 36%.',
      'a granja B, com crescimento de 27%.',
      'a granja C, com crescimento de 15%, o maior entre as três granjas.',
    ],
    explanation: 'Crescimento percentual se calcula sobre a produção do ano inicial, granja por granja.\n\n— <b>Granja A:</b> (180 − 150) ÷ 150 = 30 ÷ 150 = 20%.\n— <b>Granja B:</b> (117 − 90) ÷ 90 = 27 ÷ 90 = 30%.\n— <b>Granja C:</b> (276 − 240) ÷ 240 = 36 ÷ 240 = 15%.\n\nA pegadinha é olhar apenas o aumento absoluto: a granja C cresceu 36 dúzias, mais que as 30 da A e as 27 da B, mas percentualmente foi a que menos cresceu, porque partiu da maior base. Quem responde 27% para a granja B entregou o aumento em dúzias como se fosse percentual.',
  },
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: 'A tabela a seguir mostra, para três postos de coleta de um mesmo município, a quantidade de questionários transmitidos em cada dia de uma semana de trabalho, de segunda a sexta-feira. Posto A: 42, 38, 45, 40 e 35. Posto B: 36, 44, 40, 48 e 42. Posto C: 50, 46, 44, 42 e 38. No sábado, os postos permaneceram fechados para manutenção dos equipamentos.\n\nDe acordo com a tabela, a média diária de questionários transmitidos pelo posto B naquela semana foi de:',
    correct: '42 questionários por dia',
    distractors: ['40 questionários por dia', '41 questionários por dia', '44 questionários por dia', '210 questionários por dia'],
    explanation: 'Some os valores da linha do posto B e divida pelo número de dias da tabela.\n\n— <b>Soma do posto B:</b> 36 + 44 + 40 + 48 + 42 = 210 questionários.\n— <b>Média diária:</b> 210 ÷ 5 = 42 questionários por dia.\n\nA pegadinha é ler a linha errada da tabela: o posto A somou 200, média de 40 por dia, e o posto C somou 220, média de 44. Quem responde 210 entregou o total da semana como se fosse a média diária, e quem inclui o sábado fechado no divisor dilui a média indevidamente. Em tabela, localize linha, coluna e unidade antes de calcular.',
  },
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: 'A tabela a seguir mostra os preços e os estoques de três ferramentas numa loja de material agrícola. Enxadas: preço de R$ 35,00 por unidade e estoque de 80 unidades. Foices: preço de R$ 28,00 por unidade e estoque de 150 unidades. Facões: preço de R$ 42,00 por unidade e estoque de 60 unidades. A loja funciona de segunda a sábado e atende a 510 produtores cadastrados.\n\nDe acordo com a tabela, o valor total do estoque de foices da loja é igual a:',
    correct: 'R$ 4.200,00',
    distractors: ['R$ 2.520,00', 'R$ 2.800,00', 'R$ 4.000,00', 'R$ 8.400,00'],
    explanation: 'O valor do estoque de um produto é o preço unitário multiplicado pela quantidade estocada.\n\n— <b>Foices:</b> R$ 28,00 por unidade × 150 unidades = R$ 4.200,00.\n— <b>Conferência das outras linhas:</b> enxadas, 35 × 80 = R$ 2.800,00; facões, 42 × 60 = R$ 2.520,00.\n\nA pegadinha é ler a linha errada da tabela e responder o valor das enxadas ou dos facões, ou somar estoques de ferramentas diferentes. Repare que a foice, de menor preço unitário, tem o maior valor de estoque por causa da quantidade: preço sozinho não diz o valor estocado. Horário de funcionamento e produtores cadastrados são dados distratores.',
  },

  // ---------------- MAT13 ----------------
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: 'Um gráfico de setores mostra a distribuição das fontes de água utilizadas pelos 1.200 domicílios de uma comunidade rural visitada pela equipe de coleta: rede pública, 45% dos domicílios; poço artesiano, 35%; cisterna, 8%; e rio ou nascente, 12%. O gráfico foi elaborado a partir dos dados do levantamento anterior na comunidade.\n\nDe acordo com o gráfico, a quantidade de domicílios que utilizam cisterna é igual a:',
    correct: '96 domicílios',
    distractors: ['8 domicílios', '144 domicílios', '420 domicílios', '540 domicílios'],
    explanation: 'Em gráfico de setores, cada percentual incide sobre o total representado.\n\n— <b>Cisterna:</b> 8% de 1.200 = 0,08 × 1.200 = 96 domicílios.\n— <b>Conferência:</b> rede, 540; poço, 420; cisterna, 96; rio, 144; soma, 1.200.\n\nA pegadinha é ler o setor errado e responder 540, que corresponde à rede pública, ou 144, do rio ou nascente, ou ainda tratar o percentual como quantidade e responder 8 domicílios. Antes de calcular, confira se os percentuais somam 100%: 45 + 35 + 8 + 12 = 100, o que confirma a base de cálculo.',
  },
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: 'Um gráfico de linhas apresenta a quantidade de entrevistas concluídas por uma equipe de coleta ao longo de cinco semanas de trabalho num setor rural: primeira semana, 80 entrevistas; segunda, 110; terceira, 95; quarta, 140; e quinta, 125. A meta da equipe era concluir 600 entrevistas no período inteiro de coleta no setor.\n\nDe acordo com o gráfico, o maior aumento da quantidade de entrevistas entre duas semanas consecutivas foi de:',
    correct: '45 entrevistas, da terceira para a quarta semana.',
    distractors: [
      '30 entrevistas, da primeira para a segunda semana.',
      '60 entrevistas, da primeira para a quarta semana.',
      '47,4 entrevistas, da terceira para a quarta semana.',
      '15 entrevistas, da quarta para a quinta semana.',
    ],
    explanation: 'Calcule as variações entre semanas consecutivas, respeitando o sinal de cada trecho.\n\n— <b>Primeira para a segunda:</b> +30 entrevistas.\n— <b>Segunda para a terceira:</b> −15 entrevistas.\n— <b>Terceira para a quarta:</b> 140 − 95 = +45 entrevistas, o maior aumento.\n— <b>Quarta para a quinta:</b> −15 entrevistas, que é queda, não aumento.\n\nA pegadinha é comparar semanas não consecutivas, como a primeira e a quarta, obtendo 60 entrevistas, ou entregar o aumento percentual do trecho, 45 ÷ 95 ≈ 47,4%, trocando a unidade pedida. A meta do período é dado distrator: o gráfico mostra entrevistas por semana, não o acumulado.',
  },
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: 'Um gráfico de barras apresenta a colheita diária de ovos, em dúzias, de uma granja ao longo de cinco dias: segunda-feira, 320 dúzias; terça-feira, 380 dúzias; quarta-feira, 350 dúzias; quinta-feira, 410 dúzias; e sexta-feira, 390 dúzias. O eixo vertical do gráfico é marcado de 10 em 10 dúzias, e a coleta dos ovos é feita duas vezes ao dia, pela manhã e à tarde.\n\nDe acordo com o gráfico, a diferença entre a maior e a menor colheita diária registrada no período foi de:',
    correct: '90 dúzias',
    distractors: ['10 dúzias', '30 dúzias', '60 dúzias', '110 dúzias'],
    explanation: 'Identifique o maior e o menor valor das barras e subtraia.\n\n— <b>Maior colheita:</b> 410 dúzias, na quinta-feira.\n— <b>Menor colheita:</b> 320 dúzias, na segunda-feira.\n— <b>Diferença:</b> 410 − 320 = 90 dúzias.\n\nA pegadinha é responder o intervalo do eixo, 10 dúzias, como se fosse a diferença pedida, ou comparar dias vizinhos em vez dos extremos do período. Em gráfico de barras, verifique escala e unidade antes de ler os valores: aqui, cada marca vale 10 dúzias, e os valores já estão expressos nessa unidade. Número de coletas diárias é dado distrator.',
  },

  // ---------------- MAT14 ----------------
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: 'Num croqui de um setor rural, a rosa dos ventos indica o norte para o topo da folha. Partindo do posto de coleta, o recenseador caminhou 3 quilômetros para o norte, por um ramal reto, e depois 4 quilômetros para leste, por outro ramal perpendicular ao primeiro, até chegar à sede de um estabelecimento. No croqui, os dois ramais formam um ângulo reto, e não há atalho desenhado entre a sede e o posto.\n\nConsiderando o croqui e a orientação indicada, a distância em linha reta entre a sede do estabelecimento e o posto de coleta é igual a:',
    correct: '5 quilômetros, na direção sudoeste a partir da sede.',
    distractors: [
      '7 quilômetros, na direção sudoeste a partir da sede.',
      '5 quilômetros, na direção nordeste a partir da sede.',
      '1 quilômetro, na direção sudoeste a partir da sede.',
      '7 quilômetros, na direção nordeste a partir da sede.',
    ],
    explanation: 'Os dois deslocamentos perpendiculares formam os catetos de um triângulo retângulo, e a linha reta entre sede e posto é a hipotenusa.\n\n— <b>Distância:</b> raiz quadrada de 3² + 4² = raiz de 9 + 16 = raiz de 25 = 5 quilômetros.\n— <b>Direção:</b> quem foi para o norte e depois para leste está a nordeste do posto; o retorno em linha reta aponta, portanto, para sudoeste.\n\nA pegadinha é somar os trechos e responder 7 quilômetros, que é o caminho pelos ramais, não a linha reta, ou acertar a distância e inverter a direção do retorno. Em croqui, orientação e escala se leem juntas: a rosa dos ventos define os sentidos, e a geometria do desenho define a distância.',
  },
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: 'Em um croqui quadriculado de um assentamento rural, os ramais formam uma grade regular e cada quadrícula representa um quadrado de 250 metros de lado no terreno. Para ir do posto de coleta até a casa de uma família, o recenseador precisa seguir pelos ramais: 3 quadrículas para leste, 2 para o norte, mais 2 para leste e 1 para o norte, sem cortar caminho por dentro dos lotes.\n\nNesse caso, o comprimento do caminho percorrido pelo recenseador pelos ramais é igual a:',
    correct: '2 quilômetros',
    distractors: ['1,25 quilômetro', '1,5 quilômetro', '2,5 quilômetros', '8 quilômetros'],
    explanation: 'Some os deslocamentos ao longo da grade, em qualquer ordem, e aplique a escala da quadrícula.\n\n— <b>Quadrículas:</b> 3 + 2 + 2 + 1 = 8 quadrículas.\n— <b>Distância:</b> 8 × 250 = 2.000 metros = 2 quilômetros.\n\nA pegadinha é considerar apenas o deslocamento líquido, 5 quadrículas para leste e 3 para o norte, e calcular a linha reta entre os pontos, aproximadamente 1,46 quilômetro: esse trajeto cortaria os lotes por dentro, o que o enunciado proíbe ao restringir o deslocamento aos ramais. Quem entrega 8 quilômetros confundiu o número de quadrículas com a distância.',
  },
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: 'Num mapa desenhado na escala 1:10.000, um talhão de cultivo aparece como um retângulo de 4 centímetros de comprimento por 3 centímetros de largura, medidos com a régua sobre o papel. O talhão fica ao lado de uma estrada vicinal e é irrigado por um canal que passa a 200 metros da sua borda mais próxima.\n\nNesse caso, a área real do talhão, em hectares, é igual a:',
    correct: '12 hectares',
    distractors: ['1,2 hectare', '7 hectares', '14 hectares', '120 hectares'],
    explanation: 'Na escala 1:10.000, cada centímetro do mapa corresponde a 10.000 centímetros reais, ou seja, 100 metros. Converta os lados antes de calcular a área.\n\n— <b>Lados reais:</b> 4 × 100 = 400 metros; 3 × 100 = 300 metros.\n— <b>Área:</b> 400 × 300 = 120.000 metros quadrados = 12 hectares.\n\nA pegadinha é aplicar a escala uma única vez sobre a área do papel, 12 centímetros quadrados, e responder 1,2 hectare: em área, o fator de escala entra ao quadrado, porque os dois lados são convertidos. Quem soma os lados responde 7, perímetro disfarçado. A distância do canal é dado distrator.',
  },
];

const counters = new Map<string, number>();

export const IBGE_CES3_MATEMATICA: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = (index + 2) % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces3-mat${topicNumber}-${String(next).padStart(2, '0')}`,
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
