import { Difficulty, Question, SubjectId } from '../types';

/**
 * Lote autoral ENEM/ITA — Natureza, Inglês e Matemática ITA, gargalos de
 * repetição de modelo do simulado (auditoria 2027-01-01: ENEM Física 11
 * modelos/15 vagas, Química 8/15, Biologia 7 modelos/15; ITA Inglês 5/12,
 * Física 10 modelos/12, Química 9/12, Matemática 12 modelos/12).
 *
 * Física, Química e Inglês são disciplinas dos dois exames: as questões
 * compartilhadas não têm examInfo.contestId e trazem banca ENEM / ITA, o
 * que as torna compatíveis e direcionadas aos dois concursos (e a nenhum
 * outro, pois nenhum outro edital embutido tem essas disciplinas).
 * Biologia é só do ENEM e Matemática ITA é só do ITA, com contestId.
 * Gabarito rotaciona (index % 5); 5 alternativas, padrão dos dois exames.
 */

type Seed = {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  topicTitle: string;
  difficulty: Difficulty;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
  contestId?: 'enem-2026' | 'ita-2027';
};

const FIS1 = 'Mecânica Clássica, Dinâmica, Energia, Impulso e Gravitação';
const FIS2 = 'Hidrostática, Termologia, Termodinâmica, Óptica e Ondas';
const FIS3 = 'Eletrostática, Circuitos Elétricos, Eletromagnetismo e Física Moderna';
const QUI1 = 'Atomística, Tabela Periódica, Ligações, Inorgânica e Estequiometria';
const QUI2 = 'Físico-Química: Soluções, Termoquímica, Cinética, Equilíbrio e Eletroquímica';
const QUI3 = 'Química Orgânica, Isomeria, Reações, Polímeros e Química Ambiental';
const BIO1 = 'Ecologia, Ciclos Biogeoquímicos, Evolução e Origem da Vida';
const BIO2 = 'Bioquímica, Citologia, Metabolismo, Genética e Biotecnologia';
const BIO3 = 'Fisiologia Humana, Botânica, Microbiologia e Imunologia';
const ING1 = 'Leitura Instrumental, Charges, Poemas e Inferência (ENEM)';
const ING2 = 'Gramática Avançada ITA: Tenses, Modals, Conditionals, Passive & Phrasal Verbs';
const ING3 = 'Conectores, Coesão Discursiva e Textos Científicos/Aeroespaciais';
const ITAM1 = 'Números Complexos, Raízes da Unidade, Polinômios e Equações Algébricas';
const ITAM2 = 'Matrizes, Determinantes, Característica (Posto), Sistemas e Combinatória';
const ITAM3 = 'Geometria Analítica, Cônicas, Trigonometria Avançada e Noções de Cálculo';

