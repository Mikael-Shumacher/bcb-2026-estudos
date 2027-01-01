import { Difficulty, Question, SubjectId } from '../types';

/**
 * Questões autorais estilo FGV para as disciplinas magras do BCB
 * (Cidadania, Gestão Pública, Gestão de Pessoas e Direito), cujos tópicos
 * tinham apenas 0–5 questões não-geradas no banco. Meta: cada tópico dessas
 * disciplinas com pelo menos 6 questões não-geradas.
 *
 * Todas com 5 alternativas, gabarito conferido na lei/doutrina citada,
 * explicação que ensina e examInfo.contestId = 'bcb-2026' (não vazam para
 * outros concursos). A posição do gabarito rotaciona entre as alternativas.
 */

type Seed = {
  subjectId: SubjectId;
  topicId: string;
  topicTitle: string;
  difficulty: Difficulty;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
  lawRef?: string;
};

const CID1 = 'Ética no Serviço Público: moral, valores, democracia e função pública';
const CID3 = 'Lei nº 8.112/1990 e alterações: regime disciplinar';
const CID4 = 'Lei nº 8.429/1992: disposições gerais e improbidade administrativa';
const GP1 = 'Estado, Governo e Sociedade';
const GP2 = 'Administração Estratégica, Organização e Departamentalização';
const GP3 = 'Agentes Públicos e Serviço de Atendimento ao Cidadão';
const GP4 = 'Comunicação, Gestão de Conflitos e Governança Pública';
const GPE1 = 'Modelos de Administração Pública e Papel do RH';
const GPE2 = 'Recrutamento e Seleção, Benefícios e Qualidade de Vida';
const GPE3 = 'Gestão de Desempenho e Foco em Resultados';
const GPE4 = 'TD&E e Sistemas de Informações de Recursos Humanos';
const DIR3 = 'Atos Administrativos';
const DIR5 = 'Lei nº 8.112/1990: Regime Disciplinar, Seguridade e Disposições Gerais';

