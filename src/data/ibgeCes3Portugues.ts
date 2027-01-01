/**
 * Questões difíceis autorais de Língua Portuguesa, padrão Cesgranrio,
 * para o IBGE Recenseador (Censo Agro 2027), lote 3: LP1–LP11, 3 por
 * tópico = 33 questões, todas difficulty 'dificil'
 * (ids ibge-ces3-lpNN-01/02/03).
 *
 * Contextualização em texto curto autoral de campo/manual/comunicado,
 * comando separado apontando trecho, sentido ou gramática em contexto,
 * alternativas paralelas e próximas e apenas um gabarito defensável;
 * distratores de inferência não sustentada, exagero, inversão e sentido
 * fora do contexto. A posição do gabarito rotaciona com deslocamento
 * para equilibrar a distribuição do lote completo. Anti-repetição
 * contra todo o banco IBGE de treino e os cadernos exclusivos inéditos
 * por similaridade de Jaccard sobre enunciados normalizados.
 * examInfo.contestId = 'ibge-apm-2026' impede vazamento para outros
 * concursos. Arquivo ainda não integrado ao questionEngine (integração
 * a cargo do coordenador).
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

const LP1 = 'Compreensão de texto';
const LP2 = 'Significação: sinônimos, antônimos e homônimos';
const LP3 = 'Pontuação';
const LP4 = 'Estrutura e sequência lógica de frases e parágrafos';
const LP5 = 'Ortografia oficial';
const LP6 = 'Acentuação gráfica';
const LP7 = 'Classes de palavras';
const LP8 = 'Concordância nominal e verbal';
const LP9 = 'Regência nominal e verbal';
const LP10 = 'Verbos regulares e irregulares; vozes verbais';
const LP11 = 'Emprego dos pronomes';

const SEEDS: Seed[] = [
  // ---------------- LP1 ----------------
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: 'Quando o produtor não é encontrado na primeira visita, a equipe não encerra o endereço como ausente: registra a tentativa, procura saber dos vizinhos o melhor horário para retorno e agenda nova visita em dia e turno diferentes. O comunicado do posto explicava que a ausência num único horário costuma refletir a rotina de trabalho no campo, e não recusa em responder ao censo.\n\nDe acordo com o texto, o retorno em horário diferente tem por finalidade:',
    correct: 'evitar que a rotina de trabalho do produtor seja confundida com recusa, dando nova oportunidade de entrevista.',
    distractors: [
      'encerrar o endereço como ausente depois da segunda tentativa, qualquer que seja o horário do retorno.',
      'confirmar com os vizinhos as informações que o produtor deveria declarar na entrevista.',
      'pressionar o produtor a responder, mostrando que a equipe voltará quantas vezes forem necessárias.',
      'substituir a entrevista presencial por informações colhidas com os vizinhos do endereço.',
    ],
    explanation: 'O texto liga o procedimento à sua razão: a ausência num único horário reflete a rotina de quem trabalha no campo, e não recusa. Por isso a equipe registra a tentativa, informa-se sobre o melhor horário e retorna em dia e turno diferentes.\n\nA pegadinha é transformar o retorno em encerramento do endereço ou em pressão sobre o produtor, sentidos que o comunicado não sustenta. Também não há coleta de informações com vizinhos: eles são consultados apenas sobre o horário provável de retorno, e a entrevista continua sendo com o produtor.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: 'O mapa do setor, sozinho, não conta a história inteira do território: ele mostra limites, estradas e cursos d’água, mas não diz quem produz, o que se planta nem como as famílias vivem. É a entrevista, conduzida unidade por unidade, que acrescenta essas camadas ao desenho. Sem o mapa, porém, a equipe não saberia onde começa e onde termina a sua responsabilidade de cobertura.\n\nSegundo o texto, a relação entre mapa e entrevista pode ser resumida da seguinte forma:',
    correct: 'o mapa delimita onde coletar, e a entrevista levanta o que acontece dentro desse limite; um instrumento complementa o outro.',
    distractors: [
      'o mapa é dispensável quando a equipe conhece bem o território e entrevista todas as famílias da região.',
      'a entrevista é dispensável quando o mapa está atualizado, pois o desenho já retrata a produção do setor.',
      'o mapa e a entrevista cumprem a mesma função, podendo um substituir o outro conforme a conveniência da equipe.',
      'o mapa serve apenas para a equipe não se perder, sem relação com a responsabilidade de cobertura do setor.',
    ],
    explanation: 'O texto constrói uma complementaridade: o mapa mostra limites, estradas e cursos d’água, mas não diz quem produz nem o que se planta; a entrevista acrescenta essas camadas. Sem o mapa, por sua vez, a equipe não saberia onde começa e termina sua responsabilidade de cobertura.\n\nA pegadinha é tomar uma das metades como o todo e declarar um dos instrumentos dispensável. Também é falso reduzir o mapa a guia de deslocamento: no texto, ele define o limite da responsabilidade de coleta, função que a entrevista, sozinha, não cumpre.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: 'Na comunidade ribeirinha, a transmissão dos questionários só era possível do alto de um morro, onde o sinal do aparelho alcançava a rede. Por isso, a equipe concentrava as entrevistas durante o dia e subia o morro ao entardecer, transmitindo de uma só vez os registros concluídos. Quando chovia forte, a subida era adiada para a manhã seguinte, sem que nenhuma entrevista deixasse de ser feita por esse motivo.\n\nDe acordo com o texto, a subida ao morro ao entardecer ocorria porque:',
    correct: 'era no alto do morro que havia sinal para transmitir os registros concluídos durante o dia.',
    distractors: [
      'as entrevistas com os produtores só podiam ser realizadas no alto do morro, ao entardecer.',
      'a equipe precisava fugir da chuva forte que atingia a comunidade durante a noite.',
      'os produtores ribeirinhos só recebiam a equipe depois do trabalho, no caminho do morro.',
      'o aparelho de coleta só funcionava ao entardecer, quando a temperatura da região diminuía.',
    ],
    explanation: 'O texto estabelece uma relação de causa e consequência: a transmissão só era possível do alto do morro, onde havia sinal; por isso as entrevistas se concentravam durante o dia e a subida acontecia ao entardecer, com os registros concluídos.\n\nA pegadinha é deslocar a causa: nem as entrevistas aconteciam no morro, nem a subida era fuga da chuva — a chuva forte, aliás, adiava a subida. Também não há restrição de horário dos produtores nem limitação de funcionamento do aparelho; o que dependia do lugar era apenas o sinal de transmissão.',
  },

  // ---------------- LP2 ----------------
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: 'Antes de iniciar o percurso, o recenseador aferiu as medidas do talhão com a trena, comparando o resultado com o desenho do mapa do setor. Ele também conferiu o relógio do aparelho com o horário oficial e verificou se a balança da cooperativa estava calibrada para a pesagem das amostras.\n\nNo trecho, a palavra “aferiu” pode ser substituída, sem alteração de sentido, por:',
    correct: 'mediu e conferiu.',
    distractors: ['estimou por alto.', 'desenhou no mapa.', 'adivinhou pela experiência.', 'registrou no relatório.'],
    explanation: 'No contexto, “aferir” significa medir e conferir a exatidão de uma medida, como o recenseador fez com a trena em comparação com o mapa — sentido reforçado pela conferência do relógio e pela calibração da balança, na sequência do texto.\n\nA pegadinha é escolher sentidos vizinhos, mas opostos ao procedimento descrito: estimar por alto e adivinhar pela experiência são justamente o que a aferição evita. “Desenhou no mapa” também distorce, pois o mapa é o termo de comparação da medida, e não o produto da ação de aferir.',
  },
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: 'Ao chegar à comunidade, a equipe constatou que a rede de energia elétrica ainda não alcançava as casas mais afastadas do povoado. Na mesma tarde, um pescador mostrou aos recenseadores a rede que usava para a pesca no rio e explicou que o tamanho da malha mudava conforme a época do ano.\n\nNo texto, a palavra “rede” é empregada, nas duas ocorrências, com sentidos que correspondem, respectivamente, a:',
    correct: 'sistema de distribuição de energia e utensílio de pesca.',
    distractors: [
      'utensílio de pesca e sistema de distribuição de energia.',
      'sistema de distribuição de energia e sistema de distribuição de energia, sem diferença de sentido.',
      'conjunto de estradas do povoado e utensílio de pesca.',
      'sistema de distribuição de energia e conjunto de estradas do povoado.',
    ],
    explanation: 'A palavra “rede” é homônima: tem a mesma forma, mas sentidos distintos conforme o contexto. Na primeira ocorrência, trata-se da rede de energia elétrica que não alcança as casas afastadas; na segunda, do utensílio de pesca com malha que varia conforme a época.\n\nA pegadinha é inverter a ordem dos sentidos ou supor que a palavra significa a mesma coisa nas duas ocorrências. Também não há referência a conjunto de estradas: quem decide o sentido de um homônimo é o contexto em que ele aparece, e os dois contextos aqui são o da energia e o da pesca.',
  },
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: 'O posto censitário funcionava numa sala provisória cedida pela associação de moradores, enquanto a sede definitiva, em reforma, não ficava pronta. A equipe organizou o material de modo que a mudança, quando acontecesse, não interrompesse o atendimento aos produtores nem a transmissão dos registros.\n\nNo trecho, o antônimo contextual da palavra “provisória” é:',
    correct: 'definitiva.',
    distractors: ['emprestada.', 'ampla.', 'reformada.', 'cedida.'],
    explanation: 'O próprio texto constrói a oposição: a sala “provisória”, cedida pela associação, contrasta com a sede “definitiva”, em reforma. Antônimo contextual é a palavra de sentido oposto naquela situação, e aqui a oposição é entre o temporário e o permanente.\n\nA pegadinha é escolher características verdadeiras da sala, mas que não se opõem a “provisória”: ela era de fato emprestada, mas emprestado se opõe a próprio, não a provisório. “Ampla” diz respeito ao tamanho, e “reformada” descreve a sede, não o contrário da sala temporária.',
  },

  // ---------------- LP3 ----------------
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: 'A supervisora revisou o relatório de campo antes de enviá-lo à coordenação e chamou a atenção da equipe para o uso da vírgula, lembrando que a pontuação organiza o período e que certos usos, embora comuns na fala, não são aceitos na escrita formal dos documentos da operação.\n\nAssinale a alternativa em que a vírgula está empregada corretamente:',
    correct: '“Os recenseadores do setor ribeirinho, depois da cheia do rio, reorganizaram o roteiro de visitas.”',
    distractors: [
      '“Os recenseadores do setor ribeirinho, reorganizaram o roteiro de visitas depois da cheia do rio.”',
      '“Os recenseadores, do setor ribeirinho reorganizaram o roteiro de visitas depois da cheia do rio.”',
      '“Os recenseadores do setor ribeirinho reorganizaram, o roteiro de visitas depois da cheia do rio.”',
      '“Os recenseadores do setor ribeirinho, reorganizaram, o roteiro de visitas depois da cheia do rio.”',
    ],
    explanation: 'Na alternativa correta, as vírgulas isolam a expressão adverbial deslocada “depois da cheia do rio”, intercalada entre o sujeito e o verbo — uso legítimo e que organiza a leitura do período.\n\nA pegadinha é separar, com uma única vírgula, o sujeito do verbo ou o verbo do seu complemento, erro frequente quando o sujeito é longo: “Os recenseadores do setor ribeirinho, reorganizaram...” e “reorganizaram, o roteiro...” quebram a estrutura da oração. Vírgula não marca pausa de respiração; marca relações sintáticas, como o isolamento de termos intercalados.',
  },
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: 'No quadro de avisos do posto, a coordenação afixou uma orientação sobre o material que cada recenseador deveria conferir antes de sair para o campo, redigida com atenção à pontuação, para que a lista de itens ficasse clara para toda a equipe.\n\nAssinale a alternativa em que os dois-pontos estão empregados corretamente:',
    correct: '“Antes de sair, confira no DMC: mapa do setor, lista de endereços e questionário carregado.”',
    distractors: [
      '“Antes de sair, confira no DMC mapa do setor: lista de endereços e questionário carregado.”',
      '“Antes de sair: confira no DMC mapa do setor, lista de endereços e questionário carregado.”',
      '“Antes de sair, confira: no DMC mapa do setor, lista de endereços e questionário carregado.”',
      '“Antes de sair, confira no DMC: mapa do setor lista de endereços: e questionário carregado.”',
    ],
    explanation: 'Os dois-pontos introduzem uma enumeração anunciada pelo termo anterior: confira no DMC três itens — mapa do setor, lista de endereços e questionário carregado. É esse o uso clássico do sinal antes de listas, explicações e citações.\n\nA pegadinha é deslocar os dois-pontos para dentro da enumeração ou para depois de “sair”, quebrando a relação entre o anúncio e os itens anunciados. Pontuação, aqui, não é enfeite: é o que mostra ao leitor onde termina a ordem e onde começa a lista do que deve ser conferido.',
  },
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: 'Ao registrar a conversa com o produtor mais antigo do povoado, o recenseador precisou reproduzir no relatório uma fala literal do entrevistado, que resumia a relação da comunidade com o rio. A supervisora orientou que a citação fosse marcada com clareza, para distinguir a voz do produtor da voz de quem relatava.\n\nAssinale a alternativa em que a citação está pontuada corretamente:',
    correct: 'O produtor afirmou: “O rio é a nossa estrada, a nossa feira e o nosso relógio.”',
    distractors: [
      'O produtor afirmou “O rio é a nossa estrada, a nossa feira e o nosso relógio”.',
      'O produtor afirmou: O rio é a nossa estrada, a nossa feira e o nosso relógio.',
      '“O produtor afirmou: o rio é a nossa estrada, a nossa feira e o nosso relógio.”',
      'O produtor afirmou: “o rio é a nossa estrada”, a nossa feira e o nosso relógio.',
    ],
    explanation: 'A citação literal é anunciada pelos dois-pontos e delimitada pelas aspas, com o ponto final dentro das aspas, encerrando a fala reproduzida: O produtor afirmou: “O rio é a nossa estrada...”.\n\nA pegadinha é omitir um dos sinais que trabalham juntos — só aspas sem dois-pontos, ou dois-pontos sem aspas — ou estender as aspas à frase inteira, incluindo a voz de quem relata. É justamente a combinação dos sinais que separa, no relatório, a fala do produtor da narrativa do recenseador.',
  },

  // ---------------- LP4 ----------------
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: 'Embora a estrada de acesso ao setor estivesse em boas condições durante todo o período de estiagem, as visitas aos estabelecimentos mais afastados exigiam planejamento cuidadoso, pois os ramais internos, estreitos e sem sinalização, tomavam boa parte do tempo de deslocamento da equipe.\n\nNo trecho, a palavra “Embora” estabelece, entre as ideias do período, uma relação de:',
    correct: 'concessão, pois apresenta um fato que poderia dificultar as visitas, mas não impediu o planejamento cuidadoso.',
    distractors: [
      'causa, pois a boa condição da estrada é o motivo do planejamento cuidadoso das visitas.',
      'conclusão, pois o planejamento cuidadoso decorre logicamente da boa condição da estrada.',
      'condição, pois as visitas só aconteceriam se a estrada permanecesse em boas condições.',
      'oposição simples, pois as duas ideias se anulam mutuamente no período.',
    ],
    explanation: '“Embora” é conjunção concessiva: introduz um fato que, em princípio, jogaria contra a ideia principal — estrada boa sugeriria visitas fáceis —, mas a ideia principal se mantém: as visitas exigiam planejamento cuidadoso por causa dos ramais internos.\n\nA pegadinha é confundir concessão com causa ou condição, relações expressas por outros conectivos, como “porque” e “se”. Note que a causa do planejamento está na segunda parte do período, introduzida por “pois”; o “embora” apenas concede o fato contrário sem anular a conclusão.',
  },
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: 'Numa cartilha distribuída às famílias do assentamento, as etapas do plantio da horta comunitária apareciam em ordem embaralhada: colher as hortaliças maduras; preparar os canteiros e adubar a terra; irrigar os canteiros nos dias sem chuva; semear as sementes nas linhas marcadas. A associação pediu que a cartilha fosse reimpressa com as etapas na sequência lógica do trabalho.\n\nA ordem lógica das etapas é:',
    correct: 'preparar os canteiros e adubar a terra; semear as sementes; irrigar os canteiros; colher as hortaliças maduras.',
    distractors: [
      'semear as sementes; preparar os canteiros e adubar a terra; colher as hortaliças; irrigar os canteiros.',
      'preparar os canteiros e adubar a terra; irrigar os canteiros; colher as hortaliças; semear as sementes.',
      'colher as hortaliças maduras; semear as sementes; preparar os canteiros; irrigar os canteiros.',
      'irrigar os canteiros nos dias sem chuva; preparar os canteiros; semear as sementes; colher as hortaliças.',
    ],
    explanation: 'A sequência lógica segue a ordem real do plantio: primeiro se preparam os canteiros e se aduba a terra; depois se semeiam as sementes; em seguida se irrigam os canteiros durante o crescimento; por fim, colhem-se as hortaliças maduras.\n\nA pegadinha é embaralhar etapas que dependem uma da outra: não se semeia antes de preparar a terra, nem se colhe antes de irrigar e esperar o crescimento. Em textos instrucionais, a ordem das etapas é parte do conteúdo, e a progressão temporal é o que organiza frases e parágrafos.',
  },
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: 'O relatório de campo começava afirmando que a maior dificuldade do setor não era a distância entre as casas, mas a irregularidade dos acessos. Em seguida, descrevia ramais que desapareciam na mata, pontes improvisadas e trechos que só podiam ser vencidos a pé. Ao final, concluía que o planejamento das rotas precisava considerar o tempo real de deslocamento, e não apenas a distância medida no mapa.\n\nA estrutura do relatório corresponde, respectivamente, a:',
    correct: 'introdução do problema, desenvolvimento com exemplos e conclusão com recomendação.',
    distractors: [
      'conclusão antecipada, introdução do problema e desenvolvimento com exemplos.',
      'desenvolvimento com exemplos, conclusão com recomendação e introdução do problema.',
      'introdução do problema, conclusão com recomendação e desenvolvimento com exemplos.',
      'desenvolvimento com exemplos, introdução do problema e conclusão com recomendação.',
    ],
    explanation: 'O relatório segue a progressão clássica do texto: a introdução apresenta o problema — a dificuldade não é a distância, mas os acessos; o desenvolvimento o detalha com exemplos — ramais, pontes, trechos a pé; e a conclusão recomenda planejar rotas pelo tempo real de deslocamento.\n\nA pegadinha é trocar a posição das partes, como se a recomendação final fosse introdução ou os exemplos fossem conclusão. Reconhecer a função de cada parágrafo é o que permite acompanhar a progressão temática: cada parte prepara a seguinte, e a conclusão retoma o problema inicial com uma proposta.',
  },

  // ---------------- LP5 ----------------
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: 'Na segunda-feira, a equipe participou de uma ______ de treinamento no posto censitário, na qual foi apresentada a nova ______ de endereços do setor. Ao fim do encontro, o supervisor fez a ______ dos materiais entre os recenseadores, entregando a cada um o aparelho e os instrumentos do seu recorte.\n\nAs palavras que preenchem corretamente as lacunas são, respectivamente:',
    correct: 'sessão, seção, cessão.',
    distractors: [
      'seção, sessão, cessão.',
      'sessão, cessão, seção.',
      'cessão, seção, sessão.',
      'seção, cessão, sessão.',
    ],
    explanation: 'As três palavras têm pronúncia parecida, mas grafias e sentidos distintos:\n\n— <b>Sessão:</b> reunião, encontro — a sessão de treinamento.\n— <b>Seção:</b> parte, divisão — a seção de endereços do setor.\n— <b>Cessão:</b> ato de ceder, entregar — a cessão dos materiais.\n\nA pegadinha é confiar apenas na pronúncia, que não distingue as três formas. A grafia oficial se decide pelo sentido e pela família da palavra: sessão liga-se a “sentar-se” para reunir; seção, a “seccionar”, dividir; cessão, a “ceder”.',
  },
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: 'O supervisor advertiu a equipe de que um ______ planejamento das rotas poderia comprometer a cobertura do setor, pois os ramais mais afastados ficariam para o fim do prazo. Ele acrescentou que não havia nada de ______ em pedir ajuda à supervisão quando o acesso a uma comunidade se mostrasse difícil.\n\nAs palavras que preenchem corretamente as lacunas são, respectivamente:',
    correct: 'mau, mal.',
    distractors: ['mal, mau.', 'mau, mau.', 'mal, mal.', 'bem, bom.'],
    explanation: '“Mau” é adjetivo, contrário de “bom”: um mau planejamento é um planejamento ruim, que compromete a cobertura. “Mal” é advérbio ou substantivo, contrário de “bem”: não há nada de mal em pedir ajuda.\n\nA pegadinha é trocar as duas formas, muito parecidas na pronúncia. O teste prático é a substituição: se cabe “bom” no lugar, a grafia é “mau” — um bom planejamento; se cabe “bem”, a grafia é “mal” — nada de bem, no sentido oposto. Classe da palavra e sentido decidem a ortografia.',
  },
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: 'Ao fim da reunião, um recenseador perguntou ______ algumas unidades do setor vizinho constavam da lista prévia da equipe. O supervisor explicou o motivo da inclusão e, em seguida, quis saber ______ da dúvida, para registrar a orientação dada e evitar que o problema se repetisse nos demais setores.\n\nAs expressões que preenchem corretamente as lacunas são, respectivamente:',
    correct: 'por que, o porquê.',
    distractors: [
      'porque, o por que.',
      'porquê, o porque.',
      'por que, o porque.',
      'porque, o porquê.',
    ],
    explanation: 'Na pergunta, usa-se “por que”, separado, equivalente a “por qual motivo”: perguntou por que algumas unidades constavam da lista. Como substantivo, precedido de artigo, usa-se “o porquê”, junto e com acento, significando o motivo: quis saber o porquê da dúvida.\n\nA pegadinha é confundir as quatro formas: “porque”, junto e sem acento, é conjunção de causa e explicação, e não cabe em nenhuma das lacunas. A presença do artigo “o” antes da segunda lacuna é a pista decisiva de que ali a palavra funciona como substantivo.',
  },

  // ---------------- LP6 ----------------
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: 'Na feira do povoado, a equipe comprou frutas para o lanche do percurso e anotou os preços num caderno de campo. Ao reler as anotações no posto, o recenseador percebeu que várias palavras tinham a sílaba tônica na antepenúltima posição e levavam acento gráfico.\n\nAssinale a alternativa em que todas as palavras são proparoxítonas e, por isso, acentuadas:',
    correct: 'ônibus, lâmpada, pêssego.',
    distractors: [
      'ônibus, café, pêssego.',
      'lâmpada, história, ônibus.',
      'pêssego, cipó, lâmpada.',
      'história, café, cipó.',
    ],
    explanation: 'Todas as proparoxítonas são acentuadas: ô-ni-bus, lâm-pa-da e pês-se-go têm a sílaba tônica na antepenúltima posição e recebem acento gráfico.\n\nA pegadinha é misturar palavras acentuadas por outras regras: “café” e “cipó” são oxítonas terminadas em vogal, e “história” é paroxítona com ditongo aberto. Todas levam acento, mas não são proparoxítonas. Antes de escolher a regra, classifique a sílaba tônica de cada palavra.',
  },
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: 'Na saída do posto, a supervisora lembrou à equipe que a saúde dos recenseadores também fazia parte do planejamento: quem apresentasse sintomas de gripe deveria comunicar a supervisão e aguardar a saída da equipe em casa, sem acompanhar o percurso daquele dia.\n\nAs palavras “saúde” e “saída”, presentes no trecho, são acentuadas porque:',
    correct: 'o “i” e o “u” tônicos formam hiato com a vogal anterior, em sílabas separadas.',
    distractors: [
      'são proparoxítonas, e todas as proparoxítonas são acentuadas.',
      'são oxítonas terminadas em vogal, como “café” e “cipó”.',
      'o acento marca o ditongo aberto da sílaba tônica das duas palavras.',
      'são paroxítonas terminadas em ditongo, como “história” e “série”.',
    ],
    explanation: 'Em “sa-ú-de” e “sa-í-da”, o “u” e o “i” tônicos formam hiato com a vogal anterior, isto é, pertencem a sílabas diferentes — e o hiato com i ou u tônico, sozinho na sílaba ou seguido de s, é acentuado.\n\nA pegadinha é atribuir o acento a regras de outras palavras: nenhuma das duas é proparoxítona nem oxítona, e não há ditongo, pois as vogais estão em sílabas separadas. Identificar a sílaba tônica e a separação silábica é o caminho para a regra correta.',
  },
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: 'Para o retorno da equipe que trabalhava num município distante, a coordenação reservou passagens num voo regional que decolaria ao amanhecer. No comunicado afixado no posto, lia-se que os recenseadores deveriam estar no aeroporto uma hora antes do embarque, com os aparelhos e os documentos da operação.\n\nAssinale a alternativa em que a palavra destacada está acentuada corretamente:',
    correct: '“O voo regional decolará ao amanhecer, com a equipe de retorno.”',
    distractors: [
      '“O vôo regional decolará ao amanhecer, com a equipe de retorno.”',
      '“A equipe de retorno pegará o voo regional ao amanhecer, sem atrazo.”',
      '“A idéia da coordenação é que a equipe chegue uma hora antes do embarque.”',
      '“O vôo regional decolará ao amanhecer, com a equipe de retorno ao posto.”',
    ],
    explanation: 'Pela ortografia oficial vigente, “voo” não recebe acento circunflexo: os hiatos “oo” e “ee” perderam o acento, como em “voo”, “enjoo” e “creem”. A forma “vôo” é grafia anterior à reforma ortográfica.\n\nA pegadinha é manter o acento por hábito de leitura de textos antigos. As demais alternativas trazem erros de outra natureza — “atrazo” por atraso, “idéia” com acento abolido pela reforma — para desviar a atenção da regra cobrada: acentuação de hiatos com vogais repetidas.',
  },

  // ---------------- LP7 ----------------
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: 'A equipe dedicou a tarde às visitas do ramal mais próximo do posto, porque o retorno pelo rio precisava acontecer antes do escurecer. Mesmo assim, um dos recenseadores chegou tarde ao ponto de encontro, atrasado pela travessia de uma ponte improvisada sobre o igarapé.\n\nNas duas ocorrências do trecho, a palavra “tarde” funciona, respectivamente, como:',
    correct: 'substantivo, nomeando o período do dia, e advérbio, modificando o verbo “chegou”.',
    distractors: [
      'advérbio, modificando o verbo “dedicou”, e substantivo, nomeando o ponto de encontro.',
      'substantivo nas duas ocorrências, nomeando o período do dia e o atraso do recenseador.',
      'advérbio nas duas ocorrências, modificando “dedicou” e “chegou”.',
      'adjetivo, qualificando “equipe”, e substantivo, nomeando o período do dia.',
    ],
    explanation: 'A classe de uma palavra se decide pela função que ela exerce no enunciado. Em “dedicou a tarde”, “tarde” é precedida de artigo e nomeia um período do dia: é substantivo. Em “chegou tarde”, modifica o verbo, indicando a circunstância de tempo do atraso: é advérbio.\n\nA pegadinha é classificar a palavra isoladamente, como se tivesse classe fixa. O artigo que acompanha a primeira ocorrência e a ligação direta com o verbo, na segunda, são as pistas da função exercida em cada caso.',
  },
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: 'O supervisor afirmou que o setor era extenso e que a equipe precisava de reforço para concluir as visitas no prazo. Ele pediu que os recenseadores registrassem, no relatório, os ramais que ainda não tinham sido percorridos, para planejar a semana seguinte.\n\nNo trecho, a palavra “que” funciona como pronome relativo na ocorrência em:',
    correct: '“os ramais que ainda não tinham sido percorridos”, pois retoma o substantivo “ramais”.',
    distractors: [
      '“afirmou que o setor era extenso”, pois introduz a fala do supervisor.',
      '“pediu que os recenseadores registrassem”, pois introduz o pedido feito à equipe.',
      '“e que a equipe precisava de reforço”, pois liga duas afirmações do supervisor.',
      'em todas as ocorrências, pois “que” é sempre pronome relativo na norma culta.',
    ],
    explanation: 'Pronome relativo retoma um termo anterior, o antecedente, e introduz oração que o caracteriza: “os ramais que ainda não tinham sido percorridos” — o “que” retoma “ramais” e poderia ser substituído por “os quais”.\n\nNas demais ocorrências, “que” é conjunção integrante: introduz orações que completam o sentido de “afirmou” e de “pediu”, sem retomar substantivo algum. A pegadinha é supor classe fixa para a palavra; o teste da substituição por “o qual” e a presença de antecedente distinguem o pronome relativo da conjunção.',
  },
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: 'No terceiro dia de coleta, a equipe alcançou a terceira comunidade do setor, situada além do rio. O supervisor registrou que restavam três comunidades para a semana seguinte e que o primeiro ramal, já percorrido, não precisaria ser revisitado.\n\nNo trecho, as palavras “terceiro”, “terceira”, “três” e “primeiro” pertencem à classe dos:',
    correct: 'numerais, pois indicam ordem ou quantidade precisa de elementos.',
    distractors: [
      'adjetivos, pois qualificam os substantivos “dia”, “comunidade”, “comunidades” e “ramal”.',
      'pronomes indefinidos, pois indicam quantidade imprecisa de dias e comunidades.',
      'advérbios, pois modificam os verbos “alcançou”, “restavam” e “precisaria”.',
      'substantivos, pois nomeiam os dias e as comunidades do setor.',
    ],
    explanation: 'Numerais indicam quantidade precisa ou posição numa ordem: “três comunidades” é numeral cardinal, de quantidade; “terceiro dia”, “terceira comunidade” e “primeiro ramal” são numerais ordinais, de ordem.\n\nA pegadinha é classificá-los como adjetivos só porque acompanham substantivos e concordam com eles. O que os define é a noção de número exato ou de posição ordenada, diferente da qualidade que o adjetivo atribui — como em “ramal afastado”. Também não são pronomes indefinidos, pois a quantidade indicada é precisa, não vaga.',
  },

  // ---------------- LP8 ----------------
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: 'Ao fim da semana, o supervisor conferiu a lista do setor e constatou que ainda ______ apenas duas comunidades sem visita programada, situadas além do rio. Ele decidiu concentrar a equipe nesses dois pontos na semana seguinte, antes que o nível das águas subisse com as chuvas previstas.\n\nA forma verbal que preenche corretamente a lacuna é:',
    correct: 'restavam.',
    distractors: ['restava.', 'restou.', 'restariam-se.', 'restando.'],
    explanation: 'O sujeito da oração é “apenas duas comunidades sem visita programada”, no plural, e o verbo deve concordar com ele: “ainda restavam apenas duas comunidades”. O sujeito aparece depois do verbo, o que não altera a concordância.\n\nA pegadinha é fazer o verbo concordar com o termo mais próximo no singular, como “lista” ou “setor”, mencionados antes, ou usar o singular por atração do advérbio “apenas”. Identificar o núcleo do sujeito — comunidades — é o que decide a forma verbal, qualquer que seja a posição dele na oração.',
  },
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: 'Ao fim do percurso, ______ ao posto de coleta o supervisor e os recenseadores do setor ribeirinho, trazendo os aparelhos com os registros do dia. A coordenação aguardava a equipe para a conferência das transmissões e o planejamento da semana seguinte.\n\nA forma verbal que preenche corretamente a lacuna é:',
    correct: 'chegaram.',
    distractors: ['chegou.', 'chegava-se.', 'chegando.', 'chegará.'],
    explanation: 'O sujeito é composto — “o supervisor e os recenseadores do setor ribeirinho” — e está posposto ao verbo, o que não altera a concordância: o verbo vai para o plural, “chegaram ao posto o supervisor e os recenseadores”.\n\nA pegadinha é fazer o verbo concordar apenas com o núcleo mais próximo, “o supervisor”, no singular, erro comum quando o sujeito composto vem depois do verbo. Identificar todos os núcleos do sujeito, e não só o primeiro, é o que decide a concordância verbal.',
  },
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: 'Ao enviar o relatório à coordenação, a supervisora escreveu: “Segue ______ a lista de endereços atualizada do setor e seguem ______ os mapas dos ramais percorridos na semana.” Ela fez questão de conferir a concordância das duas palavras destacadas antes de transmitir o documento.\n\nAs formas que preenchem corretamente as lacunas são, respectivamente:',
    correct: 'anexa, anexos.',
    distractors: ['anexo, anexos.', 'anexa, anexo.', 'anexo, anexo.', 'anexas, anexos.'],
    explanation: '“Anexo” é adjetivo e concorda com o substantivo a que se refere: “segue anexa a lista”, no feminino singular, e “seguem anexos os mapas”, no masculino plural.\n\nA pegadinha é tratar “anexo” como palavra invariável, à semelhança de “em anexo”, expressão em que ele funciona como substantivo e não se flexiona. Com o verbo “seguir”, porém, “anexo” qualifica o documento enviado e deve concordar com ele em gênero e número.',
  },

  // ---------------- LP9 ----------------
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: 'A equipe chegou ______ povoado no início da manhã e, depois das entrevistas, foi ______ sede da associação de moradores apresentar o cronograma da semana seguinte. O supervisor registrou os dois deslocamentos no relatório, cuidando da regência dos verbos de movimento.\n\nAs formas que preenchem corretamente as lacunas são, respectivamente:',
    correct: 'ao, à.',
    distractors: ['no, na.', 'ao, na.', 'no, à.', 'para o, para a.'],
    explanation: 'Verbos de movimento como “chegar” e “ir”, indicando destino, pedem a preposição “a” na norma culta: chegou ao povoado, foi à sede da associação, com crase na segunda lacuna pela junção da preposição com o artigo definido.\n\nA pegadinha é usar a preposição “em” — chegou no povoado, foi na sede —, construção corrente na fala cotidiana, mas fora da regência recomendada para a escrita formal. Quem decide a preposição é o verbo: movimento com destino pede “a”; permanência em lugar pede “em”.',
  },
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: 'Antes de sair do posto, o recenseador lembrou-se de conferir a bateria do aparelho e informou a supervisora do atraso previsto para o retorno. Ela, por sua vez, preferiu o roteiro pelo ramal do rio ______ roteiro pela estrada, por considerar o primeiro mais seguro naquela época do ano.\n\nA forma que preenche corretamente a lacuna é:',
    correct: 'ao.',
    distractors: ['do que o.', 'que o.', 'sobre o.', 'antes do.'],
    explanation: 'O verbo “preferir” constrói-se com objeto direto e objeto indireto introduzido pela preposição “a”: prefere-se uma coisa a outra. Por isso, “preferiu o roteiro pelo ramal do rio ao roteiro pela estrada”, com a contração “ao”.\n\nA pegadinha é usar a construção comparativa “do que”, própria de verbos como “gostar mais”: preferir já carrega a ideia de escolha entre dois termos, e a norma culta dispensa o “mais” e o “do que”. Quem escreve “preferiu... do que o roteiro” mistura duas construções e erra a regência.',
  },
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: 'O procedimento adotado pela equipe é compatível ______ manual de coleta e foi aprovado pela coordenação do posto. Antes de sair, o supervisor lembrou que todos deveriam obedecer ______ orientações recebidas, mesmo quando o percurso parecesse mais demorado que o previsto.\n\nAs formas que preenchem corretamente as lacunas são, respectivamente:',
    correct: 'com o, às.',
    distractors: ['ao, às.', 'com o, as.', 'para o, às.', 'com o, nas.'],
    explanation: '“Compatível” é nome que pede a preposição “com”: compatível com o manual. “Obedecer” é verbo transitivo indireto e pede “a”: obedecer às orientações, com crase pela junção da preposição com o artigo definido plural.\n\nA pegadinha é construir os dois termos pela mesma preposição ou tratar “obedecer” como transitivo direto, sem preposição. Regência nominal e verbal andam juntas na prova: cada nome e cada verbo exigem sua preposição, e é ela que decide, inclusive, a ocorrência da crase.',
  },

  // ---------------- LP10 ----------------
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: 'A associação de produtores do povoado cedeu o salão para a apresentação dos resultados parciais da coleta, marcada para o fim da tarde. No cartaz afixado na porta, lia-se que se apresentariam os dados agregados do município e que se responderia às perguntas dos moradores ao final do encontro.\n\nNas expressões “se apresentariam os dados” e “se responderia às perguntas”, o pronome “se” indica, respectivamente:',
    correct: 'voz passiva sintética, com sujeito paciente “os dados”, e índice de indeterminação do sujeito, com o verbo no singular.',
    distractors: [
      'índice de indeterminação do sujeito nas duas expressões, com os verbos no singular.',
      'voz passiva sintética nas duas expressões, com sujeitos pacientes “os dados” e “às perguntas”.',
      'voz reflexiva nas duas expressões, pois o sujeito pratica e recebe a ação ao mesmo tempo.',
      'voz ativa nas duas expressões, pois os dados e as perguntas praticam as ações descritas.',
    ],
    explanation: 'Em “se apresentariam os dados”, o verbo é transitivo direto e “os dados” é sujeito paciente: é a passiva sintética, equivalente a “os dados seriam apresentados”, com o verbo concordando no plural. Em “se responderia às perguntas”, o verbo é transitivo indireto, não admite sujeito paciente, e o “se” indetermina o sujeito, mantendo o verbo no singular.\n\nA pegadinha é tratar os dois “se” da mesma forma. Quem decide é a transitividade do verbo: com objeto direto, há passiva sintética e concordância com o sujeito paciente; com objeto indireto, há indeterminação e verbo no singular.',
  },
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: 'No relatório da semana, lia-se a frase: “A equipe atualizou a lista de endereços do setor durante o percurso.” A supervisora pediu que a frase fosse reescrita na voz passiva analítica, para destacar a lista atualizada, e não quem realizou a atualização.\n\nA reescrita correta na voz passiva analítica é:',
    correct: '“A lista de endereços do setor foi atualizada pela equipe durante o percurso.”',
    distractors: [
      '“Atualizou-se a lista de endereços do setor durante o percurso.”',
      '“A lista de endereços do setor atualizou a equipe durante o percurso.”',
      '“A equipe foi atualizada pela lista de endereços do setor durante o percurso.”',
      '“Atualizaram a lista de endereços do setor durante o percurso.”',
    ],
    explanation: 'Na voz passiva analítica, o objeto direto da ativa vira sujeito paciente — “a lista de endereços” —, o verbo passa a ser formado por “ser” mais particípio — “foi atualizada”, concordando com o novo sujeito — e o antigo sujeito vira agente da passiva: “pela equipe”.\n\nA pegadinha é entregar a passiva sintética, com “se”, quando se pede a analítica, ou inverter os papéis, fazendo a lista atualizar a equipe. Na passiva, o sujeito recebe a ação; não se deve confundir sujeito paciente com objeto, nem agente com sujeito.',
  },
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: 'A coordenadora propôs à equipe um novo roteiro para os setores ribeirinhos, e o supervisor repôs os materiais que faltavam no posto antes da saída. Ao fim do dia, cada recenseador compôs o relatório das visitas realizadas e o entregou à supervisão.\n\nAs formas “propôs”, “repôs” e “compôs”, presentes no trecho, são do verbo:',
    correct: 'pôr e de seus derivados, conjugados no pretérito perfeito do indicativo.',
    distractors: [
      'por e de seus derivados, conjugados no presente do indicativo.',
      'pôr e de seus derivados, conjugados no futuro do presente do indicativo.',
      'propor, repor e compor, verbos regulares da segunda conjugação.',
      'pôr e de seus derivados, conjugados no pretérito imperfeito do subjuntivo.',
    ],
    explanation: '“Propor”, “repor” e “compor” derivam do verbo “pôr” e seguem a conjugação dele, que é irregular: no pretérito perfeito, “ele pôs”, “ele propôs”, “ele repôs”, “ele compôs”, com acento circunflexo marcando a forma.\n\nA pegadinha é tratar os derivados como verbos regulares ou confundir o tempo verbal: as ações estão concluídas no passado — propôs, repôs, compôs —, e não no presente nem no futuro. Verbos derivados herdam as irregularidades do verbo primitivo, como “vir” gera “intervir” e “pôr” gera “propor”.',
  },

  // ---------------- LP11 ----------------
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: 'Entre os estabelecimentos do setor, havia um cuja sede ficava no alto da serra, longe da estrada principal. O acesso, cuja manutenção dependia dos próprios produtores, só podia ser feito a pé durante o período chuvoso, e a equipe precisou reorganizar o roteiro para incluí-lo no início da semana.\n\nNo trecho, o pronome “cuja” estabelece relação de:',
    correct: 'posse, ligando “sede” e “manutenção” aos estabelecimentos e ao acesso mencionados anteriormente.',
    distractors: [
      'lugar, indicando onde ficam a sede e o acesso do estabelecimento.',
      'tempo, indicando quando a sede foi construída e o acesso, mantido.',
      'causa, explicando o motivo da distância entre a sede e a estrada.',
      'comparação, aproximando a sede do alto da serra à estrada principal.',
    ],
    explanation: '“Cujo” é pronome relativo que expressa posse: “um estabelecimento cuja sede” equivale a “a sede do estabelecimento”; “o acesso, cuja manutenção” equivale a “a manutenção do acesso”. Ele concorda em gênero e número com o termo possuído — cuja sede, cuja manutenção — e não admite artigo depois dele.\n\nA pegadinha é confundir “cujo” com relativos de lugar ou tempo, como “onde” e “quando”, ou empregá-lo sem ideia de posse, erro comum em textos formais. O teste é a substituição pela construção com “do qual”: se a posse aparece, o “cujo” está bem empregado.',
  },
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: 'Num relatório, o recenseador escreveu: “O supervisor acompanhou o recenseador até a sede do estabelecimento e conferiu o seu relatório antes da transmissão.” A supervisora devolveu o texto pedindo clareza, pois não era possível saber de quem era o relatório conferido: do supervisor ou do recenseador.\n\nA reescrita que elimina a ambiguidade do pronome possessivo é:',
    correct: '“O supervisor acompanhou o recenseador até a sede do estabelecimento e conferiu o relatório dele antes da transmissão.”',
    distractors: [
      '“O supervisor acompanhou o recenseador até a sede do estabelecimento e conferiu o seu próprio relatório antes da transmissão.”',
      '“O supervisor acompanhou o recenseador até a sede do estabelecimento e conferiu esse relatório antes da transmissão.”',
      '“O supervisor acompanhou o recenseador até a sede do estabelecimento e conferiu aquele relatório antes da transmissão.”',
      '“O supervisor acompanhou o recenseador até a sede do estabelecimento e conferiu o relatório antes da transmissão.”',
    ],
    explanation: 'O possessivo “seu” pode referir-se a qualquer pessoa do discurso, e, havendo dois possíveis donos na frase — supervisor e recenseador —, surge a ambiguidade. Substituí-lo por “dele”, que aponta para o termo mais próximo e distinto do sujeito, deixa claro que o relatório conferido era do recenseador.\n\nA pegadinha é trocar o possessivo por demonstrativo, “esse” ou “aquele”, que localiza o relatório, mas não diz de quem ele é, ou simplesmente omiti-lo, perdendo a informação de posse. Pronome é elemento de referência e coesão: conferir o referente evita que o leitor precise adivinhar.',
  },
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: 'Entre os estabelecimentos do setor, havia um cuja sede ficava no alto da serra, longe da estrada principal. O recenseador entregou ao produtor o comprovante da visita e explicou-lhe, com calma, como os dados seriam divulgados de forma agregada, sem identificar nenhuma unidade do município.\n\nNo trecho, o pronome oblíquo “lhe”, em “explicou-lhe”, refere-se:',
    correct: 'ao produtor, como objeto indireto do verbo “explicar”.',
    distractors: [
      'ao comprovante da visita, como objeto direto do verbo “explicar”.',
      'à sede do estabelecimento, como complemento do verbo “ficava”.',
      'ao recenseador, como sujeito da oração em que aparece.',
      'aos dados divulgados, como objeto direto no plural.',
    ],
    explanation: '“Explicar” constrói-se com objeto direto — explicar alguma coisa — e objeto indireto — explicar a alguém. Em “explicou-lhe como os dados seriam divulgados”, o “lhe” retoma “ao produtor”, a pessoa a quem a explicação foi dada, funcionando como objeto indireto.\n\nA pegadinha é confundir o referente do pronome com o objeto direto da oração anterior, o comprovante, ou com os dados mencionados depois. Conferir o referente do pronome oblíquo — quem recebe a ação indiretamente — é o que desfaz a ambiguidade e garante a coesão do texto.',
  },
];

const counters = new Map<string, number>();

export const IBGE_CES3_PORTUGUES: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = (index + 4) % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces3-lp${topicNumber}-${String(next).padStart(2, '0')}`,
    subjectId: 'portugues',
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
