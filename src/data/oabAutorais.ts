import { Difficulty, Question, SubjectId } from '../types';

/**
 * Lote autoral OAB/FGV — disciplinas abaixo das vagas do simulado completo
 * (auditoria 2027-01-01: banco total de 101 questões; Civil/CPC/CDC 8 para
 * 22 vagas, Trabalho/Tributário 13 para 16 e Penal/CPP 14 para 14, com
 * empréstimo de 17 vagas de Ética, Constitucional/Adm e Filosofia).
 * Casos concretos no padrão FGV, comando em parágrafo próprio, explicação
 * com o dispositivo legal e a pegadinha clássica.
 *
 * Formato: 5 alternativas, que é o padrão atual de todo o banco OAB do
 * site (101/101 questões), embora a 1ª Fase oficial tenha 4 (A–D). Manter
 * o formato do banco evita misturar formatos no mesmo simulado; converter
 * o acervo legado inteiro para A–D é rodada própria. Gabarito rotaciona
 * (index % 5) e examInfo.contestId isola o lote no Exame de Ordem.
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
  lawRef: string;
};

const PRIV1 = 'Direito Civil: Parte Geral, Obrigações, Contratos, Reais, Família e Sucessões';
const PRIV2 = 'Direito do Consumidor (CDC) e Direito Empresarial';
const PRIV3 = 'Processo Civil (CPC/2015): Procedimento, Tutelas, Recursos e Execução';
const TT1 = 'Direito Individual e Coletivo do Trabalho (CLT)';
const TT2 = 'Processo do Trabalho: Competência, Ritos, Provas e Recursos';
const TT3 = 'Direito Tributário: Princípios, Imunidades, CTN e Crédito Tributário';
const PEN1 = 'Direito Penal (OAB): Teoria do Crime e Excludentes';
const PEN2 = 'Processo Penal (OAB): Inquérito, Ação Penal e Prisões Cautelares';

const SEEDS: Seed[] = [
  // ---------------- Civil (oab-priv-1) ----------------
  {
    id: 'oab-aut-priv-01', subjectId: 'oab_privado', topicId: 'oab-priv-1', topicTitle: PRIV1, difficulty: 'medio',
    statement: 'Marina adquiriu um imóvel induzida a erro essencial sobre suas características, em negócio celebrado em 10 de março de 2021. Ao descobrir o erro, pretende anular o negócio jurídico e consulta um advogado sobre o prazo para exercer esse direito.\n\nNos termos do Código Civil, o prazo para pleitear a anulação por erro é:',
    correct: 'decadencial de quatro anos, contados do dia em que se realizou o negócio jurídico.',
    distractors: [
      'prescricional de três anos, contados da descoberta do erro pela adquirente.',
      'decadencial de dois anos, contados da transcrição do imóvel no registro.',
      'prescricional de dez anos, por ser o prazo geral das pretensões civis.',
      'decadencial de um ano, contados da ciência inequívoca do vício do negócio.',
    ],
    explanation: 'O art. 178 do Código Civil fixa prazo decadencial de quatro anos para anular negócio jurídico por erro, dolo, fraude contra credores, estado de perigo ou lesão, contado, nesses casos, do dia da realização do negócio. A pegadinha é tratar como prescrição de três anos, prazo da pretensão de reparação civil, ou contar da descoberta, marco que a lei não adota aqui.',
    lawRef: 'Código Civil, art. 178',
  },
  {
    id: 'oab-aut-priv-02', subjectId: 'oab_privado', topicId: 'oab-priv-1', topicTitle: PRIV1, difficulty: 'medio',
    statement: 'Uma empresa cuja atividade normal expõe terceiros a risco elevado, por sua natureza, causa dano a um vizinho mesmo adotando todas as cautelas técnicas disponíveis e sem qualquer conduta culposa de seus empregados.\n\nNessa hipótese, a responsabilidade civil da empresa é:',
    correct: 'objetiva, pois quem exerce atividade de risco responde pelos danos dela decorrentes, independentemente de culpa.',
    distractors: [
      'subjetiva, pois sem culpa comprovada não há dever de indenizar no direito civil.',
      'inexistente, pois a adoção de cautelas técnicas exclui qualquer responsabilidade.',
      'limitada ao valor do capital social, por se tratar de pessoa jurídica empresária.',
      'solidária com o Estado, que autorizou o funcionamento da atividade de risco.',
    ],
    explanation: 'O parágrafo único do art. 927 do Código Civil prevê responsabilidade objetiva quando a atividade normalmente desenvolvida pelo autor do dano implicar, por sua natureza, risco para os direitos de outrem. A regra geral é a responsabilidade subjetiva, dependente de culpa, mas a teoria do risco dispensa essa prova; restam excludentes como culpa exclusiva da vítima ou força maior.',
    lawRef: 'Código Civil, art. 927, parágrafo único',
  },
  {
    id: 'oab-aut-priv-03', subjectId: 'oab_privado', topicId: 'oab-priv-1', topicTitle: PRIV1, difficulty: 'facil',
    statement: 'João, que não é proprietário de nenhum outro imóvel, ocupa há seis anos, de forma mansa, pacífica e ininterrupta, um terreno urbano de 200 m², onde construiu sua moradia e reside com a família. O proprietário registral nunca se opôs à ocupação.\n\nJoão poderá adquirir a propriedade do terreno por:',
    correct: 'usucapião especial urbana, pois ocupa área urbana de até 250 m² para moradia há mais de cinco anos.',
    distractors: [
      'usucapião extraordinária, que exige quinze anos de posse sem oposição.',
      'usucapião ordinária, que exige justo título e boa-fé durante dez anos.',
      'desapropriação indireta, com indenização paga pelo proprietário registral.',
      'nenhum meio, pois a Constituição veda a usucapião de imóveis urbanos.',
    ],
    explanation: 'O art. 183 da Constituição e o art. 1.240 do Código Civil preveem a usucapião especial urbana: área de até 250 m², posse mansa e ininterrupta por cinco anos para moradia própria ou da família, sem ser proprietário de outro imóvel. Cumpridos os requisitos em seis anos, é essa a modalidade; as demais exigem prazos maiores ou justo título.',
    lawRef: 'CF/88, art. 183; Código Civil, art. 1.240',
  },
  {
    id: 'oab-aut-priv-04', subjectId: 'oab_privado', topicId: 'oab-priv-1', topicTitle: PRIV1, difficulty: 'medio',
    statement: 'Carlos e Ana casaram-se pelo regime da comunhão parcial de bens. Durante o casamento, Carlos recebeu um apartamento por herança de seu pai e, com economias do casal, adquiriram onerosamente uma casa de praia em nome apenas de Ana.\n\nNa partilha por eventual divórcio, comunicam-se:',
    correct: 'apenas a casa de praia, pois bens recebidos por herança são incomunicáveis na comunhão parcial.',
    distractors: [
      'o apartamento herdado e a casa de praia, pois tudo se comunica durante o casamento.',
      'apenas o apartamento herdado, pois a casa está registrada só em nome de Ana.',
      'nenhum dos bens, pois na comunhão parcial cada cônjuge conserva todo o seu patrimônio.',
      'metade do apartamento herdado e a totalidade da casa de praia adquirida.',
    ],
    explanation: 'Na comunhão parcial, comunicam-se os bens adquiridos onerosamente na constância do casamento, ainda que em nome de um só cônjuge, como a casa de praia. Excluem-se os bens recebidos por doação ou sucessão, conforme o art. 1.659, I, do Código Civil: o apartamento herdado permanece particular de Carlos.',
    lawRef: 'Código Civil, arts. 1.658 e 1.659, I',
  },
  {
    id: 'oab-aut-priv-05', subjectId: 'oab_privado', topicId: 'oab-priv-1', topicTitle: PRIV1, difficulty: 'medio',
    statement: 'Roberto, viúvo e pai de dois filhos maiores, lavra testamento deixando a totalidade de seu patrimônio para uma instituição de caridade, sem mencionar os filhos, que não foram deserdados nem declarados indignos.\n\nDiante da existência de herdeiros necessários, a disposição testamentária é:',
    correct: 'válida apenas quanto à metade disponível, pois a outra metade constitui a legítima dos filhos.',
    distractors: [
      'integralmente válida, pois o testador pode dispor livremente de todo o patrimônio.',
      'nula por completo, pois quem tem filhos não pode fazer testamento.',
      'válida apenas se os filhos concordarem expressamente após a morte do pai.',
      'eficaz quanto a dois terços do patrimônio, cabendo um terço aos herdeiros necessários.',
    ],
    explanation: 'Descendentes, ascendentes e cônjuge são herdeiros necessários, com direito à legítima, metade dos bens da herança, conforme os arts. 1.845 e 1.846 do Código Civil. O testador só dispõe livremente da metade disponível; a instituição recebe essa metade, e a disposição que invade a legítima é reduzida, não anulada por inteiro.',
    lawRef: 'Código Civil, arts. 1.845 e 1.846',
  },
  {
    id: 'oab-aut-priv-06', subjectId: 'oab_privado', topicId: 'oab-priv-1', topicTitle: PRIV1, difficulty: 'dificil',
    statement: 'Três sócios assumiram, em contrato, obrigação solidária de pagar R$ 90.000,00 a um fornecedor. Vencida a dívida e não paga, o fornecedor cobra judicialmente a totalidade do valor de apenas um dos sócios, o de maior patrimônio.\n\nA cobrança integral de um só devedor é:',
    correct: 'cabível, pois na solidariedade passiva o credor pode exigir a dívida inteira de qualquer dos devedores.',
    distractors: [
      'incabível, pois cada devedor solidário responde apenas pela sua quota de um terço.',
      'cabível apenas se os outros devedores forem insolventes e citados previamente.',
      'incabível, pois a solidariedade se presume e dispensa previsão contratual expressa.',
      'cabível somente quanto aos juros, dividindo-se o principal entre os três sócios.',
    ],
    explanation: 'Na solidariedade passiva, cada devedor é obrigado pela dívida toda, e o credor pode exigi-la de um, de alguns ou de todos, conforme o art. 275 do Código Civil; quem paga tem ação de regresso contra os codevedores. A pegadinha é confundir com obrigação divisível comum, e a solidariedade não se presume: resulta da lei ou da vontade das partes.',
    lawRef: 'Código Civil, arts. 265 e 275',
  },
  // ---------------- CDC / Empresarial (oab-priv-2) ----------------
  {
    id: 'oab-aut-priv-07', subjectId: 'oab_privado', topicId: 'oab-priv-2', topicTitle: PRIV2, difficulty: 'medio',
    statement: 'Em ação de consumidor contra grande fornecedora, o juiz verifica que o consumidor é hipossuficiente tecnicamente e que suas alegações são verossímeis, enquanto os documentos decisivos estão em poder da empresa ré.\n\nDiante desse quadro, o juiz poderá:',
    correct: 'inverter o ônus da prova em favor do consumidor, como facilitação da defesa de seus direitos.',
    distractors: [
      'julgar procedente o pedido automaticamente, sem necessidade de qualquer prova.',
      'extinguir o processo, pois o consumidor não juntou os documentos da empresa.',
      'inverter o ônus da prova em favor da fornecedora, por ser a parte mais forte.',
      'determinar que o consumidor produza prova impossível, sob pena de improcedência.',
    ],
    explanation: 'O art. 6º, VIII, do CDC prevê a inversão do ônus da prova a critério do juiz, quando verossímil a alegação ou quando o consumidor for hipossuficiente. Não é automática nem dispensa prova por completo: redistribui quem deve provar, justamente porque os elementos estão com o fornecedor. A FGV cobra os dois requisitos alternativos.',
    lawRef: 'CDC, art. 6º, VIII',
  },
  {
    id: 'oab-aut-priv-08', subjectId: 'oab_privado', topicId: 'oab-priv-2', topicTitle: PRIV2, difficulty: 'dificil',
    statement: 'Um eletrodoméstico novo, usado conforme o manual, explode e fere o consumidor, que sofreu queimaduras e danos materiais. O fabricante alega que agiu sem culpa e que seu controle de qualidade é rigoroso.\n\nA responsabilidade do fabricante, nesse caso de fato do produto, é:',
    correct: 'objetiva, respondendo pela reparação dos danos independentemente da existência de culpa.',
    distractors: [
      'subjetiva, dependendo da prova de culpa do fabricante pelo defeito.',
      'inexistente, pois o controle de qualidade rigoroso exclui o dever de indenizar.',
      'limitada à troca do produto, sem indenização por danos pessoais sofridos.',
      'transferida ao comerciante, único responsável por produtos defeituosos.',
    ],
    explanation: 'O art. 12 do CDC impõe responsabilidade objetiva ao fabricante, produtor, construtor e importador por defeitos de projeto, fabricação ou informação que causem acidente de consumo. Só excluem a responsabilidade provar que não colocou o produto no mercado, que o defeito inexiste ou culpa exclusiva do consumidor ou de terceiro.',
    lawRef: 'CDC, art. 12',
  },
  {
    id: 'oab-aut-priv-09', subjectId: 'oab_privado', topicId: 'oab-priv-2', topicTitle: PRIV2, difficulty: 'dificil',
    statement: 'Uma sociedade limitada, sem bens para pagar credores, teve seu patrimônio desviado pelos sócios para contas pessoais, com mistura entre recursos da empresa e dos sócios e esvaziamento deliberado da pessoa jurídica.\n\nDiante do abuso caracterizado, o juiz poderá:',
    correct: 'desconsiderar a personalidade jurídica para atingir bens particulares dos sócios beneficiados.',
    distractors: [
      'decretar a prisão civil dos sócios pelo inadimplemento das dívidas da empresa.',
      'extinguir automaticamente todas as dívidas, por falta de bens da sociedade.',
      'responsabilizar apenas o contador da empresa, por registrar as operações.',
      'impedir qualquer cobrança, pois a autonomia patrimonial é absoluta e sem exceções.',
    ],
    explanation: 'O art. 50 do Código Civil autoriza a desconsideração da personalidade jurídica em caso de abuso, caracterizado por desvio de finalidade ou confusão patrimonial, atingindo bens particulares de sócios ou administradores beneficiados direta ou indiretamente. Mera insolvência ou inadimplemento, sem abuso, não basta: é a pegadinha clássica do tema.',
    lawRef: 'Código Civil, art. 50',
  },
  {
    id: 'oab-aut-priv-10', subjectId: 'oab_privado', topicId: 'oab-priv-2', topicTitle: PRIV2, difficulty: 'medio',
    statement: 'Uma indústria com centenas de empregados, viável economicamente, enfrenta crise financeira temporária e requer recuperação judicial, apresentando plano de reorganização de dívidas aprovado pelos credores.\n\nO objetivo legal da recuperação judicial é:',
    correct: 'viabilizar a superação da crise, mantendo a fonte produtora, os empregos e os interesses dos credores.',
    distractors: [
      'liquidar imediatamente todos os bens da empresa para pagar os credores.',
      'perdoar integralmente as dívidas trabalhistas e tributárias da recuperanda.',
      'transferir a empresa ao Estado, que passa a administrá-la definitivamente.',
      'impedir qualquer cobrança futura, mesmo após o encerramento da recuperação.',
    ],
    explanation: 'O art. 47 da Lei nº 11.101/2005 define a recuperação judicial como meio de viabilizar a superação da crise econômico-financeira, preservando a empresa, sua função social e o estímulo à atividade econômica. Liquidação de bens é lógica da falência, não da recuperação, que aposta na continuidade da atividade.',
    lawRef: 'Lei nº 11.101/2005, art. 47',
  },
  // ---------------- CPC (oab-priv-3) ----------------
  {
    id: 'oab-aut-priv-11', subjectId: 'oab_privado', topicId: 'oab-priv-3', topicTitle: PRIV3, difficulty: 'medio',
    statement: 'Analise os requisitos das tutelas provisórias no CPC/2015:\n\n<b>I -</b> A tutela de urgência exige probabilidade do direito e perigo de dano ou risco ao resultado útil do processo.\n<b>II -</b> A tutela da evidência pode ser concedida sem demonstração de perigo de dano, nas hipóteses legais.\n<b>III -</b> Ambas dependem, sempre, de caução prévia em dinheiro prestada pelo requerente.\n\nEstá correto o que se afirma em:',
    correct: 'I e II, apenas.',
    distractors: ['I, apenas.', 'II e III, apenas.', 'I e III, apenas.', 'I, II e III.'],
    explanation: 'A tutela de urgência, cautelar ou antecipada, pede fumus boni iuris e periculum in mora, conforme o art. 300 do CPC. A tutela da evidência, do art. 311, dispensa o perigo nas hipóteses legais, como abuso do direito de defesa ou tese firmada em julgamento repetitivo. Caução pode ser exigida pelo juiz, mas não é requisito sempre obrigatório.',
    lawRef: 'CPC/2015, arts. 300 e 311',
  },
  {
    id: 'oab-aut-priv-12', subjectId: 'oab_privado', topicId: 'oab-priv-3', topicTitle: PRIV3, difficulty: 'dificil',
    statement: 'Em um processo, o juiz profere decisão interlocutória sobre matéria não prevista no rol do art. 1.015 do CPC/2015, mas cuja revisão apenas na apelação seria inútil, pois o dano processual já estaria consumado e irreversível.\n\nSegundo a jurisprudência do Superior Tribunal de Justiça, o recurso cabível é:',
    correct: 'agravo de instrumento, pela taxatividade mitigada do rol quando houver urgência decorrente da inutilidade do julgamento na apelação.',
    distractors: [
      'apelação imediata, pois toda decisão interlocutória é apelável no CPC/2015.',
      'embargos de declaração, que servem para rediscutir o mérito de qualquer decisão.',
      'nenhum recurso, pois o rol do art. 1.015 é absolutamente taxativo e sem exceções.',
      'recurso especial direto ao STJ, sem passar pelo tribunal de segunda instância.',
    ],
    explanation: 'No Tema 988, o STJ firmou a taxatividade mitigada: o rol do art. 1.015 admite agravo de instrumento quando verificada a urgência decorrente da inutilidade do julgamento da questão no recurso de apelação. Fora dessa hipótese, a matéria é impugnada em preliminar de apelação ou contrarrazões, sem preclusão imediata.',
    lawRef: 'CPC/2015, art. 1.015; STJ, Tema 988',
  },
  {
    id: 'oab-aut-priv-13', subjectId: 'oab_privado', topicId: 'oab-priv-3', topicTitle: PRIV3, difficulty: 'medio',
    statement: 'Transitou em julgado sentença condenando o réu ao pagamento de quantia certa. Intimado no cumprimento de sentença, o devedor não paga no prazo legal para pagamento voluntário e também não apresenta impugnação.\n\nA consequência processual imediata é:',
    correct: 'acréscimo de multa de dez por cento e de honorários advocatícios de dez por cento sobre o débito.',
    distractors: [
      'extinção do cumprimento, por falta de impugnação do devedor intimado.',
      'prisão civil do devedor, até o pagamento integral da condenação.',
      'redução automática da dívida pela metade, como incentivo ao pagamento tardio.',
      'conversão da obrigação em perdas e danos, com novo processo de conhecimento.',
    ],
    explanation: 'O art. 523 do CPC concede quinze dias para pagamento voluntário no cumprimento de sentença; não pago o débito, ele é acrescido de multa de 10% e honorários de 10%, seguindo-se penhora e avaliação. O prazo de impugnação, também de quinze dias, corre após o prazo de pagamento, conforme o art. 525.',
    lawRef: 'CPC/2015, arts. 523 e 525',
  },
  {
    id: 'oab-aut-priv-14', subjectId: 'oab_privado', topicId: 'oab-priv-3', topicTitle: PRIV3, difficulty: 'dificil',
    statement: 'Citado validamente, o réu não apresenta contestação no prazo legal. O autor pede que todos os fatos narrados na petição inicial sejam tidos por verdadeiros, inclusive em matéria de direitos indisponíveis discutida no processo.\n\nDiante da revelia, é correto afirmar que:',
    correct: 'os fatos alegados pelo autor presumem-se verdadeiros, mas a presunção não se aplica a direitos indisponíveis.',
    distractors: [
      'a revelia importa procedência automática e integral de todos os pedidos do autor.',
      'o réu revel perde o direito de intervir no processo em qualquer fase posterior.',
      'a presunção de veracidade alcança também questões de direito e direitos indisponíveis.',
      'a ausência de contestação anula a citação e exige nova tentativa de localização do réu.',
    ],
    explanation: 'O art. 344 do CPC presume verdadeiros os fatos alegados pelo autor quando o réu é revel, mas o art. 345 afasta o efeito, entre outras hipóteses, quando o litígio versar sobre direitos indisponíveis, houver pluralidade de réus com contestação de um deles ou a petição inicial não estiver acompanhada de instrumento indispensável. Revelia não é condenação automática.',
    lawRef: 'CPC/2015, arts. 344 e 345',
  },
  // ---------------- Trabalho / Tributário ----------------
  {
    id: 'oab-aut-tt-01', subjectId: 'oab_trabalho_trib', topicId: 'oab-tt-1', topicTitle: TT1, difficulty: 'medio',
    statement: 'Analise a situação de um vendedor contratado formalmente como autônomo:\n\n<b>I -</b> Cumpre horário fixo diário definido pela empresa e recebe ordens diretas de um supervisor.\n<b>II -</b> Recebe remuneração mensal fixa, trabalha com exclusividade e não pode se fazer substituir.\n<b>III -</b> Assinou contrato escrito intitulado prestação de serviços autônomos.\n\nConsiderados os requisitos da relação de emprego, é correto concluir que:',
    correct: 'há vínculo de emprego, pois presentes subordinação, pessoalidade, onerosidade e não eventualidade, prevalecendo a realidade sobre o rótulo contratual.',
    distractors: [
      'não há vínculo, pois o contrato escrito de autônomo afasta qualquer relação de emprego.',
      'há vínculo apenas se o vendedor também provar exclusividade absoluta e carteira assinada.',
      'não há vínculo, pois remuneração mensal fixa é incompatível com a relação de emprego.',
      'há trabalho eventual, pois vendas são atividade-meio e nunca geram vínculo empregatício.',
    ],
    explanation: 'Os arts. 2º e 3º da CLT definem empregado pela prestação pessoal, não eventual, subordinada e onerosa de serviços. Presentes os requisitos, o princípio da primazia da realidade faz prevalecer os fatos sobre o nome dado ao contrato. Exclusividade e carteira assinada não são requisitos do vínculo.',
    lawRef: 'CLT, arts. 2º e 3º',
  },
  {
    id: 'oab-aut-tt-02', subjectId: 'oab_trabalho_trib', topicId: 'oab-tt-1', topicTitle: TT1, difficulty: 'medio',
    statement: 'Uma empregada, contratada por prazo determinado a título de experiência, descobre a gravidez durante o contrato e é dispensada sem justa causa ao término do período de experiência, ainda grávida.\n\nQuanto à estabilidade provisória da gestante, é correto afirmar que:',
    correct: 'ela tem estabilidade desde a confirmação da gravidez até cinco meses após o parto, mesmo no contrato de experiência.',
    distractors: [
      'não há estabilidade, pois contratos por prazo determinado excluem a garantia da gestante.',
      'a estabilidade só existe se o empregador tiver sido comunicado antes da dispensa.',
      'a garantia dura apenas até o parto, sem qualquer período posterior de proteção.',
      'a empregada tem direito apenas a indenização simples, sem reintegração ou salários do período.',
    ],
    explanation: 'O art. 10, II, b, do ADCT assegura estabilidade à gestante da confirmação da gravidez até cinco meses após o parto, e a Súmula 244, III, do TST estende a garantia aos contratos por prazo determinado, inclusive o de experiência. O desconhecimento da gravidez pelo empregador não afasta o direito.',
    lawRef: 'ADCT, art. 10, II, b; TST, Súmula 244, III',
  },
  {
    id: 'oab-aut-tt-03', subjectId: 'oab_trabalho_trib', topicId: 'oab-tt-2', topicTitle: TT2, difficulty: 'facil',
    statement: 'Um trabalhador foi contratado em São Paulo, onde fica a sede da empresa, mas prestou serviços durante todo o contrato em uma filial situada em Recife, cidade onde ainda reside. Dispensado, pretende ajuizar reclamação trabalhista.\n\nA competência territorial para a reclamação é, em regra, do foro:',
    correct: 'de Recife, local da prestação de serviços, ainda que a sede da empresa seja em São Paulo.',
    distractors: [
      'de São Paulo, local da contratação e da sede da empresa reclamada.',
      'do domicílio dos sócios da empresa, onde quer que estejam domiciliados.',
      'da capital federal, por envolver empresa com atuação em mais de um estado.',
      'livremente escolhido pelo trabalhador, sem qualquer regra legal de competência.',
    ],
    explanation: 'O art. 651 da CLT fixa a competência das Varas do Trabalho, em regra, pelo local da prestação de serviços ao empregador, ainda que o trabalhador tenha sido contratado em outro lugar. A regra facilita o acesso à Justiça e a produção de prova onde o trabalho foi executado.',
    lawRef: 'CLT, art. 651',
  },
  {
    id: 'oab-aut-tt-04', subjectId: 'oab_trabalho_trib', topicId: 'oab-tt-3', topicTitle: TT3, difficulty: 'medio',
    statement: 'Uma empresa com débito tributário vencido adere a parcelamento regularmente concedido pela Fazenda Pública e mantém os pagamentos mensais em dia, mas ainda não quitou todas as parcelas.\n\nEnquanto durar o parcelamento regularmente cumprido, a exigibilidade do crédito tributário fica:',
    correct: 'suspensa, sem que o crédito esteja extinto antes da quitação integral.',
    distractors: [
      'extinta, pois o parcelamento equivale ao pagamento total do tributo devido.',
      'excluída, como ocorre com a isenção e a anistia previstas no CTN.',
      'plenamente exigível, podendo a Fazenda executar o total a qualquer momento.',
      'prescrita, pois o parcelamento faz correr o prazo prescricional contra a Fazenda.',
    ],
    explanation: 'O parcelamento é causa de suspensão da exigibilidade do crédito tributário, conforme o art. 151, VI, do CTN, ao lado de moratória, depósito integral, impugnações e recursos administrativos e liminares. Suspender não é extinguir: só o pagamento integral extingue o crédito, e o inadimplemento do parcelamento restabelece a exigibilidade.',
    lawRef: 'CTN, art. 151, VI',
  },
  {
    id: 'oab-aut-tt-05', subjectId: 'oab_trabalho_trib', topicId: 'oab-tt-3', topicTitle: TT3, difficulty: 'dificil',
    statement: 'Em execução fiscal contra uma sociedade, a Fazenda Pública pede o redirecionamento da cobrança ao sócio-gerente apenas porque a empresa deixou de pagar o tributo, sem demonstrar excesso de poderes, infração à lei ou dissolução irregular.\n\nSegundo o Código Tributário Nacional e a jurisprudência do STJ, o pedido deve ser:',
    correct: 'indeferido, pois o mero inadimplemento da obrigação tributária não gera responsabilidade pessoal do sócio.',
    distractors: [
      'deferido, pois sócios respondem sempre, com bens pessoais, por tributos da sociedade.',
      'deferido apenas quanto às multas, que têm natureza pessoal e intransferível.',
      'indeferido somente se o sócio provar que nunca participou da administração social.',
      'deferido automaticamente após a citação da empresa, sem necessidade de fundamentação.',
    ],
    explanation: 'O art. 135, III, do CTN responsabiliza pessoalmente diretores, gerentes e representantes por créditos decorrentes de atos praticados com excesso de poderes ou infração de lei, contrato social ou estatutos. A Súmula 430 do STJ resume: o inadimplemento, por si só, não gera responsabilidade solidária do sócio-gerente.',
    lawRef: 'CTN, art. 135, III; STJ, Súmula 430',
  },
  // ---------------- Penal / CPP ----------------
  {
    id: 'oab-aut-pen-01', subjectId: 'penal_processual', topicId: 'pcp-1', topicTitle: PEN1, difficulty: 'medio',
    statement: 'Analise a conduta de quem repele uma agressão:\n\n<b>I -</b> A agressão repelida é injusta e está acontecendo no momento da reação.\n<b>II -</b> Os meios empregados são os necessários e usados moderadamente para fazer cessar o ataque.\n<b>III -</b> Depois de neutralizado o agressor, o agente continua a golpeá-lo por vingança.\n\nConfigura legítima defesa, como excludente de ilicitude, a conduta descrita em:',
    correct: 'I e II, apenas, pois o excesso posterior por vingança não está coberto pela excludente.',
    distractors: [
      'I, II e III, pois quem age em legítima defesa pode punir o agressor depois do ataque.',
      'III, apenas, pois a vingança posterior demonstra a injustiça da agressão inicial.',
      'I, apenas, pois qualquer uso de força contra pessoa é ilícito no direito penal.',
      'nenhuma, pois a legítima defesa exige autorização prévia de autoridade policial.',
    ],
    explanation: 'O art. 25 do Código Penal define legítima defesa como repelir, usando moderadamente os meios necessários, agressão injusta, atual ou iminente, a direito próprio ou alheio. Cessada a agressão, golpes por vingança configuram excesso punível, doloso ou culposo, conforme o art. 23, parágrafo único.',
    lawRef: 'Código Penal, arts. 23 e 25',
  },
  {
    id: 'oab-aut-pen-02', subjectId: 'penal_processual', topicId: 'pcp-1', topicTitle: PEN1, difficulty: 'dificil',
    statement: 'Um agente subtrai de um supermercado um produto de valor ínfimo, sem violência, sendo primário e sem antecedentes, e o bem é imediatamente recuperado pela loja. A defesa sustenta que a conduta, embora formalmente típica, não merece a intervenção do direito penal.\n\nO fundamento invocado, acolhido pela jurisprudência dos tribunais superiores em casos assim, é o princípio da:',
    correct: 'insignificância, diante da mínima ofensividade, da inexpressiva lesão e do reduzido grau de reprovabilidade.',
    distractors: [
      'legalidade estrita, que veda qualquer interpretação favorável ao acusado.',
      'culpabilidade presumida, que dispensa a análise do dano causado pela conduta.',
      'intervenção máxima, segundo a qual o direito penal deve punir toda lesão patrimonial.',
      'responsabilidade objetiva, que torna irrelevantes primariedade e valor do bem.',
    ],
    explanation: 'O princípio da insignificância ou bagatela exclui a tipicidade material quando presentes mínima ofensividade da conduta, nenhuma periculosidade social da ação, reduzido grau de reprovabilidade e inexpressividade da lesão, vetores fixados pelo STF. Não é salvo-conduto para furtos reiterados ou de maior valor.',
    lawRef: 'Princípio da insignificância (STF)',
  },
  {
    id: 'oab-aut-pen-03', subjectId: 'penal_processual', topicId: 'pcp-4', topicTitle: PEN2, difficulty: 'dificil',
    statement: 'Em processo criminal, o juiz decreta a prisão preventiva do acusado afirmando apenas a gravidade abstrata do crime imputado e a repercussão do caso na imprensa, sem indicar fatos concretos de risco à ordem pública, à instrução ou à aplicação da lei penal.\n\nA decisão, nos termos do Código de Processo Penal, é:',
    correct: 'insuficiente, pois a preventiva exige prova da existência do crime, indício suficiente de autoria e fundamento concreto de cautelaridade.',
    distractors: [
      'válida, pois a gravidade abstrata do delito basta para decretar a prisão preventiva.',
      'válida, pois a repercussão midiática equivale à garantia da ordem pública.',
      'insuficiente apenas por não fixar prazo máximo de duração da prisão decretada.',
      'válida como antecipação da pena, diante da probabilidade de condenação futura.',
    ],
    explanation: 'O art. 312 do CPP exige prova da existência do crime e indício suficiente de autoria, somados a fundamento cautelar concreto: garantia da ordem pública ou econômica, conveniência da instrução ou assegurar a aplicação da lei penal. Gravidade abstrata e clamor público não bastam, e prisão cautelar não é antecipação de pena.',
    lawRef: 'CPP, art. 312',
  },
];

export const OAB_AUTORAIS: Question[] = SEEDS.map((seed, index) => {
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: seed.id,
    subjectId: seed.subjectId,
    topicId: seed.topicId,
    topicTitle: seed.topicTitle,
    difficulty: seed.difficulty,
    source: 'curada',
    banca: 'FGV • OAB (autoral)',
    statement: seed.statement,
    options,
    correctIndex: correctPosition,
    explanation: seed.explanation,
    lawRef: seed.lawRef,
    examInfo: {
      banca: 'FGV',
      orgao: 'OAB',
      ano: 2027,
      cargo: '1ª Fase — Exame de Ordem',
      contestId: 'oab-exame-ordem',
    },
  };
});