const SEEDS: Seed[] = [
  // ---------------- Física (ENEM/ITA) ----------------
  {
    id: 'enem-ita-aut-fis-01', subjectId: 'fisica', topicId: 'fis-1', topicTitle: FIS1, difficulty: 'medio',
    statement: 'Um carrinho de montanha-russa, de massa 200 kg, parte do repouso no ponto mais alto do trilho, a 20 m de altura em relação ao ponto mais baixo. Desprezando atritos e a resistência do ar e adotando g = 10 m/s², o carrinho desce e atinge o ponto mais baixo.\n\nA velocidade do carrinho no ponto mais baixo é de:',
    correct: '20 m/s.',
    distractors: ['10 m/s.', '14 m/s.', '28 m/s.', '40 m/s.'],
    explanation: 'Sem atrito, a energia mecânica se conserva: a energia potencial gravitacional no topo vira energia cinética embaixo. m·g·h = m·v²/2, a massa cancela e v = raiz quadrada de 2·g·h = raiz de 2·10·20 = raiz de 400 = 20 m/s. A pegadinha é esquecer o fator 2 e obter cerca de 14 m/s, ou incluir a massa sem necessidade.',
  },
  {
    id: 'enem-ita-aut-fis-02', subjectId: 'fisica', topicId: 'fis-1', topicTitle: FIS1, difficulty: 'dificil',
    statement: 'Um bloco de 2 kg desliza sobre uma superfície horizontal com velocidade inicial de 10 m/s. O coeficiente de atrito cinético entre o bloco e a superfície é 0,25 e adota-se g = 10 m/s². Não há outras forças horizontais atuando.\n\nA distância percorrida pelo bloco até parar é de:',
    correct: '20 m.',
    distractors: ['5 m.', '10 m.', '25 m.', '40 m.'],
    explanation: 'A força de atrito vale μ·m·g = 0,25·2·10 = 5 N e produz desaceleração a = F/m = 2,5 m/s². Por Torricelli, v² = v0² − 2·a·d, logo 0 = 100 − 5·d e d = 20 m. Também sai por energia: o trabalho do atrito dissipa a energia cinética inicial de 100 J ao longo de 20 m a 5 N.',
  },
  {
    id: 'enem-ita-aut-fis-03', subjectId: 'fisica', topicId: 'fis-2', topicTitle: FIS2, difficulty: 'medio',
    statement: 'Um mergulhador desce em um lago de água doce até 15 m de profundidade. A pressão atmosférica na superfície vale 1,0 × 10⁵ Pa, a densidade da água é 1.000 kg/m³ e adota-se g = 10 m/s².\n\nA pressão total sobre o mergulhador nessa profundidade é de:',
    correct: '2,5 × 10⁵ Pa.',
    distractors: ['1,5 × 10⁵ Pa.', '1,0 × 10⁵ Pa.', '3,0 × 10⁵ Pa.', '1,5 × 10⁶ Pa.'],
    explanation: 'Pelo teorema de Stevin, a pressão cresce com a profundidade: P = P0 + d·g·h = 1,0×10⁵ + 1.000·10·15 = 1,0×10⁵ + 1,5×10⁵ = 2,5×10⁵ Pa, cerca de 2,5 atmosferas. A pegadinha é somar só a coluna de água e esquecer a pressão atmosférica que já atua na superfície.',
  },
  {
    id: 'enem-ita-aut-fis-04', subjectId: 'fisica', topicId: 'fis-2', topicTitle: FIS2, difficulty: 'facil',
    statement: 'Um aparelho de ultrassom emite ondas sonoras de frequência 2 MHz, isto é, 2 × 10⁶ Hz, que se propagam nos tecidos do corpo com velocidade aproximada de 1.500 m/s.\n\nO comprimento de onda dessas ondas nos tecidos é de:',
    correct: '0,75 mm.',
    distractors: ['0,75 m.', '7,5 mm.', '75 mm.', '3,0 mm.'],
    explanation: 'Da equação fundamental da ondulatória, v = λ·f, logo λ = v/f = 1.500 / (2×10⁶) = 7,5×10⁻⁴ m = 0,75 mm. Comprimentos de onda submilimétricos permitem imagens com boa resolução, pois detalhes menores que o comprimento de onda não são bem distinguidos. A pegadinha é a conversão de metros para milímetros.',
  },
  {
    id: 'enem-ita-aut-fis-05', subjectId: 'fisica', topicId: 'fis-3', topicTitle: FIS3, difficulty: 'medio',
    statement: 'Em uma instalação residencial, dois resistores de 6 Ω e 3 Ω são ligados em paralelo a uma fonte ideal de 12 V, que mantém a tensão constante independentemente da corrente fornecida.\n\nA corrente total fornecida pela fonte é de:',
    correct: '6 A.',
    distractors: ['1,3 A.', '2 A.', '4 A.', '9 A.'],
    explanation: 'Em paralelo, cada resistor recebe os 12 V inteiros: as correntes são 12/6 = 2 A e 12/3 = 4 A, somando 6 A na fonte. Pela resistência equivalente, 1/Req = 1/6 + 1/3 = 1/2, Req = 2 Ω e i = 12/2 = 6 A. A pegadinha é somar as resistências como se estivessem em série, o que daria cerca de 1,3 A.',
  },
  // ---------------- Química (ENEM/ITA) ----------------
  {
    id: 'enem-ita-aut-qui-01', subjectId: 'quimica', topicId: 'qui-1', topicTitle: QUI1, difficulty: 'medio',
    statement: 'Na reação de formação da amônia, N₂ + 3 H₂ → 2 NH₃, um reator é alimentado com 28 g de N₂ e 9 g de H₂. As massas molares são N₂ = 28 g/mol, H₂ = 2 g/mol e NH₃ = 17 g/mol, e a reação ocorre até o consumo completo do reagente limitante.\n\nA massa de amônia formada é de:',
    correct: '34 g.',
    distractors: ['17 g.', '37 g.', '51 g.', '68 g.'],
    explanation: 'Há 1 mol de N₂ e 4,5 mol de H₂. A estequiometria pede 3 mol de H₂ por mol de N₂, logo o N₂ é o limitante e o H₂ sobra. Formam-se 2 mol de NH₃, ou seja, 2 × 17 = 34 g. A pegadinha é usar o H₂ como base e obter 51 g, ignorando que ele está em excesso; a massa total inicial, 37 g, também não é a do produto.',
  },
  {
    id: 'enem-ita-aut-qui-02', subjectId: 'quimica', topicId: 'qui-1', topicTitle: QUI1, difficulty: 'facil',
    statement: 'Um técnico precisa remover uma mancha de óleo mineral, substância apolar, de uma peça metálica. Ele dispõe de água, de etanol e de um solvente orgânico apolar semelhante ao usado em tintas.\n\nPela regra de solubilidade, o solvente mais eficiente para dissolver a mancha é:',
    correct: 'o solvente apolar, pois substâncias de polaridade semelhante tendem a se dissolver mutuamente.',
    distractors: [
      'a água, pois sua polaridade elevada atrai qualquer tipo de sujeira.',
      'o etanol puro, pois ele dissolve igualmente bem todas as substâncias.',
      'a água aquecida, pois o calor transforma óleo apolar em substância polar.',
      'nenhum deles, pois óleos são insolúveis em qualquer solvente conhecido.',
    ],
    explanation: 'Vale a regra semelhante dissolve semelhante: moléculas apolares do óleo interagem por forças de dispersão com um solvente apolar, enquanto a água, polar e com ligações de hidrogênio, repele o óleo. É o mesmo princípio dos detergentes, cuja molécula tem parte polar e parte apolar para pontear gordura e água.',
  },
  {
    id: 'enem-ita-aut-qui-03', subjectId: 'quimica', topicId: 'qui-2', topicTitle: QUI2, difficulty: 'dificil',
    statement: 'Uma solução de ácido forte tem pH igual a 2. Um estudante retira uma amostra e a dilui com água pura até que o volume final seja 100 vezes o volume inicial, mantida a temperatura.\n\nO pH da solução diluída passa a ser, aproximadamente:',
    correct: '4.',
    distractors: ['2.', '3.', '6.', '200.'],
    explanation: 'pH 2 significa concentração de H+ de 10⁻² mol/L. Diluir 100 vezes reduz a concentração para 10⁻⁴ mol/L, e o pH, escala logarítmica, sobe duas unidades, para 4. A pegadinha é tratar o pH como escala linear: multiplicar ou dividir o valor por 100, ou somar apenas uma unidade por diluição.',
  },
  {
    id: 'enem-ita-aut-qui-04', subjectId: 'quimica', topicId: 'qui-2', topicTitle: QUI2, difficulty: 'medio',
    statement: 'O equilíbrio 2 NO₂(g) ⇌ N₂O₄(g) é exotérmico no sentido de formação do N₂O₄. O NO₂ é um gás castanho e o N₂O₄ é incolor. Um frasco fechado com a mistura em equilíbrio é colocado em banho de gelo.\n\nAo resfriar o frasco, observa-se que a cor castanha:',
    correct: 'enfraquece, pois o equilíbrio se desloca para a formação de N₂O₄, liberando calor.',
    distractors: [
      'intensifica-se, pois o frio favorece a decomposição do N₂O₄ em NO₂ castanho.',
      'permanece igual, pois temperatura não altera equilíbrios gasosos.',
      'desaparece de imediato e por completo, pois todo o NO₂ se converte sem deixar resíduo.',
      'enfraquece apenas se a pressão do frasco for reduzida ao mesmo tempo.',
    ],
    explanation: 'Pelo princípio de Le Chatelier, retirar calor favorece o sentido que libera calor, o exotérmico: forma-se mais N₂O₄ incolor e consome-se NO₂ castanho, clareando a mistura. O equilíbrio se desloca, mas não se completa: NO₂ e N₂O₄ continuam coexistindo em novas proporções.',
  },
  {
    id: 'enem-ita-aut-qui-05', subjectId: 'quimica', topicId: 'qui-2', topicTitle: QUI2, difficulty: 'medio',
    statement: 'Cascos de navios e tubulações enterradas de aço recebem blocos de zinco metálico ligados à estrutura. Com o tempo, os blocos de zinco se desgastam e são substituídos, enquanto o aço permanece protegido da corrosão.\n\nA proteção funciona porque o zinco:',
    correct: 'oxida-se preferencialmente ao ferro, atuando como ânodo de sacrifício.',
    distractors: [
      'reduz o ferro já oxidado, revertendo a ferrugem formada na estrutura.',
      'forma uma película impermeável que impede qualquer contato do aço com a água.',
      'eleva o pH da água do mar até neutralizar todos os agentes corrosivos.',
      'impede a passagem de elétrons entre o aço e o meio, isolando eletricamente o casco.',
    ],
    explanation: 'O zinco tem maior tendência a oxidar que o ferro; ligado ao aço, ele funciona como ânodo de sacrifício da pilha de corrosão, cedendo elétrons e protegendo catodicamente a estrutura, que vira cátodo e não se oxida. É proteção eletroquímica, não barreira física como pintura, embora ambas sejam combinadas na prática.',
  },
  {
    id: 'enem-ita-aut-qui-06', subjectId: 'quimica', topicId: 'qui-3', topicTitle: QUI3, difficulty: 'medio',
    statement: 'O biodiesel é produzido pela reação de óleos vegetais, que são ésteres de ácidos graxos com glicerol, com um álcool de cadeia curta, como o metanol, na presença de catalisador. Além do biodiesel, forma-se glicerina como coproduto.\n\nA reação descrita é denominada:',
    correct: 'transesterificação, troca do álcool do éster original pelo álcool adicionado.',
    distractors: [
      'saponificação, formação de sabão pela reação de éster com base forte.',
      'esterificação direta, formação de éster a partir de ácido carboxílico e álcool.',
      'hidrogenação catalítica, adição de hidrogênio às duplas ligações do óleo.',
      'fermentação alcoólica, conversão de açúcares em etanol por microrganismos.',
    ],
    explanation: 'Na transesterificação, os triglicerídeos do óleo trocam o glicerol por metanol ou etanol, gerando ésteres metílicos ou etílicos, o biodiesel, e glicerina. Saponificação usaria base e produziria sabão; hidrogenação saturaria duplas ligações, como na margarina; fermentação produz etanol a partir de açúcares.',
  },
  {
    id: 'enem-ita-aut-qui-07', subjectId: 'quimica', topicId: 'qui-3', topicTitle: QUI3, difficulty: 'dificil',
    statement: 'Certa molécula de fármaco possui um carbono ligado a quatro grupos diferentes entre si. Suas duas formas espaciais são imagens especulares não sobreponíveis, e apenas uma delas se encaixa no receptor biológico responsável pelo efeito terapêutico, enquanto a outra é inativa.\n\nO fenômeno descrito é um caso de:',
    correct: 'isomeria óptica, com enantiômeros de atividades biológicas distintas.',
    distractors: [
      'isomeria de cadeia, com esqueletos carbônicos diferentes entre os isômeros.',
      'isomeria geométrica cis-trans, típica de alcenos com dupla ligação.',
      'tautomeria, com equilíbrio entre formas cetônica e enólica da molécula.',
      'isomeria de função, com grupos funcionais diferentes na mesma fórmula.',
    ],
    explanation: 'Carbono com quatro ligantes diferentes é centro quiral e gera enantiômeros, imagens especulares não sobreponíveis que desviam a luz polarizada em sentidos opostos. Como receptores biológicos são quirais, um enantiômero pode ser ativo e o outro inativo ou até nocivo, razão de fármacos enantiopuros.',
  },
  // ---------------- Biologia (ENEM) ----------------
  {
    id: 'enem-ita-aut-bio-01', subjectId: 'biologia', topicId: 'bio-1', topicTitle: BIO1, difficulty: 'medio', contestId: 'enem-2026',
    statement: 'Após o abandono de uma área de pastagem, surgem primeiro gramíneas e arbustos de crescimento rápido, depois árvores pioneiras de vida curta e, ao longo de décadas, espécies de floresta madura, com aumento da biomassa, da sombra e da diversidade de animais.\n\nO processo descrito é denominado:',
    correct: 'sucessão ecológica secundária, com substituição gradual de comunidades até estágios mais complexos.',
    distractors: [
      'sucessão ecológica primária, pois o solo foi completamente destruído pela pastagem.',
      'eutrofização, pelo acúmulo de nutrientes que favorece algas e plantas aquáticas.',
      'especiação alopátrica, pela formação de novas espécies isoladas geograficamente.',
      'deriva genética, pela mudança aleatória de frequências gênicas em população pequena.',
    ],
    explanation: 'Como já havia solo e banco de sementes, trata-se de sucessão secundária: comunidades pioneiras modificam luz, solo e umidade, permitindo a entrada de espécies mais exigentes até uma comunidade clímax relativamente estável. Sucessão primária parte de rocha nua ou areia sem solo, como em dunas e lava resfriada.',
  },
  {
    id: 'enem-ita-aut-bio-02', subjectId: 'biologia', topicId: 'bio-1', topicTitle: BIO1, difficulty: 'medio', contestId: 'enem-2026',
    statement: 'Agricultores plantam leguminosas, como feijão e soja, em rotação com outras culturas para recuperar solos pobres em nitrogênio. Nas raízes dessas plantas vivem bactérias capazes de converter o nitrogênio gasoso do ar em compostos aproveitáveis, em troca de açúcares produzidos pela fotossíntese.\n\nA relação entre leguminosas e bactérias é um exemplo de:',
    correct: 'mutualismo, com benefício recíproco e papel central no ciclo do nitrogênio.',
    distractors: [
      'parasitismo, pois as bactérias retiram nutrientes sem oferecer vantagem à planta.',
      'competição, pois planta e bactérias disputam o mesmo nitrogênio do solo.',
      'predação, pois as raízes capturam e digerem as bactérias do solo.',
      'comensalismo, pois apenas as bactérias se beneficiam da associação.',
    ],
    explanation: 'Bactérias do gênero Rhizobium fixam N₂ atmosférico em formas assimiláveis pela planta, que fornece carboidratos e abrigo nos nódulos radiculares: benefício mútuo, mutualismo. Essa fixação biológica sustenta a fertilidade natural e reduz a necessidade de fertilizantes nitrogenados industriais.',
  },
  {
    id: 'enem-ita-aut-bio-03', subjectId: 'biologia', topicId: 'bio-1', topicTitle: BIO1, difficulty: 'dificil', contestId: 'enem-2026',
    statement: 'Uma população de roedores foi dividida pelo surgimento de um rio largo em duas populações que não mais se cruzam. Ao longo de muitas gerações, mutações e seleção natural em ambientes diferentes acumularam diferenças genéticas, até que, mesmo reencontrando-se, os indivíduos não geravam descendentes férteis entre si.\n\nO processo que levou à formação de duas espécies é denominado:',
    correct: 'especiação alopátrica, iniciada pelo isolamento geográfico entre as populações.',
    distractors: [
      'especiação simpátrica, ocorrida sem qualquer barreira geográfica entre os grupos.',
      'convergência evolutiva, com semelhanças surgidas em linhagens não aparentadas.',
      'hibridização fértil permanente, com fusão completa das duas populações.',
      'lamarckismo, com herança dos caracteres adquiridos pelo uso e desuso.',
    ],
    explanation: 'O isolamento geográfico interrompe o fluxo gênico e permite divergência genética independente até surgir isolamento reprodutivo: é a especiação alopátrica. Na simpátrica, a divergência ocorre no mesmo território, comum em plantas por poliploidia. Convergência produz semelhanças por pressões semelhantes, não novas espécies irmãs.',
  },
  {
    id: 'enem-ita-aut-bio-04', subjectId: 'biologia', topicId: 'bio-2', topicTitle: BIO2, difficulty: 'medio', contestId: 'enem-2026',
    statement: 'Hemácias humanas colocadas em uma solução com concentração de sais muito maior que a do interior da célula murcham e encolhem, enquanto em solução muito diluída incham e podem romper-se.\n\nO movimento de água responsável por essas alterações é a:',
    correct: 'osmose, passagem de água do meio menos concentrado para o mais concentrado através da membrana.',
    distractors: [
      'difusão facilitada de sais, do meio mais concentrado para o menos concentrado.',
      'bomba de sódio e potássio, que transporta água ativamente para fora da célula.',
      'endocitose, englobamento de gotículas da solução pela membrana celular.',
      'plasmólise irreversível causada pela entrada de sais no interior da hemácia.',
    ],
    explanation: 'Na osmose, a água atravessa a membrana semipermeável do meio hipotônico para o hipertônico. Em solução hipertônica, a hemácia perde água e murcha; em hipotônica, ganha água, incha e pode sofrer hemólise. Sais não atravessam livremente a membrana; quem se move em massa é o solvente.',
  },
  {
    id: 'enem-ita-aut-bio-05', subjectId: 'biologia', topicId: 'bio-2', topicTitle: BIO2, difficulty: 'medio', contestId: 'enem-2026',
    statement: 'Uma enzima digestiva atua com velocidade máxima a 37 °C e pH próximo do neutro. Ao ser aquecida a 80 °C, sua atividade cai a zero e não se recupera mesmo após o resfriamento da amostra.\n\nA perda irreversível de atividade explica-se porque o calor excessivo:',
    correct: 'desnatura a enzima, alterando sua estrutura tridimensional e o sítio ativo.',
    distractors: [
      'consome o substrato, impedindo qualquer reação posterior no tubo de ensaio.',
      'transforma a enzima em produto da reação, que se acumula no meio.',
      'aumenta a energia de ativação até o substrato se decompor espontaneamente.',
      'neutraliza o pH da solução, tornando-o incompatível com proteínas.',
    ],
    explanation: 'Enzimas são proteínas cuja função depende da forma tridimensional e do sítio ativo. Calor ou pH extremos rompem ligações fracas que mantêm essa forma, desnaturando a enzima de modo geralmente irreversível. Por isso febres muito altas e conservação de alimentos por calor têm efeitos biológicos importantes.',
  },
  {
    id: 'enem-ita-aut-bio-06', subjectId: 'biologia', topicId: 'bio-2', topicTitle: BIO2, difficulty: 'dificil', contestId: 'enem-2026',
    statement: 'O daltonismo é determinado por gene recessivo localizado no cromossomo X. Um homem daltônico casa-se com uma mulher de visão normal, sem histórico de daltonismo na família e considerada homozigota para o gene normal.\n\nA probabilidade de os filhos homens desse casal serem daltônicos é de:',
    correct: '0%, pois os filhos recebem do pai o cromossomo Y e da mãe um X com gene normal.',
    distractors: [
      '25%, pois apenas um quarto dos filhos herda o gene recessivo do pai.',
      '50%, pois metade dos filhos homens recebe o X alterado do pai daltônico.',
      '75%, pois o gene recessivo se expressa na maioria dos descendentes.',
      '100%, pois todos os filhos de pai daltônico herdam a condição.',
    ],
    explanation: 'Filhos homens recebem Y do pai e X da mãe; como a mãe é homozigota normal, todos os filhos têm visão normal. As filhas recebem o X alterado do pai e um X normal da mãe, sendo portadoras heterozigotas, em geral com visão normal. A pegadinha é supor que o pai transmite o X também aos filhos homens.',
  },
  {
    id: 'enem-ita-aut-bio-07', subjectId: 'biologia', topicId: 'bio-3', topicTitle: BIO3, difficulty: 'medio', contestId: 'enem-2026',
    statement: 'Após a primeira dose de uma vacina, o organismo produz anticorpos lentamente e em quantidade moderada. Meses depois, diante de uma segunda dose ou do contato com o patógeno, a produção de anticorpos é muito mais rápida e intensa que na primeira exposição.\n\nA resposta mais vigorosa na segunda exposição deve-se à:',
    correct: 'memória imunológica, com linfócitos de memória prontos para responder ao antígeno.',
    distractors: [
      'presença de anticorpos prontos injetados pela vacina, que se multiplicam no sangue.',
      'ação imediata de antibióticos contidos na vacina contra o patógeno.',
      'tolerância imunológica, que impede qualquer reação ao antígeno conhecido.',
      'produção de hemácias especializadas em capturar vírus e bactérias.',
    ],
    explanation: 'Na resposta primária, linfócitos B e T específicos são selecionados e geram células efetoras e de memória. No reencontro com o antígeno, as células de memória respondem rápido e em grande escala: é a base das vacinas e dos reforços. Anticorpos prontos injetados seriam soro, imunização passiva e temporária.',
  },
  {
    id: 'enem-ita-aut-bio-08', subjectId: 'biologia', topicId: 'bio-3', topicTitle: BIO3, difficulty: 'medio', contestId: 'enem-2026',
    statement: 'Após uma refeição rica em carboidratos, a glicose no sangue aumenta e o pâncreas libera um hormônio que estimula células do fígado e dos músculos a captar glicose e armazená-la como glicogênio, reduzindo a glicemia. Em jejum prolongado, outro hormônio pancreático estimula a quebra do glicogênio hepático.\n\nOs hormônios descritos são, respectivamente:',
    correct: 'insulina e glucagon, que atuam de forma antagônica no controle da glicemia.',
    distractors: [
      'glucagon e insulina, que atuam de forma antagônica no controle da glicemia.',
      'adrenalina e tiroxina, responsáveis pelo armazenamento de glicose no fígado.',
      'insulina e adrenalina, produzidas pelas ilhotas pancreáticas em jejum.',
      'progesterona e testosterona, que regulam a glicemia após as refeições.',
    ],
    explanation: 'A insulina, das células beta pancreáticas, baixa a glicemia promovendo captação e armazenamento de glicose; o glucagon, das células alfa, eleva a glicemia estimulando a glicogenólise hepática no jejum. Falha na produção ou na ação da insulina caracteriza o diabetes mellitus. A pegadinha é inverter a ordem dos dois hormônios.',
  },
  // ---------------- Inglês (ENEM/ITA) ----------------
  {
    id: 'enem-ita-aut-ing-01', subjectId: 'ingles', topicId: 'ing-1', topicTitle: ING1, difficulty: 'medio',
    statement: 'Read the text.\n\n“Cities are planting trees along avenues not only for shade. Urban forests lower street temperatures, absorb rainwater that would otherwise flood drains, and give residents places to walk and meet. Planners warn, however, that planting is only the first step: young trees need years of care to survive.”\n\nThe main idea of the text is that urban trees:',
    correct: 'provide several benefits to cities, but require long-term care to survive.',
    distractors: [
      'are planted mainly to decorate avenues in wealthy neighborhoods.',
      'should replace drainage systems in every large city.',
      'need no maintenance after being planted by city planners.',
      'make walking impossible because roots damage the sidewalks.',
    ],
    explanation: 'O texto lista benefícios das árvores urbanas (sombra, resfriamento, absorção de água da chuva, espaços de convivência) e fecha com a advertência de que plantar é só o primeiro passo, pois árvores jovens precisam de anos de cuidado. A ideia principal combina benefício e condição; as demais alternativas isolam um detalhe ou invertem o sentido.',
  },
  {
    id: 'enem-ita-aut-ing-02', subjectId: 'ingles', topicId: 'ing-1', topicTitle: ING1, difficulty: 'medio',
    statement: 'Read the sentence.\n\n“The engineers tested the new bridge under extreme loads. They published the results so that other teams could repeat the procedure and check them.”\n\nIn the second sentence, the word “them” refers to:',
    correct: 'the results of the tests.',
    distractors: [
      'the engineers who tested the bridge.',
      'the extreme loads applied to the bridge.',
      'the other teams mentioned in the sentence.',
      'the bridges built by other teams.',
    ],
    explanation: 'O pronome them retoma o objeto publicado e que pode ser verificado: the results. Engenheiros e outras equipes são pessoas, mas não são o que se publica nem se confere; as cargas extremas são condição do teste. Em leitura instrumental, rastrear a referência pronominal evita atribuir ações ao sujeito errado.',
  },
  {
    id: 'enem-ita-aut-ing-03', subjectId: 'ingles', topicId: 'ing-1', topicTitle: ING1, difficulty: 'facil',
    statement: 'Read the sentence.\n\n“Although the committee approved the budget, several members remained reluctant to start the project before the final report was ready.”\n\nThe word “reluctant” is closest in meaning to:',
    correct: 'unwilling or hesitant.',
    distractors: [
      'eager and enthusiastic.',
      'completely indifferent.',
      'officially responsible.',
      'technically prepared.',
    ],
    explanation: 'Reluctant significa relutante, hesitante, pouco disposto: os membros aprovaram o orçamento, mas hesitavam em começar antes do relatório final. O conector although, de contraste, ajuda a inferir o sentido oposto a eager (ansioso por fazer). Vocabulário em contexto é cobrado por inferência, não por tradução isolada.',
  },
  {
    id: 'enem-ita-aut-ing-04', subjectId: 'ingles', topicId: 'ing-2', topicTitle: ING2, difficulty: 'dificil',
    statement: 'Choose the option that correctly reports the sentence in indirect speech.\n\nDirect: “We will launch the satellite next month,” the director said.',
    correct: 'The director said that they would launch the satellite the following month.',
    distractors: [
      'The director said that they will launch the satellite next month.',
      'The director said that we would launch the satellite next month.',
      'The director said that they would launched the satellite the following month.',
      'The director told that they would launch the satellite the following month.',
    ],
    explanation: 'No discurso indireto com verbo introdutor no passado, will recua para would, we vira they (quem fala é a equipe do diretor) e next month vira the following month. Além disso, say não pede objeto pessoal: diz-se said that, enquanto tell exige objeto, como told us that.',
  },
  {
    id: 'enem-ita-aut-ing-05', subjectId: 'ingles', topicId: 'ing-2', topicTitle: ING2, difficulty: 'medio',
    statement: 'Choose the option that correctly completes the sentence.\n\n“The researcher ____ laboratory produced the new material received an international award.”',
    correct: 'whose',
    distractors: ['who', 'whom', 'which', 'what'],
    explanation: 'Whose é o pronome relativo possessivo: o laboratório da pesquisadora, whose laboratory. Who exerceria função de sujeito e exigiria verbo logo depois; whom é objeto; which refere-se a coisas sem posse; what não funciona como relativo nesse contexto. É estrutura clássica de gramática avançada do ITA.',
  },
  {
    id: 'enem-ita-aut-ing-06', subjectId: 'ingles', topicId: 'ing-3', topicTitle: ING3, difficulty: 'medio',
    statement: 'Choose the option that correctly completes the sentence.\n\n“____ the high cost of the mission, the agency decided to proceed because the scientific returns were considered essential.”',
    correct: 'Despite',
    distractors: ['Although', 'Because of', 'Therefore', 'Unless'],
    explanation: 'Despite é preposição e antecede substantivo ou gerúndio: despite the high cost. Although é conjunção e exigiria oração completa, como although the cost was high. Because of indicaria causa, invertendo a lógica de concessão; therefore e unless não cabem sintaticamente no início dessa estrutura.',
  },
  {
    id: 'enem-ita-aut-ing-07', subjectId: 'ingles', topicId: 'ing-3', topicTitle: ING3, difficulty: 'medio',
    statement: 'Read the sentence.\n\n“Bad weather forced the team to put off the launch, but engineers used the extra days to carry out additional safety checks.”\n\nThe phrasal verbs “put off” and “carry out” mean, respectively:',
    correct: 'postpone and perform.',
    distractors: [
      'cancel permanently and abandon.',
      'accelerate and repeat.',
      'announce and publish.',
      'prevent and avoid.',
    ],
    explanation: 'Put off significa adiar, postergar o lançamento por mau tempo; carry out significa realizar, executar as verificações adicionais de segurança. Phrasal verbs são cobrados pelo sentido no contexto, pois a tradução literal das partículas off e out não entrega o significado do conjunto.',
  },
  // ---------------- Matemática ITA ----------------
  {
    id: 'enem-ita-aut-mat-01', subjectId: 'matematica_ita', topicId: 'ita-mat-2', topicTitle: ITAM2, difficulty: 'dificil', contestId: 'ita-2027',
    statement: 'Considere a matriz quadrada A, de ordem 2, cujas linhas são (2, 1) e (1, 3), e seja I a matriz identidade de ordem 2.\n\nO determinante da matriz A² − 5A + 6I é igual a:',
    correct: '1.',
    distractors: ['0.', '2.', '5.', '6.'],
    explanation: 'Os autovalores de A são raízes de λ² − 5λ + 5 = 0, pois o traço é 5 e o determinante é 5. Para cada autovalor λ, o polinômio λ² − 5λ + 6 vale 1, logo A² − 5A + 6I tem autovalores 1 e 1 e determinante 1. Conferindo direto: A² tem linhas (5, 5) e (5, 10); A² − 5A + 6I tem linhas (1, 0) e (0, 1), ou seja, é a identidade, de determinante 1.',
  },
  {
    id: 'enem-ita-aut-mat-02', subjectId: 'matematica_ita', topicId: 'ita-mat-3', topicTitle: ITAM3, difficulty: 'dificil', contestId: 'ita-2027',
    statement: 'Uma elipse tem focos F₁ = (−3, 0) e F₂ = (3, 0) e passa pelo ponto P = (0, 4) do plano cartesiano.\n\nA excentricidade dessa elipse é igual a:',
    correct: '3/5.',
    distractors: ['3/4.', '4/5.', '5/3.', '9/25.'],
    explanation: 'A distância focal é 2c = 6, logo c = 3. Como P = (0, 4) é vértice do eixo menor, b = 4. Da relação a² = b² + c², vem a² = 16 + 9 = 25 e a = 5. A excentricidade é e = c/a = 3/5. A pegadinha é usar b no denominador, obtendo 3/4, ou inverter a fração.',
  },
  {
    id: 'enem-ita-aut-mat-03', subjectId: 'matematica_ita', topicId: 'ita-mat-1', topicTitle: ITAM1, difficulty: 'dificil', contestId: 'ita-2027',
    statement: 'Seja P(x) um polinômio de coeficientes reais tal que P(1) = 4 e P(−1) = 2. Considere o resto da divisão de P(x) pelo polinômio x² − 1.\n\nEsse resto é o polinômio:',
    correct: 'x + 3.',
    distractors: ['3x + 1.', 'x − 3.', '2x + 2.', '3.'],
    explanation: 'O resto da divisão por um polinômio de grau 2 tem grau no máximo 1: R(x) = ax + b. Como x² − 1 se anula em x = 1 e x = −1, vale P(1) = R(1) = a + b = 4 e P(−1) = R(−1) = −a + b = 2. Somando, 2b = 6, b = 3 e a = 1. Logo, o resto é x + 3, sem precisar conhecer P(x) por inteiro.',
  },
];

