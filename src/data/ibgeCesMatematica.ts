import { Question } from '../types';

/**
 * Questões DIFÍCEIS autorais de Matemática estilo Cesgranrio para o IBGE
 * Recenseador (Censo Agro 2027): MAT1–MAT14, 2 por tópico = 28 questões,
 * todas difficulty 'dificil'.
 *
 * Padrão Cesgranrio: enunciado em dois parágrafos (contextualização com um
 * dado distrator + comando direto separado), 5 alternativas numéricas
 * paralelas e distratores gerados por erros clássicos. Cenários e
 * raciocínios novos em relação às questões ibge-hard-* e ao restante do
 * banco. examInfo.contestId = 'ibge-apm-2026' impede vazamento para outros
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
    statement: 'Para conferir o material de um posto de coleta, um supervisor contou as etiquetas de identificação guardadas em uma caixa azul com capacidade para 500 unidades. Ao agrupar as etiquetas de 12 em 12, sobraram 7 etiquetas; ao agrupá-las de 18 em 18, também sobraram 7 etiquetas. O supervisor sabe ainda que a quantidade total de etiquetas está entre 340 e 380 unidades.\n\nNesse caso, a quantidade de etiquetas guardadas na caixa é igual a:',
    correct: '367 etiquetas',
    distractors: ['360 etiquetas', '343 etiquetas', '355 etiquetas', '379 etiquetas'],
    explanation: 'Se ao agrupar de 12 em 12 e de 18 em 18 sobram sempre 7, então a quantidade total menos 7 é múltiplo comum de 12 e de 18. O MMC(12, 18) é 36, pois 12 = 2²·3 e 18 = 2·3², logo o total é da forma 36k + 7. Entre 340 e 380, os candidatos são 36 × 9 + 7 = 331 (abaixo do intervalo), 36 × 10 + 7 = 367 e 36 × 11 + 7 = 403 (acima); resta apenas 367. Confira: 367 = 12 × 30 + 7 e 367 = 18 × 20 + 7. O distrator 360 é o múltiplo de 36 dentro do intervalo, de quem esquece de somar o resto 7; 355 e 379 somam ou subtraem 12 ao valor correto, e 343 subtrai 24, como se o passo entre soluções fosse 12 ou 24 em vez do MMC, 36.',
  },
  {
    topicId: 'ibge-rec-mat-01', topicTitle: MAT1,
    statement: 'Um armazém de uma cooperativa vai organizar 180 caixas de sementes em fileiras, todas com a mesma quantidade de caixas, sem sobrar nenhuma. O corredor central do armazém tem 4 metros de largura, e a gerência não aceita nem uma única fileira com todas as caixas nem 180 fileiras de uma caixa só, por razões de circulação.\n\nDe acordo com essas condições, o número de maneiras distintas de escolher a quantidade de fileiras é igual a:',
    correct: '16 maneiras',
    distractors: ['18 maneiras', '12 maneiras', '20 maneiras', '9 maneiras'],
    explanation: 'A quantidade de fileiras precisa ser um divisor de 180, pois as fileiras são iguais e não sobra caixa. Fatorando, 180 = 2² × 3² × 5, e o número de divisores é (2 + 1) × (2 + 1) × (1 + 1) = 18. Os divisores são 1, 2, 3, 4, 5, 6, 9, 10, 12, 15, 18, 20, 30, 36, 45, 60, 90 e 180. Como a gerência exclui os dois extremos (1 fileira e 180 fileiras), restam 18 − 2 = 16 maneiras. O distrator mais atraente é 18, de quem conta todos os divisores e ignora as duas exclusões do enunciado. Já 9 é a quantidade de pares de divisores complementares, e 12 e 20 resultam de fatorações incompletas de 180.',
  },
  // ---------------- MAT2 ----------------
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: 'Ao longo de uma estrada vicinal de 960 metros que dá acesso a vários estabelecimentos agropecuários, serão instaladas placas de sinalização a cada 80 metros, nos dois lados da estrada. A primeira placa de cada lado fica exatamente no início do trecho e a última, exatamente no final. Cada placa custa R$ 45,00 e será fixada em um poste de madeira.\n\nNesse caso, a quantidade total de placas a serem instaladas é igual a:',
    correct: '26 placas',
    distractors: ['24 placas', '25 placas', '28 placas', '13 placas'],
    explanation: 'Em cada lado da estrada, o trecho de 960 metros é dividido em 960 ÷ 80 = 12 intervalos de 80 metros. Como há placa no início e no final, o número de posições em cada lado é um a mais que o número de intervalos: 12 + 1 = 13 placas por lado. Nos dois lados, são 13 × 2 = 26 placas. O distrator mais atraente é 24, de quem multiplica os 12 intervalos pelos 2 lados e esquece as placas das extremidades — é o erro clássico de contagem de postes em cerca. Quem marca 13 contou um lado só; 25 soma a placa inicial de um lado apenas; e 28 acrescenta uma placa extra em cada extremidade dos dois lados.',
  },
  {
    topicId: 'ibge-rec-mat-02', topicTitle: MAT2,
    statement: 'Durante a visita a um estabelecimento agropecuário, o recenseador contou, em um cercado com 6 comedouros, um total de 37 animais, entre galinhas e cabras. Contando as patas de todos esses animais, ele chegou a 104 patas, sem contar as patas dos dois cães que estavam fora do cercado.\n\nDe acordo com esses dados, a quantidade de cabras dentro do cercado é igual a:',
    correct: '15 cabras',
    distractors: ['22 cabras', '13 cabras', '17 cabras', '26 cabras'],
    explanation: 'Se os 37 animais fossem todos galinhas, haveria 37 × 2 = 74 patas. Como foram contadas 104, há 104 − 74 = 30 patas a mais. Cada cabra, no lugar de uma galinha, acrescenta 2 patas (4 em vez de 2), logo o número de cabras é 30 ÷ 2 = 15. Confira: 15 cabras e 22 galinhas somam 37 animais e 15 × 4 + 22 × 2 = 60 + 44 = 104 patas. O distrator mais atraente é 22, que é o número de galinhas: quem resolve o problema mas responde pelo outro animal. Já 26 vem de dividir 104 por 4, como se todos os animais tivessem quatro patas, e 13 e 17 são desvios de contagem em torno do valor correto.',
  },
  // ---------------- MAT3 ----------------
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: 'A conta de uma cooperativa de produtores, aberta há 12 anos, estava com saldo negativo de R$ 320,00 no início do mês. Ao longo do mês, foram depositados R$ 950,00, retirados R$ 1.180,00 e depositados outros R$ 410,00. A tesoureira quer fazer um último depósito para que o saldo final fique positivo em exatamente R$ 500,00.\n\nNesse caso, o valor desse último depósito deve ser igual a:',
    correct: 'R$ 640,00',
    distractors: ['R$ 500,00', 'R$ 360,00', 'R$ 780,00', 'R$ 140,00'],
    explanation: 'Acompanhe o saldo com os sinais: começa em −320; com o depósito de 950, vai a −320 + 950 = +630; com a retirada de 1.180, cai para 630 − 1.180 = −550; com o novo depósito de 410, sobe para −550 + 410 = −140. Ou seja, a conta está negativa em R$ 140,00. Para chegar a +500, é preciso cobrir os 140 negativos e ainda acrescentar 500: 140 + 500 = R$ 640,00. O distrator mais atraente é R$ 500,00, de quem deposita apenas a meta final e esquece que o saldo atual é negativo. Já R$ 140,00 só zera a conta, R$ 360,00 faz 500 − 140 trocando o sinal do saldo, e R$ 780,00 soma o saldo inicial negativo duas vezes.',
  },
  {
    topicId: 'ibge-rec-mat-03', topicTitle: MAT3,
    statement: 'Para validar a digitação de um lote com 48 questionários, o sistema de um posto de coleta calcula um código de conferência a partir da expressão (−3)³ − (−5)² + 4 × (−2), registrada em uma planilha pelo técnico responsável.\n\nO valor correto desse código de conferência é igual a:',
    correct: '−60',
    distractors: ['−44', '−10', '−6', '60'],
    explanation: 'Calcule cada parcela respeitando as regras de sinais das potências: (−3)³ = −27, pois expoente ímpar conserva o sinal da base; (−5)² = +25, pois expoente par torna o resultado positivo; e 4 × (−2) = −8. Substituindo: −27 − 25 + (−8) = −27 − 25 − 8 = −60. O distrator mais atraente é −10, de quem trata (−5)² como −25 e faz −27 − (−25) − 8 = −10, esquecendo que o quadrado de um número negativo é positivo. Quem erra o sinal do cubo, tomando (−3)³ = +27, chega a 27 − 25 − 8 = −6; quem erra o sinal do produto obtém −27 − 25 + 8 = −44; e 60 apenas troca o sinal do resultado final.',
  },
  // ---------------- MAT4 ----------------
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: 'Três caixas d’água idênticas, cada uma com capacidade de 480 litros, abastecem uma horta comunitária atendida por 9 famílias. Em uma manhã de trabalho, os níveis observados eram os seguintes: a primeira caixa estava com 7/12 de sua capacidade, a segunda com 0,58 de sua capacidade e a terceira com 5/8 de sua capacidade.\n\nNesse caso, a diferença, em litros, entre a caixa mais cheia e a caixa menos cheia é igual a:',
    correct: '21,6 litros',
    distractors: ['20,0 litros', '1,6 litro', '19,2 litros', '24,0 litros'],
    explanation: 'Converta cada nível para litros multiplicando pela capacidade de 480 litros. Primeira caixa: 7/12 × 480 = 7 × 40 = 280 litros. Segunda: 0,58 × 480 = 278,4 litros. Terceira: 5/8 × 480 = 5 × 60 = 300 litros. A mais cheia é a terceira (300 litros) e a menos cheia é a segunda (278,4 litros), com diferença de 300 − 278,4 = 21,6 litros. O distrator mais atraente é 20,0 litros, de quem compara apenas as frações 5/8 e 7/12 e supõe que a primeira caixa é a menos cheia, sem converter o decimal 0,58 — na verdade 0,58 é menor que 7/12 ≈ 0,583. Já 1,6 litro é a diferença entre as duas caixas menos cheias, e não entre os extremos pedidos; e 19,2 e 24,0 litros correspondem a arredondar a diferença de 4,5 pontos percentuais entre 62,5% e 58% para 4% ou 5% da capacidade.',
  },
  {
    topicId: 'ibge-rec-mat-04', topicTitle: MAT4,
    statement: 'Um recenseador que carrega uma mochila de 6 kg percorreu, na segunda-feira, 2 3/4 quilômetros entre estabelecimentos de um setor rural e, na terça-feira, percorreu 3 5/6 quilômetros em outro setor, sempre a pé pelas estradas de terra da região.\n\nNesse caso, a distância percorrida na terça-feira superou a da segunda-feira em, aproximadamente:',
    correct: '1.083 metros',
    distractors: ['1.167 metros', '917 metros', '1.250 metros', '1.000 metros'],
    explanation: 'Escreva as distâncias como frações impróprias: 2 3/4 = 11/4 e 3 5/6 = 23/6. Igualando os denominadores para 12: 11/4 = 33/12 e 23/6 = 46/12. A diferença é 46/12 − 33/12 = 13/12 de quilômetro, ou seja, 1 quilômetro mais 1/12 de quilômetro. Como 1/12 de 1.000 metros é aproximadamente 83 metros, a diferença é de aproximadamente 1.083 metros. O distrator mais atraente é 1.167 metros, gerado por quem soma os numeradores ao igualar os denominadores ou trata 3 5/6 − 2 3/4 como 1 + 5/6 − 3/4 calculando 5/6 − 3/4 = 1/6 em vez de 1/12. Já 1.000 metros considera só a parte inteira da diferença, ignorando as frações; 917 metros subtrai a fração em vez de somá-la (1 − 1/12 de quilômetro), e 1.250 metros lê 2 3/4 como 2,50 quilômetros.',
  },
  // ---------------- MAT5 ----------------
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: 'Uma cooperativa vai repartir um bônus de R$ 9.900,00 entre três equipes de campo, em partes inversamente proporcionais ao número de faltas de cada equipe no trimestre. As equipes A, B e C tiveram, respectivamente, 2, 3 e 6 faltas, e o bônus será pago junto com a folha do mês seguinte.\n\nNesse caso, a diferença entre a maior e a menor parte dessa repartição é igual a:',
    correct: 'R$ 3.300,00',
    distractors: ['R$ 3.600,00', 'R$ 4.950,00', 'R$ 1.650,00', 'R$ 2.700,00'],
    explanation: 'Na divisão inversamente proporcional, as partes são proporcionais aos inversos das faltas: 1/2, 1/3 e 1/6. Somando os inversos com denominador 6: 3/6 + 2/6 + 1/6 = 6/6 = 1. Assim, a equipe A recebe 1/2 de 9.900 = R$ 4.950,00; a B, 1/3 de 9.900 = R$ 3.300,00; e a C, 1/6 de 9.900 = R$ 1.650,00. A diferença entre a maior e a menor parte é 4.950 − 1.650 = R$ 3.300,00. O distrator mais atraente é R$ 3.600,00, de quem divide em partes diretamente proporcionais a 2, 3 e 6 (partes de 1.800, 2.700 e 5.400), premiando quem mais faltou. Já R$ 4.950,00 e R$ 1.650,00 são apenas a maior e a menor parte, sem a subtração pedida.',
  },
  {
    topicId: 'ibge-rec-mat-05', topicTitle: MAT5,
    statement: 'O motor de dois tempos do barco usado nas visitas a comunidades ribeirinhas funciona com uma mistura de óleo e gasolina na razão de 1 para 40, isto é, 1 parte de óleo para cada 40 partes de gasolina. O tanque do barco, que tem tampa vermelha, foi enchido com 12,3 litros dessa mistura já pronta.\n\nNesse caso, a quantidade de óleo presente no tanque é igual a:',
    correct: '300 mililitros',
    distractors: ['308 mililitros', '492 mililitros', '410 mililitros', '250 mililitros'],
    explanation: 'A razão é entre as partes da mistura, e não entre o óleo e o total: são 1 parte de óleo mais 40 partes de gasolina, totalizando 41 partes. Cada parte vale 12,3 ÷ 41 = 0,3 litro. Como o óleo corresponde a 1 parte, há 0,3 litro = 300 mililitros de óleo no tanque. Confira: a gasolina ocupa 40 × 0,3 = 12 litros, e 12 + 0,3 = 12,3 litros. O distrator mais atraente é 308 mililitros, aproximadamente, de quem divide o total por 40 (12,3 ÷ 40 = 0,3075 litro), tratando a razão como se fosse óleo para mistura total e esquecendo de somar a parte do óleo ao denominador. Já 492 mililitros corresponde a 4% do tanque, sem relação com a razão dada; 410 mililitros divide o total por 30 partes imaginárias, e 250 mililitros aplica a razão sobre 10 litros arredondados em vez dos 12,3 litros do tanque.',
  },
  // ---------------- MAT6 ----------------
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: 'Em um centro de processamento, 4 impressoras idênticas, trabalhando 6 horas por dia, imprimem 2.400 etiquetas de identificação de estabelecimentos. Para atender a uma demanda maior, o centro passará a operar com 6 impressoras do mesmo modelo, mas apenas 5 horas por dia, mantido o ritmo de cada máquina. O centro conta ainda com 2 técnicos de manutenção.\n\nNesse caso, a quantidade de etiquetas impressas por dia passará a ser igual a:',
    correct: '3.000 etiquetas',
    distractors: ['3.600 etiquetas', '2.000 etiquetas', '1.920 etiquetas', '2.400 etiquetas'],
    explanation: 'É uma regra de três composta: a produção é diretamente proporcional ao número de impressoras e às horas trabalhadas. Primeiro ache o ritmo de uma impressora: 2.400 etiquetas ÷ (4 impressoras × 6 horas) = 2.400 ÷ 24 = 100 etiquetas por impressora em cada hora. Na nova configuração: 6 impressoras × 5 horas × 100 = 3.000 etiquetas por dia. O distrator mais atraente é 3.600, de quem considera só o aumento de impressoras (2.400 × 6/4) e esquece a redução das horas; o erro simétrico, considerar só as horas, dá 2.400 × 5/6 = 2.000. Já 1.920 inverte as duas razões, e 2.400 supõe que o aumento de máquinas compensa exatamente a redução de horas, o que não ocorre: 6 × 5 = 30 contra 4 × 6 = 24.',
  },
  {
    topicId: 'ibge-rec-mat-06', topicTitle: MAT6,
    statement: 'A ração armazenada em um silo de 8 toneladas de capacidade é suficiente para alimentar 45 cabeças de gado durante 20 dias, mantida a mesma quantidade diária por animal. Logo no início desse período, o produtor vendeu 9 cabeças do rebanho e não comprou nenhum animal novo.\n\nNesse caso, a ração armazenada durará, em relação ao previsto inicialmente:',
    correct: '5 dias a mais',
    distractors: ['25 dias a mais', '4 dias a menos', '9 dias a mais', '16 dias a mais'],
    explanation: 'Número de animais e duração da ração são grandezas inversamente proporcionais: o estoque equivale a 45 × 20 = 900 cabeças-dia de alimentação. Após a venda, restam 45 − 9 = 36 cabeças, e a ração durará 900 ÷ 36 = 25 dias. Como o previsto era 20 dias, são 25 − 20 = 5 dias a mais. O distrator mais atraente é 25 dias a mais, que entrega a duração total em vez do acréscimo pedido. Quem trata as grandezas como diretamente proporcionais calcula 20 × 36/45 = 16 dias e conclui, erradamente, que a ração duraria menos com menos animais — daí os distratores de 4 dias a menos e de 16 dias. Já 9 dias a mais confunde o número de animais vendidos com dias ganhos.',
  },
  // ---------------- MAT7 ----------------
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: 'Em um município, a cobertura da coleta censitária passou de 64% dos estabelecimentos em uma semana para 80% dos estabelecimentos na semana seguinte, aproximando-se da meta de 90% estabelecida pela coordenação estadual para o fim do mês.\n\nDe acordo com esses dados, o aumento percentual da cobertura, em relação ao valor da primeira semana, foi de:',
    correct: '25%',
    distractors: ['16%', '20%', '12,8%', '80%'],
    explanation: 'A cobertura subiu de 64% para 80%, um acréscimo de 80 − 64 = 16 pontos percentuais. Mas o aumento percentual em relação ao valor inicial se calcula dividindo esse acréscimo pela base de partida: 16 ÷ 64 = 0,25, ou seja, 25%. Confira: 64% acrescido de 25% de si mesmo é 64 + 16 = 80%. O distrator mais atraente é 16%, que confunde pontos percentuais com variação percentual — são conceitos diferentes, e a banca os mistura de propósito. Quem divide pela base final faz 16 ÷ 80 = 20%, usando a referência errada; e 12,8% resulta de aplicar 16% sobre 80, invertendo a operação pedida; 80% é apenas o nível final da cobertura, sem nenhuma variação calculada.',
  },
  {
    topicId: 'ibge-rec-mat-07', topicTitle: MAT7,
    statement: 'Uma produtora de queijo artesanal, que vende sua produção na feira de domingo, tem custo de R$ 600,00 para produzir um lote. Ela quer fixar o preço de venda do lote de modo que o lucro corresponda a exatamente 25% do preço de venda, e não a 25% do custo.\n\nNesse caso, o preço de venda do lote deve ser igual a:',
    correct: 'R$ 800,00',
    distractors: ['R$ 750,00', 'R$ 720,00', 'R$ 857,00', 'R$ 900,00'],
    explanation: 'Chame de P o preço de venda. O lucro é P − 600 e deve valer 25% de P, ou seja, P − 600 = 0,25P. Logo, P − 0,25P = 600, isto é, 0,75P = 600 e P = 600 ÷ 0,75 = R$ 800,00. Confira: o lucro é 800 − 600 = 200, que é exatamente 25% de 800. O distrator mais atraente é R$ 750,00, obtido somando 25% sobre o custo (600 × 1,25): nesse caso o lucro de 150 representa apenas 20% do preço de venda, e não os 25% exigidos — o erro é trocar a base da porcentagem. Já R$ 720,00 acrescenta 20% ao custo, e R$ 900,00 acrescenta 50%, sem relação com a condição do enunciado; R$ 857,00, aproximadamente, divide o custo por 0,70, como se o lucro fosse 30% do preço de venda.',
  },
  // ---------------- MAT8 ----------------
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: 'Um produtor rural, dono de uma propriedade de 18 hectares, tem hoje o triplo da idade de seu filho, que o ajuda no trabalho do campo. Daqui a 12 anos, a idade do produtor será exatamente o dobro da idade do filho.\n\nDe acordo com esses dados, a soma das idades atuais do produtor e do filho é igual a:',
    correct: '48 anos',
    distractors: ['36 anos', '60 anos', '42 anos', '54 anos'],
    explanation: 'Chame de x a idade atual do filho; o produtor tem 3x anos. Daqui a 12 anos, o filho terá x + 12 e o produtor, 3x + 12. A condição é 3x + 12 = 2(x + 12), ou seja, 3x + 12 = 2x + 24, donde x = 12 anos. O produtor tem 3 × 12 = 36 anos, e a soma atual é 36 + 12 = 48 anos. Confira daqui a 12 anos: filho com 24 e produtor com 48, exatamente o dobro. O distrator mais atraente é 36 anos, que é apenas a idade do produtor, sem somar a do filho. Já 60 anos mistura as épocas, somando a idade futura do produtor (48) com a idade atual do filho (12); e 42 e 54 anos são desvios de quem monta a equação sem somar os 12 anos aos dois lados.',
  },
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: 'O código de um setor censitário rural, registrado em uma ficha de papel de cor amarela, é um número de dois algarismos cuja soma é 11. Ao inverter a ordem dos algarismos desse código, obtém-se um número que excede o código original em 27 unidades.\n\nNesse caso, o código original do setor é igual a:',
    correct: '47',
    distractors: ['74', '38', '56', '29'],
    explanation: 'Chame de a o algarismo das dezenas e de b o das unidades. O código vale 10a + b, com a + b = 11. Invertendo os algarismos, obtém-se 10b + a, que excede o original em 27: (10b + a) − (10a + b) = 27, ou seja, 9b − 9a = 27, donde b − a = 3. Resolvendo o sistema a + b = 11 e b − a = 3: somando, 2b = 14, logo b = 7 e a = 4. O código é 47. Confira: 4 + 7 = 11 e 74 − 47 = 27. O distrator mais atraente é 74, o número invertido, de quem troca o código pelo seu espelho. Já 38, 56 e 29 também têm algarismos somando 11, mas as diferenças para os invertidos são 45, 9 e 63, e não 27.',
  },
  // ---------------- MAT9 ----------------
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: 'Uma bomba de irrigação, instalada junto a um poço de 30 metros de profundidade, despeja água em um reservatório com vazão constante de 45 litros por minuto. Em um dia de trabalho, a bomba ficou ligada, sem interrupção, durante 2 horas e 20 minutos.\n\nNesse caso, o volume de água despejado no reservatório nesse período, em metros cúbicos, é igual a:',
    correct: '6,3 m³',
    distractors: ['6,0 m³', '7,0 m³', '0,63 m³', '63 m³'],
    explanation: 'Primeiro converta o tempo para minutos: 2 horas e 20 minutos = 2 × 60 + 20 = 140 minutos. O volume despejado é 45 litros por minuto × 140 minutos = 6.300 litros. Como 1 m³ corresponde a 1.000 litros, o volume é 6.300 ÷ 1.000 = 6,3 m³. O distrator mais atraente é 6,0 m³, de quem trata 2 horas e 20 minutos como 2,20 horas ou arredonda o tempo para 2 horas e pouco, perdendo os 20 minutos finais (45 × 120 = 5.400 litros, mais 45 × 20 = 900). Quem converte 6.300 litros dividindo por 100 em vez de 1.000 chega a 63 m³, e quem divide por 10.000 obtém 0,63 m³ — erros clássicos de fator de conversão entre litro e metro cúbico. Já 7,0 m³ arredonda a vazão para 50 litros por minuto antes de multiplicar.',
  },
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: 'Um veículo de apoio à coleta, que transportava 4 recenseadores, trafegava por uma rodovia a uma velocidade constante de 72 km/h quando passou por uma placa de quilometragem. Mantida essa velocidade, o veículo seguiu por mais 45 segundos até alcançar a entrada da estrada de terra que leva ao setor.\n\nNesse caso, a distância percorrida pelo veículo nesses 45 segundos é igual a:',
    correct: '900 metros',
    distractors: ['3.240 metros', '810 metros', '1.080 metros', '720 metros'],
    explanation: 'Para multiplicar velocidade por tempo em segundos, converta primeiro a velocidade para metros por segundo: 72 km/h = 72.000 metros em 3.600 segundos, ou seja, 72.000 ÷ 3.600 = 20 m/s (equivalentemente, divide-se por 3,6). Em 45 segundos, o veículo percorre 20 × 45 = 900 metros. O distrator mais atraente é 3.240 metros, de quem multiplica diretamente 72 × 45 sem converter as unidades, misturando quilômetros por hora com segundos. Já 720 metros corresponde a 36 segundos de percurso; e 810 e 1.080 metros resultam de converter 72 km/h dividindo por 4 ou por 3, em vez de 3,6, obtendo 18 m/s ou 24 m/s.',
  },
  // ---------------- MAT10 ----------------
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: 'Um terreno em forma de trapézio, destinado ao plantio de hortaliças, tem bases de 18 metros e 12 metros, altura de 10 metros e lados não paralelos de 11 metros e 13 metros. Todo o terreno será coberto com grama, ao custo de R$ 12,00 por metro quadrado, e todo o seu contorno será cercado, ao custo de R$ 20,00 por metro linear. O terreno fica a 3 quilômetros da sede do município.\n\nNesse caso, o custo total com a grama e com a cerca é igual a:',
    correct: 'R$ 2.880,00',
    distractors: ['R$ 2.800,00', 'R$ 4.680,00', 'R$ 2.520,00', 'R$ 3.240,00'],
    explanation: 'A área do trapézio é a média das bases vezes a altura: (18 + 12) ÷ 2 × 10 = 15 × 10 = 150 m². A grama custa 150 × 12 = R$ 1.800,00. O perímetro soma os quatro lados: 18 + 12 + 11 + 13 = 54 metros, e a cerca custa 54 × 20 = R$ 1.080,00. O custo total é 1.800 + 1.080 = R$ 2.880,00. O distrator mais atraente é R$ 2.800,00, de quem usa a altura de 10 metros como se fosse um dos lados do perímetro (18 + 12 + 10 + 10 = 50 metros de cerca), confundindo altura com lado inclinado. Já R$ 4.680,00 esquece de dividir por 2 na área do trapézio, dobrando a área para 300 m²; R$ 2.520,00 usa só a base menor no cálculo da área (12 × 10 = 120 m²); e R$ 3.240,00 usa só a base maior (18 × 10 = 180 m²).',
  },
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: 'Em uma praça circular com 8 bancos de madeira, será construída uma calçada em forma de anel ao redor de um canteiro central também circular, de raio igual a 10 metros. A calçada terá largura constante de 2 metros, de modo que seu raio externo será de 12 metros. Para os cálculos, considere π = 3,14.\n\nNesse caso, a área ocupada pela calçada é, aproximadamente, igual a:',
    correct: '138,16 m²',
    distractors: ['125,60 m²', '150,72 m²', '314,00 m²', '452,16 m²'],
    explanation: 'A área do anel é a diferença entre a área do círculo externo e a do canteiro central. Círculo externo: π × 12² = 3,14 × 144 = 452,16 m². Canteiro: π × 10² = 3,14 × 100 = 314,00 m². A calçada ocupa 452,16 − 314,00 = 138,16 m². O distrator mais atraente é 125,60 m², obtido multiplicando o comprimento da circunferência interna (2 × 3,14 × 10 = 62,8 metros) pela largura de 2 metros, como se o anel fosse um retângulo desenrolado — essa aproximação ignora que a borda externa é mais longa que a interna. Quem usa a circunferência externa (2 × 3,14 × 12 = 75,36 metros) vezes a largura chega a 150,72 m², superestimando o anel. Já 452,16 m² e 314,00 m² são as áreas dos círculos externo e interno isolados, sem a subtração que define o anel.',
  },
  // ---------------- MAT11 ----------------
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: 'Um tanque cilíndrico de armazenamento de leite, instalado sobre uma base de concreto de 40 centímetros de altura, tem raio interno de 0,5 metro e altura interna de 1,2 metro. Para os cálculos, considere π = 3,14 e 1 m³ = 1.000 litros.\n\nNesse caso, a capacidade total desse tanque, em litros, é, aproximadamente, igual a:',
    correct: '942 litros',
    distractors: ['1.884 litros', '3.768 litros', '300 litros', '94,2 litros'],
    explanation: 'O volume do cilindro é a área da base vezes a altura: π × r² × h = 3,14 × (0,5)² × 1,2 = 3,14 × 0,25 × 1,2 = 3,14 × 0,3 = 0,942 m³. Convertendo para litros: 0,942 × 1.000 = 942 litros. O distrator mais atraente é 3.768 litros, de quem usa o diâmetro de 1 metro no lugar do raio: 3,14 × 1² × 1,2 = 3,768 m³ — como o raio entra ao quadrado, dobrá-lo quadruplica o volume. Quem esquece de elevar o raio ao quadrado faz 3,14 × 0,5 × 1,2 = 1,884 m³, ou 1.884 litros; quem ignora o π obtém 0,3 m³ = 300 litros; e 94,2 litros resulta de converter metros cúbicos em litros dividindo por 100 em vez de multiplicar por 1.000.',
  },
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: 'Para drenar uma área de plantio, será escavada uma vala reta de 15 metros de comprimento, cuja seção transversal é um triângulo de base 1,2 metro e altura 0,8 metro. A terra retirada será levada por um caminhão basculante que transporta, no máximo, 1,8 metro cúbico por viagem, e o lençol freático da área está a 3 metros de profundidade.\n\nNesse caso, o número mínimo de viagens do caminhão para retirar toda a terra escavada é igual a:',
    correct: '4 viagens',
    distractors: ['8 viagens', '6 viagens', '3 viagens', '5 viagens'],
    explanation: 'O volume da vala é a área da seção triangular vezes o comprimento. A área do triângulo é (1,2 × 0,8) ÷ 2 = 0,96 ÷ 2 = 0,48 m². Multiplicando pelo comprimento de 15 metros: 0,48 × 15 = 7,2 m³ de terra. Dividindo pela capacidade do caminhão: 7,2 ÷ 1,8 = 4 viagens exatas. O distrator mais atraente é 8 viagens, de quem esquece de dividir por 2 na área do triângulo e calcula a seção como se fosse um retângulo de 0,96 m², dobrando o volume para 14,4 m³. Já 6 viagens resulta de dividir o volume pela base da seção (7,2 ÷ 1,2), confundindo uma medida de comprimento com a capacidade do caminhão; 5 viagens arredonda a seção para 0,6 m², inflando o volume para 9 m³; e 3 viagens não daria conta do volume, pois 3 × 1,8 = 5,4 m³ é menos que os 7,2 m³ escavados.',
  },
  // ---------------- MAT12 ----------------
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: 'A tabela a seguir apresenta a produção, em toneladas, de três culturas em dois municípios, na safra mais recente, além da área plantada total de cada município. Município Alfa: milho, 420 toneladas; soja, 280 toneladas; feijão, 100 toneladas; área plantada, 2.400 hectares. Município Beta: milho, 380 toneladas; soja, 420 toneladas; feijão, 200 toneladas; área plantada, 3.100 hectares.\n\nDe acordo com os dados apresentados, a produção de milho dos dois municípios, somada, corresponde a que percentual, aproximadamente, da produção total das três culturas nos dois municípios?',
    correct: '44,4%',
    distractors: ['38,9%', '52,5%', '38,0%', '16,7%'],
    explanation: 'Some primeiro a produção de milho dos dois municípios: 420 + 380 = 800 toneladas. Depois some a produção total: no Alfa, 420 + 280 + 100 = 800 toneladas; no Beta, 380 + 420 + 200 = 1.000 toneladas; total geral de 1.800 toneladas. O percentual pedido é 800 ÷ 1.800 ≈ 0,444, ou seja, aproximadamente 44,4%. O distrator mais atraente é 52,5%, que é a participação do milho apenas dentro do município Alfa (420 ÷ 800), lendo uma única linha da tabela em vez de somar os dois municípios. Já 38,9% é a participação da soja no total (700 ÷ 1.800), coluna vizinha à do milho; 38,0% é a participação do milho só no Beta (380 ÷ 1.000); e 16,7% corresponde ao feijão no total geral (300 ÷ 1.800).',
  },
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: 'A tabela a seguir mostra os preços e os estoques de três produtos em uma loja de insumos agrícolas. Arroz: preço de R$ 6,00 por quilograma e estoque de 300 quilogramas. Feijão: preço de R$ 9,00 por quilograma e estoque de 180 quilogramas. Milho: preço de R$ 4,00 por quilograma e estoque de 500 quilogramas. Um produtor comprou 12 quilogramas de arroz, 8 quilogramas de feijão e 15 quilogramas de milho, pagando com uma nota de R$ 250,00.\n\nNesse caso, o troco recebido pelo produtor foi igual a:',
    correct: 'R$ 46,00',
    distractors: ['R$ 34,00', 'R$ 56,00', 'R$ 106,00', 'R$ 204,00'],
    explanation: 'Multiplique cada quantidade pelo preço do respectivo produto, lendo as linhas da tabela com atenção: arroz, 12 × 6 = R$ 72,00; feijão, 8 × 9 = R$ 72,00; milho, 15 × 4 = R$ 60,00. O total da compra é 72 + 72 + 60 = R$ 204,00. Pagando com R$ 250,00, o troco é 250 − 204 = R$ 46,00. Os estoques da tabela são apenas dados distratores. O distrator mais atraente é R$ 34,00, gerado por quem troca os preços do arroz e do feijão ao ler as linhas: 12 × 9 + 8 × 6 + 15 × 4 = 216, com troco de 34. Já R$ 204,00 é o valor da compra, sem subtrair do pagamento; R$ 106,00 esquece o milho na soma, calculando o troco só sobre arroz e feijão; e R$ 56,00 erra a multiplicação de um dos itens em R$ 10,00.',
  },
  // ---------------- MAT13 ----------------
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: 'Um gráfico de barras apresenta a produção diária de leite, em litros, de uma propriedade ao longo de cinco dias de uma semana em que a meta diária era de 60 litros. Os valores lidos no topo das barras são: segunda-feira, 42 litros; terça-feira, 55 litros; quarta-feira, 48 litros; quinta-feira, 61 litros; sexta-feira, 54 litros.\n\nDe acordo com os dados apresentados, a média diária de produção no período e o número de dias com produção acima dessa média são, respectivamente, iguais a:',
    correct: '52 litros; 3 dias',
    distractors: ['52 litros; 2 dias', '54 litros; 3 dias', '50 litros; 3 dias', '65 litros; 2 dias'],
    explanation: 'Some as produções dos cinco dias: 42 + 55 + 48 + 61 + 54 = 260 litros. A média diária é 260 ÷ 5 = 52 litros. Comparando cada dia com a média: segunda (42) e quarta (48) ficaram abaixo; terça (55), quinta (61) e sexta (54) ficaram acima. Portanto, foram 3 dias acima da média. O distrator mais atraente é 54 litros; 3 dias, que entrega a mediana dos valores (o valor central quando ordenados: 42, 48, 54, 55, 61) no lugar da média aritmética. Já 52 litros; 2 dias acerta a média, mas conta apenas os dias acima de 54 litros; 50 litros; 3 dias soma as produções como 250 litros em vez de 260; e 65 litros resulta de dividir o total por 4 em vez de 5, como se a semana tivesse quatro dias de registro.',
  },
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: 'Um gráfico de setores mostra a distribuição das fontes de energia utilizadas pelos 1.200 domicílios de uma comunidade rural: energia solar, 35% dos domicílios; energia hidrelétrica, 30%; energia eólica, 25%; outras fontes, 10%.\n\nDe acordo com os dados apresentados, o ângulo do setor correspondente à energia solar e a diferença entre esse ângulo e o do setor da energia eólica são, respectivamente, iguais a:',
    correct: '126°; 36°',
    distractors: ['35°; 10°', '126°; 10°', '90°; 36°', '144°; 36°'],
    explanation: 'Em um gráfico de setores, o círculo completo tem 360°, de modo que cada ponto percentual corresponde a 360 ÷ 100 = 3,6°. O setor da energia solar, com 35%, tem ângulo de 35 × 3,6 = 126°. O setor da energia eólica, com 25%, tem 25 × 3,6 = 90°. A diferença entre os ângulos é 126 − 90 = 36°, o que também sai direto da diferença de 10 pontos percentuais: 10 × 3,6 = 36°. O total de 1.200 domicílios é um dado distrator para esta pergunta. O distrator mais atraente é 35°; 10°, de quem entrega os percentuais como se fossem graus, sem converter. Já 90°; 36° entrega o ângulo da eólica no lugar do da solar, e 144° corresponderia a 40% do círculo.',
  },
  // ---------------- MAT14 ----------------
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: 'Em um mapa de um setor censitário rural, a escala gráfica desenhada no canto inferior da folha mostra uma barra que vai de 0 a 5 quilômetros e que mede, com a régua sobre o papel, exatamente 4 centímetros. Nesse mesmo mapa, a distância em linha reta entre a sede de um estabelecimento e a ponte sobre o rio, medida com a régua, é de 10 centímetros. A seta do norte aponta para o canto superior direito da folha.\n\nNesse caso, a distância real, em linha reta, entre a sede do estabelecimento e a ponte é igual a:',
    correct: '12,5 km',
    distractors: ['10,0 km', '20,0 km', '8,0 km', '2,5 km'],
    explanation: 'Na escala gráfica, 4 centímetros do papel correspondem a 5 quilômetros reais, logo cada centímetro do mapa vale 5 ÷ 4 = 1,25 quilômetro. A distância medida de 10 centímetros corresponde, portanto, a 10 × 1,25 = 12,5 quilômetros. Equivalentemente, por proporção: 4 cm estão para 5 km assim como 10 cm estão para x, donde x = 10 × 5 ÷ 4 = 12,5 km. O distrator mais atraente é 8,0 km, de quem inverte a proporção e faz 10 × 4 ÷ 5, tratando o mapa como se fosse maior que o terreno. Já 10,0 km supõe, sem base, que 1 centímetro vale 1 quilômetro; 20,0 km dobra a escala gráfica; e 2,5 km entrega apenas o valor de 2 centímetros do mapa.',
  },
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: 'Em um croqui quadriculado de um assentamento rural, cada quadrícula da grade representa um quadrado de 250 metros de lado no terreno, e a legenda indica um rio que corta a folha na diagonal. A sede de um estabelecimento está localizada no cruzamento de coordenadas (2, 3) da grade, e o posto de coleta está no cruzamento de coordenadas (8, 11), contadas a partir do canto inferior esquerdo do croqui.\n\nNesse caso, a distância em linha reta entre a sede do estabelecimento e o posto de coleta é igual a:',
    correct: '2,5 km',
    distractors: ['3,5 km', '2,0 km', '1,5 km', '10,0 km'],
    explanation: 'As diferenças de coordenadas são 8 − 2 = 6 quadrículas na horizontal e 11 − 3 = 8 quadrículas na vertical. A distância em linha reta é a hipotenusa do triângulo retângulo de catetos 6 e 8: √(6² + 8²) = √(36 + 64) = √100 = 10 quadrículas. Como cada quadrícula vale 250 metros, a distância é 10 × 250 = 2.500 metros = 2,5 quilômetros. O distrator mais atraente é 3,5 km, obtido somando os deslocamentos horizontal e vertical (6 + 8 = 14 quadrículas × 250 metros), que mede o caminho pelas bordas da grade, e não a linha reta pedida. Já 1,5 km e 2,0 km consideram só um dos deslocamentos, e 10,0 km entrega o número de quadrículas como se fosse a distância em quilômetros, sem aplicar a escala da grade.',
  },
];

const counters = new Map<string, number>();

export const IBGE_CES_MATEMATICA: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces-mat${topicNumber}-${String(next).padStart(2, '0')}`,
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