const SEEDS: Seed[] = [
  // ---------------- Cidadania / cid-1 (ética, democracia, função pública) ----------------
  {
    subjectId: 'cidadania', topicId: 'cid-1', topicTitle: CID1, difficulty: 'medio',
    statement: 'Um técnico cumpre literalmente o texto de uma norma interna, mas a utiliza para favorecer um interesse privado, sem qualquer ganho para o serviço. À luz da ética no serviço público, essa conduta é:',
    correct: 'Incompatível com a função pública, pois o servidor deve agir não apenas conforme a lei, mas também com honestidade e voltado ao interesse público.',
    distractors: [
      'Compatível com a ética pública, porque esta se resume ao cumprimento literal das normas.',
      'Questão apenas de moral privada, sem repercussão na esfera funcional.',
      'Responsabilidade exclusiva da chefia que editou a norma interna.',
      'Justificada sempre que produzir ganho de eficiência para a unidade.',
    ],
    explanation: 'Na ética pública, legalidade é piso, não teto: o Decreto nº 1.171/1994 exige decidir entre o legal e o ilegal, o justo e o injusto, o conveniente e o inconveniente, sempre em prol do bem comum. Usar a norma para fim privado viola a finalidade pública e a moralidade administrativa.',
    lawRef: 'Decreto nº 1.171/1994, Seção I, II–III',
  },
  {
    subjectId: 'cidadania', topicId: 'cid-1', topicTitle: CID1, difficulty: 'facil',
    statement: 'No exercício da cidadania em uma democracia, o controle social da Administração Pública caracteriza-se por:',
    correct: 'Permitir que cidadãos e sociedade civil acompanhem, fiscalizem e participem da gestão pública, por meio de transparência, ouvidorias, conselhos e acesso à informação.',
    distractors: [
      'Resumir-se ao voto periódico para escolha dos governantes.',
      'Substituir os órgãos oficiais de controle interno e externo.',
      'Depender de sigilo das informações administrativas para ser eficaz.',
      'Ser exercido exclusivamente por partidos políticos com representação no Congresso.',
    ],
    explanation: 'Cidadania ativa vai além do voto: a CF/88 prevê participação e fiscalização social (ex.: art. 37, § 3º, e Lei de Acesso à Informação), que complementam — sem substituir — o controle interno e o externo (Tribunais de Contas).',
    lawRef: 'CF/88, art. 37, § 3º; Lei nº 12.527/2011',
  },
  {
    subjectId: 'cidadania', topicId: 'cid-1', topicTitle: CID1, difficulty: 'medio',
    statement: 'A moralidade administrativa, prevista no art. 37, caput, da Constituição Federal, distingue-se da moral comum porque:',
    correct: 'É princípio jurídico que impõe probidade, boa-fé e lealdade à instituição, podendo fundamentar a invalidação de ato administrativo.',
    distractors: [
      'Corresponde aos costumes religiosos predominantes na sociedade.',
      'Só é violada quando a conduta também configura crime.',
      'Autoriza afastar a legalidade sempre que o gestor julgar conveniente.',
      'É juízo puramente subjetivo, insuscetível de controle judicial.',
    ],
    explanation: 'A moralidade administrativa é princípio constitucional autônomo (art. 37, caput): exige conduta proba e honesta do agente público e pode ser controlada judicialmente, inclusive por ação popular (art. 5º, LXXIII). Não se confunde com moral social ou religiosa.',
    lawRef: 'CF/88, art. 37, caput',
  },
  {
    subjectId: 'cidadania', topicId: 'cid-1', topicTitle: CID1, difficulty: 'facil',
    statement: 'Fora do horário de trabalho, um servidor exige atendimento privilegiado em estabelecimento privado invocando o cargo que ocupa no Banco Central. Essa conduta:',
    correct: 'Viola a ética da função pública, pois o cargo existe para servir ao cidadão, e não para obter vantagens pessoais.',
    distractors: [
      'É legítima, porque fora do expediente o servidor age apenas como particular.',
      'Só seria irregular se houvesse prejuízo financeiro ao órgão.',
      'É prerrogativa inerente aos cargos da Administração Pública federal.',
      'Depende apenas de autorização prévia da chefia imediata.',
    ],
    explanation: 'O Código de Ética veda usar o cargo, facilidades, amizades, tempo, posição e influências para obter qualquer favorecimento pessoal (Seção II, XV, "a"). A conduta do servidor repercute na imagem da instituição também fora do expediente.',
    lawRef: 'Decreto nº 1.171/1994, Seção II, XV, "a"',
  },

  // ---------------- Cidadania / cid-3 (regime disciplinar) ----------------
  {
    subjectId: 'cidadania', topicId: 'cid-3', topicTitle: CID3, difficulty: 'medio',
    statement: 'Ao tomar conhecimento de ilegalidade praticada por seu superior hierárquico, o servidor, nos termos da Lei nº 8.112/1990, deve:',
    correct: 'Representar contra a ilegalidade, pela via hierárquica, para apreciação da autoridade superior àquela contra a qual é formulada a representação, assegurada ampla defesa ao representado.',
    distractors: [
      'Guardar sigilo absoluto, em razão do dever de lealdade à chefia imediata.',
      'Comunicar o fato apenas ao Ministério Público, pois a representação interna é vedada.',
      'Formular denúncia necessariamente anônima, sob pena de nulidade.',
      'Aguardar a prescrição da ação disciplinar para então relatar o fato.',
    ],
    explanation: 'É dever do servidor representar contra ilegalidade, omissão ou abuso de poder (art. 116, XII). A representação segue a via hierárquica e é apreciada pela autoridade superior à representada, com ampla defesa — lealdade é à instituição, não à pessoa do chefe.',
    lawRef: 'Lei nº 8.112/1990, art. 116, XII e parágrafo único',
  },

  // ---------------- Cidadania / cid-4 (improbidade) ----------------
  {
    subjectId: 'cidadania', topicId: 'cid-4', topicTitle: CID4, difficulty: 'dificil',
    statement: 'Após a Lei nº 14.230/2021, quanto ao rol de condutas dos arts. 9º, 10 e 11 da Lei de Improbidade Administrativa, é correto afirmar que:',
    correct: 'Os róis dos arts. 9º (enriquecimento ilícito) e 10 (prejuízo ao erário) são exemplificativos, enquanto o do art. 11 (violação de princípios) é taxativo.',
    distractors: [
      'Os três róis são taxativos e não admitem qualquer outra conduta.',
      'Os três róis são exemplificativos, inclusive o de violação de princípios.',
      'Apenas o art. 11 é exemplificativo, por conter cláusula geral de princípios.',
      'A lei extinguiu os róis de condutas, punindo qualquer ato desonesto.',
    ],
    explanation: 'Os arts. 9º e 10 usam "notadamente", indicando rol exemplificativo. Já o art. 11, após 2021, só pune as condutas expressamente listadas em seus incisos (rol taxativo), sempre com dolo específico — não há improbidade genérica por violação abstrata de princípio.',
    lawRef: 'Lei nº 8.429/1992, arts. 9º, 10 e 11',
  },
  {
    subjectId: 'cidadania', topicId: 'cid-4', topicTitle: CID4, difficulty: 'medio',
    statement: 'Para ato de improbidade que viola princípios da Administração (art. 11 da Lei nº 8.429/1992), as sanções previstas no art. 12, III, são:',
    correct: 'Multa civil de até 24 vezes o valor da remuneração percebida pelo agente e proibição de contratar com o poder público por até 4 anos.',
    distractors: [
      'Suspensão dos direitos políticos por até 12 anos e perda da função pública.',
      'Multa civil equivalente ao valor do dano e proibição de contratar por até 12 anos.',
      'Suspensão dos direitos políticos por até 14 anos e multa de até 24 remunerações.',
      'Perda dos bens acrescidos ilicitamente e proibição de contratar por até 14 anos.',
    ],
    explanation: 'Art. 12 da Lei nº 8.429/1992: enriquecimento ilícito (I) admite suspensão de direitos políticos até 14 anos; prejuízo ao erário (II), até 12 anos; violação de princípios (III) não prevê suspensão nem perda de função — apenas multa até 24x a remuneração e proibição de contratar até 4 anos.',
    lawRef: 'Lei nº 8.429/1992, art. 12, III',
  },
  {
    subjectId: 'cidadania', topicId: 'cid-4', topicTitle: CID4, difficulty: 'dificil',
    statement: 'Segundo o entendimento do STF (ADI 7.042 e ADI 7.043), a legitimidade para propor a ação de improbidade administrativa é:',
    correct: 'Concorrente entre o Ministério Público e a pessoa jurídica interessada (ente público lesado).',
    distractors: [
      'Exclusiva do Ministério Público, como prevê literalmente o art. 17.',
      'Exclusiva do ente público lesado, cabendo ao MP apenas fiscalizar.',
      'Exclusiva do Tribunal de Contas que apurou o dano.',
      'De qualquer cidadão, por meio de ação popular com pedido de sanções.',
    ],
    explanation: 'A Lei nº 14.230/2021 atribuiu a ação só ao MP (art. 17), mas o STF declarou a inconstitucionalidade dessa exclusividade: a legitimidade é concorrente entre MP e pessoa jurídica lesada, que também pode celebrar acordo de não persecução civil.',
    lawRef: 'Lei nº 8.429/1992, art. 17; STF, ADI 7.042/7.043',
  },
  {
    subjectId: 'cidadania', topicId: 'cid-4', topicTitle: CID4, difficulty: 'dificil',
    statement: 'O acordo de não persecução civil (ANPC), previsto no art. 17-B da Lei de Improbidade, exige, entre outros requisitos:',
    correct: 'O ressarcimento integral do dano e a reversão, à pessoa jurídica lesada, da vantagem indevida obtida, com homologação judicial do acordo.',
    distractors: [
      'Apenas a confissão do agente, dispensado o ressarcimento do dano.',
      'Sigilo absoluto do acordo, sem homologação judicial.',
      'Que seja celebrado somente antes do ajuizamento da ação.',
      'A renúncia do ente lesado a qualquer reparação patrimonial.',
    ],
    explanation: 'Art. 17-B, I e II: o ANPC depende de ressarcimento integral do dano e reversão da vantagem indevida; deve ser ouvido o ente federativo lesado e o acordo é homologado judicialmente. Pode ser celebrado inclusive no curso da ação.',
    lawRef: 'Lei nº 8.429/1992, art. 17-B',
  },

  // ---------------- Gestão Pública / gp-1 (Estado, governo, sociedade) ----------------
  {
    subjectId: 'gestao_publica', topicId: 'gp-1', topicTitle: GP1, difficulty: 'facil',
    statement: 'São elementos constitutivos do Estado, na teoria clássica:',
    correct: 'Povo, território e governo soberano.',
    distractors: [
      'População, território e partidos políticos.',
      'Governo, território e moeda nacional.',
      'Povo, Forças Armadas e Constituição escrita.',
      'Território, soberania popular e sistema eleitoral.',
    ],
    explanation: 'A teoria geral do Estado aponta três elementos: elemento humano (povo), elemento físico (território) e elemento formal (governo dotado de soberania). Constituição escrita e moeda própria não são requisitos de existência do Estado.',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-1', topicTitle: GP1, difficulty: 'facil',
    statement: 'A distinção entre Estado e Governo consiste em que:',
    correct: 'O Estado é a organização político-jurídica permanente da sociedade, enquanto o Governo é o conjunto transitório de agentes e órgãos que exerce o poder em determinado período.',
    distractors: [
      'Estado e Governo são sinônimos, mudando apenas a terminologia conforme a época.',
      'O Governo é permanente e o Estado se renova a cada eleição.',
      'O Estado compreende apenas o Poder Executivo, e o Governo, os três Poderes.',
      'O Governo possui soberania própria, distinta da soberania do Estado.',
    ],
    explanation: 'Governos passam (mandatos, alternância), o Estado permanece: é a pessoa jurídica de direito público interno, titular de direitos e obrigações, representada pelos agentes do governo em exercício.',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-1', topicTitle: GP1, difficulty: 'medio',
    statement: 'São características da forma republicana de governo, em contraste com a monarquia:',
    correct: 'Eletividade dos governantes, temporariedade dos mandatos e responsabilidade política e jurídica dos agentes.',
    distractors: [
      'Hereditariedade, vitaliciedade e irresponsabilidade do chefe de Estado.',
      'Concentração das chefias de Estado e de Governo em uma só pessoa.',
      'Divisão territorial do poder entre entes autônomos.',
      'Dependência do chefe de Governo da confiança do Parlamento.',
    ],
    explanation: 'República (res publica) opõe-se à monarquia: governantes eleitos, mandatos temporários e responsabilidade pelos atos. Concentração de chefias é traço do presidencialismo; divisão territorial, da federação; confiança parlamentar, do parlamentarismo.',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-1', topicTitle: GP1, difficulty: 'medio',
    statement: 'No sistema presidencialista de governo, diferentemente do parlamentarismo:',
    correct: 'O Presidente acumula as chefias de Estado e de Governo, tem mandato fixo e não depende da confiança do Parlamento para permanecer no cargo.',
    distractors: [
      'O chefe de Governo pode ser destituído a qualquer tempo por voto de desconfiança.',
      'As chefias de Estado e de Governo são exercidas por pessoas distintas.',
      'O Presidente é escolhido pelo Parlamento e a ele subordinado.',
      'Não há separação entre os Poderes Executivo e Legislativo.',
    ],
    explanation: 'Presidencialismo: chefia una, mandato fixo e independência em relação ao Legislativo (destituição só por impeachment). No parlamentarismo, o chefe de Governo (primeiro-ministro) depende da confiança da maioria parlamentar.',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-1', topicTitle: GP1, difficulty: 'medio',
    statement: 'Na federação brasileira, os entes federativos (União, estados, Distrito Federal e municípios) caracterizam-se por:',
    correct: 'Autonomia política, administrativa e financeira, com competências repartidas pela Constituição e vínculo federativo indissolúvel.',
    distractors: [
      'Soberania própria, com direito de secessão mediante referendo local.',
      'Subordinação hierárquica integral dos municípios aos estados e destes à União.',
      'Competências definidas por lei ordinária federal, alteráveis a qualquer tempo.',
      'Ausência de autonomia dos municípios, que são meras circunscrições estaduais.',
    ],
    explanation: 'Entes federados têm autonomia (auto-organização, autogoverno e autoadministração), não soberania — esta é da República. O pacto é indissolúvel (art. 1º, CF) e a repartição de competências é constitucional; municípios são entes federativos no Brasil.',
    lawRef: 'CF/88, arts. 1º e 18',
  },

  // ---------------- Gestão Pública / gp-2 (estratégia e estrutura) ----------------
  {
    subjectId: 'gestao_publica', topicId: 'gp-2', topicTitle: GP2, difficulty: 'facil',
    statement: 'Ao agrupar suas unidades regionais por capitais e áreas de atuação (Brasília, São Paulo, Recife, Belém etc.), o Banco Central adota o critério de departamentalização:',
    correct: 'Territorial (geográfico).',
    distractors: ['Funcional.', 'Por produtos ou serviços.', 'Por clientes.', 'Por processos.'],
    explanation: 'Departamentalização territorial agrupa atividades pela área geográfica atendida — típica de órgãos com atuação regional. Funcional agrupa por especialidade (finanças, RH); por clientes, pelo público atendido; por processos, pelas etapas do fluxo de trabalho.',
  },

  // ---------------- Gestão Pública / gp-3 (agentes e atendimento) ----------------
  {
    subjectId: 'gestao_publica', topicId: 'gp-3', topicTitle: GP3, difficulty: 'medio',
    statement: 'Cidadãos convocados transitoriamente para exercer função pública relevante, sem vínculo profissional com o Estado — como mesários eleitorais e jurados — são classificados como agentes:',
    correct: 'Honoríficos.',
    distractors: ['Políticos.', 'Delegados.', 'Credenciados.', 'Administrativos.'],
    explanation: 'Agentes honoríficos exercem função pública transitória por dever cívico, sem vínculo empregatício (mesário, jurado). Delegados são particulares que prestam serviço público por delegação (concessionários); políticos ocupam cargos da estrutura constitucional do Estado.',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-3', topicTitle: GP3, difficulty: 'medio',
    statement: 'A contratação de pessoal por tempo determinado, prevista no art. 37, IX, da Constituição Federal:',
    correct: 'Só é admitida para atender a necessidade temporária de excepcional interesse público, nos casos estabelecidos em lei.',
    distractors: [
      'Pode suprir qualquer vaga permanente, dispensando concurso público.',
      'Gera estabilidade após dois anos de exercício continuado.',
      'Segue obrigatoriamente o regime estatutário da Lei nº 8.112/1990.',
      'Dispensa lei específica, bastando ato discricionário do gestor.',
    ],
    explanation: 'O art. 37, IX é exceção ao concurso público: exige lei definindo os casos e necessidade temporária de excepcional interesse público. Não gera estabilidade nem se presta a preencher cargos permanentes.',
    lawRef: 'CF/88, art. 37, IX',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-3', topicTitle: GP3, difficulty: 'medio',
    statement: 'Segundo a Lei nº 13.460/2017, são direitos básicos do usuário de serviços públicos:',
    correct: 'Ser atendido por ordem de chegada, ressalvadas as prioridades legais, com igualdade de tratamento, acessibilidade e sigilo de suas informações pessoais.',
    distractors: [
      'Escolher livremente o servidor que o atenderá.',
      'Receber resposta imediata e definitiva a qualquer demanda, por mais complexa que seja.',
      'Utilizar todos os serviços públicos gratuitamente, sem exceção.',
      'Ser atendido sem qualquer identificação, inclusive em serviços que exigem cadastro.',
    ],
    explanation: 'O art. 6º da Lei nº 13.460/2017 assegura, entre outros: atendimento por ordem de chegada com prioridades legais, igualdade, acessibilidade, sigilo de informações pessoais e proteção de dados. Não há direito a escolher o atendente nem a resposta instantânea de demandas complexas.',
    lawRef: 'Lei nº 13.460/2017, art. 6º',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-3', topicTitle: GP3, difficulty: 'facil',
    statement: 'Constituem deveres do usuário de serviços públicos, nos termos da Lei nº 13.460/2017:',
    correct: 'Utilizar adequadamente os serviços, proceder com urbanidade e boa-fé, prestar as informações pertinentes e colaborar para a preservação das condições de prestação do serviço.',
    distractors: [
      'Pagar taxa específica para registrar manifestação na ouvidoria.',
      'Renunciar ao direito de reclamação ao utilizar o serviço.',
      'Apresentar sempre documentos originais, vedadas cópias autenticadas.',
      'Arcar com os custos de manutenção das instalações do órgão.',
    ],
    explanation: 'O art. 8º da Lei nº 13.460/2017 lista os deveres do usuário: uso adequado, urbanidade, boa-fé, informações pertinentes e colaboração com a preservação do serviço. Manifestação em ouvidoria é gratuita.',
    lawRef: 'Lei nº 13.460/2017, art. 8º',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-3', topicTitle: GP3, difficulty: 'medio',
    statement: 'Apresentada manifestação à ouvidoria de órgão público federal, o prazo para resposta conclusiva ao usuário, conforme a Lei nº 13.460/2017, é de:',
    correct: '30 dias, prorrogável uma única vez por igual período, mediante justificativa expressa.',
    distractors: [
      '15 dias, prorrogável por igual período.',
      '60 dias, improrrogável.',
      '10 dias úteis, prorrogável por 5 dias úteis.',
      'Não há prazo legal, ficando a resposta a critério do órgão.',
    ],
    explanation: 'Art. 16 da Lei nº 13.460/2017: a ouvidoria deve apresentar resposta conclusiva em até 30 dias, prorrogável uma vez por igual período com justificativa expressa ao usuário.',
    lawRef: 'Lei nº 13.460/2017, art. 16',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-3', topicTitle: GP3, difficulty: 'medio',
    statement: 'Os conselhos de usuários previstos na Lei nº 13.460/2017 têm por função:',
    correct: 'Acompanhar a prestação e avaliar os serviços públicos, com caráter consultivo e participação de representantes dos usuários.',
    distractors: [
      'Deliberar vinculantemente sobre a gestão interna do órgão.',
      'Substituir as ouvidorias no recebimento de reclamações.',
      'Ser compostos exclusivamente por servidores do próprio órgão.',
      'Julgar as contas dos gestores, em substituição ao Tribunal de Contas.',
    ],
    explanation: 'Arts. 18 a 22 da Lei nº 13.460/2017: os conselhos de usuários são instâncias consultivas de participação e controle social sobre a qualidade dos serviços, com representantes da sociedade civil — não gerem o órgão nem substituem ouvidoria ou TCU.',
    lawRef: 'Lei nº 13.460/2017, arts. 18–22',
  },

  // ---------------- Gestão Pública / gp-4 (comunicação, conflitos, governança) ----------------
  {
    subjectId: 'gestao_publica', topicId: 'gp-4', topicTitle: GP4, difficulty: 'medio',
    statement: 'Na gestão de conflitos, a negociação integrativa diferencia-se da distributiva porque:',
    correct: 'Busca ganhos mútuos a partir dos interesses subjacentes das partes, enquanto a distributiva trata o objeto como soma zero, com ganho de um lado e perda do outro.',
    distractors: [
      'Impõe a decisão de um terceiro com poder de julgar o conflito.',
      'Evita qualquer contato entre as partes em conflito.',
      'Prioriza a vitória de uma parte sobre a outra a qualquer custo.',
      'Dispensa comunicação, baseando-se apenas em normas escritas.',
    ],
    explanation: 'Negociação integrativa (ganha-ganha) explora interesses e cria valor conjunto; a distributiva (ganha-perde) reparte um recurso fixo. Arbitragem, ao contrário, entrega a decisão a um terceiro.',
  },
  {
    subjectId: 'gestao_publica', topicId: 'gp-4', topicTitle: GP4, difficulty: 'dificil',
    statement: 'São princípios da governança pública previstos no Decreto nº 9.203/2017:',
    correct: 'Capacidade de resposta, integridade, confiabilidade, melhoria regulatória, prestação de contas e responsabilidade, e transparência.',
    distractors: [
      'Liderança, estratégia e controle.',
      'Legalidade, impessoalidade, moralidade, publicidade e eficiência.',
      'Avaliar, direcionar e monitorar.',
      'Planejar, executar, verificar e agir.',
    ],
    explanation: 'Art. 3º do Decreto nº 9.203/2017 lista os seis princípios da governança. Liderança, estratégia e controle são os mecanismos (art. 5º); LIMPE são princípios constitucionais da Administração (art. 37, CF); avaliar-direcionar-monitorar são funções da governança no referencial do TCU.',
    lawRef: 'Decreto nº 9.203/2017, art. 3º',
  },

  // ---------------- Gestão de Pessoas / gpe-1 (modelos e papel do RH) ----------------
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-1', topicTitle: GPE1, difficulty: 'facil',
    statement: 'O modelo patrimonialista de administração pública caracteriza-se por:',
    correct: 'Confusão entre patrimônio público e privado, cargos tratados como prebendas e práticas como nepotismo e clientelismo.',
    distractors: [
      'Impessoalidade, meritocracia e regras formais escritas.',
      'Foco em resultados, metas e satisfação do cidadão-cliente.',
      'Profissionalização e estabilidade do corpo burocrático.',
      'Descentralização e controle por resultados.',
    ],
    explanation: 'No patrimonialismo, o Estado é extensão do patrimônio do governante: cargos são favores, não há distinção público/privado. A burocracia weberiana surgiu para combater esse modelo; a nova gestão pública, para superar disfunções burocráticas com foco em resultados.',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-1', topicTitle: GPE1, difficulty: 'medio',
    statement: 'São disfunções do modelo burocrático, segundo a literatura clássica (Merton):',
    correct: 'Formalismo excessivo, resistência a mudanças, despersonalização do atendimento e apego às normas como fins em si mesmas.',
    distractors: [
      'Meritocracia, impessoalidade e hierarquia funcional.',
      'Nepotismo, clientelismo e confusão entre público e privado.',
      'Foco exagerado em resultados e metas de desempenho.',
      'Autonomia gerencial e flexibilização de controles.',
    ],
    explanation: 'As disfunções são efeitos não previstos do modelo: o meio (norma, formulário) vira fim, gerando rigidez e atendimento despersonalizado. Meritocracia e impessoalidade são virtudes pretendidas da burocracia, não disfunções.',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-1', topicTitle: GPE1, difficulty: 'medio',
    statement: 'No modelo de papéis do RH de Dave Ulrich, a área de gestão de pessoas atua como:',
    correct: 'Parceiro estratégico, especialista administrativo, defensor dos funcionários e agente de mudança.',
    distractors: [
      'Apenas executora da folha de pagamento e de rotinas trabalhistas.',
      'Fiscalizadora disciplinar exclusiva dos servidores.',
      'Substituta das chefias na avaliação de desempenho das equipes.',
      'Responsável única pela estratégia institucional do órgão.',
    ],
    explanation: 'Ulrich propõe quatro papéis simultâneos: parceiro estratégico (alinhar RH à estratégia), especialista administrativo (processos eficientes), defensor dos funcionários (escuta e engajamento) e agente de mudança (cultura e transformação).',
  },

  // ---------------- Gestão de Pessoas / gpe-2 (R&S, benefícios, QVT) ----------------
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-2', topicTitle: GPE2, difficulty: 'medio',
    statement: 'Sobre o recrutamento interno, é correto afirmar que ele:',
    correct: 'Tende a motivar os servidores e aproveitar o conhecimento da organização, mas pode limitar a entrada de novas ideias e gerar conflitos entre candidatos internos.',
    distractors: [
      'Renova a cultura organizacional com profissionais externos.',
      'É sempre mais caro e demorado que o recrutamento externo.',
      'Dispensa qualquer processo seletivo, por se tratar de pessoal já conhecido.',
      'É vedado na Administração Pública em qualquer hipótese.',
    ],
    explanation: 'Recrutamento interno valoriza o quadro atual, reduz custos e tempo de adaptação, mas pode perpetuar práticas e gerar frustração nos não escolhidos. A renovação cultural é vantagem típica do recrutamento externo. No serviço público, o provimento de cargos efetivos exige concurso (art. 37, II, CF).',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-2', topicTitle: GPE2, difficulty: 'dificil',
    statement: 'Quanto às técnicas de seleção de pessoas, a literatura de gestão de pessoas indica que:',
    correct: 'Entrevistas estruturadas e testes de trabalho (simulações) tendem a ter maior validade preditiva do desempenho futuro do que entrevistas não estruturadas.',
    distractors: [
      'A entrevista livre, sem roteiro, é a técnica mais confiável de seleção.',
      'Grafologia e testes projetivos são os melhores preditores de desempenho.',
      'A seleção deve basear-se apenas na impressão pessoal do entrevistador.',
      'Todas as técnicas seletivas têm exatamente a mesma validade.',
    ],
    explanation: 'Validade preditiva é maior em métodos estruturados e ligados ao trabalho real (entrevista estruturada, amostras de trabalho, testes de conhecimento). Entrevista não estruturada sofre vieses (halo, similaridade) e prediz pior o desempenho.',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-2', topicTitle: GPE2, difficulty: 'medio',
    statement: 'Na análise e descrição de cargos, distingue-se que:',
    correct: 'A descrição detalha tarefas, responsabilidades e condições do cargo, enquanto a especificação define os requisitos exigidos do ocupante (conhecimentos, habilidades e atitudes).',
    distractors: [
      'Descrição e especificação são documentos idênticos, com nomes diferentes.',
      'A descrição trata do perfil do candidato, e a especificação, das tarefas do cargo.',
      'A análise de cargos serve apenas para fixar a remuneração do posto.',
      'O perfil do posto é definido após a seleção, conforme o candidato aprovado.',
    ],
    explanation: 'Descrição = o que o cargo faz; especificação = o que o ocupante precisa ter. Juntas formam o perfil do posto, base para recrutamento, seleção, treinamento, avaliação de desempenho e remuneração.',
  },

  // ---------------- Gestão de Pessoas / gpe-3 (desempenho e resultados) ----------------
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-3', topicTitle: GPE3, difficulty: 'facil',
    statement: 'Um avaliador julga todo o período anual de um servidor apenas pelos fatos das últimas semanas, ignorando o desempenho dos meses anteriores. Esse viés de avaliação denomina-se:',
    correct: 'Erro de recenticidade (efeito de recência).',
    distractors: ['Efeito halo.', 'Tendência central.', 'Erro de severidade.', 'Efeito de contraste.'],
    explanation: 'Recenticidade é superestimar eventos recentes. Halo generaliza uma característica para todos os quesitos; tendência central concentra notas na média; severidade avalia todos com rigor excessivo; contraste compara o avaliado com outros, não com o padrão.',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-3', topicTitle: GPE3, difficulty: 'medio',
    statement: 'O ciclo de gestão de desempenho compreende, em sequência lógica:',
    correct: 'Planejar metas e expectativas, acompanhar e dar feedback, avaliar resultados e reconhecer, recompensar e desenvolver o servidor.',
    distractors: [
      'Avaliar, punir, planejar e só então comunicar as metas.',
      'Apenas a avaliação anual, sem acompanhamento durante o período.',
      'Recompensar antes de definir metas, para motivar a equipe.',
      'Planejar metas sem participação do avaliado e sem feedback.',
    ],
    explanation: 'Gestão de desempenho é processo contínuo: planejamento conjunto de metas, acompanhamento com feedback, avaliação ao final do ciclo e consequências (reconhecimento, desenvolvimento, correção de rumo) que alimentam o ciclo seguinte.',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-3', topicTitle: GPE3, difficulty: 'facil',
    statement: 'Metas de desempenho bem formuladas, pelo critério SMART, são:',
    correct: 'Específicas, mensuráveis, alcançáveis, relevantes e com prazo definido.',
    distractors: [
      'Genéricas, subjetivas e sem prazo, para dar flexibilidade à equipe.',
      'Definidas apenas pela chefia, sem comunicação aos avaliados.',
      'Sempre quantitativas, mesmo para atividades qualitativas.',
      'Idênticas para todos os servidores, independentemente da função.',
    ],
    explanation: 'SMART: Specific, Measurable, Achievable, Relevant, Time-bound. Metas claras e mensuráveis (também qualitativas com indicadores) permitem acompanhamento justo e feedback objetivo.',
  },

  // ---------------- Gestão de Pessoas / gpe-4 (TD&E e SIRH) ----------------
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-4', topicTitle: GPE4, difficulty: 'medio',
    statement: 'Em TD&E, distinguem-se treinamento, desenvolvimento e educação porque:',
    correct: 'O treinamento prepara para o cargo atual, o desenvolvimento prepara para responsabilidades futuras e a educação promove formação ampla e de longo prazo.',
    distractors: [
      'São termos sinônimos, usados conforme a preferência do órgão.',
      'O treinamento é de longo prazo, e a educação, apenas para o cargo atual.',
      'O desenvolvimento dispensa aprendizagem, tratando só de remuneração.',
      'A educação limita-se a cursos obrigatórios de curta duração.',
    ],
    explanation: 'Treinamento foca o desempenho imediato no posto; desenvolvimento, a trajetória e cargos futuros; educação, a formação integral e continuada da pessoa. Os três compõem o sistema de TD&E.',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-4', topicTitle: GPE4, difficulty: 'medio',
    statement: 'O levantamento de necessidades de treinamento (LNT) analisa três níveis:',
    correct: 'A organização (estratégia e objetivos), as tarefas/cargos (competências exigidas) e as pessoas (lacunas individuais de desempenho).',
    distractors: [
      'O orçamento, o cronograma e o local do curso.',
      'A chefia, os pares e os subordinados do avaliado.',
      'Reação, aprendizagem e resultados do treinamento.',
      'Recrutamento, seleção e integração de novos servidores.',
    ],
    explanation: 'O LNT clássico cruza análise organizacional, análise de tarefas e análise de pessoas para identificar gaps reais de competência — evitando treinar por modismo ou por demanda isolada. Reação/aprendizagem/resultados são níveis de avaliação (Kirkpatrick).',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-4', topicTitle: GPE4, difficulty: 'dificil',
    statement: 'Um órgão verificou, meses após um curso, se os servidores passaram a aplicar no trabalho as técnicas aprendidas. No modelo de Kirkpatrick, essa avaliação corresponde ao nível de:',
    correct: 'Comportamento (transferência da aprendizagem para o trabalho).',
    distractors: [
      'Reação (satisfação dos participantes com o curso).',
      'Aprendizagem (conhecimentos adquiridos ao final do curso).',
      'Resultados (impacto nos indicadores organizacionais).',
      'Retorno financeiro sobre o investimento (ROI).',
    ],
    explanation: 'Kirkpatrick: 1) reação, 2) aprendizagem, 3) comportamento — mudança de conduta no posto, 4) resultados organizacionais. Medir aplicação prática meses depois é nível 3; impacto em indicadores seria nível 4.',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-4', topicTitle: GPE4, difficulty: 'medio',
    statement: 'Segundo o modelo 70-20-10 de aprendizagem organizacional:',
    correct: 'A maior parte do desenvolvimento ocorre pela experiência prática no trabalho, seguida da interação com outras pessoas, e uma parcela menor, da educação formal.',
    distractors: [
      '70% do aprendizado deve vir de cursos formais em sala de aula.',
      'A aprendizagem dispensa prática, bastando leitura de manuais.',
      'Os percentuais são regra legal obrigatória para órgãos públicos.',
      'A interação com colegas não contribui para o desenvolvimento.',
    ],
    explanation: 'O modelo 70-20-10 é referência prática (não lei): ~70% experiência e desafios reais, ~20% aprendizagem social (mentoria, pares) e ~10% educação formal. Fundamenta trilhas que combinam prática, colaboração e cursos.',
  },
  {
    subjectId: 'gestao_pessoas', topicId: 'gpe-4', topicTitle: GPE4, difficulty: 'medio',
    statement: 'Ao usar dados de pessoas (people analytics) a partir do sistema de informações de RH, o órgão deve:',
    correct: 'Tratar apenas dados necessários a finalidade legítima, com acesso restrito e respeito à LGPD, especialmente quanto a dados pessoais sensíveis.',
    distractors: [
      'Coletar o máximo de dados possível, inclusive sensíveis, sem finalidade definida.',
      'Divulgar relatórios individuais de desempenho em portal público irrestrito.',
      'Usar os dados para decisões automatizadas sem qualquer supervisão humana.',
      'Compartilhar a base completa com fornecedores, sem contrato de confidencialidade.',
    ],
    explanation: 'A LGPD impõe finalidade, adequação, necessidade (minimização), segurança e transparência no tratamento de dados pessoais, com proteção reforçada aos sensíveis (saúde, biometria etc.). People analytics legítimo trabalha com dados agregados e acesso controlado.',
    lawRef: 'Lei nº 13.709/2018, arts. 6º e 11',
  },

  // ---------------- Direito / dir-3 (atos administrativos) ----------------
  {
    subjectId: 'direito', topicId: 'dir-3', topicTitle: DIR3, difficulty: 'dificil',
    statement: 'Pela teoria dos motivos determinantes, se a Administração declara o motivo de um ato discricionário e esse motivo se revela falso ou inexistente:',
    correct: 'O ato é inválido, pois a Administração fica vinculada ao motivo declarado.',
    distractors: [
      'O ato permanece válido, porque atos discricionários não precisam de motivo.',
      'O ato só é inválido se também houver vício de competência.',
      'A Administração pode substituir livremente o motivo após a impugnação judicial.',
      'O vício é sanável por convalidação a qualquer tempo.',
    ],
    explanation: 'Mesmo quando a lei não exige motivação, se a Administração expõe os motivos, eles vinculam a validade do ato: motivo falso, inexistente ou juridicamente inadequado acarreta nulidade (teoria dos motivos determinantes, acolhida pelo STF/STJ).',
  },
  {
    subjectId: 'direito', topicId: 'dir-3', topicTitle: DIR3, difficulty: 'dificil',
    statement: 'A convalidação de ato administrativo viciado é admitida, em regra, quando o vício recai sobre:',
    correct: 'Competência não exclusiva ou forma não essencial, desde que não haja lesão ao interesse público nem prejuízo a terceiros.',
    distractors: [
      'Finalidade, quando o ato persegue interesse privado do agente.',
      'Objeto ilícito, desde que o beneficiário esteja de boa-fé.',
      'Motivo inexistente, bastando declarar novo motivo posteriormente.',
      'Qualquer elemento, pois a Administração pode sempre sanar seus atos.',
    ],
    explanation: 'Convalidam-se vícios sanáveis: competência (salvo exclusiva) e forma (salvo essencial à validade), sem lesão ao interesse público ou a terceiros (art. 55, Lei nº 9.784/1999). Vícios de finalidade, motivo e objeto são, em regra, insanáveis e impõem anulação.',
    lawRef: 'Lei nº 9.784/1999, art. 55',
  },
  {
    subjectId: 'direito', topicId: 'dir-3', topicTitle: DIR3, difficulty: 'medio',
    statement: 'Uma licença regularmente concedida é extinta pela Administração porque o beneficiário descumpriu as condições impostas para seu exercício. Essa forma de extinção do ato administrativo denomina-se:',
    correct: 'Cassação.',
    distractors: ['Revogação.', 'Anulação.', 'Caducidade.', 'Contraposição.'],
    explanation: 'Cassação é a extinção por descumprimento, pelo beneficiário, das condições do ato. Revogação decorre de conveniência/oportunidade; anulação, de ilegalidade; caducidade, de norma superveniente que torna o ato inadmissível; contraposição, de ato posterior incompatível.',
  },

  // ---------------- Direito / dir-5 (disciplinar e seguridade) ----------------
  {
    subjectId: 'direito', topicId: 'dir-5', topicTitle: DIR5, difficulty: 'medio',
    statement: 'Nos termos do art. 127 da Lei nº 8.112/1990, são penalidades disciplinares:',
    correct: 'Advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e destituição de função comissionada.',
    distractors: [
      'Advertência, multa isolada, prisão administrativa e demissão.',
      'Suspensão, transferência punitiva e exoneração de ofício.',
      'Advertência, suspensão e rebaixamento de classe na carreira.',
      'Demissão, inabilitação perpétua para concurso e multa civil.',
    ],
    explanation: 'O rol do art. 127 é taxativo: advertência, suspensão, demissão, cassação de aposentadoria/disponibilidade, destituição de cargo em comissão e de função comissionada. Multa só aparece como conversão da suspensão (art. 130, § 2º), não como pena autônoma.',
    lawRef: 'Lei nº 8.112/1990, art. 127',
  },
  {
    subjectId: 'direito', topicId: 'dir-5', topicTitle: DIR5, difficulty: 'medio',
    statement: 'No processo administrativo disciplinar, o afastamento preventivo do servidor investigado:',
    correct: 'Pode ser determinado pela autoridade instauradora por até 60 dias, sem prejuízo da remuneração, prorrogável por igual prazo, para que o servidor não influa na apuração.',
    distractors: [
      'É automático com a instauração do processo e implica perda da remuneração.',
      'Pode durar até 120 dias, sem prorrogação e com desconto salarial.',
      'Só pode ser aplicado após a condenação definitiva no processo.',
      'Equivale à penalidade de suspensão e é registrado como sanção.',
    ],
    explanation: 'Art. 147 da Lei nº 8.112/1990: afastamento preventivo é medida cautelar (não é pena), por até 60 dias prorrogáveis por igual período, sem prejuízo da remuneração, para preservar a apuração.',
    lawRef: 'Lei nº 8.112/1990, art. 147',
  },
  {
    subjectId: 'direito', topicId: 'dir-5', topicTitle: DIR5, difficulty: 'dificil',
    statement: 'O processo administrativo disciplinar sob o rito sumário, previsto no art. 133 da Lei nº 8.112/1990, aplica-se aos casos de:',
    correct: 'Acumulação ilegal de cargos, abandono de cargo e inassiduidade habitual, com prazo de conclusão de 30 dias, prorrogável por 15.',
    distractors: [
      'Qualquer infração punível com advertência, com prazo de 60 dias.',
      'Corrupção e improbidade, com prazo de 90 dias prorrogável por 30.',
      'Apenas abandono de cargo, sem prazo legal de conclusão.',
      'Infrações cometidas por ocupantes de cargo em comissão, exclusivamente.',
    ],
    explanation: 'Art. 133: rito sumário para acumulação ilegal, abandono de cargo e inassiduidade habitual — infrações de apuração objetiva —, com instrução simplificada e conclusão em 30 dias, prorrogáveis por 15.',
    lawRef: 'Lei nº 8.112/1990, art. 133',
  },
  {
    subjectId: 'direito', topicId: 'dir-5', topicTitle: DIR5, difficulty: 'medio',
    statement: 'Filho de servidor falecido, com 20 anos de idade e estudante universitário, sem deficiência, recebe pensão por morte. Nos termos da Lei nº 8.112/1990, o benefício:',
    correct: 'Cessa quando o beneficiário completar 21 anos, não se estendendo até os 24 anos pelo fato de ser universitário.',
    distractors: [
      'Estende-se até os 24 anos, enquanto durar o curso universitário.',
      'Cessou aos 18 anos, com a maioridade civil.',
      'É vitalício, por se tratar de filho de servidor.',
      'Cessa apenas com a conclusão do curso superior.',
    ],
    explanation: 'A pensão temporária do filho vai até os 21 anos (art. 217, II, "a"), salvo invalidez ou deficiência nos termos da lei. A extensão até 24 anos para universitário é regra do imposto de renda/dependência, não da pensão estatutária.',
    lawRef: 'Lei nº 8.112/1990, art. 217, II',
  },
  {
    subjectId: 'direito', topicId: 'dir-5', topicTitle: DIR5, difficulty: 'medio',
    statement: 'A licença à gestante da servidora federal, nos termos da Lei nº 8.112/1990 e do Decreto nº 6.690/2008, corresponde a:',
    correct: '120 dias consecutivos sem prejuízo da remuneração, prorrogável por mais 60 dias no âmbito do Programa de Prorrogação da Licença à Gestante.',
    distractors: [
      '90 dias, prorrogável por 30 dias sem remuneração.',
      '180 dias diretos previstos no texto da Lei nº 8.112/1990.',
      '120 dias, vedada qualquer prorrogação.',
      '60 dias, prorrogável por igual período mediante junta médica.',
    ],
    explanation: 'Art. 207 da Lei nº 8.112/1990: 120 dias de licença à gestante com remuneração integral. O Decreto nº 6.690/2008 instituiu a prorrogação por 60 dias (total de 180), mediante requerimento da servidora.',
    lawRef: 'Lei nº 8.112/1990, art. 207; Decreto nº 6.690/2008',
  },
];

const SUBJECT_CODE: Partial<Record<SubjectId, string>> = {
  cidadania: 'CID',
  gestao_publica: 'GP',
  gestao_pessoas: 'GPE',
  direito: 'DIR',
};

const counters = new Map<SubjectId, number>();

export const BCB_TARGETED_QUESTIONS: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.subjectId) ?? 0) + 1;
  counters.set(seed.subjectId, next);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `BCB-TGT-${SUBJECT_CODE[seed.subjectId] ?? 'GER'}-${String(next).padStart(2, '0')}`,
    subjectId: seed.subjectId,
    topicId: seed.topicId,
    topicTitle: seed.topicTitle,
    difficulty: seed.difficulty,
    source: 'curada',
    banca: 'Estilo FGV • BCB 2026',
    statement: seed.statement,
    options,
    correctIndex: correctPosition,
    explanation: seed.explanation,
    lawRef: seed.lawRef,
    examInfo: {
      banca: 'FGV Conhecimento',
      orgao: 'Banco Central do Brasil',
      ano: 2026,
      cargo: 'Técnico do Banco Central',
      contestId: 'bcb-2026',
    },
  };
});
