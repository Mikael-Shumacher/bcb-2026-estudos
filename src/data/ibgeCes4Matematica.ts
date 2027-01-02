import type { Question } from '../types';
import { buildIbgeCes4Questions, type IbgeCes4Seed as Seed } from './ibgeCes4Seed';
import {
  MAT1, MAT2, MAT3, MAT4, MAT5, MAT6, MAT7, MAT8, MAT9, MAT10,
  MAT11, MAT12, MAT13, MAT14,
} from './ibgeSeedShared';

/**
 * Lote 4 autoral no padrão Cesgranrio — Matemática do IBGE Recenseador:
 * 56 questões, 4 por tópico nos 14 do edital, dificuldade mista com
 * peso difícil. Cálculo embrulhado em situação de campo, com dado
 * distrator de base/unidade quando a banca costuma cobrar; tabelas e
 * gráficos descritos em linhas próprias com marcador em negrito.
 * Todas as contas foram conferidas por script antes do registro.
 */

const SEEDS: Seed[] = [
  // ---------------- MAT1 — Números naturais ----------------
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1, difficulty: 'facil',
    statement: 'O posto censitário recebeu 180 formulários de controle para distribuir em pacotes com a mesma quantidade, sem sobrar nenhum formulário fora dos pacotes. A equipe quer pacotes nem muito grandes nem muito pequenos para levar nos ramais.\n\nA quantidade de formulários por pacote que permite essa divisão exata é:',
    correct: '9 formulários',
    distractors: ['7 formulários', '8 formulários', '11 formulários', '14 formulários'],
    explanation: 'Dividir sem sobra é procurar um divisor de 180.\n\n— <b>Teste:</b> 180 ÷ 9 = 20 pacotes exatos.\n— <b>Demais opções:</b> 180 ÷ 7, ÷ 8, ÷ 11 e ÷ 14 deixam resto.\n\nA pegadinha é escolher pelo tamanho “razoável” do pacote sem testar a divisibilidade: em questão de múltiplos e divisores, quem decide é o resto zero.',
  },
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1, difficulty: 'medio',
    statement: 'Duas equipes de apoio revisitam povoados de um município em ritmos diferentes: a primeira passa a cada 6 dias e a segunda, a cada 8 dias. Hoje, as duas equipes estiveram juntas no mesmo povoado para uma reunião de alinhamento.\n\nNesse caso, as duas equipes voltarão a coincidir nesse povoado daqui a:',
    correct: '24 dias',
    distractors: ['14 dias', '16 dias', '32 dias', '48 dias'],
    explanation: 'Coincidência de ritmos é mínimo múltiplo comum.\n\n— <b>Múltiplos de 6:</b> 6, 12, 18, <b>24</b>.\n— <b>Múltiplos de 8:</b> 8, 16, <b>24</b>.\n\nO MMC de 6 e 8 é 24 dias. A pegadinha é somar os ritmos (14) ou multiplicar direto (48), sem perceber que 24 já é múltiplo dos dois.',
  },
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1, difficulty: 'dificil',
    statement: 'Para cercar um canteiro de mudas, um produtor tem duas cordas, uma de 84 metros e outra de 126 metros. Ele quer cortar as duas em pedaços de mesmo comprimento, o maior possível, sem desperdiçar corda, para amarrar as estacas do canteiro.\n\nNesse caso, o comprimento de cada pedaço será de:',
    correct: '42 metros',
    distractors: ['14 metros', '18 metros', '21 metros', '63 metros'],
    explanation: 'Maior pedaço igual que divide as duas cordas sem sobra é o máximo divisor comum.\n\n— <b>Divisores comuns de 84 e 126:</b> 1, 2, 3, 6, 7, 14, 21 e <b>42</b>.\n— <b>Conferência:</b> 84 ÷ 42 = 2 pedaços; 126 ÷ 42 = 3 pedaços.\n\nA pegadinha é parar num divisor comum menor, como 21, ou usar a metade da maior corda, 63, que não divide os 84 metros.',
  },
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1, difficulty: 'medio',
    statement: 'Para uma feira de sementes, uma associação separou 3 caixas com 24 pacotes cada uma e mais 2 conjuntos avulsos com 15 pacotes cada um para completar a banca. Durante a manhã, foram distribuídos 47 pacotes aos visitantes que passaram pelo local.\n\nNesse caso, a quantidade de pacotes que restou na banca é igual a:',
    correct: '55 pacotes',
    distractors: ['38 pacotes', '62 pacotes', '72 pacotes', '102 pacotes'],
    explanation: 'Respeite a ordem das operações: multiplicações antes da soma e da subtração.\n\n— <b>Total inicial:</b> 3 × 24 + 2 × 15 = 72 + 30 = 102 pacotes.\n— <b>Restante:</b> 102 − 47 = <b>55 pacotes</b>.\n\nA pegadinha é somar 3 + 24 e 2 + 15 antes de multiplicar, ou responder o total inicial, 102, esquecendo a distribuição da manhã.',
  },

  // ---------------- MAT2 — Problemas com números naturais ----------------
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2, difficulty: 'facil',
    statement: 'Num mutirão de atualização de endereços, 7 equipes de campo visitaram, cada uma, 13 unidades de produção ao longo do dia. Ao fim do expediente, o supervisor somou o trabalho de todas as equipes para o relatório do posto.\n\nNesse caso, o total de unidades visitadas no dia foi de:',
    correct: '91 unidades',
    distractors: ['84 unidades', '98 unidades', '104 unidades', '20 unidades'],
    explanation: 'Grupos iguais pedem multiplicação.\n\n— <b>Conta:</b> 7 × 13 = <b>91 unidades</b>.\n\nA pegadinha é somar 7 + 13 = 20, tratando equipes e unidades como se fossem a mesma grandeza, ou errar a tabuada do 13 por um grupo a mais ou a menos.',
  },
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2, difficulty: 'medio',
    statement: 'A lista prévia do setor A traz 248 endereços a confirmar, enquanto a do setor B traz 176 endereços. Os dois setores têm a mesma extensão aproximada, mas o setor A concentra mais povoados ao longo da estrada principal.\n\nNesse caso, a lista do setor A tem, em relação à do setor B:',
    correct: '72 endereços a mais',
    distractors: ['62 endereços a mais', '424 endereços a mais', '72 endereços a menos', '128 endereços a mais'],
    explanation: 'Comparação entre duas quantidades pede diferença.\n\n— <b>Conta:</b> 248 − 176 = <b>72 endereços a mais</b> no setor A.\n\nA pegadinha é somar as listas e responder 424, que é o total dos dois setores, não a diferença pedida no comando.',
  },
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2, difficulty: 'dificil',
    statement: 'Uma equipe tem a meta de visitar 325 unidades em 5 dias de trabalho, dividindo o restante igualmente entre os dias que faltam. Nos dois primeiros dias, já foram visitadas 145 unidades, e restam 3 dias de campo até o fechamento do setor.\n\nNesse caso, para cumprir a meta, a equipe precisará visitar, em cada um dos dias restantes:',
    correct: '60 unidades',
    distractors: ['36 unidades', '48 unidades', '65 unidades', '90 unidades'],
    explanation: 'Primeiro ache o que falta; depois divida pelos dias restantes, não pelo total de dias.\n\n— <b>Falta:</b> 325 − 145 = 180 unidades.\n— <b>Por dia:</b> 180 ÷ 3 = <b>60 unidades</b>.\n\nA pegadinha é dividir o restante por 5 dias (36) ou a meta inteira por 5 (65), ignorando o que já foi feito e o que realmente falta.',
  },
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2, difficulty: 'dificil',
    statement: 'Uma cooperativa precisa transportar 257 caixas de mudas da sede até os povoados atendidos. O caminhão disponível carrega, no máximo, 24 caixas por viagem, e nenhuma caixa pode ficar para a semana seguinte.\n\nNesse caso, o número mínimo de viagens do caminhão será de:',
    correct: '11 viagens',
    distractors: ['10 viagens', '12 viagens', '24 viagens', '257 viagens'],
    explanation: 'Divisão com resto em problema de transporte arredonda para cima, porque a sobra também precisa viajar.\n\n— <b>Conta:</b> 257 ÷ 24 = 10 viagens completas, com resto de 17 caixas.\n— <b>Total:</b> 10 + 1 = <b>11 viagens</b>.\n\nA pegadinha é responder 10, o quociente da divisão, deixando 17 caixas para trás justamente quando o enunciado diz que nenhuma pode ficar.',
  },

  // ---------------- MAT3 — Números inteiros ----------------
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3, difficulty: 'facil',
    statement: 'O controle de estoque de um armazém comunitário registrou saldo de −12 sacos de sementes, porque parte do estoque havia sido emprestada a famílias do povoado. Na semana seguinte, chegaram 20 sacos de uma nova remessa do programa municipal.\n\nNesse caso, o novo saldo do armazém passou a ser de:',
    correct: '8 sacos',
    distractors: ['−8 sacos', '32 sacos', '−32 sacos', '12 sacos'],
    explanation: 'Somar inteiro negativo com positivo é avançar na reta numérica a partir do −12.\n\n— <b>Conta:</b> −12 + 20 = <b>8</b>.\n\nA pegadinha é somar os valores absolutos e responder 32, ou manter o sinal negativo por hábito. Quem é maior em valor absoluto, o 20, define o sinal do resultado.',
  },
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3, difficulty: 'medio',
    statement: 'A régua de medição de um rio marcava −3 centímetros em relação ao nível de referência no início da semana. Com as chuvas, o nível subiu 7 centímetros e, dois dias depois, baixou 5 centímetros com a estiagem.\n\nNesse caso, a marca final do rio, em relação ao nível de referência, foi de:',
    correct: '−1 centímetro',
    distractors: ['1 centímetro', '−5 centímetros', '9 centímetros', '−15 centímetros'],
    explanation: 'Aplique as variações em sequência sobre a reta numérica.\n\n— <b>Subida:</b> −3 + 7 = 4.\n— <b>Descida:</b> 4 − 5 = <b>−1 centímetro</b>.\n\nA pegadinha é somar todas as variações como positivas ou trocar o sinal no fim: o rio terminou abaixo da referência, ainda que tenha subido no meio da semana.',
  },
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3, difficulty: 'dificil',
    statement: 'Um produtor assumiu 4 parcelas mensais de −35 reais num acerto com a cooperativa e, no mesmo período, recebeu um crédito de 200 reais pela entrega da safra. O extrato da cooperativa registra débitos como valores negativos e créditos como positivos.\n\nNesse caso, o saldo final do produtor no extrato foi de:',
    correct: '60 reais',
    distractors: ['−60 reais', '340 reais', '−340 reais', '165 reais'],
    explanation: 'Multiplicação de inteiro negativo por positivo mantém o sinal negativo.\n\n— <b>Parcelas:</b> 4 × (−35) = −140 reais.\n— <b>Saldo:</b> −140 + 200 = <b>60 reais</b>.\n\nA pegadinha é somar 140 + 200 = 340 ignorando que parcela é débito, ou subtrair o crédito das parcelas e inverter o sinal do saldo.',
  },
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3, difficulty: 'dificil',
    statement: 'Numa madrugada de inverno, as temperaturas mínimas registradas em cinco povoados de um município foram: −2 °C, 0 °C, −5 °C, 3 °C e −1 °C. A equipe de campo precisava saber a amplitude térmica entre o povoado mais frio e o mais quente daquela madrugada.\n\nNesse caso, a diferença entre a maior e a menor temperatura foi de:',
    correct: '8 °C',
    distractors: ['2 °C', '5 °C', '−8 °C', '3 °C'],
    explanation: 'Na reta dos inteiros, −5 é menor que −2, −1, 0 e 3.\n\n— <b>Menor:</b> −5 °C. <b>Maior:</b> 3 °C.\n— <b>Diferença:</b> 3 − (−5) = 3 + 5 = <b>8 °C</b>.\n\nA pegadinha é achar que −2 é “mais frio” que −5 por estar mais perto do zero no desenho, ou subtrair 5 − 3 e responder 2.',
  },

  // ---------------- MAT4 — Números racionais ----------------
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4, difficulty: 'facil',
    statement: 'De um lote de 200 mudas destinadas a um povoado, 3/5 foram plantadas na primeira semana de trabalho da associação de moradores. O restante ficou no viveiro, aguardando o preparo do terreno definitivo.\n\nNesse caso, a quantidade de mudas plantadas na primeira semana foi de:',
    correct: '120 mudas',
    distractors: ['80 mudas', '60 mudas', '150 mudas', '40 mudas'],
    explanation: 'Fração de uma quantidade: divida pelo denominador e multiplique pelo numerador.\n\n— <b>Conta:</b> 200 ÷ 5 = 40; 40 × 3 = <b>120 mudas</b>.\n\nA pegadinha é responder 80, que é o restante no viveiro (2/5), quando o comando pede o que foi plantado.',
  },
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4, difficulty: 'medio',
    statement: 'Um tanque de irrigação estava cheio no início do dia. Pela manhã, foi usado 1/3 da água do tanque e, à tarde, mais 1/4 da capacidade total, para regar dois canteiros diferentes da horta comunitária.\n\nNesse caso, a fração da capacidade do tanque que restou ao fim do dia foi de:',
    correct: '5/12',
    distractors: ['7/12', '1/2', '2/7', '5/7'],
    explanation: 'Some as frações usadas com denominador comum e subtraia do inteiro.\n\n— <b>Usado:</b> 1/3 + 1/4 = 4/12 + 3/12 = 7/12.\n— <b>Restante:</b> 1 − 7/12 = <b>5/12</b>.\n\nA pegadinha é responder 7/12, o que foi usado, ou somar numeradores e denominadores e chegar a 2/7.',
  },
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4, difficulty: 'dificil',
    statement: 'Um rolo de corda com 7,5 metros será cortado em pedaços iguais de 0,75 metro para amarrar feixes de mudas. O corte é feito sem desperdício, aproveitando o rolo inteiro do início ao fim.\n\nNesse caso, a quantidade de pedaços obtidos será de:',
    correct: '10 pedaços',
    distractors: ['9 pedaços', '11 pedaços', '100 pedaços', '5 pedaços'],
    explanation: 'Divisão de decimais: iguale as casas multiplicando os dois números por 100.\n\n— <b>Conta:</b> 7,5 ÷ 0,75 = 750 ÷ 75 = <b>10 pedaços</b>.\n\nA pegadinha é errar a vírgula e responder 100, ou subtrair os valores em vez de dividir o total pelo tamanho de cada pedaço.',
  },
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4, difficulty: 'dificil',
    statement: 'De uma área de 90 hectares de uma associação, 2/3 são destinados ao cultivo. Dessa parte cultivada, 1/4 foi reservado ao plantio de mandioca, e o restante do cultivo ficou com outras culturas do calendário local.\n\nNesse caso, a área reservada à mandioca é de:',
    correct: '15 hectares',
    distractors: ['22,5 hectares', '30 hectares', '45 hectares', '60 hectares'],
    explanation: 'Fração de fração se resolve em duas etapas, trocando a base a cada passo.\n\n— <b>Cultivo:</b> 2/3 de 90 = 60 hectares.\n— <b>Mandioca:</b> 1/4 de 60 = <b>15 hectares</b>.\n\nA pegadinha é aplicar 1/4 direto sobre os 90 hectares e responder 22,5, esquecendo que o quarto é da parte cultivada, não da área total.',
  },

  // ---------------- MAT5 — Razão, proporção e divisão proporcional ----------------
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5, difficulty: 'facil',
    statement: 'Um prêmio de 50 sacos de sementes será dividido entre duas associações na razão de 2 para 3, proporcionalmente ao número de famílias participantes de cada uma. A associação com mais famílias fica com a maior parte do prêmio.\n\nNesse caso, a maior parte recebida será de:',
    correct: '30 sacos',
    distractors: ['20 sacos', '25 sacos', '15 sacos', '35 sacos'],
    explanation: 'Divisão proporcional: some as partes da razão e ache o valor de cada parte.\n\n— <b>Partes:</b> 2 + 3 = 5; cada parte vale 50 ÷ 5 = 10 sacos.\n— <b>Maior parte:</b> 3 × 10 = <b>30 sacos</b>.\n\nA pegadinha é dividir ao meio, 25 para cada uma, ignorando a razão, ou responder a menor parte, 20.',
  },
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5, difficulty: 'medio',
    statement: 'Para preparar a massa de um galpão comunitário, a receita indica areia e cimento na razão de 3 para 2. A equipe comprou, ao todo, 40 sacos dos dois materiais, já respeitando a proporção da receita.\n\nNesse caso, a quantidade de sacos de areia comprada foi de:',
    correct: '24 sacos',
    distractors: ['16 sacos', '20 sacos', '30 sacos', '12 sacos'],
    explanation: 'A razão 3:2 divide o total em 5 partes iguais.\n\n— <b>Cada parte:</b> 40 ÷ 5 = 8 sacos.\n— <b>Areia:</b> 3 × 8 = <b>24 sacos</b> (e 16 de cimento).\n\nA pegadinha é responder 16, a parte do cimento, ou dividir 40 ao meio como se a receita fosse de partes iguais.',
  },
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5, difficulty: 'dificil',
    statement: 'Um fundo de 420 reais será repartido entre três equipes de campo proporcionalmente aos números 2, 3 e 7, conforme a extensão dos setores que cada uma cobriu. A equipe do setor mais extenso recebe a maior parcela do fundo.\n\nNesse caso, a maior parcela repartida será de:',
    correct: '245 reais',
    distractors: ['140 reais', '105 reais', '210 reais', '70 reais'],
    explanation: 'Some os pesos da divisão proporcional e ache o valor de cada unidade de peso.\n\n— <b>Pesos:</b> 2 + 3 + 7 = 12; cada unidade vale 420 ÷ 12 = 35 reais.\n— <b>Maior parcela:</b> 7 × 35 = <b>245 reais</b>.\n\nA pegadinha é dividir 420 por 3 equipes e responder 140, tratando como iguais parcelas que a proporção manda diferenciar.',
  },
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5, difficulty: 'dificil',
    statement: 'As produções de dois talhões estão na razão de 5 para 3. Sabendo que o talhão maior produziu 24 sacas a mais que o menor, o técnico quer descobrir a produção de cada um para fechar o relatório da associação.\n\nNesse caso, a produção do talhão maior foi de:',
    correct: '60 sacas',
    distractors: ['36 sacas', '40 sacas', '48 sacas', '96 sacas'],
    explanation: 'Na razão 5:3, a diferença corresponde a 2 partes.\n\n— <b>Cada parte:</b> 24 ÷ (5 − 3) = 12 sacas.\n— <b>Talhão maior:</b> 5 × 12 = <b>60 sacas</b> (e o menor, 36).\n\nA pegadinha é tratar 24 como o total e repartir, ou responder 36, que é a produção do talhão menor.',
  },

  // ---------------- MAT6 — Regra de três ----------------
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6, difficulty: 'facil',
    statement: 'Mantendo o mesmo ritmo de trabalho, uma equipe visitou 45 unidades em 5 dias de campo num setor de ramais curtos. O supervisor quer estimar quantas unidades a equipe visitará em 8 dias, se o ritmo se mantiver.\n\nNesse caso, a estimativa para os 8 dias é de:',
    correct: '72 unidades',
    distractors: ['48 unidades', '56 unidades', '64 unidades', '90 unidades'],
    explanation: 'Grandezas diretamente proporcionais: mais dias, mais visitas no mesmo ritmo.\n\n— <b>Ritmo:</b> 45 ÷ 5 = 9 unidades por dia.\n— <b>Em 8 dias:</b> 9 × 8 = <b>72 unidades</b>.\n\nA pegadinha é somar 45 + 3 dias a mais e responder 48, tratando proporção como adição.',
  },
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6, difficulty: 'medio',
    statement: 'Para cercar um viveiro de mudas, 6 trabalhadores levam 10 dias, trabalhando no mesmo ritmo. A associação conseguiu reunir 15 trabalhadores para executar o mesmo serviço, sem mudar a forma de trabalho.\n\nNesse caso, o tempo necessário para cercar o viveiro será de:',
    correct: '4 dias',
    distractors: ['25 dias', '6 dias', '9 dias', '15 dias'],
    explanation: 'Mais trabalhadores, menos dias: grandezas inversamente proporcionais.\n\n— <b>Trabalho total:</b> 6 × 10 = 60 dias de um trabalhador.\n— <b>Com 15:</b> 60 ÷ 15 = <b>4 dias</b>.\n\nA pegadinha é montar a regra de três como direta e responder 25 dias, como se mais gente demorasse mais.',
  },
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6, difficulty: 'dificil',
    statement: 'Numa casa de farinha, 3 máquinas trabalhando por 5 horas processam 900 quilos de mandioca. Para atender uma encomenda maior, serão usadas 5 máquinas por 4 horas, todas com o mesmo rendimento das primeiras.\n\nNesse caso, a quantidade processada será de:',
    correct: '1.200 quilos',
    distractors: ['900 quilos', '1.080 quilos', '1.500 quilos', '720 quilos'],
    explanation: 'Regra de três composta: ache a produção por máquina em cada hora.\n\n— <b>Rendimento:</b> 900 ÷ (3 × 5) = 60 quilos por máquina-hora.\n— <b>Novo arranjo:</b> 5 × 4 × 60 = <b>1.200 quilos</b>.\n\nA pegadinha é considerar só as máquinas a mais e responder 1.500, esquecendo que o tempo caiu de 5 para 4 horas.',
  },
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6, difficulty: 'dificil',
    statement: 'O combustível guardado num tanque abastece 20 geradores de uma comunidade durante 30 dias, mantido o mesmo consumo diário por gerador. Antes do período começar, 5 geradores foram desligados para manutenção prolongada.\n\nNesse caso, o combustível guardado durará:',
    correct: '40 dias',
    distractors: ['24 dias', '25 dias', '35 dias', '45 dias'],
    explanation: 'Menos geradores ligados, mais dias de combustível: proporção inversa, com o estoque total constante.\n\n— <b>Total:</b> 20 × 30 = 600 consumos diários.\n— <b>Com 15 geradores:</b> 600 ÷ 15 = <b>40 dias</b>.\n\nA pegadinha é somar os 5 geradores desligados aos 30 dias e responder 35, ou montar proporção direta e chegar a 24 dias.',
  },

  // ---------------- MAT7 — Porcentagem ----------------
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7, difficulty: 'facil',
    statement: 'Numa lista prévia com 150 endereços a confirmar, a equipe já confirmou 20% dos registros no primeiro dia de cobertura do setor. O restante será verificado nos dias seguintes do percurso.\n\nNesse caso, a quantidade de endereços já confirmados é de:',
    correct: '30 endereços',
    distractors: ['20 endereços', '120 endereços', '50 endereços', '15 endereços'],
    explanation: 'Porcentagem é fração de denominador 100 aplicada sobre a base.\n\n— <b>Conta:</b> 20% de 150 = 0,20 × 150 = <b>30 endereços</b>.\n\nA pegadinha é responder 20, o número da taxa, ou 120, que é o restante ainda não confirmado.',
  },
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7, difficulty: 'medio',
    statement: 'O preço do saco de adubo numa loja da sede era de 80 reais. Com a chegada da safra, a loja reajustou o preço com aumento de 25% sobre o valor que era praticado antes do reajuste.\n\nNesse caso, o novo preço do saco de adubo passou a ser de:',
    correct: '100 reais',
    distractors: ['105 reais', '60 reais', '20 reais', '125 reais'],
    explanation: 'Aumento percentual incide sobre a base atual, os 80 reais.\n\n— <b>Aumento:</b> 25% de 80 = 20 reais.\n— <b>Novo preço:</b> 80 + 20 = <b>100 reais</b>.\n\nA pegadinha é somar 80 + 25 e responder 105, tratando a taxa como valor em reais, ou responder só o aumento, 20 reais.',
  },
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7, difficulty: 'dificil',
    statement: 'Um equipamento de irrigação custava 200 reais. Primeiro, o preço sofreu aumento de 10% e, no mês seguinte, a loja anunciou desconto de 10% sobre o preço já reajustado, para tentar voltar ao valor original.\n\nNesse caso, o preço final do equipamento ficou em:',
    correct: '198 reais',
    distractors: ['200 reais', '202 reais', '180 reais', '220 reais'],
    explanation: 'Taxas sucessivas incidem sobre bases diferentes; não se cancelam.\n\n— <b>Após aumento:</b> 200 × 1,10 = 220 reais.\n— <b>Após desconto:</b> 220 × 0,90 = <b>198 reais</b>.\n\nA pegadinha é concluir que +10% e −10% voltam aos 200 reais. O desconto incide sobre 220, base maior que a do aumento, e por isso o preço final fica abaixo do inicial.',
  },
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7, difficulty: 'dificil',
    statement: 'Após um desconto de 20% sobre o preço de tabela, um produtor pagou 240 reais por uma bomba de irrigação. Ele quer saber qual era o preço de tabela antes do desconto, para comparar com a loja do município vizinho.\n\nNesse caso, o preço de tabela da bomba era de:',
    correct: '300 reais',
    distractors: ['288 reais', '260 reais', '320 reais', '200 reais'],
    explanation: 'Quem pagou 240 após desconto de 20% pagou 80% do preço de tabela.\n\n— <b>Conta:</b> 240 ÷ 0,80 = <b>300 reais</b>.\n— <b>Conferência:</b> 20% de 300 = 60; 300 − 60 = 240.\n\nA pegadinha é somar 20% sobre os 240 pagos e responder 288: a base do desconto é o preço de tabela, não o valor já descontado.',
  },
  // ---------------- MAT8 — Equações do 1º grau ----------------
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8, difficulty: 'medio',
    statement: 'Uma equipe precisa visitar um total de 43 unidades para fechar o setor. Ao fim do penúltimo dia, ainda faltava um número desconhecido de unidades, somado às 17 já visitadas naquela semana de cobertura.\n\nNesse caso, a quantidade de unidades que ainda faltava visitar era de:',
    correct: '26 unidades',
    distractors: ['60 unidades', '17 unidades', '43 unidades', '16 unidades'],
    explanation: 'Monte a equação: o que já foi feito mais o que falta iguala a meta.\n\n— <b>Equação:</b> x + 17 = 43.\n— <b>Isolando:</b> x = 43 − 17 = <b>26 unidades</b>.\n\nA pegadinha é somar 43 + 17 e responder 60, mudando o termo de lado sem aplicar a operação inversa.',
  },
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8, difficulty: 'dificil',
    statement: 'Três talhões iguais de uma associação, descontados 5 hectares de área de preservação, somam 40 hectares de cultivo efetivo. O técnico precisa saber a área de cada talhão para planejar o plantio da próxima safra.\n\nNesse caso, a área de cada talhão é de:',
    correct: '15 hectares',
    distractors: ['12 hectares', '35 hectares', '45 hectares', '20 hectares'],
    explanation: 'Traduza a situação para uma equação do 1º grau e isole a incógnita.\n\n— <b>Equação:</b> 3x − 5 = 40.\n— <b>Resolução:</b> 3x = 45, logo x = <b>15 hectares</b>.\n\nA pegadinha é subtrair 5 dos 40 antes de dividir, ou dividir 40 por 3 e arredondar. O desconto entra na equação antes de isolar o x.',
  },
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8, difficulty: 'dificil',
    statement: 'Um canteiro retangular tem o comprimento 6 metros maior que a largura. Somando os quatro lados do canteiro, o perímetro mede 52 metros, e o produtor quer comprar tela suficiente para cercar todo o contorno.\n\nNesse caso, o comprimento do canteiro mede:',
    correct: '16 metros',
    distractors: ['10 metros', '13 metros', '22 metros', '26 metros'],
    explanation: 'Chame a largura de x; o comprimento é x + 6.\n\n— <b>Perímetro:</b> 2x + 2(x + 6) = 52, ou seja, 4x + 12 = 52.\n— <b>Resolução:</b> x = 10; comprimento = 10 + 6 = <b>16 metros</b>.\n\nA pegadinha é responder 10, a largura, quando o comando pede o comprimento, ou dividir o perímetro por 2 e parar nos 26.',
  },
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8, difficulty: 'dificil',
    statement: 'Dois povoados vizinhos somam 87 unidades de produção registradas na lista prévia. O povoado maior tem 13 unidades a mais que o menor, e o supervisor quer separar a lista por povoado para distribuir o trabalho.\n\nNesse caso, o povoado maior tem:',
    correct: '50 unidades',
    distractors: ['37 unidades', '44 unidades', '74 unidades', '100 unidades'],
    explanation: 'Sistema simples: soma e diferença dos mesmos dois números.\n\n— <b>Equações:</b> x + y = 87 e x − y = 13.\n— <b>Somando:</b> 2x = 100, logo x = <b>50 unidades</b> (e o menor tem 37).\n\nA pegadinha é responder 37, o povoado menor, ou dividir 87 ao meio e arredondar para 44, ignorando a diferença de 13.',
  },

  // ---------------- MAT9 — Medidas e conversões ----------------
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9, difficulty: 'medio',
    statement: 'A distância entre o posto censitário e a entrada de um povoado é de 2,5 quilômetros pela estrada de terra. Para o relatório de deslocamento, o supervisor pede a distância registrada em metros.\n\nNesse caso, a distância registrada será de:',
    correct: '2.500 metros',
    distractors: ['250 metros', '25.000 metros', '2,5 metros', '25 metros'],
    explanation: 'Cada quilômetro corresponde a 1.000 metros.\n\n— <b>Conta:</b> 2,5 × 1.000 = <b>2.500 metros</b>.\n\nA pegadinha é errar a casa decimal na conversão e responder 250 ou 25.000 metros. Antes de operar, deixe as medidas na mesma unidade.',
  },
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9, difficulty: 'dificil',
    statement: 'Uma cooperativa recebeu 3,2 toneladas de adubo para distribuir em sacos de 40 quilos cada um, sem sobrar adubo fora dos sacos. A distribuição será feita entre as famílias associadas do povoado.\n\nNesse caso, a quantidade de sacos obtidos será de:',
    correct: '80 sacos',
    distractors: ['8 sacos', '800 sacos', '128 sacos', '40 sacos'],
    explanation: 'Converta a massa para a mesma unidade do saco antes de dividir.\n\n— <b>Conversão:</b> 3,2 toneladas = 3.200 quilos.\n— <b>Sacos:</b> 3.200 ÷ 40 = <b>80 sacos</b>.\n\nA pegadinha é dividir 3,2 por 40 sem converter, ou converter para 320 quilos e responder 8 sacos.',
  },
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9, difficulty: 'dificil',
    statement: 'Um talhão de cultivo tem área de 1,5 hectare, conforme o registro da associação. Para comparar com o talhão vizinho, medido em metros quadrados, o técnico precisa expressar essa área na mesma unidade.\n\nNesse caso, a área do talhão corresponde a:',
    correct: '15.000 metros quadrados',
    distractors: ['1.500 metros quadrados', '150.000 metros quadrados', '15 metros quadrados', '150 metros quadrados'],
    explanation: 'Um hectare corresponde a 10.000 metros quadrados.\n\n— <b>Conta:</b> 1,5 × 10.000 = <b>15.000 metros quadrados</b>.\n\nA pegadinha é usar o fator 100, válido para converter metros em centímetros, e responder 150. Em área, cada mudança de unidade quadrada multiplica ou divide por 100, e o hectare já nasce como 10.000 m².',
  },
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9, difficulty: 'dificil',
    statement: 'Um tanque de armazenamento tem capacidade de 2,4 metros cúbicos de água. A equipe quer encher baldes de 20 litros para levar aos canteiros mais distantes da horta comunitária, aproveitando o tanque cheio.\n\nNesse caso, a quantidade de baldes que o tanque cheio permite encher é de:',
    correct: '120 baldes',
    distractors: ['12 baldes', '1.200 baldes', '48 baldes', '24 baldes'],
    explanation: 'Um metro cúbico corresponde a 1.000 litros.\n\n— <b>Conversão:</b> 2,4 m³ = 2.400 litros.\n— <b>Baldes:</b> 2.400 ÷ 20 = <b>120 baldes</b>.\n\nA pegadinha é converter 2,4 m³ como 240 litros e responder 12 baldes, errando a casa decimal da unidade cúbica.',
  },

  // ---------------- MAT10 — Áreas e perímetros ----------------
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10, difficulty: 'medio',
    statement: 'Um canteiro retangular de hortaliças mede 9 metros de comprimento por 6 metros de largura. A associação quer cobrir toda a superfície do canteiro com palha para proteger o solo do sol forte.\n\nNesse caso, a área a ser coberta é de:',
    correct: '54 metros quadrados',
    distractors: ['30 metros quadrados', '15 metros quadrados', '108 metros quadrados', '45 metros quadrados'],
    explanation: 'Área do retângulo é comprimento vezes largura, em unidade quadrada.\n\n— <b>Conta:</b> 9 × 6 = <b>54 metros quadrados</b>.\n\nA pegadinha é responder 30, que é o perímetro do canteiro, quando o comando pede a superfície a cobrir. Área mede superfície; perímetro mede contorno.',
  },
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10, difficulty: 'dificil',
    statement: 'Um terreno em formato de triângulo, usado para plantio de feijão, tem base de 12 metros e altura de 7 metros em relação a essa base. O produtor quer estimar a área plantada para calcular a quantidade de sementes.\n\nNesse caso, a área do terreno é de:',
    correct: '42 metros quadrados',
    distractors: ['84 metros quadrados', '19 metros quadrados', '38 metros quadrados', '24 metros quadrados'],
    explanation: 'Área do triângulo é base vezes altura dividido por 2.\n\n— <b>Conta:</b> 12 × 7 ÷ 2 = 84 ÷ 2 = <b>42 metros quadrados</b>.\n\nA pegadinha é esquecer a divisão por 2 e responder 84, como se o terreno fosse um retângulo inteiro.',
  },
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10, difficulty: 'dificil',
    statement: 'Um curral retangular de 18 metros por 11 metros será cercado em todo o contorno, menos num portão de 3 metros de largura, onde não vai cerca. O produtor quer comprar o arame na medida certa do trecho cercado.\n\nNesse caso, o comprimento de cerca necessário é de:',
    correct: '55 metros',
    distractors: ['58 metros', '61 metros', '29 metros', '198 metros'],
    explanation: 'Calcule o perímetro e desconte o trecho do portão.\n\n— <b>Perímetro:</b> 2 × (18 + 11) = 58 metros.\n— <b>Cerca:</b> 58 − 3 = <b>55 metros</b>.\n\nA pegadinha é responder 58, o perímetro inteiro, esquecendo o portão, ou 198, que é a área do curral em metros quadrados.',
  },
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10, difficulty: 'dificil',
    statement: 'Um quintal em formato de “L” pode ser dividido em dois retângulos: um de 10 metros por 6 metros, onde fica a horta, e outro de 4 metros por 3 metros, onde fica o galinheiro. A família quer calçar toda a superfície do quintal.\n\nNesse caso, a área total do quintal é de:',
    correct: '72 metros quadrados',
    distractors: ['60 metros quadrados', '84 metros quadrados', '46 metros quadrados', '120 metros quadrados'],
    explanation: 'Área composta se calcula somando as áreas das partes.\n\n— <b>Horta:</b> 10 × 6 = 60 metros quadrados.\n— <b>Galinheiro:</b> 4 × 3 = 12 metros quadrados.\n— <b>Total:</b> 60 + 12 = <b>72 metros quadrados</b>.\n\nA pegadinha é responder só a maior parte, 60, ou multiplicar as medidas como se o quintal fosse um retângulo único.',
  },

  // ---------------- MAT11 — Volumes ----------------
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11, difficulty: 'medio',
    statement: 'Uma caixa de armazenamento de sementes, em formato de bloco retangular, mede 3 metros de comprimento, 2 metros de largura e 5 metros de altura interna. O técnico quer saber o volume útil da caixa cheia.\n\nNesse caso, o volume da caixa é de:',
    correct: '30 metros cúbicos',
    distractors: ['10 metros cúbicos', '20 metros cúbicos', '62 metros cúbicos', '15 metros cúbicos'],
    explanation: 'Volume do bloco retangular é o produto das três dimensões, em unidade cúbica.\n\n— <b>Conta:</b> 3 × 2 × 5 = <b>30 metros cúbicos</b>.\n\nA pegadinha é somar as dimensões e responder 10, ou calcular só a área da base, 6, esquecendo a altura. Volume usa unidade cúbica, não quadrada.',
  },
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11, difficulty: 'dificil',
    statement: 'Um tanque retangular de irrigação mede 4 metros de comprimento, 3 metros de largura e 1,5 metro de profundidade. A associação quer saber quantos metros cúbicos de água o tanque comporta quando está cheio até a borda.\n\nNesse caso, a capacidade do tanque é de:',
    correct: '18 metros cúbicos',
    distractors: ['12 metros cúbicos', '8,5 metros cúbicos', '24 metros cúbicos', '36 metros cúbicos'],
    explanation: 'Multiplique as três dimensões, cuidando do decimal da profundidade.\n\n— <b>Base:</b> 4 × 3 = 12 metros quadrados.\n— <b>Volume:</b> 12 × 1,5 = <b>18 metros cúbicos</b>.\n\nA pegadinha é responder 12, a área da base, como se fosse volume, ou somar as medidas e chegar a 8,5.',
  },
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11, difficulty: 'dificil',
    statement: 'Uma caixa d’água retangular tem base de 5 metros por 4 metros e capacidade total de 60 metros cúbicos. O pedreiro precisa conferir a altura interna da caixa antes de fechar a tampa de concreto.\n\nNesse caso, a altura interna da caixa é de:',
    correct: '3 metros',
    distractors: ['12 metros', '20 metros', '15 metros', '2 metros'],
    explanation: 'Volume é área da base vezes altura; isole a altura dividindo.\n\n— <b>Base:</b> 5 × 4 = 20 metros quadrados.\n— <b>Altura:</b> 60 ÷ 20 = <b>3 metros</b>.\n\nA pegadinha é dividir 60 por um lado só da base e responder 12 ou 15 metros, esquecendo que a base é uma área, não um comprimento.',
  },
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11, difficulty: 'dificil',
    statement: 'Uma caixa de isopor para transportar mudas mede, por dentro, 50 centímetros de comprimento, 40 centímetros de largura e 30 centímetros de altura. O técnico quer expressar a capacidade da caixa em litros.\n\nNesse caso, a capacidade da caixa é de:',
    correct: '60 litros',
    distractors: ['6 litros', '600 litros', '120 litros', '24 litros'],
    explanation: 'Calcule o volume em centímetros cúbicos e converta: 1 litro corresponde a 1.000 centímetros cúbicos.\n\n— <b>Volume:</b> 50 × 40 × 30 = 60.000 centímetros cúbicos.\n— <b>Em litros:</b> 60.000 ÷ 1.000 = <b>60 litros</b>.\n\nA pegadinha é errar a conversão e responder 6 ou 600 litros. Em unidade cúbica, cada casa decimal do comprimento vale três casas no volume.',
  },

  // ---------------- MAT12 — Tabelas ----------------
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12, difficulty: 'medio',
    statement: 'O relatório semanal de visitas de uma equipe foi organizado na tabela a seguir:\n— <b>Segunda-feira:</b> 42 unidades visitadas.\n— <b>Terça-feira:</b> 37 unidades visitadas.\n— <b>Quarta-feira:</b> 51 unidades visitadas.\n— <b>Quinta-feira:</b> 44 unidades visitadas.\n\nDe acordo com a tabela, o dia com maior número de visitas foi:',
    correct: 'quarta-feira, com 51 unidades',
    distractors: [
      'segunda-feira, com 42 unidades',
      'quinta-feira, com 44 unidades',
      'terça-feira, com 37 unidades',
      'quarta-feira, com 44 unidades',
    ],
    explanation: 'Leitura de tabela começa por título, linhas e unidade: aqui, unidades visitadas por dia.\n\n— <b>Valores:</b> 42, 37, <b>51</b> e 44.\n— <b>Maior:</b> quarta-feira, com 51 unidades.\n\nA pegadinha é trocar o dia pelo valor do vizinho na tabela — quarta-feira com 44 mistura a linha certa com o número da quinta-feira.',
  },
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12, difficulty: 'dificil',
    statement: 'A produção de uma associação, em sacas, foi registrada no quadro a seguir:\n— <b>Milho:</b> 128 sacas.\n— <b>Feijão:</b> 86 sacas.\n— <b>Mandioca:</b> 154 sacas.\n— <b>Arroz:</b> 97 sacas.\n\nDe acordo com o quadro, a diferença entre a maior e a menor produção registrada é de:',
    correct: '68 sacas',
    distractors: ['41 sacas', '57 sacas', '240 sacas', '465 sacas'],
    explanation: 'Identifique maior e menor valores antes de operar.\n\n— <b>Maior:</b> mandioca, 154 sacas. <b>Menor:</b> feijão, 86 sacas.\n— <b>Diferença:</b> 154 − 86 = <b>68 sacas</b>.\n\nA pegadinha é somar todas as produções e responder 465, o total do quadro, quando o comando pede a diferença entre os extremos.',
  },
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12, difficulty: 'dificil',
    statement: 'As visitas realizadas por uma equipe em quatro semanas de cobertura foram registradas a seguir:\n— <b>Semana 1:</b> 120 visitas.\n— <b>Semana 2:</b> 135 visitas.\n— <b>Semana 3:</b> 105 visitas.\n— <b>Semana 4:</b> 140 visitas.\n\nDe acordo com o registro, a média semanal de visitas da equipe foi de:',
    correct: '125 visitas',
    distractors: ['120 visitas', '500 visitas', '135 visitas', '100 visitas'],
    explanation: 'Média é a soma dos valores dividida pela quantidade de semanas.\n\n— <b>Soma:</b> 120 + 135 + 105 + 140 = 500 visitas.\n— <b>Média:</b> 500 ÷ 4 = <b>125 visitas por semana</b>.\n\nA pegadinha é responder 500, o total do mês, ou escolher a semana do meio da tabela como se fosse a média.',
  },
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12, difficulty: 'dificil',
    statement: 'Num setor com 400 endereços na lista prévia, a situação da atualização ao fim da primeira semana era a seguinte:\n— <b>Confirmados:</b> 260 endereços.\n— <b>Incluídos novos:</b> 40 endereços.\n— <b>Não localizados:</b> 100 endereços.\n\nDe acordo com o quadro, os endereços confirmados correspondem, em relação ao total da lista, a:',
    correct: '65%',
    distractors: ['26%', '40%', '60%', '75%'],
    explanation: 'Percentual é a parte dividida pelo total indicado no comando — a lista de 400 endereços.\n\n— <b>Conta:</b> 260 ÷ 400 = 0,65 = <b>65%</b>.\n\nA pegadinha é usar base errada: somar os incluídos ao total ou dividir por 260. O comando fixa a base: “em relação ao total da lista”.',
  },

  // ---------------- MAT13 — Gráficos ----------------
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13, difficulty: 'medio',
    statement: 'Um gráfico de barras mostra a produção de leite de quatro povoados num mesmo mês, em litros: o povoado A com 300, o B com 450, o C com 380 e o D com 520. As barras partem do zero e usam a mesma escala.\n\nDe acordo com o gráfico, o povoado com maior produção no mês foi:',
    correct: 'o povoado D, com 520 litros',
    distractors: [
      'o povoado B, com 450 litros',
      'o povoado C, com 380 litros',
      'o povoado D, com 450 litros',
      'o povoado A, com 300 litros',
    ],
    explanation: 'Em gráfico de barras, compare as alturas na mesma escala e confira o valor de cada barra.\n\n— <b>Valores:</b> A 300, B 450, C 380 e D <b>520 litros</b>.\n\nA pegadinha é acertar o povoado e errar o valor, trocando o 520 do D pelo 450 do B. Leitura de gráfico é linha e número juntos.',
  },
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13, difficulty: 'dificil',
    statement: 'Um gráfico de linhas acompanha o número de unidades visitadas por uma equipe ao longo de quatro meses: janeiro com 80, fevereiro com 95, março com 90 e abril com 120. A linha sobe e desce entre os meses, terminando no ponto mais alto.\n\nDe acordo com o gráfico, o crescimento total entre janeiro e abril foi de:',
    correct: '40 unidades',
    distractors: ['25 unidades', '30 unidades', '200 unidades', '15 unidades'],
    explanation: 'Crescimento total compara o ponto final com o inicial, ignorando as oscilações do meio.\n\n— <b>Conta:</b> 120 − 80 = <b>40 unidades</b>.\n\nA pegadinha é medir só o último salto, de março a abril (30), ou somar todos os meses. A inclinação mostra tendência, mas o comando pede a variação entre os extremos.',
  },
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13, difficulty: 'dificil',
    statement: 'Num gráfico de barras sobre produção de grãos, o eixo vertical começa em 60, e não em zero. A barra do ano anterior marca 80 e a do ano atual marca 100, mas, visualmente, a segunda barra parece ter o dobro da altura da primeira.\n\nDe acordo com os valores do gráfico, o aumento real da produção foi de:',
    correct: '25%',
    distractors: ['100%', '50%', '20%', '40%'],
    explanation: 'Eixo que não começa em zero exagera a diferença visual; calcule pelos valores.\n\n— <b>Aumento:</b> 100 − 80 = 20.\n— <b>Em relação ao ano anterior:</b> 20 ÷ 80 = 0,25 = <b>25%</b>.\n\nA pegadinha é confiar no olho e responder 100%, o “dobro” que a barra cortada sugere. Em gráfico, verifique sempre onde o eixo começa.',
  },
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13, difficulty: 'dificil',
    statement: 'Um gráfico de setores mostra como 250 unidades de um município se distribuem por atividade: 40% com lavoura, 32% com criação, 18% com horticultura e 10% com outras atividades investigadas.\n\nDe acordo com o gráfico, a quantidade de unidades com lavoura é de:',
    correct: '100 unidades',
    distractors: ['40 unidades', '80 unidades', '125 unidades', '90 unidades'],
    explanation: 'Em gráfico de setores, cada fatia é uma porcentagem do total indicado.\n\n— <b>Conta:</b> 40% de 250 = 0,40 × 250 = <b>100 unidades</b>.\n\nA pegadinha é responder 40, o número da porcentagem, ou aplicar a fatia da criação, 32%, e chegar a 80 unidades.',
  },

  // ---------------- MAT14 — Mapas, croquis e escala ----------------
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14, difficulty: 'medio',
    statement: 'Num mapa de setor desenhado na escala 1:50.000, a distância entre a ponte sobre o rio e a entrada de um povoado mede 4 centímetros com a régua sobre o papel. O recenseador quer estimar essa distância no terreno antes de planejar o percurso.\n\nNesse caso, a distância real em linha reta é de:',
    correct: '2 quilômetros',
    distractors: ['4 quilômetros', '200 metros', '20 quilômetros', '500 metros'],
    explanation: 'Na escala 1:50.000, cada centímetro do mapa vale 50.000 centímetros reais, ou 500 metros.\n\n— <b>Conta:</b> 4 × 500 m = 2.000 m = <b>2 quilômetros</b>.\n\nA pegadinha é usar o atalho “1 cm = 1 km” e responder 4 quilômetros. Escala se lê no mapa, não de memória — e a distância do percurso pela estrada pode ser maior que a linha reta.',
  },
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14, difficulty: 'dificil',
    statement: 'Num croqui de um povoado desenhado na escala 1:25.000, o trecho de estrada entre a capela e o campo de futebol mede 6 centímetros. Um morador afirma que, no terreno, esse trecho tem 6 quilômetros.\n\nNesse caso, a distância real do trecho é de:',
    correct: '1,5 quilômetro',
    distractors: ['6 quilômetros', '15 quilômetros', '150 metros', '2,5 quilômetros'],
    explanation: 'Na escala 1:25.000, 1 centímetro corresponde a 25.000 centímetros reais, ou 250 metros.\n\n— <b>Conta:</b> 6 × 250 m = 1.500 m = <b>1,5 quilômetro</b>.\n\nA pegadinha é repetir o número da régua como se fosse o do terreno. Sem consultar a escala, não se estima distância em mapa nem em croqui.',
  },
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14, difficulty: 'dificil',
    statement: 'Num croqui de planejamento desenhado na escala 1:5.000, um canteiro de mudas aparece como um retângulo de 8 centímetros por 5 centímetros sobre o papel. A associação quer reservar, no terreno, a superfície correspondente ao desenho.\n\nNesse caso, a área real do canteiro, em hectares, é igual a:',
    correct: '10 hectares',
    distractors: ['1 hectare', '13 hectares', '40 hectares', '100 hectares'],
    explanation: 'Converta os lados antes de calcular a área: na escala 1:5.000, 1 centímetro vale 50 metros.\n\n— <b>Lados reais:</b> 8 × 50 = 400 metros; 5 × 50 = 250 metros.\n— <b>Área:</b> 400 × 250 = 100.000 metros quadrados = <b>10 hectares</b>.\n\nA pegadinha é aplicar a escala uma única vez sobre a área do papel. Em área, o fator entra nos dois lados — e 13 seria a soma dos lados do desenho disfarçada de resposta.',
  },
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14, difficulty: 'dificil',
    statement: 'Num croqui orientado com o norte para cima, uma equipe sai do posto, segue para o norte até a capela e, na capela, vira à direita, seguindo em linha reta até o povoado onde fará as entrevistas da tarde.\n\nNesse caso, o trecho final do percurso, da capela ao povoado, segue na direção:',
    correct: 'leste',
    distractors: ['oeste', 'sul', 'norte', 'nordeste'],
    explanation: 'Com o norte para cima no croqui, quem caminha para o norte e vira à direita passa a seguir para o leste.\n\n— <b>Referências:</b> norte acima, sul abaixo, leste à direita e oeste à esquerda de quem olha o mapa.\n\nA pegadinha é confundir a direita de quem caminha com a esquerda do papel. Orientação em croqui se lê pela rosa dos ventos e pelo sentido do deslocamento.',
  },
];

export const IBGE_CES4_MATEMATICA: Question[] = buildIbgeCes4Questions(SEEDS, {
  idPrefix: 'ibge-ces4-mat',
  subjectId: 'rlm',
  correctOffset: 2,
});
