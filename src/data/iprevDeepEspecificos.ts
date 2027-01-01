import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado dos Conhecimentos Específicos (peso 2) do IPREV-MA —
 * Técnico Previdenciário (cód. 38), Edital Unificado MA 01/2026, banca FCC.
 * Blocos E1–E6: Direito Constitucional/Administrativo, Direito Previdenciário,
 * Administração Orçamentária/Financeira e Contabilidade e Gestão de Pessoas.
 * Expande os guias de iprevVerticalizedProgram.ts e os livros de
 * studyLibrary.ts. Onde a regra depende de norma estadual específica sem
 * lastro no material do repo (alíquotas, idades e prazos do RPPS-MA), o texto
 * ensina o conceito e manda conferir a lei estadual vigente, sem inventar
 * número.
 */
export const IPREV_DEEP_ESPECIFICOS: IbgeDeepContentMap = {
  'iprev-dir-constitution': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Fundamentos e objetivos: arts. 1º a 4º, a moldura de tudo',
        body: `A Constituição de 1988 abre com os princípios fundamentais (arts. 1º a 4º), e a FCC cobra a localização exata de cada um. O art. 1º lista os fundamentos da República: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político — o mnemônico SO-CI-DI-VA-PLU. O art. 2º consagra a separação dos Poderes (Legislativo, Executivo e Judiciário, independentes e harmônicos). O art. 3º traz os objetivos fundamentais: construir sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades sociais e regionais; promover o bem de todos sem preconceitos. O art. 4º disciplina as relações internacionais (independência nacional, prevalência dos direitos humanos, autodeterminação dos povos, não intervenção, solução pacífica de conflitos, repúdio ao terrorismo e ao racismo, entre outros).

A distinção que a banca explora: fundamento é a base sobre a qual a República se apoia (art. 1º); objetivo é a meta a alcançar (art. 3º); princípio das relações internacionais orienta a atuação externa (art. 4º). Trocar "dignidade da pessoa humana" para o art. 3º ou "erradicar a pobreza" para o art. 1º é o distrator clássico. Para o Técnico Previdenciário, a dignidade da pessoa humana e os valores sociais do trabalho são a justificativa constitucional da proteção previdenciária: benefício não é favor do Estado, é instrumento de vida digna de quem trabalhou.`,
        keyPoints: [
          'Art. 1º fundamentos (SO-CI-DI-VA-PLU); art. 2º separação dos Poderes; art. 3º objetivos; art. 4º relações internacionais.',
          'Dignidade da pessoa humana = fundamento; erradicar a pobreza = objetivo. Não inverta.',
        ],
        codeBlock: `ART. 1º FUNDAMENTOS      ART. 3º OBJETIVOS          ART. 4º REL. INTERNACIONAIS
soberania                sociedade livre/justa      independência nacional
cidadania                desenvolvimento nacional   prevalência dos direitos humanos
dignidade humana         erradicar a pobreza        autodeterminação dos povos
valores do trabalho      reduzir desigualdades      não intervenção
pluralismo político      bem de todos sem preconceito solução pacífica de conflitos`,
      },
      {
        heading: 'Direitos individuais (art. 5º) e os remédios constitucionais',
        body: `O art. 5º protege vida, liberdade, igualdade, segurança e propriedade, com um rol extenso de garantias: legalidade (ninguém é obrigado a fazer ou deixar de fazer algo senão em virtude de lei), irretroatividade da lei penal mais gravosa, devido processo legal, contraditório e ampla defesa, presunção de inocência, inviolabilidade do domicílio e das comunicações, liberdade de expressão e de reunião, direito de petição e de obtenção de certidões. Nenhum direito é absoluto: garantias admitem restrição legal proporcional, e é erro afirmar eficácia ilimitada de qualquer inciso.

O coração da cobrança são os remédios constitucionais, cada um com bem jurídico próprio. Habeas corpus (LXVIII) protege a liberdade de locomoção contra violência ou coação ilegal. Habeas data (LXXII) assegura conhecimento e retificação de informações pessoais em registros de entidades governamentais ou de caráter público. Mandado de segurança (LXIX) protege direito líquido e certo não amparado por habeas corpus ou habeas data, contra ilegalidade ou abuso de poder de autoridade. Mandado de injunção (LXXI) supre omissão normativa que inviabilize direito constitucional. Ação popular (LXXIII) permite a qualquer cidadão anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural. Na rotina do IPREV, o mandado de segurança é o remédio que aparece contra indeferimento ilegal de benefício com prova documental pronta (direito líquido e certo não admite dilação probatória).`,
        keyPoints: [
          'Habeas corpus = locomoção; habeas data = dados pessoais; mandado de segurança = direito líquido e certo; injunção = omissão normativa; ação popular = patrimônio público.',
          'Direito líquido e certo exige prova pré-constituída: sem discussão probatória em audiência.',
        ],
        callout: 'Teste da FCC: identifique o bem ameaçado antes de olhar as alternativas. Se não há locomoção, habeas corpus está fora, por mais "urgente" que o caso pareça.',
      },
      {
        heading: 'Direitos sociais (art. 6º) e a previdência como direito social',
        body: `O art. 6º enumera os direitos sociais: educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância e assistência aos desamparados. São direitos de segunda geração, que exigem prestação positiva do Estado — diferente dos direitos individuais clássicos, que em regra exigem abstenção estatal. A previdência social aparece aqui como direito social e reaparece organizada nos arts. 194 a 204, dentro da seguridade social.

Os arts. 7º a 11 detalham direitos dos trabalhadores urbanos e rurais (salário mínimo, jornada, férias, licença-maternidade e paternidade, aviso prévio, direito de greve e organização sindical, entre outros). Para a prova, guarde a arquitetura: art. 5º = direitos individuais e coletivos; art. 6º = rol dos direitos sociais; arts. 7º a 11 = direitos dos trabalhadores; arts. 12 e 13 = nacionalidade; arts. 14 a 16 = direitos políticos. A FCC adora deslocar um item de capítulo: "previdência social é direito político" ou "voto é direito social do art. 6º" são alternativas falsas justamente por quebrarem essa arquitetura.`,
        keyPoints: [
          'Art. 5º individuais; art. 6º sociais (inclui previdência); arts. 7º–11 trabalhadores; arts. 12–13 nacionalidade; arts. 14–16 políticos.',
          'Direito social pede prestação do Estado; direito individual clássico pede, em regra, abstenção.',
        ],
      },
      {
        heading: 'Nacionalidade e direitos políticos: quem pode o quê',
        body: `A nacionalidade (art. 12) distingue brasileiros natos — nascidos no Brasil, filhos de brasileiro a serviço do país no exterior ou registrados em repartição competente, entre as hipóteses constitucionais — e naturalizados, que adquirem a nacionalidade brasileira por processo legal. A Constituição reserva certos cargos a natos (como Presidente e Vice-Presidente da República, Presidente da Câmara e do Senado, Ministro do STF, carreira diplomática e oficial das Forças Armadas) e veda à lei tratar natos e naturalizados de forma distinta além das hipóteses constitucionais. O art. 13 define o português como idioma oficial e os símbolos nacionais.

Os direitos políticos (arts. 14 a 16) tratam de soberania popular exercida pelo voto direto e secreto, com valor igual para todos, e de plebiscito, referendo e iniciativa popular. O alistamento e o voto são obrigatórios para os maiores de 18 anos e facultativos para analfabetos, maiores de 70 anos e jovens de 16 e 17 anos; estrangeiros e conscritos durante o serviço militar obrigatório não podem se alistar. Elegibilidade exige nacionalidade brasileira, pleno exercício dos direitos políticos, alistamento, domicílio eleitoral, filiação partidária e idade mínima conforme o cargo. A perda ou suspensão dos direitos políticos só ocorre nas hipóteses do art. 15 — cassação é vedada.`,
        keyPoints: [
          'Cargos privativos de nato são exceção constitucional expressa; regra é igualdade entre nato e naturalizado.',
          'Voto facultativo: analfabetos, maiores de 70, 16–17 anos. Vedada a cassação de direitos políticos (art. 15).',
        ],
      },
      {
        heading: 'Seguridade social (art. 194): saúde, previdência e assistência',
        body: `O art. 194 define a seguridade social como conjunto integrado de ações dos Poderes Públicos e da sociedade para assegurar direitos relativos à saúde, à previdência e à assistência social. Os objetivos do parágrafo único são cobrados literalmente: universalidade da cobertura e do atendimento; uniformidade e equivalência dos benefícios urbanos e rurais; seletividade e distributividade na prestação; irredutibilidade do valor dos benefícios; equidade na forma de participação no custeio; diversidade da base de financiamento; caráter democrático e descentralizado da gestão, com participação quadripartite (trabalhadores, empregadores, aposentados e Governo).

O financiamento (art. 195) é conjugado: recursos dos orçamentos dos entes federativos e contribuições sociais de empregadores, trabalhadores, receita de concursos de prognósticos e importador, entre outras fontes. A lógica de cada ramo é distinta e cai em prova o tempo todo: saúde é universal e igualitária, sem contribuição prévia; previdência é contributiva e de filiação obrigatória, substituindo renda diante de riscos; assistência é prestada a quem dela necessitar, independentemente de contribuição. Confundir essas três portas de acesso é o erro que este tópico quer eliminar — ele é a base dos três tópicos previdenciários do bloco E3.`,
        keyPoints: [
          'Saúde: universal. Previdência: contributiva e obrigatória. Assistência: necessidade, sem contribuição.',
          'Art. 194, parágrafo único: universalidade, uniformidade, seletividade, irredutibilidade, equidade no custeio, diversidade de financiamento, gestão quadripartite.',
        ],
      },
      {
        heading: 'Como a FCC monta a questão neste tópico',
        body: `A FCC trabalha com literalidade deslocada: pega um inciso verdadeiro e muda o artigo, o destinatário ou o remédio. O método seguro é triplo. Primeiro, localize o capítulo (fundamentos, individuais, sociais, nacionalidade, políticos, seguridade). Segundo, identifique o bem jurídico ou o sujeito (locomoção, dado pessoal, direito líquido e certo, nato, eleitor). Terceiro, só então compare alternativas, eliminando as que trocam capítulo ou bem protegido.

Desconfie de absolutos: "sempre", "nunca", "em qualquer hipótese" costumam marcar a alternativa errada em direitos fundamentais, porque garantias admitem limites legais e ponderação. E atenção ao comando: quando a questão pede a afirmação incorreta, a alternativa "mais bonita" pode ser justamente a verdadeira que deve ser descartada.`,
        keyPoints: [
          'Capítulo → bem jurídico/sujeito → alternativas. Nunca comece pelas alternativas.',
          'Absolutos ("sempre", "nunca") em direitos fundamentais são sinal de distrator.',
        ],
      },
    ],
    glossary: [
      { term: 'Fundamentos da República', definition: 'Bases do Estado brasileiro listadas no art. 1º da CF/88.', example: 'Dignidade da pessoa humana e pluralismo político.' },
      { term: 'Direito líquido e certo', definition: 'Direito comprovável de plano, com prova documental pré-constituída, protegido por mandado de segurança.', example: 'Benefício indeferido apesar de todos os requisitos documentados.' },
      { term: 'Direito social', definition: 'Direito que exige prestação positiva do Estado para vida digna (art. 6º).', example: 'Previdência social, saúde e educação.' },
      { term: 'Seguridade social', definition: 'Sistema integrado de saúde, previdência e assistência social (art. 194).', example: 'Financiamento conjugado de entes e contribuições sociais.' },
      { term: 'Brasileiro nato', definition: 'Quem adquire a nacionalidade brasileira pelo nascimento nas hipóteses do art. 12, I.', example: 'Nascido no Brasil, ainda que de pais estrangeiros não a serviço do país.' },
    ],
    concreteExample: {
      title: 'Indeferimento de benefício e o remédio certo (estilo FCC)',
      scenario: 'Servidora estadual efetiva teve a aposentadoria indeferida por ato que desconsiderou tempo de contribuição comprovado por certidão juntada ao processo. Um colega sugere habeas corpus "porque é mais rápido"; outro, habeas data "para corrigir o cadastro"; um terceiro, mandado de segurança.',
      resolution: 'Passo 1 — bem jurídico: não há ameaça à liberdade de locomoção, logo habeas corpus (art. 5º, LXVIII) está descartado. Passo 2 — habeas data (LXXII) serve para conhecer/retificar dados pessoais em registro público; o problema aqui não é acesso a dado, é ato ilegal que viola direito comprovável por documento. Passo 3 — havendo direito líquido e certo (requisitos demonstrados por prova pré-constituída) e ato de autoridade com ilegalidade, o remédio é o mandado de segurança (LXIX). Se a prova dependesse de audiência e perícia, o mandado de segurança não caberia e a via seria a ação ordinária — detalhe que a FCC usa para inverter o gabarito.',
    },
    trap: 'Trocar o remédio pelo bem protegido: habeas corpus para qualquer urgência, habeas data para qualquer erro de cadastro e mandado de segurança mesmo sem prova pré-constituída. A FCC também desloca itens de capítulo (previdência como "direito político", dignidade como "objetivo do art. 3º").',
    activities: [
      {
        id: 'fix-iprev-dir-constitution-1', type: 'quiz',
        prompt: 'Assinale a alternativa que associa corretamente fundamento e objetivo da República.',
        options: [
          'Fundamento: dignidade da pessoa humana; objetivo: erradicar a pobreza e reduzir desigualdades.',
          'Fundamento: erradicar a pobreza; objetivo: dignidade da pessoa humana.',
          'Fundamento: não intervenção; objetivo: pluralismo político.',
          'Fundamento: desenvolvimento nacional; objetivo: soberania.',
        ],
        correctIndex: 0,
        feedback: 'Dignidade da pessoa humana está no art. 1º (fundamentos); erradicar a pobreza e reduzir desigualdades está no art. 3º (objetivos). Não intervenção é princípio das relações internacionais (art. 4º) e soberania é fundamento, não objetivo.',
      },
      {
        id: 'fix-iprev-dir-constitution-2', type: 'caso_pratico',
        prompt: 'Um cidadão quer conhecer e retificar informações sobre si constantes de registro de entidade governamental, após recusa administrativa. O remédio constitucional cabível é:',
        options: [
          'Habeas data.',
          'Mandado de injunção.',
          'Ação popular.',
          'Habeas corpus.',
        ],
        correctIndex: 0,
        feedback: 'Conhecer e retificar dados pessoais em registros governamentais é o objeto do habeas data (art. 5º, LXXII). Injunção supre omissão normativa, ação popular protege patrimônio público e habeas corpus protege locomoção — nenhum deles trata de dado pessoal.',
      },
      {
        id: 'fix-iprev-dir-constitution-3', type: 'quiz',
        prompt: 'Sobre os ramos da seguridade social, é correto afirmar que:',
        options: [
          'A assistência social exige contribuição prévia do beneficiário.',
          'A saúde é contributiva e de filiação obrigatória.',
          'A previdência é contributiva; a saúde é universal; a assistência atende a quem dela necessitar, sem contribuição.',
          'A previdência social é universal e independe de contribuição.',
        ],
        correctIndex: 2,
        feedback: 'Cada ramo tem porta de acesso própria: saúde universal e igualitária; previdência contributiva e de filiação obrigatória (art. 201); assistência a quem necessitar, independentemente de contribuição (art. 203). As demais invertem essas lógicas.',
      },
      {
        id: 'fix-iprev-dir-constitution-4', type: 'quiz',
        prompt: 'O voto é facultativo para:',
        options: [
          'Estrangeiros residentes no Brasil há mais de 10 anos.',
          'Analfabetos, maiores de 70 anos e jovens de 16 e 17 anos.',
          'Conscritos durante o serviço militar obrigatório.',
          'Servidores públicos em estágio probatório.',
        ],
        correctIndex: 1,
        feedback: 'O art. 14, § 1º, torna o voto facultativo para analfabetos, maiores de 70 anos e jovens de 16 e 17 anos. Estrangeiros e conscritos nem sequer podem se alistar; estágio probatório não altera direitos políticos.',
      },
    ],
  },
  'iprev-dir-state': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Federação: União, estados, DF e municípios autônomos',
        body: `O art. 18 da CF/88 estabelece que a organização político-administrativa da República compreende União, estados, Distrito Federal e municípios, todos autônomos. Autonomia não é soberania: soberana é a República Federativa do Brasil; os entes federativos têm capacidade de auto-organização, autogoverno e autoadministração dentro dos limites constitucionais, sem direito de secessão. A forma federativa de Estado é cláusula pétrea (art. 60, § 4º), assim como o voto direto, secreto, universal e periódico, a separação dos Poderes e os direitos e garantias individuais — não podem ser abolidas nem por emenda constitucional.

A repartição de competências segue a lógica de predominância do interesse: à União cabem temas de interesse nacional, aos estados os regionais e aos municípios os locais, com competências comuns (art. 23, como cuidar da saúde e proteger o meio ambiente) e concorrentes para legislar (art. 24). Para o IPREV-MA, o ponto prático é este: o Maranhão organiza seu RPPS e sua Administração indireta dentro da moldura constitucional federal (arts. 37 e 40), mas a gestão do regime dos seus servidores civis efetivos é estadual — não é o INSS nem a União quem concede a aposentadoria do servidor estadual efetivo.`,
        keyPoints: [
          'Entes federativos são autônomos; soberana é a República. Sem direito de secessão.',
          'Cláusulas pétreas: forma federativa, voto, separação dos Poderes, direitos e garantias individuais.',
        ],
        codeBlock: `REPÚBLICA FEDERATIVA DO BRASIL (soberana)
├── União .................... interesse nacional
├── Estados (ex.: Maranhão) .. interesse regional -> RPPS estadual (IPREV-MA)
├── Distrito Federal ......... acumula competências estaduais e municipais
└── Municípios ............... interesse local
Competências: privativas | comuns (art. 23) | concorrentes p/ legislar (art. 24)`,
      },
      {
        heading: 'Os três Poderes e os freios e contrapesos',
        body: `O art. 2º declara Legislativo, Executivo e Judiciário independentes e harmônicos entre si. O Legislativo legisla e fiscaliza (com auxílio do Tribunal de Contas no controle externo); o Executivo administra, executa políticas públicas e exerce a chefia de Estado e de Governo no âmbito federal; o Judiciário julga conflitos e guarda a Constituição. A separação não é isolamento: é sistema de freios e contrapesos — o Executivo sanciona ou veta leis, o Legislativo pode derrubar o veto e julgar contas, o Judiciário declara inconstitucionalidade de atos dos demais.

A FCC cobra funções típicas e atípicas. Função típica do Legislativo é legislar e fiscalizar; atipicamente, ele administra sua estrutura interna e julga determinadas autoridades em crimes de responsabilidade. O Executivo tem função típica administrativa, mas atipicamente legisla (medidas provisórias, no âmbito federal) e julga processos administrativos. O Judiciário julga tipicamente, mas administra seus serviços e elabora seu regimento. Quem confunde "Administração Pública" com "Poder Executivo inteiro" ou com "todos os Poderes" erra: Administração é a atividade administrativa do Estado, exercida predominantemente pelo Executivo, mas também, em suas estruturas internas, pelos demais Poderes.`,
        keyPoints: [
          'Independência + harmonia = freios e contrapesos, não isolamento.',
          'Cada Poder tem função típica e funções atípicas (legislar, administrar, julgar em doses distintas).',
        ],
      },
      {
        heading: 'Administração direta e indireta: órgão não é entidade',
        body: `A Administração direta é o conjunto de órgãos que integram a estrutura do próprio ente federativo — secretarias estaduais, por exemplo. Órgão é centro de competência sem personalidade jurídica própria: quem responde pelos seus atos é o ente federativo. A Administração indireta é formada por entidades com personalidade jurídica própria, criadas por lei para executar serviços descentralizados: autarquias, fundações públicas, empresas públicas e sociedades de economia mista.

As diferenças entre as entidades são cobradas em quadro. Autarquia tem personalidade de direito público, patrimônio e receita próprios, e executa serviço público típico — é o modelo do instituto de previdência estadual. Fundação pública pode ter personalidade de direito público ou privado, voltada a fins de interesse social definidos em lei. Empresa pública tem capital exclusivamente público e personalidade de direito privado; sociedade de economia mista tem capital público e privado, com controle acionário estatal, também de direito privado. Descentralização (transferir a execução a entidade com personalidade própria) não se confunde com desconcentração (distribuir competências entre órgãos da mesma pessoa jurídica). O IPREV-MA, como unidade gestora do RPPS estadual, situa-se na Administração indireta: tem personalidade própria, autonomia administrativa e financeira nos limites da lei, e se submete aos princípios do art. 37 como qualquer entidade pública.`,
        keyPoints: [
          'Órgão: sem personalidade jurídica. Entidade da indireta: com personalidade própria, criada por lei.',
          'Descentralização = para outra pessoa jurídica. Desconcentração = entre órgãos da mesma pessoa.',
        ],
        codeBlock: `DIRETA (órgãos, sem personalidade)   INDIRETA (entidades, com personalidade)
secretarias, gabinetes, diretorias   autarquia ......... direito público (ex.: instituto de previdência)
        |                            fundação pública .. público ou privado, fim social
        └── desconcentração          empresa pública ... direito privado, capital 100% público
                                     soc. economia mista direito privado, capital misto c/ controle estatal
                                     (descentralização: execução sai da pessoa do ente)`,
      },
      {
        heading: 'Servidores públicos: cargo, emprego e função',
        body: `Agente público é gênero: abrange agentes políticos, servidores estatais e particulares em colaboração com o Poder Público. Servidor público, em sentido estrito, é quem mantém vínculo profissional com a Administração. A distinção decisiva para a previdência é a natureza do vínculo: titular de cargo efetivo, provido por concurso público, submete-se a regime estatutário e integra o RPPS do ente; ocupante apenas de cargo em comissão, empregado público celetista e contratado temporário vinculam-se, em regra, ao RGPS.

Cargo público é o conjunto de atribuições e responsabilidades criado por lei, com denominação própria e vencimento pago pelos cofres públicos. Emprego público é o posto de trabalho sob regime celetista, comum em empresas públicas e sociedades de economia mista. Função pública é o conjunto de atribuições sem cargo correspondente, como a função de confiança exercida por servidor efetivo. A FCC testa exatamente essa triade: chamar emprego celetista de "cargo efetivo" ou afirmar que comissionado exclusivo integra automaticamente o RPPS são erros clássicos. No Maranhão, o regime estatutário dos funcionários civis é disciplinado pela Lei nº 6.107/1994, e não pela Lei nº 8.112/1990, que é federal.`,
        keyPoints: [
          'Cargo efetivo (estatutário, concurso) → RPPS. Comissão exclusiva, emprego celetista e temporário → em regra, RGPS.',
          'Servidor civil do Maranhão: Lei 6.107/1994. Lei 8.112/1990 é federal.',
        ],
      },
      {
        heading: 'Controle e posição do IPREV-MA na estrutura estadual',
        body: `Entidade da Administração indireta não é ilha: ela se vincula ao ente instituidor por supervisão/tutela administrativa — controle finalístico de legalidade e de cumprimento da finalidade legal, sem subordinação hierárquica direta como a que existe entre órgãos. Além disso, submete-se ao controle externo do Poder Legislativo com auxílio do Tribunal de Contas, ao controle judicial de legalidade e aos princípios constitucionais da Administração.

Na prática previdenciária, isso significa que a unidade gestora do RPPS concede e mantém benefícios segundo a lei, presta contas, submete sua gestão atuarial e financeira a fiscalização e responde por seus atos como pessoa jurídica própria. Para a prova, guarde o par: hierarquia existe dentro da mesma pessoa jurídica (entre órgãos e agentes); entre ente e entidade da indireta há vinculação e tutela, não hierarquia. Alternativa que coloca o IPREV-MA como "órgão subordinado hierarquicamente à secretaria" mistura os dois conceitos e está errada.`,
        keyPoints: [
          'Entre ente e autarquia: vinculação/tutela finalística, não hierarquia.',
          'Controle externo: Legislativo + Tribunal de Contas; controle judicial: legalidade.',
        ],
      },
    ],
    glossary: [
      { term: 'Autonomia federativa', definition: 'Capacidade de auto-organização e autoadministração dos entes, dentro da Constituição.', example: 'Maranhão organiza seu RPPS e sua Administração indireta.' },
      { term: 'Órgão público', definition: 'Centro de competência sem personalidade jurídica própria.', example: 'Secretaria de Estado.' },
      { term: 'Autarquia', definition: 'Entidade da Administração indireta, com personalidade de direito público, criada por lei para serviço público típico.', example: 'Instituto estadual gestor de previdência.' },
      { term: 'Descentralização', definition: 'Transferência da execução de serviço a entidade com personalidade própria.', example: 'Criação de autarquia previdenciária.' },
      { term: 'Tutela administrativa', definition: 'Controle finalístico do ente sobre entidade vinculada, sem hierarquia.', example: 'Supervisão da finalidade legal da autarquia.' },
    ],
    concreteExample: {
      title: 'Secretaria × instituto de previdência (estilo FCC)',
      scenario: 'Questão descreve: (I) a Secretaria de Estado da Administração firmou contrato e foi demandada em juízo em nome próprio; (II) o instituto estadual de previdência, criado por lei, concedeu aposentadoria e responde por seus atos. Pede-se a classificação correta das duas estruturas.',
      resolution: 'Passo 1 — secretaria é órgão da Administração direta: não tem personalidade jurídica, logo quem responde em juízo é o Estado, não a secretaria em nome próprio; a afirmação I está errada nesse ponto. Passo 2 — instituto criado por lei, com personalidade de direito público e finalidade previdenciária, é autarquia da Administração indireta: responde por seus atos como pessoa jurídica própria, sob tutela do Estado e controle externo. Passo 3 — portanto, só a descrição II está correta. A FCC inverte os papéis para testar órgão × entidade e hierarquia × tutela.',
    },
    trap: 'Atribuir personalidade jurídica a órgão, tratar autarquia como órgão subordinado hierarquicamente e confundir descentralização com desconcentração. No vínculo: chamar comissionado exclusivo ou celetista de integrante automático do RPPS.',
    activities: [
      {
        id: 'fix-iprev-dir-state-1', type: 'quiz',
        prompt: 'Sobre órgãos e entidades da Administração, é correto afirmar que:',
        options: [
          'Órgãos têm personalidade jurídica própria e patrimônio autônomo.',
          'Autarquias integram a Administração direta como órgãos especializados.',
          'Secretarias estaduais são entidades da Administração indireta.',
          'Entidades da Administração indireta têm personalidade jurídica própria e são criadas por lei.',
        ],
        correctIndex: 3,
        feedback: 'Entidade da indireta (autarquia, fundação, empresa pública, sociedade de economia mista) tem personalidade própria e nasce de lei. Órgão, como a secretaria, é centro de competência sem personalidade; quem responde por ele é o ente federativo.',
      },
      {
        id: 'fix-iprev-dir-state-2', type: 'quiz',
        prompt: 'A distribuição de competências entre diretorias e coordenações dentro de uma mesma secretaria caracteriza:',
        options: [
          'Descentralização.',
          'Privatização.',
          'Tutela administrativa.',
          'Desconcentração.',
        ],
        correctIndex: 3,
        feedback: 'Desconcentração reparte competências entre órgãos da mesma pessoa jurídica. Descentralização transfere a execução a outra pessoa jurídica (entidade da indireta). Tutela é o controle finalístico sobre a entidade vinculada.',
      },
      {
        id: 'fix-iprev-dir-state-3', type: 'caso_pratico',
        prompt: 'Um ocupante apenas de cargo em comissão no Estado, sem cargo efetivo, pergunta a qual regime previdenciário se vincula. A resposta correta, em regra, é:',
        options: [
          'Ao RPPS estadual, como qualquer agente público.',
          'Ao RGPS (INSS), pois o RPPS é dos titulares de cargo efetivo.',
          'A nenhum regime, pois comissionado não contribui.',
          'Ao sistema dos militares estaduais.',
        ],
        correctIndex: 1,
        feedback: 'O RPPS (art. 40 da CF/88) destina-se aos titulares de cargo efetivo. Comissionado exclusivo, temporário e celetista vinculam-se, em regra, ao RGPS. A alternativa A é o distrator clássico de "todo agente público está no RPPS".',
      },
      {
        id: 'fix-iprev-dir-state-4', type: 'quiz',
        prompt: 'Não pode ser objeto de emenda constitucional tendente a abolir:',
        options: [
          'A alíquota de contribuição previdenciária de um regime.',
          'A estrutura interna de uma autarquia estadual.',
          'O nome de um ministério ou secretaria.',
          'A forma federativa de Estado e a separação dos Poderes.',
        ],
        correctIndex: 3,
        feedback: 'O art. 60, § 4º, protege como cláusulas pétreas a forma federativa, o voto direto/secreto/universal/periódico, a separação dos Poderes e os direitos e garantias individuais. Alíquotas e estruturas administrativas são matéria infraconstitucional ou emendável.',
      },
    ],
  },
  'iprev-dir-administrative': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'LIMPE: os princípios expressos do art. 37',
        body: `O art. 37, caput, impõe à Administração direta e indireta de qualquer Poder, em todos os entes federativos, os princípios da legalidade, impessoalidade, moralidade, publicidade e eficiência — o LIMPE. Legalidade administrativa é invertida em relação ao particular: o cidadão pode fazer tudo o que a lei não proíbe; o agente público só pode fazer o que a lei autoriza ou determina. Impessoalidade veda favorecimento e perseguição: a atuação deve visar ao interesse público, e a publicidade dos atos não pode promover pessoalmente autoridades. Moralidade exige conduta ética e proba, além da mera legalidade formal. Publicidade é regra de transparência dos atos, com exceções de sigilo previstas em lei. Eficiência, incluída pela EC 19/1998, exige resultado com qualidade e economicidade, sem atropelar os demais princípios.

Além dos expressos, a doutrina e a lei reconhecem princípios implícitos cobrados pela FCC: supremacia do interesse público, indisponibilidade do interesse público, autotutela (a Administração revê os próprios atos), continuidade do serviço público, razoabilidade e proporcionalidade, segurança jurídica e motivação. A pegadinha recorrente é trocar o conteúdo: atribuir à impessoalidade o dever de publicar atos, ou à publicidade a vedação de favorecimento. Decore pelo verbo: legalidade autoriza, impessoalidade não favorece, moralidade não desvia, publicidade mostra, eficiência entrega.`,
        keyPoints: [
          'Legalidade do agente: só o que a lei autoriza. Do particular: tudo o que a lei não proíbe.',
          'Impessoalidade ≠ publicidade: uma veda favorecimento/promoção pessoal; outra impõe transparência.',
        ],
        codeBlock: `L Legalidade ..... agente só faz o que a lei autoriza
I Impessoalidade . sem favorecimento/perseguição; sem promoção pessoal
M Moralidade ..... probidade e ética além da forma legal
P Publicidade .... transparência como regra; sigilo é exceção legal
E Eficiência ..... resultado com qualidade e economicidade (EC 19/1998)`,
      },
      {
        heading: 'Poderes administrativos: vinculado, discricionário e os demais',
        body: `Poder administrativo é prerrogativa instrumental para cumprir a lei, sempre limitada por ela. No poder vinculado, a lei predetermina conduta, requisitos e resultado: presentes os pressupostos, o agente deve praticar o ato exatamente como previsto — é o caso da concessão de benefício quando todos os requisitos legais estão cumpridos. No poder discricionário, a lei deixa margem de escolha quanto a conveniência e oportunidade (mérito administrativo), dentro dos limites legais; discricionariedade não é arbitrariedade, e o ato continua controlável quanto a competência, finalidade, forma, motivo e proporcionalidade.

Completam o quadro: poder hierárquico (ordenar, coordenar, fiscalizar e rever atos de subordinados), poder disciplinar (apurar e punir infrações de servidores e de quem tem vínculo especial com a Administração), poder regulamentar (editar normas complementares para fiel execução da lei, sem inovar contra ela) e poder de polícia (limitar direitos individuais em favor do interesse coletivo, como fiscalizar e interditar). A FCC mistura os pares: punir servidor é disciplinar, não "de polícia"; fiscalizar estabelecimento é polícia, não disciplinar. E o controle judicial alcança a legalidade do ato discricionário, mas não substitui o mérito escolhido dentro da lei.`,
        keyPoints: [
          'Vinculado: lei predetermina; cumpridos os requisitos, o ato é devido. Discricionário: margem legal de mérito, nunca arbitrariedade.',
          'Disciplinar pune vínculo interno; polícia limita direito de particular em favor da coletividade.',
        ],
      },
      {
        heading: 'Ato administrativo: elementos, atributos e espécies',
        body: `Ato administrativo é a manifestação unilateral de vontade da Administração, no exercício de função administrativa, que produz efeitos jurídicos. Seus elementos (requisitos de validade) são competência (quem pode praticar), finalidade (interesse público previsto em lei), forma (modo de exteriorização), motivo (pressuposto de fato e de direito) e objeto (efeito jurídico imediato). O mnemônico CO-FI-FO-MO-OB ajuda, mas a prova cobra o vício de cada um: autoridade incompetente, desvio de finalidade, forma inadequada, motivo inexistente ou falso e objeto ilícito ou impossível.

Os atributos são presunção de legitimidade e veracidade (o ato nasce válido até prova em contrário, cabendo ao administrado impugnar), imperatividade (impõe-se independentemente de concordância, quando a lei assim prevê), exigibilidade (pode ser exigido, inclusive com meios indiretos de coerção) e autoexecutoriedade (a Administração executa diretamente, sem ordem judicial, apenas quando a lei autoriza ou há urgência — nem todo ato a possui). Espécies frequentes: atos normativos (decretos, portarias normativas), ordinatórios (instruções internas), negociais (licença, autorização, permissão — licença é vinculada; autorização é discricionária e precária), enunciativos (certidões e atestados, que apenas declaram fato) e punitivos (multa, interdição). Conceder aposentadoria é ato vinculado quando cumpridos os requisitos; expedir certidão de tempo de contribuição é ato enunciativo.`,
        keyPoints: [
          'Elementos: competência, finalidade, forma, motivo, objeto. Atributos: presunção de legitimidade, imperatividade, exigibilidade, autoexecutoriedade (nem sempre).',
          'Licença = vinculada; autorização = discricionária e precária; certidão = enunciativo.',
        ],
        codeBlock: `ELEMENTOS (validade)          ATRIBUTOS (força do ato)
COmpetência - quem pratica    presunção de legitimidade/veracidade
FInalidade  - interesse público imperatividade (impõe-se ao destinatário)
FOrma       - como se exterioriza exigibilidade (coerção indireta)
MOtivo      - fato + direito  autoexecutoriedade (só c/ lei ou urgência)
OBjeto      - efeito imediato`,
      },
      {
        heading: 'Anulação, revogação e convalidação: o trio que decide questão',
        body: `Extinção do ato por vício ou por mérito segue regras opostas. Anulação decorre de ilegalidade: pode ser feita pela Administração (autotutela) ou pelo Judiciário, produz efeitos retroativos (ex tunc) e alcança atos vinculados e discricionários ilegais. Revogação decorre de conveniência e oportunidade: é privativa da Administração, produz efeitos prospectivos (ex nunc), só alcança atos discricionários e não pode atingir atos que já exauriram seus efeitos, atos vinculados ou direitos adquiridos. Convalidação (sanatória) corrige defeito sanável — em regra de competência ou forma — sem lesão ao interesse público nem prejuízo a terceiros, com efeitos retroativos.

A Lei nº 9.784/1999, do processo administrativo federal, sistematiza: a Administração deve anular atos ilegais e pode revogar por conveniência, respeitados direitos adquiridos (art. 53); o direito de anular atos com efeitos favoráveis ao destinatário decai em cinco anos, salvo má-fé (art. 54); defeitos sanáveis podem ser convalidados (art. 55). Atenção ao âmbito: essa lei é federal e serve de referência conceitual; no Maranhão, aplica-se a norma estadual de processo e o estatuto próprio, mas o trio anulação/revogação/convalidação e seus efeitos são o conteúdo cobrado. Erro clássico: dizer que o Judiciário "revoga" ato por inconveniência — Judiciário anula por ilegalidade; revogar é mérito administrativo.`,
        keyPoints: [
          'Anulação: ilegalidade, Administração ou Judiciário, ex tunc. Revogação: mérito, só Administração, ex nunc, só ato discricionário.',
          'Convalidação corrige defeito sanável (competência/forma) sem lesão ao interesse público.',
        ],
      },
      {
        heading: 'Motivação, desvio de finalidade e teoria dos motivos determinantes',
        body: `Motivar é expor os fundamentos de fato e de direito do ato. Atos que negam, limitam ou afetam direitos, impõem sanções ou decidem recursos exigem motivação expressa, justamente para permitir controle. Pela teoria dos motivos determinantes, os motivos declarados vinculam a validade do ato: se o motivo invocado é falso ou inexistente, o ato é nulo, ainda que outro motivo pudesse justificá-lo. É por isso que indeferimento de benefício com fundamento fático errado (por exemplo, afirmar ausência de tempo de contribuição que a certidão comprova) é anulável.

Desvio de finalidade (desvio de poder) ocorre quando o agente usa competência legal para fim diverso do interesse público previsto — remover servidor como punição disfarçada ou conceder benefício a quem não cumpre requisitos por favorecimento. O ato pode ter forma perfeita e autoridade competente, mas é nulo pelo fim. Na rotina previdenciária, os três vícios que mais aparecem são motivo falso, desvio de finalidade e incompetência; reconhecê-los no enunciado é metade da questão da FCC.`,
        keyPoints: [
          'Motivo declarado falso ou inexistente → ato nulo (teoria dos motivos determinantes).',
          'Desvio de finalidade: competência usada para fim estranho ao interesse público → nulidade.',
        ],
      },
    ],
    glossary: [
      { term: 'Autotutela', definition: 'Poder-dever da Administração de rever os próprios atos, anulando ilegais e revogando inconvenientes.', example: 'Anulação de benefício concedido sem requisitos.' },
      { term: 'Mérito administrativo', definition: 'Margem de conveniência e oportunidade deixada pela lei no ato discricionário.', example: 'Escolha do momento de lançar um programa, dentro da lei.' },
      { term: 'Autoexecutoriedade', definition: 'Execução direta do ato pela Administração, sem ordem judicial, quando a lei autoriza ou há urgência.', example: 'Interdição de estabelecimento em risco iminente.' },
      { term: 'Desvio de finalidade', definition: 'Uso de competência para fim diverso do previsto em lei.', example: 'Remoção punitiva disfarçada de necessidade do serviço.' },
      { term: 'Convalidação', definition: 'Correção de defeito sanável do ato, sem lesão ao interesse público.', example: 'Ratificação de ato por autoridade competente.' },
    ],
    concreteExample: {
      title: 'Portaria assinada por quem não podia (estilo FCC)',
      scenario: 'Uma portaria de concessão de benefício é assinada por servidor sem competência legal para o ato, embora o beneficiário cumpra todos os requisitos. Meses depois, a Administração percebe o erro. As alternativas falam em revogação por conveniência, anulação com efeitos retroativos e convalidação.',
      resolution: 'Passo 1 — vício: incompetência é defeito de legalidade em elemento do ato (competência), não questão de mérito; logo, revogação está fora. Passo 2 — defeito de competência pode ser sanável: se não houve lesão ao interesse público nem prejuízo a terceiros e a autoridade competente ratifica o ato, cabe convalidação com efeitos retroativos, preservando o benefício de quem tinha direito. Passo 3 — se o defeito fosse insanável ou houvesse prejuízo, o caminho seria anulação ex tunc pela própria Administração (autotutela) ou pelo Judiciário. A FCC quer que você separe vício sanável de mérito: revogar ato vinculado e legal por "conveniência" é sempre errado.',
    },
    trap: 'Inverter anulação e revogação (quem faz, por quê e com que efeito no tempo), atribuir autoexecutoriedade a todo ato e tratar discricionariedade como liberdade sem limites. Também: trocar impessoalidade por publicidade no LIMPE.',
    activities: [
      {
        id: 'fix-iprev-dir-administrative-1', type: 'quiz',
        prompt: 'Ato discricionário legal tornou-se inconveniente ao interesse público. A Administração pode:',
        options: [
          'Revogá-lo, com efeitos prospectivos, respeitados direitos adquiridos.',
          'Anulá-lo com efeitos retroativos.',
          'Pedir ao Judiciário que o revogue por inconveniência.',
          'Convalidá-lo para corrigir o mérito.',
        ],
        correctIndex: 0,
        feedback: 'Inconveniência é mérito: revogação privativa da Administração, efeitos ex nunc. Anulação exige ilegalidade; Judiciário não revoga por mérito; convalidação corrige defeito sanável, não conveniência.',
      },
      {
        id: 'fix-iprev-dir-administrative-2', type: 'quiz',
        prompt: 'O princípio que veda favorecimento e promoção pessoal de autoridades na publicidade oficial é o da:',
        options: [
          'Impessoalidade.',
          'Publicidade.',
          'Eficiência.',
          'Legalidade.',
        ],
        correctIndex: 0,
        feedback: 'Impessoalidade impõe atuação voltada ao interesse público, sem favorecimento, perseguição ou promoção pessoal. Publicidade é o dever de transparência; a FCC troca os dois conteúdos com frequência.',
      },
      {
        id: 'fix-iprev-dir-administrative-3', type: 'caso_pratico',
        prompt: 'Benefício é indeferido sob o fundamento de que faltaria tempo de contribuição, mas a certidão juntada comprova o tempo exigido. O vício do ato está no elemento:',
        options: [
          'Forma.',
          'Objeto lícito.',
          'Competência territorial.',
          'Motivo.',
        ],
        correctIndex: 3,
        feedback: 'Pela teoria dos motivos determinantes, motivo falso ou inexistente torna o ato nulo. O fundamento fático declarado não corresponde à realidade comprovada, logo o vício é de motivo, e o indeferimento é anulável.',
      },
      {
        id: 'fix-iprev-dir-administrative-4', type: 'quiz',
        prompt: 'Sobre os atributos do ato administrativo, é correto afirmar que:',
        options: [
          'Todo ato administrativo é autoexecutório.',
          'A presunção de legitimidade é absoluta e não admite prova em contrário.',
          'A autoexecutoriedade só existe quando a lei autoriza ou há urgência.',
          'A imperatividade depende sempre de concordância do destinatário.',
        ],
        correctIndex: 2,
        feedback: 'Autoexecutoriedade não é atributo universal: depende de previsão legal ou urgência. A presunção de legitimidade é relativa (admite impugnação) e a imperatividade impõe o ato independentemente de concordância, nos casos previstos.',
      },
    ],
  },
  'iprev-dir-process': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Investidura, concurso e estabilidade (art. 37 e art. 41)',
        body: `A investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração (art. 37, II). O prazo de validade do concurso é de até dois anos, prorrogável uma vez por igual período, e durante esse prazo o aprovado em concurso anterior tem prioridade sobre novos concursados para assumir cargo ou emprego na carreira. É vedada a acumulação remunerada de cargos públicos, salvo hipóteses constitucionais expressas (como dois cargos de professor, um de professor com outro técnico ou científico, e dois cargos privativos de profissionais de saúde, havendo compatibilidade de horários), além das exceções para vereador e para juízes, membros do Ministério Público e militares nas condições constitucionais.

O servidor nomeado para cargo de provimento efetivo adquire estabilidade após três anos de efetivo exercício, condicionada a avaliação especial de desempenho por comissão instituída para essa finalidade (art. 41). Estabilidade não é inamovibilidade nem imunidade: o estável só perde o cargo por sentença judicial transitada em julgado, processo administrativo com ampla defesa, avaliação periódica de desempenho na forma de lei complementar ou, em último caso, para redução de despesa com pessoal nos termos constitucionais. Confundir estágio probatório (período de avaliação) com estabilidade (garantia adquirida) é erro frequente; e aplicar prazo de estabilidade diverso dos três anos constitucionais é distrator direto.`,
        keyPoints: [
          'Concurso é regra; comissão é exceção de livre nomeação/exoneração. Validade: até 2 anos + prorrogação igual.',
          'Estabilidade: 3 anos de efetivo exercício + avaliação especial de desempenho (art. 41).',
        ],
        codeBlock: `PROVIMENTO EFETIVO          CARGO EM COMISSÃO        EMPREGO PÚBLICO
concurso público            livre nomeação/exoneração regime celetista (CLT)
regime estatutário          sem estabilidade no cargo empresas públicas/mistas
estabilidade após 3 anos    vínculo precário          sem estabilidade estatutária
-> RPPS do ente             -> em regra, RGPS         -> RGPS`,
      },
      {
        heading: 'Direitos, deveres e regime disciplinar do servidor',
        body: `O servidor tem direitos como vencimento/remuneração, férias, licenças previstas em lei, aposentadoria pelo regime próprio quando titular de cargo efetivo e proteção contra demissão arbitrária após a estabilidade. Em contrapartida, deve cumprir deveres de assiduidade, pontualidade, obediência às ordens legais, sigilo sobre assuntos da repartição, urbanidade no atendimento e zelo pelo patrimônio público. A remuneração dos servidores só pode ser fixada ou alterada por lei específica, observada a iniciativa privativa em cada caso, e está sujeita ao teto constitucional do art. 37, XI.

O regime disciplinar apura infrações funcionais com sanções graduadas conforme a gravidade — no material estadual do repo, a Lei nº 6.107/1994 prevê advertência, suspensão de até 90 dias, demissão, cassação de aposentadoria/disponibilidade e destituição de cargo em comissão, com sindicância podendo resultar em arquivamento, advertência ou suspensão de até 30 dias, ou instauração de processo administrativo disciplinar (PAD). Nenhuma sanção grave dispensa processo com contraditório e ampla defesa. Atenção ao âmbito: prazos e sanções da Lei nº 8.112/1990 valem para servidores federais; para o servidor civil do Maranhão, a referência é a Lei nº 6.107/1994 — a FCC cobra essa troca de estatuto.`,
        keyPoints: [
          'Remuneração só por lei específica e sob teto constitucional (art. 37, XI).',
          'Servidor do MA: sanções e sindicância da Lei 6.107/1994; Lei 8.112/1990 é federal.',
        ],
      },
      {
        heading: 'Processo administrativo: garantias que não são formalidade',
        body: `Processo administrativo é a sequência regulada de atos pela qual a Administração decide, apura infrações ou concede direitos, assegurando contraditório, ampla defesa, motivação e decisão fundamentada. O art. 5º, LV, garante contraditório e ampla defesa também no processo administrativo, com os meios e recursos a ela inerentes. Na prática, isso significa ciência dos fatos imputados, oportunidade de produzir prova e de se manifestar, decisão motivada e possibilidade de recurso na forma da lei.

A Lei nº 9.784/1999 disciplina o processo no âmbito federal e serve de referência conceitual: princípios como legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência; impedimento e suspeição de quem tem interesse no caso; delegação e avocação com limites — não se delega competência exclusiva, edição de atos normativos nem decisão de recursos administrativos. Para o Técnico Previdenciário, o processo é o trilho da concessão e da revisão de benefícios: instruir com documentos, ouvir o interessado quando houver fato controvertido, fundamentar o indeferimento e indicar o recurso cabível. Decisão sem motivação ou sem oportunidade de defesa é anulável, ainda que o mérito estivesse certo.`,
        keyPoints: [
          'Contraditório e ampla defesa valem no processo administrativo (art. 5º, LV).',
          'Não se delega: competência exclusiva, ato normativo e decisão de recurso administrativo.',
        ],
      },
      {
        heading: 'Responsabilidade civil do Estado: objetiva, com regresso',
        body: `O art. 37, § 6º, estabelece que pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa. É a responsabilidade objetiva fundada no risco administrativo: a vítima prova conduta estatal, dano e nexo causal — não precisa provar culpa do agente. O Estado pode afastar ou reduzir a indenização provando excludentes como culpa exclusiva da vítima, caso fortuito ou força maior, que rompem o nexo causal.

Duas fronteiras decidem a questão. Primeira: o agente deve ter atuado nessa qualidade, ainda que com abuso; dano causado em esfera puramente privada não é do Estado. Segunda: a responsabilidade objetiva é do Estado perante a vítima; contra o agente, a cobrança é subjetiva e exige dolo ou culpa, via direito de regresso. Em omissão estatal, a doutrina majoritária cobra análise da culpa do serviço (falha na prestação devida), tema em que a FCC costuma apresentar o caso concreto e pedir a conclusão conforme o nexo e o dever de agir. Responsabilidade objetiva não dispensa nexo causal: sem ligação entre conduta e dano, não há dever de indenizar.`,
        keyPoints: [
          'Vítima prova conduta + dano + nexo; culpa do agente não é exigida contra o Estado.',
          'Regresso contra o agente exige dolo ou culpa. Excludentes rompem o nexo causal.',
        ],
      },
      {
        heading: 'Controle da Administração e independência das esferas',
        body: `O controle pode ser interno — exercido pela própria Administração sobre seus atos e agentes, por hierarquia, correição e autotutela — ou externo: Poder Legislativo com auxílio do Tribunal de Contas (controle financeiro e de legalidade), Poder Judiciário (controle de legalidade e constitucionalidade) e controle social. O Judiciário não substitui o mérito administrativo: ele anula ato ilegal, mas não escolhe a solução conveniente no lugar do administrador. O Tribunal de Contas aprecia contas, fiscaliza aplicação de recursos e pode sustar atos irregulares nos termos constitucionais, sem ser órgão do Judiciário.

As esferas de responsabilização — civil, penal e administrativa — são independentes: o mesmo fato pode gerar sanção disciplinar, indenização e pena criminal. A ressalva clássica é que a absolvição criminal por inexistência do fato ou negativa de autoria repercute na esfera administrativa, afastando a punição pelo mesmo fato; já absolvição por falta de provas ou atipicidade penal não impede, por si, a sanção disciplinar se houver infração funcional comprovada no processo administrativo. A FCC monta o caso com absolvição criminal e pergunta se o PAD pode continuar: a resposta depende do fundamento da absolvição.`,
        keyPoints: [
          'Judiciário controla legalidade, não mérito. Tribunal de Contas auxilia o Legislativo, não integra o Judiciário.',
          'Esferas independentes; absolvição por inexistência do fato/negativa de autoria afasta a punição administrativa.',
        ],
      },
    ],
    glossary: [
      { term: 'Estabilidade', definition: 'Garantia do servidor efetivo após três anos e avaliação especial, de só perder o cargo nas hipóteses constitucionais.', example: 'Perda apenas por sentença transitada em julgado ou PAD com ampla defesa.' },
      { term: 'Responsabilidade objetiva', definition: 'Dever estatal de indenizar dano causado por agente nessa qualidade, sem prova de culpa.', example: 'Art. 37, § 6º, da CF/88.' },
      { term: 'Direito de regresso', definition: 'Cobrança do Estado contra o agente causador do dano, se houve dolo ou culpa.', example: 'Após indenizar a vítima, o Estado cobra do servidor culpado.' },
      { term: 'Contraditório', definition: 'Garantia de ciência e oportunidade de manifestação e prova no processo.', example: 'Servidor intimado a se defender no PAD.' },
      { term: 'Autotutela', definition: 'Revisão dos próprios atos pela Administração.', example: 'Anulação de ato ilegal sem precisar de ordem judicial.' },
    ],
    concreteExample: {
      title: 'Dano no atendimento e as três esferas (estilo FCC)',
      scenario: 'Servidor, no exercício da função e com abuso, destrói documentos de um segurado e causa prejuízo comprovado. O segurado cobra indenização do Estado; a Administração instaura PAD; e há investigação criminal. Um colega afirma que o Estado só paga se o segurado provar culpa do servidor e que, se houver absolvição criminal por falta de provas, o PAD deve ser extinto.',
      resolution: 'Passo 1 — indenização: pelo art. 37, § 6º, o Estado responde objetivamente; basta conduta do agente nessa qualidade, dano e nexo causal. Culpa só importa no regresso contra o servidor. Passo 2 — esferas: civil, penal e administrativa são independentes; absolvição por falta de provas não extingue automaticamente o PAD. Passo 3 — só a absolvição por inexistência do fato ou negativa de autoria afastaria a punição administrativa pelo mesmo fato. As duas afirmações do colega estão erradas — é exatamente o desenho de distrator da FCC.',
    },
    trap: 'Exigir culpa da vítima contra o Estado, dispensar nexo causal na responsabilidade objetiva, tratar estabilidade como imunidade e afirmar que qualquer absolvição criminal extingue o PAD. Também: aplicar sanções da Lei 8.112/1990 ao servidor do Maranhão.',
    activities: [
      {
        id: 'fix-iprev-dir-process-1', type: 'quiz',
        prompt: 'Para obter indenização do Estado por dano causado por agente público nessa qualidade, a vítima deve provar:',
        options: [
          'Conduta estatal, dano e nexo causal, sem necessidade de provar culpa.',
          'Dolo do agente e dano.',
          'Apenas o dano, independentemente de nexo causal.',
          'Culpa exclusiva do agente e sentença criminal condenatória.',
        ],
        correctIndex: 0,
        feedback: 'A responsabilidade do art. 37, § 6º, é objetiva: conduta, dano e nexo causal. Culpa/dolo importam no direito de regresso contra o agente, e o nexo continua indispensável — sem ele, não há dever de indenizar.',
      },
      {
        id: 'fix-iprev-dir-process-2', type: 'quiz',
        prompt: 'O servidor efetivo adquire estabilidade:',
        options: [
          'Ao tomar posse no cargo.',
          'Após um ano de exercício, automaticamente.',
          'Após três anos de efetivo exercício, mediante avaliação especial de desempenho.',
          'Somente após dez anos de serviço público.',
        ],
        correctIndex: 2,
        feedback: 'O art. 41 da CF/88 exige três anos de efetivo exercício e avaliação especial de desempenho por comissão. Posse não gera estabilidade, e nenhum prazo diverso substitui o constitucional.',
      },
      {
        id: 'fix-iprev-dir-process-3', type: 'caso_pratico',
        prompt: 'Servidor foi absolvido no processo criminal porque ficou provado que o fato não existiu. No PAD pelo mesmo fato, a consequência é:',
        options: [
          'O PAD continua normalmente, pois as esferas são absolutamente independentes.',
          'A punição administrativa fica afastada, pois a absolvição reconheceu a inexistência do fato.',
          'Aplica-se automaticamente a sanção mais leve.',
          'O servidor deve ser demitido por presunção de culpa.',
        ],
        correctIndex: 1,
        feedback: 'As esferas são independentes, mas a absolvição por inexistência do fato ou negativa de autoria repercute na esfera administrativa e afasta a punição pelo mesmo fato. Falta de provas teria efeito diverso.',
      },
      {
        id: 'fix-iprev-dir-process-4', type: 'quiz',
        prompt: 'Não pode ser objeto de delegação administrativa:',
        options: [
          'A assinatura de atos de mero expediente.',
          'A instrução de processo de concessão de benefício.',
          'A designação de servidor para compor comissão.',
          'A decisão de recurso administrativo e a edição de ato normativo.',
        ],
        correctIndex: 3,
        feedback: 'Competência exclusiva, edição de atos normativos e decisão de recursos administrativos não se delegam. Atos de expediente e instrução processual são delegáveis nos termos da lei.',
      },
    ],
  },
  'iprev-dir-improbity': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Improbidade depois da Lei 14.230/2021: só com dolo específico',
        body: `A Lei nº 8.429/1992 disciplina os atos de improbidade administrativa e foi profundamente alterada pela Lei nº 14.230/2021. A mudança central, cobrada em toda prova atual, é a exigência de dolo específico: consideram-se atos de improbidade as condutas dolosas tipificadas nos arts. 9º, 10 e 11, ressalvados tipos de leis especiais. Não existe mais improbidade culposa — erro, negligência ou má gestão sem vontade dirigida ao resultado ilícito podem gerar outras responsabilizações (disciplinar, civil, de contas), mas não improbidade.

O sujeito ativo é o agente público, entendido amplamente, e também o particular que induz, concorre ou se beneficia do ato. O sujeito passivo é a Administração direta e indireta dos entes federativos e entidades que recebem recursos públicos nas condições legais. A ação de improbidade é de natureza civil, com sanções de caráter punitivo e reparatório, e a prescrição é de oito anos contados da ocorrência do fato, conforme o regime atual. A FCC testa a atualização: alternativa que fala em "improbidade culposa por prejuízo ao erário" descreve o regime anterior a 2021 e está errada hoje.`,
        keyPoints: [
          'Pós-2021: improbidade exige dolo específico; não há forma culposa.',
          'Prescrição da ação: 8 anos da ocorrência do fato.',
        ],
        codeBlock: `ART. 9º  ENRIQUECIMENTO ILÍCITO  rol exemplificativo | suspensão política até 14 anos
ART. 10  PREJUÍZO AO ERÁRIO      rol exemplificativo | suspensão política até 12 anos
ART. 11  VIOLAÇÃO DE PRINCÍPIOS  rol TAXATIVO        | sem suspensão de direitos políticos
Requisito comum (Lei 14.230/2021): DOLO ESPECÍFICO. Sem dolo, sem improbidade.`,
      },
      {
        heading: 'As três espécies: enriquecimento, prejuízo e princípios',
        body: `O art. 9º trata do enriquecimento ilícito: auferir vantagem patrimonial indevida em razão do cargo, como receber vantagem para facilitar contratação, usar bem público em proveito próprio ou adquirir bem desproporcional à renda. O art. 10 trata do prejuízo ao erário: ação ou omissão dolosa que cause perda patrimonial, desvio, apropriação ou dilapidação de bens públicos, como facilitar incorporação de bem público a patrimônio particular ou conceder benefício fiscal indevido. Nos dois artigos, o rol de condutas é exemplificativo: outras condutas dolosas da mesma natureza podem se enquadrar.

O art. 11 trata da violação a princípios da Administração — honestidade, imparcialidade, legalidade e lealdade às instituições — mas, após 2021, seu rol é taxativo: só é improbidade a conduta expressamente listada, como revelar fato sigiloso, negar publicidade a atos oficiais ou frustrar licitude de concurso público nas hipóteses legais. Essa diferença de rol é pegadinha fina: exemplificativo nos arts. 9º e 10, taxativo no art. 11. Na classificação do caso, pergunte em ordem: houve vantagem patrimonial indevida ao agente? Se sim, art. 9º. Houve perda patrimonial do erário? Art. 10. Restou violação de princípio listada no art. 11, sem enriquecimento nem prejuízo? Art. 11.`,
        keyPoints: [
          'Ordem de classificação: vantagem indevida (9º) → prejuízo ao erário (10) → princípio do rol taxativo (11).',
          'Rol exemplificativo: arts. 9º e 10. Rol taxativo: art. 11.',
        ],
      },
      {
        heading: 'Sanções: dosimetria conforme a espécie e a gravidade',
        body: `As sanções da Lei 8.429/1992 incluem perda dos bens ou valores acrescidos ilicitamente, ressarcimento integral do dano quando houver, multa civil, suspensão dos direitos políticos, proibição de contratar com o Poder Público ou receber benefícios fiscais e perda da função pública, aplicadas conforme a espécie do ato e a gravidade, com dosimetria judicial. No material do repo: enriquecimento ilícito admite suspensão de direitos políticos de até 14 anos; prejuízo ao erário, até 12 anos; violação de princípios não gera suspensão de direitos políticos.

Dois cuidados de prova. Primeiro, ressarcimento ao erário é reparação do dano e não se confunde com as sanções punitivas; a Constituição prevê a imprescritibilidade da ação de ressarcimento por ato doloso de improbidade, distinta da prescrição de oito anos da ação sancionadora. Segundo, sanção de improbidade é aplicada pelo Judiciário na ação própria; a Administração, no PAD, aplica sanções disciplinares do estatuto — demissão disciplinar e perda da função por improbidade são vias diferentes que podem coexistir pela independência das esferas. Acordo de não persecução civil é admitido nas condições legais, tema que a FCC pode cobrar conceitualmente.`,
        keyPoints: [
          'Suspensão política: até 14 anos (art. 9º), até 12 anos (art. 10), nenhuma (art. 11).',
          'Ressarcimento repara dano; sanção pune. Ação de improbidade é judicial; PAD é disciplinar.',
        ],
      },
      {
        heading: 'Lei 6.107/1994: o estatuto do servidor civil do Maranhão',
        body: `A Lei nº 6.107/1994 dispõe sobre o regime jurídico dos funcionários públicos civis do Estado do Maranhão: provimento, posse, exercício, direitos, vantagens, deveres, responsabilidades e regime disciplinar. As formas de provimento registradas no material do repo são nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução. Nomeação é o provimento originário; promoção é a passagem a cargo de maior responsabilidade dentro da carreira; readaptação ajusta o servidor a cargo compatível com limitação de saúde; reversão é o retorno do aposentado ao serviço nas hipóteses legais; aproveitamento recoloca o servidor em disponibilidade; reintegração é o retorno do demitido quando a demissão é invalidada; recondução é o retorno ao cargo anterior quando não aprovado no estágio probatório de outro cargo ou em caso de reintegração do ocupante anterior.

Os prazos são o ponto mais cobrado: posse em até 30 dias contados da publicação do ato de provimento, prorrogável por igual período a requerimento do interessado; exercício em até 15 dias contados da posse. Quem não toma posse no prazo tem o ato de provimento tornado sem efeito; quem toma posse e não entra em exercício no prazo é exonerado de ofício. Posse é a aceitação expressa das atribuições com assinatura do termo; exercício é o início efetivo do desempenho. Trocar 30 por 15 ou inverter as consequências é o distrator padrão.`,
        keyPoints: [
          'Posse: 30 dias da publicação (+30 a pedido). Exercício: 15 dias da posse.',
          'Sem posse: ato sem efeito. Com posse e sem exercício: exoneração de ofício.',
        ],
        codeBlock: `PUBLICAÇÃO DO ATO DE PROVIMENTO
   |---- até 30 dias (prorrogável +30 a pedido) ----> POSSE (assinatura do termo)
   |                                                    |---- até 15 dias ----> EXERCÍCIO
   sem posse no prazo: ato sem efeito                   sem exercício: exoneração de ofício
Provimento: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração, recondução`,
      },
      {
        heading: 'Improbidade × infração disciplinar × crime: não misture as vias',
        body: `O mesmo fato pode ser, ao mesmo tempo, infração disciplinar do estatuto, ato de improbidade e crime contra a Administração — e cada via tem requisito próprio. A via disciplinar exige infração funcional apurada em sindicância ou PAD, com sanções do estatuto estadual. A via da improbidade exige dolo específico e enquadramento nos arts. 9º, 10 ou 11, com sanções judiciais. A via penal exige tipo criminal, como peculato ou corrupção passiva, com pena privativa de liberdade.

Para a FCC, o erro é transferir requisito de uma via para outra: exigir dolo específico para punir disciplinarmente qualquer falta, ou afirmar que toda irregularidade administrativa é improbidade. Irregularidade sem dolo pode ser falta disciplinar e gerar dever de ressarcir, sem ser improbidade. E servidor estadual responde disciplinarmente pela Lei 6.107/1994, não pela Lei 8.112/1990. Guarde o mapa: estatuto pune função, Lei 8.429 pune improbidade dolosa, Código Penal pune crime — esferas independentes, requisitos distintos.`,
        keyPoints: [
          'Sem dolo específico: pode haver sanção disciplinar e ressarcimento, mas não improbidade.',
          'Estatuto do MA (6.107/1994) ≠ estatuto federal (8.112/1990).',
        ],
      },
    ],
    glossary: [
      { term: 'Dolo específico', definition: 'Vontade dirigida ao resultado ilícito tipificado, exigida para improbidade após a Lei 14.230/2021.', example: 'Receber vantagem sabendo ser indevida para favorecer contratado.' },
      { term: 'Enriquecimento ilícito', definition: 'Vantagem patrimonial indevida auferida em razão do cargo (art. 9º).', example: 'Bem adquirido desproporcional à renda do agente.' },
      { term: 'Posse', definition: 'Aceitação expressa do cargo com assinatura do termo (Lei 6.107/1994).', example: 'Em até 30 dias da publicação do ato de provimento.' },
      { term: 'Exercício', definition: 'Início efetivo do desempenho das atribuições do cargo.', example: 'Em até 15 dias contados da posse.' },
      { term: 'Reintegração', definition: 'Retorno do servidor demitido quando a demissão é invalidada.', example: 'Anulação judicial da demissão com retorno ao cargo.' },
    ],
    concreteExample: {
      title: 'Erro grave sem dolo e nomeado que não aparece (estilo FCC)',
      scenario: 'Caso 1: servidor comete erro grosseiro de cálculo e concede benefício a maior, sem qualquer vantagem própria nem intenção de lesar; o valor é recuperado. Caso 2: candidata nomeada para cargo estadual não toma posse em 30 dias nem pede prorrogação. Pergunta-se a consequência em cada caso.',
      resolution: 'Passo 1 — caso 1: sem dolo específico, não há improbidade após a Lei 14.230/2021, ainda que haja prejuízo momentâneo; cabem apuração disciplinar, correção do benefício e ressarcimento, conforme o caso. Passo 2 — caso 2: pela Lei 6.107/1994, não tomada a posse no prazo de 30 dias (prorrogável por igual período a pedido), o ato de provimento fica sem efeito. Passo 3 — não confunda com exoneração de ofício, que é a consequência de quem tomou posse e não entrou em exercício em 15 dias. A questão junta os dois distratores favoritos do tópico.',
    },
    trap: 'Falar em improbidade culposa (regime pré-2021), tratar o rol do art. 11 como exemplificativo, atribuir suspensão de direitos políticos à violação de princípios e inverter prazos/consequências de posse e exercício da Lei 6.107/1994.',
    activities: [
      {
        id: 'fix-iprev-dir-improbity-1', type: 'quiz',
        prompt: 'Após a Lei nº 14.230/2021, para configurar ato de improbidade administrativa é indispensável:',
        options: [
          'Prejuízo ao erário, ainda que por culpa.',
          'Dolo específico do agente na conduta tipificada.',
          'Sentença criminal condenatória prévia.',
          'Enriquecimento ilícito em todas as espécies.',
        ],
        correctIndex: 1,
        feedback: 'A reforma de 2021 extinguiu a improbidade culposa: exige-se dolo específico nos arts. 9º, 10 e 11. Não há exigência de condenação criminal prévia, e nem toda espécie envolve enriquecimento (prejuízo e princípios são espécies próprias).',
      },
      {
        id: 'fix-iprev-dir-improbity-2', type: 'quiz',
        prompt: 'Servidor estadual tomou posse, mas não entrou em exercício no prazo legal. Pela Lei nº 6.107/1994, a consequência é:',
        options: [
          'Ato de provimento sem efeito.',
          'Demissão por abandono de cargo, automaticamente.',
          'Suspensão de direitos políticos.',
          'Exoneração de ofício.',
        ],
        correctIndex: 3,
        feedback: 'Posse sem exercício em 15 dias gera exoneração de ofício. Ato sem efeito é a consequência de quem não toma posse em 30 dias. Suspensão de direitos políticos é sanção de improbidade judicial, não efeito estatutário.',
      },
      {
        id: 'fix-iprev-dir-improbity-3', type: 'caso_pratico',
        prompt: 'Agente público recebe vantagem patrimonial indevida para facilitar contratação pela Administração. A conduta enquadra-se, em tese, no:',
        options: [
          'Art. 9º, enriquecimento ilícito, exigido dolo específico.',
          'Art. 11, violação de princípios, rol taxativo.',
          'Art. 10, prejuízo ao erário, sem necessidade de dolo.',
          'Nenhum artigo, pois vantagem de terceiro não é improbidade.',
        ],
        correctIndex: 0,
        feedback: 'Vantagem patrimonial indevida em razão do cargo é enriquecimento ilícito do art. 9º, com rol exemplificativo e exigência de dolo específico. O art. 11 é taxativo e residual; o art. 10 também exige dolo após 2021.',
      },
      {
        id: 'fix-iprev-dir-improbity-4', type: 'quiz',
        prompt: 'Sobre o rol de condutas da Lei nº 8.429/1992, é correto afirmar que:',
        options: [
          'É taxativo nos arts. 9º e 10 e exemplificativo no art. 11.',
          'É taxativo nas três espécies.',
          'É exemplificativo nos arts. 9º e 10 e taxativo no art. 11.',
          'É exemplificativo nas três espécies.',
        ],
        correctIndex: 2,
        feedback: 'Enriquecimento ilícito (art. 9º) e prejuízo ao erário (art. 10) têm rol exemplificativo; violação de princípios (art. 11) tem rol taxativo após a Lei 14.230/2021. Inverter os rolos é distrator clássico.',
      },
    ],
  },
  'iprev-dir-bidding': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Lei 14.133/2021: licitar é regra, planejar é dever',
        body: `A Lei nº 14.133/2021 é o regime geral de licitações e contratos administrativos para União, estados, Distrito Federal e municípios, órgãos e entidades da Administração direta e indireta. Seus princípios incluem legalidade, impessoalidade, moralidade, publicidade, eficiência, interesse público, probidade, igualdade, planejamento, transparência, eficácia, segregação de funções, motivação, vinculação ao edital, julgamento objetivo, segurança jurídica, razoabilidade, competitividade, proporcionalidade, celeridade, economicidade e desenvolvimento nacional sustentável. Os objetivos do processo são selecionar a proposta mais vantajosa, assegurar tratamento isonômico e justa competição, evitar sobrepreço e superfaturamento e incentivar inovação e desenvolvimento sustentável.

A grande marca da nova lei é o planejamento: plano de contratações anual, documento de formalização de demanda, estudo técnico preliminar (ETP), termo de referência ou projeto básico, pesquisa de preços e gestão de riscos precedem a disputa. Licitação sem planejamento, com objeto mal definido, é fonte de aditivo, sobrepreço e nulidade. Para o IPREV-MA, contratar serviços de apoio, sistemas e materiais segue esse trilho: demanda justificada, estudo da solução, estimativa de preços, edital, disputa, julgamento, homologação e contrato fiscalizado. A FCC cobra a fase preparatória como conteúdo, não como burocracia: quem pula o ETP e o termo de referência erra a questão de planejamento.`,
        keyPoints: [
          'Objetivos: proposta mais vantajosa, isonomia, evitar sobrepreço, inovação sustentável.',
          'Fase preparatória: demanda, ETP, termo de referência/projeto básico, pesquisa de preços, riscos.',
        ],
        codeBlock: `FASES DO PROCESSO LICITATÓRIO (Lei 14.133/2021)
preparatória -> divulgação do edital -> apresentação de propostas/lances
-> julgamento -> habilitação -> recursal -> homologação
(pregão e concorrência podem inverter julgamento/habilitação conforme o edital)
PLANEJAMENTO: PCA + demanda + ETP + termo de referência + pesquisa de preços`,
      },
      {
        heading: 'As cinco modalidades e quando cada uma cabe',
        body: `O art. 28 lista cinco modalidades: pregão, concorrência, concurso, leilão e diálogo competitivo. O pregão é obrigatório para aquisição de bens e serviços comuns, cujos padrões de desempenho e qualidade possam ser objetivamente definidos pelo edital por especificações usuais de mercado; nele, a disputa é por lances e o julgamento típico é o menor preço ou maior desconto. A concorrência é a modalidade geral para bens e serviços especiais e obras e serviços de engenharia, admitindo critérios variados de julgamento. O concurso seleciona trabalho técnico, científico ou artístico, com prêmio ou remuneração ao vencedor. O leilão aliena bens móveis inservíveis ou legalmente apreendidos e bens imóveis nas hipóteses legais, pelo maior lance. O diálogo competitivo serve a contratações complexas em que a Administração dialoga com licitantes pré-selecionados para desenvolver a solução antes das propostas finais.

Não existem mais, na Lei 14.133/2021, as antigas tomada de preços e carta-convite da Lei 8.666/1993 — alternativa que as cita como modalidades atuais está errada. Também não se escolhe modalidade pelo valor isolado como na lei antiga: o critério central é a natureza do objeto (comum, especial, obra, alienação, solução complexa). Procedimentos auxiliares — credenciamento, pré-qualificação, procedimento de manifestação de interesse, sistema de registro de preços e registro cadastral — não são modalidades; o registro de preços, muito usado para compras frequentes, é procedimento auxiliar que gera ata para contratações futuras.`,
        keyPoints: [
          'Pregão: bens/serviços comuns. Concorrência: especiais e obras. Concurso: trabalho técnico/artístico. Leilão: alienação. Diálogo: solução complexa.',
          'Tomada de preços e convite não existem na Lei 14.133/2021. Registro de preços é procedimento auxiliar.',
        ],
        codeBlock: `MODALIDADE          OBJETO TÍPICO                        JULGAMENTO TÍPICO
pregão              bens/serviços COMUNS                 menor preço / maior desconto
concorrência        especiais, obras e engenharia        critérios variados
concurso            trabalho técnico/científico/artístico prêmio ao vencedor
leilão              alienação de bens                    maior lance
diálogo competitivo contratação complexa/inovadora       diálogo -> propostas finais`,
      },
      {
        heading: 'Contratação direta: dispensa não é inexigibilidade',
        body: `Licitar é regra; contratar diretamente é exceção legal motivada. Na dispensa (art. 75), a competição seria possível, mas a lei autoriza dispensá-la em hipóteses taxativas, como contratações de pequeno valor dentro dos limites legais atualizados, emergência, licitação deserta ou fracassada nas condições legais e objetos específicos previstos. Na inexigibilidade (art. 74), a competição é inviável: fornecedor exclusivo, serviço técnico especializado de natureza predominantemente intelectual com profissional ou empresa de notória especialização, artista consagrado, entre as hipóteses legais.

A distinção é o coração da cobrança: dispensa = competição possível, mas dispensada por lei; inexigibilidade = competição inviável. Ambas exigem processo formal, justificativa, razão da escolha do contratado, justificativa de preço e publicidade — contratação direta não é contratação informal. Valores-limite de dispensa por pequeno valor são atualizados periodicamente; decore o conceito e confira o valor vigente no edital e na norma atualizada, sem confiar em número antigo de apostila. Fracionar compra para fugir da licitação e enquadrar em dispensa é irregularidade clássica que a FCC descreve em caso concreto.`,
        keyPoints: [
          'Dispensa: competição possível, lei autoriza não licitar. Inexigibilidade: competição inviável.',
          'Contratação direta exige justificativa, escolha fundamentada, preço justificado e publicidade.',
        ],
      },
      {
        heading: 'Contrato administrativo: gestão, fiscalização e equilíbrio',
        body: `O contrato decorrente da licitação deve ser executado fielmente, com gestão e fiscalização por agentes designados: o fiscal acompanha a execução, registra ocorrências, atesta o recebimento e comunica irregularidades; o gestor coordena o contrato e seus atos formais. Garantia contratual, prazos, sanções pelo descumprimento e hipóteses de alteração seguem a lei e as cláusulas. A Administração tem prerrogativas legais (alterar unilateralmente dentro dos limites, rescindir por interesse público, fiscalizar e aplicar sanções), sempre com motivação, contraditório quando cabível e preservação do equilíbrio econômico-financeiro.

Três institutos de recomposição de preço são confundidos de propósito. Reajuste aplica índice previsto em contrato após o período legal mínimo, para recompor variação ordinária de custos. Repactuação é típica de serviços contínuos com dedicação exclusiva de mão de obra, vinculada à variação de custos por convenção coletiva e demonstrada por planilha. Revisão (reequilíbrio) responde a fato imprevisível, caso fortuito, força maior ou fato do príncipe que altere extraordinariamente a equação inicial, podendo ocorrer a qualquer tempo. Trocar os três nomes é o distrator; associe: índice = reajuste, convenção coletiva/mão de obra = repactuação, fato extraordinário = revisão.`,
        keyPoints: [
          'Fiscal atesta e registra; gestor coordena o contrato. Prerrogativas administrativas têm limite e motivação.',
          'Reajuste = índice. Repactuação = mão de obra/convenção coletiva. Revisão = fato extraordinário.',
        ],
      },
      {
        heading: 'Sanções, nulidades e o que a FCC faz com o caso concreto',
        body: `O descumprimento contratual pode gerar advertência, multa, impedimento de licitar e contratar e declaração de inidoneidade, graduadas conforme gravidade, com processo administrativo e ampla defesa. A nulidade do procedimento ou do contrato não gera automaticamente dever de indenizar pelo que não foi executado; o que foi efetivamente prestado e aproveitado deve ser pago para evitar enriquecimento sem causa, apuradas as responsabilidades. A lei também reforça governança: segregação de funções, gestão de riscos, controle social e portal nacional de contratações públicas para divulgação dos atos.

No caso concreto da FCC, o caminho é classificar antes de concluir: qual é o objeto (comum, especial, obra, alienação)? Há hipótese legal de contratação direta e de qual tipo? Em que fase está o procedimento? O problema é de preço (reajuste, repactuação, revisão) ou de execução (fiscalização, sanção)? Quem responde sem classificar cai no distrator que usa termo bonito da lei antiga ou troca dispensa por inexigibilidade.`,
        keyPoints: [
          'Sanções graduadas com ampla defesa: advertência, multa, impedimento, inidoneidade.',
          'Método: objeto → modalidade/direta → fase → preço ou execução.',
        ],
      },
    ],
    glossary: [
      { term: 'Pregão', definition: 'Modalidade para bens e serviços comuns, com disputa por lances.', example: 'Material de escritório padronizado.' },
      { term: 'Dispensa de licitação', definition: 'Contratação direta autorizada por lei embora a competição fosse possível.', example: 'Pequeno valor dentro do limite legal vigente.' },
      { term: 'Inexigibilidade', definition: 'Contratação direta por inviabilidade de competição.', example: 'Fornecedor exclusivo comprovado.' },
      { term: 'Estudo técnico preliminar', definition: 'Documento da fase preparatória que analisa a necessidade e a melhor solução.', example: 'ETP antes de contratar sistema de gestão previdenciária.' },
      { term: 'Repactuação', definition: 'Recomposição de preço de serviço contínuo com mão de obra exclusiva, por variação de custos demonstrada.', example: 'Ajuste após nova convenção coletiva da categoria.' },
    ],
    concreteExample: {
      title: 'Material comum, artista consagrado e emergência (estilo FCC)',
      scenario: 'O instituto precisa: (I) comprar papel e toner padronizados; (II) contratar artista consagrado para evento institucional, sem possibilidade de competição; (III) reparar vazamento que ameaça o arquivo de processos, em situação emergencial comprovada. Classifique cada contratação.',
      resolution: 'Passo 1 — item I: bem comum, especificação usual de mercado; modalidade é pregão, com julgamento por menor preço ou maior desconto. Passo 2 — item II: competição inviável por consagração artística; é inexigibilidade (art. 74), com justificativa de escolha e de preço. Passo 3 — item III: emergência comprovada pode fundamentar dispensa (art. 75), limitada ao necessário para atender à situação, com processo formal e publicidade. Trocar II e III de fundamento é o erro que a questão procura: inviabilidade não é dispensa, e emergência não é inexigibilidade.',
    },
    trap: 'Citar tomada de preços/convite como modalidades atuais, escolher modalidade só pelo valor, trocar dispensa por inexigibilidade e confundir reajuste, repactuação e revisão. Também: tratar registro de preços como modalidade.',
    activities: [
      {
        id: 'fix-iprev-dir-bidding-1', type: 'quiz',
        prompt: 'Para aquisição de bens comuns, com especificações usuais de mercado, a modalidade obrigatória é:',
        options: [
          'Concorrência.',
          'Diálogo competitivo.',
          'Pregão.',
          'Concurso.',
        ],
        correctIndex: 2,
        feedback: 'Bens e serviços comuns são contratados por pregão, com padrões objetivamente definidos em edital e disputa por lances. Concorrência é para objetos especiais e obras; diálogo, para soluções complexas; concurso, para trabalho técnico/artístico.',
      },
      {
        id: 'fix-iprev-dir-bidding-2', type: 'quiz',
        prompt: 'A diferença central entre dispensa e inexigibilidade é que:',
        options: [
          'Na dispensa a competição é possível, mas a lei autoriza não licitar; na inexigibilidade, a competição é inviável.',
          'Na dispensa a competição é inviável; na inexigibilidade, apenas inconveniente.',
          'Dispensa dispensa processo formal; inexigibilidade exige edital.',
          'Ambas são livres, sem necessidade de justificativa.',
        ],
        correctIndex: 0,
        feedback: 'Dispensa (art. 75): competição possível, lei autoriza a contratação direta em hipóteses taxativas. Inexigibilidade (art. 74): competição inviável. Ambas exigem processo, justificativa de escolha e de preço e publicidade.',
      },
      {
        id: 'fix-iprev-dir-bidding-3', type: 'caso_pratico',
        prompt: 'Contrato de serviço contínuo de limpeza com mão de obra exclusiva precisa recompor preço após nova convenção coletiva da categoria, com planilha de custos. O instituto adequado é:',
        options: [
          'Repactuação.',
          'Reajuste por índice.',
          'Revisão por fato extraordinário.',
          'Nova licitação obrigatória imediata.',
        ],
        correctIndex: 0,
        feedback: 'Serviço contínuo com dedicação exclusiva de mão de obra e variação por convenção coletiva é hipótese típica de repactuação, demonstrada por planilha. Reajuste usa índice contratual; revisão responde a fato imprevisível extraordinário.',
      },
      {
        id: 'fix-iprev-dir-bidding-4', type: 'quiz',
        prompt: 'Não é modalidade de licitação na Lei nº 14.133/2021:',
        options: [
          'Pregão.',
          'Leilão.',
          'Diálogo competitivo.',
          'Tomada de preços.',
        ],
        correctIndex: 3,
        feedback: 'O art. 28 lista pregão, concorrência, concurso, leilão e diálogo competitivo. Tomada de preços e carta-convite eram da Lei 8.666/1993 e não existem no regime atual.',
      },
    ],
  },
  'iprev-prev-regimes': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Seguridade social: três ramos, três portas de acesso',
        body: `A seguridade social (art. 194) integra saúde, previdência e assistência social, mas cada ramo funciona com lógica própria — e é essa diferença que a FCC cobra primeiro. A saúde (arts. 196 a 200) é direito de todos e dever do Estado, com acesso universal e igualitário às ações e serviços, sem contribuição prévia do usuário. A assistência social (arts. 203 e 204) é prestada a quem dela necessitar, independentemente de contribuição, para proteger família, maternidade, infância, adolescência, velhice e pessoa com deficiência, entre outros objetivos. A previdência social (arts. 201 e 202, além do art. 40 para servidores) é contributiva e de filiação obrigatória: protege o segurado e seus dependentes contra riscos como incapacidade, idade avançada, morte, maternidade e desemprego involuntário, mediante contribuição prévia e cumprimento de requisitos.

Os princípios do art. 194, parágrafo único, valem para o sistema: universalidade da cobertura e do atendimento, uniformidade e equivalência urbano-rural, seletividade e distributividade, irredutibilidade do valor dos benefícios, equidade no custeio, diversidade da base de financiamento e gestão democrática e descentralizada com participação quadripartite. O financiamento (art. 195) combina orçamentos dos entes e contribuições sociais. Quem diz que "assistência exige contribuição" ou que "previdência é universal sem filiação" troca as portas de acesso e erra a base de todo o bloco previdenciário.`,
        keyPoints: [
          'Saúde: universal. Assistência: necessidade, sem contribuição. Previdência: contributiva e obrigatória.',
          'Princípios do art. 194: universalidade, uniformidade, seletividade, irredutibilidade, equidade, diversidade, gestão quadripartite.',
        ],
        codeBlock: `RAMO          ACESSO                    CONTRIBUIÇÃO PRÉVIA?  EXEMPLO
saúde         universal e igualitário   não                   atendimento no SUS
assistência   quem dela necessitar      não                   proteção a idoso sem renda
previdência   segurado filiado          sim, obrigatória      aposentadoria, pensão por morte`,
      },
      {
        heading: 'RGPS: o regime geral administrado pelo INSS',
        body: `O Regime Geral de Previdência Social (RGPS), organizado pelo art. 201, atende os segurados obrigatórios previstos em lei — empregados, empregados domésticos, contribuintes individuais, trabalhadores avulsos e segurados especiais, entre outros — e os segurados facultativos que optam por contribuir. É administrado pelo INSS, autarquia federal, e funciona em repartição simples: as contribuições atuais financiam os benefícios atuais, com equilíbrio financeiro e atuarial como diretriz constitucional. Os benefícios cobrem incapacidade temporária e permanente, idade, tempo de contribuição nas regras de transição, salário-maternidade, pensão por morte, auxílio-reclusão e salário-família, conforme a legislação do regime.

Para este concurso, o RGPS importa sobretudo como contraste: é o regime de quem não é titular de cargo efetivo. Empregado de empresa privada, empregado público celetista, ocupante apenas de cargo em comissão e contratado temporário vinculam-se, em regra, ao RGPS. A contagem recíproca permite aproveitar tempo de contribuição de um regime em outro, com compensação financeira entre regimes, vedada a contagem de tempo fictício. A FCC descreve o vínculo e pede o regime: a resposta nasce da natureza do vínculo, não do local de trabalho — trabalhar "no Estado" como comissionado não coloca ninguém no RPPS.`,
        keyPoints: [
          'RGPS: segurados da iniciativa privada e demais obrigatórios/facultativos; gestão do INSS; repartição simples.',
          'Comissionado exclusivo, temporário e celetista: em regra, RGPS — mesmo trabalhando para o Estado.',
        ],
      },
      {
        heading: 'RPPS: o regime próprio dos titulares de cargo efetivo',
        body: `O Regime Próprio de Previdência Social (RPPS), previsto no art. 40 da CF/88, é o regime dos servidores titulares de cargo efetivo da União, dos estados, do Distrito Federal e dos municípios, incluídas suas autarquias e fundações. Cada ente que institui RPPS deve ter unidade gestora única do regime, responsável por concessão, pagamento e manutenção dos benefícios, arrecadação e gestão dos recursos, observadas as normas gerais federais. Os benefícios típicos do RPPS são aposentadoria (voluntária, por incapacidade permanente e compulsória, nas regras constitucionais e legais) e pensão por morte aos dependentes habilitados.

A Emenda Constitucional nº 103/2019 reformou a previdência: alterou regras de concessão e cálculo, reforçou idade mínima e tempo de contribuição para aposentadoria voluntária, vedou contagem de tempo fictício e previu mecanismos de equacionamento de déficit, remetendo parte relevante da disciplina dos RPPS estaduais e municipais à lei de cada ente, dentro da moldura constitucional. Consequência prática para a prova: idade, tempo, cálculo e alíquota do RPPS do Maranhão dependem da legislação estadual vigente (no repo, a referência é a LC nº 73/2004, do FEPA) — não transporte automaticamente números do regime federal ou do RGPS para o servidor maranhense. O conceito é constitucional; o número é da lei do ente.`,
        keyPoints: [
          'RPPS = titular de cargo efetivo + unidade gestora única do ente. Benefícios centrais: aposentadoria e pensão por morte.',
          'EC 103/2019: idade mínima, tempo de contribuição, fim do tempo fictício; detalhes do RPPS estadual estão na lei do ente.',
        ],
        codeBlock: `REGIME   QUEM INTEGRA                          GESTOR TÍPICO        BASE
RGPS     empregados, autônomos, facultativos   INSS (federal)       art. 201 CF/88
RPPS     titulares de cargo efetivo do ente    unidade gestora      art. 40 CF/88 + lei do ente
         (União, estados, DF, municípios)      única do ente        (MA: LC 73/2004 - FEPA)
Complementar participação facultativa, benefício adicional ao regime básico`,
      },
      {
        heading: 'Previdência complementar: adicional e facultativa',
        body: `A previdência complementar (art. 202) organiza-se de forma autônoma em relação ao regime geral, é facultativa e baseada na constituição de reservas que garantam o benefício contratado. Ela não substitui o RGPS nem o RPPS: oferece benefício adicional a quem adere e contribui para entidade aberta (acessível ao público em geral, geralmente ligada a instituições financeiras) ou fechada (fundo de pensão, acessível a empregados de uma empresa ou servidores de um ente patrocinador, sem fins lucrativos).

No serviço público, a EC 103/2019 tornou obrigatória, para entes com RPPS, a instituição de regime de previdência complementar para seus servidores efetivos nas condições constitucionais, de modo que benefícios do RPPS podem ficar limitados ao teto do RGPS para quem ingressa após a instituição do regime complementar e adere a ele — os detalhes dependem da lei de cada ente e da data de ingresso do servidor. Para a prova conceitual, guarde: complementar é facultativa, contratual, com reservas próprias e benefício adicional; confundir adesão facultativa com filiação obrigatória do regime básico é o distrator.`,
        keyPoints: [
          'Complementar: facultativa, autônoma, com reservas; benefício adicional, não substitui o regime básico.',
          'Entidade fechada = fundo de pensão de grupo definido; aberta = público em geral.',
        ],
      },
      {
        heading: 'Filiação, inscrição, dependentes e riscos cobertos',
        body: `Filiação é o vínculo jurídico entre segurado e regime, que no regime básico obrigatório nasce do exercício de atividade remunerada abrangida ou da investidura em cargo efetivo, conforme o regime. Inscrição é o cadastramento formal. Dependentes são as pessoas que a lei do regime habilita a receber pensão por morte e, conforme o regime, outros benefícios — cônjuge, companheiro, filhos e demais classes na ordem e condições legais, com dependência econômica presumida para algumas classes e comprovada para outras, segundo a legislação aplicável.

Os riscos cobertos pela previdência são os eventos que interrompem ou reduzem a renda: incapacidade para o trabalho, idade avançada, morte do segurado (proteção aos dependentes), maternidade e, no RGPS, desemprego involuntário por meio do seguro-desemprego em sistema próprio. A lógica é de seguro social obrigatório: contribui-se durante a vida ativa para ter substituição de renda quando o risco ocorre, cumpridos carência e requisitos de cada benefício. Na análise de caso da FCC, identifique nesta ordem: vínculo → regime → risco ocorrido → benefício correspondente → requisitos e dependentes. Pular direto ao benefício sem passar pelo regime é como a banca faz o candidato aplicar regra do INSS ao servidor estadual.`,
        keyPoints: [
          'Ordem de análise: vínculo → regime → risco → benefício → requisitos/dependentes.',
          'Dependente é quem a lei do regime habilita; classes e prova de dependência variam por regime.',
        ],
      },
    ],
    glossary: [
      { term: 'RGPS', definition: 'Regime geral de previdência, administrado pelo INSS, para segurados obrigatórios e facultativos.', example: 'Empregado de empresa privada.' },
      { term: 'RPPS', definition: 'Regime próprio dos titulares de cargo efetivo de cada ente federativo (art. 40).', example: 'Servidor civil efetivo do Maranhão no RPPS estadual.' },
      { term: 'Unidade gestora única', definition: 'Entidade responsável pela gestão integral do RPPS do ente.', example: 'Concessão, pagamento e manutenção dos benefícios do regime.' },
      { term: 'Contagem recíproca', definition: 'Aproveitamento de tempo de contribuição de um regime em outro, com compensação financeira.', example: 'Tempo de INSS averbado no RPPS, sem tempo fictício.' },
      { term: 'Previdência complementar', definition: 'Regime facultativo e autônomo de benefício adicional, com reservas próprias.', example: 'Fundo de pensão de servidores patrocinado pelo ente.' },
    ],
    concreteExample: {
      title: 'Quatro vínculos, três regimes (estilo FCC)',
      scenario: 'Na mesma repartição estadual trabalham: (I) servidora efetiva concursada; (II) assessor ocupante apenas de cargo em comissão; (III) empregado de empresa pública estadual; (IV) servidora efetiva que aderiu a plano de previdência complementar. A questão pede o regime básico de cada um.',
      resolution: 'Passo 1 — vínculo decide: titular de cargo efetivo integra o RPPS do ente (I e IV, no regime básico). Passo 2 — comissionado exclusivo (II) e empregado celetista de empresa pública (III) vinculam-se, em regra, ao RGPS/INSS, ainda que trabalhem para o Estado. Passo 3 — a adesão de IV à complementar é adicional e facultativa; não troca seu regime básico, que continua sendo o RPPS. A FCC usa o mesmo local de trabalho para esconder vínculos diferentes.',
    },
    trap: 'Colocar todo agente público no RPPS, tratar assistência como contributiva, previdência como universal sem filiação e complementar como obrigatória ou substitutiva do regime básico. Também: transportar números do RGPS/federal para o RPPS-MA sem a lei estadual.',
    activities: [
      {
        id: 'fix-iprev-prev-regimes-1', type: 'quiz',
        prompt: 'Integra o RPPS do ente federativo, em regra:',
        options: [
          'Ocupante apenas de cargo em comissão.',
          'Contratado temporário por excepcional interesse público.',
          'Titular de cargo efetivo.',
          'Empregado público celetista de empresa pública.',
        ],
        correctIndex: 2,
        feedback: 'O art. 40 destina o RPPS aos titulares de cargo efetivo. Comissionado exclusivo, temporário e celetista vinculam-se, em regra, ao RGPS. O local de trabalho não decide; o vínculo decide.',
      },
      {
        id: 'fix-iprev-prev-regimes-2', type: 'quiz',
        prompt: 'A assistência social, como ramo da seguridade, é prestada:',
        options: [
          'Apenas a quem contribuiu por tempo mínimo.',
          'A quem dela necessitar, independentemente de contribuição.',
          'Somente a segurados do RGPS.',
          'Exclusivamente a servidores efetivos.',
        ],
        correctIndex: 1,
        feedback: 'Assistência atende à necessidade, sem contribuição prévia (art. 203). Contribuição e filiação obrigatória são marcas da previdência; universalidade de acesso é marca da saúde.',
      },
      {
        id: 'fix-iprev-prev-regimes-3', type: 'caso_pratico',
        prompt: 'Servidora efetiva estadual, após a instituição do regime complementar do ente, adere voluntariamente a plano de previdência complementar. Isso significa que ela:',
        options: [
          'Deixa o RPPS e passa apenas ao regime complementar.',
          'Passa a ser segurada obrigatória do RGPS.',
          'Fica dispensada de contribuir ao RPPS.',
          'Mantém o RPPS como regime básico e busca benefício adicional facultativo.',
        ],
        correctIndex: 3,
        feedback: 'Previdência complementar é facultativa, autônoma e adicional: não substitui o regime básico nem dispensa a contribuição a ele. A servidora continua no RPPS e acumula reserva para benefício complementar.',
      },
      {
        id: 'fix-iprev-prev-regimes-4', type: 'quiz',
        prompt: 'Sobre a contagem recíproca de tempo de contribuição entre regimes, é correto afirmar que:',
        options: [
          'Permite contagem de tempo fictício para completar requisitos.',
          'Aproveita tempo de um regime em outro, com compensação financeira e sem tempo fictício.',
          'Dispensa compensação financeira entre os regimes.',
          'Só vale do RPPS para o RGPS, nunca o inverso.',
        ],
        correctIndex: 1,
        feedback: 'A contagem recíproca aproveita tempo efetivamente contribuído em outro regime, com compensação financeira entre eles. Tempo fictício é vedado, especialmente após a EC 103/2019.',
      },
    ],
  },
  'iprev-prev-financing': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Custeio: quem paga a conta da previdência',
        body: `Previdência é contributiva: benefícios são financiados por contribuições de segurados, de empregadores ou do ente federativo, e por outras fontes previstas em lei, dentro do financiamento conjugado da seguridade (art. 195). No RGPS, contribuem empregados, empregadores, contribuintes individuais e demais fontes; no RPPS, contribuem os servidores ativos, aposentados e pensionistas nas hipóteses constitucionais e legais, e o ente federativo como patrocinador do regime, além de receitas patrimoniais e outras fontes do fundo previdenciário.

Os princípios de custeio que a FCC cobra são equidade na forma de participação (cada um contribui conforme sua capacidade e a lei do regime), diversidade da base de financiamento (não depender de uma única fonte), solidariedade (o sistema protege o conjunto, não é poupança individual isolada no regime básico de repartição) e caráter contributivo com filiação obrigatória. Alíquota, base de cálculo e teto são definidos pela legislação de cada regime: no RPPS estadual, pela lei do ente dentro da moldura constitucional pós-EC 103/2019. Decorar alíquota sem fonte oficial atualizada é armadilha; o conceito exigido é quem contribui, sobre o quê em termos gerais e para qual fundo.`,
        keyPoints: [
          'Custeio do RPPS: servidores (ativos e, nas hipóteses legais, inativos/pensionistas) + ente patrocinador + outras fontes do fundo.',
          'Equidade, diversidade de financiamento, solidariedade e contributividade orientam o custeio.',
        ],
        codeBlock: `CUSTEIO DO RPPS (conceito)
contribuições dos servidores ativos
+ contribuições de aposentados/pensionistas (hipóteses constitucionais/legais)
+ contribuição do ente federativo (patrocinador)
+ receitas patrimoniais e outras fontes do fundo
= recursos para benefícios + despesas do regime, com equilíbrio financeiro e atuarial`,
      },
      {
        heading: 'Equilíbrio financeiro × equilíbrio atuarial: caixa × futuro',
        body: `O art. 201 exige que o regime geral observe critérios que preservem o equilíbrio financeiro e atuarial; para o RPPS, o art. 40 impõe a mesma exigência, com responsabilidade do ente pela cobertura de insuficiência financeira do regime nas condições legais. Equilíbrio financeiro é de curto prazo: receitas e disponibilidades do período cobrem benefícios e despesas do período — é o caixa. Equilíbrio atuarial é de longo prazo: o valor presente das obrigações futuras com benefícios, calculado com premissas técnicas, é compatível com o patrimônio acumulado mais o valor presente das contribuições futuras projetadas.

Um regime pode ter caixa positivo hoje e déficit atuarial grave: entram contribuições de muitos ativos, mas as promessas futuras (aposentadorias e pensões por décadas) superam patrimônio e contribuições projetadas. O inverso também pode ocorrer em regimes maduros em capitalização. A FCC apresenta exatamente esse retrato e pede a conclusão: caixa positivo não prova equilíbrio atuarial. Equilíbrio não significa superávit permanente nem ausência de qualquer déficit em um exercício; significa sustentabilidade compatível entre receitas, patrimônio e obrigações projetadas, corrigida por plano de equacionamento quando as projeções apontam insuficiência.`,
        keyPoints: [
          'Financeiro = caixa do período. Atuarial = patrimônio + contribuições futuras × obrigações futuras em valor presente.',
          'Caixa positivo hoje não prova equilíbrio atuarial.',
        ],
        codeBlock: `EQUILÍBRIO FINANCEIRO (curto prazo)     EQUILÍBRIO ATUARIAL (longo prazo)
receitas do período                     patrimônio acumulado
>= benefícios + despesas do período     + contribuições futuras (valor presente)
                                        >= obrigações futuras (valor presente)
Pergunta: "paga este ano?"              Pergunta: "sustenta as promessas por décadas?"`,
      },
      {
        heading: 'Avaliação atuarial: premissas, reservas e resultado',
        body: `A avaliação atuarial é o estudo técnico periódico que projeta obrigações e recursos do regime. Ela usa premissas como tábuas de mortalidade e sobrevivência, probabilidade de invalidez, rotatividade, crescimento salarial, taxa de juros atuarial (desconto das obrigações futuras), idade de aposentadoria e composição familiar para pensões. Com essas premissas, calcula-se a reserva matemática: o compromisso líquido do regime com benefícios concedidos e a conceder. Se patrimônio e contribuições projetadas superam as obrigações, há superávit atuarial; se ficam abaixo, déficit atuarial, que exige plano de equacionamento.

Mudar premissa muda o resultado sem mudar um real em caixa: reduzir a taxa de juros atuarial aumenta o valor presente das obrigações; aumentar a longevidade projetada eleva o custo das aposentadorias e pensões. Por isso a avaliação exige base cadastral confiável — dados de servidores ativos, aposentados, pensionistas e dependentes atualizados — e transparência das premissas. Para o Técnico Previdenciário, cadastro errado não é detalhe burocrático: idade, tempo de contribuição, remuneração e dependentes alimentam diretamente o cálculo atuarial e a concessão correta do benefício.`,
        keyPoints: [
          'Premissas: mortalidade, invalidez, rotatividade, crescimento salarial, juros atuariais, aposentadoria, família.',
          'Reserva matemática = compromisso líquido com benefícios concedidos e a conceder. Cadastro confiável é insumo atuarial.',
        ],
      },
      {
        heading: 'Déficit e plano de equacionamento: as alavancas legais',
        body: `Identificado déficit atuarial, o ente deve adotar medidas de reequilíbrio previstas na moldura constitucional e legal: ajuste do plano de custeio (alíquotas de servidores e do ente, dentro dos limites e procedimentos legais), aportes e segregação de massas quando adotada, revisão de regras de concessão e cálculo para o futuro, e contribuições extraordinárias nas hipóteses admitidas após a EC 103/2019 para equacionar déficit, inclusive com incidência sobre aposentados e pensionistas nas condições constitucionais. Direitos adquiridos e benefícios já concedidos têm proteção constitucional, o que limita o alcance retroativo das mudanças.

Segregação de massas separa segurados em grupos com fundos distintos — tipicamente um fundo em repartição para a massa mais antiga e um fundo capitalizado para novos ingressantes — para dar transparência e sustentabilidade de longo prazo. Capitalização acumula reservas durante a vida ativa para pagar benefícios futuros; repartição simples usa contribuições atuais para benefícios atuais. Regimes próprios podem combinar elementos conforme o desenho legal do ente. A FCC cobra o conceito das alavancas, não o número do plano de um estado específico: diante de déficit atuarial, a resposta é plano de equacionamento com medidas de custeio e de benefício para o futuro, não "imprimir caixa" nem ignorar a avaliação.`,
        keyPoints: [
          'Déficit atuarial → plano de equacionamento: custeio, aportes, segregação de massas, regras futuras, contribuição extraordinária nas hipóteses legais.',
          'Repartição: ativos atuais pagam benefícios atuais. Capitalização: reservas acumuladas pagam benefícios futuros.',
        ],
      },
      {
        heading: 'Governança, investimentos e transparência do fundo',
        body: `Os recursos do RPPS formam fundo previdenciário com destinação vinculada ao pagamento de benefícios e despesas do regime; não são caixa livre do ente para outras políticas. A aplicação financeira deve observar normas federais de investimentos dos RPPS, com diversificação, segurança, rentabilidade compatível com a meta atuarial, liquidez para pagar benefícios e gestão de riscos. Meta atuarial é a rentabilidade mínima esperada dos investimentos para, combinada às contribuições, sustentar as obrigações projetadas — ficar sistematicamente abaixo dela amplia o déficit.

Governança previdenciária envolve unidade gestora, conselhos com participação de segurados e do ente, auditoria, avaliação atuarial periódica, demonstrativos e prestação de contas ao controle externo. Transparência não é enfeite: segurado, ente e Tribunal de Contas precisam enxergar receitas, despesas, patrimônio, premissas e resultado atuarial para cobrar correção de rumo. Na questão da FCC, desvio de recurso do fundo para finalidade estranha, aplicação concentrada e arriscada sem observância das normas ou ausência de avaliação atuarial são condutas incompatíveis com equilíbrio e boa governança.`,
        keyPoints: [
          'Recurso do fundo previdenciário tem destinação vinculada a benefícios e despesas do regime.',
          'Investimento: segurança, diversificação, liquidez e meta atuarial. Governança: conselhos, auditoria, contas e transparência.',
        ],
      },
    ],
    glossary: [
      { term: 'Equilíbrio financeiro', definition: 'Compatibilidade entre receitas/disponibilidades e despesas do período.', example: 'Contribuições do ano cobrem benefícios do ano.' },
      { term: 'Equilíbrio atuarial', definition: 'Compatibilidade de longo prazo entre patrimônio, contribuições futuras e obrigações projetadas.', example: 'Avaliação atuarial sem déficit a equacionar.' },
      { term: 'Reserva matemática', definition: 'Compromisso líquido calculado atuarialmente com benefícios concedidos e a conceder.', example: 'Valor presente das pensões e aposentadorias futuras.' },
      { term: 'Meta atuarial', definition: 'Rentabilidade esperada dos investimentos necessária ao plano de custeio.', example: 'Retorno mínimo para não ampliar o déficit projetado.' },
      { term: 'Segregação de massas', definition: 'Separação de segurados em fundos distintos para equacionamento e sustentabilidade.', example: 'Fundo financeiro para massa antiga e fundo capitalizado para novos.' },
    ],
    concreteExample: {
      title: 'Caixa azul, futuro vermelho (estilo FCC)',
      scenario: 'Um RPPS fechou o ano com sobra de caixa: contribuições superaram benefícios pagos. A avaliação atuarial, porém, apontou déficit relevante por envelhecimento da massa e promessas futuras superiores ao patrimônio e às contribuições projetadas. Um gestor conclui que "há equilíbrio, pois sobrou dinheiro".',
      resolution: 'Passo 1 — separe os conceitos: sobra no ano indica equilíbrio financeiro momentâneo, não equilíbrio atuarial. Passo 2 — o déficit atuarial compara obrigações futuras em valor presente com patrimônio mais contribuições futuras; se falta, o regime não é sustentável no longo prazo. Passo 3 — a conduta correta é plano de equacionamento com medidas legais de custeio e/ou regras futuras, premissas transparentes e acompanhamento periódico. A conclusão do gestor é o distrator: caixa positivo não prova equilíbrio atuarial.',
    },
    trap: 'Tratar equilíbrio como superávit permanente, confundir caixa do ano com sustentabilidade atuarial, achar que recurso do fundo pode financiar qualquer despesa do ente e ignorar que premissa atuarial altera o resultado sem mudar o caixa.',
    activities: [
      {
        id: 'fix-iprev-prev-financing-1', type: 'quiz',
        prompt: 'Um RPPS tem caixa positivo no exercício, mas avaliação atuarial com déficit. A conclusão correta é:',
        options: [
          'Há equilíbrio financeiro e atuarial plenos.',
          'A avaliação atuarial deve ser desconsiderada se o caixa é positivo.',
          'O déficit atuarial significa que benefícios atuais não podem ser pagos.',
          'Há equilíbrio financeiro momentâneo, mas não equilíbrio atuarial; exige-se plano de equacionamento.',
        ],
        correctIndex: 3,
        feedback: 'Caixa do período mede equilíbrio financeiro; déficit atuarial mede insuficiência de longo prazo entre obrigações futuras, patrimônio e contribuições projetadas. A resposta institucional é plano de equacionamento, não ignorar a avaliação.',
      },
      {
        id: 'fix-iprev-prev-financing-2', type: 'quiz',
        prompt: 'É premissa típica da avaliação atuarial:',
        options: [
          'Tábua de mortalidade e taxa de juros atuarial.',
          'Cor do formulário de requerimento.',
          'Nome do gestor do fundo.',
          'Quantidade de atendimentos no balcão.',
        ],
        correctIndex: 0,
        feedback: 'Mortalidade/sobrevivência, invalidez, rotatividade, crescimento salarial e juros atuariais projetam obrigações e recursos. Alterar premissa altera reserva e resultado, mesmo sem mudar o caixa.',
      },
      {
        id: 'fix-iprev-prev-financing-3', type: 'caso_pratico',
        prompt: 'Para cobrir despesa urgente de outra área, propõe-se usar recursos do fundo previdenciário do RPPS, com promessa de reposição futura. A proposta é:',
        options: [
          'Válida, pois o ente é dono do fundo.',
          'Válida se houver sobra de caixa no ano.',
          'Incompatível com a destinação vinculada dos recursos previdenciários.',
          'Obrigatória em situação de emergência administrativa.',
        ],
        correctIndex: 2,
        feedback: 'Recursos do fundo previdenciário destinam-se a benefícios e despesas do regime, sob governança e controle. Sobra de caixa não autoriza desvio de finalidade nem transforma o fundo em caixa livre do ente.',
      },
      {
        id: 'fix-iprev-prev-financing-4', type: 'quiz',
        prompt: 'No regime de repartição simples:',
        options: [
          'Contribuições atuais financiam benefícios atuais, com solidariedade entre gerações.',
          'Cada segurado acumula poupança individual que paga seu benefício.',
          'Não há necessidade de equilíbrio financeiro.',
          'O ente não participa do custeio em nenhuma hipótese.',
        ],
        correctIndex: 0,
        feedback: 'Repartição simples usa contribuições do presente para benefícios do presente, com solidariedade intergeracional. Capitalização acumula reservas; em ambos, equilíbrio financeiro e atuarial continua exigido.',
      },
    ],
  },
  'iprev-prev-ma': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'RPPS-MA, IPREV-MA e FEPA: quem é quem',
        body: `No Maranhão, o Regime Próprio de Previdência Social dos servidores públicos civis titulares de cargo efetivo do Estado tem como unidade gestora o IPREV-MA, e o material do repo indica o FEPA — Fundo Estadual de Pensão e Aposentadoria, disciplinado pela Lei Complementar estadual nº 73/2004 — como fundo destinado ao custeio dos benefícios previdenciários dos servidores estaduais titulares de cargo efetivo e de seus dependentes. Unidade gestora concede, paga e mantém benefícios, arrecada contribuições, mantém cadastro e presta contas; fundo é o conjunto de recursos vinculados a essa finalidade. Confundir gestor com fundo é erro de classificação que a FCC explora.

As atribuições do cargo de Técnico Previdenciário (código 38), conforme o edital registrado no repo, são de suporte e apoio técnico especializado às atividades previdenciárias de competência da unidade gestora do RPPS: instruir processos, conferir documentos e tempo de contribuição, atualizar cadastro, apoiar concessão e manutenção de benefícios e atender segurados e dependentes com base na norma aplicável. O técnico não cria regra de benefício nem decide por equidade pessoal: aplica a Constituição, a lei estadual do regime e os atos normativos da unidade gestora ao caso concreto documentado.`,
        keyPoints: [
          'IPREV-MA = unidade gestora do RPPS civil estadual. FEPA (LC 73/2004) = fundo de custeio dos benefícios.',
          'Técnico Previdenciário: apoio técnico especializado à unidade gestora, aplicando a norma ao caso documentado.',
        ],
        codeBlock: `SERVIDOR CIVIL EFETIVO DO MA + DEPENDENTES HABILITADOS
                |
                v
        RPPS-MA (art. 40 CF/88 + lei estadual)
        unidade gestora: IPREV-MA
        fundo de custeio: FEPA (LC estadual 73/2004)
MILITAR ESTADUAL -> sistema de proteção social próprio (regras específicas)
COMISSIONADO/TEMPORÁRIO/CELETISTA -> em regra, RGPS (INSS)`,
      },
      {
        heading: 'Quem integra, quem não integra e o papel do cadastro',
        body: `Integram obrigatoriamente o RPPS-MA os servidores civis titulares de cargo efetivo do Estado, incluídos os de autarquias e fundações estaduais, enquanto mantido esse vínculo. Não integram, em regra, ocupantes apenas de cargo em comissão, contratados temporários e empregados celetistas, vinculados ao RGPS. Aposentados pelo regime e pensionistas permanecem vinculados ao RPPS para manutenção do benefício e contribuições nas hipóteses legais.

O cadastro previdenciário é a base operacional e atuarial do regime: dados pessoais, vínculo, remuneração de contribuição, tempo de contribuição averbado, dependentes e histórico funcional precisam estar corretos e atualizados, com prova de vida/recadastramento periódico conforme as regras da unidade gestora para manutenção do benefício e prevenção de pagamento indevido. Erro cadastral gera benefício errado, déficit atuarial mal medido e pagamento a quem não tem direito — ou corte de quem tem. Na questão prática, diante de divergência entre documento e cadastro, o técnico não "ajusta" por presunção: confere a fonte documental, registra a inconsistência e segue o procedimento de correção com ciência do interessado.`,
        keyPoints: [
          'Efetivo civil estadual: RPPS-MA. Comissão exclusiva, temporário, celetista: em regra, RGPS.',
          'Cadastro correto alimenta concessão, manutenção, prova de vida e avaliação atuarial.',
        ],
      },
      {
        heading: 'Benefícios do RPPS civil: aposentadoria e pensão por morte',
        body: `Os benefícios centrais do RPPS são aposentadoria e pensão por morte. A aposentadoria pode ser voluntária (idade mínima e tempo de contribuição e demais requisitos da Constituição e da lei do ente, com regras de transição para quem já estava no regime), por incapacidade permanente para o trabalho (comprovada por perícia, com cálculo conforme a causa e a lei aplicável) e compulsória (ao atingir a idade limite prevista constitucionalmente para o serviço público). O cálculo do provento e seu reajustamento seguem a regra aplicável ao servidor conforme data de ingresso, regra de transição e lei do ente — integralidade e paridade são institutos de regras específicas e de transição, não regra geral atual para todos.

A pensão por morte é devida aos dependentes habilitados do servidor ativo ou aposentado falecido, nas classes, condições e cálculo definidos pela Constituição e pela lei do regime, podendo ser rateada entre dependentes habilitados e extinta ou revertida conforme a perda da condição de dependente. O ponto de fidelidade para a prova: idade exata, tempo exato, fórmula de cálculo, alíquota e rol detalhado de dependentes do RPPS-MA estão na legislação estadual vigente e nas normas da unidade gestora; sem o texto oficial atualizado em mãos, ensina-se o conceito e confere-se a lei — não se inventa número. A FCC pode cobrar o conceito e a estrutura; número estadual específico deve vir do edital e da lei indicada.`,
        keyPoints: [
          'Aposentadoria: voluntária, por incapacidade permanente e compulsória. Pensão: dependentes habilitados.',
          'Integralidade/paridade são regras específicas/transição, não regra geral atual. Número do MA: conferir lei estadual vigente.',
        ],
      },
      {
        heading: 'Militares estaduais: sistema de proteção social próprio',
        body: `Os militares estaduais — policiais militares e bombeiros militares do Maranhão — não integram o RPPS dos servidores civis. Eles possuem sistema de proteção social próprio, com regras específicas de contribuição, inatividade (transferência para a reserva e reforma, na linguagem militar) e pensão militar, disciplinadas pela legislação federal de normas gerais e pela legislação estadual pertinente. A EC 103/2019 tratou os militares em regime próprio de proteção, distinto da reforma do RPPS civil, justamente pela natureza da atividade.

A consequência para a prova é direta: não aplique regra de aposentadoria civil ao militar estadual, nem regra militar ao servidor civil. Unidade gestora, fundo, requisitos, cálculo e dependentes seguem o sistema de cada categoria. Se o enunciado fala em "reserva remunerada" ou "reforma", está no universo militar; se fala em "aposentadoria voluntária do servidor efetivo", está no RPPS civil. O IPREV-MA, como gestor do RPPS civil, não é gestor automático de todo vínculo do Estado — essa frase, com variações, é distrator recorrente.`,
        keyPoints: [
          'Militar estadual: sistema de proteção social próprio; não é RPPS civil.',
          '"Reserva/reforma" = linguagem militar. "Aposentadoria do efetivo" = RPPS civil.',
        ],
      },
      {
        heading: 'Concessão, manutenção, revisão e controle do benefício',
        body: `O ciclo do benefício no RPPS tem etapas controladas: requerimento e instrução documental; conferência de vínculo, tempo de contribuição e requisitos; perícia quando a incapacidade é o fundamento; decisão fundamentada de concessão ou indeferimento; implantação em folha; manutenção com prova de vida, atualização cadastral e controle de acumulações vedadas; revisão quando houver erro ou fato novo; e registro e fiscalização pelos órgãos de controle, incluído o Tribunal de Contas nas hipóteses de apreciação da legalidade de aposentadorias e pensões.

Acumulação de benefícios e de proventos com remuneração segue limites constitucionais: em regra, não se acumulam proventos de aposentadoria de regimes próprios entre si ou com remuneração de cargo efetivo, salvo hipóteses constitucionais expressas e cargos acumuláveis na atividade. Pagamento indevido gera dever de restituição nas condições legais, observados boa-fé, contraditório e ampla defesa antes de desconto ou cobrança. Para o técnico, cada etapa deixa rastro documental: quem instruiu, o que conferiu, qual norma aplicou e qual decisão foi fundamentada. Processo sem rastro é processo que não se sustenta em auditoria nem em juízo.`,
        keyPoints: [
          'Ciclo: instrução → conferência → perícia se cabível → decisão fundamentada → implantação → manutenção/revisão → controle.',
          'Acumulação de proventos/remuneração só nas hipóteses constitucionais. Restituição exige devido processo.',
        ],
      },
    ],
    glossary: [
      { term: 'IPREV-MA', definition: 'Unidade gestora do RPPS dos servidores civis efetivos do Maranhão.', example: 'Concessão e manutenção de aposentadorias e pensões civis estaduais.' },
      { term: 'FEPA', definition: 'Fundo Estadual de Pensão e Aposentadoria (LC estadual 73/2004), de custeio dos benefícios.', example: 'Recursos vinculados ao pagamento de benefícios do RPPS-MA.' },
      { term: 'Dependente habilitado', definition: 'Pessoa que cumpre os requisitos legais do regime para receber pensão por morte.', example: 'Cônjuge ou filho nas condições da lei do regime.' },
      { term: 'Sistema de proteção social dos militares', definition: 'Regime próprio de inatividade e pensão dos militares estaduais.', example: 'Reserva remunerada e reforma de policial militar.' },
      { term: 'Prova de vida', definition: 'Recadastramento periódico para manutenção do benefício e prevenção de pagamento indevido.', example: 'Comparecimento ou validação conforme regra da unidade gestora.' },
    ],
    concreteExample: {
      title: 'Civil, militar e comissionado no mesmo balcão (estilo FCC)',
      scenario: 'Três pessoas pedem orientação: (I) professora efetiva da rede estadual quer aposentadoria; (II) policial militar quer saber sobre transferência para a reserva; (III) assessor comissionado sem cargo efetivo quer "aposentar pelo IPREV". Indique o encaminhamento correto de cada um.',
      resolution: 'Passo 1 — professora efetiva civil: RPPS-MA, gerido pelo IPREV-MA com custeio pelo FEPA; instruir processo conferindo vínculo, tempo e requisitos da lei estadual vigente. Passo 2 — policial militar: sistema de proteção social dos militares, com regras próprias de reserva/reforma; não aplicar regra do RPPS civil. Passo 3 — comissionado exclusivo: em regra vinculado ao RGPS/INSS; não há aposentadoria pelo RPPS sem cargo efetivo. A questão testa categoria do vínculo antes de qualquer cálculo.',
    },
    trap: 'Tratar IPREV-MA como gestor de todo vínculo estadual, aplicar regra civil a militar (e vice-versa), confundir unidade gestora com fundo e inventar idade/alíquota/cálculo do RPPS-MA sem a lei estadual vigente.',
    activities: [
      {
        id: 'fix-iprev-prev-ma-1', type: 'quiz',
        prompt: 'O FEPA, no sistema previdenciário maranhense registrado no material, corresponde:',
        options: [
          'À unidade gestora que concede benefícios.',
          'Ao regime dos militares estaduais.',
          'Ao fundo de custeio dos benefícios dos servidores civis efetivos e dependentes (LC 73/2004).',
          'Ao INSS estadual.',
        ],
        correctIndex: 2,
        feedback: 'FEPA é o Fundo Estadual de Pensão e Aposentadoria, de custeio, disciplinado pela LC 73/2004. A unidade gestora do RPPS civil é o IPREV-MA; militares têm sistema próprio; INSS gere o RGPS federal.',
      },
      {
        id: 'fix-iprev-prev-ma-2', type: 'caso_pratico',
        prompt: 'Bombeiro militar estadual pergunta se sua inatividade seguirá as regras de aposentadoria voluntária do servidor civil efetivo. A resposta correta é:',
        options: [
          'Sim, pois todo agente estadual está no RPPS civil.',
          'Não: militares estaduais têm sistema de proteção social próprio, com regras específicas.',
          'Sim, se ele contribuir ao FEPA.',
          'Não: militar não tem nenhuma proteção previdenciária.',
        ],
        correctIndex: 1,
        feedback: 'Militares estaduais possuem sistema próprio de proteção social (reserva, reforma, pensão militar), distinto do RPPS civil gerido pelo IPREV-MA. Não é ausência de proteção; é outro regime.',
      },
      {
        id: 'fix-iprev-prev-ma-3', type: 'quiz',
        prompt: 'São benefícios centrais do RPPS civil:',
        options: [
          'Seguro-desemprego e salário-família apenas.',
          'Reserva remunerada e reforma.',
          'Benefício assistencial sem contribuição.',
          'Aposentadoria e pensão por morte aos dependentes habilitados.',
        ],
        correctIndex: 3,
        feedback: 'O RPPS concede aposentadoria (voluntária, por incapacidade permanente e compulsória) e pensão por morte. Reserva/reforma é linguagem militar; assistência sem contribuição é outro ramo da seguridade.',
      },
      {
        id: 'fix-iprev-prev-ma-4', type: 'quiz',
        prompt: 'Diante de divergência entre cadastro previdenciário e documento comprobatório de tempo de contribuição, o técnico deve:',
        options: [
          'Ajustar o cadastro por presunção, sem registro.',
          'Conferir a fonte documental, registrar a inconsistência e seguir o procedimento de correção com ciência do interessado.',
          'Ignorar o documento e manter o cadastro.',
          'Indeferir automaticamente qualquer benefício futuro.',
        ],
        correctIndex: 1,
        feedback: 'Cadastro alimenta concessão e cálculo atuarial: divergência se resolve com conferência documental, registro e procedimento de correção, garantindo ciência e defesa. Presunção sem rastro e indeferimento automático violam o devido processo.',
      },
    ],
  },
  'iprev-afo-planning': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Princípios e conceitos da Administração Pública (abertura do item 4)',
        body: `O item 4 dos específicos abre com "princípios e conceitos da Administração Pública" — a moldura dentro da qual o orçamento existe. Administração Pública, em sentido subjetivo (orgânico), é o conjunto de órgãos, entidades e agentes que exercem a função administrativa; em sentido objetivo (material), é a própria atividade de administrar interesses públicos: prestar serviços, exercer poder de polícia, fomentar e intervir. O art. 37, caput, da CF/88 lista os princípios expressos — legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE) — aos quais a doutrina e a lei somam supremacia do interesse público, indisponibilidade do interesse público, razoabilidade, proporcionalidade, motivação e segurança jurídica.

Para o orçamento, três consequências práticas: pela legalidade, só se gasta com autorização em lei (a LOA é essa autorização); pela impessoalidade e moralidade, a despesa atende ao interesse público, não ao gestor ou a beneficiário escolhido; pela publicidade e eficiência, execução orçamentária se divulga e se mede por resultado, não só por cumprimento formal. A FCC cruza os blocos: apresenta gasto sem previsão orçamentária e pergunta o princípio violado (legalidade), ou despesa para favorecer pessoa determinada (impessoalidade/moralidade). Este tópico aprofunda o planejamento; os princípios em si também aparecem no bloco de Direito Administrativo (E2.1) — aqui o foco é o que eles exigem de quem planeja e executa o orçamento.`,
        keyPoints: [
          'Sentido subjetivo = órgãos/entidades/agentes; objetivo = a atividade de administrar.',
          'LIMPE: legalidade, impessoalidade, moralidade, publicidade, eficiência (art. 37, caput).',
          'No orçamento: legalidade exige autorização na LOA; impessoalidade veda favorecimento.',
        ],
      },
      {
        heading: 'PPA, LDO e LOA: planejar, orientar, autorizar',
        body: `O sistema orçamentário brasileiro, nos arts. 165 a 167 da CF/88, organiza-se em três leis de iniciativa do Poder Executivo. O Plano Plurianual (PPA) estabelece, para quatro anos, diretrizes, objetivos e metas da Administração para despesas de capital e outras delas decorrentes e para programas de duração continuada. A Lei de Diretrizes Orçamentárias (LDO) compreende metas e prioridades para o exercício seguinte, orienta a elaboração da LOA, dispõe sobre alterações na legislação tributária e estabelece a política de aplicação das agências financeiras oficiais de fomento, além de, pela LRF, conter anexo de metas fiscais e de riscos fiscais. A Lei Orçamentária Anual (LOA) estima receitas e fixa despesas do exercício, autorizando a execução.

A hierarquia prática é de compatibilidade: a LOA deve ser compatível com PPA e LDO; despesa de programa continuado sem previsão no PPA ou sem compatibilidade com a LDO nasce irregular. A FCC troca os papéis: "a LDO fixa a despesa do exercício" (quem fixa é a LOA), "o PPA autoriza o gasto anual" (quem autoriza é a LOA; PPA planeja o quadriênio), "a LOA define metas de quatro anos" (metas plurianuais são do PPA). Guarde os verbos: PPA planeja, LDO orienta, LOA autoriza.`,
        keyPoints: [
          'PPA: 4 anos, diretrizes/objetivos/metas. LDO: metas e prioridades do ano seguinte, orienta a LOA. LOA: estima receita, fixa despesa, autoriza.',
          'LOA incompatível com PPA/LDO é irregular; verbos decidem a questão.',
        ],
        codeBlock: `INSTRUMENTO  HORIZONTE   FUNÇÃO                         CONTEÚDO-CHAVE
PPA          4 anos      planejar                       diretrizes, objetivos, metas, programas
LDO          1 ano       orientar a LOA                 metas/prioridades, metas fiscais, riscos
LOA          1 exercício  autorizar receita e despesa    orçamento fiscal, seguridade, investimento`,
      },
      {
        heading: 'Conteúdo e vedações da LOA: o princípio da exclusividade',
        body: `A LOA compreende o orçamento fiscal, o orçamento de investimento das empresas estatais e o orçamento da seguridade social — neste último entram receitas e despesas de saúde, previdência e assistência, o que conecta o tema ao RPPS: contribuições e benefícios previdenciários transitam pelo orçamento da seguridade e pelo fundo do regime, com registro e controle próprios. Pelo princípio da exclusividade (art. 165, § 8º), a LOA não conterá dispositivo estranho à previsão da receita e à fixação da despesa, salvo autorização para abertura de créditos suplementares e contratação de operações de crédito, ainda que por antecipação de receita.

Outras vedações constitucionais do art. 167 são cobradas em lista: iniciar programa ou projeto não incluído na LOA; realizar despesa ou assumir obrigação que exceda créditos orçamentários ou adicionais; realizar operação de crédito que exceda despesas de capital (regra de ouro, salvo autorização legislativa por maioria absoluta mediante créditos suplementares ou especiais com finalidade precisa); vincular receita de impostos a órgão, fundo ou despesa, salvo exceções constitucionais; conceder crédito ilimitado; transpor, remanejar ou transferir recursos de categoria de programação para outra sem autorização legislativa; utilizar recursos do orçamento fiscal e da seguridade para suprir necessidade de empresas sem autorização específica. Cada vedação protege um valor: planejamento, limite de gasto, endividamento responsável e controle legislativo.`,
        keyPoints: [
          'LOA = fiscal + investimento das estatais + seguridade social. Exclusividade: só receita/despesa, salvo créditos suplementares e operações de crédito.',
          'Art. 167 veda despesa sem crédito, crédito ilimitado e remanejamento sem autorização legislativa, entre outros.',
        ],
      },
      {
        heading: 'Princípios orçamentários que a FCC lista e troca',
        body: `Os princípios clássicos organizam a leitura do orçamento. Unidade: um só orçamento por ente e exercício (com os três componentes da LOA). Universalidade: todas as receitas e despesas constam da LOA. Anualidade: orçamento vale para o exercício financeiro, que coincide com o ano civil. Exclusividade: LOA só trata de receita e despesa, com as exceções constitucionais. Especificação/especialização: despesa discriminada por natureza e finalidade, vedada dotação genérica para despesas imprevisíveis em bloco. Publicidade e transparência: divulgação ampla do orçamento e de sua execução. Equilíbrio: compatibilidade entre receitas estimadas e despesas fixadas, reforçado pela LRF. Não afetação/vinculação: receita de impostos não se vincula a despesa específica, salvo exceções constitucionais. Orçamento bruto: receitas e despesas registradas pelos valores brutos, sem deduções.

A banca apresenta o conceito e pede o nome, ou apresenta o nome com conceito trocado. Os pares mais confundidos são unidade × universalidade (um orçamento × tudo dentro dele), exclusividade × especificação (só matéria orçamentária × detalhe da despesa) e anualidade × equilíbrio (tempo × compatibilidade receita-despesa). Associar cada princípio a uma pergunta — quantos orçamentos? o que entra? por quanto tempo? com que detalhe? — resolve a maioria dos itens.`,
        keyPoints: [
          'Unidade = um orçamento. Universalidade = tudo dentro. Anualidade = exercício. Exclusividade = só matéria orçamentária.',
          'Especificação = detalhe da despesa; não afetação = imposto sem vinculação, salvo exceções.',
        ],
      },
      {
        heading: 'Ciclo orçamentário: da proposta ao controle',
        body: `O ciclo orçamentário percorre elaboração da proposta pelo Executivo (com participação dos órgãos e entidades, que apresentam suas demandas e estimativas), discussão, emendas e aprovação pelo Legislativo, sanção e publicação, execução com programação financeira e cronogramas de desembolso, e controle e avaliação da execução pelo controle interno, pelo Legislativo com auxílio do Tribunal de Contas e pela sociedade. Emendas parlamentares devem ser compatíveis com PPA e LDO e indicar recursos por anulação de despesas, vedada anulação de dotações de pessoal, serviço da dívida e transferências constitucionais, entre outras regras.

Para uma unidade gestora previdenciária, o ciclo aparece como previsão de receitas de contribuição e de despesas com benefícios, dotação para custeio administrativo, execução conforme arrecadação e fluxo de caixa, e prestação de contas. Previsão otimista de receita não autoriza gastar como se arrecadado fosse: execução depende de arrecadação efetiva, programação financeira e limites fiscais. A FCC cobra a ordem do ciclo e quem faz o quê: Executivo propõe e executa; Legislativo aprova e fiscaliza; Tribunal de Contas auxilia o controle externo e aprecia contas. Inverter iniciativa das leis orçamentárias (são do Executivo) é distrator direto.`,
        keyPoints: [
          'Ciclo: elaboração (Executivo) → aprovação (Legislativo) → execução → controle/avaliação.',
          'Leis orçamentárias são de iniciativa do Executivo; emenda exige compatibilidade e fonte por anulação permitida.',
        ],
      },
      {
        heading: 'Planejamento previdenciário dentro do planejamento orçamentário',
        body: `Benefício previdenciário é despesa obrigatória de caráter continuado: uma vez concedido, projeta-se por anos e décadas. Por isso o planejamento orçamentário de um RPPS precisa conversar com a avaliação atuarial: número de aposentadorias previstas, pensões, reajustes legais, contribuições esperadas e aportes do ente devem caber no PPA, nas metas da LDO e na dotação da LOA, com transparência dos riscos fiscais. Criar ou aumentar benefício sem estimativa de impacto e sem fonte de custeio viola a lógica constitucional da seguridade — nenhum benefício ou serviço da seguridade pode ser criado, majorado ou estendido sem correspondente fonte de custeio total (art. 195, § 5º).

Esse é o elo entre AFO e previdência que a prova de Técnico Previdenciário pode cobrar: regra da contrapartida (fonte de custeio), despesa obrigatória continuada na LRF, metas fiscais na LDO e compatibilidade PPA-LDO-LOA. Quem trata benefício como gasto discricionário anual, cortável a qualquer momento sem regra, ignora direito adquirido, irredutibilidade do valor dos benefícios e o caráter continuado da obrigação. Planejar previdência é projetar obrigação longa dentro de orçamento anual — exatamente a tensão que PPA e avaliação atuarial existem para administrar.`,
        keyPoints: [
          'Benefício novo ou majorado exige fonte de custeio total (art. 195, § 5º): regra da contrapartida.',
          'Despesa previdenciária é obrigatória e continuada; planejamento liga avaliação atuarial a PPA/LDO/LOA.',
        ],
      },
    ],
    glossary: [
      { term: 'PPA', definition: 'Plano plurianual de quatro anos com diretrizes, objetivos e metas.', example: 'Programa continuado de modernização da gestão previdenciária.' },
      { term: 'LDO', definition: 'Lei anual de metas e prioridades que orienta a elaboração da LOA.', example: 'Anexo de metas fiscais e de riscos fiscais.' },
      { term: 'LOA', definition: 'Lei anual que estima receitas e fixa despesas do exercício.', example: 'Dotação para pagamento de benefícios no exercício.' },
      { term: 'Exclusividade orçamentária', definition: 'LOA só contém previsão de receita e fixação de despesa, salvo exceções constitucionais.', example: 'Autorização para créditos suplementares pode constar da LOA.' },
      { term: 'Regra da contrapartida', definition: 'Benefício da seguridade só é criado/majorado com fonte de custeio total.', example: 'Art. 195, § 5º, da CF/88.' },
    ],
    concreteExample: {
      title: 'Meta de quatro anos, prioridade do ano e dotação (estilo FCC)',
      scenario: 'Documentos estaduais trazem: (I) meta de reduzir em quatro anos o tempo médio de concessão de benefícios, com programa continuado; (II) metas fiscais e prioridades que orientarão o orçamento do próximo ano; (III) dotação específica do exercício para pagamento de aposentadorias. Identifique PPA, LDO e LOA.',
      resolution: 'Passo 1 — horizonte de quatro anos com diretrizes e programa continuado é PPA. Passo 2 — metas fiscais e prioridades para orientar o orçamento seguinte é LDO (com anexos de metas e riscos fiscais da LRF). Passo 3 — dotação que fixa despesa do exercício e autoriza execução é LOA, no orçamento da seguridade social. Se a LOA trouxesse regra estranha a receita/despesa fora das exceções, violaria a exclusividade.',
    },
    trap: 'Trocar verbos de PPA/LDO/LOA, atribuir iniciativa das leis orçamentárias ao Legislativo, confundir unidade com universalidade e esquecer a fonte de custeio para benefício novo ou majorado.',
    activities: [
      {
        id: 'fix-iprev-afo-planning-1', type: 'quiz',
        prompt: 'A lei que estabelece diretrizes, objetivos e metas para quatro anos é:',
        options: [
          'LOA.',
          'PPA.',
          'LDO.',
          'Lei de Responsabilidade Fiscal.',
        ],
        correctIndex: 1,
        feedback: 'O PPA é quadrienal e fixa diretrizes, objetivos e metas, inclusive de programas continuados. LDO orienta o orçamento do ano seguinte; LOA estima receita e fixa despesa do exercício.',
      },
      {
        id: 'fix-iprev-afo-planning-2', type: 'quiz',
        prompt: 'Pelo princípio da exclusividade, a LOA pode conter, além de receita e despesa:',
        options: [
          'Criação de cargo público e aumento de remuneração.',
          'Alteração de alíquota de contribuição previdenciária.',
          'Regra nova de concessão de benefício.',
          'Autorização para créditos suplementares e operações de crédito.',
        ],
        correctIndex: 3,
        feedback: 'O art. 165, § 8º, só admite na LOA, fora de receita/despesa, autorização para créditos suplementares e contratação de operações de crédito. Cargo, alíquota e regra de benefício exigem lei própria.',
      },
      {
        id: 'fix-iprev-afo-planning-3', type: 'caso_pratico',
        prompt: 'Lei cria novo benefício da seguridade social sem indicar fonte de custeio. A norma viola:',
        options: [
          'A regra da contrapartida do art. 195, § 5º.',
          'O princípio da anualidade.',
          'O princípio da unidade orçamentária.',
          'A exclusividade da LOA.',
        ],
        correctIndex: 0,
        feedback: 'Nenhum benefício ou serviço da seguridade pode ser criado, majorado ou estendido sem correspondente fonte de custeio total. É a regra da contrapartida, elo entre previdência e orçamento.',
      },
      {
        id: 'fix-iprev-afo-planning-4', type: 'quiz',
        prompt: 'Todas as receitas e despesas do ente constarem da LOA expressa o princípio da:',
        options: [
          'Universalidade.',
          'Unidade.',
          'Anualidade.',
          'Especificação.',
        ],
        correctIndex: 0,
        feedback: 'Universalidade é tudo dentro do orçamento. Unidade é haver um só orçamento por ente/exercício; anualidade é o período; especificação é o detalhe da despesa.',
      },
    ],
  },
  'iprev-afo-execution': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Receita pública: previsão, lançamento, arrecadação, recolhimento',
        body: `Receita pública é o ingresso de recursos que se incorpora ao patrimônio público para financiar despesas, classificada em correntes (tributárias, de contribuições, patrimoniais, de serviços, transferências correntes e outras) e de capital (operações de crédito, alienação de bens, amortização de empréstimos, transferências de capital e outras). Nem todo ingresso é receita orçamentária: depósitos, cauções e retenções para terceiros são ingressos extraorçamentários, que não pertencem ao ente e serão devolvidos ou repassados.

A execução da receita percorre previsão (estimativa na LOA), lançamento (identificação do contribuinte e do valor devido, quando cabível), arrecadação (recebimento pelo agente arrecadador) e recolhimento (transferência ao Tesouro ou à conta do fundo). Pelo art. 35 da Lei nº 4.320/1964, pertencem ao exercício as receitas nele arrecadadas — regime de caixa para a receita orçamentária. Previsão não é dinheiro: receita estimada e não arrecadada não financia pagamento, e excesso de arrecadação é fonte possível para créditos adicionais nas condições legais. Contribuição previdenciária arrecadada ao fundo do RPPS é receita de contribuições vinculada ao regime, não receita livre do Tesouro estadual.`,
        keyPoints: [
          'Receita corrente × de capital; ingresso extraorçamentário (caução, depósito) não é receita do ente.',
          'Art. 35 da Lei 4.320/1964: receita pertence ao exercício em que é arrecadada (caixa).',
        ],
        codeBlock: `EXECUÇÃO DA RECEITA                 EXECUÇÃO DA DESPESA
previsão (LOA estima)               fixação (LOA autoriza dotação)
lançamento (quem deve, quanto)      EMPENHO -> LIQUIDAÇÃO -> PAGAMENTO
arrecadação (recebe)                (reserva)  (confere direito) (entrega ao credor)
recolhimento (vai ao Tesouro/fundo)`,
      },
      {
        heading: 'Despesa pública e seus três estágios: empenho, liquidação, pagamento',
        body: `Despesa pública é o gasto autorizado para atender a finalidade pública, classificado por natureza econômica em corrente (custeio, pessoal, juros, transferências correntes) e de capital (investimentos, inversões financeiras, amortização da dívida), além das classificações funcional, programática e por fonte/destinação. Pelo art. 35 da Lei 4.320/1964, pertencem ao exercício as despesas nele legalmente empenhadas — competência orçamentária para a despesa, compondo o regime misto clássico: caixa para receita, competência para despesa empenhada.

Os estágios são sequenciais e inconfundíveis. Empenho (arts. 58 a 61) é o ato que reserva dotação e cria obrigação de pagamento pendente de condição; pode ser ordinário (valor certo e pagamento único), por estimativa (valor não mensurável previamente, como consumo de energia) ou global (despesa contratual parcelada). Liquidação (art. 63) verifica o direito do credor: entrega do bem, prestação do serviço, documentos e atesto de quem recebeu. Pagamento (art. 64) é a entrega do recurso ao credor por ordem bancária, após liquidação. Empenhar não é pagar; liquidar não é empenhar; pagar sem liquidar é irregularidade. Na folha de benefícios, a lógica se traduz em concessão e implantação do benefício, conferência mensal da folha e crédito ao beneficiário — cada etapa com controle próprio.`,
        keyPoints: [
          'Empenho reserva e obriga; liquidação confere o direito; pagamento entrega. Ordem é obrigatória.',
          'Empenho ordinário, por estimativa e global. Despesa pertence ao exercício do empenho.',
        ],
        codeBlock: `ESTÁGIO      PERGUNTA QUE RESPONDE              DOCUMENTO/ATO TÍPICO
empenho      há dotação e compromisso?          nota de empenho
liquidação   o credor cumpriu e tem direito?    atesto, nota fiscal, conferência
pagamento    recurso entregue ao credor?        ordem bancária
Restos a pagar: empenhado e não pago em 31/12 (processado = liquidado; não processado = não liquidado)`,
      },
      {
        heading: 'Créditos adicionais: suplementar, especial e extraordinário',
        body: `Créditos adicionais são autorizações para despesas não incluídas ou insuficientemente dotadas na LOA (arts. 40 a 46 da Lei 4.320/1964). Suplementar reforça dotação já existente que se mostrou insuficiente. Especial atende despesa para a qual não há dotação específica — programa ou ação nova. Extraordinário atende despesa urgente e imprevista, como calamidade pública, guerra ou comoção interna, aberto por medida provisória no âmbito federal ou decreto do Executivo nas condições constitucionais, com comunicação ao Legislativo.

Suplementares e especiais dependem de autorização legislativa e de fonte de recursos: superávit financeiro do exercício anterior, excesso de arrecadação, anulação parcial ou total de dotações e operações de crédito autorizadas, entre as fontes do art. 43. Crédito suplementar pode ser autorizado na própria LOA dentro de limite, exceção ao princípio da exclusividade. A FCC descreve a situação e pede o tipo: reforço do que existe é suplementar; despesa nova sem dotação é especial; urgência imprevisível é extraordinário. Trocar especial por suplementar quando não há dotação é o erro central.`,
        keyPoints: [
          'Suplementar reforça dotação existente. Especial cria atendimento a despesa sem dotação. Extraordinário é urgência imprevisível.',
          'Fontes: superávit financeiro, excesso de arrecadação, anulação de dotação, operação de crédito autorizada.',
        ],
      },
      {
        heading: 'Restos a pagar e despesas de exercícios anteriores',
        body: `Restos a pagar são despesas empenhadas e não pagas até 31 de dezembro, inscritas para pagamento no exercício seguinte. Processados são os já liquidados — o credor cumpriu, falta só pagar; não processados são os empenhados ainda não liquidados — falta conferir entrega ou prestação. A inscrição de restos a pagar não processados exige cautela fiscal: empenhar no fim do ano sem perspectiva real de execução para "guardar dotação" distorce o resultado e pode violar regras da LRF sobre disponibilidade de caixa para obrigações assumidas no fim do mandato e do exercício.

Despesa de exercício anterior (DEA) é diferente: é obrigação de exercício já encerrado, não empenhada oportunamente ou com empenho cancelado, paga com dotação do exercício corrente após reconhecimento da dívida e processo próprio. Restos a pagar nascem de empenho válido do exercício; DEA reconhece dívida sem empenho válido remanescente. A FCC junta os dois institutos e a data de 31/12: empenhou e não pagou, é restos a pagar (processado se liquidou); não empenhou e deve de ano anterior, é DEA.`,
        keyPoints: [
          'Restos a pagar: empenhado e não pago em 31/12. Processado = liquidado. Não processado = não liquidado.',
          'DEA: dívida de exercício anterior sem empenho válido, paga com dotação atual após reconhecimento.',
        ],
      },
      {
        heading: 'Suprimento de fundos, programação financeira e controle da execução',
        body: `Suprimento de fundos (adiantamento) é a entrega de recursos a servidor designado para despesas de pequeno valor, urgentes ou que não possam aguardar o processo normal de pagamento, com prazo para aplicação e obrigação de prestar contas; não é verba livre nem substitui licitação quando esta é exigível. Seu uso indevido — fracionar compra, pagar despesa previsível e de valor elevado, não prestar contas — gera responsabilização do suprido e de quem concedeu.

A execução orçamentária é acompanhada de programação financeira: cronograma de desembolso compatível com a arrecadação, limites de empenho e movimentação financeira quando a receita não se realiza como previsto, e contingenciamento nas condições da LRF para cumprir metas fiscais, preservadas despesas obrigatórias e ressalvas legais. Controle interno acompanha empenho, liquidação e pagamento; controle externo fiscaliza legalidade, legitimidade e economicidade. Para o fundo previdenciário, a disciplina é a mesma com destinação vinculada: benefício concedido é obrigação; folha conferida é liquidação em sentido amplo; crédito ao beneficiário é pagamento — e cada etapa precisa de lastro documental e disponibilidade financeira.`,
        keyPoints: [
          'Suprimento de fundos: pequeno valor/urgência, servidor designado, prestação de contas obrigatória.',
          'Programação financeira e contingenciamento compatibilizam gasto com arrecadação e metas, sem cortar obrigação legal sem regra.',
        ],
      },
    ],
    glossary: [
      { term: 'Empenho', definition: 'Ato que reserva dotação e cria obrigação de pagamento pendente de condição.', example: 'Nota de empenho para contrato de sistema.' },
      { term: 'Liquidação', definition: 'Verificação do direito do credor pela entrega do bem ou prestação do serviço.', example: 'Atesto de recebimento e conferência da nota fiscal.' },
      { term: 'Crédito suplementar', definition: 'Crédito adicional que reforça dotação existente insuficiente.', example: 'Reforço da dotação de benefícios por aumento de concessões.' },
      { term: 'Restos a pagar processados', definition: 'Despesas empenhadas e liquidadas, não pagas até 31 de dezembro.', example: 'Serviço prestado e atestado em dezembro, pago em janeiro.' },
      { term: 'Suprimento de fundos', definition: 'Adiantamento a servidor para despesa de pequeno valor ou urgente, com prestação de contas.', example: 'Pequena despesa emergencial de manutenção.' },
    ],
    concreteExample: {
      title: 'Material empenhado em dezembro, entregue em janeiro (estilo FCC)',
      scenario: 'Em dezembro, o instituto empenha a compra de equipamentos. O fornecedor entrega e o material é conferido apenas em janeiro do ano seguinte, quando ocorre o pagamento. Pergunta-se: a despesa pertence a qual exercício, houve restos a pagar e de que tipo?',
      resolution: 'Passo 1 — pelo art. 35 da Lei 4.320/1964, a despesa pertence ao exercício do empenho legal, ou seja, ao ano de dezembro. Passo 2 — em 31/12 havia empenho sem liquidação e sem pagamento: inscrição em restos a pagar não processados. Passo 3 — em janeiro, com entrega conferida, ocorre a liquidação e depois o pagamento à conta dos restos a pagar. Se a entrega tivesse sido conferida em dezembro e só faltasse pagar, seriam restos a pagar processados.',
    },
    trap: 'Dizer que empenho é pagamento, pagar sem liquidar, trocar crédito especial por suplementar, confundir restos a pagar com DEA e tratar previsão de receita como caixa disponível.',
    activities: [
      {
        id: 'fix-iprev-afo-execution-1', type: 'quiz',
        prompt: 'A ordem correta dos estágios da despesa pública é:',
        options: [
          'Liquidação, empenho e pagamento.',
          'Pagamento, empenho e liquidação.',
          'Empenho, liquidação e pagamento.',
          'Empenho, pagamento e liquidação.',
        ],
        correctIndex: 2,
        feedback: 'Primeiro empenha-se (reserva dotação e cria obrigação), depois liquida-se (verifica o direito do credor) e só então paga-se. Pagar sem liquidar é irregularidade clássica cobrada pela FCC.',
      },
      {
        id: 'fix-iprev-afo-execution-2', type: 'caso_pratico',
        prompt: 'Surge despesa nova, sem dotação específica na LOA, que precisa ser atendida no exercício com autorização legislativa e fonte de recursos. O crédito adicional cabível é o:',
        options: [
          'Suplementar.',
          'Extraordinário.',
          'De restos a pagar.',
          'Especial.',
        ],
        correctIndex: 3,
        feedback: 'Despesa sem dotação específica pede crédito especial. Suplementar apenas reforça dotação existente; extraordinário é para urgência imprevisível como calamidade; restos a pagar não é crédito adicional.',
      },
      {
        id: 'fix-iprev-afo-execution-3', type: 'quiz',
        prompt: 'Despesa empenhada e liquidada até 31 de dezembro, mas não paga, é inscrita como:',
        options: [
          'Restos a pagar processados.',
          'Restos a pagar não processados.',
          'Despesa de exercício anterior.',
          'Crédito extraordinário.',
        ],
        correctIndex: 0,
        feedback: 'Empenhado + liquidado + não pago em 31/12 = restos a pagar processados. Não processados são os ainda não liquidados; DEA é dívida anterior sem empenho válido remanescente.',
      },
      {
        id: 'fix-iprev-afo-execution-4', type: 'quiz',
        prompt: 'Pelo art. 35 da Lei nº 4.320/1964, pertencem ao exercício financeiro:',
        options: [
          'Receitas previstas e despesas pagas.',
          'Receitas lançadas e despesas liquidadas.',
          'Receitas arrecadadas e despesas legalmente empenhadas.',
          'Apenas receitas recolhidas e despesas pagas.',
        ],
        correctIndex: 2,
        feedback: 'Regime orçamentário misto: caixa para receita (arrecadada no exercício) e competência orçamentária para despesa (empenhada no exercício). Previsão de receita não pertence como realização.',
      },
    ],
  },
  'iprev-afo-controls': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'LRF: responsabilidade fiscal em quatro pilares',
        body: `A Lei Complementar nº 101/2000, Lei de Responsabilidade Fiscal, estabelece normas de finanças públicas para responsabilidade na gestão fiscal, com ação planejada e transparente: prevenir riscos e corrigir desvios que afetem o equilíbrio das contas, mediante metas de resultados entre receitas e despesas e obediência a limites e condições para renúncia de receita, geração de despesa com pessoal, seguridade social, dívida, operações de crédito e inscrição em restos a pagar. Os pilares cobrados são planejamento, transparência, controle e responsabilização.

A LRF não substitui a Lei 4.320/1964: esta organiza orçamento, exercício financeiro, classificações, estágios e demonstrações; aquela impõe metas, limites, condições e sanções à gestão fiscal. A FCC mistura os territórios: RCL, metas fiscais, RREO e RGF são LRF; empenho, restos a pagar e balanços da Lei 4.320 são direito financeiro clássico, ainda que a LRF também discipline restos a pagar e demonstrativos. Saber a casa de cada instituto resolve metade do tópico.`,
        keyPoints: [
          'LRF: planejamento, transparência, controle e responsabilização; metas, limites e condições.',
          'Lei 4.320 organiza orçamento/contabilidade; LRF impõe responsabilidade fiscal. Não troque as casas.',
        ],
        codeBlock: `LEI 4.320/1964 (organiza)          LRF - LC 101/2000 (responsabiliza)
exercício financeiro, art. 35      metas fiscais na LDO, RCL e limites
classificações da despesa          despesa com pessoal, dívida, renúncia
empenho/liquidação/pagamento      RREO, RGF, transparência, sanções
créditos adicionais, balanços      condições p/ criar despesa continuada`,
      },
      {
        heading: 'Receita Corrente Líquida e limites de pessoal e dívida',
        body: `A Receita Corrente Líquida (RCL) é a base de cálculo dos principais limites fiscais: soma das receitas correntes com as deduções legais, apurada em período de doze meses. Sobre ela incidem o limite de despesa total com pessoal — no material do repo, o exemplo do art. 19 é o da União, 50% da RCL; para estados e municípios a LRF fixa percentuais próprios por ente e por Poder/órgão, que devem ser conferidos no texto legal vigente — e limites de endividamento, garantias e operações de crédito definidos em resoluções do Senado Federal e na própria LRF.

Ultrapassado o limite de pessoal, o ente deve eliminar o excesso nos prazos legais, com vedações progressivas: limite de alerta, limite prudencial (que já impõe restrições como vedação a aumento, criação de cargo e contratação, salvo exceções) e limite máximo, cuja superação exige plano de redução e pode gerar sanções institucionais e pessoais. Despesa com pessoal inclui ativos, inativos e pensionistas e encargos, nas definições legais — por isso gestão previdenciária e limite de pessoal conversam: folha de inativos pressiona o limite e exige planejamento conjunto de custeio e de pessoal. Percentual exato de estado/Poder é número de lei: confira o art. 19 e o art. 20 da LRF atualizados, sem confiar em memória de apostila antiga.`,
        keyPoints: [
          'RCL é base dos limites de pessoal, dívida e garantias; apuração em 12 meses com deduções legais.',
          'Alerta → prudencial (restrições) → máximo (redução obrigatória e sanções). Inativos contam na despesa com pessoal.',
        ],
      },
      {
        heading: 'Renúncia de receita e despesa obrigatória continuada',
        body: `A LRF condiciona decisões que pioram o resultado fiscal. Renúncia de receita — anistia, remissão, subsídio, crédito presumido, isenção não geral, alteração de alíquota ou modificação de base que reduza tributo, entre outras hipóteses — exige estimativa do impacto orçamentário-financeiro, demonstração de que foi considerada na estimativa de receita da LOA e não afeta metas fiscais, ou medidas de compensação por aumento de receita. Renunciar sem estimativa e sem compensação é o caso irregular típico.

Despesa obrigatória de caráter continuado é a despesa corrente derivada de lei, medida provisória ou ato normativo que fixe obrigação legal de execução por período superior a dois exercícios — benefícios previdenciários são o exemplo central. Sua criação ou aumento exige estimativa de impacto no exercício e nos dois seguintes, declaração de adequação orçamentária e financeira com LOA e compatibilidade com PPA e LDO, além de compensação por aumento permanente de receita ou redução permanente de despesa quando afetar metas. A FCC descreve criação de benefício ou aumento de despesa permanente sem estimativa/fonte e pede a irregularidade: é descumprimento da LRF e, na seguridade, também da regra da contrapartida constitucional.`,
        keyPoints: [
          'Renúncia de receita: estimativa de impacto + não afetar metas ou compensação.',
          'Despesa continuada (>2 exercícios): impacto em 3 exercícios, adequação à LOA, compatibilidade PPA/LDO e compensação se afetar metas.',
        ],
      },
      {
        heading: 'Transparência: RREO, RGF e controle social',
        body: `A transparência fiscal se materializa em instrumentos de divulgação ampla, inclusive eletrônica: planos, orçamentos e leis de diretrizes; prestações de contas e parecer prévio; Relatório Resumido da Execução Orçamentária (RREO), publicado bimestralmente com balanço orçamentário, demonstrativos de receitas e despesas, resultado primário/nominal, restos a pagar e despesas com educação, saúde e seguridade, entre outros; e Relatório de Gestão Fiscal (RGF), quadrimestral para a maioria dos entes, com despesa com pessoal, dívida, garantias, operações de crédito e disponibilidade de caixa.

RREO olha a execução do orçamento; RGF olha os limites da gestão fiscal. Trocar periodicidade e conteúdo dos dois é distrator frequente. A transparência também inclui audiências públicas na elaboração e discussão de PPA, LDO e LOA e acesso público a informações de execução. Para o RPPS, demonstrativos previdenciários, avaliação atuarial e prestação de contas da unidade gestora integram esse ambiente de controle: segurado e sociedade fiscalizam se contribuição, benefício e patrimônio estão compatíveis.`,
        keyPoints: [
          'RREO: bimestral, execução orçamentária. RGF: quadrimestral (regra), limites fiscais — pessoal, dívida, caixa.',
          'Transparência inclui audiência pública e acesso eletrônico à execução.',
        ],
        codeBlock: `RELATÓRIO  PERIODICIDADE (regra)  PERGUNTA QUE RESPONDE
RREO       bimestral              como o orçamento está sendo executado?
RGF        quadrimestral          os limites fiscais estão sendo cumpridos?
(pessoal, dívida, garantias, caixa)`,
      },
      {
        heading: 'Fiscalização de despesas: interno, externo e sanções fiscais',
        body: `A fiscalização das despesas combina controle interno de cada Poder — que avalia cumprimento de metas, legalidade e resultados, apoia o controle externo e deve dar ciência de irregularidades ao Tribunal de Contas — e controle externo do Legislativo com auxílio do Tribunal de Contas, que aprecia contas, fiscaliza aplicação de recursos, julga contas de administradores e pode aplicar sanções e determinar correção de ilegalidades. Licitação e contrato fiscalizados, empenho com dotação, liquidação com atesto e pagamento com disponibilidade são a cadeia mínima de uma despesa regular.

Descumprir a LRF gera sanções institucionais, como impedimento para receber transferências voluntárias, contratar operações de crédito e obter garantia, além de responsabilização pessoal do gestor nas esferas administrativa, civil e penal conforme a conduta. No fim de mandato, a LRF veda assumir obrigação de despesa que não possa ser cumprida integralmente no mandato ou que deixe parcelas sem disponibilidade de caixa, e restringe aumento de despesa com pessoal e operações de crédito em períodos pré-eleitorais nas condições legais. A questão de caso costuma juntar fim de mandato, restos a pagar sem caixa e aumento de pessoal: os três são sinais de gestão fiscal irresponsável que a lei quer impedir.`,
        keyPoints: [
          'Controle interno avalia e alerta; externo (Legislativo + Tribunal de Contas) aprecia contas e sanciona.',
          'Fim de mandato: vedada obrigação sem caixa para cumprir; sanções institucionais e pessoais por descumprir a LRF.',
        ],
      },
    ],
    glossary: [
      { term: 'RCL', definition: 'Receita Corrente Líquida, base de cálculo de limites fiscais, apurada em 12 meses com deduções legais.', example: 'Limite de despesa total com pessoal.' },
      { term: 'Renúncia de receita', definition: 'Benefício fiscal que reduz arrecadação, condicionado a estimativa e compensação/metas.', example: 'Isenção tributária não geral sem estudo de impacto é irregular.' },
      { term: 'Despesa obrigatória continuada', definition: 'Despesa corrente legal com obrigação por mais de dois exercícios.', example: 'Benefício previdenciário criado por lei.' },
      { term: 'RREO', definition: 'Relatório Resumido da Execução Orçamentária, bimestral.', example: 'Receitas, despesas e resultado da execução.' },
      { term: 'RGF', definition: 'Relatório de Gestão Fiscal, em regra quadrimestral, sobre limites fiscais.', example: 'Despesa com pessoal e dívida em relação à RCL.' },
    ],
    concreteExample: {
      title: 'Isenção sem estudo e benefício sem fonte (estilo FCC)',
      scenario: 'Gestor propõe: (I) conceder isenção tributária ampla sem estimativa de impacto nem compensação; (II) criar benefício previdenciário permanente sem estimativa nos três exercícios nem fonte de custeio, alegando que "o orçamento do ano comporta". Avalie as propostas à luz da LRF e da Constituição.',
      resolution: 'Passo 1 — isenção é renúncia de receita: exige estimativa do impacto orçamentário-financeiro e demonstração de compatibilidade com metas ou compensação; sem isso, irregular. Passo 2 — benefício permanente é despesa obrigatória continuada: exige impacto no exercício e nos dois seguintes, adequação à LOA, compatibilidade com PPA/LDO e compensação se afetar metas. Passo 3 — na seguridade, soma-se a regra da contrapartida (art. 195, § 5º): sem fonte de custeio total, não se cria nem majora benefício. Caber no caixa do ano não basta.',
    },
    trap: 'Trocar LRF com Lei 4.320, confundir RREO com RGF, tratar renúncia e despesa continuada como atos livres de condições e esquecer que inativos pressionam o limite de pessoal.',
    activities: [
      {
        id: 'fix-iprev-afo-controls-1', type: 'quiz',
        prompt: 'A base de cálculo do limite de despesa total com pessoal na LRF é:',
        options: [
          'Receita total do exercício.',
          'Superávit financeiro.',
          'Receita Corrente Líquida.',
          'Dotação da LOA para pessoal.',
        ],
        correctIndex: 2,
        feedback: 'Pessoal, dívida e garantias são limitados em proporção da Receita Corrente Líquida, apurada em doze meses com deduções legais. Dotação orçamentária não é base de limite fiscal.',
      },
      {
        id: 'fix-iprev-afo-controls-2', type: 'quiz',
        prompt: 'O Relatório de Gestão Fiscal (RGF) tem por foco principal:',
        options: [
          'A execução bimestral de receitas e despesas.',
          'Os limites fiscais: pessoal, dívida, garantias e disponibilidade de caixa.',
          'A avaliação atuarial do RPPS.',
          'O julgamento de contas pelo Tribunal de Contas.',
        ],
        correctIndex: 1,
        feedback: 'RGF, em regra quadrimestral, demonstra cumprimento de limites fiscais. Execução orçamentária bimestral é o RREO; avaliação atuarial é estudo previdenciário; julgamento de contas é ato do controle externo.',
      },
      {
        id: 'fix-iprev-afo-controls-3', type: 'caso_pratico',
        prompt: 'Criação de despesa obrigatória de caráter continuado exige, pela LRF:',
        options: [
          'Apenas dotação no exercício de criação.',
          'Autorização do Tribunal de Contas prévia em todos os casos.',
          'Nenhuma condição, se houver caixa no ano.',
          'Estimativa de impacto no exercício e nos dois seguintes e adequação orçamentária.',
        ],
        correctIndex: 3,
        feedback: 'Despesa continuada obriga por mais de dois exercícios: a LRF exige impacto em três exercícios, declaração de adequação com a LOA e compatibilidade com PPA/LDO, com compensação quando afetar metas.',
      },
      {
        id: 'fix-iprev-afo-controls-4', type: 'quiz',
        prompt: 'Assinale o instituto típico da Lei nº 4.320/1964, e não criação da LRF:',
        options: [
          'Metas fiscais na LDO.',
          'Estágios da despesa: empenho, liquidação e pagamento.',
          'Limite prudencial de pessoal.',
          'Relatório de Gestão Fiscal.',
        ],
        correctIndex: 1,
        feedback: 'Empenho, liquidação e pagamento são da Lei 4.320/1964. Metas fiscais, limite prudencial e RGF são instrumentos da LRF. Separar as casas das duas leis é o método do tópico.',
      },
    ],
  },
  'iprev-fin-financial': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Administração financeira: planejar, captar, alocar, controlar',
        body: `Administração financeira é a gestão dos recursos financeiros para cumprir objetivos com liquidez, segurança e eficiência: planejar necessidades e fontes, captar recursos nas condições adequadas, alocar em atividades e investimentos e controlar resultados e desvios. No setor público, ela opera dentro de limites que a empresa privada não tem: receita depende de lei tributária e de contribuições, despesa depende de autorização orçamentária, endividamento depende de limites fiscais e aplicação de recursos públicos segue normas de segurança e destinação vinculada.

As decisões financeiras clássicas são investimento (onde aplicar), financiamento (de onde vem o recurso) e, no setor público, alocação orçamentária e gestão de caixa e da dívida. O objetivo não é lucro, mas sustentabilidade: pagar benefícios e fornecedores no prazo, manter reservas do fundo previdenciário, evitar custo desnecessário de endividamento e preservar patrimônio público. A FCC cobra conceitos com cenário de repartição: dotação autorizada sem arrecadação, receita prevista tratada como caixa e aplicação arriscada de recurso vinculado são os erros a reconhecer.`,
        keyPoints: [
          'Planejar, captar, alocar e controlar recursos com liquidez e segurança.',
          'No setor público: receita por lei, despesa por orçamento, dívida por limite fiscal, recurso vinculado por destinação.',
        ],
        codeBlock: `PREVISÃO (LOA estima receita)  !=  ARRECADAÇÃO (recurso entrou)
AUTORIZAÇÃO (dotação na LOA)   !=  DISPONIBILIDADE (caixa para pagar)
EMPENHO (compromisso)          !=  PAGAMENTO (saída de caixa)
RESULTADO do período           !=  LIQUIDEZ (capacidade de pagar no prazo)`,
      },
      {
        heading: 'Orçamento financeiro × fluxo de caixa: plano × movimento no tempo',
        body: `Orçamento é o plano quantificado de receitas e despesas para um período: quanto se espera arrecadar e quanto se está autorizado a gastar, por natureza e finalidade. Fluxo de caixa é a projeção ou registro do movimento temporal das entradas e saídas efetivas: quando o dinheiro entra, quando sai e qual saldo resulta em cada data. Um orçamento anual equilibrado pode esconder meses de caixa negativo se as receitas se concentram no fim do ano e as despesas vencem todo mês — folha de benefícios, por exemplo, vence mensalmente, enquanto certas receitas são sazonais.

O fluxo de caixa projetado permite antecipar escassez (programar desembolso, priorizar obrigações, buscar fonte legal de cobertura) e sobra temporária (aplicar com segurança e liquidez, respeitada a destinação). Seus componentes são saldo inicial, entradas previstas, saídas previstas e saldo final de cada período, com análise de desvios entre projetado e realizado. No controle financeiro, comparar previsto × realizado e explicar o desvio — arrecadação menor, despesa antecipada, atraso de repasse — é mais importante do que apenas constatar saldo. A FCC apresenta tabela simples de três meses e pede o mês de aperto: some saldo inicial e entradas, subtraia saídas, carregue o saldo — sem misturar dotação autorizada com entrada de caixa.`,
        keyPoints: [
          'Orçamento planeja o período; fluxo de caixa mostra quando entra, quando sai e o saldo em cada data.',
          'Saldo do mês = saldo inicial + entradas − saídas. Dotação não é entrada de caixa.',
        ],
        codeBlock: `FLUXO DE CAIXA (exemplo didático, R$ mil)
              JAN     FEV     MAR
saldo inicial  50      20      -10  <- alerta: programar desembolso/fonte legal
entradas      100     100     160
saídas        130     130     130
saldo final    20     -10      20
Orçamento do trimestre equilibrado, mas fevereiro sem liquidez.`,
      },
      {
        heading: 'Liquidez, capital de giro e programação de pagamentos',
        body: `Liquidez é a capacidade de honrar compromissos no vencimento com recursos disponíveis ou realizáveis no curto prazo. Capital de giro, no sentido operacional, é o recurso necessário para sustentar o ciclo entre pagar despesas e receber receitas: quanto maior o descasamento de prazos, maior a necessidade de reserva de caixa. No fundo previdenciário, liquidez tem função específica: benefícios vencem todo mês e não podem esperar o resgate de aplicação ilíquida ou a venda forçada de ativo com perda.

Programação de pagamentos ordena obrigações por vencimento, natureza e prioridade legal, compatibilizando cronograma de desembolso com arrecadação e disponibilidade. Despesa empenhada e liquidada com vencimento próximo tem prioridade de caixa sobre despesa ainda não exigível; benefício concedido é obrigação continuada que entra na programação mensal. Atraso sistemático gera encargos, judicialização e dano ao beneficiário. A questão prática da FCC costuma dar saldos e vencimentos e perguntar a conduta: reconhecer falta de liquidez, reprogramar o que é reprogramável dentro da lei e buscar cobertura legal — nunca pagar sem liquidação, sem dotação ou com recurso vinculado a outra finalidade.`,
        keyPoints: [
          'Liquidez paga no prazo; resultado positivo no papel não paga folha sem caixa.',
          'Fundo previdenciário precisa de liquidez mensal para benefícios, sem venda forçada de ativo.',
        ],
      },
      {
        heading: 'Planejamento e controle financeiro no ciclo público',
        body: `Planejar financeiramente é antecipar: estimar receitas com realismo, projetar despesas obrigatórias e discricionárias, simular cenários de arrecadação menor ou de aumento de concessões de benefício e definir prioridades e contingências. Controlar é acompanhar execução orçamentária e financeira, comparar com o plano, identificar desvio e corrigir rota — contingenciar despesa discricionária, reprogramar desembolso, reforçar arrecadação dentro da lei ou propor crédito adicional com fonte, conforme o caso.

Indicadores simples ajudam: percentual de receita realizada sobre a prevista, despesa empenhada/liquidada/paga sobre a dotação, saldo de caixa em meses de folha de benefícios, restos a pagar sobre a receita. Indicador sem interpretação não decide: arrecadação em 60% do previsto no meio do ano exige rever projeção e gasto, não apenas registrar o número. No RPPS, planejamento financeiro e atuarial se encontram: fluxo de caixa mensal garante o pagamento; avaliação atuarial garante que o pagamento continue possível por décadas. Confundir os horizontes — tratar sobra de caixa como folga para aumentar benefício sem fonte — viola equilíbrio atuarial e regra da contrapartida.`,
        keyPoints: [
          'Planejar antecipa cenários; controlar compara previsto × realizado e corrige rota.',
          'Caixa mensal e equilíbrio atuarial são horizontes distintos que precisam conversar.',
        ],
      },
      {
        heading: 'Risco, retorno e segurança na aplicação de recursos públicos',
        body: `Toda aplicação financeira envolve relação entre risco, retorno e liquidez: maior retorno esperado costuma exigir maior risco ou menor liquidez. Com recurso público, e especialmente com fundo previdenciário, a ordem de prioridades é segurança e liquidez para cumprir obrigações, depois rentabilidade compatível com a meta atuarial, sempre dentro das normas de investimento aplicáveis aos RPPS e com diversificação e gestão de riscos. Concentrar recursos em ativo arriscado ou ilíquido para "ganhar mais" compromete benefício futuro e gera responsabilização.

Também é erro o extremo oposto: deixar recurso relevante parado sem aplicação permitida, perdendo rentabilidade necessária ao plano de custeio e corroendo reserva pela inflação. O equilíbrio é política de investimentos aprovada, limites por segmento, acompanhamento de desempenho contra meta, registro e transparência. Na prova conceitual, alternativa correta é a que combina segurança, diversificação, liquidez e meta atuarial; distratores prometem retorno alto sem risco, tratam fundo como caixa livre ou ignoram vencimento mensal dos benefícios.`,
        keyPoints: [
          'Recurso público/RPPS: segurança e liquidez primeiro, rentabilidade com meta atuarial e diversificação.',
          'Retorno alto sem risco não existe; recurso parado também corrói reserva.',
        ],
      },
    ],
    glossary: [
      { term: 'Fluxo de caixa', definition: 'Projeção/registro temporal de entradas, saídas e saldos.', example: 'Saldo projetado de cada mês da folha de benefícios.' },
      { term: 'Liquidez', definition: 'Capacidade de pagar compromissos no vencimento com recursos disponíveis.', example: 'Caixa suficiente para a folha do mês.' },
      { term: 'Capital de giro', definition: 'Recurso que sustenta o ciclo entre pagar despesas e receber receitas.', example: 'Reserva para descasamento entre contribuição e benefício.' },
      { term: 'Contingenciamento', definition: 'Limitação programada de empenho/desembolso para compatibilizar gasto com arrecadação e metas.', example: 'Reprogramar despesa discricionária quando a receita frustra.' },
      { term: 'Meta atuarial', definition: 'Rentabilidade esperada dos investimentos necessária ao plano de custeio do RPPS.', example: 'Parâmetro para avaliar desempenho da carteira do fundo.' },
    ],
    concreteExample: {
      title: 'Orçamento equilibrado, fevereiro sem caixa (estilo FCC)',
      scenario: 'Unidade projeta trimestre com entradas totais iguais às saídas totais. Saldo inicial de janeiro: R$ 50 mil. Entradas mensais: janeiro R$ 100 mil, fevereiro R$ 100 mil, março R$ 160 mil. Saídas mensais: R$ 130 mil em cada mês, incluindo folha de benefícios. O gestor afirma que não há problema, pois o trimestre fecha equilibrado.',
      resolution: 'Passo 1 — monte o fluxo: janeiro fecha com 50 + 100 − 130 = R$ 20 mil. Passo 2 — fevereiro fecha com 20 + 100 − 130 = −R$ 10 mil: falta liquidez no mês, embora março recupere com 160 de entrada. Passo 3 — orçamento equilibrado no trimestre não garante caixa em cada vencimento; é preciso programar desembolso reprogramável, antecipar fonte legal ou ajustar cronograma dentro das regras, preservando a folha de benefícios. A afirmação do gestor confunde resultado do período com liquidez.',
    },
    trap: 'Confundir previsão com arrecadação, dotação com disponibilidade, resultado com liquidez e prometer retorno alto sem risco para recurso vinculado.',
    activities: [
      {
        id: 'fix-iprev-fin-financial-1', type: 'caso_pratico',
        prompt: 'Saldo inicial de R$ 30 mil, entradas de R$ 90 mil e saídas de R$ 130 mil no mês. O saldo final e a leitura correta são:',
        options: [
          'R$ 10 mil positivos; há liquidez folgada.',
          'R$ 50 mil positivos; basta a dotação autorizada.',
          'Zero; entradas e saídas se compensam automaticamente.',
          'R$ 10 mil negativos; falta liquidez no mês e é preciso programar cobertura legal.',
        ],
        correctIndex: 3,
        feedback: 'Saldo final = 30 + 90 − 130 = −R$ 10 mil. Há falta de liquidez no vencimento, ainda que o orçamento do período possa estar equilibrado. Dotação autorizada não é entrada de caixa.',
      },
      {
        id: 'fix-iprev-fin-financial-2', type: 'quiz',
        prompt: 'A diferença entre orçamento e fluxo de caixa é que:',
        options: [
          'Orçamento planeja receitas/despesas do período; fluxo mostra entradas, saídas e saldos no tempo.',
          'Orçamento registra só saídas; fluxo, só entradas.',
          'Fluxo de caixa substitui a autorização orçamentária.',
          'Orçamento é diário; fluxo é quadrienal.',
        ],
        correctIndex: 0,
        feedback: 'Orçamento é o plano quantificado do período; fluxo de caixa acompanha o movimento temporal e o saldo em cada data. Um não substitui o outro: gastar exige dotação e caixa.',
      },
      {
        id: 'fix-iprev-fin-financial-3', type: 'quiz',
        prompt: 'Na aplicação de recursos de fundo previdenciário, a prioridade correta é:',
        options: [
          'Maior retorno possível, ainda que com risco e iliquidez.',
          'Manter tudo em caixa, sem qualquer aplicação permitida.',
          'Segurança e liquidez para benefícios, com diversificação e rentabilidade compatível com a meta atuarial.',
          'Usar o fundo como caixa livre do ente em emergências administrativas.',
        ],
        correctIndex: 2,
        feedback: 'Recurso vinculado a benefícios exige segurança, liquidez mensal, diversificação e busca da meta atuarial dentro das normas. Retorno sem risco não existe e desvio de finalidade é vedado.',
      },
      {
        id: 'fix-iprev-fin-financial-4', type: 'quiz',
        prompt: 'Receita prevista na LOA, mas ainda não arrecadada, significa:',
        options: [
          'Estimativa de ingresso; só financia pagamento após arrecadação e disponibilidade.',
          'Caixa disponível para pagamento imediato.',
          'Dotação adicional automática de despesa.',
          'Superávit financeiro do exercício.',
        ],
        correctIndex: 0,
        feedback: 'Previsão é estimativa. Pagamento exige despesa autorizada, empenhada, liquidada e disponibilidade financeira proveniente de arrecadação efetiva e saldos. Superávit financeiro é apurado no balanço patrimonial.',
      },
    ],
  },
  'iprev-fin-statements': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Receita, despesa e o regime de competência patrimonial',
        body: `Em contabilidade, receita (variação patrimonial aumentativa, VPA) é o ingresso ou ganho que aumenta o patrimônio líquido sem ser aporte de proprietários; despesa (variação patrimonial diminutiva, VPD) é o consumo de bens e serviços ou a perda que reduz o patrimônio líquido. O reconhecimento patrimonial segue o regime de competência: registra-se o fato quando ocorre, independentemente de recebimento ou pagamento. Vendeu ou prestou serviço e nasceu o direito de receber, há receita e crédito a receber; consumiu material ou usou serviço, há despesa, ainda que o pagamento seja depois.

Isso convive com o regime orçamentário da Lei 4.320/1964 (receita arrecadada, despesa empenhada) porque são olhares diferentes: orçamento controla autorização e execução; contabilidade patrimonial mede variação do patrimônio. A FCC cobra a operação e pede a classificação: pagamento de dívida antiga reduz caixa e passivo, sem gerar despesa nova; compra de material para estoque troca caixa por ativo, sem despesa imediata; consumo do material gera despesa/custo. Quem classifica toda saída de caixa como despesa e toda entrada como receita erra a base da contabilidade.`,
        keyPoints: [
          'Competência patrimonial: reconhece quando ocorre, não quando paga/recebe.',
          'Pagar dívida antiga não é despesa nova; comprar estoque não é despesa até consumir.',
        ],
        codeBlock: `OPERAÇÃO                         CAIXA    PATRIMÔNIO              É DESPESA/RECEITA?
compra material p/ estoque       sai      ativo estoque aumenta   não, até consumir
consumo do material              -        ativo cai               sim: custo/despesa
pagamento de fornecedor antigo   sai      passivo cai             não: baixa de obrigação
contribuição recebida do segurado entra   receita do regime       sim: VPA/receita`,
      },
      {
        heading: 'Custo, despesa, gasto, investimento e perda: o vocabulário exato',
        body: `Gasto é o termo genérico: sacrifício financeiro para obter bem ou serviço. Investimento é gasto ativado, que gerará benefício futuro (equipamento, estoque, sistema). Custo é o gasto consumido diretamente na produção de bem ou prestação de serviço — material aplicado, mão de obra direta da atividade-fim. Despesa é o consumo voltado à administração, comercialização ou manutenção da estrutura, reconhecido no período. Perda é consumo anormal e involuntário, como material estragado por enchente ou crédito incobrável reconhecido.

Custos se classificam por apropriação em diretos (identificáveis ao produto/serviço sem rateio) e indiretos (exigem rateio, como supervisão e energia comum), e por comportamento em fixos (não variam com o volume dentro de faixa relevante, como aluguel) e variáveis (variam com o volume, como material consumido por atendimento). Custo unitário cai com volume quando há custo fixo diluído — economia de escala — até limites de capacidade. Em unidade previdenciária, custo por processo analisado ou por benefício mantido ajuda a avaliar eficiência, desde que qualidade e legalidade não sejam sacrificadas por número bonito. A FCC dá a lista de gastos e pede a classificação: identifique primeiro se foi ativado ou consumido, depois se é direto/indireto e fixo/variável.`,
        keyPoints: [
          'Gasto genérico; investimento ativa; custo é da atividade-fim; despesa é do período/estrutura; perda é anormal.',
          'Direto sem rateio × indireto com rateio. Fixo por período × variável por volume.',
        ],
      },
      {
        heading: 'Resultado: superávit, déficit e o que ele não diz sozinho',
        body: `Resultado do período é a diferença entre receitas/VPA e despesas/VPD reconhecidas por competência: positivo é superávit (no setor público) ou lucro (na empresa); negativo é déficit ou prejuízo. No orçamento, resultado orçamentário compara receita arrecadada e despesa empenhada do exercício; resultado primário exclui receitas e despesas financeiras para medir esforço fiscal; resultado nominal inclui juros. São resultados diferentes com perguntas diferentes — trocar os nomes é distrator permanente.

Resultado positivo não significa caixa sobrando, porque receita pode estar a receber e despesa pode ter sido paga antecipadamente; resultado negativo não significa insolvência imediata, porque pode haver reservas e patrimônio. Por isso demonstração de resultado se lê com balanço patrimonial e fluxo de caixa. Em RPPS, superávit financeiro de um ano não prova equilíbrio atuarial, e déficit orçamentário de um ano não prova, sozinho, inviabilidade do regime: é preciso olhar patrimônio, reservas, premissas e projeções. A questão bem feita dá os três demonstrativos e pede a conclusão que respeita cada um.`,
        keyPoints: [
          'Resultado patrimonial: VPA − VPD por competência. Orçamentário: arrecadada − empenhada. Primário exclui financeiro; nominal inclui juros.',
          'Resultado não é caixa; leia com balanço e fluxo de caixa.',
        ],
      },
      {
        heading: 'Ponto de equilíbrio e margem: a conta que cai',
        body: `Margem de contribuição unitária é preço (ou receita unitária) menos custos e despesas variáveis unitários: quanto cada unidade contribui para cobrir custos fixos e gerar resultado. Ponto de equilíbrio é o volume em que receita total iguala custo total: custos fixos divididos pela margem de contribuição unitária. Abaixo dele, prejuízo/déficit; acima, superávit/lucro, mantidas as premissas de preço e custos.

Exemplo didático: custo fixo de R$ 100 mil, receita unitária de R$ 50 e custo variável unitário de R$ 30 geram margem de R$ 20 e ponto de equilíbrio de 5.000 unidades (100.000 ÷ 20). Se o custo variável subir para R$ 40, a margem cai para R$ 10 e o equilíbrio dobra para 10.000 unidades. No serviço público, a lógica ajuda a dimensionar estrutura e custo por atendimento, ainda que a "receita unitária" seja orçamento ou contribuição média e o objetivo não seja lucro. A FCC cobra a fórmula com números redondos: identifique fixo, variável unitário e receita unitária antes de calcular; somar fixo com variável total sem separar é o erro de montagem.`,
        keyPoints: [
          'Margem unitária = receita unitária − variável unitário. Equilíbrio = fixos ÷ margem unitária.',
          'Variável maior → margem menor → ponto de equilíbrio maior.',
        ],
        codeBlock: `PONTO DE EQUILÍBRIO
margem de contribuição unitária = receita unitária - custo/despesa variável unitário
ponto de equilíbrio (unidades)  = custos fixos totais / margem unitária
Ex.: fixos 100.000; receita 50; variável 30 -> margem 20 -> equilíbrio 5.000 un.`,
      },
      {
        heading: 'Receitas e despesas públicas por natureza econômica',
        body: `Na classificação orçamentária, receitas correntes financiam despesas correntes e incluem tributárias, de contribuições, patrimoniais, agropecuárias, industriais, de serviços, transferências correntes e outras; receitas de capital incluem operações de crédito, alienação de bens, amortização de empréstimos concedidos e transferências de capital. Despesas correntes mantêm o funcionamento (pessoal, juros, custeio, transferências correntes, incluindo benefícios previdenciários como despesa corrente de seguridade); despesas de capital formam ou adquirem ativo e reduzem dívida (investimentos, inversões financeiras e amortização da dívida).

A regra de ouro constitucional limita operações de crédito ao montante das despesas de capital, salvo autorização legislativa qualificada com finalidade precisa: não se endivida para pagar custeio corrente como regra. Benefício previdenciário é despesa corrente obrigatória, financiada por contribuições correntes e aportes previstos — não por operação de crédito disfarçada. Classificar alienação de bem como receita corrente ou amortização de dívida como despesa corrente são trocas que a FCC faz em lista: pergunte se o item mantém funcionamento (corrente) ou forma ativo/reduz passivo de capital (capital).`,
        keyPoints: [
          'Corrente mantém funcionamento; capital forma ativo ou amortiza dívida. Benefício previdenciário é despesa corrente.',
          'Regra de ouro: crédito limitado a despesa de capital, salvo exceção constitucional qualificada.',
        ],
      },
    ],
    glossary: [
      { term: 'Custo', definition: 'Gasto consumido diretamente na produção ou prestação do serviço.', example: 'Material aplicado no atendimento.' },
      { term: 'Despesa', definition: 'Consumo de bens/serviços reconhecido no período, reduzindo patrimônio líquido.', example: 'Serviço administrativo utilizado no mês.' },
      { term: 'Margem de contribuição', definition: 'Receita unitária menos custos/despesas variáveis unitários.', example: 'R$ 50 − R$ 30 = R$ 20 por unidade.' },
      { term: 'Ponto de equilíbrio', definition: 'Volume em que receita total iguala custo total.', example: 'Fixos de R$ 100 mil ÷ margem de R$ 20 = 5.000 unidades.' },
      { term: 'Resultado primário', definition: 'Resultado fiscal sem receitas e despesas financeiras/juros.', example: 'Mede esforço fiscal antes do custo da dívida.' },
    ],
    concreteExample: {
      title: 'Estoque, dívida antiga e consumo (estilo FCC)',
      scenario: 'No mês, a unidade: (I) compra material por R$ 10 mil e guarda em estoque; (II) consome R$ 4 mil desse material no atendimento; (III) paga R$ 6 mil a fornecedor de serviço prestado e reconhecido no mês anterior. Pergunta-se a despesa/custo do mês e o efeito em caixa.',
      resolution: 'Passo 1 — compra para estoque é investimento/ativo: sai caixa, entra estoque, sem despesa imediata. Passo 2 — consumo de R$ 4 mil é custo/despesa do período por competência, ainda que sem saída de caixa no ato do consumo. Passo 3 — pagamento de R$ 6 mil baixa passivo reconhecido antes: sai caixa, sem despesa nova. Portanto, custo/despesa do mês é R$ 4 mil; saída de caixa do mês é R$ 16 mil. Confundir os dois números é o erro que a questão mede.',
    },
    trap: 'Classificar toda saída de caixa como despesa e toda entrada como receita, trocar resultado primário com nominal e montar ponto de equilíbrio sem separar fixo de variável unitário.',
    activities: [
      {
        id: 'fix-iprev-fin-statements-1', type: 'caso_pratico',
        prompt: 'Custos fixos de R$ 120 mil, receita unitária de R$ 80 e custo variável unitário de R$ 50. O ponto de equilíbrio é:',
        options: [
          '4.000 unidades.',
          '1.500 unidades.',
          '2.400 unidades.',
          '6.000 unidades.',
        ],
        correctIndex: 0,
        feedback: 'Margem unitária = 80 − 50 = R$ 30. Ponto de equilíbrio = 120.000 ÷ 30 = 4.000 unidades. Dividir fixo pela receita ou pelo variável isolado monta a conta errada.',
      },
      {
        id: 'fix-iprev-fin-statements-2', type: 'quiz',
        prompt: 'O pagamento de dívida reconhecida em período anterior, no momento do pagamento:',
        options: [
          'Gera despesa nova do período.',
          'Aumenta o patrimônio líquido.',
          'Reduz caixa e passivo, sem gerar despesa nova.',
          'É receita de capital.',
        ],
        correctIndex: 2,
        feedback: 'A despesa foi reconhecida por competência quando o serviço foi usado e a obrigação nasceu. Pagar depois baixa caixa e passivo, sem nova despesa e sem aumentar patrimônio líquido.',
      },
      {
        id: 'fix-iprev-fin-statements-3', type: 'quiz',
        prompt: 'Custo que não varia com o volume de atendimentos, dentro de faixa relevante, é classificado como:',
        options: [
          'Variável e direto.',
          'Perda anormal.',
          'Investimento.',
          'Fixo.',
        ],
        correctIndex: 3,
        feedback: 'Fixo é o custo do período, como aluguel, que não acompanha o volume na faixa relevante. Variável acompanha o volume; direto/indireto trata de apropriação, não de comportamento.',
      },
      {
        id: 'fix-iprev-fin-statements-4', type: 'quiz',
        prompt: 'Benefício previdenciário pago mensalmente classifica-se, por natureza econômica, como:',
        options: [
          'Despesa de capital, investimento.',
          'Despesa corrente.',
          'Inversão financeira.',
          'Amortização da dívida.',
        ],
        correctIndex: 1,
        feedback: 'Benefício é despesa corrente obrigatória da seguridade, que mantém proteção de renda e não forma ativo. Investimento, inversão e amortização são despesas de capital.',
      },
    ],
  },
  'iprev-fin-assets': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Patrimônio: bens, direitos e obrigações',
        body: `Patrimônio é o conjunto de bens, direitos e obrigações de uma entidade. Bens são coisas com valor econômico sob seu controle (imóveis, equipamentos, estoques, caixa); direitos são créditos a receber (contribuições a receber, valores a recuperar); obrigações são dívidas e compromissos exigíveis (fornecedores, folha a pagar, benefícios a pagar, empréstimos). Bens e direitos formam o ativo; obrigações formam o passivo; a diferença é o patrimônio líquido — no setor público, patrimônio público líquido, sem capital social dividido em ações como na empresa privada.

A equação fundamental é ativo = passivo + patrimônio líquido. Se o ativo é R$ 500 mil e o passivo é R$ 320 mil, o patrimônio líquido é R$ 180 mil. Patrimônio não é só dinheiro: entidade pode ter patrimônio líquido positivo e caixa apertado, se o ativo estiver em imóveis e créditos de longo prazo; e pode ter caixa alto com patrimônio frágil, se as obrigações futuras forem maiores. Em RPPS, a leitura patrimonial precisa incluir reservas e compromissos com benefícios: patrimônio do fundo sem considerar obrigação atuarial conta só metade da história.`,
        keyPoints: [
          'Ativo (bens + direitos) = passivo (obrigações) + patrimônio líquido.',
          'Patrimônio positivo não garante caixa; caixa alto não garante solvência de longo prazo.',
        ],
        codeBlock: `BALANÇO PATRIMONIAL (foto em uma data)
ATIVO                          PASSIVO + PATRIMÔNIO LÍQUIDO
caixa e aplicações             fornecedores e folha a pagar
créditos a receber             benefícios/obrigacões a pagar
estoques, imóveis, equipamentos empréstimos
                               patrimônio líquido = ativo - passivo`,
      },
      {
        heading: 'Ativo e passivo: circulante, não circulante e exigibilidade',
        body: `Ativo circulante reúne recursos realizáveis no curto prazo, em regra até o fim do exercício seguinte: caixa, aplicações de liquidez imediata, créditos de curto prazo e estoques. Ativo não circulante reúne realizável a longo prazo, investimentos, imobilizado (bens de uso duradouro, sujeitos a depreciação) e intangível (sistemas, direitos sem substância física). Passivo circulante reúne obrigações vencíveis no curto prazo; passivo não circulante, as de longo prazo. A classificação por prazo permite avaliar liquidez e solvência: quanto do ativo de curto prazo cobre o passivo de curto prazo.

Depreciação é a alocação sistemática do custo de bem do imobilizado ao longo de sua vida útil, reconhecendo desgaste e obsolescência como despesa/VPD sem saída de caixa. Amortização faz o mesmo com intangível de vida definida; exaustão, com recursos naturais. Provisão reconhece obrigação provável de valor ou prazo incerto, como demandas judiciais prováveis. A FCC classifica contas em lista: caixa e estoque são ativo circulante; imóvel de uso é imobilizado; fornecedor a pagar em 30 dias é passivo circulante; empréstimo de longo prazo é não circulante. Trocar prazo ou natureza da conta é o distrator.`,
        keyPoints: [
          'Circulante = curto prazo; não circulante = longo prazo/imobilizado/intangível.',
          'Depreciação/amortização reconhecem desgaste sem saída de caixa no período.',
        ],
      },
      {
        heading: 'Demonstrações do setor público: cada uma responde a uma pergunta',
        body: `As demonstrações contábeis aplicadas ao setor público (DCASP) incluem: Balanço Orçamentário (receitas previstas/arrecadadas e despesas fixadas/empenhadas/liquidadas/pagas do exercício); Balanço Financeiro (ingressos e dispêndios financeiros, incluindo transferências e saldos de caixa); Balanço Patrimonial (ativo, passivo e patrimônio líquido em uma data, com quadro de ativos/passivos financeiros e permanentes e superávit financeiro); Demonstração das Variações Patrimoniais, DVP (VPA e VPD do período, resultado patrimonial); Demonstração dos Fluxos de Caixa, DFC (entradas e saídas de caixa por atividades operacionais, de investimento e de financiamento); Demonstração das Mutações do Patrimônio Líquido quando aplicável; e notas explicativas, parte integrante que detalha critérios e itens relevantes.

O método é casar pergunta e demonstrativo. "Quanto a entidade tem e deve hoje?" Balanço Patrimonial. "O patrimônio aumentou ou diminuiu no período e por quê?" DVP. "De onde veio e para onde foi o caixa?" DFC. "O orçamento foi executado como autorizado?" Balanço Orçamentário. "Quais foram ingressos e dispêndios financeiros e o saldo de caixa?" Balanço Financeiro. A FCC descreve a informação e pede o demonstrativo, ou nomeia o demonstrativo com conteúdo de outro. Notas explicativas não são enfeite: sem elas, número de balanço pode esconder critério, contingência e mudança de estimativa.`,
        keyPoints: [
          'BP = posição em data. DVP = variação do período. DFC = movimento de caixa. BO = execução do orçamento. BF = ingressos/dispêndios financeiros.',
          'Notas explicativas integram as demonstrações e revelam critérios e contingências.',
        ],
        codeBlock: `DEMONSTRATIVO  PERGUNTA QUE RESPONDE
Balanço Orçamentário  receita/despesa orçamentária executada como autorizada?
Balanço Financeiro    ingressos e dispêndios financeiros e saldo de caixa?
Balanço Patrimonial   o que tem (ativo) e o que deve (passivo) nesta data?
DVP                   patrimônio aumentou/diminuiu no período (VPA x VPD)?
DFC                   de onde veio e para onde foi o caixa?`,
      },
      {
        heading: 'Análise de demonstrativos: liquidez, endividamento e composição',
        body: `Analisar é transformar número em juízo com comparação no tempo e com parâmetros. Liquidez corrente compara ativo circulante com passivo circulante: acima de 1, há folga de curto prazo; abaixo de 1, alerta de pagamento. Liquidez imediata compara só caixa e equivalentes com passivo circulante, medida mais severa. Endividamento compara passivo com ativo ou com patrimônio líquido, mostrando dependência de recursos de terceiros. Análise vertical mostra participação de cada conta no total; análise horizontal mostra evolução da conta entre períodos.

Exemplo: ativo circulante de R$ 240 mil e passivo circulante de R$ 160 mil geram liquidez corrente de 1,5. Se o caixa for apenas R$ 16 mil, a liquidez imediata é 0,1 — folga aparente depende de receber créditos e vender estoque. Em entidade pública, índice não se lê como em empresa com fins lucrativos: importa capacidade de pagar obrigações legais e benefícios, qualidade dos créditos, destinação vinculada de recursos e compromissos atuariais fora do passivo contábil tradicional, revelados em notas e avaliação atuarial. Índice isolado sem contexto é número em busca de conclusão errada — a FCC fornece o contexto justamente para testar se você lê além da fórmula.`,
        keyPoints: [
          'Liquidez corrente = AC ÷ PC. Imediata = caixa/equivalentes ÷ PC. Endividamento = passivo em relação a ativo/PL.',
          'Índice se interpreta com prazo, qualidade do ativo, vinculação de recursos e compromissos futuros.',
        ],
      },
      {
        heading: 'Superávit financeiro, restos a pagar e o elo com o orçamento',
        body: `Superávit financeiro é apurado no Balanço Patrimonial como diferença positiva entre ativo financeiro e passivo financeiro, e é fonte para abertura de créditos adicionais suplementares e especiais nas condições da Lei 4.320/1964. Ativo financeiro compreende créditos e valores realizáveis independentemente de autorização orçamentária e caixa; passivo financeiro compreende dívidas e compromissos exigíveis cujo pagamento independe de autorização orçamentária, incluindo restos a pagar. Não confunda superávit financeiro (estoque apurado no balanço) com superávit orçamentário (fluxo do exercício: receita arrecadada maior que despesa empenhada) nem com superávit patrimonial da DVP (VPA maior que VPD).

Restos a pagar aparecem no passivo financeiro e consomem disponibilidade: inscrever restos sem caixa transfere problema ao exercício seguinte e pode violar a LRF. Para o fundo previdenciário, superávit financeiro aparente precisa ser lido com destinação vinculada e obrigação atuarial: recurso do fundo não vira fonte livre para qualquer crédito adicional do ente. A questão completa junta balanço, fonte de crédito adicional e vinculação — responder só pela fórmula, sem destinação, é meia resposta.`,
        keyPoints: [
          'Superávit financeiro = ativo financeiro − passivo financeiro (balanço); fonte de crédito adicional.',
          'Superávit financeiro ≠ orçamentário ≠ patrimonial. Recurso vinculado mantém destinação.',
        ],
      },
    ],
    glossary: [
      { term: 'Ativo', definition: 'Bens e direitos controlados pela entidade com benefício futuro esperado.', example: 'Caixa, créditos a receber e equipamentos.' },
      { term: 'Passivo', definition: 'Obrigações presentes decorrentes de fatos passados.', example: 'Fornecedores e benefícios a pagar.' },
      { term: 'Patrimônio líquido', definition: 'Diferença entre ativo e passivo em uma data.', example: 'Ativo de 500 menos passivo de 320 = 180.' },
      { term: 'DVP', definition: 'Demonstração das Variações Patrimoniais: VPA e VPD do período.', example: 'Resultado patrimonial do exercício.' },
      { term: 'Superávit financeiro', definition: 'Ativo financeiro menos passivo financeiro, apurado no balanço patrimonial.', example: 'Fonte para créditos suplementares/especiais.' },
    ],
    concreteExample: {
      title: 'Liquidez bonita, caixa curto (estilo FCC)',
      scenario: 'Entidade apresenta ativo circulante de R$ 240 mil (caixa R$ 16 mil, créditos a receber R$ 164 mil, estoques R$ 60 mil) e passivo circulante de R$ 160 mil vencendo em 30 dias. Um relatório conclui que "a liquidez é confortável" citando apenas o índice corrente.',
      resolution: 'Passo 1 — liquidez corrente = 240 ÷ 160 = 1,5, aparentemente confortável. Passo 2 — liquidez imediata = 16 ÷ 160 = 0,1: caixa cobre só 10% das obrigações de curto prazo; o restante depende de receber créditos e realizar estoques antes do vencimento. Passo 3 — conclusão correta exige prazo e qualidade do ativo circulante: sem recebimento tempestivo, há risco de atraso apesar do índice corrente. Índice isolado não decide; composição e vencimento decidem.',
    },
    trap: 'Tratar patrimônio como só caixa, trocar demonstrativo pela pergunta errada, confundir superávit financeiro com orçamentário/patrimonial e ler índice de liquidez sem composição e prazo.',
    activities: [
      {
        id: 'fix-iprev-fin-assets-1', type: 'caso_pratico',
        prompt: 'Ativo de R$ 800 mil e passivo de R$ 520 mil. O patrimônio líquido é:',
        options: [
          'R$ 1.320 mil.',
          'R$ 280 mil.',
          'R$ 520 mil.',
          'Não pode ser calculado sem o caixa.',
        ],
        correctIndex: 1,
        feedback: 'Patrimônio líquido = ativo − passivo = 800 − 520 = R$ 280 mil. Caixa é apenas uma conta do ativo; a equação patrimonial não depende dele isoladamente.',
      },
      {
        id: 'fix-iprev-fin-assets-2', type: 'quiz',
        prompt: 'A demonstração que evidencia VPA e VPD e o resultado patrimonial do período é:',
        options: [
          'Demonstração das Variações Patrimoniais (DVP).',
          'Balanço Orçamentário.',
          'Demonstração dos Fluxos de Caixa.',
          'Balanço Financeiro.',
        ],
        correctIndex: 0,
        feedback: 'A DVP confronta variações patrimoniais aumentativas e diminutivas do período. BO mostra execução orçamentária; DFC, movimento de caixa; BF, ingressos e dispêndios financeiros.',
      },
      {
        id: 'fix-iprev-fin-assets-3', type: 'quiz',
        prompt: 'Ativo circulante de R$ 300 mil e passivo circulante de R$ 200 mil indicam liquidez corrente de:',
        options: [
          '0,67.',
          '1,0.',
          '500.',
          '1,5.',
        ],
        correctIndex: 3,
        feedback: 'Liquidez corrente = ativo circulante ÷ passivo circulante = 300 ÷ 200 = 1,5. A interpretação completa ainda exige composição e prazos do ativo circulante.',
      },
      {
        id: 'fix-iprev-fin-assets-4', type: 'quiz',
        prompt: 'O superávit financeiro, fonte de créditos adicionais, é apurado como:',
        options: [
          'Receita arrecadada menos despesa empenhada do exercício.',
          'VPA menos VPD na DVP.',
          'Caixa final menos caixa inicial na DFC.',
          'Ativo financeiro menos passivo financeiro no balanço patrimonial.',
        ],
        correctIndex: 3,
        feedback: 'Superávit financeiro é estoque do balanço patrimonial: ativo financeiro − passivo financeiro. Receita menos despesa empenhada é resultado orçamentário; VPA − VPD é resultado patrimonial.',
      },
    ],
  },
  'iprev-gp-selection': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Gestão de pessoas e gestão por competências: CHA',
        body: `Gestão de pessoas é o conjunto de políticas e práticas para atrair, desenvolver, avaliar, recompensar e reter pessoas alinhadas aos objetivos da organização, tratando servidor como parceiro e não apenas como recurso. No setor público, ela opera sob legalidade, impessoalidade e mérito: ingresso por concurso, desenvolvimento por capacitação, avaliação com critérios e progressão conforme a carreira e a lei. A gestão por competências organiza esse ciclo pelo CHA: conhecimentos (saber), habilidades (saber fazer) e atitudes (querer fazer), mapeados a partir das competências organizacionais e dos cargos.

O ciclo completo vai do planejamento de pessoal (quantos, com que perfil, para quais entregas) ao recrutamento e seleção, admissão e integração, treinamento e desenvolvimento, avaliação de desempenho, reconhecimento e gestão da carreira e do desligamento/aposentadoria. A FCC apresenta uma prática e pede a etapa: divulgar vaga é recrutamento; aplicar prova e entrevista é seleção; curso para a tarefa atual é treinamento; preparar para função futura é desenvolvimento; comparar entrega com meta é avaliação. Nomear a etapa pelo objetivo, não pelo instrumento, é o método.`,
        keyPoints: [
          'CHA: conhecimentos, habilidades e atitudes. Setor público: mérito, legalidade e impessoalidade.',
          'Etapa se identifica pelo objetivo: atrair, escolher, capacitar, desenvolver, avaliar.',
        ],
        codeBlock: `CICLO DE GESTÃO DE PESSOAS
planejar -> recrutar (atrair) -> selecionar (escolher) -> admitir/integrar
-> treinar (cargo atual) -> desenvolver (futuro/carreira)
-> avaliar desempenho -> feedback/reconhecer -> carreira/aposentadoria`,
      },
      {
        heading: 'Recrutamento e seleção: atrair não é escolher',
        body: `Recrutamento é o processo de atrair candidatos potencialmente qualificados. Recrutamento interno busca dentro da organização — promoção, transferência, banco de talentos — com vantagens de conhecimento da cultura, motivação e menor custo, e riscos de acomodação e conflito. Recrutamento externo busca fora — concurso público, divulgação ampla — trazendo sangue novo e maior diversidade de perfis, com custo e tempo maiores. No serviço público para cargo efetivo, o recrutamento externo se materializa no concurso público, garantia de isonomia e mérito; provimento derivado segue as formas legais da carreira.

Seleção é escolher, entre os candidatos, quem melhor atende aos requisitos, com técnicas como análise de currículo, provas de conhecimento, testes, entrevista estruturada, dinâmica e avaliação de títulos conforme o edital e o cargo. Seleção válida tem critérios prévios, relação com as atribuições, igualdade de condições e registro das decisões. Favoritismo, critério discriminatório ou exigência sem relação com o cargo invalidam o processo e violam impessoalidade. A FCC troca os verbos: "recrutamento escolhe o melhor candidato" está errado porque escolher é seleção; "seleção divulga a vaga para atrair interessados" inverte do mesmo modo.`,
        keyPoints: [
          'Recrutar atrai; selecionar escolhe com critérios ligados ao cargo.',
          'Interno motiva e conhece a casa; externo renova. Cargo efetivo: concurso público.',
        ],
      },
      {
        heading: 'Treinamento, desenvolvimento e educação: horizontes diferentes',
        body: `Treinamento é aprendizagem voltada ao desempenho no cargo atual: desenvolver conhecimento e habilidade para executar tarefas presentes com qualidade, como curso de procedimentos de concessão de benefícios para técnico recém-empossado. Desenvolvimento é preparação mais ampla e de longo prazo para desafios futuros e progressão na carreira, como formação em gestão previdenciária para assumir função de coordenação. Educação, em sentido amplo, forma a pessoa para a vida e para o trabalho, com horizonte ainda maior.

O processo de treinamento tem etapas cobradas: levantamento de necessidades (onde está a lacuna entre desempenho esperado e real), planejamento (objetivos, conteúdo, método, público), execução e avaliação de resultados — reação dos participantes, aprendizagem, mudança de comportamento e impacto nos resultados organizacionais. Treinar sem diagnosticar necessidade vira curso genérico; avaliar só satisfação não prova aprendizagem nem impacto. No IPREV, capacitação em legislação previdenciária, atendimento e sistemas precisa nascer de lacuna real de concessão, cadastro ou atendimento, e ser avaliada por erro reduzido e prazo melhorado, não só por lista de presença.`,
        keyPoints: [
          'Treinamento: cargo atual. Desenvolvimento: futuro/carreira. Educação: formação ampla.',
          'Etapas: diagnosticar necessidade → planejar → executar → avaliar aprendizagem, comportamento e impacto.',
        ],
      },
      {
        heading: 'Avaliação de desempenho: medir para desenvolver e decidir',
        body: `Avaliação de desempenho compara resultados e comportamentos com metas e critérios previamente definidos, para feedback, desenvolvimento, reconhecimento e decisões administrativas como progressão, capacitação e, no estágio probatório, confirmação da estabilidade mediante avaliação especial. Métodos clássicos incluem escalas gráficas (fatores e graus), escolha forçada, incidentes críticos (registro de fatos excepcionalmente bons ou ruins), comparação aos pares, avaliação por objetivos/resultados e avaliação 360 graus, em que chefia, pares, subordinados, clientes internos e o próprio avaliado contribuem com perspectivas.

Erros de avaliação são cobrados pelo nome: efeito halo (uma característica positiva contamina todas as notas), efeito horn (o inverso negativo), tendência central (notas todas no meio), leniência ou rigor excessivo, recentidade (valorizar só fatos recentes) e preconceito. Avaliação justa exige critérios claros e conhecidos, evidências registradas ao longo do período, feedback construtivo com plano de melhoria e possibilidade de manifestação do avaliado. Avaliação não é punição automática nem ranking para humilhar: sem critério prévio e sem feedback, ela perde validade técnica e legitimidade.`,
        keyPoints: [
          'Métodos: escala gráfica, incidentes críticos, objetivos, 360 graus. Critério prévio e evidência sempre.',
          'Erros: halo, horn, tendência central, leniência/rigor, recentidade, preconceito.',
        ],
      },
      {
        heading: 'Carreira, sucessão e retenção no serviço público',
        body: `Carreira é a trajetória de cargos e progressões prevista em lei, com requisitos de tempo, desempenho e capacitação para promoção e progressão. Gestão de carreira alinha expectativas do servidor e necessidades da organização: trilhas de desenvolvimento, preparação para funções de confiança, mentoria e planejamento de sucessão para cargos críticos, de modo que aposentadoria ou saída de servidor experiente não interrompa serviço essencial. Em unidade previdenciária, conhecimento de legislação, histórico de processos e rotinas de concessão precisam ser documentados e compartilhados — memória institucional não pode morar só na cabeça de uma pessoa.

Retenção no setor público não depende só de remuneração: reconhecimento, autonomia com responsabilidade, condições de trabalho, desenvolvimento, justiça nas decisões e sentido do trabalho pesam na permanência e no engajamento. Rotatividade alta custa recrutamento, treinamento e perda de qualidade. A FCC apresenta prática de mentoria e documentação de rotinas e pede o conceito: é gestão do conhecimento e sucessão, não seleção nem avaliação. Classificar pelo objetivo continua sendo o método.`,
        keyPoints: [
          'Carreira e progressão seguem lei da carreira: tempo, desempenho e capacitação.',
          'Sucessão e gestão do conhecimento evitam que serviço crítico dependa de uma só pessoa.',
        ],
      },
    ],
    glossary: [
      { term: 'Recrutamento', definition: 'Processo de atrair candidatos internos ou externos.', example: 'Divulgação de concurso público.' },
      { term: 'Seleção', definition: 'Escolha fundamentada entre candidatos, por critérios ligados ao cargo.', example: 'Provas, títulos e entrevista estruturada.' },
      { term: 'Treinamento', definition: 'Aprendizagem para o desempenho no cargo atual.', example: 'Curso de procedimentos de concessão de benefício.' },
      { term: 'Desenvolvimento', definition: 'Preparação ampla para desafios futuros e carreira.', example: 'Formação para futura função de coordenação.' },
      { term: 'Avaliação 360 graus', definition: 'Avaliação com múltiplas fontes: chefia, pares, subordinados, clientes e autoavaliação.', example: 'Feedback consolidado de várias perspectivas.' },
    ],
    concreteExample: {
      title: 'Curso certo para o problema errado (estilo FCC)',
      scenario: 'Unidade registra erros repetidos na conferência de tempo de contribuição. A chefia propõe, sem diagnóstico, curso genérico de motivação para todos e, depois, avalia apenas a satisfação dos participantes. Um técnico sugere levantar as causas dos erros, treinar o procedimento específico e medir a redução de retrabalho.',
      resolution: 'Passo 1 — treinamento começa por levantamento de necessidades: a lacuna é técnica e específica, não motivacional genérica. Passo 2 — a ação adequada é treinamento voltado ao cargo atual (procedimento de conferência), com objetivo e público definidos. Passo 3 — avaliação deve ir além da reação/satisfação: verificar aprendizagem, mudança de comportamento e impacto em erro e retrabalho. A proposta do técnico segue o processo completo; a da chefia pula diagnóstico e avaliação de resultado.',
    },
    trap: 'Trocar recrutar por selecionar, treinamento por desenvolvimento, avaliar só satisfação como prova de impacto e ignorar erros clássicos de avaliação como halo e tendência central.',
    activities: [
      {
        id: 'fix-iprev-gp-selection-1', type: 'quiz',
        prompt: 'Divulgar amplamente um concurso para atrair candidatos é atividade de:',
        options: [
          'Seleção.',
          'Avaliação de desempenho.',
          'Recrutamento externo.',
          'Desenvolvimento de carreira.',
        ],
        correctIndex: 2,
        feedback: 'Atrair candidatos de fora da organização é recrutamento externo, materializado no concurso público para cargo efetivo. Seleção é a escolha posterior entre candidatos.',
      },
      {
        id: 'fix-iprev-gp-selection-2', type: 'quiz',
        prompt: 'Curso para servidor recém-empossado executar corretamente suas tarefas atuais caracteriza:',
        options: [
          'Treinamento.',
          'Desenvolvimento para função futura.',
          'Recrutamento interno.',
          'Avaliação 360 graus.',
        ],
        correctIndex: 0,
        feedback: 'Aprendizagem voltada ao cargo atual é treinamento. Desenvolvimento prepara para desafios futuros e progressão; recrutamento atrai; 360 graus avalia com múltiplas fontes.',
      },
      {
        id: 'fix-iprev-gp-selection-3', type: 'caso_pratico',
        prompt: 'Avaliador atribui nota máxima em todos os fatores porque o servidor é muito pontual, sem evidências dos demais fatores. O erro é:',
        options: [
          'Tendência central.',
          'Recentidade.',
          'Leniência programada.',
          'Efeito halo.',
        ],
        correctIndex: 3,
        feedback: 'Uma característica positiva contaminando todas as avaliações é o efeito halo. Tendência central concentra notas no meio; recentidade valoriza só fatos recentes.',
      },
      {
        id: 'fix-iprev-gp-selection-4', type: 'quiz',
        prompt: 'A primeira etapa de um programa de treinamento bem estruturado é:',
        options: [
          'Aplicar pesquisa de satisfação.',
          'Levantar necessidades e lacunas de desempenho.',
          'Emitir certificados.',
          'Escolher o local do curso.',
        ],
        correctIndex: 1,
        feedback: 'Sem diagnóstico de necessidade, treinamento vira curso genérico. Depois vêm planejamento, execução e avaliação de aprendizagem, comportamento e impacto — satisfação sozinha não prova resultado.',
      },
    ],
  },
  'iprev-gp-motivation': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Motivação: teorias que a FCC cobra pelo nome',
        body: `Motivação é o processo que mobiliza, direciona e sustenta o comportamento para objetivos, combinando fatores internos e externos. As teorias clássicas aparecem pelo nome e pela ideia central. Maslow organiza necessidades em hierarquia: fisiológicas, segurança, sociais, estima e autorrealização — necessidade atendida perde força motivadora e a seguinte ganha destaque. Herzberg separa fatores higiênicos (salário, condições, políticas, segurança no emprego), cuja ausência gera insatisfação mas cuja presença apenas evita insatisfação, de fatores motivacionais (realização, reconhecimento, responsabilidade, crescimento), que geram satisfação e engajamento.

McGregor contrasta a Teoria X (pessoa evita trabalho e precisa de controle) com a Teoria Y (trabalho pode ser natural e pessoas buscam responsabilidade em condições adequadas) — são pressupostos do gestor, não tipos fixos de servidor. Vroom, na teoria da expectativa, liga motivação a expectativa de que esforço gera desempenho, instrumentalidade de que desempenho gera recompensa e valência, o valor atribuído à recompensa. A FCC descreve a situação e pede a teoria: salário e condições como base é Herzberg higiênico; reconhecimento e crescimento é motivacional; pirâmide de necessidades é Maslow; esforço-desempenho-recompensa é Vroom.`,
        keyPoints: [
          'Maslow: hierarquia de necessidades. Herzberg: higiênicos evitam insatisfação; motivacionais geram satisfação.',
          'McGregor X/Y são pressupostos do gestor. Vroom: expectativa × instrumentalidade × valência.',
        ],
        codeBlock: `TEORIA      IDEIA CENTRAL                              PALAVRA-CHAVE
Maslow      hierarquia de necessidades                 fisiológica -> autorrealização
Herzberg    higiênicos x motivacionais                 salário/condições x reconhecimento
McGregor    pressupostos X (controle) e Y (autonomia)  visão do gestor sobre pessoas
Vroom       esforço -> desempenho -> recompensa        expectativa/instrumentalidade/valência`,
      },
      {
        heading: 'Motivação no serviço público: além do salário',
        body: `Remuneração justa e condições adequadas são necessárias, mas não esgotam a motivação. Reconhecimento, autonomia com responsabilidade, sentido do trabalho, justiça nas decisões, oportunidades de desenvolvimento, liderança respeitosa e ambiente seguro sustentam engajamento. No atendimento previdenciário, sentido do trabalho é concreto: conceder benefício correto e tempestivo protege renda de servidor e família; erro e demora têm custo humano visível. Comunicar esse impacto, dar feedback e reconhecer boa entrega são práticas motivacionais de baixo custo e alto efeito.

Também desmotivam: sobrecarga crônica sem prioridade, retrabalho por processo confuso, favoritismo, falta de material e sistema, cobrança sem critério e punição por erro sem aprendizagem. Motivação não é traço fixo da pessoa nem se compra apenas com incentivo financeiro; é resultado da interação entre pessoa, trabalho, liderança e condições. Alternativa que reduz motivação a dinheiro ou a "perfil do servidor" ignora Herzberg e o desenho do trabalho — e costuma ser o distrator.`,
        keyPoints: [
          'Salário/condições são base higiênica; reconhecimento, autonomia, sentido e justiça engajam.',
          'Favoritismo, sobrecarga sem prioridade e retrabalho desmotivam tanto quanto remuneração injusta.',
        ],
      },
      {
        heading: 'Trabalho em equipe: grupo não é equipe',
        body: `Grupo é conjunto de pessoas que trabalham próximas, cada uma com sua tarefa e responsabilidade individual predominante. Equipe tem objetivo comum, metas compartilhadas, papéis complementares, coordenação, comunicação aberta, confiança e responsabilidade mútua pelo resultado, sem diluir a responsabilidade individual de cada membro. Equipe eficaz tem clareza de propósito, tamanho adequado, competências complementares, normas de convivência e de decisão, feedback frequente e liderança que facilita em vez de apenas comandar.

Fases de desenvolvimento de equipe são cobradas em sequência: formação (conhecimento mútuo e dependência da liderança), conflito/tormenta (disputa de papéis e ideias), normatização (regras e coesão) e desempenho (foco em resultado com autonomia). Conflito de ideias sobre procedimento pode melhorar a decisão; conflito pessoal e assédio degradam a equipe. Na análise de benefícios, equipe que compartilha critérios, revisa casos complexos em conjunto e registra entendimentos reduz divergência e retrabalho — mas cada processo continua tendo responsável pela instrução e pela decisão fundamentada.`,
        keyPoints: [
          'Equipe: objetivo comum, papéis complementares, responsabilidade mútua sem apagar a individual.',
          'Fases: formação → conflito → normatização → desempenho.',
        ],
      },
      {
        heading: 'Comunicação interpessoal: emissor, mensagem, canal, receptor, feedback',
        body: `Comunicação é processo de troca de significados: emissor codifica mensagem, transmite por canal, receptor decodifica e interpreta, e o feedback confirma se o entendimento foi o pretendido. Ruído é tudo que distorce: ambiguidade, jargão sem explicação, canal inadequado, pressa, preconceito, excesso de informação e falta de escuta. Comunicação não se completa no envio; completa-se no entendimento confirmado. E-mail enviado não é comunicação eficaz se o destinatário entendeu outra coisa e ninguém percebeu.

Escuta ativa, clareza, objetividade, escolha do canal conforme urgência e complexidade, registro do combinado e feedback construtivo são práticas cobradas em cenário. Feedback eficaz é específico, oportuno, baseado em comportamento observável e impacto, com espaço para resposta e acordo de melhoria — não rótulo pessoal nem desabafo. Comunicação descendente transmite orientação da chefia; ascendente leva informação e sugestão da equipe; horizontal coordena pares; diagonal cruza níveis e áreas. No atendimento ao segurado, explicar requisito em linguagem clara, confirmar entendimento e registrar orientação evita retorno, recurso e conflito.`,
        keyPoints: [
          'Comunicação completa é entendimento confirmado por feedback, não apenas mensagem enviada.',
          'Ruído distorce; escuta ativa, clareza e canal adequado reduzem erro.',
        ],
        codeBlock: `EMISSOR -> codifica -> MENSAGEM -> CANAL -> RECEPTOR decodifica/interpreta
   ^                                                        |
   └---------------------- FEEDBACK ------------------------┘
Ruído pode entrar em qualquer ponto: ambiguidade, jargão, pressa, canal errado.`,
      },
      {
        heading: 'Qualidade de vida no trabalho e liderança',
        body: `Qualidade de vida no trabalho (QVT) compreende condições físicas, organizacionais e psicossociais que favorecem saúde, segurança, equilíbrio e engajamento: ambiente seguro, carga compatível, autonomia, reconhecimento, relações respeitosas, oportunidade de desenvolvimento e prevenção de sobrecarga e de comportamentos abusivos. QVT não é benefício supérfluo nem festa ocasional: é desenho do trabalho e gestão de pessoas que reduz adoecimento, absenteísmo e erro.

Liderança é influência para mobilizar pessoas a objetivos comuns, distinta de chefia formal, que é posição hierárquica. Estilos variam entre autoritário (decisão centralizada), democrático/participativo (decisão com participação) e liberal/laissez-faire (ampla liberdade com pouca direção), com adequação conforme maturidade da equipe, urgência e risco da tarefa. Liderança situacional ajusta direção e apoio ao nível de desenvolvimento do liderado em cada tarefa. No serviço público, liderar também é garantir legalidade, impessoalidade e justiça: participação não autoriza descumprir norma, e autoridade não autoriza assédio ou favoritismo.`,
        keyPoints: [
          'QVT é desenho do trabalho e saúde integral, não evento ocasional.',
          'Liderança influencia; chefia é posição. Estilo se ajusta a equipe, tarefa e risco, sem violar legalidade.',
        ],
      },
    ],
    glossary: [
      { term: 'Fator higiênico', definition: 'Condição cuja ausência gera insatisfação, mas cuja presença apenas a evita (Herzberg).', example: 'Salário e condições físicas de trabalho.' },
      { term: 'Fator motivacional', definition: 'Elemento que gera satisfação e engajamento (Herzberg).', example: 'Reconhecimento, responsabilidade e crescimento.' },
      { term: 'Feedback', definition: 'Retorno sobre conduta/resultado para confirmar entendimento e ajustar desempenho.', example: 'Devolutiva específica após análise de processo.' },
      { term: 'Ruído', definition: 'Qualquer interferência que distorce a mensagem ou sua interpretação.', example: 'Jargão técnico sem explicação ao segurado.' },
      { term: 'Qualidade de vida no trabalho', definition: 'Condições físicas, organizacionais e psicossociais de saúde, segurança e engajamento.', example: 'Carga compatível, ambiente seguro e relações respeitosas.' },
    ],
    concreteExample: {
      title: 'Salário em dia, equipe desengajada (estilo FCC)',
      scenario: 'Unidade tem remuneração regular e instalações adequadas, mas servidores relatam falta de reconhecimento, decisões sem critério claro, retrabalho por orientações contraditórias e nenhuma oportunidade de desenvolvimento. A chefia conclui que "não há o que fazer, pois o salário está em dia".',
      resolution: 'Passo 1 — por Herzberg, salário e condições são fatores higiênicos: presentes, evitam insatisfação básica, mas não geram engajamento sozinhos. Passo 2 — faltam fatores motivacionais (reconhecimento, responsabilidade, crescimento) e há ruído de comunicação e injustiça percebida, que desmotivam. Passo 3 — a conduta adequada combina critérios claros, feedback, reconhecimento, desenvolvimento e comunicação com confirmação de entendimento. A conclusão da chefia reduz motivação a dinheiro, erro clássico do tópico.',
    },
    trap: 'Reduzir motivação a salário, trocar fator higiênico por motivacional, chamar qualquer grupo de equipe, tratar mensagem enviada como comunicação completa e confundir liderança com chefia formal.',
    activities: [
      {
        id: 'fix-iprev-gp-motivation-1', type: 'quiz',
        prompt: 'Segundo Herzberg, reconhecimento, responsabilidade e crescimento são fatores:',
        options: [
          'Higiênicos.',
          'Motivacionais.',
          'De tendência central.',
          'De ruído comunicacional.',
        ],
        correctIndex: 1,
        feedback: 'Reconhecimento, realização, responsabilidade e crescimento geram satisfação e engajamento: são motivacionais. Salário, condições e políticas são higiênicos, que evitam insatisfação.',
      },
      {
        id: 'fix-iprev-gp-motivation-2', type: 'quiz',
        prompt: 'A hierarquia de necessidades fisiológicas, segurança, sociais, estima e autorrealização é de:',
        options: [
          'Herzberg.',
          'McGregor.',
          'Maslow.',
          'Vroom.',
        ],
        correctIndex: 2,
        feedback: 'A pirâmide de necessidades é de Maslow. Herzberg separa higiênicos e motivacionais; McGregor contrasta Teorias X e Y; Vroom trata de expectativa, instrumentalidade e valência.',
      },
      {
        id: 'fix-iprev-gp-motivation-3', type: 'caso_pratico',
        prompt: 'Chefia envia orientação complexa por mensagem curta, sem confirmar entendimento, e a equipe executa de forma divergente. O problema central é:',
        options: [
          'Excesso de feedback.',
          'Trabalho em equipe em fase de desempenho.',
          'Fator motivacional excessivo.',
          'Comunicação incompleta, com ruído e sem confirmação de entendimento.',
        ],
        correctIndex: 3,
        feedback: 'Comunicação só se completa com entendimento confirmado por feedback. Canal inadequado e ambiguidade geram ruído e execução divergente, ainda que a mensagem tenha sido enviada.',
      },
      {
        id: 'fix-iprev-gp-motivation-4', type: 'quiz',
        prompt: 'Distingue equipe de simples grupo de trabalho:',
        options: [
          'Objetivo comum, papéis complementares e responsabilidade mútua pelo resultado.',
          'Trabalhar no mesmo prédio.',
          'Ter a mesma chefia formal.',
          'Usar o mesmo sistema informatizado.',
        ],
        correctIndex: 0,
        feedback: 'Equipe compartilha objetivo e metas, complementa competências e assume responsabilidade mútua, sem apagar a individual. Proximidade física, chefia comum ou sistema comum não criam equipe.',
      },
    ],
  },
  'iprev-gp-work': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Cargo, vencimento, remuneração e benefícios',
        body: `Cargo é o conjunto de atribuições e responsabilidades permanentes criado por lei na estrutura organizacional, com denominação própria e vencimento correspondente. Vencimento é a retribuição pecuniária pelo exercício do cargo, fixada em lei; remuneração é o total percebido, vencimento acrescido das vantagens pecuniárias permanentes ou temporárias previstas em lei, como gratificações e adicionais. Benefícios e vantagens têm naturezas distintas: alguns integram remuneração, outros têm caráter indenizatório, como ajuda de custo e diárias, que recompõem gasto do servidor a serviço e não são salário.

A FCC troca os termos: chamar remuneração total de vencimento, tratar diária indenizatória como gratificação incorporável ou afirmar que cargo pode ser criado por portaria interna. Cargo público se cria por lei; função de confiança é conjunto de atribuições de direção, chefia e assessoramento exercido por servidor efetivo; cargo em comissão é de livre nomeação e exoneração nas hipóteses legais. Para o Técnico Previdenciário (código 38), atribuições, vencimento e carreira constam do edital e da lei da carreira — número e vantagem específica se conferem na norma vigente, não em memória genérica.`,
        keyPoints: [
          'Vencimento é a base do cargo; remuneração é vencimento + vantagens. Indenização recompõe gasto, não é salário.',
          'Cargo se cria por lei. Função de confiança é para efetivo; comissão é livre nomeação/exoneração.',
        ],
        codeBlock: `CARGO (lei cria, atribuições permanentes)
  vencimento (retribuição base do cargo)
+ vantagens legais (gratificações/adicionais)
= REMUNERAÇÃO
Verbas indenizatórias (diária, ajuda de custo): recompõem gasto, natureza distinta.`,
      },
      {
        heading: 'Jornada, carga horária, frequência e banco de horas',
        body: `Jornada de trabalho é o período diário de prestação de serviço; carga horária é o total de horas em período maior, geralmente semanal ou mensal. Controle de frequência registra comparecimento, horário, atrasos, saídas antecipadas e ausências, justificadas ou não, para fins de remuneração, avaliação e disciplina. Falta injustificada gera desconto e pode repercutir disciplinarmente conforme reiteração e norma aplicável; ausência justificada por atestado ou licença legal segue regime próprio e não se confunde com falta.

Trabalho extraordinário, compensação de jornada e banco de horas dependem de previsão legal/normativa e autorização, com limites de saúde e de despesa com pessoal. Flexibilidade de horário não é ausência de controle: ponto, registro de atividade e entrega continuam exigíveis conforme o regime adotado. A FCC apresenta carga semanal e pede jornada diária, ou descreve ausência com atestado como abandono: separe unidade de tempo e natureza da ausência antes de concluir. Abandono de cargo exige ausência intencional e prolongada nos termos do estatuto, apurada em processo — falta isolada justificada não é abandono.`,
        keyPoints: [
          'Jornada é diária; carga horária é semanal/mensal. Frequência registra presença, atraso e ausência.',
          'Ausência justificada/licença legal não é falta injustificada nem abandono de cargo.',
        ],
      },
      {
        heading: 'Férias e licenças: direitos com fundamento e requisito próprios',
        body: `Férias são descanso anual remunerado após período aquisitivo, com remuneração acrescida do adicional constitucional de pelo menos um terço, programadas conforme necessidade do serviço e regras do estatuto, podendo ser fracionadas nas condições legais. Licenças são afastamentos temporários autorizados por fundamento específico: para tratamento de saúde, por motivo de doença em pessoa da família, maternidade/paternidade e adoção, para capacitação, para tratar de interesses particulares, para atividade política e outras previstas no estatuto aplicável, cada uma com requisito, prazo, remuneração e contagem de tempo próprios.

O erro é tratar férias e licenças como um bloco único de "folga": férias recompõem energia após trabalho; licença de saúde protege recuperação comprovada; licença para interesse particular pode ser sem remuneração e dependente de conveniência administrativa; licença-maternidade protege maternidade e infância com garantia constitucional. Prazo exato, prorrogação e efeito sobre tempo de contribuição dependem da Constituição, do estatuto estadual (Lei 6.107/1994 para o civil do Maranhão) e da lei do RPPS — confira a norma do caso. Em prova conceitual, identifique fundamento, necessidade de comprovação/autorização e se há remuneração, antes de escolher a alternativa.`,
        keyPoints: [
          'Férias: descanso anual + adicional de pelo menos 1/3. Licença: fundamento específico, requisito e efeito próprios.',
          'Prazo e remuneração de cada licença estão no estatuto aplicável; não generalize.',
        ],
      },
      {
        heading: 'Saúde e segurança no trabalho: prevenir antes de remediar',
        body: `Saúde e segurança no trabalho envolvem identificar riscos físicos, químicos, biológicos, ergonômicos e psicossociais, adotar medidas de prevenção coletiva e individual, fornecer equipamentos de proteção individual (EPI) adequados com treinamento e fiscalização de uso, manter ambiente e mobiliário ergonômicos, registrar e investigar acidentes e doenças relacionadas ao trabalho e promover vigilância da saúde dos servidores. Risco ergonômico e psicossocial é central em trabalho administrativo e de atendimento: postura, repetitividade, tela, ritmo, pressão por meta, exposição a conflito com público e sobrecarga mental adoecem tanto quanto risco físico clássico.

Responsabilidade é compartilhada com papéis distintos: a organização deve prevenir, fornecer meios seguros e corrigir condições perigosas; o servidor deve usar EPI, seguir procedimentos e comunicar risco e acidente. Acidente de trabalho e doença ocupacional têm comunicação, investigação e repercussões previdenciárias e funcionais próprias, conforme a norma aplicável. A FCC descreve EPI guardado sem treinamento, cadeira inadequada com dor repetida ou meta com pressão abusiva e pede a leitura: são falhas de prevenção e de QVT, não "frescura" do servidor nem problema exclusivamente individual.`,
        keyPoints: [
          'Prevenir riscos físicos, ergonômicos e psicossociais; EPI com treinamento e fiscalização.',
          'Organização previne e corrige; servidor usa proteção, segue procedimento e comunica risco/acidente.',
        ],
      },
      {
        heading: 'Assédio moral e sexual: reconhecer, prevenir e apurar',
        body: `Assédio moral é conduta abusiva, reiterada e prolongada, que expõe o trabalhador a situações humilhantes e constrangedoras, degradando ambiente, dignidade e desempenho — gritos e xingamentos repetidos, isolamento deliberado, atribuição sistemática de tarefas impossíveis ou esvaziamento de funções para humilhar, boatos e exposição pública. Assédio sexual é constrangimento com conotação sexual, com ou sem chantagem por vantagem ou ameaça, praticado por superior ou por colega, presencial ou por meios digitais. Um ato isolado grave pode ser violência, discriminação ou crime e deve ser tratado, ainda que a caracterização clássica do assédio moral exija reiteração.

Hierarquia, "brincadeira", costume do setor ou suposto consentimento ambíguo não legitimam constrangimento. A organização deve prevenir com código de conduta, capacitação de chefias, canais seguros de denúncia, acolhimento, apuração imparcial com contraditório, proteção contra retaliação e sanção cabível. A vítima e testemunhas devem registrar fatos, datas e provas e usar canais institucionais; gestores que recebem relato não devem minimizar, expor denunciante ou promover "acordo" que silencie abuso. Na questão de caso, identifique reiteração, humilhação, relação de poder e efeito sobre dignidade/desempenho para classificar assédio moral; conotação sexual e constrangimento para assédio sexual.`,
        keyPoints: [
          'Assédio moral: abuso reiterado que humilha e degrada. Sexual: constrangimento de conotação sexual.',
          'Hierarquia e brincadeira não legitimam abuso. Canal seguro, apuração imparcial e anti-retaliação são deveres.',
        ],
        codeBlock: `ASSÉDIO MORAL                    ASSÉDIO SEXUAL
reiterado e prolongado           conotação sexual
humilha, isola, degrada          constrange, chantageia ou intimida
afeta dignidade e desempenho     superior ou colega, presencial ou digital
Ambos: prevenir, acolher, apurar com imparcialidade, proteger de retaliação, sancionar.`,
      },
    ],
    glossary: [
      { term: 'Vencimento', definition: 'Retribuição pecuniária base pelo exercício do cargo, fixada em lei.', example: 'Valor base do cargo antes das vantagens.' },
      { term: 'Remuneração', definition: 'Vencimento acrescido das vantagens pecuniárias legais.', example: 'Vencimento mais gratificação prevista em lei.' },
      { term: 'Jornada de trabalho', definition: 'Período diário de prestação de serviço.', example: 'Turno diário de atendimento.' },
      { term: 'EPI', definition: 'Equipamento de proteção individual fornecido com treinamento e fiscalização de uso.', example: 'Proteção adequada ao risco da atividade.' },
      { term: 'Assédio moral', definition: 'Conduta abusiva reiterada que humilha e degrada o trabalhador.', example: 'Exposição pública repetida a constrangimentos.' },
    ],
    concreteExample: {
      title: 'Humilhação repetida disfarçada de cobrança (estilo FCC)',
      scenario: 'Chefia, por meses, expõe servidor em reuniões com apelidos depreciativos, retira suas atribuições sem justificativa, atribui prazos impossíveis só a ele e o isola de informações necessárias. Ao ser questionada, afirma que é "estilo firme de cobrança" e que hierarquia autoriza o tratamento.',
      resolution: 'Passo 1 — identifique os elementos: conduta abusiva, reiterada, humilhante, com degradação de dignidade e desempenho e uso de poder hierárquico; é indicativo de assédio moral, não cobrança legítima. Passo 2 — hierarquia autoriza dirigir e cobrar resultado com respeito e critério; não autoriza humilhação. Passo 3 — conduta adequada: registrar fatos e provas, acionar canal institucional, acolher e proteger de retaliação, apurar com imparcialidade e contraditório e aplicar sanção cabível, além de medidas preventivas na unidade.',
    },
    trap: 'Confundir vencimento com remuneração, jornada diária com carga semanal, férias com licença, ausência justificada com abandono e tratar assédio como brincadeira ou estilo de chefia.',
    activities: [
      {
        id: 'fix-iprev-gp-work-1', type: 'quiz',
        prompt: 'Remuneração do servidor corresponde a:',
        options: [
          'Apenas o vencimento base do cargo.',
          'Somente verbas indenizatórias.',
          'Vencimento acrescido das vantagens pecuniárias legais.',
          'Diárias e ajuda de custo acumuladas.',
        ],
        correctIndex: 2,
        feedback: 'Vencimento é a base do cargo; remuneração soma vencimento e vantagens legais. Diárias e ajuda de custo têm natureza indenizatória, de recomposição de gasto.',
      },
      {
        id: 'fix-iprev-gp-work-2', type: 'quiz',
        prompt: 'A carga horária semanal expressa:',
        options: [
          'O total de horas de trabalho na semana.',
          'O turno diário de trabalho.',
          'O período de férias anual.',
          'O prazo de licença para capacitação.',
        ],
        correctIndex: 0,
        feedback: 'Jornada é o período diário; carga horária é o total em período maior, como a semana. Férias e licenças são afastamentos com fundamento próprio.',
      },
      {
        id: 'fix-iprev-gp-work-3', type: 'caso_pratico',
        prompt: 'Servidor sofre constrangimentos humilhantes repetidos de superior, com isolamento e prejuízo ao desempenho. A classificação e a conduta adequadas são:',
        options: [
          'Cobrança legítima; nenhuma providência.',
          'Assédio sexual, ainda sem conotação sexual.',
          'Indicativo de assédio moral; registrar, acionar canal oficial e apurar com proteção contra retaliação.',
          'Falta disciplinar automática da vítima.',
        ],
        correctIndex: 2,
        feedback: 'Reiteração, humilhação e degradação caracterizam indicativo de assédio moral. Hierarquia não legitima abuso; cabe acolhimento, registro, apuração imparcial e proteção de quem denuncia.',
      },
      {
        id: 'fix-iprev-gp-work-4', type: 'quiz',
        prompt: 'Sobre férias do servidor, é correto afirmar que:',
        options: [
          'São licença sem remuneração para interesse particular.',
          'São descanso anual remunerado, com adicional de pelo menos um terço.',
          'Dispensam período aquisitivo e programação.',
          'Confundem-se com licença para tratamento de saúde.',
        ],
        correctIndex: 1,
        feedback: 'Férias são descanso anual remunerado com adicional constitucional mínimo de um terço, após período aquisitivo e com programação conforme o serviço. Licenças têm fundamentos e requisitos próprios.',
      },
    ],
  },
  'iprev-gp-ethics': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Ética pública: legalidade é piso, não teto',
        body: `Ética no serviço público orienta a conduta pelo interesse público, pela honestidade, pela imparcialidade e pelo respeito à dignidade das pessoas, além do cumprimento formal da lei. O Código de Ética Profissional do Servidor Público Federal (Decreto nº 1.171/1994), registrado no material do repo como referência conceitual, resume a ideia: o servidor não decide apenas entre legal e ilegal, mas principalmente entre honesto e desonesto; dignidade, decoro, zelo, eficácia e consciência dos princípios morais são primados maiores, e a função pública se integra à vida particular quanto à conduta que afeta a confiança na instituição.

Para o servidor estadual, aplicam-se a Constituição, o estatuto estadual e os códigos e normas de conduta do ente e da unidade gestora; o decreto federal serve de referência de princípios, não como estatuto disciplinar do Maranhão. A comissão de ética, no modelo federal, aplica a penalidade de censura mediante parecer fundamentado — detalhe que a FCC pode cobrar conceitualmente, sem transferir automaticamente sanção federal ao servidor estadual. Ética, moralidade administrativa e probidade se reforçam: ato formalmente legal, mas praticado para favorecimento pessoal, viola impessoalidade, moralidade e ética ao mesmo tempo.`,
        keyPoints: [
          'Ética decide entre honesto e desonesto, além de legal e ilegal.',
          'Decreto 1.171/1994 é referência federal conceitual; servidor do MA segue estatuto e normas estaduais.',
        ],
        codeBlock: `CONDUTA ÉTICA NO ATENDIMENTO PREVIDENCIÁRIO
interesse público > interesse pessoal ou de grupo
critério igual para casos iguais (impessoalidade)
sigilo de dados do segurado + transparência do ato
registrar pressão indevida e usar canal institucional
nunca: favor, presente por decisão, vazamento, retaliação`,
      },
      {
        heading: 'Conflito de interesses, favorecimento e uso do cargo',
        body: `Conflito de interesses ocorre quando interesse privado do agente — próprio, de familiar ou de terceiro ligado a ele — pode influenciar decisão pública que deveria ser imparcial. A conduta ética é declarar o conflito, afastar-se da decisão quando exigido e registrar o fato, em vez de decidir "com boa intenção" em causa própria. Usar cargo, informação privilegiada, bem público ou tempo de serviço para vantagem pessoal ou de terceiro viola ética, moralidade e pode configurar infração disciplinar, improbidade dolosa ou crime, conforme a conduta.

Presentes e vantagens oferecidos por interessado em processo devem ser recusados ou tratados conforme norma de conduta aplicável, porque criam aparência e risco de favorecimento. No atendimento previdenciário, os riscos típicos são priorizar processo de conhecido fora da ordem e dos critérios, orientar de forma privilegiada quem paga intermediário, acessar dados de segurado sem necessidade funcional e aceitar vantagem para acelerar ou aprovar benefício. A resposta ética é critério igual, fila e prioridade apenas por regra legal, acesso a dado só por necessidade do serviço e registro de qualquer pressão.`,
        keyPoints: [
          'Conflito de interesses se declara e gera afastamento da decisão, não decisão bem-intencionada em causa própria.',
          'Prioridade só por critério legal; dado de segurado só com necessidade funcional.',
        ],
      },
      {
        heading: 'Confidencialidade, dados pessoais e transparência',
        body: `O servidor lida com dados sensíveis de segurados e dependentes — saúde, renda, família, documentos — sob dever de sigilo funcional e proteção de dados pessoais. Acesso, uso e compartilhamento devem ter finalidade pública específica, necessidade e registro, observados princípios como finalidade, adequação, necessidade, segurança, prevenção, não discriminação e responsabilização, na linha da Lei Geral de Proteção de Dados. Comentar caso de segurado em rede social, enviar documento a e-mail pessoal sem autorização ou consultar cadastro por curiosidade viola confidencialidade ainda que não haja vantagem financeira.

Confidencialidade não é segredo do ato público: decisões, critérios, filas, prazos e contas devem ser transparentes, com publicidade como regra e sigilo como exceção legal fundamentada. O equilíbrio é publicar o ato e proteger o dado pessoal desnecessário à publicidade. Na questão de caso, separe o que deve ser transparente (critério, decisão fundamentada, estatística agregada) do que deve ser protegido (dado pessoal e de saúde do beneficiário). Vazamento "sem maldade" continua sendo violação; transparência "de tudo, inclusive dado sensível" também.`,
        keyPoints: [
          'Dado pessoal: finalidade, necessidade, segurança e registro. Curiosidade não é finalidade.',
          'Transparência do ato e critério; sigilo do dado pessoal desnecessário. Nem vazamento, nem opacidade.',
        ],
      },
      {
        heading: 'Relações no trabalho: respeito, diversidade e prevenção de conflitos',
        body: `Relações profissionais éticas exigem respeito à dignidade, urbanidade, cooperação e não discriminação por raça, sexo, idade, religião, deficiência, origem ou qualquer condição pessoal. Discordância técnica sobre interpretação de norma ou procedimento é legítima e melhora decisões quando tratada com argumentos, registro e respeito; vira problema quando se transforma em ataque pessoal, boicote, fofoca, isolamento ou retaliação. Prevenir conflito é esclarecer papéis, critérios e prioridades, comunicar com clareza e tratar divergência cedo, antes que vire assédio ou ruptura da equipe.

Assédio moral e sexual, discriminação e retaliação contra quem denuncia irregularidade são violações éticas e funcionais que exigem canal seguro, acolhimento e apuração imparcial. Hierarquia não autoriza humilhação, e coleguismo não autoriza encobrir irregularidade. O servidor que presencia abuso deve, conforme sua posição e segurança, não participar, registrar fatos e comunicar pelos canais institucionais. Cultura ética se mede pelo que acontece com quem faz a coisa certa sob pressão: se é protegido e ouvido, a ética é real; se é punido informalmente, o código é apenas papel.`,
        keyPoints: [
          'Discordância técnica com respeito é saudável; ataque pessoal, discriminação e retaliação não são.',
          'Coleguismo não encobre irregularidade; hierarquia não autoriza humilhação.',
        ],
      },
      {
        heading: 'Canais de orientação, denúncia e apuração',
        body: `Diante de dúvida ética, pressão indevida ou irregularidade, o servidor deve usar canais institucionais: chefia imediata quando não envolvida, comissão de ética ou unidade de integridade, ouvidoria, corregedoria e, conforme o caso, órgãos de controle externo e Ministério Público. Canal adequado depende do fato: orientação preventiva para dúvida de conduta; denúncia para irregularidade; apuração disciplinar para infração funcional; comunicação a controle externo quando houver lesão a recursos públicos ou envolvimento da própria chefia.

O registro protege todos: descrever fatos, datas, pessoas, documentos e providências, sem exagero nem omissão, e guardar cópias por meios permitidos. Denúncia de boa-fé não pode gerar retaliação; apuração deve garantir contraditório e ampla defesa ao acusado, sigilo necessário à investigação e decisão fundamentada. A FCC apresenta pressão de superior para liberar benefício sem documentos e pede a conduta: aplicar requisitos, registrar a pressão e procurar canal institucional — obedecer ordem manifestamente ilegal não é dever do servidor, e "cumprir ordem" não afasta responsabilidade por ato ilegal conhecido.`,
        keyPoints: [
          'Dúvida: orientação ética. Irregularidade: ouvidoria/corregedoria/controle. Registrar fatos e documentos.',
          'Ordem manifestamente ilegal não deve ser cumprida; denúncia de boa-fé não pode gerar retaliação.',
        ],
      },
    ],
    glossary: [
      { term: 'Ética pública', definition: 'Conduta orientada por honestidade, interesse público e dignidade, além da legalidade formal.', example: 'Recusar vantagem para acelerar benefício.' },
      { term: 'Conflito de interesses', definition: 'Situação em que interesse privado pode influenciar decisão pública imparcial.', example: 'Analisar processo de familiar próximo.' },
      { term: 'Confidencialidade', definition: 'Dever de proteger informação sigilosa e dado pessoal acessado no serviço.', example: 'Não comentar dados de saúde de segurado.' },
      { term: 'Ouvidoria', definition: 'Canal institucional de manifestação, denúncia e acompanhamento do cidadão e do servidor.', example: 'Relato de pressão indevida com registro.' },
      { term: 'Retaliação', definition: 'Punição ou prejuízo imposto a quem denunciou ou colaborou de boa-fé.', example: 'Retirar atribuições após denúncia de irregularidade.' },
    ],
    concreteExample: {
      title: 'Pressão para liberar benefício sem documentos (estilo FCC)',
      scenario: 'Superior pressiona técnico a implantar benefício de conhecido sem comprovação de tempo de contribuição, dizendo que "depois junta o papel" e que recusar será visto como insubordinação. Colegas sugerem obedecer para evitar conflito.',
      resolution: 'Passo 1 — reconheça a ordem manifestamente contrária aos requisitos legais: benefício exige comprovação e decisão fundamentada; implantar sem documento viola legalidade, impessoalidade, moralidade e ética, e pode gerar responsabilização de quem executa. Passo 2 — aplique o critério igual ao de qualquer segurado, registre a pressão com fatos e datas e busque orientação em canal institucional não envolvido, como comissão de ética, ouvidoria ou corregedoria. Passo 3 — não exponha dados do segurado nem transforme o caso em conflito pessoal; a proteção contra retaliação e a apuração imparcial são deveres da instituição. Obediência devida é a ordem legal, não a ilegal.',
    },
    trap: 'Tratar legalidade formal como suficiente para ato favorecedor, confundir confidencialidade com opacidade do ato, aceitar presente/pressão por hierarquia e encobrir irregularidade em nome de coleguismo.',
    activities: [
      {
        id: 'fix-iprev-gp-ethics-1', type: 'caso_pratico',
        prompt: 'Técnico é designado para analisar benefício de familiar próximo, com quem tem relação de dependência afetiva e financeira. A conduta ética é:',
        options: [
          'Decidir normalmente, pois conhece bem o caso.',
          'Acelerar o processo para demonstrar eficiência.',
          'Pedir vantagem ao familiar para compensar o risco.',
          'Declarar o conflito de interesses e afastar-se da decisão, com registro.',
        ],
        correctIndex: 3,
        feedback: 'Interesse privado que pode influenciar decisão pública exige declaração do conflito e afastamento, preservando impessoalidade e confiança. Conhecer o caso agrava, e não afasta, o conflito.',
      },
      {
        id: 'fix-iprev-gp-ethics-2', type: 'quiz',
        prompt: 'Sobre confidencialidade e transparência, é correto afirmar que:',
        options: [
          'Todo dado de segurado deve ser publicado para garantir transparência.',
          'Critérios e decisões devem ser transparentes, protegendo dado pessoal desnecessário à publicidade.',
          'Sigilo funcional impede qualquer prestação de contas.',
          'Comentar caso de segurado em rede social é permitido sem citar o nome completo.',
        ],
        correctIndex: 1,
        feedback: 'Publicidade é regra para ato e critério; dado pessoal e de saúde recebe proteção por finalidade e necessidade. Nem vazamento travestido de transparência, nem opacidade travestida de sigilo.',
      },
      {
        id: 'fix-iprev-gp-ethics-3', type: 'quiz',
        prompt: 'Ordem superior manifestamente ilegal para conceder benefício sem requisitos deve ser:',
        options: [
          'Cumprida, pois hierarquia afasta responsabilidade.',
          'Cumprida apenas se registrada em e-mail.',
          'Cumprida se o beneficiário for conhecido da chefia.',
          'Não cumprida, com registro dos fatos e busca de canal institucional.',
        ],
        correctIndex: 3,
        feedback: 'Obediência devida alcança ordem legal. Ordem manifestamente ilegal não deve ser executada; o servidor registra a pressão e aciona canal de orientação/apuração, protegido contra retaliação.',
      },
      {
        id: 'fix-iprev-gp-ethics-4', type: 'quiz',
        prompt: 'Discordância técnica entre servidores sobre interpretação de procedimento, tratada com argumentos e respeito:',
        options: [
          'É legítima e pode melhorar a decisão, sem se confundir com ataque pessoal.',
          'Configura assédio moral automaticamente.',
          'Deve ser punida como insubordinação.',
          'Autoriza boicote ao colega divergente.',
        ],
        correctIndex: 0,
        feedback: 'Divergência técnica respeitosa é parte do trabalho e da qualidade da decisão. Assédio envolve abuso e humilhação; boicote e retaliação são violações, não instrumentos de debate.',
      },
    ],
  },
};