export const ENEM_ITA_AUTORAIS_NATUREZA_INGLES: Question[] = SEEDS.map((seed, index) => {
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  const shared = seed.contestId === undefined;
  return {
    id: seed.id,
    subjectId: seed.subjectId,
    topicId: seed.topicId,
    topicTitle: seed.topicTitle,
    difficulty: seed.difficulty,
    source: 'curada',
    banca: shared ? 'ENEM / ITA (autoral)' : seed.contestId === 'enem-2026' ? 'ENEM (autoral)' : 'ITA (autoral)',
    statement: seed.statement,
    options,
    correctIndex: correctPosition,
    explanation: seed.explanation,
    lawRef: shared
      ? 'Matriz ENEM • Natureza/Inglês e programa ITA'
      : seed.contestId === 'enem-2026'
        ? 'Matriz ENEM • Ciências da Natureza'
        : 'ITA • Matemática',
    ...(seed.contestId
      ? {
          examInfo: {
            banca: seed.contestId === 'enem-2026' ? 'INEP / ENEM' : 'ITA / DCTA',
            orgao: seed.contestId === 'enem-2026' ? 'MEC / INEP' : 'ITA',
            ano: 2027,
            cargo: seed.contestId === 'enem-2026' ? 'ENEM 2º Dia — Natureza' : 'ITA 1ª Fase — Matemática',
            contestId: seed.contestId,
          },
        }
      : {}),
  };
});
