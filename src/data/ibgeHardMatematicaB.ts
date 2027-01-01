import { Question } from '../types';

/**
 * Questões autorais DIFÍCEIS de Matemática (MAT 8–MAT 14), estilo Cesgranrio,
 * para o IBGE Recenseador. Cada item exige 2–3 passos e os distratores
 * reproduzem erros clássicos (equação montada errada, conversão linear em
 * área/volume, área × perímetro, eixo truncado, escala invertida etc.).
 * Gabarito rotaciona por index % 5.
 */

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const MAT8 = 'Equações do 1º grau e problemas';
const MAT9 = 'Medidas e conversões no sistema métrico decimal';
const MAT10 = 'Áreas e perímetros';
const MAT11 = 'Volumes';
const MAT12 = 'Leitura de tabelas e quadros informativos';
const MAT13 = 'Leitura e interpretação de gráficos';
const MAT14 = 'Mapas, croquis, esquemas e representações gráficas';

const SEEDS: Seed[] = [
  // ---------------- MAT 8 — Equações do 1º grau ----------------
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: 'Para alugar um tablet de coleta, uma equipe compara dois planos. Plano A: taxa fixa de R$ 180,00 mais R$ 12,00 por dia de uso. Plano B: taxa fixa de R$ 60,00 mais R$ 20,00 por dia de uso. Em quantos dias de uso os dois planos custam o mesmo valor, e qual é esse valor?',
    correct: '15 dias; R$ 360,00.',
    distractors: [
      '10 dias; R$ 300,00.',
      '6 dias; R$ 180,00.',
      '30 dias; R$ 540,00.',
      '15 dias; R$ 240,00.',
    ],
    explanation: 'Chamando de x o número de dias, igualam-se os custos: 180 + 12x = 60 + 20x. Passando os termos: 180 − 60 = 20x − 12x, ou seja, 120 = 8x, logo x = 15 dias. Substituindo no plano A: 180 + 12 × 15 = 180 + 180 = R$ 360,00 (no B: 60 + 20 × 15 = 360, confere). O distrator de 10 dias vem de dividir a diferença das taxas fixas (120) só pelo valor diário de um plano (12), sem montar a equação; o de 30 dias soma as taxas fixas (240) em vez de subtraí-las.',
  },
  {
    topicId: 'ibge-rec-mat-08', topicTitle: MAT8,
    statement: 'Um recenseador cumpriu, na segunda-feira, 2/5 de sua meta semanal de entrevistas e, na terça-feira, 1/4 dessa mesma meta. Somando os dois dias, ele fez 52 entrevistas. Qual é a meta semanal e quantas entrevistas ainda faltam para cumpri-la?',
    correct: 'Meta de 80 entrevistas; faltam 28.',
    distractors: [
      'Meta de 156 entrevistas; faltam 104.',
      'Meta de 104 entrevistas; faltam 52.',
      'Meta de 130 entrevistas; faltam 78.',
      'Meta de 65 entrevistas; faltam 13.',
    ],
    explanation: 'Seja x a meta. Então (2/5)x + (1/4)x = 52. Igualando os denominadores (mmc 20): 8x/20 + 5x/20 = 13x/20 = 52, logo x = 52 × 20/13 = 80 entrevistas. Faltam 80 − 52 = 28. Conferindo: 2/5 de 80 = 32 e 1/4 de 80 = 20; 32 + 20 = 52. O distrator de 156 nasce do erro clássico de somar frações somando numeradores e denominadores: 2/5 + 1/4 viraria 3/9 = 1/3, e 52 ÷ (1/3) = 156. O de 130 considera só os 2/5 (52 × 5/2), ignorando a terça-feira.',
  },

  // ---------------- MAT 9 — Medidas e conversões ----------------
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: 'Um painel de identificação do posto de coleta mede 1,2 m de comprimento por 80 cm de largura. A área desse painel, expressa em centímetros quadrados e em metros quadrados, é, respectivamente:',
    correct: '9.600 cm² e 0,96 m².',
    distractors: [
      '960 cm² e 9,6 m².',
      '9.600 cm² e 96 m².',
      '96 cm² e 0,0096 m².',
      '96.000 cm² e 9,6 m².',
    ],
    explanation: 'Primeiro igualam-se as unidades: 1,2 m = 120 cm. A área é 120 cm × 80 cm = 9.600 cm². Para passar de cm² para m², divide-se por 10.000 (pois 1 m² = 100 cm × 100 cm = 10.000 cm²), e não por 100: 9.600 ÷ 10.000 = 0,96 m². Conferindo direto em metros: 1,2 m × 0,8 m = 0,96 m². O distrator mais atraente, 960 cm² e 9,6 m², aplica a conversão linear (×100 ou ÷100) a uma grandeza de área, esquecendo que o fator também é elevado ao quadrado.',
  },
  {
    topicId: 'ibge-rec-mat-09', topicTitle: MAT9,
    statement: 'Uma colheita de 1,8 tonelada de milho será ensacada em sacas de 60 kg. Um veículo transporta 6 sacas por viagem, e cada viagem completa (ida, descarga e retorno) leva 25 minutos. O número de sacas, o número de viagens e o tempo total de transporte são, respectivamente:',
    correct: '30 sacas; 5 viagens; 2 h 05 min.',
    distractors: [
      '30 sacas; 5 viagens; 2 h 50 min.',
      '3 sacas; 1 viagem; 25 min.',
      '300 sacas; 50 viagens; 20 h 50 min.',
      '30 sacas; 6 viagens; 2 h 30 min.',
    ],
    explanation: 'Passo 1: 1,8 t = 1.800 kg; 1.800 ÷ 60 = 30 sacas. Passo 2: 30 ÷ 6 = 5 viagens exatas. Passo 3: 5 × 25 min = 125 min = 2 h 05 min, pois 120 min = 2 h e sobram 5 min. O distrator de 2 h 50 min trata 125 minutos como se fosse um número decimal (1,25 h lido como “2 h 50” por conversão errada de base 60). Já 3 sacas resultaria de converter 1,8 t em apenas 180 kg, e 300 sacas, de converter em 18.000 kg.',
  },

  // ---------------- MAT 10 — Áreas e perímetros ----------------
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: 'Um terreno retangular de 20 m por 12 m tem, em um dos cantos, um quadrado de 4 m de lado ocupado por uma construção, onde não haverá grama. O restante do terreno será gramado ao custo de R$ 10,00 por m², e todo o contorno externo do terreno será cercado ao custo de R$ 25,00 por metro linear. O custo total (grama + cerca) é de:',
    correct: 'R$ 3.840,00.',
    distractors: [
      'R$ 6.240,00.',
      'R$ 3.640,00.',
      'R$ 4.000,00.',
      'R$ 2.240,00.',
    ],
    explanation: 'Área gramada: área total menos o quadrado ocupado: 20 × 12 − 4 × 4 = 240 − 16 = 224 m², custando 224 × 10 = R$ 2.240,00. Cerca: o perímetro externo continua sendo o do retângulo, 2 × (20 + 12) = 64 m, custando 64 × 25 = R$ 1.600,00. Total: 2.240 + 1.600 = R$ 3.840,00. O distrator de R$ 3.640,00 subtrai os lados do quadrado do perímetro (56 m), como se o canto “sumisse” do contorno; o de R$ 6.240,00 troca área por perímetro nos preços; e o de R$ 4.000,00 esquece de descontar a construção da área.',
  },
  {
    topicId: 'ibge-rec-mat-10', topicTitle: MAT10,
    statement: 'A fachada de um galpão é formada por um retângulo de 10 m de largura por 4 m de altura, sobre o qual se apoia um triângulo (o telhado visto de frente) de base 10 m e altura 3 m. A tinta rende 5 m² por litro e é vendida em latas de 3 litros. Para pintar toda a fachada, o número de latas necessárias e a sobra de tinta são:',
    correct: '4 latas; sobra 1 litro.',
    distractors: [
      '5 latas; sobra 1 litro.',
      '3 latas; faltam 2 litros.',
      '3 latas; sobra 1 litro.',
      '11 latas; não sobra tinta.',
    ],
    explanation: 'Área do retângulo: 10 × 4 = 40 m². Área do triângulo: (base × altura)/2 = (10 × 3)/2 = 15 m². Fachada total: 55 m². Tinta necessária: 55 ÷ 5 = 11 litros. Como cada lata tem 3 litros, 11 ÷ 3 = 3,66..., logo são 4 latas (12 litros), com sobra de 1 litro. O distrator de 5 latas esquece de dividir a área do triângulo por 2 (40 + 30 = 70 m² → 14 litros → 5 latas); o de 11 latas confunde litros com latas; e arredondar para 3 latas deixaria a fachada sem tinta suficiente.',
  },

  // ---------------- MAT 11 — Volumes ----------------
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: 'Uma caixa d’água em forma de paralelepípedo mede, internamente, 1,5 m de comprimento, 1,2 m de largura e 0,8 m de altura. Ela está com 1/4 de sua capacidade ocupada. Para enchê-la completamente usando um balde de 12 litros, quantos baldes cheios serão necessários? (1 m³ = 1.000 litros)',
    correct: '90 baldes.',
    distractors: [
      '120 baldes.',
      '30 baldes.',
      '9 baldes.',
      '108 baldes.',
    ],
    explanation: 'Volume total: 1,5 × 1,2 × 0,8 = 1,44 m³ = 1.440 litros. Como 1/4 já está ocupado, falta encher 3/4 da capacidade: (3/4) × 1.440 = 1.080 litros. Dividindo pelo balde: 1.080 ÷ 12 = 90 baldes. O distrator de 120 baldes enche a caixa inteira, ignorando o 1/4 já presente; o de 30 baldes calcula só a parte já ocupada (360 ÷ 12); e o de 9 baldes converte 1,44 m³ em 144 litros, usando fator 100 em vez de 1.000 na conversão cúbica.',
  },
  {
    topicId: 'ibge-rec-mat-11', topicTitle: MAT11,
    statement: 'Uma caixa maior, de dimensões internas 50 cm × 40 cm × 30 cm, será preenchida com caixas menores idênticas de 20 cm × 20 cm × 15 cm, todas na mesma posição, sem girar e com os lados paralelos aos da caixa maior. Quantas caixas menores cabem, no máximo, dentro da caixa maior?',
    correct: '8 caixas.',
    distractors: [
      '10 caixas.',
      '12 caixas.',
      '6 caixas.',
      '15 caixas.',
    ],
    explanation: 'Conta-se quantas cabem em cada dimensão, descartando a sobra: no comprimento, 50 ÷ 20 = 2 (sobram 10 cm); na largura, 40 ÷ 20 = 2; na altura, 30 ÷ 15 = 2. Total: 2 × 2 × 2 = 8 caixas. O distrator mais atraente, 10 caixas, vem de dividir os volumes: (50 × 40 × 30) ÷ (20 × 20 × 15) = 60.000 ÷ 6.000 = 10. Essa divisão ignora que a faixa de 10 cm que sobra no comprimento não acomoda outra caixa de 20 cm — volume suficiente não significa encaixe possível. Já 12 caixas arredonda 2,5 para 3 no comprimento.',
  },

  // ---------------- MAT 12 — Tabelas ----------------
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: 'A tabela abaixo mostra o número de estabelecimentos agropecuários recenseados em três municípios, em dois levantamentos.\n\nMunicípio | Levantamento anterior | Levantamento atual\nAlfa | 1.200 | 1.500\nBeta | 2.000 | 2.400\nGama | 800 | 1.040\n\nComparando os dois levantamentos, o município com o maior aumento absoluto e o município com o maior aumento percentual são, respectivamente:',
    correct: 'Beta e Gama.',
    distractors: [
      'Beta e Beta.',
      'Alfa e Gama.',
      'Gama e Gama.',
      'Beta e Alfa.',
    ],
    explanation: 'Aumentos absolutos: Alfa, 1.500 − 1.200 = 300; Beta, 2.400 − 2.000 = 400; Gama, 1.040 − 800 = 240. O maior absoluto é o de Beta (400). Aumentos percentuais (sobre o valor anterior): Alfa, 300/1.200 = 25%; Beta, 400/2.000 = 20%; Gama, 240/800 = 30%. O maior percentual é o de Gama. O distrator “Beta e Beta” confunde aumento absoluto com percentual: quem mais cresceu em número de estabelecimentos não é quem mais cresceu proporcionalmente, pois as bases de partida são diferentes.',
  },
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: 'A tabela abaixo resume o trabalho de três equipes de coleta.\n\nEquipe | Meta de domicílios | Domicílios já visitados\nX | 400 | 320\nY | 250 | 225\nZ | 600 | 450\n\nA equipe com o maior percentual da meta já cumprido e o total de domicílios que ainda faltam às outras duas equipes, somadas, são, respectivamente:',
    correct: 'Equipe Y; 230 domicílios.',
    distractors: [
      'Equipe Z; 230 domicílios.',
      'Equipe Y; 275 domicílios.',
      'Equipe X; 230 domicílios.',
      'Equipe Y; 155 domicílios.',
    ],
    explanation: 'Percentuais cumpridos: X, 320/400 = 80%; Y, 225/250 = 90%; Z, 450/600 = 75%. O maior percentual é o da equipe Y, embora Z tenha visitado mais domicílios em números absolutos (450) — esse é o erro do distrator que aponta Z. Faltam: X, 400 − 320 = 80; Z, 600 − 450 = 150. Somando as outras duas: 80 + 150 = 230 domicílios. O distrator de 275 soma também o que falta à própria equipe Y (25), que o enunciado manda excluir.',
  },
  {
    topicId: 'ibge-rec-mat-12', topicTitle: MAT12,
    statement: 'A tabela abaixo mostra o estoque de três tipos de formulário em um posto de coleta e o consumo médio diário de cada um, supondo consumo constante e sem reposição.\n\nFormulário | Estoque (unidades) | Consumo (unidades/dia)\nA | 900 | 60\nB | 720 | 40\nC | 500 | 50\n\nO formulário que se esgotará primeiro e a quantidade do formulário B que restará após 6 dias de consumo são, respectivamente:',
    correct: 'Formulário C; 480 unidades.',
    distractors: [
      'Formulário A; 480 unidades.',
      'Formulário C; 240 unidades.',
      'Formulário B; 480 unidades.',
      'Formulário C; 720 unidades.',
    ],
    explanation: 'Duração de cada estoque: A, 900 ÷ 60 = 15 dias; B, 720 ÷ 40 = 18 dias; C, 500 ÷ 50 = 10 dias. Quem se esgota primeiro é o formulário C, apesar de A ter o maior estoque — o que manda é a razão estoque/consumo, não o estoque isolado. Após 6 dias, o formulário B terá consumido 6 × 40 = 240 unidades, restando 720 − 240 = 480 unidades. O distrator de 240 unidades entrega justamente o total consumido, em vez do restante pedido.',
  },

  // ---------------- MAT 13 — Gráficos ----------------
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: 'Um gráfico de barras mostra as visitas realizadas por uma equipe em três anos. O eixo vertical do gráfico começa em 400 visitas (e não em zero) e os valores lidos no topo das barras são: ano 1, 480 visitas; ano 2, 520 visitas; ano 3, 560 visitas. Visualmente, a barra do ano 3 parece ter o dobro da altura da barra do ano 1. O aumento percentual real das visitas do ano 1 para o ano 3 é de, aproximadamente:',
    correct: '16,7%.',
    distractors: [
      '100%.',
      '80%.',
      '14,3%.',
      '8,3%.',
    ],
    explanation: 'O aumento real é 560 − 480 = 80 visitas. Em percentual sobre o valor inicial: 80/480 = 0,1666..., ou seja, aproximadamente 16,7%. A impressão visual de “dobro” vem do eixo truncado: como o eixo começa em 400, as alturas desenhadas são proporcionais a 80 (480 − 400) e 160 (560 − 400), e 160 é o dobro de 80 — daí o distrator de 100%. O distrator de 80% confunde o aumento absoluto (80 visitas) com percentual, e o de 14,3% divide pelo valor final (80/560) em vez do inicial.',
  },
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: 'Um gráfico de setores (pizza) mostra a distribuição de 2.400 estabelecimentos agropecuários de um município segundo a atividade principal: agricultura, 45%; pecuária, 30%; produção florestal, 15%; aquicultura, 10%. A diferença entre o número de estabelecimentos de agricultura e o de pecuária, e o total de estabelecimentos de produção florestal somados aos de aquicultura, são, respectivamente:',
    correct: '360 estabelecimentos; 600 estabelecimentos.',
    distractors: [
      '15 estabelecimentos; 25 estabelecimentos.',
      '1.080 estabelecimentos; 600 estabelecimentos.',
      '360 estabelecimentos; 360 estabelecimentos.',
      '720 estabelecimentos; 600 estabelecimentos.',
    ],
    explanation: 'Agricultura: 45% de 2.400 = 1.080 estabelecimentos. Pecuária: 30% de 2.400 = 720. Diferença: 1.080 − 720 = 360 (o que também sai direto: 45% − 30% = 15% de 2.400 = 360). Produção florestal mais aquicultura: 15% + 10% = 25% de 2.400 = 600 estabelecimentos. O distrator de 15 e 25 entrega os pontos percentuais como se fossem contagens de estabelecimentos, sem aplicar os percentuais ao total de 2.400; o de 1.080 entrega só a agricultura, sem subtrair a pecuária.',
  },
  {
    topicId: 'ibge-rec-mat-13', topicTitle: MAT13,
    statement: 'Um gráfico de linhas mostra o número de entrevistas concluídas por uma equipe em cada mês do primeiro semestre: janeiro, 200; fevereiro, 260; março, 240; abril, 360; maio, 330; junho, 430. Considerando meses consecutivos, o maior aumento absoluto de um mês para o seguinte ocorreu em qual mês, e qual foi a variação percentual total de janeiro para junho?',
    correct: 'Abril (aumento de 120 entrevistas); aumento total de 115%.',
    distractors: [
      'Abril (aumento de 120 entrevistas); aumento total de 53,5%.',
      'Junho (aumento de 100 entrevistas); aumento total de 115%.',
      'Abril (aumento de 120 entrevistas); aumento total de 230%.',
      'Fevereiro (aumento de 60 entrevistas); aumento total de 115%.',
    ],
    explanation: 'Variações mês a mês: fev, +60; mar, −20; abr, 360 − 240 = +120; mai, −30; jun, 430 − 330 = +100. O maior aumento consecutivo é o de abril (+120), e não o de junho, que tem o maior valor absoluto do semestre, mas cresceu menos que abril em relação ao mês anterior. Variação total: 430 − 200 = 230 entrevistas sobre a base de janeiro: 230/200 = 115% de aumento. O distrator de 53,5% divide pelo valor final (230/430), e o de 230% confunde o aumento absoluto com o percentual.',
  },

  // ---------------- MAT 14 — Mapas, croquis e escalas ----------------
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: 'Em um mapa na escala 1:25.000, a rota de coleta de um recenseador é formada por três trechos medidos com régua sobre o mapa: 3,2 cm, 4,8 cm e 2,0 cm. Caminhando a uma velocidade média constante de 5 km/h, o comprimento real total da rota e o tempo gasto para percorrê-la são, respectivamente:',
    correct: '2,5 km; 30 minutos.',
    distractors: [
      '25 km; 5 horas.',
      '0,25 km; 3 minutos.',
      '2,5 km; 12 minutos.',
      '250 km; 50 horas.',
    ],
    explanation: 'Somando os trechos no mapa: 3,2 + 4,8 + 2,0 = 10,0 cm. Na escala 1:25.000, cada centímetro do mapa vale 25.000 cm no terreno, logo 10 cm valem 250.000 cm = 2.500 m = 2,5 km. Tempo: 2,5 km ÷ 5 km/h = 0,5 h = 30 minutos. O distrator de 25 km erra a conversão final de centímetros para quilômetros (divide por 10.000 em vez de 100.000), e o de 0,25 km divide a distância do mapa pela escala, invertendo a relação — na escala 1:25.000, o terreno é maior que o mapa, não menor.',
  },
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: 'Em uma carta topográfica na escala 1:50.000, um estabelecimento agropecuário retangular mede, sobre o papel, 4 cm de comprimento por 3 cm de largura. A área real desse estabelecimento, em quilômetros quadrados, é de:',
    correct: '3 km².',
    distractors: [
      '6 km².',
      '7 km².',
      '1,5 km².',
      '12 km².',
    ],
    explanation: 'Convertem-se primeiro os lados: 4 cm no mapa valem 4 × 50.000 = 200.000 cm = 2 km; 3 cm valem 3 × 50.000 = 150.000 cm = 1,5 km. A área real é 2 km × 1,5 km = 3 km². O distrator mais atraente, 6 km², multiplica a área do papel (12 cm²) uma única vez pelo fator linear da escala (1 cm = 0,5 km), fazendo 12 × 0,5 = 6 e esquecendo que, em área, o fator de escala entra ao quadrado: o correto é 12 × 0,5² = 12 × 0,25 = 3 km². O distrator de 7 km² entrega o perímetro real (2 + 1,5 + 2 + 1,5) no lugar da área.',
  },
  {
    topicId: 'ibge-rec-mat-14', topicTitle: MAT14,
    statement: 'Um croqui de um bairro usa a seguinte legenda: ■ = posto de coleta; ● = escola; ▲ = ponte interditada. As ruas formam uma grade de quadras quadradas de 200 m de lado. O posto (■) fica em um cruzamento; a escola (●) fica 3 quadras a leste e 2 quadras ao norte do posto. A ponte interditada (▲) está no trecho da rua mais ao sul que liga o cruzamento situado 2 quadras a leste do posto ao cruzamento situado 3 quadras a leste do posto. Caminhando apenas pelas ruas, a menor distância de um trajeto permitido do posto até a escola é de:',
    correct: '1.000 m.',
    distractors: [
      '1.400 m.',
      '600 m.',
      '721 m, aproximadamente.',
      '400 m.',
    ],
    explanation: 'Pelas ruas da grade, qualquer trajeto do posto à escola precisa avançar 3 quadras para leste e 2 para o norte, totalizando 5 quadras, em qualquer ordem: 5 × 200 m = 1.000 m. A ponte interditada bloqueia apenas o trecho final da rua mais ao sul; basta ir primeiro para o norte (2 quadras) e depois para o leste (3 quadras) para evitá-la sem alongar o caminho. O distrator de 1.400 m supõe um desvio desnecessário de 2 quadras; o de 600 m conta só o deslocamento para leste; e o de 721 m é a distância em linha reta (diagonal), impossível de percorrer pelas ruas.',
  },
];

const SEQ_BY_TOPIC = new Map<string, number>();

export const IBGE_HARD_MATEMATICA_B: Question[] = SEEDS.map((seed, index) => {
  const topicNumber = seed.topicId.slice(-2);
  const seq = (SEQ_BY_TOPIC.get(seed.topicId) ?? 0) + 1;
  SEQ_BY_TOPIC.set(seed.topicId, seq);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-hard-mat${topicNumber}-${String(seq).padStart(2, '0')}`,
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
