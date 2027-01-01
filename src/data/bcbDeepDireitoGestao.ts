import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado BCB (Técnico do Banco Central, Edital 02/2026, FGV):
 * Direito Constitucional/Administrativo (dir-1..dir-5), Gestão Pública
 * (gp-1..gp-4) e Gestão de Pessoas (gpe-1..gpe-4), conforme os details
 * de syllabus.ts. Expande os guias detailedGuidesPart2/studyLibrary.
 */
export const BCB_DEEP_DIREITO_GESTAO: IbgeDeepContentMap = {
  'dir-1': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Princípios fundamentais (arts. 1º a 4º): a arquitetura do Estado',
        body: `A CF/88 abre declarando que a República Federativa do Brasil se constitui em Estado Democrático de Direito e enumera seus fundamentos no art. 1º: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político. Não confunda fundamentos (art. 1º, o que sustenta) com objetivos (art. 3º, o que se busca): construir sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; promover o bem de todos, sem preconceitos. A FGV adora deslocar um item de um artigo para outro — "erradicar a pobreza" é objetivo, não fundamento; "dignidade da pessoa humana" é fundamento, não objetivo.

O art. 2º consagra a separação dos Poderes (Legislativo, Executivo e Judiciário, independentes e harmônicos), e o art. 4º fixa os princípios das relações internacionais: independência nacional, prevalência dos direitos humanos, autodeterminação dos povos, não intervenção, igualdade entre os Estados, defesa da paz, solução pacífica dos conflitos, repúdio ao terrorismo e ao racismo, cooperação entre os povos e concessão de asilo político. Repare no par que a banca troca: asilo político está no art. 4º; já a extradição e a expulsão são tratadas no art. 5º.`,
        keyPoints: [
          'Art. 1º fundamentos: soberania, cidadania, dignidade, valores sociais do trabalho/livre iniciativa, pluralismo político.',
          'Art. 3º objetivos: verbos no infinitivo (construir, garantir, erradicar, promover).',
          'Art. 4º: prevalência dos direitos humanos e asilo político regem as relações internacionais.',
        ],
      },
      {
        heading: 'Art. 5º: direitos individuais e coletivos que a FGV realmente cobra',
        body: `O caput do art. 5º garante a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade, a brasileiros e a estrangeiros residentes no País — e o STF estende a proteção a estrangeiros em trânsito. Três regras de leitura resolvem metade das questões: (i) ninguém é obrigado a fazer ou deixar de fazer algo senão em virtude de lei (legalidade, inciso II); (ii) as normas definidoras de direitos e garantias fundamentais têm aplicação imediata (§ 1º), ou seja, não dependem de lei regulamentadora para produzir efeitos, embora alguns incisos sejam de eficácia contida; (iii) direitos fundamentais não são absolutos — admitem ponderação e restrição proporcional quando colidem entre si.

Nos incisos, priorize os de cobrança repetida: igualdade formal entre homens e mulheres (I); livre manifestação do pensamento, vedado o anonimato (IV); liberdade de consciência e crença, com escusa de consciência (VI e VIII); inviolabilidade do domicílio (XI) — ingresso sem consentimento só em flagrante delito, desastre, socorro ou, durante o dia, por determinação judicial; sigilo de correspondência e comunicações (XII) — interceptação telefônica só por ordem judicial, para investigação criminal ou instrução processual penal; devido processo legal (LIV), contraditório e ampla defesa (LV); proibição de provas ilícitas (LVI); presunção de inocência até o trânsito em julgado (LVII); penas vedadas (XLVII): morte (salvo guerra declarada), perpétua, trabalhos forçados, banimento e cruéis; e a regra de que a lei penal não retroagirá, salvo para beneficiar o réu (XL).`,
        keyPoints: [
          'Aplicação imediata (§ 1º) não significa direito absoluto: há ponderação em caso de colisão.',
          'Domicílio: ordem judicial só autoriza ingresso durante o dia; flagrante/desastre/socorro, a qualquer hora.',
          'Interceptação telefônica: ordem judicial + finalidade penal (investigação ou instrução).',
        ],
        callout: 'Troca clássica da FGV: "a casa é asilo inviolável, podendo a autoridade ingressar à noite com ordem judicial". Errado: com ordem judicial, só durante o dia.',
      },
      {
        heading: 'Remédios constitucionais dentro do art. 5º',
        body: `Os remédios são garantias instrumentais — meios de proteger direitos. Habeas corpus (LXVIII) protege a liberdade de locomoção contra violência ou coação ilegal ou abuso de poder; é gratuito e pode ser impetrado por qualquer pessoa. Habeas data (LXXII) assegura conhecimento ou retificação de informações relativas à pessoa do impetrante constantes de registros de entidades governamentais ou de caráter público; também é gratuito, mas a jurisprudência exige prévio requerimento administrativo indeferido ou não atendido. Mandado de segurança (LXIX) protege direito líquido e certo, não amparado por habeas corpus ou habeas data, contra ato ilegal ou abusivo de autoridade; exige prova pré-constituída (não há dilação probatória) e tem prazo decadencial de 120 dias da ciência do ato. Mandado de segurança coletivo (LXX) pode ser impetrado por partido político com representação no Congresso, organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano.

Completam o quadro: mandado de injunção (LXXI), cabível quando a falta de norma regulamentadora torna inviável o exercício de direito constitucional; ação popular (LXXIII), proposta por qualquer cidadão para anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente ou ao patrimônio histórico e cultural, com isenção de custas salvo má-fé comprovada. O critério de escolha é sempre o bem protegido: locomoção → HC; dados pessoais → HD; direito líquido e certo residual → MS; omissão regulamentadora → MI; patrimônio público/moralidade → ação popular.`,
        keyPoints: [
          'HC e HD são gratuitos; MS exige prova pré-constituída e prazo de 120 dias.',
          'Ação popular: legitimado é o cidadão (eleitor), não "qualquer pessoa".',
          'MI ataca a falta de norma regulamentadora; MS ataca ato de autoridade.',
        ],
        codeBlock: `REMÉDIO          | PROTEGE                    | DETALHE FGV
Habeas corpus    | liberdade de locomoção     | gratuito; qualquer pessoa
Habeas data      | dados pessoais do impetrante| gratuito; exige recusa prévia
Mandado segurança| direito líquido e certo    | 120 dias; prova pré-constituída
Mand. injunção   | direito inviável sem norma | ataca omissão regulamentadora
Ação popular     | patrimônio/moralidade      | legitimado: cidadão`,
      },
      {
        heading: 'Tratados de direitos humanos e abertura do catálogo (§§ 2º e 3º)',
        body: `O § 2º do art. 5º estabelece que os direitos expressos na Constituição não excluem outros decorrentes do regime e dos princípios por ela adotados ou dos tratados internacionais de que o Brasil seja parte — é a cláusula de abertura material do catálogo. O § 3º, incluído pela EC 45/2004, prevê que tratados e convenções internacionais sobre direitos humanos aprovados, em cada Casa do Congresso, em dois turnos, por três quintos dos votos dos respectivos membros, serão equivalentes às emendas constitucionais.

O STF firmou ainda que tratados de direitos humanos aprovados pelo rito comum têm status supralegal: estão acima das leis ordinárias, mas abaixo da Constituição. A consequência prática mais cobrada é a ilicitude da prisão civil do depositário infiel, porque o Pacto de San José da Costa Rica só admite prisão civil por dívida alimentar, paralisando a eficácia da parte final do inciso LXVII do art. 5º. Em prova: tratado de DH + rito de emenda = status constitucional; tratado de DH + rito comum = supralegal; tratado comum (sem DH) = força de lei ordinária.`,
        keyPoints: [
          '§ 2º: catálogo aberto — há direitos fundamentais fora do texto expresso.',
          '§ 3º: rito de emenda (2 turnos, 3/5, nas duas Casas) = equivalência a emenda.',
          'Tratado de DH sem rito especial: status supralegal (STF).',
        ],
      },
      {
        heading: 'Direitos sociais (arts. 6º a 11): rol, trabalho e organização coletiva',
        body: `O art. 6º elenca os direitos sociais: educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância e assistência aos desamparados. São direitos de segunda dimensão, que exigem prestações positivas do Estado — por isso a FGV os opõe aos direitos individuais, de abstenção estatal, e testa se o candidato sabe que a reserva do possível não autoriza simplesmente ignorar o mínimo existencial.

O art. 7º detalha direitos dos trabalhadores urbanos e rurais: proteção contra despedida arbitrária, seguro-desemprego, FGTS, salário mínimo capaz de atender às necessidades vitais, décimo terceiro salário, remuneração do trabalho noturno superior à do diurno, repouso semanal remunerado, férias anuais com pelo menos um terço a mais, licença à gestante de 120 dias, licença-paternidade, aviso prévio proporcional ao tempo de serviço (mínimo de 30 dias) e prescrição de cinco anos para créditos trabalhistas, até o limite de dois anos após a extinção do contrato. O art. 8º trata da livre associação sindical (vedada autorização estatal para fundação, salvo registro; ninguém é obrigado a filiar-se ou manter-se filiado; unicidade sindical na mesma base territorial, não inferior à área de um Município). O art. 9º assegura o direito de greve, cabendo aos trabalhadores decidir sobre oportunidade e interesses a defender, com atendimento dos serviços essenciais. O art. 11 garante, nas empresas com mais de 200 empregados, a eleição de um representante para entendimento direto com os empregadores.`,
        keyPoints: [
          'Art. 6º é rol exemplificativo de prestações sociais; art. 7º é o núcleo trabalhista.',
          'Férias: remuneração + pelo menos 1/3; gestante: 120 dias; aviso prévio: mínimo 30 dias.',
          'Prescrição trabalhista: 5 anos, até 2 anos após o fim do contrato.',
          'Representante dos empregados: empresas com mais de 200 empregados (art. 11).',
        ],
      },
      {
        heading: 'Como a FGV monta a questão deste tópico',
        body: `O padrão é o caso concreto curto com quatro alternativas que trocam um detalhe: o horário do ingresso no domicílio, o legitimado da ação popular, o status do tratado, o item que migra do art. 1º para o art. 3º, ou a afirmação de que um direito fundamental é absoluto e insuscetível de restrição. A defesa é ler a alternativa procurando o termo trocado: sujeito (cidadão × qualquer pessoa), tempo (dia × noite; 120 dias), finalidade (investigação penal × processo administrativo) e hierarquia (emenda × supralegal × lei).

Também aparece a questão de classificação: direitos de primeira dimensão (liberdades), segunda (sociais/prestações) e terceira (solidariedade, como meio ambiente). Não trate a classificação como compartimentos estanques — a própria banca reconhece a indivisibilidade —, mas saiba posicionar o exemplo dado. Por fim, lembre que direitos e garantias individuais constam das cláusulas pétreas (art. 60, § 4º, IV): nem emenda constitucional pode aboli-los, o que não impede regulamentação proporcional.`,
        keyPoints: [
          'Procure o termo trocado: sujeito, prazo, horário, finalidade, hierarquia.',
          'Cláusula pétrea veda abolir direitos individuais; não veda toda regulamentação.',
        ],
      },
    ],
    glossary: [
      { term: 'Fundamentos × objetivos', definition: 'Fundamentos (art. 1º) sustentam o Estado Democrático de Direito; objetivos (art. 3º) indicam as metas a alcançar.' },
      { term: 'Direito líquido e certo', definition: 'Direito demonstrável de plano, com prova pré-constituída, sem necessidade de dilação probatória; requisito do mandado de segurança.' },
      { term: 'Status supralegal', definition: 'Posição dos tratados de direitos humanos aprovados pelo rito comum: acima das leis, abaixo da Constituição.' },
      { term: 'Cláusula pétrea', definition: 'Limite material ao poder de emenda (art. 60, § 4º); inclui os direitos e garantias individuais.' },
      { term: 'Reserva do possível', definition: 'Argumento de limitação orçamentária à efetivação de direitos sociais, que não afasta o mínimo existencial.' },
    ],
    concreteExample: {
      title: 'Ingresso noturno e dados pessoais no mesmo caso',
      scenario: 'Às 23h, agentes públicos ingressam na casa de Maria munidos de ordem judicial para cumprir diligência comum, sem flagrante, desastre ou socorro. Semanas depois, Maria pede a um órgão público acesso aos dados que ele mantém sobre ela e tem o pedido negado sem justificativa.',
      resolution: 'O ingresso foi inconstitucional: a ordem judicial só autoriza a entrada durante o dia (art. 5º, XI); à noite, sem consentimento, só flagrante, desastre ou socorro. Já a negativa de acesso aos próprios dados pode ser atacada por habeas data (art. 5º, LXXII), gratuito, justamente porque houve recusa administrativa prévia. Não caberia habeas corpus (não há locomoção em jogo) nem mandado de segurança como via específica dos dados pessoais.',
    },
    trap: 'A FGV afirma que "os direitos fundamentais são absolutos e de aplicação imediata, não admitindo qualquer restrição". A primeira metade é falsa: aplicação imediata (§ 1º) convive com ponderação e restrições proporcionais em caso de colisão.',
    activities: [
      {
        id: 'dir1-a1', type: 'quiz',
        prompt: 'Assinale a alternativa que indica corretamente um fundamento da República (art. 1º) e um objetivo fundamental (art. 3º), respectivamente:',
        options: ['Erradicar a pobreza; dignidade da pessoa humana.', 'Prevalência dos direitos humanos; pluralismo político.', 'Dignidade da pessoa humana; erradicar a pobreza e reduzir as desigualdades.', 'Pluralismo político; concessão de asilo político.'],
        correctIndex: 2,
        feedback: 'Dignidade da pessoa humana é fundamento (art. 1º, III); erradicar a pobreza e reduzir desigualdades é objetivo (art. 3º, III). Prevalência dos direitos humanos e asilo político são princípios das relações internacionais (art. 4º).',
      },
      {
        id: 'dir1-a2', type: 'caso_pratico',
        prompt: 'Servidor tem negado, sem fundamentação, o acesso a informações sobre si mesmo constantes de cadastro de órgão público. O remédio constitucional específico é:',
        options: ['Habeas corpus, por envolver liberdade individual.', 'Habeas data, por se tratar de dados pessoais do próprio impetrante.', 'Ação popular, por envolver órgão público.', 'Mandado de injunção, por omissão do órgão.'],
        correctIndex: 1,
        feedback: 'Habeas data (art. 5º, LXXII) protege o acesso e a retificação de informações relativas à pessoa do impetrante em registros governamentais ou de caráter público, sendo gratuito e exigindo recusa prévia.',
      },
      {
        id: 'dir1-a3', type: 'quiz',
        prompt: 'Tratado internacional de direitos humanos aprovado pelo Congresso pelo rito comum (sem os dois turnos e 3/5 do art. 5º, § 3º) possui, segundo o STF, status:',
        options: ['Constitucional, equivalente a emenda.', 'De lei complementar, em qualquer hipótese.', 'Infralegal, equivalente a decreto.', 'Supralegal, acima das leis e abaixo da Constituição.'],
        correctIndex: 3,
        feedback: 'Sem o rito especial do § 3º, o tratado de direitos humanos tem status supralegal na jurisprudência do STF; com o rito (2 turnos, 3/5 nas duas Casas), equivale a emenda constitucional.',
      },
      {
        id: 'dir1-a4', type: 'quiz',
        prompt: 'Sobre os direitos sociais e do trabalho (arts. 6º e 7º), é correto afirmar que:',
        options: ['As férias são remuneradas com pelo menos um terço a mais que o salário normal.', 'As férias anuais são remuneradas sem acréscimo, salvo previsão em acordo coletivo.', 'A licença à gestante é de 90 dias, prorrogável por lei ordinária.', 'O aviso prévio proporcional pode ser inferior a 30 dias para contratos curtos.'],
        correctIndex: 0,
        feedback: 'O art. 7º, XVII, garante férias anuais remuneradas com pelo menos um terço a mais; a licença à gestante é de 120 dias (XVIII) e o aviso prévio proporcional tem mínimo de 30 dias (XXI).',
      },
    ],
  },
  'dir-2': {
    readTimeMin: 20,
    sections: [
      {
        heading: 'Art. 37, caput: o LIMPE e seu alcance',
        body: `A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do DF e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência. Cada um tem um teste próprio em prova. Legalidade: o administrador só faz o que a lei autoriza ou determina — o inverso da autonomia privada do particular, que pode fazer tudo o que a lei não proíbe. Impessoalidade: atuação voltada ao interesse público, sem favorecimento nem perseguição, e sem promoção pessoal do agente (a publicidade dos atos não pode conter nomes, símbolos ou imagens de promoção pessoal, § 1º). Moralidade: conduta ética e de boa-fé, que vai além da mera legalidade formal — ato legal na forma pode ser imoral no desvio de finalidade. Publicidade: regra de transparência, com sigilo apenas nas hipóteses constitucionais; é também condição de eficácia de muitos atos. Eficiência: busca de resultados com qualidade e economicidade, sem atropelar os demais princípios — eficiência não autoriza violar legalidade.

A FGV gosta de pedir o princípio violado no caso concreto: nomear parente para cargo de confiança atenta contra impessoalidade/moralidade; esconder contrato sem fundamento fere publicidade; gastar o dobro sem justificativa fere eficiência/economicidade. Guarde que os cinco são expressos no caput; princípios como razoabilidade, proporcionalidade e segurança jurídica são implícitos ou previstos em lei (ex.: Lei 9.784/1999), e a banca pode testar essa origem.`,
        keyPoints: [
          'Legalidade administrativa: só o que a lei autoriza; particular: tudo o que a lei não proíbe.',
          'Publicidade não pode virar promoção pessoal (§ 1º do art. 37).',
          'Eficiência não legitima ilegalidade: os princípios se aplicam em conjunto.',
        ],
      },
      {
        heading: 'Art. 37, incisos: concurso, acumulação, teto e responsabilidade',
        body: `Cargos, empregos e funções públicas são acessíveis aos brasileiros que preencham os requisitos legais e aos estrangeiros na forma da lei (I). A investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos (II), ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração. O concurso tem validade de até dois anos, prorrogável uma vez por igual período (III), e o aprovado tem prioridade sobre novos concursados durante esse prazo (IV). Funções de confiança são exercidas exclusivamente por servidores ocupantes de cargo efetivo; cargos em comissão destinam-se apenas a atribuições de direção, chefia e assessoramento (V). Contratação por tempo determinado só para atender a necessidade temporária de excepcional interesse público, nos casos previstos em lei (IX).

A acumulação remunerada de cargos públicos é vedada (XVI), salvo, havendo compatibilidade de horários: dois cargos de professor; um cargo de professor com outro técnico ou científico; e dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas. A vedação alcança também empregos e funções em autarquias, fundações, empresas públicas, sociedades de economia mista e subsidiárias (XVII). A remuneração e o subsídio não podem exceder o subsídio mensal dos Ministros do STF (XI, o teto), e a remuneração dos servidores é irredutível (XV), ressalvadas as hipóteses constitucionais. Obras, serviços, compras e alienações dependem, em regra, de licitação pública (XXI). Por fim, as pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos respondem objetivamente pelos danos que seus agentes causarem a terceiros, assegurado o direito de regresso contra o responsável em caso de dolo ou culpa (§ 6º); e os atos de improbidade importam suspensão dos direitos políticos, perda da função pública, indisponibilidade dos bens e ressarcimento ao erário (§ 4º).`,
        keyPoints: [
          'Concurso: validade até 2 anos + 1 prorrogação por igual período.',
          'Acumulação só nas três exceções do inciso XVI, com compatibilidade de horários e respeito ao teto.',
          'Responsabilidade civil do Estado: objetiva; regresso contra o agente exige dolo ou culpa.',
        ],
        codeBlock: `ACUMULAÇÃO PERMITIDA (art. 37, XVI) — sempre com horários compatíveis:
1) dois cargos de professor
2) um de professor + outro técnico ou científico
3) dois privativos de profissionais de saúde (profissão regulamentada)
Fora disso: vedada, inclusive em empresas públicas e sociedades de
economia mista (XVII). Teto: subsídio dos Ministros do STF (XI).`,
      },
      {
        heading: 'Servidores civis: arts. 38 a 41 e a estabilidade',
        body: `O art. 38 disciplina o servidor público no exercício de mandato eletivo: investido em mandato federal, estadual ou distrital, fica afastado do cargo; prefeito pode optar pela remuneração; vereador, havendo compatibilidade de horários, acumula as remunerações, e sem compatibilidade aplica-se a regra do afastamento com opção. Em qualquer caso, o tempo de serviço é contado para todos os efeitos legais, exceto promoção por merecimento, e os valores são considerados para benefício previdenciário.

O art. 39 prevê regime jurídico e planos de carreira, conselho de política de administração e remuneração de pessoal e escolas de governo para formação e aperfeiçoamento. O art. 40 trata do regime próprio de previdência dos servidores titulares de cargos efetivos, de caráter contributivo e solidário — para este tópico, retenha a estrutura (regime próprio distinto do regime geral) sem decorar regras de transição, que foram profundamente alteradas por emendas. O art. 41 é o mais cobrado: são estáveis, após três anos de efetivo exercício, os servidores nomeados para cargo de provimento efetivo em virtude de concurso público; como condição para adquirir a estabilidade, é obrigatória a avaliação especial de desempenho por comissão instituída para essa finalidade. O servidor estável só perde o cargo mediante sentença judicial transitada em julgado, processo administrativo com ampla defesa, ou procedimento de avaliação periódica de desempenho insuficiente (assegurada ampla defesa), além da hipótese de corte de despesas de pessoal do art. 169, § 4º. Invalidada por sentença a demissão, o servidor é reintegrado e o eventual ocupante da vaga, se estável, é reconduzido ao cargo de origem ou posto em disponibilidade. Extinto o cargo ou declarada sua desnecessidade, o servidor estável fica em disponibilidade com remuneração proporcional ao tempo de serviço.`,
        keyPoints: [
          'Estabilidade: 3 anos de efetivo exercício + avaliação especial de desempenho.',
          'Perda do cargo estável: sentença transitada, PAD com ampla defesa, avaliação periódica insuficiente, corte do art. 169.',
          'Disponibilidade: remuneração proporcional ao tempo de serviço.',
        ],
        callout: 'Estabilidade não é vitaliciedade: vitaliciedade é garantia de magistrados, membros do MP e de Tribunais de Contas; o servidor estável pode perder o cargo nas hipóteses constitucionais.',
      },
      {
        heading: 'Poder Legislativo e Executivo da União',
        body: `O Poder Legislativo federal é exercido pelo Congresso Nacional, composto pela Câmara dos Deputados e pelo Senado Federal (art. 44). A Câmara representa o povo, com deputados eleitos pelo sistema proporcional, mandato de quatro anos (art. 45). O Senado representa os Estados e o DF, com três senadores por unidade federativa, mandato de oito anos e renovação alternada de um e dois terços a cada quatro anos (art. 46). As atribuições exclusivas do Congresso estão no art. 49 (ex.: resolver definitivamente sobre tratados, autorizar o Presidente a declarar guerra, sustar atos normativos do Executivo que exorbitem do poder regulamentar); as privativas do Senado, no art. 52 — entre elas, aprovar previamente, por voto secreto após arguição pública, a escolha de autoridades como os diretores do Banco Central, tema diretamente ligado ao órgão do concurso. O controle externo da Administração é exercido pelo Congresso com o auxílio do Tribunal de Contas da União (art. 71).

O Poder Executivo é exercido pelo Presidente da República, auxiliado pelos Ministros de Estado (art. 76), com mandato de quatro anos. O art. 84 lista suas atribuições privativas: nomear e exonerar Ministros, exercer a direção superior da administração federal, sancionar/vetar/promulgar leis, expedir decretos e regulamentos para fiel execução das leis, vetar projetos, conceder indulto e comutar penas, entre outras. As medidas provisórias (art. 62) exigem relevância e urgência, têm força de lei e vigência de 60 dias prorrogáveis uma vez por igual período, com vedações materiais expressas (ex.: matéria penal, direitos políticos, orçamento salvo crédito extraordinário). Decreto regulamentar não pode inovar na ordem jurídica criando obrigações sem lei — esse é um erro que a FGV planta com frequência.`,
        keyPoints: [
          'Câmara: povo, proporcional, 4 anos. Senado: Estados/DF, 3 por unidade, 8 anos.',
          'Senado aprova previamente diretores do Banco Central (art. 52).',
          'Medida provisória: relevância + urgência; 60 + 60 dias; vedações materiais no art. 62.',
        ],
      },
      {
        heading: 'Poder Judiciário e freios e contrapesos',
        body: `São órgãos do Poder Judiciário (art. 92): STF, CNJ, STJ, Tribunais Regionais Federais e juízes federais, Tribunais e juízes do trabalho, eleitorais, militares, e Tribunais e juízes dos Estados e do DF. Ao Judiciário é assegurada autonomia administrativa e financeira (art. 99). Os juízes gozam de vitaliciedade (perda do cargo só por sentença judicial transitada em julgado, após dois anos de exercício no primeiro grau), inamovibilidade (salvo interesse público) e irredutibilidade de subsídio (art. 95) — e sofrem vedações como exercer outro cargo (salvo um de magistério) e dedicar-se a atividade político-partidária. O STF é o guardião da Constituição (art. 102); o STJ uniformiza a interpretação da lei federal (art. 105). O CNJ exerce controle administrativo, financeiro e disciplinar do Judiciário, sem função jurisdicional — ele não julga causas nem revê decisões judiciais de mérito.

A separação de Poderes funciona com freios e contrapesos: o Executivo veta leis, o Legislativo derruba o veto e fiscaliza com o TCU, o Senado aprova autoridades, o Judiciário controla a constitucionalidade e a legalidade dos atos dos demais. Em prova, a pergunta costuma ser "quem pode fazer o quê": sustar ato normativo exorbitante é do Congresso (art. 49, V); declarar inconstitucionalidade em controle concentrado é do STF; julgar contas do Presidente é do Congresso, com parecer prévio do TCU, enquanto julgar contas dos administradores é do próprio TCU.`,
        keyPoints: [
          'CNJ controla administração/finanças/disciplina; não exerce jurisdição.',
          'Garantias da magistratura: vitaliciedade, inamovibilidade, irredutibilidade.',
          'Controle externo: Congresso + TCU; contas do Presidente são julgadas pelo Congresso.',
        ],
      },
    ],
    glossary: [
      { term: 'Cargo em comissão', definition: 'Cargo de livre nomeação e exoneração, destinado apenas a direção, chefia e assessoramento (art. 37, V).' },
      { term: 'Função de confiança', definition: 'Função exercida exclusivamente por servidor ocupante de cargo efetivo (art. 37, V).' },
      { term: 'Estabilidade', definition: 'Garantia do servidor efetivo após 3 anos e avaliação especial; perda só nas hipóteses constitucionais.' },
      { term: 'Responsabilidade objetiva', definition: 'Dever de indenizar independentemente de culpa, aplicável ao Estado pelos danos de seus agentes (art. 37, § 6º).' },
      { term: 'Freios e contrapesos', definition: 'Mecanismos recíprocos de controle entre os Poderes, como veto, derrubada de veto e controle de constitucionalidade.' },
    ],
    concreteExample: {
      title: 'Acumulação, teto e nomeação no BCB',
      scenario: 'Técnico do Banco Central, ocupante de cargo efetivo, é aprovado em concurso para professor de universidade federal e pretende acumular os dois cargos, com horários compatíveis. No mesmo mês, o Presidente indica um diretor do BCB e afirma que a nomeação independe de qualquer aprovação.',
      resolution: 'A acumulação é, em regra, vedada (art. 37, XVI); a exceção exige um cargo de professor com outro técnico ou científico — a banca examinaria se o cargo de técnico se enquadra como técnico/científico e se há compatibilidade de horários e respeito ao teto; sem esse enquadramento, a acumulação é ilícita. Já a nomeação de diretor do Banco Central depende de aprovação prévia do Senado Federal, por voto secreto após arguição pública (art. 52), de modo que a afirmação presidencial está errada.',
    },
    trap: 'A FGV troca função de confiança por cargo em comissão: função de confiança é exclusiva de servidor efetivo; cargo em comissão é de livre nomeação, mas só para direção, chefia e assessoramento. Outra troca comum: dizer que o concurso vale "dois anos, prorrogável quantas vezes necessário" — é uma única prorrogação por igual período.',
    activities: [
      {
        id: 'dir2-a1', type: 'quiz',
        prompt: 'Sobre o concurso público (art. 37, II a IV), é correto afirmar que:',
        options: ['A validade é de quatro anos, improrrogável.', 'A validade é de até dois anos, prorrogável uma vez por igual período.', 'O aprovado pode ser preterido por novo concursado durante a validade.', 'Cargo em comissão também exige concurso de provas e títulos.'],
        correctIndex: 1,
        feedback: 'O art. 37, III, fixa validade de até dois anos, prorrogável uma vez por igual período, e o inciso IV dá prioridade ao aprovado durante esse prazo; cargos em comissão são de livre nomeação e exoneração.',
      },
      {
        id: 'dir2-a2', type: 'caso_pratico',
        prompt: 'Veículo oficial, conduzido por servidor sem culpa comprovada, causa dano a terceiro por falha mecânica imprevisível na condução, mas ligada ao serviço. A responsabilidade do Estado é:',
        options: ['Inexistente, pois não houve culpa do agente.', 'Subjetiva, dependendo de prova de dolo do servidor.', 'Objetiva, cabendo regresso apenas se houver dolo ou culpa do agente.', 'Exclusiva do servidor, por ser ele o condutor.'],
        correctIndex: 2,
        feedback: 'Pelo art. 37, § 6º, a pessoa jurídica de direito público responde objetivamente pelos danos de seus agentes a terceiros; o direito de regresso contra o agente exige dolo ou culpa.',
      },
      {
        id: 'dir2-a3', type: 'quiz',
        prompt: 'O servidor estável somente perderá o cargo, entre outras hipóteses constitucionais, mediante:',
        options: ['Decisão discricionária da chefia, sem processo.', 'Simples extinção do cargo, sem disponibilidade.', 'Avaliação especial de desempenho, a qualquer tempo.', 'Processo administrativo em que lhe seja assegurada ampla defesa.'],
        correctIndex: 3,
        feedback: 'O art. 41, § 1º, prevê sentença judicial transitada em julgado, processo administrativo com ampla defesa e avaliação periódica insuficiente; extinto o cargo, o estável fica em disponibilidade com remuneração proporcional.',
      },
      {
        id: 'dir2-a4', type: 'quiz',
        prompt: 'Compete privativamente ao Senado Federal:',
        options: ['Aprovar previamente a escolha de diretores do Banco Central, após arguição pública.', 'Sustar atos normativos do Executivo que exorbitem do poder regulamentar.', 'Julgar as contas prestadas anualmente pelo Presidente da República.', 'Exercer o controle de constitucionalidade concentrado.'],
        correctIndex: 0,
        feedback: 'O art. 52 atribui ao Senado aprovar previamente, por voto secreto após arguição pública, autoridades como diretores do Banco Central; sustar ato exorbitante e julgar contas do Presidente são do Congresso (art. 49).',
      },
    ],
  },
  'dir-3': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Conceito e fronteiras: ato administrativo, fato e ato da Administração',
        body: `Ato administrativo é a declaração unilateral do Estado (ou de quem lhe faça as vezes), no exercício de prerrogativas públicas, que produz efeitos jurídicos imediatos e está sujeita a controle judicial. Cada elemento da definição é testável: é declaração de vontade (não mero fato, como a construção de uma ponte, que é fato administrativo); é unilateral (difere do contrato administrativo, bilateral); emana no exercício de função pública (difere dos atos de direito privado da Administração, como locar um imóvel em regime comum); e produz efeitos jurídicos (difere dos atos meramente materiais ou de opinião sem efeito, embora pareceres possam integrar o procedimento).

Nem todo ato da Administração é ato administrativo em sentido estrito: atos políticos ou de governo (ex.: sanção de lei, nomeação de Ministro), atos legislativos e atos jurisdicionais ficam fora do conceito clássico, ainda que sujeitos a controles próprios. Também se distinguem atos administrativos de atos de gestão e de expediente: um despacho de mero encaminhamento não decide nada e, por isso, em regra não é impugnável isoladamente. A FGV costuma dar um exemplo e pedir a classificação — comece perguntando: há declaração de vontade estatal com efeito jurídico sob regime público? Se sim, é ato administrativo.`,
        keyPoints: [
          'Ato = declaração de vontade com efeito jurídico; fato = acontecimento material.',
          'Contrato é bilateral; ato administrativo é unilateral.',
          'Ato de mero expediente não decide e, em regra, não se impugna isoladamente.',
        ],
      },
      {
        heading: 'Requisitos/elementos: COFIFOMO e o que é vinculado ou discricionário',
        body: `A doutrina clássica lista cinco requisitos de validade: competência, finalidade, forma, motivo e objeto (COFIFOMO). Competência é o poder legal atribuído ao agente; é irrenunciável, imprescritível e admite delegação e avocação quando a lei não as veda — pela Lei 9.784/1999, não se delegam atos de caráter normativo, decisão de recursos administrativos nem competência exclusiva. Finalidade é o resultado de interesse público buscado; o desvio de finalidade vicia o ato ainda que a forma esteja perfeita. Forma é o revestimento exterior, em regra escrita e motivada; só é essencial quando a lei a impõe como condição de validade. Motivo é o pressuposto de fato e de direito que autoriza o ato. Objeto (conteúdo) é o efeito jurídico imediato: conceder, negar, nomear, punir.

Competência, finalidade e forma são, em regra, elementos vinculados: a lei os predetermina. Motivo e objeto podem ser vinculados ou discricionários: há discricionariedade quando a lei confere margem de escolha quanto à conveniência e oportunidade (mérito administrativo), dentro dos limites legais. Discricionariedade não é liberdade total: o ato continua controlável quanto à legalidade, à finalidade, à proporcionalidade e aos motivos declarados. Pela teoria dos motivos determinantes, se a Administração declara um motivo, fica vinculada a ele: motivo inexistente ou falso invalida o ato, mesmo que ele pudesse ter sido praticado por outra razão — é o caso clássico da exoneração de comissionado motivada por "extinção da vaga" seguida de nomeação de outra pessoa para a mesma vaga.`,
        keyPoints: [
          'COFIFOMO: competência, finalidade, forma, motivo, objeto.',
          'Não se delega: ato normativo, decisão de recurso, competência exclusiva (Lei 9.784/1999).',
          'Motivo declarado vincula: motivo falso ou inexistente invalida o ato.',
        ],
        codeBlock: `ELEMENTO    | PERGUNTA-GUIA                    | VÍCIO TÍPICO
Competência | quem pode praticar?              | agente sem atribuição legal
Finalidade  | para que fim público?            | desvio de finalidade
Forma       | como deve ser exteriorizado?     | ausência de forma essencial
Motivo      | por que (fato + direito)?        | motivo falso/inexistente
Objeto      | o que o ato decide/produz?       | objeto ilícito ou impossível`,
      },
      {
        heading: 'Atributos: PATI, com os limites de cada um',
        body: `Os atributos distinguem o ato administrativo dos atos privados. Presunção de legitimidade e veracidade: o ato presume-se conforme a lei e verdadeiros os fatos alegados, até prova em contrário — é presunção relativa (juris tantum), que transfere ao administrado o ônus de impugnar, mas não torna o ato inatacável. Imperatividade (coercibilidade): o ato impõe obrigações unilateralmente, independentemente da concordância do destinatário; nem todo ato a possui (uma licença requerida pelo interessado não "impõe" nada a ele). Autoexecutoriedade: a Administração pode executar diretamente suas decisões, sem ordem judicial prévia, quando a lei autoriza ou em situação de urgência — não é atributo universal: cobrança de multa, por exemplo, depende de execução fiscal se não houver pagamento. Tipicidade: o ato deve corresponder a uma figura previamente definida em lei, com resultado determinado, o que limita a criatividade administrativa, sobretudo nos atos punitivos.

A banca explora os exageros: "presunção absoluta de legitimidade" (falso), "todo ato é autoexecutório" (falso), "imperatividade significa que o ato não pode ser questionado" (falso). Guarde o par: presunção relativa + controle judicial sempre possível (art. 5º, XXXV, CF).`,
        keyPoints: [
          'PATI: presunção de legitimidade, autoexecutoriedade, tipicidade, imperatividade.',
          'Presunção é relativa: admite prova em contrário e controle judicial.',
          'Autoexecutoriedade depende de previsão legal ou urgência.',
        ],
      },
      {
        heading: 'Classificação: os eixos que aparecem em prova',
        body: `Quanto aos destinatários, atos gerais (normativos, atingem indeterminados, ex.: regulamento) e individuais (destinatário certo, ex.: nomeação). Quanto ao alcance, internos (dentro da Administração) e externos (produzem efeitos fora dela). Quanto à formação, simples (uma só vontade), complexo (conjugação de vontades de órgãos distintos para um único ato, ex.: aposentadoria que depende de registro pelo Tribunal de Contas) e composto (ato principal que depende de outro ato acessório de aprovação/homologação para produzir efeitos). Quanto aos efeitos, constitutivos (criam/modificam/extinguem situações), declaratórios (reconhecem situação preexistente) e enunciativos (atestam ou opinam: certidões, atestados, pareceres). Quanto à exequibilidade, perfeito (completou o ciclo de formação), imperfeito, pendente (aguarda condição/termo) e consumado (já produziu todos os efeitos).

Quanto às espécies, a classificação de Hely Lopes Meirelles, muito cobrada, divide em: normativos (decretos, regulamentos, resoluções), ordinatórios (instruções, circulares, ordens de serviço — disciplina interna), negociais (licença, autorização, permissão — consentimento da Administração), enunciativos (certidão, atestado, parecer) e punitivos (multa, interdição, sanções disciplinares). Dentro dos negociais, a distinção fina: licença é ato vinculado (preenchidos os requisitos, a Administração deve conceder) e definitivo; autorização é discricionária e precária; permissão também é discricionária, voltada ao uso de bem público ou execução de serviço.`,
        keyPoints: [
          'Complexo: duas vontades, um ato. Composto: ato principal + ato acessório.',
          'Licença: vinculada e definitiva. Autorização/permissão: discricionárias e precárias.',
          'Enunciativos atestam/opinam; não decidem por si sós.',
        ],
      },
      {
        heading: 'Invalidação: anulação, revogação, convalidação e a Súmula 473/STF',
        body: `A Súmula 473 do STF resume o regime: a Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais, porque deles não se originam direitos; ou revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos, e ressalvada, em todos os casos, a apreciação judicial. Anulação (invalidação) ataca ato ilegal, pode ser feita pela Administração (autotutela) ou pelo Judiciário, e produz efeitos retroativos (ex tunc), desconstituindo o ato desde a origem — com a ressalva dos efeitos já produzidos perante terceiros de boa-fé. Revogação ataca ato válido, mas inconveniente ou inoportuno; só a Administração revoga (o Judiciário não revoga por mérito), e os efeitos são prospectivos (ex nunc). Não se revogam atos vinculados (não há mérito a rever), atos já consumados, atos que geraram direitos adquiridos nem atos enunciativos como certidões.

Convalidação (saneamento) corrige vício sanável com efeitos retroativos: em regra, vícios de competência (quando não exclusiva) e de forma (quando não essencial). Não se convalidam vícios de finalidade, motivo ou objeto, nem ato com lesão ao interesse público ou prejuízo a terceiros. A Lei 9.784/1999 acrescenta dois marcos federais muito cobrados: a Administração pode convalidar atos com defeitos sanáveis quando não acarretarem lesão ao interesse público nem prejuízo a terceiros (art. 55); e o direito de anular atos administrativos de que decorram efeitos favoráveis aos destinatários decai em cinco anos da prática do ato, salvo comprovada má-fé (art. 54). Outras formas de extinção: cumprimento dos efeitos, desaparecimento do objeto, caducidade (lei nova incompatível), cassação (descumprimento de condição pelo beneficiário) e contraposição (ato novo com efeitos opostos).`,
        keyPoints: [
          'Anulação: ato ilegal, ex tunc, Administração ou Judiciário.',
          'Revogação: ato válido e inconveniente, ex nunc, só Administração.',
          'Convalidação: vício sanável de competência/forma, efeitos retroativos.',
          'Decadência para anular ato favorável de boa-fé: 5 anos (art. 54, Lei 9.784/1999).',
        ],
        callout: 'Erro plantado clássico: "o Judiciário revogou o ato por inconveniência". Judiciário anula por ilegalidade; revogar por mérito é função da Administração.',
      },
    ],
    glossary: [
      { term: 'Autotutela', definition: 'Poder-dever da Administração de anular atos ilegais e revogar atos inconvenientes, sem precisar do Judiciário.' },
      { term: 'Mérito administrativo', definition: 'Margem de conveniência e oportunidade nos atos discricionários, dentro dos limites da lei.' },
      { term: 'Motivos determinantes', definition: 'Teoria segundo a qual o motivo declarado vincula a validade do ato; motivo falso o invalida.' },
      { term: 'Convalidação', definition: 'Correção de vício sanável (competência não exclusiva, forma não essencial) com efeitos retroativos.' },
      { term: 'Ato complexo', definition: 'Ato formado pela conjugação de vontades de órgãos distintos, como a aposentadoria sujeita a registro.' },
    ],
    concreteExample: {
      title: 'Licença ilegal, autorização inconveniente e vício de forma',
      scenario: 'Três atos chegam à chefia: (1) licença concedida a quem não preenchia requisito legal; (2) autorização precária de uso de espaço público que se tornou inconveniente ao serviço; (3) ato assinado por autoridade incompetente, mas cuja competência não era exclusiva e sem prejuízo a terceiros.',
      resolution: '(1) A licença é ilegal: cabe anulação, pela Administração ou pelo Judiciário, com efeitos retroativos (Súmula 473/STF). (2) A autorização é válida, mas inconveniente: cabe revogação pela própria Administração, com efeitos prospectivos e respeito a direitos adquiridos. (3) O vício de competência não exclusiva é sanável: cabe convalidação pela autoridade competente, com efeitos retroativos, se não houver lesão ao interesse público nem prejuízo a terceiros.',
    },
    trap: 'A FGV afirma que "a revogação produz efeitos retroativos e pode ser decretada pelo Judiciário". Ambas as partes estão erradas: revogação é ex nunc e privativa da Administração; retroatividade (ex tunc) é da anulação.',
    activities: [
      {
        id: 'dir3-a1', type: 'quiz',
        prompt: 'Segundo a Súmula 473/STF, a Administração pode:',
        options: ['Revogar atos ilegais com efeitos retroativos, sem apreciação judicial.', 'Anular atos ilegais e revogar atos inconvenientes, respeitados direitos adquiridos e a apreciação judicial.', 'Anular atos válidos por conveniência, com efeitos prospectivos.', 'Revogar atos vinculados e consumados a qualquer tempo.'],
        correctIndex: 1,
        feedback: 'A Súmula 473/STF autoriza anular atos eivados de ilegalidade e revogar por conveniência ou oportunidade, respeitados os direitos adquiridos e ressalvada sempre a apreciação judicial.',
      },
      {
        id: 'dir3-a2', type: 'caso_pratico',
        prompt: 'Gestor exonera ocupante de cargo em comissão alegando extinção da vaga e, no dia seguinte, nomeia outra pessoa para a mesma vaga. Pela teoria dos motivos determinantes, a exoneração é:',
        options: ['Inválida, porque o motivo declarado é falso/inexistente.', 'Válida, pois cargo em comissão é de livre exoneração e o motivo é irrelevante.', 'Revogável apenas pelo Judiciário.', 'Convalidável automaticamente pelo decurso de prazo.'],
        correctIndex: 0,
        feedback: 'Embora a exoneração de comissionado dispense motivação, se a Administração declara um motivo, fica vinculada a ele; motivo falso ou inexistente invalida o ato pela teoria dos motivos determinantes.',
      },
      {
        id: 'dir3-a3', type: 'quiz',
        prompt: 'É vício, em regra, passível de convalidação:',
        options: ['Desvio de finalidade.', 'Objeto ilícito.', 'Competência não exclusiva exercida por autoridade diversa.', 'Motivo inexistente.'],
        correctIndex: 2,
        feedback: 'Convalidam-se vícios sanáveis de competência (não exclusiva) e de forma (não essencial); vícios de finalidade, motivo e objeto não admitem convalidação.',
      },
      {
        id: 'dir3-a4', type: 'quiz',
        prompt: 'Sobre os atributos do ato administrativo, é correto afirmar que:',
        options: ['Todo ato administrativo é autoexecutório, independentemente de lei.', 'A imperatividade impede o controle judicial do ato.', 'A tipicidade permite criar sanções não previstas em lei.', 'A presunção de legitimidade é relativa e admite prova em contrário.'],
        correctIndex: 3,
        feedback: 'A presunção de legitimidade é juris tantum (relativa); autoexecutoriedade depende de lei ou urgência, e nenhum atributo afasta a apreciação judicial (art. 5º, XXXV, CF).',
      },
    ],
  },
  'dir-4': {
    readTimeMin: 22,
    sections: [
      {
        heading: 'Disposições preliminares (arts. 1º a 4º) e requisitos de investidura',
        body: `A Lei 8.112/1990 institui o regime jurídico dos servidores públicos civis da União, das autarquias e das fundações públicas federais (art. 1º). Para os efeitos da lei, servidor é a pessoa legalmente investida em cargo público (art. 2º), e cargo público é o conjunto de atribuições e responsabilidades previstas na estrutura organizacional que devem ser cometidas a um servidor (art. 3º), acessível a todos os brasileiros, com vencimento pago pelos cofres públicos e criado por lei. É proibida a prestação de serviços gratuitos, salvo os casos previstos em lei (art. 4º) — detalhe pequeno que a banca já cobrou como alternativa isolada.

O provimento dos cargos públicos depende de requisitos básicos (art. 5º): nacionalidade brasileira, gozo dos direitos políticos, quitação com as obrigações militares e eleitorais, nível de escolaridade exigido para o cargo, idade mínima de dezoito anos e aptidão física e mental. As atribuições do cargo podem exigir outros requisitos estabelecidos em lei. Repare que a lei não exige, como requisito geral, aprovação em concurso no art. 5º — essa exigência vem da Constituição (art. 37, II) para cargos efetivos; cargos em comissão são de livre nomeação. A FGV mistura os planos: requisito legal de investidura é uma coisa, forma de provimento é outra.`,
        keyPoints: [
          'Cargo público: conjunto de atribuições, criado por lei, vencimento pago pelos cofres públicos.',
          'Requisitos do art. 5º: nacionalidade, direitos políticos, quitação militar/eleitoral, escolaridade, 18 anos, aptidão.',
          'Serviço gratuito é proibido, salvo previsão legal (art. 4º).',
        ],
      },
      {
        heading: 'Formas de provimento (art. 8º): as sete vigentes e quem retorna de onde',
        body: `O provimento é o ato de preenchimento do cargo. O art. 8º lista as formas: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução. A nomeação é a única forma originária (primeira investidura), feita em caráter efetivo (para cargos de provimento efetivo, mediante concurso) ou em comissão. As demais são derivadas, porque pressupõem vínculo anterior. Promoção é a passagem do servidor ao cargo de maior responsabilidade e remuneração dentro da carreira. Readaptação é a investidura em cargo de atribuições e responsabilidades compatíveis com a limitação sofrida na capacidade física ou mental, verificada em inspeção médica. Reversão é o retorno à atividade do servidor aposentado, seja por insubsistência dos motivos da aposentadoria por invalidez, seja a pedido, observados os requisitos legais. Aproveitamento é o retorno à atividade do servidor em disponibilidade. Reintegração é a reinvestidura do servidor estável no cargo anteriormente ocupado, quando invalidada sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens. Recondução é o retorno do servidor estável ao cargo anteriormente ocupado, por inabilitação em estágio probatório relativo a outro cargo ou por reintegração do anterior ocupante.

O mapa mental que resolve a questão é perguntar "de onde ele volta?": aposentado → reversão; disponível → aproveitamento; demitido com demissão invalidada → reintegração; estável inabilitado em novo estágio ou deslocado por reintegração alheia → recondução. A jornada de trabalho, prevista no art. 19, é fixada em função das atribuições, respeitada a duração máxima de quarenta horas semanais e os limites mínimo de seis e máximo de oito horas diárias, salvo lei específica.`,
        keyPoints: [
          'Nomeação é a única forma originária de provimento.',
          'Reversão: aposentado. Aproveitamento: disponível. Reintegração: demissão invalidada. Recondução: inabilitação em estágio/reintegração do anterior.',
          'Jornada: máximo 40h semanais, entre 6h e 8h diárias, salvo lei específica.',
        ],
        codeBlock: `QUEM VOLTA DE ONDE (art. 8º)
aposentado .................. reversão
em disponibilidade .......... aproveitamento
demissão invalidada ......... reintegração (com ressarcimento)
inabilitado em estágio ou
deslocado por reintegração .. recondução
limitação de capacidade ..... readaptação
primeira investidura ....... nomeação (originária)`,
      },
      {
        heading: 'Posse, exercício e estágio probatório: os prazos que caem sempre',
        body: `A posse (art. 13) é a aceitação expressa das atribuições, deveres e responsabilidades do cargo, formalizada com a assinatura do termo; só há posse nos casos de provimento por nomeação, e ela pode dar-se mediante procuração específica. O prazo para tomar posse é de trinta dias contados da publicação do ato de provimento (art. 13, § 1º); se não ocorrer, o ato de provimento fica sem efeito. O exercício (art. 15) é o efetivo desempenho das atribuições; o prazo é de quinze dias contados da posse, e o servidor que não entrar em exercício nesse prazo será exonerado do cargo ou terá tornado sem efeito o ato de sua designação para função de confiança. Exercício não se faz por procuração — é desempenho pessoal. A sequência é: publicação → até 30 dias posse → até 15 dias exercício.

Ao entrar em exercício, o servidor nomeado para cargo efetivo fica sujeito a estágio probatório por período de três anos (art. 20, em consonância com o art. 41 da CF), durante o qual são avaliados assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade. Quatro meses antes de findo o estágio, a avaliação de desempenho é submetida à homologação da autoridade competente, sem prejuízo da continuidade da apuração dos fatores. O servidor não aprovado no estágio probatório será exonerado ou, se estável em outro cargo, reconduzido ao cargo anteriormente ocupado. Durante o estágio, o servidor pode exercer cargos de provimento em comissão ou funções de direção, chefia ou assessoramento no órgão de lotação, e só pode ser cedido nas hipóteses restritas previstas em lei.`,
        keyPoints: [
          'Posse: 30 dias da publicação, admite procuração específica; sem posse, ato sem efeito.',
          'Exercício: 15 dias da posse, pessoal; sem exercício, exoneração.',
          'Estágio probatório: 3 anos; fatores = assiduidade, disciplina, iniciativa, produtividade, responsabilidade.',
        ],
        callout: 'Troca clássica: "posse em 15 dias e exercício em 30". É o inverso: posse 30, exercício 15.',
      },
      {
        heading: 'Vacância (arts. 33 a 35): quando o cargo fica vago',
        body: `Vacância é a desocupação do cargo. O art. 33 enumera suas hipóteses: exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento. Note que promoção e readaptação aparecem dos dois lados: são provimento no cargo novo e vacância no cargo anterior. A exoneração (art. 34) pode ser a pedido do servidor ou de ofício — de ofício quando não satisfeitas as condições do estágio probatório ou quando, tendo tomado posse, o servidor não entra em exercício no prazo legal; a exoneração de cargo em comissão e a dispensa de função de confiança também seguem essa lógica e não têm caráter punitivo. A demissão, ao contrário, é penalidade disciplinar (art. 127, III), aplicada nas hipóteses graves do art. 132 após processo com ampla defesa.

A distinção exoneração × demissão é a mais cobrada do bloco: quem pede para sair é exonerado; quem é punido com desligamento é demitido; quem não passa no estágio é exonerado (não demitido). A vacância por posse em outro cargo inacumulável explica por que servidor aprovado em novo concurso não precisa "pedir demissão" do cargo anterior: a posse no novo cargo, sendo inacumulável, gera a vacância do anterior. O art. 35 trata da exoneração de cargo em comissão e da dispensa de função de confiança, que podem ocorrer a juízo da autoridade competente ou a pedido do próprio servidor.`,
        keyPoints: [
          'Vacância: exoneração, demissão, promoção, readaptação, aposentadoria, posse em cargo inacumulável, falecimento.',
          'Exoneração não é pena; demissão é penalidade disciplinar.',
          'Reprovado no estágio probatório: exoneração (ou recondução, se estável em outro cargo).',
        ],
      },
      {
        heading: 'Direitos e vantagens (arts. 40 a 115): vencimento, indenizações e gratificações',
        body: `Vencimento é a retribuição pecuniária pelo exercício do cargo público, com valor fixado em lei (art. 40); remuneração é o vencimento acrescido das vantagens pecuniárias permanentes estabelecidas em lei (art. 41). Nenhum servidor pode receber, a título de remuneração, importância inferior ao salário mínimo, e a remuneração é irredutível nos termos constitucionais. As vantagens (art. 49) compreendem indenizações, gratificações e adicionais. As indenizações (art. 51) — ajuda de custo, diárias, transporte e auxílio-moradia — não se incorporam ao vencimento nem servem de base para outras vantagens, porque apenas recompõem gastos do servidor a serviço. As gratificações e adicionais (art. 61) incluem retribuição pelo exercício de função de direção, chefia e assessoramento, gratificação natalina, adicional pelo exercício de atividades insalubres, perigosas ou penosas, adicional pela prestação de serviço extraordinário, adicional noturno e adicional de férias, entre outros. O serviço extraordinário é remunerado com acréscimo de 50% em relação à hora normal, e o adicional noturno corresponde a 25% sobre o valor da hora diurna, para o trabalho entre 22h e 5h.

As férias (art. 77) são de trinta dias, que podem ser acumuladas até o máximo de dois períodos em caso de necessidade do serviço, com pagamento do adicional de um terço; é proibido levar à conta de férias qualquer falta ao serviço. Para o primeiro período aquisitivo são exigidos doze meses de exercício. A banca testa três confusões: indenização não incorpora; gratificação natalina corresponde a um doze avos por mês de exercício no ano; e férias não são "trinta dias úteis" — são trinta dias, com o adicional de férias calculado sobre a remuneração do período.`,
        keyPoints: [
          'Vencimento ≠ remuneração: remuneração = vencimento + vantagens permanentes.',
          'Indenizações (ajuda de custo, diárias, transporte, auxílio-moradia) não incorporam.',
          'Hora extra: +50%. Adicional noturno: 25% (22h–5h). Férias: 30 dias + 1/3.',
        ],
      },
      {
        heading: 'Licenças, concessões e direito de petição',
        body: `O art. 81 lista as licenças: por motivo de doença em pessoa da família; por afastamento do cônjuge ou companheiro; para o serviço militar; para atividade política; para capacitação; para tratar de interesses particulares; e para desempenho de mandato classista. Os detalhes que caem: licença para capacitação (art. 87) é de até três meses, após cada quinquênio de efetivo exercício, no interesse da Administração, sem prejuízo da remuneração; licença para tratar de interesses particulares (art. 91) é discricionária, sem remuneração, por até três anos consecutivos, e não pode ser concedida a servidor em estágio probatório; licença por doença em família pode ser concedida com remuneração por até sessenta dias e sem remuneração por até noventa dias, conforme os prazos do art. 83. A licença para atividade política tem remuneração assegurada apenas no período entre o registro da candidatura e o décimo dia seguinte ao da eleição, limitado a três meses, conforme o art. 86.

As concessões do art. 97 são ausências sem prejuízo: um dia para doação de sangue; até dois dias para alistamento ou recadastramento eleitoral; oito dias consecutivos por casamento ou falecimento de cônjuge, companheiro, pais, madrasta/padrasto, filhos, enteados, menor sob guarda ou tutela e irmãos. O direito de petição (arts. 104 a 115) assegura requerer aos Poderes Públicos em defesa de direito ou interesse legítimo e pedir reconsideração e recorrer; o prazo para recurso é de trinta dias da publicação ou ciência da decisão, e o direito de requerer prescreve em cinco anos quanto aos atos de demissão, cassação de aposentadoria/disponibilidade ou que afetem interesse patrimonial e créditos resultantes das relações de trabalho, e em cento e vinte dias nos demais casos (art. 110).`,
        keyPoints: [
          'Licenças do art. 81: sete hipóteses; capacitação = até 3 meses a cada 5 anos.',
          'Interesses particulares: até 3 anos, sem remuneração, vedada no estágio probatório.',
          'Concessões: sangue 1 dia; eleitor até 2 dias; casamento/luto 8 dias consecutivos.',
          'Petição prescreve em 5 anos (demissão/patrimonial) ou 120 dias (demais casos).',
        ],
        codeBlock: `PRAZOS DO DIR-4 PARA MEMORIZAR
posse 30 dias | exercício 15 dias | estágio probatório 3 anos
capacitação: até 3 meses / quinquênio | interesse particular: até 3 anos s/ remuneração
concessões: 1 (sangue) - 2 (eleitor) - 8 (casamento/luto)
petição: prescreve 5 anos ou 120 dias | recurso: 30 dias`,
      },
    ],
    glossary: [
      { term: 'Provimento', definition: 'Ato de preenchimento de cargo público; nomeação é a forma originária, as demais são derivadas.' },
      { term: 'Vacância', definition: 'Desocupação do cargo nas hipóteses do art. 33, como exoneração, aposentadoria e falecimento.' },
      { term: 'Estágio probatório', definition: 'Período de 3 anos de avaliação do servidor efetivo quanto a assiduidade, disciplina, iniciativa, produtividade e responsabilidade.' },
      { term: 'Remuneração', definition: 'Vencimento acrescido das vantagens pecuniárias permanentes previstas em lei (art. 41).' },
      { term: 'Disponibilidade', definition: 'Situação do servidor estável cujo cargo foi extinto ou declarado desnecessário, com remuneração proporcional.' },
    ],
    concreteExample: {
      title: 'Nomeada, empossada por procuração e reprovada no estágio',
      scenario: 'Ana é nomeada para cargo efetivo no BCB. A publicação sai em 1º de março; ela toma posse por procuração específica em 25 de março e entra em exercício em 5 de abril. Três anos depois, é considerada inapta no estágio probatório, sem ter estabilidade em outro cargo.',
      resolution: 'A posse foi tempestiva (dentro dos 30 dias da publicação) e válida por procuração específica (art. 13). O exercício ocorreu dentro dos 15 dias da posse (art. 15) e teve de ser pessoal. Reprovada no estágio probatório de três anos e sem cargo anterior onde fosse estável, Ana será exonerada — não demitida, porque a exoneração por inaptidão no estágio não é penalidade disciplinar.',
    },
    trap: 'A FGV chama de "demissão" a saída do servidor reprovado no estágio probatório ou a pedido. Demissão é pena; os demais desligamentos sem caráter punitivo são exoneração. Outra troca: "licença para capacitação de três meses a cada três anos" — é a cada quinquênio.',
    activities: [
      {
        id: 'dir4-a1', type: 'quiz',
        prompt: 'O retorno à atividade do servidor aposentado denomina-se:',
        options: ['Aproveitamento.', 'Reintegração.', 'Recondução.', 'Reversão.'],
        correctIndex: 3,
        feedback: 'Reversão é o retorno do aposentado à atividade; aproveitamento é o retorno do servidor em disponibilidade, e reintegração decorre de demissão invalidada.',
      },
      {
        id: 'dir4-a2', type: 'caso_pratico',
        prompt: 'Publicada a nomeação, o candidato não toma posse no prazo de trinta dias. A consequência legal é:',
        options: ['O ato de provimento fica sem efeito.', 'Exoneração de ofício, com registro disciplinar.', 'Prorrogação automática por igual período.', 'Posse tácita no trigésimo primeiro dia.'],
        correctIndex: 0,
        feedback: 'Pelo art. 13, § 6º, será tornado sem efeito o ato de provimento se a posse não ocorrer no prazo de trinta dias; exoneração de ofício é a consequência de não entrar em exercício após a posse.',
      },
      {
        id: 'dir4-a3', type: 'quiz',
        prompt: 'São hipóteses de vacância do cargo público, EXCETO:',
        options: ['Promoção.', 'Readaptação.', 'Licença para capacitação.', 'Posse em outro cargo inacumulável.'],
        correctIndex: 2,
        feedback: 'O art. 33 lista exoneração, demissão, promoção, readaptação, aposentadoria, posse em cargo inacumulável e falecimento; licença não gera vacância, pois o vínculo com o cargo permanece.',
      },
      {
        id: 'dir4-a4', type: 'quiz',
        prompt: 'Sobre licenças e concessões, é correto afirmar que:',
        options: ['A licença para tratar de interesses particulares pode ser concedida no estágio probatório, com remuneração.', 'A licença para capacitação é de até três meses após cada quinquênio de efetivo exercício.', 'A concessão por casamento é de até cinco dias úteis.', 'A doação de sangue gera concessão de dois dias.'],
        correctIndex: 1,
        feedback: 'A licença para capacitação (art. 87) é de até três meses a cada quinquênio; interesses particulares é sem remuneração e vedada no estágio, casamento/luto geram oito dias consecutivos e doação de sangue, um dia.',
      },
    ],
  },
  'dir-5': {
    readTimeMin: 22,
    sections: [
      {
        heading: 'Deveres e proibições (arts. 116 e 117): a régua do regime disciplinar',
        body: `O art. 116 enumera os deveres do servidor: exercer com zelo e dedicação as atribuições do cargo; ser leal às instituições; observar as normas legais e regulamentares; cumprir as ordens superiores, exceto quando manifestamente ilegais; atender com presteza o público e os demais servidores; zelar pela economia do material e conservação do patrimônio; guardar sigilo sobre assuntos da repartição; manter conduta compatível com a moralidade administrativa; ser assíduo e pontual; tratar com urbanidade as pessoas; representar contra ilegalidade, omissão ou abuso de poder. O detalhe cobrável é a exceção: ordem manifestamente ilegal não deve ser cumprida, e a representação contra ilegalidade é dever, não faculdade.

O art. 117 lista as proibições: ausentar-se do serviço sem prévia autorização; retirar documento ou objeto da repartição sem anuência; recusar fé a documentos públicos; opor resistência injustificada ao andamento de documento/processo; promover manifestação de apreço ou desapreço no recinto da repartição; cometer a outro servidor atribuições estranhas ao cargo, salvo emergência; coagir subordinado a filiar-se a partido ou associação; manter sob chefia imediata cônjuge/companheiro ou parente até o segundo grau civil (nepotismo); recusar-se a atualizar dados cadastrais; valer-se do cargo para lograr proveito pessoal ou de outrem; participar de gerência ou administração de sociedade privada, personificada ou não, exercer o comércio, exceto como acionista, quotista ou comanditário; atuar como procurador ou intermediário junto a repartições públicas, salvo benefício de parente até o segundo grau e de cônjuge/companheiro; receber propina, comissão, presente ou vantagem; aceitar comissão, emprego ou pensão de Estado estrangeiro; praticar usura; proceder de forma desidiosa; utilizar pessoal ou recursos materiais da repartição em serviços particulares; e exercer atividades incompatíveis com o cargo e o horário. A FGV apresenta a conduta e pede o enquadramento: primeiro decida se é dever descumprido ou proibição violada, depois a penalidade correspondente.`,
        keyPoints: [
          'Ordem manifestamente ilegal não se cumpre; representar contra ilegalidade é dever.',
          'Nepotismo: proibido manter cônjuge/parente até 2º grau sob chefia imediata.',
          'Comércio: proibido gerir sociedade privada; permitido ser acionista/quotista/comanditário.',
        ],
      },
      {
        heading: 'Acumulação, responsabilidades e penalidades (arts. 118 a 142)',
        body: `A acumulação de cargos segue a Constituição (arts. 118 a 120): verificada acumulação ilegal, o servidor é notificado para optar por um dos cargos em dez dias; a omissão leva à abertura de processo sumário, e a má-fé caracteriza acumulação ilícita punível com demissão. As responsabilidades civil, penal e administrativa são independentes entre si (art. 121): a responsabilidade administrativa resulta de ato omissivo ou comissivo no desempenho do cargo; a civil decorre de ato que cause prejuízo ao erário ou a terceiros; e a absolvição criminal só afasta a responsabilidade administrativa quando negar a existência do fato ou a autoria (art. 126).

As penalidades disciplinares (art. 127) são: advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e destituição de função comissionada. A advertência é aplicada por escrito em casos como violação de proibição de menor gravidade e inobservância de dever funcional (art. 129). A suspensão, de até noventa dias, pune reincidência em falta punida com advertência e violação de proibições que não ensejem demissão; pode ser convertida em multa de 50% por dia de vencimento ou remuneração, ficando o servidor obrigado a permanecer em serviço (art. 130). A demissão (art. 132) pune, entre outros: crime contra a administração pública, abandono de cargo (ausência intencional por mais de trinta dias consecutivos), inassiduidade habitual (sessenta dias interpolados em doze meses, sem causa justificada), improbidade administrativa, incontinência pública e conduta escandalosa, insubordinação grave, ofensa física em serviço (salvo legítima defesa), aplicação irregular de dinheiros públicos, revelação de segredo, lesão aos cofres públicos e corrupção. A prescrição da ação disciplinar (art. 142) é de cinco anos para infrações puníveis com demissão, cassação ou destituição; dois anos para suspensão; e cento e oitenta dias para advertência, contados da data em que o fato se tornou conhecido.`,
        keyPoints: [
          'Acumulação ilegal: opção em 10 dias; má-fé pode levar à demissão.',
          'Suspensão: até 90 dias, conversível em multa de 50% com permanência em serviço.',
          'Abandono: +30 dias consecutivos. Inassiduidade: 60 dias interpolados em 12 meses.',
          'Prescrição: demissão 5 anos, suspensão 2 anos, advertência 180 dias.',
        ],
        codeBlock: `PENALIDADE (art. 127)      | PRAZO DE PRESCRIÇÃO (art. 142)
advertência                | 180 dias
suspensão (até 90 dias)    | 2 anos
demissão / cassação /
destituição de comissão    | 5 anos
Contagem: da data em que o fato se tornou conhecido.`,
      },
      {
        heading: 'Processo disciplinar: sindicância, PAD e rito sumário',
        body: `A autoridade que tiver ciência de irregularidade é obrigada a promover sua apuração imediata, mediante sindicância ou processo administrativo disciplinar, assegurada ampla defesa (art. 143). A sindicância (art. 145) pode resultar em arquivamento, aplicação de advertência ou suspensão de até trinta dias, ou instauração de PAD; seu prazo é de trinta dias, prorrogável por igual período. O PAD é conduzido por comissão de três servidores estáveis designados pela autoridade competente, com prazo de sessenta dias para conclusão, prorrogável por igual período (arts. 149 e 152). Como medida cautelar, o servidor pode ser afastado preventivamente do exercício do cargo por até sessenta dias, sem prejuízo da remuneração, prorrogável por igual prazo, para não influir na apuração (art. 147) — afastamento preventivo não é penalidade.

O rito sumário (arts. 133 e 140) aplica-se aos casos de acumulação ilegal de cargos, abandono de cargo e inassiduidade habitual: comissão de dois servidores estáveis, prazo de trinta dias prorrogável por quinze, com defesa e julgamento em prazos abreviados. Encerrada a instrução, o servidor indiciado tem dez dias para apresentar defesa escrita; havendo vários indiciados, o prazo é comum de vinte dias. O julgamento cabe à autoridade competente conforme a penalidade, e o processo pode ser revisto a qualquer tempo, a pedido ou de ofício, quando surgirem fatos novos ou circunstâncias suscetíveis de justificar a inocência ou a inadequação da pena — a revisão não pode agravar a penalidade. A jurisprudência consolidada dispensa a presença obrigatória de advogado no PAD (Súmula Vinculante 5/STF), sem prejuízo da ampla defesa e do contraditório.`,
        keyPoints: [
          'Sindicância: 30 + 30 dias; pode punir até suspensão de 30 dias.',
          'PAD: comissão de 3 estáveis, 60 + 60 dias; afastamento preventivo até 60 + 60, sem prejuízo da remuneração.',
          'Rito sumário: acumulação, abandono, inassiduidade; comissão de 2, prazo 30 + 15.',
          'Revisão: fatos novos, a qualquer tempo, sem agravamento da pena.',
        ],
      },
      {
        heading: 'Seguridade social do servidor (arts. 183 a 231): plano e benefícios',
        body: `O Plano de Seguridade Social do servidor (art. 183) visa dar cobertura aos riscos a que estão sujeitos o servidor e sua família, compreendendo um conjunto de benefícios e ações que atendam às finalidades de garantir meios indispensáveis de manutenção por motivo de idade avançada, incapacidade, tempo de serviço, encargos familiares, prisão ou morte, bem como proteção à saúde. O art. 185 classifica os benefícios: quanto ao servidor — aposentadoria, auxílio-natalidade, salário-família e licenças para tratamento de saúde, à gestante, à adotante e licença-paternidade, além da licença por acidente em serviço; quanto ao dependente — pensão, auxílio-funeral, auxílio-reclusão e assistência à saúde. A classificação literal do salário-família como benefício quanto ao servidor é uma pegadinha recorrente, porque intuitivamente ele parece benefício do dependente.

Atenção à fidelidade normativa: as regras de aposentadoria escritas no art. 186 foram profundamente alteradas pelas emendas constitucionais da previdência, de modo que, para a prova, vale a estrutura constitucional do regime próprio (art. 40 da CF) e não a literalidade antiga de idades e tempos. Nos benefícios em espécie, retenha: auxílio-natalidade devido por motivo de nascimento de filho, em quantia equivalente ao menor vencimento do serviço público; salário-família devido ao servidor ativo ou inativo de baixa renda, por dependente econômico; licença para tratamento de saúde, sem prejuízo da remuneração, com inspeção médica conforme a duração; licença à gestante de cento e vinte dias consecutivos, sem prejuízo da remuneração, com prorrogação prevista em programa específico; licença à adotante equiparada à gestante pela jurisprudência do STF, sem diferenciação pela idade da criança; licença-paternidade de cinco dias consecutivos, também prorrogável por programa; licença por acidente em serviço, com remuneração integral. Quanto ao dependente: pensão por morte do servidor, auxílio-funeral equivalente a um mês da remuneração ou provento, auxílio-reclusão à família do servidor ativo afastado por prisão, e assistência à saúde do servidor e da família. O plano é custeado por contribuições do servidor e da União, na forma da lei.`,
        keyPoints: [
          'Art. 185: salário-família é benefício quanto ao servidor (literalidade cobrada).',
          'Gestante: 120 dias; adotante equiparada (STF); paternidade: 5 dias (prorrogações por programa).',
          'Aposentadoria: prevalece o art. 40 da CF com as emendas; não decore a redação antiga do art. 186.',
        ],
        codeBlock: `BENEFÍCIOS (art. 185)
Quanto ao servidor: aposentadoria, auxílio-natalidade, salário-família,
  licenças (saúde, gestante, adotante, paternidade, acidente em serviço)
Quanto ao dependente: pensão, auxílio-funeral, auxílio-reclusão,
  assistência à saúde`,
      },
      {
        heading: 'Disposições gerais (arts. 236 a 242) e contagem de prazos',
        body: `Entre as disposições gerais, o art. 236 institui o Dia do Servidor Público, comemorado em 28 de outubro. A regra de maior utilidade prática é a contagem de prazos do art. 238: os prazos previstos na Lei 8.112/1990 são contados em dias corridos, excluindo-se o dia do começo e incluindo-se o do vencimento, e ficam prorrogados para o primeiro dia útil seguinte se o vencimento cair em dia em que não houver expediente. Isso vale para posse, exercício, defesa no PAD, recursos e demais prazos do estatuto — não confunda com a contagem em dias úteis do Código de Processo Civil, que rege prazos processuais judiciais, nem com a contagem administrativa da Lei 9.784/1999 em dias corridos com regras próprias de início.

O bloco final também assegura o direito à livre associação sindical e o direito de greve nos termos da Constituição, tema cuja regulamentação por lei específica é historicamente pendente e cuja disciplina prática foi construída pela jurisprudência do STF. Para a prova, o essencial é dominar o trio: data comemorativa, contagem em dias corridos com exclusão do dia inicial e inclusão do vencimento, e prorrogação quando não há expediente. Questões de prazo costumam errar justamente na inclusão do dia do começo ou na conversão para dias úteis.`,
        keyPoints: [
          'Dia do Servidor Público: 28 de outubro (art. 236).',
          'Prazos da Lei 8.112: dias corridos, exclui o começo, inclui o vencimento (art. 238).',
          'Vencimento sem expediente: prorroga para o primeiro dia útil seguinte.',
        ],
        callout: 'Não importe a regra do CPC: na Lei 8.112/1990 o prazo é em dias corridos, não em dias úteis.',
      },
    ],
    glossary: [
      { term: 'PAD', definition: 'Processo administrativo disciplinar, conduzido por comissão de três servidores estáveis, com ampla defesa e contraditório.' },
      { term: 'Sindicância', definition: 'Apuração preliminar de irregularidade, que pode arquivar, punir com advertência/suspensão até 30 dias ou gerar PAD.' },
      { term: 'Abandono de cargo', definition: 'Ausência intencional do servidor por mais de trinta dias consecutivos; hipótese de demissão.' },
      { term: 'Cassação de aposentadoria', definition: 'Penalidade aplicada ao aposentado que praticou, na atividade, falta punível com demissão.' },
      { term: 'Afastamento preventivo', definition: 'Medida cautelar de até 60 dias, prorrogável, sem prejuízo da remuneração; não é penalidade.' },
    ],
    concreteExample: {
      title: 'Faltas interpoladas, sindicância e prescrição',
      scenario: 'Servidor acumula 62 faltas injustificadas interpoladas em doze meses. A chefia instaura sindicância e pretende aplicar suspensão de 60 dias ao final dela. Paralelamente, descobre-se uma infração antiga punível com advertência, conhecida pela Administração há mais de 180 dias sem apuração.',
      resolution: 'Sessenta dias de faltas interpoladas em doze meses configuram inassiduidade habitual, hipótese de demissão apurada por rito sumário (comissão de dois estáveis, 30 + 15 dias) — não mera suspensão. Além disso, a sindicância só pode aplicar advertência ou suspensão de até 30 dias; suspensão de 60 dias exige PAD. Quanto à infração antiga punível com advertência, a ação disciplinar prescreveu em 180 dias contados do conhecimento do fato (art. 142).',
    },
    trap: 'A FGV afirma que "a absolvição criminal sempre afasta a punição administrativa". Falso: as responsabilidades são independentes, e a absolvição só repercute na esfera administrativa quando nega a existência do fato ou a autoria (art. 126). Outra troca: salário-família como benefício "quanto ao dependente" — na literalidade do art. 185, é quanto ao servidor.',
    activities: [
      {
        id: 'dir5-a1', type: 'quiz',
        prompt: 'A penalidade de suspensão prevista na Lei 8.112/1990:',
        options: ['Pode durar até 120 dias e não admite conversão.', 'Dispensa processo, por ser penalidade leve.', 'Prescreve em 180 dias.', 'É de até 90 dias e pode ser convertida em multa de 50% por dia, com permanência em serviço.'],
        correctIndex: 3,
        feedback: 'A suspensão é de até noventa dias (art. 130), conversível em multa de 50% por dia de vencimento ou remuneração com permanência em serviço; sua prescrição é de dois anos (art. 142).',
      },
      {
        id: 'dir5-a2', type: 'caso_pratico',
        prompt: 'Servidor ausenta-se intencionalmente do serviço por 35 dias consecutivos, sem justificativa. A conduta configura, em tese:',
        options: ['Inassiduidade habitual, punível com advertência.', 'Desídia, punível apenas com suspensão de até 30 dias em sindicância.', 'Abandono de cargo, hipótese de demissão apurada em rito sumário.', 'Falta justificada pelo decurso do prazo.'],
        correctIndex: 2,
        feedback: 'Ausência intencional por mais de trinta dias consecutivos é abandono de cargo (art. 132, II), punível com demissão e apurado pelo rito sumário dos arts. 133 e 140.',
      },
      {
        id: 'dir5-a3', type: 'quiz',
        prompt: 'De acordo com o art. 185 da Lei 8.112/1990, é benefício classificado como quanto ao dependente:',
        options: ['Auxílio-natalidade.', 'Auxílio-funeral.', 'Salário-família.', 'Licença por acidente em serviço.'],
        correctIndex: 1,
        feedback: 'Quanto ao dependente são pensão, auxílio-funeral, auxílio-reclusão e assistência à saúde; auxílio-natalidade, salário-família e as licenças são benefícios quanto ao servidor.',
      },
      {
        id: 'dir5-a4', type: 'quiz',
        prompt: 'Os prazos previstos na Lei 8.112/1990 são contados:',
        options: ['Em dias corridos, excluindo o dia do começo e incluindo o do vencimento.', 'Em dias úteis, excluindo o dia do começo.', 'Em dias corridos, incluindo o dia do começo e excluindo o do vencimento.', 'Em semanas, sempre a partir da segunda-feira seguinte.'],
        correctIndex: 0,
        feedback: 'O art. 238 manda contar em dias corridos, excluindo o dia do começo e incluindo o do vencimento, com prorrogação para o primeiro dia útil se não houver expediente.',
      },
    ],
  },
  'gp-1': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Estado, governo, Administração e sociedade: quatro conceitos que não se confundem',
        body: `Estado é a organização política soberana de um povo sobre um território: seus elementos clássicos são povo, território e governo soberano. Governo é o conjunto de órgãos e pessoas que, temporariamente, exercem o poder político e definem as diretrizes do Estado — governos passam, o Estado permanece. Administração Pública é o aparelho executor: órgãos, entidades e agentes que implementam as decisões de governo e prestam serviços, sob regime jurídico próprio. Sociedade é o conjunto dos indivíduos e grupos organizados (famílias, empresas, associações, movimentos) que interagem com o Estado, dele demandam políticas e o controlam.

A FGV testa a confusão entre esses planos: "o governo é permanente e o Estado é transitório" inverte a relação; "a Administração formula as grandes diretrizes políticas" atribui ao aparelho executor o papel do governo; "a sociedade civil integra a administração indireta" mistura terceiro setor com estrutura estatal. Um técnico do BCB, por exemplo, integra a Administração Pública federal e executa políticas definidas no plano de governo e na lei, dentro do Estado brasileiro, atendendo à sociedade — cada termo em seu lugar.`,
        keyPoints: [
          'Estado: povo + território + soberania; é permanente.',
          'Governo: quem exerce temporariamente o poder e define diretrizes.',
          'Administração: aparelho que executa políticas e presta serviços.',
        ],
      },
      {
        heading: 'Evolução do Estado contemporâneo: do absolutismo ao Estado em rede',
        body: `O Estado moderno nasce absolutista, com concentração de poder no monarca e confusão entre patrimônio público e privado. O Estado liberal, fruto das revoluções burguesas, limita o poder pela Constituição e pelos direitos individuais, com atuação mínima: segurança, justiça e defesa da propriedade — é o Estado "guarda-noturno". As crises sociais e econômicas do início do século XX geram o Estado social ou de bem-estar (Welfare State), que intervém na economia, regula mercados e provê saúde, educação, previdência e emprego, expandindo enormemente a burocracia. A partir dos anos 1970/80, a crise fiscal e a crítica à ineficiência estatal impulsionam reformas de orientação gerencial e reguladora: privatizações, agências reguladoras, foco em resultados e no cidadão-cliente.

O Estado contemporâneo combina papéis: provedor de serviços essenciais, regulador de mercados, fomentador do desenvolvimento e garantidor de direitos, atuando em rede com outros entes federativos, setor privado e sociedade civil, sob exigências de transparência e accountability. Para a prova, associe cada fase à sua palavra-chave: absolutista = concentração; liberal = abstenção e direitos de primeira dimensão; social = prestação e direitos de segunda dimensão; gerencial/regulador = eficiência, resultados e regulação. Nenhuma fase elimina por completo a anterior: o Brasil atual mantém traços patrimoniais, estrutura burocrática, políticas sociais amplas e instrumentos gerenciais ao mesmo tempo.`,
        keyPoints: [
          'Liberal: Estado mínimo, direitos individuais. Social: intervenção e prestações.',
          'Gerencial/regulador: resultados, regulação, foco no cidadão.',
          'Modelos coexistem: não há substituição completa de um pelo outro.',
        ],
        codeBlock: `FASE              | PAPEL DO ESTADO              | PALAVRA-CHAVE
Absolutista       | poder concentrado no monarca | confusão público/privado
Liberal           | segurança, justiça, propriedade| abstenção
Social (Welfare)  | serviços e intervenção       | prestação
Gerencial/regulador| resultados, regulação, rede | eficiência/accountability`,
      },
      {
        heading: 'Formação do Estado brasileiro: patrimonialismo, centralização e redemocratização',
        body: `A formação brasileira carrega a herança colonial patrimonialista: a administração portuguesa tratava cargos e rendas como extensão do patrimônio da Coroa, com nomeações por favor e pouca distinção entre público e privado. No Império, constrói-se um Estado unitário e centralizado, com burocracia ainda marcada pelo favor e pelo bacharelismo. A República Velha combina federalismo formal com o poder das oligarquias estaduais e o coronelismo local, mantendo o patrimonialismo sob nova roupagem. A Era Vargas (1930-1945) centraliza o poder, cria estruturas administrativas modernas e o DASP (1938), primeira tentativa sistemática de burocracia profissional e meritocrática, além de expandir a intervenção estatal e os direitos trabalhistas.

O período desenvolvimentista amplia empresas estatais e planejamento; o regime militar (1964-1985) centraliza decisões e promove reforma administrativa com descentralização para a administração indireta (Decreto-Lei 200/1967). A Constituição de 1988 redesenha o Estado: federação com Municípios como entes federativos, descentralização de políticas sociais, direitos fundamentais amplos, participação e controle social, profissionalização pelo concurso público e princípios expressos da Administração. Nos anos 1990, a reforma gerencial (PDRAE, 1995) introduz agências reguladoras, organizações sociais e contratos de gestão. A leitura para a prova é de camadas: cada época deixa instituições e práticas que convivem com as seguintes, o que explica por que patrimonialismo, burocracia e gerencialismo aparecem simultaneamente no Brasil atual.`,
        keyPoints: [
          'Herança colonial: patrimonialismo e confusão entre público e privado.',
          'Vargas/DASP (1938): primeira burocracia profissional sistemática.',
          'CF/88: federação descentralizada, direitos, participação, concurso.',
          'Anos 1990: reforma gerencial, agências reguladoras, contratos de gestão.',
        ],
      },
      {
        heading: 'Formas de Estado, formas de governo e sistemas de governo',
        body: `Forma de Estado diz respeito à distribuição territorial do poder: Estado unitário concentra o poder em um único centro (pode ser centralizado ou descentralizado administrativamente, sem entes autônomos); federação reparte competências constitucionalmente entre União e entes federados autônomos, com indissolubilidade do vínculo; confederação é união de Estados soberanos por tratado, com direito de secessão. O Brasil é uma federação (União, Estados, DF e Municípios), e a forma federativa é cláusula pétrea.

Forma de governo diz respeito a quem exerce o poder e como se transmite: monarquia (chefe de Estado hereditário e vitalício) e república (eletividade, temporariedade e responsabilidade dos governantes). Sistema de governo organiza a relação entre Executivo e Legislativo: no presidencialismo, o Presidente acumula chefia de Estado e de governo, com mandato fixo e separação rígida de Poderes; no parlamentarismo, há distinção entre chefe de Estado e chefe de governo (primeiro-ministro), que depende da confiança do Parlamento e pode cair por voto de desconfiança; no semipresidencialismo, combinam-se presidente eleito com poderes relevantes e primeiro-ministro responsável perante o Parlamento. O Brasil é república federativa presidencialista. A FGV troca os eixos: pergunta forma de Estado e oferece "presidencialismo" (sistema) como alternativa; ou chama o Brasil de confederação porque os Estados têm autonomia — autonomia federativa não é soberania.`,
        keyPoints: [
          'Forma de Estado: unitário, federação, confederação (território/poder).',
          'Forma de governo: monarquia ou república. Sistema: presidencialismo ou parlamentarismo.',
          'Brasil: república (forma de governo) federativa (forma de Estado) presidencialista (sistema).',
        ],
      },
      {
        heading: 'Sociedade, cidadania e controle do Estado',
        body: `Na relação contemporânea entre Estado e sociedade, o cidadão não é apenas destinatário de serviços: é titular de direitos, usuário com garantias legais, contribuinte e fiscal. Os canais dessa relação incluem eleições, participação em conselhos de políticas públicas, audiências e consultas públicas, ouvidorias, acesso à informação, ação popular e controle social sobre gastos e serviços. A sociedade civil organizada — associações, sindicatos, ONGs, movimentos — formula demandas, executa parcerias e pressiona por accountability, sem se confundir com a estrutura do Estado.

Para o técnico do BCB, isso se traduz em atendimento ao cidadão com direitos assegurados, transparência ativa das informações, resposta a manifestações de ouvidoria e respeito ao sigilo legal quando aplicável. Em prova, desconfie de alternativas que tratam participação social como favor da Administração ou que reduzem cidadania ao voto: cidadania inclui direitos civis, políticos e sociais e instrumentos contínuos de controle. Também desconfie da ideia de que mais Estado ou menos Estado seja, por si, resposta correta: a banca avalia a adequação do papel estatal ao problema descrito (prover, regular, fomentar ou garantir).`,
        keyPoints: [
          'Cidadão: titular de direitos, usuário, contribuinte e fiscal.',
          'Controle social: conselhos, ouvidorias, transparência, ação popular.',
          'Sociedade civil demanda e controla; não integra a Administração.',
        ],
      },
    ],
    glossary: [
      { term: 'Soberania', definition: 'Poder supremo do Estado sobre seu território e população, sem subordinação a outro poder.' },
      { term: 'Federação', definition: 'Forma de Estado com repartição constitucional de competências entre entes autônomos e vínculo indissolúvel.' },
      { term: 'Patrimonialismo', definition: 'Confusão entre patrimônio público e privado e uso do cargo como favor, herança colonial brasileira.' },
      { term: 'Accountability', definition: 'Dever de prestar contas e responder pelos atos e resultados perante a sociedade e órgãos de controle.' },
      { term: 'Coronelismo', definition: 'Poder político local das oligarquias na República Velha, baseado em troca de favores e controle do voto.' },
    ],
    concreteExample: {
      title: 'Classificando o Brasil e o papel do técnico',
      scenario: 'Em uma questão, afirma-se: "O Brasil é uma confederação presidencialista, pois os Estados são soberanos, e o técnico do BCB, como agente de governo, define as diretrizes da política monetária".',
      resolution: 'Há três erros. O Brasil é federação, não confederação: os Estados têm autonomia constitucional, não soberania, e o vínculo é indissolúvel. Presidencialismo é sistema de governo, não forma de Estado. E o técnico integra a Administração Pública, executando políticas e diretrizes definidas em lei e pelos órgãos competentes; não é agente de governo formulador das diretrizes.',
    },
    trap: 'A FGV mistura os três eixos: forma de Estado (federação), forma de governo (república) e sistema de governo (presidencialismo). Se a alternativa responde a um eixo com termo de outro, está errada.',
    activities: [
      {
        id: 'gp1-a1', type: 'quiz',
        prompt: 'Assinale a classificação correta do Brasil:',
        options: ['Federação, república presidencialista.', 'Confederação, monarquia parlamentarista.', 'Estado unitário, república parlamentarista.', 'Federação, monarquia presidencialista.'],
        correctIndex: 0,
        feedback: 'O Brasil é uma federação (forma de Estado), república (forma de governo) e presidencialista (sistema de governo), com entes federados autônomos, mas não soberanos.',
      },
      {
        id: 'gp1-a2', type: 'quiz',
        prompt: 'O Estado social ou de bem-estar caracteriza-se, em contraste com o Estado liberal, por:',
        options: ['Abstenção na economia e foco exclusivo em segurança e justiça.', 'Concentração do poder no monarca.', 'Intervenção econômica e provisão de serviços sociais como saúde e educação.', 'Eliminação da burocracia estatal.'],
        correctIndex: 2,
        feedback: 'O Estado social amplia a atuação estatal com intervenção econômica e prestações sociais; o liberal limita-se a funções mínimas, e o absolutista concentra o poder no monarca.',
      },
      {
        id: 'gp1-a3', type: 'caso_pratico',
        prompt: 'Um órgão trata cargos e recursos públicos como se fossem patrimônio pessoal do dirigente, distribuindo nomeações por favor. Esse traço histórico da formação brasileira é o:',
        options: ['Gerencialismo.', 'Federalismo cooperativo.', 'Parlamentarismo.', 'Patrimonialismo.'],
        correctIndex: 3,
        feedback: 'Patrimonialismo é a confusão entre público e privado, com uso do cargo e dos recursos como favor pessoal, herança da administração colonial que persiste em camadas.',
      },
      {
        id: 'gp1-a4', type: 'quiz',
        prompt: 'No parlamentarismo, diferentemente do presidencialismo:',
        options: ['Não existe chefe de Estado.', 'O chefe de governo depende da confiança do Parlamento e pode ser destituído por voto de desconfiança.', 'O mandato do chefe de governo é fixo e incomunicável com o Legislativo.', 'Os Estados-membros são soberanos.'],
        correctIndex: 1,
        feedback: 'No parlamentarismo, o primeiro-ministro governa enquanto mantiver a confiança do Parlamento; no presidencialismo, o Presidente tem mandato fixo e acumula chefia de Estado e de governo.',
      },
    ],
  },
  'gp-2': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Administração estratégica: do diagnóstico ao controle',
        body: `Administração estratégica é o processo contínuo de definir missão, visão e valores, analisar ambientes interno e externo, formular objetivos e estratégias, implementá-los e controlar resultados, ajustando o rumo. Missão é a razão de existir da organização; visão é o futuro desejado; valores são os princípios que orientam a conduta. A análise SWOT (FOFA) cruza forças e fraquezas (ambiente interno, controlável) com oportunidades e ameaças (ambiente externo, não controlável). Erro clássico de prova: classificar "alta demanda da sociedade" como força — demanda é oportunidade (externa); força seria, por exemplo, equipe qualificada ou sistema confiável.

No setor público, a estratégia é limitada e orientada pela lei e pelo interesse público: não há "lucro" como objetivo, e os stakeholders incluem cidadãos, órgãos de controle, outros entes e servidores. Ferramentas adaptadas incluem o Balanced Scorecard, que traduz a estratégia em perspectivas (no setor público, a perspectiva do cidadão/sociedade ganha centralidade, ao lado de processos internos, aprendizado e orçamento), o ciclo PDCA (planejar, executar, verificar, agir) para melhoria contínua, e a gestão por objetivos e indicadores. Planejamento estratégico (longo prazo, organização inteira), tático (médio prazo, unidades) e operacional (curto prazo, tarefas e rotinas) formam a hierarquia que a banca cobra com exemplos de cada nível.`,
        keyPoints: [
          'SWOT: forças/fraquezas = interno; oportunidades/ameaças = externo.',
          'Estratégico/tático/operacional: longo/médio/curto prazo e abrangência decrescente.',
          'No setor público, estratégia serve ao interesse público e à lei, não ao lucro.',
        ],
        codeBlock: `SWOT (FOFA)
INTERNO (controlável):  Forças  | Fraquezas
EXTERNO (não controlável): Oportunidades | Ameaças
PDCA: Plan (planejar) -> Do (executar) -> Check (verificar) -> Act (agir/corrigir)`,
      },
      {
        heading: 'Organização do Estado e da gestão: administração direta e indireta',
        body: `A administração direta é o conjunto de órgãos que integram a estrutura dos entes federativos (ministérios, secretarias), sem personalidade jurídica própria: quem responde é o ente (União, Estado, Município). A administração indireta é composta por entidades com personalidade jurídica própria, criadas ou autorizadas por lei para executar atividades descentralizadas: autarquias (pessoas jurídicas de direito público, criadas por lei, ex.: Banco Central do Brasil, autarquia de natureza especial), fundações públicas (de direito público ou privado, conforme a lei instituidora), empresas públicas (capital exclusivamente público, forma societária qualquer) e sociedades de economia mista (capital público e privado, com controle estatal, forma de sociedade anônima). Empresas públicas e sociedades de economia mista exploram atividade econômica ou prestam serviços, sujeitando-se a regime híbrido: regras de direito privado temperadas por exigências públicas como concurso e licitação.

O terceiro setor (organizações sociais, organizações da sociedade civil de interesse público, entidades filantrópicas) não integra a Administração Pública: são pessoas privadas sem fins lucrativos que podem atuar em parceria com o Estado mediante contratos de gestão, termos de parceria ou de colaboração, com fomento e controle. A FGV adora incluir uma OS na administração indireta ou chamar o BCB de empresa pública. Fixe os marcadores: autarquia nasce por lei e é direito público; empresa pública tem capital 100% público; sociedade de economia mista mistura capital e é S.A.; fundação pública tem patrimônio afetado a finalidade pública.`,
        keyPoints: [
          'Direta: órgãos sem personalidade própria. Indireta: entidades com personalidade própria.',
          'BCB: autarquia federal de natureza especial.',
          'Terceiro setor não integra a Administração; atua por parceria e fomento.',
        ],
      },
      {
        heading: 'Departamentalização: como agrupar atividades',
        body: `Departamentalização é o agrupamento de atividades e pessoas em unidades organizacionais segundo um critério. Na funcional, agrupa-se por especialidade (finanças, pessoas, tecnologia): ganha-se especialização e economia de escala, mas pode gerar visão fragmentada e conflitos entre áreas. Na por produto/serviço, cada unidade cuida de um produto ou linha: foco e responsabilidade por resultado, com possível duplicação de recursos. Na por cliente/usuário, agrupa-se pelo público atendido (pessoa física, empresas, outros órgãos): melhora o atendimento específico, ao custo de duplicações. Na geográfica ou territorial, por região: aproxima do contexto local, útil em organizações com atuação nacional como o BCB e suas representações regionais. Na por processo, segue o fluxo de trabalho (recebimento, análise, decisão, pagamento): favorece a visão ponta a ponta e a melhoria do fluxo. Na por projeto, estrutura temporária para um empreendimento específico, frequentemente combinada à funcional na estrutura matricial, que gera dupla subordinação e exige gestão de conflitos de autoridade.

Não existe critério universalmente melhor: a escolha depende de estratégia, tamanho, dispersão geográfica, diversidade de produtos e perfil dos usuários. Em prova, o enunciado descreve o agrupamento e pede o critério — identifique a variável que organiza as unidades (função, produto, cliente, lugar, processo) e ignore o nome formal dado ao departamento.`,
        keyPoints: [
          'Funcional: especialidade. Produto: resultado. Cliente: público. Geográfica: território. Processo: fluxo.',
          'Matricial combina funcional e projeto, com dupla subordinação.',
          'Critério adequado depende da estratégia e do contexto, não há modelo único.',
        ],
      },
      {
        heading: 'Centralização, descentralização e desconcentração',
        body: `Centralização concentra decisões e execução em um único centro; descentralização administrativa transfere a execução de atividades (e, conforme o caso, competências) para outra pessoa jurídica — é o que ocorre quando a União cria uma autarquia para executar determinada função. Desconcentração é distribuição interna de competências entre órgãos da mesma pessoa jurídica, mantida a hierarquia: criar superintendências regionais dentro de um ministério ou departamentos dentro do BCB é desconcentrar, não descentralizar. A descentralização pode ser política (entes federativos com competências próprias), administrativa por outorga (criação de entidade da administração indireta, com transferência da titularidade do serviço) ou por delegação (transferência apenas da execução a particulares, por concessão ou permissão, mantida a titularidade estatal).

Vantagens da descentralização: especialização, agilidade, aproximação do usuário e alívio do centro. Riscos: perda de uniformidade, duplicação de estruturas, dificuldade de coordenação e controle — daí a supervisão ministerial e os mecanismos de governança. A desconcentração, por sua vez, aproxima a decisão do local da ação sem criar nova pessoa jurídica, preservando a hierarquia e o poder de avocação. A troca mais cobrada é chamar de descentralização a simples criação de órgãos internos: sem nova pessoa jurídica, é desconcentração.`,
        keyPoints: [
          'Descentralização: outra pessoa jurídica. Desconcentração: órgãos da mesma pessoa jurídica.',
          'Outorga transfere titularidade; delegação transfere só a execução.',
          'Descentralizar exige coordenação e controle para não fragmentar a ação estatal.',
        ],
        callout: 'Teste rápido: criou nova pessoa jurídica? Descentralização. Criou órgão/departamento interno? Desconcentração.',
      },
      {
        heading: 'Estratégia e estrutura a serviço do resultado público',
        body: `Estratégia sem estrutura vira intenção; estrutura sem estratégia vira burocracia vazia. O desenho organizacional deve seguir a estratégia: se o objetivo é atender melhor o cidadão em todo o país, fazem sentido canais digitais centralizados combinados com presença regional desconcentrada; se o objetivo é especialização técnica, a departamentalização funcional e entidades descentralizadas especializadas ganham força. Indicadores ligam os dois planos: cada objetivo estratégico desdobra-se em metas por unidade, com responsáveis, prazos e medidas de resultado (não só de esforço).

A gestão de riscos completa o quadro: identificar eventos que podem comprometer objetivos, avaliar probabilidade e impacto, e tratar com controles proporcionais. Para o técnico, isso aparece no cotidiano como priorização de demandas, cumprimento de prazos, registro adequado das decisões e escalonamento de problemas que excedem sua competência. Em questões de caso, a alternativa correta costuma ser a que conecta diagnóstico, objetivo mensurável, estrutura adequada e controle — e as erradas isolam uma ferramenta (só SWOT, só organograma, só indicador) como se resolvesse tudo.`,
        keyPoints: [
          'Estrutura segue a estratégia; indicadores desdobram objetivos em metas.',
          'Gestão de riscos protege os objetivos, não é fim em si.',
        ],
      },
    ],
    glossary: [
      { term: 'Autarquia', definition: 'Entidade da administração indireta, pessoa jurídica de direito público criada por lei para atividade típica de Estado.' },
      { term: 'Desconcentração', definition: 'Distribuição interna de competências entre órgãos da mesma pessoa jurídica, mantida a hierarquia.' },
      { term: 'Descentralização', definition: 'Transferência de atividade ou competência para outra pessoa jurídica, por outorga ou delegação.' },
      { term: 'Departamentalização', definition: 'Agrupamento de atividades em unidades segundo critério como função, produto, cliente, território ou processo.' },
      { term: 'Stakeholders', definition: 'Partes interessadas afetadas pela organização: cidadãos, servidores, órgãos de controle, parceiros.' },
    ],
    concreteExample: {
      title: 'Reorganizando o atendimento regional',
      scenario: 'Um órgão federal cria representações regionais próprias para atender cidadãos em várias capitais e, ao mesmo tempo, transfere a execução de um serviço especializado para uma autarquia recém-criada por lei. A análise SWOT do órgão apontou equipe técnica qualificada e crescimento da demanda digital.',
      resolution: 'As representações regionais são desconcentração (órgãos da mesma pessoa jurídica, critério geográfico de departamentalização). A transferência para a autarquia é descentralização por outorga (nova pessoa jurídica de direito público). Na SWOT, equipe qualificada é força (interno) e crescimento da demanda digital é oportunidade (externo) — inverter os dois é o erro que a banca espera.',
    },
    trap: 'A FGV chama de "descentralização" a criação de departamentos ou regionais dentro do mesmo órgão. Sem nova pessoa jurídica, é desconcentração. Outra armadilha: incluir organização social na administração indireta — terceiro setor não integra a Administração.',
    activities: [
      {
        id: 'gp2-a1', type: 'quiz',
        prompt: 'Na análise SWOT, constitui uma oportunidade:',
        options: ['Equipe interna altamente qualificada.', 'Sistema de informação obsoleto.', 'Alta rotatividade de servidores.', 'Aumento da demanda da sociedade por serviços digitais.'],
        correctIndex: 3,
        feedback: 'Oportunidades e ameaças são fatores externos não controláveis, como a demanda social; equipe qualificada é força e sistema obsoleto/rotatividade são fraquezas internas.',
      },
      {
        id: 'gp2-a2', type: 'caso_pratico',
        prompt: 'O BCB cria um novo departamento interno e amplia suas representações regionais, sem criar nova pessoa jurídica. Trata-se de:',
        options: ['Descentralização por outorga.', 'Desconcentração administrativa.', 'Descentralização por delegação.', 'Privatização.'],
        correctIndex: 1,
        feedback: 'Distribuir competências entre órgãos da mesma pessoa jurídica, mantida a hierarquia, é desconcentração; descentralização exige transferência para outra pessoa jurídica.',
      },
      {
        id: 'gp2-a3', type: 'quiz',
        prompt: 'Integra a administração indireta federal:',
        options: ['Banco Central do Brasil, autarquia de natureza especial.', 'Ministério da Fazenda.', 'Organização social com contrato de gestão.', 'Secretaria de um ministério.'],
        correctIndex: 0,
        feedback: 'Autarquias como o BCB integram a administração indireta com personalidade jurídica própria; ministérios e secretarias são administração direta, e organizações sociais são terceiro setor.',
      },
      {
        id: 'gp2-a4', type: 'quiz',
        prompt: 'Agrupar unidades pelo público atendido (cidadãos, empresas, órgãos públicos) caracteriza departamentalização:',
        options: ['Funcional.', 'Por processo.', 'Por cliente/usuário.', 'Geográfica.'],
        correctIndex: 2,
        feedback: 'Quando a variável organizadora é o público atendido, a departamentalização é por cliente/usuário; funcional agrupa por especialidade e geográfica, por território.',
      },
    ],
  },
  'gp-3': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Agentes públicos: quem age em nome do Estado',
        body: `Agente público é toda pessoa física que exerce, ainda que transitoriamente e mesmo sem remuneração, função pública. A classificação doutrinária mais cobrada distingue: agentes políticos, que ocupam os cargos de cúpula e exercem função de governo com mandato ou nomeação política (Presidente, Ministros, parlamentares, magistrados em sentido amplo conforme o autor); agentes administrativos, vinculados profissionalmente à Administração — servidores estatutários, empregados públicos celetistas e servidores temporários; agentes honoríficos, cidadãos convocados para função pública transitória sem vínculo profissional, como jurados e mesários eleitorais; agentes delegados, particulares que executam serviço público por delegação, como concessionários e tabeliães; e agentes credenciados, que representam a Administração em atos específicos mediante credenciamento. As classificações variam entre autores, mas a banca cobra sobretudo o contraste político × administrativo × honorífico × delegado.

A consequência prática da classificação é o regime aplicável: o servidor estatutário submete-se à Lei 8.112/1990 e à estabilidade constitucional; o empregado público, à CLT com temperamentos públicos (concurso, teto, acumulação); o temporário, a regime especial por prazo determinado para necessidade temporária de excepcional interesse público; o agente político, a regime próprio de responsabilidade. Para fins de improbidade administrativa e de crimes contra a Administração, o conceito de agente público é amplo e alcança também quem exerce função pública sem vínculo permanente.`,
        keyPoints: [
          'Agente público: exerce função pública, ainda que transitória e sem remuneração.',
          'Políticos decidem; administrativos executam profissionalmente; honoríficos são convocados; delegados são particulares em serviço público.',
          'Regime jurídico depende da espécie de vínculo.',
        ],
      },
      {
        heading: 'Normas constitucionais e legais aplicáveis aos agentes',
        body: `O núcleo constitucional está no art. 37 da CF: princípios da Administração, acesso por concurso para cargos efetivos, livre nomeação para cargos em comissão de direção, chefia e assessoramento, vedação de acumulação com exceções, teto remuneratório, irredutibilidade, licitação, responsabilidade objetiva do Estado com regresso por dolo ou culpa e sanções por improbidade. Somam-se a estabilidade após três anos e avaliação especial (art. 41), o regime próprio de previdência (art. 40) e as regras de mandato eletivo do servidor (art. 38). No plano legal federal, a Lei 8.112/1990 disciplina provimento, direitos, deveres, proibições e regime disciplinar do servidor estatutário; o Código de Ética (Decreto 1.171/1994) orienta a conduta; e a Lei de Improbidade Administrativa alcança agentes públicos em sentido amplo.

A gestão dos agentes combina mérito e desenvolvimento: concurso público como porta de entrada impessoal, estágio probatório com avaliação, capacitação contínua, avaliação de desempenho, mobilidade e responsabilização proporcional. A FGV testa situações de fronteira: empregado de empresa pública também se submete à vedação de acumulação e ao teto; mesário eleitoral é agente público honorífico; concessionário de serviço público não vira servidor, mas responde como agente delegado para certos fins. Guarde a pergunta-guia: qual é o vínculo e qual regime decorre dele?`,
        keyPoints: [
          'Art. 37 CF + Lei 8.112/1990 + Código de Ética formam o núcleo do servidor federal.',
          'Empregado público: CLT com limites públicos (concurso, teto, acumulação).',
          'Conceito de agente público para improbidade é amplo.',
        ],
      },
      {
        heading: 'Atendimento ao cidadão: direitos do usuário (Lei 13.460/2017)',
        body: `A Lei 13.460/2017, o Código de Defesa do Usuário do Serviço Público, estabelece direitos básicos do usuário: atendimento com urbanidade, respeito, acessibilidade e cortesia; igualdade no tratamento, vedada discriminação; presunção de boa-fé; atuação segundo padrões de qualidade e regularidade; obtenção de informações claras sobre serviços, prazos e decisões; e proteção de dados pessoais. Cada órgão deve divulgar carta de serviços ao usuário, informando serviços prestados, requisitos, prazos, formas de acesso e padrões de qualidade, e avaliar periodicamente a satisfação dos usuários.

A lei disciplina as ouvidorias como canal de manifestações (reclamações, denúncias, sugestões, elogios e pedidos de informação), com resposta conclusiva em até trinta dias, prorrogável uma única vez por igual período mediante justificativa expressa. Prevê ainda conselhos de usuários, instância de participação e controle social sobre a prestação dos serviços. O Decreto 9.094/2017 (Simplifique!) reforça a desburocratização: órgãos federais não devem exigir do usuário documento ou informação que já constem de base de dados oficial, devem aceitar declarações do cidadão nos casos previstos e presumir sua boa-fé, cabendo à Administração buscar internamente o que já possui. Exigir certidão que o próprio Estado emite e mantém em sistema é o exemplo clássico de violação cobrado em prova.`,
        keyPoints: [
          'Lei 13.460/2017: direitos do usuário, carta de serviços, ouvidoria, conselhos de usuários.',
          'Ouvidoria: resposta conclusiva em 30 dias, prorrogável uma vez por igual período.',
          'Decreto 9.094/2017: não exigir documento que já está em base oficial federal.',
        ],
        codeBlock: `ATENDIMENTO AO CIDADÃO — MARCOS
Lei 13.460/2017: direitos do usuário + carta de serviços + ouvidoria (30+30 dias)
Decreto 9.094/2017: simplificação, boa-fé presumida, nada de pedir o que o
Estado já tem em base oficial
Qualidade percebida (SERVQUAL): tangibilidade, confiabilidade,
responsividade, segurança, empatia`,
      },
      {
        heading: 'Qualidade no atendimento: SERVQUAL e gestão de filas e canais',
        body: `A qualidade do serviço pode ser avaliada pela distância entre expectativa e percepção do usuário. O modelo SERVQUAL organiza essa percepção em cinco dimensões: tangibilidade (instalações, equipamentos, aparência), confiabilidade (cumprir o prometido com exatidão), responsividade (prontidão e disposição para ajudar), segurança (competência e cortesia que inspiram confiança) e empatia (atenção individualizada). No serviço público, confiabilidade e responsividade costumam pesar mais: prazo cumprido e resposta clara valem mais que prédio bonito.

Operacionalmente, qualidade exige desenho de canais (presencial, telefônico, digital) com informações consistentes entre eles, linguagem simples, acessibilidade para pessoas com deficiência, gestão de filas e tempos de espera, registro e rastreabilidade das demandas, e indicadores como tempo médio de atendimento e de resolução, taxa de resolução no primeiro contato e satisfação do usuário. Digitalizar sem redesenhar o processo apenas transfere a fila para a tela; e canal digital não pode excluir quem não tem acesso ou habilidade tecnológica, sob pena de violar igualdade e acessibilidade. Em questões de caso, prefira a alternativa que combina padronização do atendimento com personalização do acolhimento, e desconfie de soluções que só aumentam controle sobre o usuário sem melhorar o serviço.`,
        keyPoints: [
          'SERVQUAL: tangibilidade, confiabilidade, responsividade, segurança, empatia.',
          'Indicadores: tempo de resolução, primeiro contato, satisfação.',
          'Digitalização sem redesenho e sem acessibilidade não é melhoria.',
        ],
      },
      {
        heading: 'O técnico na linha de frente: postura, informação e limites',
        body: `Quem atende representa a instituição: deve identificar-se, ouvir sem interromper, confirmar o entendimento da demanda, informar requisitos e prazos com precisão, registrar o atendimento e, quando não puder resolver, encaminhar com orientação clara sobre o próximo passo. Informação incorreta sobre prazo ou documento gera retrabalho e quebra de confiança; promessa que excede a competência do agente gera expectativa ilegítima. O atendimento também tem limites legais: sigilo de informações protegidas, proteção de dados pessoais, impessoalidade no tratamento (sem furar fila por conhecimento pessoal) e recusa fundamentada quando o pedido é ilegal ou impossível, indicando vias de recurso ou manifestação.

Situações difíceis — usuário exaltado, demanda repetida, erro da própria Administração — pedem escuta ativa, empatia sem submissão, foco no fato e na solução, e registro fiel do ocorrido. Reconhecer erro institucional e corrigi-lo rapidamente protege a confiança mais que negá-lo. A banca costuma opor duas posturas: a burocrática defensiva ("não é meu setor, procure outro lugar") e a resolutiva dentro da legalidade ("vou registrar, consultar o setor responsável e informar o protocolo e o prazo"). A segunda é a esperada, sempre sem prometer resultado que dependa de decisão alheia.`,
        keyPoints: [
          'Atender bem: ouvir, informar com precisão, registrar, encaminhar com protocolo e prazo.',
          'Limites: sigilo, dados pessoais, impessoalidade, competência.',
          'Erro institucional se reconhece e se corrige; não se promete o que não se decide.',
        ],
      },
    ],
    glossary: [
      { term: 'Agente honorífico', definition: 'Cidadão convocado para função pública transitória, sem vínculo profissional, como jurado ou mesário eleitoral.' },
      { term: 'Carta de serviços', definition: 'Documento que informa serviços, requisitos, prazos e padrões de qualidade do órgão (Lei 13.460/2017).' },
      { term: 'Ouvidoria', definition: 'Canal de manifestações do usuário, com resposta conclusiva em 30 dias prorrogáveis uma vez.' },
      { term: 'Responsividade', definition: 'Dimensão do SERVQUAL ligada à prontidão e disposição para atender e ajudar o usuário.' },
      { term: 'Usuário de serviço público', definition: 'Pessoa física ou jurídica que se beneficia ou utiliza, efetiva ou potencialmente, de serviço público.' },
    ],
    concreteExample: {
      title: 'Documento que o Estado já tem e manifestação sem resposta',
      scenario: 'Cidadã procura atendimento federal e lhe exigem certidão emitida por outro órgão federal, cujos dados estão em base oficial. Ela registra reclamação na ouvidoria e, passados 45 dias sem qualquer resposta ou justificativa de prorrogação, procura saber seus direitos.',
      resolution: 'A exigência viola o Decreto 9.094/2017: a Administração deve obter diretamente a informação disponível em base oficial, presumindo a boa-fé da usuária. Na ouvidoria, a Lei 13.460/2017 garante resposta conclusiva em até 30 dias, prorrogável uma vez por igual período com justificativa expressa; 45 dias de silêncio sem justificativa descumprem a lei e ferem os direitos de informação e de atendimento com qualidade.',
    },
    trap: 'A FGV afirma que o prazo da ouvidoria é de "30 dias úteis improrrogáveis" ou que a carta de serviços é facultativa. O prazo é de 30 dias, prorrogável uma vez por igual período com justificativa, e a carta de serviços é obrigatória pela Lei 13.460/2017.',
    activities: [
      {
        id: 'gp3-a1', type: 'quiz',
        prompt: 'É exemplo de agente público honorífico:',
        options: ['Mesário eleitoral convocado.', 'Ministro de Estado.', 'Servidor estatutário do BCB.', 'Empregado de empresa pública.'],
        correctIndex: 0,
        feedback: 'Agentes honoríficos são cidadãos convocados para função pública transitória sem vínculo profissional, como mesários e jurados; ministro é agente político e os demais são agentes administrativos.',
      },
      {
        id: 'gp3-a2', type: 'caso_pratico',
        prompt: 'Órgão federal exige do cidadão documento cujas informações já constam de base de dados oficial da União. À luz do Decreto 9.094/2017, a exigência é:',
        options: ['Correta, pois cabe ao usuário comprovar tudo documentalmente.', 'Indevida: a Administração deve obter a informação diretamente, presumindo a boa-fé do usuário.', 'Correta apenas se o documento for autenticado em cartório.', 'Indevida somente para idosos.'],
        correctIndex: 1,
        feedback: 'O Decreto 9.094/2017 veda exigir documento ou informação já disponíveis em base oficial federal e estabelece a presunção de boa-fé do usuário, cabendo à Administração buscar internamente os dados.',
      },
      {
        id: 'gp3-a3', type: 'quiz',
        prompt: 'O prazo legal para resposta conclusiva da ouvidoria às manifestações do usuário é de:',
        options: ['15 dias corridos, improrrogáveis.', '60 dias úteis.', '90 dias, prorrogáveis sucessivamente.', '30 dias, prorrogável uma vez por igual período mediante justificativa.'],
        correctIndex: 3,
        feedback: 'A Lei 13.460/2017 fixa resposta conclusiva em até trinta dias, prorrogável uma única vez por igual período mediante justificativa expressa.',
      },
      {
        id: 'gp3-a4', type: 'quiz',
        prompt: 'No modelo SERVQUAL, cumprir o serviço prometido com exatidão e no prazo corresponde à dimensão:',
        options: ['Tangibilidade.', 'Empatia.', 'Confiabilidade.', 'Responsividade.'],
        correctIndex: 2,
        feedback: 'Confiabilidade é entregar o prometido com exatidão; responsividade é prontidão para ajudar, empatia é atenção individualizada e tangibilidade refere-se a instalações e equipamentos.',
      },
    ],
  },
  'gp-4': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Comunicação interna e externa: fluxos, canais e barreiras',
        body: `Comunicação organizacional é o processo de transmitir e compreender informações entre pessoas e unidades, dentro e fora da instituição. Os fluxos internos são: descendente (da chefia aos subordinados: ordens, orientações, feedback), ascendente (dos subordinados à chefia: relatórios, sugestões, manifestações), horizontal ou lateral (entre pares e unidades do mesmo nível: coordenação) e diagonal (entre níveis e áreas diferentes). A comunicação formal segue canais oficiais (ofícios, sistemas, reuniões registradas); a informal (conversas, redes de relacionamento, a chamada "rádio corredor") é inevitável e pode tanto agilizar quanto distorcer — cabe à gestão alimentar os canais formais com informação tempestiva para reduzir boatos.

As barreiras mais cobradas são: ruído e sobrecarga de informações, linguagem técnica ou ambígua, diferenças de percepção e de cultura, filtros hierárquicos que suavizam más notícias ao subir, emoções e preconceitos, e ausência de feedback — sem retorno, o emissor não sabe se foi compreendido. Comunicação eficaz exige mensagem clara e adequada ao público, canal apropriado, escuta ativa e confirmação de entendimento. Na comunicação externa, somam-se transparência, linguagem simples, acessibilidade e coerência entre o que a instituição diz e faz; no BCB, a comunicação oficial também observa sigilos legais e a sensibilidade de informações econômicas, o que reforça a necessidade de porta-vozes e canais autorizados.`,
        keyPoints: [
          'Fluxos: descendente, ascendente, horizontal e diagonal.',
          'Sem feedback não há confirmação de compreensão.',
          'Barreiras: ruído, sobrecarga, jargão, filtros hierárquicos, emoções.',
        ],
      },
      {
        heading: 'Relacionamento interpessoal e trabalho em equipe',
        body: `Equipe não é simples agrupamento de pessoas: é conjunto com objetivo comum, papéis complementares, interdependência e responsabilidade compartilhada pelos resultados. O modelo de Tuckman descreve estágios de desenvolvimento: formação (conhecimento mútuo e dependência da liderança), tormenta ou conflito (disputas por papéis e métodos), normatização (acordos e coesão) e desempenho (autonomia e foco em resultados), acrescido do encerramento em equipes temporárias. Conflito na fase de tormenta é esperado e, bem conduzido, amadurece a equipe; reprimi-lo apenas o desloca.

Equipes eficazes combinam objetivo claro e compartilhado, papéis definidos, confiança, comunicação aberta, liderança situacional, diversidade de competências e avaliação do próprio funcionamento. Relacionamento interpessoal saudável apoia-se em respeito, escuta, feedback construtivo, reconhecimento e tratamento impessoal das divergências — discordar da ideia sem atacar a pessoa. No serviço público, somam-se a ética, a impessoalidade e a colaboração entre unidades: reter informação para ganhar poder interno é disfunção clássica que a banca condena nas alternativas.`,
        keyPoints: [
          'Tuckman: formação, tormenta, normatização, desempenho.',
          'Equipe tem objetivo comum, papéis complementares e responsabilidade compartilhada.',
          'Feedback construtivo ataca o problema, não a pessoa.',
        ],
      },
      {
        heading: 'Gestão de conflitos: fontes, estilos e negociação',
        body: `Conflito é divergência percebida de interesses, valores ou interpretações; pode ser disfuncional (quando paralisa e deteriora relações) ou funcional (quando expõe problemas, gera inovação e melhora decisões). Fontes frequentes: escassez de recursos, interdependência de tarefas, metas incompatíveis entre áreas, comunicação deficiente, diferenças de valores e ambiguidade de papéis. Gerir conflito não é eliminá-lo, mas conduzi-lo a resultado produtivo, no nível adequado e com as partes certas.

O modelo de Thomas-Kilmann descreve cinco estilos conforme assertividade e cooperação: competir (assertivo e não cooperativo: ganhar-perder), colaborar (assertivo e cooperativo: ganhar-ganhar, busca solução que atenda aos interesses de ambos), comprometer ou transigir (meio-termo, concessões recíprocas), evitar (fugir do conflito, útil quando o tema é trivial ou é preciso esfriar ânimos) e acomodar (ceder para preservar a relação, útil quando o outro está certo ou o tema importa mais para ele). Não há estilo universalmente correto: colaborar é preferível quando interesses são importantes e há tempo e confiança; competir pode ser necessário em emergência ou questão inegociável de legalidade; evitar serve como pausa, não como solução permanente. A negociação integrativa busca ampliar o bolo (interesses, não posições), enquanto a distributiva divide um bolo fixo; mediação usa terceiro neutro que facilita o acordo sem decidir, diferindo da arbitragem, em que o terceiro decide.`,
        keyPoints: [
          'Conflito pode ser funcional: expõe problemas e melhora decisões.',
          'Thomas-Kilmann: competir, colaborar, comprometer, evitar, acomodar.',
          'Mediação facilita acordo; arbitragem decide pelas partes.',
        ],
        codeBlock: `ESTILO (Thomas-Kilmann) | ASSERTIVIDADE | COOPERAÇÃO | QUANDO AJUDA
Competir                | alta          | baixa      | emergência, legalidade
Colaborar               | alta          | alta       | interesses importantes
Comprometer             | média         | média      | tempo curto, meio-termo
Evitar                  | baixa         | baixa      | tema trivial, esfriar
Acomodar                | baixa         | alta       | preservar relação, outro certo`,
      },
      {
        heading: 'Governança pública: princípios e mecanismos (Decreto 9.203/2017)',
        body: `Governança pública é o conjunto de mecanismos de liderança, estratégia e controle postos em prática para avaliar, direcionar e monitorar a gestão, com vistas à condução de políticas públicas e à prestação de serviços de interesse da sociedade — é a definição do Decreto 9.203/2017, que institui a política de governança da administração pública federal. Seus princípios são: capacidade de resposta, integridade, confiabilidade, melhoria regulatória, transparência e accountability (prestação de contas e responsabilização). Repare que eficiência e legalidade, embora essenciais à gestão, não são a lista de princípios de governança do decreto — a banca mistura as listas.

Governança não se confunde com gestão: governança direciona, monitora e avalia (função de quem governa e dos colegiados); gestão planeja, executa e controla as atividades do dia a dia. Os mecanismos se desdobram em liderança (pessoas, competências, conduta ética), estratégia (objetivos, indicadores, gestão de riscos) e controle (controles internos, auditoria, transparência, corregedoria). O modelo das três linhas organiza as responsabilidades: primeira linha, a gestão operacional que executa e controla seus processos; segunda linha, funções de supervisão e apoio como gestão de riscos, conformidade e controle interno; terceira linha, auditoria interna independente que avalia as duas primeiras. Controle externo (Congresso/TCU) e controle social completam o sistema, sem integrar as três linhas internas.`,
        keyPoints: [
          'Governança: avaliar, direcionar, monitorar. Gestão: planejar, executar, controlar.',
          'Princípios do Decreto 9.203/2017: resposta, integridade, confiabilidade, melhoria regulatória, transparência, accountability.',
          'Três linhas: operação, supervisão/riscos/conformidade, auditoria interna.',
        ],
      },
      {
        heading: 'Integridade, riscos e transparência como prática cotidiana',
        body: `Programa de integridade reúne medidas de prevenção, detecção e correção de fraudes e desvios: código de conduta, canal de denúncias com proteção ao denunciante, gestão de conflitos de interesse, due diligence de parceiros, treinamento e responsabilização. Gestão de riscos identifica eventos que podem afetar objetivos, avalia probabilidade e impacto e define respostas (evitar, reduzir, compartilhar ou aceitar) com controles proporcionais ao risco — controle que custa mais que o risco que mitiga é ineficiência, não prudência.

Transparência ativa (publicar espontaneamente informações de interesse público) e passiva (responder a pedidos de acesso) concretizam o controle social, ressalvadas as hipóteses legais de sigilo, como informações pessoais e dados protegidos por sigilo bancário ou fiscal. Para o técnico, governança aparece em atos simples: registrar decisões e seus fundamentos, segregar funções incompatíveis (quem autoriza não é quem executa nem quem confere), declarar conflito de interesse, usar canais oficiais e não reter informação relevante. Em questões de caso, a alternativa correta fortalece simultaneamente resultado e controle; desconfie de atalhos que prometem rapidez eliminando registro, segregação ou transparência.`,
        keyPoints: [
          'Integridade: prevenir, detectar, corrigir; canal de denúncias protegido.',
          'Segregação de funções: autorizar, executar e conferir por pessoas distintas.',
          'Transparência é regra; sigilo é exceção legal fundamentada.',
        ],
      },
    ],
    glossary: [
      { term: 'Governança pública', definition: 'Mecanismos de liderança, estratégia e controle para avaliar, direcionar e monitorar a gestão (Decreto 9.203/2017).' },
      { term: 'Accountability', definition: 'Prestação de contas e responsabilização de agentes e instituições por atos e resultados.' },
      { term: 'Mediação', definition: 'Solução de conflito com terceiro neutro que facilita o acordo, sem poder de decidir.' },
      { term: 'Três linhas', definition: 'Modelo de responsabilidades: gestão operacional; riscos/conformidade; auditoria interna independente.' },
      { term: 'Conflito de interesse', definition: 'Situação em que interesse privado do agente pode influenciar, ou parecer influenciar, sua atuação pública.' },
    ],
    concreteExample: {
      title: 'Duas áreas disputando o mesmo sistema e a mesma equipe',
      scenario: 'As áreas de atendimento e de tecnologia disputam prioridade no desenvolvimento de um sistema e a alocação de dois analistas. As reuniões viraram troca de acusações, e cada chefia retém informações da outra. A direção quer uma solução que atenda aos dois interesses centrais e melhore o controle do processo.',
      resolution: 'O conflito tem fontes típicas: recurso escasso, interdependência e comunicação deficiente. O estilo adequado é colaborar (assertivo e cooperativo), negociando por interesses — prazos e riscos de cada área — em vez de posições, com critérios transparentes de priorização. Reter informação viola comunicação e governança; registrar critérios, responsáveis e indicadores do acordo concretiza liderança, estratégia e controle.',
    },
    trap: 'A FGV lista "legalidade, impessoalidade, moralidade, publicidade e eficiência" como princípios de governança do Decreto 9.203/2017. Esse é o LIMPE do art. 37 da CF; os princípios de governança são capacidade de resposta, integridade, confiabilidade, melhoria regulatória, transparência e accountability.',
    activities: [
      {
        id: 'gp4-a1', type: 'quiz',
        prompt: 'São princípios da governança pública segundo o Decreto 9.203/2017:',
        options: ['Legalidade, impessoalidade, moralidade, publicidade e eficiência.', 'Capacidade de resposta, integridade, confiabilidade, melhoria regulatória, transparência e accountability.', 'Hierarquia, formalismo, impessoalidade e meritocracia.', 'Centralização, especialização e departamentalização.'],
        correctIndex: 1,
        feedback: 'O Decreto 9.203/2017 lista capacidade de resposta, integridade, confiabilidade, melhoria regulatória, transparência e accountability; o LIMPE é do art. 37 da Constituição.',
      },
      {
        id: 'gp4-a2', type: 'caso_pratico',
        prompt: 'Diante de divergência importante entre duas áreas, a chefia busca solução que atenda aos interesses centrais de ambas, com alta assertividade e alta cooperação. No modelo de Thomas-Kilmann, o estilo é:',
        options: ['Competir.', 'Evitar.', 'Acomodar.', 'Colaborar.'],
        correctIndex: 3,
        feedback: 'Colaborar combina alta assertividade e alta cooperação em busca de ganho mútuo; competir é ganhar-perder, evitar é fugir do conflito e acomodar é ceder pelo outro.',
      },
      {
        id: 'gp4-a3', type: 'quiz',
        prompt: 'No modelo das três linhas, a auditoria interna independente corresponde à:',
        options: ['Primeira linha.', 'Segunda linha.', 'Terceira linha.', 'Linha de controle externo do TCU.'],
        correctIndex: 2,
        feedback: 'A terceira linha é a auditoria interna independente; a primeira é a gestão operacional e a segunda reúne riscos, conformidade e supervisão, enquanto o TCU exerce controle externo.',
      },
      {
        id: 'gp4-a4', type: 'quiz',
        prompt: 'Nos estágios de desenvolvimento de equipes de Tuckman, disputas por papéis e métodos caracterizam a fase de:',
        options: ['Tormenta/conflito.', 'Formação.', 'Normatização.', 'Desempenho.'],
        correctIndex: 0,
        feedback: 'Após a formação, a fase de tormenta concentra disputas por papéis e métodos; superada ela, vêm a normatização, com acordos e coesão, e o desempenho autônomo.',
      },
    ],
  },
  'gpe-1': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Modelo patrimonialista: o cargo como patrimônio',
        body: `No modelo patrimonialista, típico das monarquias absolutistas e da administração colonial brasileira, não há distinção clara entre patrimônio público e privado do governante. Cargos são distribuídos como favor, prebenda ou recompensa por lealdade; o nepotismo, o clientelismo e a troca de favores estruturam o acesso ao Estado, e o servidor deve lealdade pessoal a quem o nomeou, não à lei ou ao interesse público. A corrupção, nesse modelo, não é desvio ocasional: é consequência da própria lógica de apropriação privada do público.

Suas marcas reconhecíveis em questões atuais são: nomeação de parentes e apadrinhados sem critério de mérito, uso de recursos e pessoal públicos para fins particulares, atendimento privilegiado a conhecidos e confusão entre agenda oficial e interesses privados. A FGV costuma apresentar uma prática contemporânea e pedir o modelo ao qual ela remete — se há favor pessoal e confusão público/privado, é patrimonialismo, ainda que ocorra dentro de um órgão moderno e informatizado. Modelos são lógicas de funcionamento, não apenas épocas históricas.`,
        keyPoints: [
          'Patrimonialismo: confusão entre público e privado, cargo como favor.',
          'Nepotismo e clientelismo são suas expressões típicas.',
          'Lealdade pessoal substitui a lealdade à lei e ao interesse público.',
        ],
      },
      {
        heading: 'Modelo burocrático: legalidade, impessoalidade e mérito — e suas disfunções',
        body: `A burocracia, na formulação de Max Weber, é a forma de organização baseada na autoridade legal-racional: competências definidas por normas, hierarquia de cargos, impessoalidade no tratamento, formalismo e registro escrito dos atos, profissionalização e seleção por mérito, carreira com remuneração fixa e separação entre cargo e pessoa que o ocupa. No Brasil, sua implantação sistemática começa com o DASP, em 1938, e se consolida com o concurso público e os princípios do art. 37 da CF. A burocracia foi um avanço civilizatório contra o patrimonialismo: garante previsibilidade, igualdade de tratamento e controle.

Suas disfunções, porém, são igualmente cobradas: formalismo excessivo (o meio vira fim), rigidez e resistência a mudanças, lentidão por excesso de controles prévios, despersonalização do atendimento, apego a regras mesmo quando frustram o objetivo, e transferência de responsabilidade ("cumpri o procedimento"). A distinção fina da prova: burocracia como modelo de organização não é sinônimo de "papelada inútil" — a papelada é a disfunção. Alternativas que dizem que o modelo burocrático se baseia em favoritismo ou que dispensa normas estão erradas; ele se baseia justamente em normas impessoais e mérito.`,
        keyPoints: [
          'Weber: autoridade legal-racional, hierarquia, impessoalidade, mérito, registro.',
          'Disfunções: formalismo, rigidez, lentidão, meios virando fins.',
          'Burocracia combate o patrimonialismo; não se confunde com ele.',
        ],
      },
      {
        heading: 'Nova Gestão Pública e a reforma gerencial brasileira (PDRAE)',
        body: `A Nova Gestão Pública (New Public Management), difundida a partir dos anos 1980, propõe importar instrumentos de gestão do setor privado sem abandonar o interesse público: foco em resultados e no cidadão-usuário, descentralização e autonomia gerencial com responsabilização, contratos de gestão com metas, avaliação de desempenho, competição administrada, transparência e controle por resultados em vez de apenas controle de procedimentos. No Brasil, o Plano Diretor da Reforma do Aparelho do Estado (PDRAE, 1995), conduzido por Bresser-Pereira, distinguiu quatro setores: núcleo estratégico (governo, formulação de políticas e leis), atividades exclusivas de Estado (fiscalização, regulação, segurança, arrecadação), serviços não exclusivos (educação, saúde, cultura, pesquisa — executáveis por organizações sociais com fomento público) e produção de bens e serviços para o mercado (empresas estatais, candidatas à privatização).

Os papéis do Estado se reconfiguram: menos executor direto de tudo, mais regulador, fomentador, contratante e garantidor. As críticas ao gerencialismo também caem: risco de tratar cidadão apenas como cliente, dificuldade de medir resultados sociais complexos, fragmentação por agências e contratos, e possível enfraquecimento de valores públicos como equidade e devido processo. A leitura madura para a prova é de complementaridade: legalidade e impessoalidade burocráticas protegem direitos; instrumentos gerenciais buscam eficiência e resultado; participação social e governança corrigem ambos. Órgãos como o BCB combinam núcleo técnico-regulador, regras estritas e metas de desempenho institucional.`,
        keyPoints: [
          'NGP: resultados, cidadão, autonomia com responsabilização, contratos de gestão.',
          'PDRAE: núcleo estratégico, atividades exclusivas, serviços não exclusivos, mercado.',
          'Estado regulador/fomentador/garantidor, não executor de tudo.',
        ],
        codeBlock: `MODELO          | LÓGICA CENTRAL              | RISCO TÍPICO
Patrimonialista | favor e confusão púb./priv. | nepotismo, corrupção
Burocrático     | norma, impessoalidade, mérito| formalismo, rigidez
Gerencial (NGP) | resultados e cidadão        | fragmentação, cliente x cidadão
Governança/societal | participação e rede     | coordenação complexa`,
      },
      {
        heading: 'O papel da área de recursos humanos: do departamento pessoal ao parceiro estratégico',
        body: `A área de gestão de pessoas evoluiu de departamento pessoal (rotinas de admissão, folha, controle de frequência e cumprimento da legislação) para função estratégica que conecta pessoas, competências e resultados institucionais. No modelo de Dave Ulrich, o RH exerce quatro papéis: parceiro estratégico (alinha pessoas à estratégia), agente de mudança (conduz transformações culturais e organizacionais), especialista administrativo (processos eficientes e confiáveis) e defensor dos funcionários (escuta, desenvolvimento e qualidade de vida). Nenhum papel elimina os outros: folha errada destrói a credibilidade do discurso estratégico.

Os processos integrados de gestão de pessoas, na sistematização de Chiavenato, são seis: agregar (recrutamento e seleção), aplicar (desenho de cargos e avaliação de desempenho), recompensar (remuneração e benefícios), desenvolver (treinamento e desenvolvimento), manter (qualidade de vida, relações e disciplina) e monitorar (sistemas de informação e indicadores). No setor público, esses processos operam sob restrições próprias: entrada por concurso, remuneração por lei, estabilidade, avaliação com devido processo e finalidade pública. O papel estratégico do RH público inclui planejar força de trabalho, mapear competências, preparar sucessão de funções críticas, desenvolver lideranças e produzir dados para decisão — não apenas processar papéis.`,
        keyPoints: [
          'Ulrich: parceiro estratégico, agente de mudança, especialista administrativo, defensor dos funcionários.',
          'Chiavenato: agregar, aplicar, recompensar, desenvolver, manter, monitorar.',
          'No setor público, mérito, legalidade e finalidade pública limitam e orientam o RH.',
        ],
      },
      {
        heading: 'Gestão estratégica de pessoas e competências no serviço público',
        body: `Gestão por competências parte das competências organizacionais necessárias à estratégia e as desdobra em competências individuais — conhecimentos, habilidades e atitudes (CHA) — que orientam seleção, capacitação, avaliação e movimentação. Em vez de apenas preencher cargos vagos, a instituição pergunta quais entregas precisa fazer e que pessoas, com que perfil, são necessárias hoje e no futuro, considerando aposentadorias, mudanças tecnológicas e novas atribuições. Planejamento de força de trabalho, banco de talentos, trilhas de aprendizagem e gestão do conhecimento são instrumentos dessa lógica.

As tensões típicas cobradas pela banca: meritocracia sem equidade pode reproduzir desigualdades de acesso; avaliação de desempenho sem critérios claros vira subjetivismo; capacitação sem aplicação no trabalho vira custo; e tecnologia de RH sem proteção de dados viola privacidade. A alternativa correta costuma equilibrar resultado, legalidade, desenvolvimento das pessoas e transparência de critérios. Para o técnico do BCB, isso se traduz em plano de desenvolvimento, feedback, metas claras e uso responsável dos sistemas de pessoal.`,
        keyPoints: [
          'Competência = conhecimentos + habilidades + atitudes voltados à entrega.',
          'Planejar pessoas é antecipar necessidades, não só preencher vagas.',
        ],
      },
    ],
    glossary: [
      { term: 'Clientelismo', definition: 'Troca de favores e benefícios públicos por apoio político, marca do patrimonialismo.' },
      { term: 'Autoridade legal-racional', definition: 'Base de legitimidade burocrática em Weber: obediência às normas e ao cargo, não à pessoa.' },
      { term: 'Contrato de gestão', definition: 'Instrumento que fixa metas e autonomia gerencial em troca de responsabilização por resultados.' },
      { term: 'Competência (CHA)', definition: 'Combinação de conhecimentos, habilidades e atitudes necessária a uma entrega no trabalho.' },
      { term: 'Núcleo estratégico', definition: 'Setor do PDRAE responsável por formular políticas e leis: governo e cúpula dos Poderes.' },
    ],
    concreteExample: {
      title: 'Três práticas, três modelos no mesmo órgão',
      scenario: 'Em um órgão, observam-se: (1) chefia que nomeia parentes para funções de confiança sem critério; (2) exigência de cinco assinaturas prévias para compra rotineira de baixo valor, atrasando o serviço por meses; (3) unidade com metas pactuadas, autonomia para organizar o trabalho e avaliação trimestral de resultados e satisfação do usuário.',
      resolution: '(1) É patrimonialismo: favor e confusão entre público e privado. (2) É disfunção burocrática: formalismo e controle prévio excessivo em que o meio vira fim — não é a burocracia em si, que se funda em norma e impessoalidade. (3) É gestão gerencial/NGP: autonomia com metas, responsabilização e foco no usuário, sem dispensar legalidade.',
    },
    trap: 'A FGV afirma que o modelo burocrático "se caracteriza pelo favoritismo e pela ausência de normas". É o oposto: burocracia é norma impessoal, hierarquia e mérito; favoritismo é patrimonialismo. Outra troca: dizer que a NGP elimina o controle — ela desloca o ênfase do controle de procedimentos para o controle de resultados.',
    activities: [
      {
        id: 'gpe1-a1', type: 'quiz',
        prompt: 'A confusão entre patrimônio público e privado e a distribuição de cargos como favor caracterizam o modelo:',
        options: ['Burocrático.', 'Patrimonialista.', 'Gerencial.', 'De governança em rede.'],
        correctIndex: 1,
        feedback: 'Patrimonialismo é a lógica do cargo como patrimônio e favor pessoal, com nepotismo e clientelismo; burocracia e gerencialismo surgem justamente para superá-la.',
      },
      {
        id: 'gpe1-a2', type: 'quiz',
        prompt: 'No PDRAE (1995), educação e saúde, executáveis por organizações sociais com fomento público, pertencem ao setor de:',
        options: ['Núcleo estratégico.', 'Atividades exclusivas de Estado.', 'Serviços não exclusivos.', 'Produção para o mercado.'],
        correctIndex: 2,
        feedback: 'Serviços não exclusivos, como educação, saúde e cultura, podem ser executados por organizações sociais com fomento e controle público, sem serem atividades exclusivas de Estado.',
      },
      {
        id: 'gpe1-a3', type: 'caso_pratico',
        prompt: 'Área de RH que alinha competências à estratégia, conduz mudança cultural e mantém folha e processos confiáveis exerce, no modelo de Ulrich, os papéis de:',
        options: ['Apenas departamento pessoal.', 'Somente defensor dos funcionários.', 'Auditoria externa e controle disciplinar.', 'Parceiro estratégico, agente de mudança e especialista administrativo.'],
        correctIndex: 3,
        feedback: 'Ulrich combina parceiro estratégico, agente de mudança, especialista administrativo e defensor dos funcionários; eficiência operacional sustenta a credibilidade dos papéis estratégicos.',
      },
      {
        id: 'gpe1-a4', type: 'quiz',
        prompt: 'É disfunção típica do modelo burocrático:',
        options: ['Formalismo excessivo em que o procedimento vira fim em si.', 'Seleção por mérito.', 'Impessoalidade no tratamento.', 'Registro escrito dos atos.'],
        correctIndex: 0,
        feedback: 'Mérito, impessoalidade e registro são virtudes burocráticas; a disfunção é o formalismo e a rigidez que fazem o meio prevalecer sobre o objetivo do serviço.',
      },
    ],
  },
  'gpe-2': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Recrutamento: atrair candidatos, dentro ou fora da organização',
        body: `Recrutamento é o processo de atrair candidatos potencialmente qualificados para preencher vagas; seleção é a escolha, entre os recrutados, de quem melhor se ajusta ao posto. O recrutamento interno busca pessoas dentro da organização (promoções, transferências, banco de talentos): motiva, valoriza a carreira, é mais rápido e econômico e aproveita conhecimento da cultura; seus riscos são limitar a renovação de ideias, gerar conflitos internos e o chamado princípio de Peter (promover até o nível de incompetência). O recrutamento externo busca candidatos no mercado: renova competências e traz novas perspectivas, mas custa mais, demora mais e pode desmotivar quem já está dentro. O misto combina as duas fontes.

No serviço público federal, a porta de entrada para cargos efetivos é o concurso público, que funciona como recrutamento externo impessoal e seleção por mérito; a movimentação interna ocorre por institutos como remoção, redistribuição, promoção na carreira e seleção para funções de confiança e cargos em comissão. As fontes e técnicas de atração incluem editais, divulgação ampla, bancos de talentos e, para funções internas, processos seletivos internos transparentes. A FGV testa a sequência: primeiro define-se a necessidade e o perfil, depois recruta-se (atrai-se), depois seleciona-se (escolhe-se) — inverter recrutamento e seleção é erro plantado.`,
        keyPoints: [
          'Recrutar = atrair; selecionar = escolher entre os atraídos.',
          'Interno motiva e é econômico; externo renova competências.',
          'Cargo efetivo: concurso público é a via impessoal de entrada.',
        ],
      },
      {
        heading: 'Perfil do posto × perfil do candidato e técnicas seletivas',
        body: `A seleção compara dois perfis: o perfil do posto, derivado da análise do cargo (atribuições, responsabilidades, requisitos, condições de trabalho e competências necessárias), e o perfil do candidato (formação, experiência, conhecimentos, habilidades e atitudes demonstradas). Quanto maior a adequação entre ambos, maior a probabilidade de bom desempenho e permanência. Competências são descritas pelo CHA: conhecimentos (saber), habilidades (saber fazer) e atitudes (querer fazer). Descrever o posto apenas por escolaridade, sem entregas e competências, produz seleção fraca — é a crítica que a banca espera em casos de contratação mal desenhada.

As técnicas seletivas incluem análise de currículo e documentos, provas de conhecimentos gerais e específicos, testes psicológicos e de aptidão (aplicados e interpretados por profissionais habilitados, com validade para o fim proposto), entrevistas (estruturadas têm maior validade que as livres), dinâmicas de grupo e simulações de trabalho, e verificação de referências e antecedentes nos limites legais. Qualidade técnica se mede por validade (mede o que deve medir e prediz desempenho), confiabilidade (consistência dos resultados) e ausência de discriminação indevida. No concurso público, provas objetivas e discursivas, prova de títulos quando prevista, exames médicos e investigação social conforme o cargo compõem o desenho; critérios devem estar no edital e ser aplicados impessoalmente a todos.`,
        keyPoints: [
          'Seleção compara perfil do posto com perfil do candidato.',
          'Entrevista estruturada e simulações têm maior validade preditiva.',
          'Testes psicológicos exigem profissional habilitado e finalidade válida.',
        ],
        codeBlock: `PROCESSO: necessidade -> perfil do posto -> recrutamento (atrair)
-> seleção (técnicas: provas, entrevista estruturada, simulação)
-> decisão -> admissão/integração -> acompanhamento
Critérios de qualidade: validade, confiabilidade, impessoalidade`,
      },
      {
        heading: 'Benefícios: remuneração indireta e seus tipos',
        body: `Benefícios são vantagens oferecidas além do salário, como forma de remuneração indireta voltada a atrair, reter e dar segurança às pessoas. Classificam-se em legais (exigidos por lei ou norma: férias, décimo terceiro, previdência, licenças remuneradas) e espontâneos ou concedidos por liberalidade e negociação (auxílios adicionais, programas de bem-estar); monetários (pagos em dinheiro, como auxílios) e não monetários (serviços e facilidades, como assistência à saúde, transporte, alimentação, creche, horários flexíveis); assistenciais (segurança e saúde), recreativos (lazer e integração) e supletivos (facilidades do dia a dia). No serviço público federal, o pacote inclui, conforme o regime, auxílio-alimentação, auxílio-transporte, assistência à saúde suplementar, auxílio pré-escolar e licenças previstas na Lei 8.112/1990, sempre nos termos da legislação e do orçamento.

Benefício bem desenhado responde a necessidades reais e é comunicado com clareza; benefício mal desenhado vira custo sem percepção de valor. A tendência de flexibilização permite escolhas dentro de um pacote, respeitados limites legais e isonomia no setor público. Em prova, distinga salário/remuneração direta de benefício, e benefício legal de espontâneo: férias e décimo terceiro não são "generosidade" do empregador, são direitos.`,
        keyPoints: [
          'Benefício é remuneração indireta: atrai, retém e dá segurança.',
          'Legais × espontâneos; monetários × não monetários.',
          'Férias e 13º são direitos legais, não liberalidade.',
        ],
      },
      {
        heading: 'Higiene, segurança e saúde no trabalho',
        body: `Higiene do trabalho é o conjunto de normas e procedimentos voltados à proteção da integridade física e mental do trabalhador, prevenindo doenças ocupacionais a partir do controle dos riscos do ambiente: físicos (ruído, calor, iluminação), químicos (poeiras, vapores), biológicos (vírus, bactérias), ergonômicos (postura, mobiliário, ritmo) e de acidentes. Segurança do trabalho concentra-se na prevenção de acidentes, com identificação de riscos, equipamentos de proteção coletiva e individual, sinalização, treinamento e investigação de ocorrências. A distinção cobrada: higiene previne doenças; segurança previne acidentes — embora ambas integrem a gestão de saúde e segurança ocupacional.

Ergonomia adapta o trabalho à pessoa: posto, cadeira, tela, pausas, organização das tarefas e carga mental. No trabalho administrativo e digital, destacam-se lesões por esforço repetitivo, fadiga visual, sedentarismo e riscos psicossociais como sobrecarga, assédio e estresse. Programas eficazes combinam avaliação de riscos, adequação do ambiente, exames ocupacionais, ginástica laboral e pausas, canais de relato sem retaliação e acompanhamento de indicadores como afastamentos e absenteísmo. Prevenção é mais eficaz e barata que indenização e afastamento, e responsabilidade pela segurança é compartilhada: instituição provê condições e equipamentos; servidor usa corretamente e comunica riscos.`,
        keyPoints: [
          'Higiene previne doenças ocupacionais; segurança previne acidentes.',
          'Riscos: físicos, químicos, biológicos, ergonômicos e de acidentes.',
          'Ergonomia adapta o trabalho à pessoa, incluindo carga mental.',
        ],
      },
      {
        heading: 'Qualidade de vida no trabalho: os critérios de Walton',
        body: `Qualidade de vida no trabalho (QVT) é o grau em que o trabalho satisfaz necessidades e aspirações das pessoas, equilibrando resultados organizacionais e bem-estar. O modelo de Richard Walton, o mais cobrado, avalia oito critérios: compensação justa e adequada; condições de trabalho seguras e saudáveis; oportunidade de uso e desenvolvimento das capacidades; oportunidade de crescimento e segurança; integração social na organização; constitucionalismo (direitos, privacidade, liberdade de expressão e tratamento justo); trabalho e espaço total de vida (equilíbrio entre trabalho, família e lazer); e relevância social do trabalho (orgulho e responsabilidade social da organização).

QVT não se resume a eventos isolados ou benefícios recreativos: envolve desenho do trabalho, autonomia, carga adequada, relações respeitosas, desenvolvimento, reconhecimento e equilíbrio vida-trabalho, incluindo regimes como teletrabalho bem gerido. Programas sérios diagnosticam antes de agir (pesquisas de clima, indicadores de saúde e absenteísmo), priorizam causas e medem resultados. Em questões de caso, desconfie da alternativa que propõe apenas festa ou brinde para resolver sobrecarga crônica e assédio: sem atacar causas estruturais, não há QVT.`,
        keyPoints: [
          'Walton: 8 critérios, da compensação justa à relevância social do trabalho.',
          'QVT é desenho do trabalho e relações, não evento isolado.',
          'Equilíbrio trabalho-vida é critério expresso do modelo.',
        ],
        callout: 'Mnemônico de Walton: compensação, condições, capacidades, crescimento, integração, constitucionalismo, vida total, relevância social.',
      },
    ],
    glossary: [
      { term: 'Perfil do posto', definition: 'Requisitos e competências exigidos pelo cargo, derivados da análise de suas atribuições e entregas.' },
      { term: 'Validade seletiva', definition: 'Capacidade de uma técnica de seleção medir o que deve e predizer o desempenho futuro.' },
      { term: 'Benefícios espontâneos', definition: 'Vantagens concedidas por liberalidade ou negociação, além das exigidas por lei.' },
      { term: 'Ergonomia', definition: 'Adaptação do posto, das ferramentas e da organização do trabalho às características humanas.' },
      { term: 'Absenteísmo', definition: 'Ausências ao trabalho, indicador usado para monitorar saúde, clima e qualidade de vida.' },
    ],
    concreteExample: {
      title: 'Selecionando para função interna e cuidando de quem já está',
      scenario: 'Unidade do BCB abrirá seleção interna para função de análise de dados. A chefia quer apenas indicar um conhecido, sem critérios. Ao mesmo tempo, a equipe relata dores por posto inadequado, sobrecarga e medo de falar sobre prazos irreais.',
      resolution: 'A seleção deve partir do perfil do posto (competências de dados, entregas e responsabilidades), recrutar internamente com divulgação e critérios transparentes e selecionar com técnicas válidas, como prova prática e entrevista estruturada — indicação sem critério fere impessoalidade e mérito. As queixas envolvem ergonomia e condições seguras, uso de capacidades, constitucionalismo e equilíbrio vida-trabalho (critérios de Walton): exigem ajuste de posto e carga, escuta e revisão de prazos, não apenas um evento de integração.',
    },
    trap: 'A FGV inverte higiene e segurança ("higiene previne acidentes; segurança previne doenças") e reduz QVT a benefícios recreativos. Higiene previne doenças ocupacionais; segurança previne acidentes; QVT, em Walton, inclui compensação, condições, crescimento, direitos e equilíbrio de vida.',
    activities: [
      {
        id: 'gpe2-a1', type: 'quiz',
        prompt: 'É vantagem típica do recrutamento interno:',
        options: ['Motivar e valorizar a carreira de quem já está na organização.', 'Renovar competências com profissionais do mercado.', 'Eliminar qualquer conflito entre candidatos internos.', 'Dispensar critérios de seleção.'],
        correctIndex: 0,
        feedback: 'Recrutamento interno motiva, aproveita conhecimento da cultura e tende a ser mais rápido e econômico; renovação de competências é vantagem típica do recrutamento externo.',
      },
      {
        id: 'gpe2-a2', type: 'quiz',
        prompt: 'A comparação entre perfil do posto e perfil do candidato, com técnicas como entrevista estruturada e simulação, ocorre na etapa de:',
        options: ['Recrutamento.', 'Integração.', 'Avaliação de clima.', 'Seleção.'],
        correctIndex: 3,
        feedback: 'Recrutamento atrai candidatos; seleção escolhe entre eles comparando o perfil do posto com o do candidato por técnicas válidas e impessoais.',
      },
      {
        id: 'gpe2-a3', type: 'caso_pratico',
        prompt: 'Programa voltado a controlar ruído, iluminação e postura para prevenir doenças ocupacionais relaciona-se principalmente a:',
        options: ['Segurança do trabalho, focada em acidentes.', 'Higiene do trabalho e ergonomia.', 'Benefícios recreativos.', 'Recrutamento externo.'],
        correctIndex: 1,
        feedback: 'Higiene do trabalho previne doenças ocupacionais controlando riscos do ambiente, e a ergonomia adapta posto e tarefas à pessoa; segurança concentra-se na prevenção de acidentes.',
      },
      {
        id: 'gpe2-a4', type: 'quiz',
        prompt: 'É critério de qualidade de vida no trabalho no modelo de Walton:',
        options: ['Apenas a remuneração monetária.', 'Exclusivamente benefícios recreativos.', 'Equilíbrio entre trabalho e espaço total de vida.', 'Ausência de qualquer avaliação.'],
        correctIndex: 2,
        feedback: 'Walton inclui compensação justa, condições seguras, desenvolvimento, crescimento, integração, constitucionalismo, equilíbrio trabalho-vida e relevância social do trabalho.',
      },
    ],
  },
  'gpe-3': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Gestão de desempenho × avaliação de desempenho',
        body: `Avaliação de desempenho é o instrumento de apreciação sistemática do desempenho de uma pessoa ou equipe em um período, comparando resultados e comportamentos com padrões e metas previamente definidos. Gestão de desempenho é o ciclo mais amplo: planejar metas e competências, acompanhar e dar feedback contínuo, avaliar, reconhecer e desenvolver, e revisar o plano. Reduzir gestão a um formulário anual é a disfunção clássica: sem metas claras no início e acompanhamento durante o ciclo, a avaliação final vira julgamento surpresa, sem efeito de melhoria.

O desempenho resulta de capacidade, motivação e condições de trabalho e contexto. Avaliar apenas a pessoa quando faltam recursos, processos são falhos ou metas eram irreais produz injustiça e não melhora o resultado. Por isso, sistemas maduros avaliam entregas e comportamentos, consideram fatores do contexto, calibram avaliações entre gestores e conectam o resultado a desenvolvimento, reconhecimento e, quando cabível, consequências proporcionais, com direito de manifestação do avaliado. No serviço público, avaliação também alimenta estágio probatório, progressão na carreira e avaliação periódica prevista constitucionalmente, sempre com critérios objetivos e devido processo.`,
        keyPoints: [
          'Avaliação é instrumento; gestão é o ciclo completo de planejar-acompanhar-avaliar-desenvolver.',
          'Desempenho = capacidade × motivação × condições/contexto.',
          'Sem meta prévia e acompanhamento, avaliação vira surpresa sem melhoria.',
        ],
      },
      {
        heading: 'Métodos de avaliação e vieses do avaliador',
        body: `Os métodos clássicos incluem: escalas gráficas, em que o avaliador marca graus em fatores como qualidade, produtividade e cooperação — simples, mas vulneráveis à subjetividade; escolha forçada, com blocos de frases em que se escolhem as que mais e menos descrevem o avaliado, reduzindo leniência; pesquisa de campo, com entrevista de especialista junto ao gestor para apurar causas do desempenho; incidentes críticos, registro de fatos extremos positivos e negativos ao longo do período; comparação aos pares e distribuição forçada, que ordenam pessoas entre si; autoavaliação; e avaliação 360 graus, que reúne percepções de chefia, pares, subordinados, clientes internos e do próprio avaliado. Nenhum método é perfeito: a escolha depende de finalidade, cultura, tamanho da equipe e maturidade dos gestores.

Os vieses mais cobrados são: efeito halo (uma característica positiva contamina todas as avaliações) e seu inverso, efeito horn; leniência (avaliar todos bem) e severidade (todos mal); tendência central (todos na média, fugindo dos extremos); recentidade (pesar só os fatos mais recentes do período); semelhança (favorecer quem se parece com o avaliador); e preconceitos de gênero, raça, idade ou origem. Antídotos: critérios e evidências registrados ao longo do ciclo, calibração entre avaliadores, treinamento, múltiplas fontes e revisão das distribuições. Em questão de caso, identifique o viés pelo padrão descrito, não pelo nome que a alternativa sugere.`,
        keyPoints: [
          'Escalas gráficas: simples e subjetivas. Escolha forçada: reduz leniência. 360: múltiplas fontes.',
          'Halo, leniência, severidade, tendência central e recentidade são os vieses clássicos.',
          'Evidências ao longo do ciclo e calibração reduzem vieses.',
        ],
        codeBlock: `VIÉS              | PADRÃO OBSERVADO
Halo              | um traço bom eleva todas as notas
Leniência/severidade | todos bem / todos mal
Tendência central | todos na média
Recentidade       | só o último mês conta
Semelhança        | favorece quem parece com o avaliador`,
      },
      {
        heading: 'Feedback, reconhecimento e motivação',
        body: `Feedback eficaz é específico, oportuno, baseado em fatos e comportamentos observáveis, equilibrado entre pontos fortes e de melhoria, dialogado (ouve a percepção do avaliado) e concluído com acordos de desenvolvimento e acompanhamento. Feedback genérico ("precisa melhorar a atitude"), tardio ou apenas punitivo gera defesa e não muda comportamento. O modelo de descrever situação, comportamento, impacto e próximo passo ajuda a separar fato de julgamento sobre a pessoa.

Reconhecimento valoriza entregas e comportamentos desejados, de forma tempestiva, proporcional e pública ou privada conforme o caso, reforçando a cultura pretendida. As teorias motivacionais ajudam a entender o que move pessoas: Maslow organiza necessidades em hierarquia (fisiológicas, segurança, sociais, estima e autorrealização); Herzberg distingue fatores higiênicos (salário, condições, políticas — sua ausência gera insatisfação, mas sua presença apenas evita insatisfação) de fatores motivacionais (realização, reconhecimento, responsabilidade, crescimento — geram satisfação e engajamento); a teoria da expectativa liga esforço, desempenho e recompensa percebida; e a autodeterminação destaca autonomia, competência e vínculo. Para a prova, a troca clássica é atribuir a Herzberg a ideia de que aumentar salário, sozinho, motiva duradouramente: salário é fator higiênico.`,
        keyPoints: [
          'Feedback: específico, oportuno, factual, dialogado e com plano de desenvolvimento.',
          'Herzberg: higiênicos evitam insatisfação; motivacionais geram engajamento.',
          'Reconhecimento tempestivo reforça comportamento e cultura.',
        ],
      },
      {
        heading: 'Equipes de alto desempenho e elementos que favorecem resultados',
        body: `Equipes de alto desempenho combinam propósito e metas compartilhadas e desafiadoras, papéis e responsabilidades claros, competências complementares, confiança e segurança psicológica para falar, discordar e errar sem medo de punição desproporcional, comunicação aberta, liderança que remove obstáculos e dá feedback, autonomia com responsabilização e avaliação do próprio funcionamento. Segurança psicológica não é ausência de cobrança: é ambiente em que perguntas, dúvidas e más notícias circulam cedo, permitindo corrigir rumos — o oposto da cultura do silêncio, em que problemas só aparecem quando viram crise.

Elementos que favorecem o desempenho coletivo incluem dimensionamento adequado da equipe, processos e ferramentas funcionais, informação acessível, treinamento, reconhecimento coletivo e individual, e gestão de conflitos produtiva. Elementos que o destroem: metas conflitantes entre áreas, retrabalho por processos falhos, microgestão, favoritismo, sobrecarga crônica e avaliação que premia apenas competição interna quando o trabalho exige cooperação. Em casos da FGV, a intervenção correta ataca o sistema de trabalho e a liderança, não apenas "motiva" indivíduos isoladamente.`,
        keyPoints: [
          'Segurança psicológica permite falar cedo; não elimina cobrança.',
          'Alto desempenho exige metas, papéis, confiança, autonomia e feedback.',
          'Premiar só competição interna sabota trabalho cooperativo.',
        ],
      },
      {
        heading: 'Gestão de pessoas com foco em resultados: metas, indicadores e PGD',
        body: `Foco em resultados significa conectar o trabalho das pessoas aos objetivos institucionais por metas claras, mensuráveis e acompanhadas. Metas bem formuladas seguem o critério SMART: específicas, mensuráveis, alcançáveis, relevantes e com prazo definido. Indicadores devem medir resultado e qualidade, não apenas esforço ou presença: quantidade de processos concluídos, prazo médio, taxa de erro ou retrabalho, satisfação do usuário e cumprimento de marcos. OKRs (objetivos e resultados-chave) combinam objetivo qualitativo inspirador com resultados-chave quantitativos e ciclos curtos de acompanhamento, úteis para prioridades de melhoria.

No serviço público federal, o Programa de Gestão e Desempenho (PGD) organiza o trabalho, inclusive em teletrabalho, por entregas e metas pactuadas, substituindo o controle meramente presencial por acompanhamento de resultados, com plano de trabalho, registro de entregas e avaliação. A lógica é a mesma da gestão por resultados: autonomia sobre onde e como trabalhar, em troca de entregas verificáveis. Os cuidados são igualmente cobrados: metas irreais ou apenas quantitativas distorcem comportamento (cumprir o número sacrificando qualidade), indicadores mal escolhidos geram jogo de números, e resultados dependem também de condições e interdependências que devem ser consideradas na avaliação. Resultado sem qualidade, legalidade e bem-estar não é bom resultado público.`,
        keyPoints: [
          'SMART: específica, mensurável, alcançável, relevante, com prazo.',
          'Indicador bom mede resultado e qualidade, não só presença ou esforço.',
          'PGD: entregas pactuadas e avaliação de resultados, inclusive em teletrabalho.',
        ],
      },
    ],
    glossary: [
      { term: 'Efeito halo', definition: 'Viés em que uma característica positiva do avaliado contamina favoravelmente todas as dimensões avaliadas.' },
      { term: 'Avaliação 360 graus', definition: 'Avaliação com múltiplas fontes: chefia, pares, subordinados, clientes internos e autoavaliação.' },
      { term: 'Fatores higiênicos', definition: 'Em Herzberg, condições como salário e ambiente, cuja ausência insatisfaz, mas cuja presença não motiva por si.' },
      { term: 'Segurança psicológica', definition: 'Clima em que pessoas podem falar, discordar e relatar erros sem medo de punição desproporcional.' },
      { term: 'OKR', definition: 'Objetivos qualitativos combinados a resultados-chave quantitativos, acompanhados em ciclos curtos.' },
    ],
    concreteExample: {
      title: 'Avaliação anual surpreendente e metas só de quantidade',
      scenario: 'Gestor avalia toda a equipe com notas médias, baseando-se apenas no último mês, sem metas pactuadas no início do ciclo. Para "focar em resultados", fixa meta apenas de quantidade de atendimentos, e a qualidade e a satisfação do usuário despencam.',
      resolution: 'Há tendência central e viés de recentidade, agravados pela ausência do ciclo de gestão: sem metas prévias, acompanhamento e feedback, a avaliação não desenvolve ninguém. Meta só quantitativa distorce o comportamento e sacrifica qualidade; o desenho correto combina metas SMART de resultado e qualidade, indicadores equilibrados, evidências ao longo do período, calibração e plano de desenvolvimento.',
    },
    trap: 'A FGV afirma que, para Herzberg, "aumento salarial é o principal fator motivacional". Salário é fator higiênico: evita insatisfação, mas motivação duradoura vem de realização, reconhecimento, responsabilidade e crescimento.',
    activities: [
      {
        id: 'gpe3-a1', type: 'caso_pratico',
        prompt: 'Avaliador atribui notas máximas em todos os fatores a um servidor porque ele é muito pontual, ignorando baixa qualidade das entregas. O viés é:',
        options: ['Tendência central.', 'Recentidade.', 'Severidade.', 'Efeito halo.'],
        correctIndex: 3,
        feedback: 'No efeito halo, uma característica positiva, como a pontualidade, contamina favoravelmente todas as dimensões avaliadas, mascarando evidências contrárias em outros fatores.',
      },
      {
        id: 'gpe3-a2', type: 'quiz',
        prompt: 'Segundo Herzberg, são fatores motivacionais:',
        options: ['Realização, reconhecimento, responsabilidade e crescimento.', 'Salário, condições físicas e políticas da organização.', 'Apenas benefícios monetários.', 'Supervisão e segurança no emprego.'],
        correctIndex: 0,
        feedback: 'Fatores motivacionais ligam-se ao conteúdo do trabalho e geram satisfação e engajamento; salário, condições e supervisão são higiênicos e apenas evitam insatisfação.',
      },
      {
        id: 'gpe3-a3', type: 'quiz',
        prompt: 'Uma meta SMART caracteriza-se por ser:',
        options: ['Genérica, subjetiva e sem prazo.', 'Específica, mensurável, alcançável, relevante e com prazo.', 'Apenas quantitativa, sem relação com a estratégia.', 'Definida unilateralmente e comunicada no fim do ciclo.'],
        correctIndex: 1,
        feedback: 'SMART reúne especificidade, mensurabilidade, alcançabilidade, relevância e prazo, permitindo acompanhamento e avaliação justa do desempenho.',
      },
      {
        id: 'gpe3-a4', type: 'quiz',
        prompt: 'A avaliação 360 graus diferencia-se dos métodos tradicionais porque:',
        options: ['Dispensa critérios e evidências.', 'É feita apenas pelo próprio avaliado.', 'Reúne percepções de múltiplas fontes, como chefia, pares e subordinados.', 'Elimina qualquer possibilidade de viés.'],
        correctIndex: 2,
        feedback: 'A avaliação 360 graus combina múltiplas fontes e a autoavaliação, ampliando perspectivas; ela reduz, mas não elimina vieses, e continua exigindo critérios e evidências.',
      },
    ],
  },
  'gpe-4': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Treinamento, desenvolvimento e educação: três horizontes',
        body: `Treinamento é o processo de curto prazo voltado a capacitar a pessoa para o cargo ou tarefa atual, corrigindo lacunas de desempenho e preparando para procedimentos específicos. Desenvolvimento é o processo de médio e longo prazo voltado ao crescimento profissional e pessoal, preparando para funções futuras e maior complexidade. Educação é a formação mais ampla e continuada, que desenvolve conhecimentos, valores e capacidade crítica para a vida e a carreira, como cursos de formação e pós-graduação. A distinção cobrada é de horizonte e finalidade: treinar para o posto de hoje, desenvolver para os desafios de amanhã, educar para a trajetória.

No serviço público, TD&E conecta-se à gestão por competências e à Política Nacional de Desenvolvimento de Pessoas (Decreto 9.991/2019), que organiza o planejamento das ações de desenvolvimento alinhadas às necessidades institucionais, com plano de desenvolvimento de pessoas, trilhas de aprendizagem e escolas de governo. Capacitação não é prêmio nem punição: é investimento que deve responder a uma necessidade diagnosticada e retornar em melhor desempenho e serviço ao cidadão.`,
        keyPoints: [
          'Treinamento: cargo atual, curto prazo. Desenvolvimento: futuro, longo prazo. Educação: formação ampla.',
          'PNDP (Decreto 9.991/2019) planeja o desenvolvimento alinhado às necessidades institucionais.',
        ],
      },
      {
        heading: 'O ciclo de TD&E: necessidades, desenho, execução e avaliação',
        body: `O processo de TD&E segue quatro etapas. Primeiro, o levantamento de necessidades de treinamento (LNT), em três níveis: organizacional (objetivos, estratégia e indicadores da instituição), de tarefas (requisitos e competências dos cargos e processos) e de pessoas (lacunas individuais de desempenho e competências). Segundo, o desenho instrucional: objetivos de aprendizagem, público, conteúdo, métodos, carga horária, instrutores e recursos. Terceiro, a execução ou implementação, com logística, comunicação e acompanhamento da participação. Quarto, a avaliação dos resultados, que retroalimenta o ciclo.

A aprendizagem de adultos (andragogia) orienta o desenho: adultos aprendem melhor quando percebem relevância prática, mobilizam sua experiência, participam ativamente, têm autonomia e recebem feedback e oportunidade de aplicar. Métodos variam conforme o objetivo: exposição dialogada para conceitos, estudos de caso e simulações para decisão, prática supervisionada para habilidades, mentoria e coaching para desenvolvimento, aprendizagem no trabalho e comunidades de prática para conhecimento tácito. Rotinas operacionais incluem inscrição e seleção de participantes com critérios transparentes, controle de frequência e aproveitamento, registro no histórico funcional, gestão de afastamentos para capacitação nos termos legais e avaliação de reação e aprendizagem. Pular o LNT e oferecer curso genérico para todos é a disfunção que a banca condena.`,
        keyPoints: [
          'Ciclo: LNT, desenho, execução, avaliação.',
          'LNT em três níveis: organização, tarefas, pessoas.',
          'Andragogia: relevância prática, experiência, participação e aplicação.',
        ],
        codeBlock: `CICLO DE TD&E
1) Levantamento de necessidades (organização / tarefas / pessoas)
2) Desenho (objetivos, público, método, carga horária)
3) Execução (logística, participação, acompanhamento)
4) Avaliação (reação, aprendizagem, comportamento, resultados)`,
      },
      {
        heading: 'Avaliação de TD&E: Kirkpatrick e retorno do investimento',
        body: `O modelo de Kirkpatrick avalia a capacitação em quatro níveis crescentes de profundidade: reação (satisfação dos participantes com o curso), aprendizagem (conhecimentos, habilidades e atitudes adquiridos), comportamento (transferência para o trabalho, mudança na prática) e resultados (impacto em indicadores organizacionais, como qualidade, prazo e satisfação do usuário). O modelo de Phillips acrescenta um quinto nível: o retorno sobre o investimento (ROI), comparando benefícios monetários do programa com seus custos.

A armadilha clássica é confundir os níveis: questionário de satisfação mede reação, não aprendizagem; prova ao final mede aprendizagem, não transferência; observar meses depois se o servidor aplica a nova técnica mede comportamento; redução de retrabalho ou de tempo de atendimento mede resultado. Avaliar só reação é o erro mais comum e o mais cobrado. Para haver transferência, o ambiente precisa apoiar a aplicação: chefia que incentiva, oportunidade de usar, ferramentas adequadas e reconhecimento — sem isso, mesmo bom treinamento evapora.`,
        keyPoints: [
          'Kirkpatrick: reação, aprendizagem, comportamento, resultados. Phillips: + ROI.',
          'Satisfação não é aprendizagem; aprendizagem não é transferência.',
          'Transferência depende de apoio da chefia e oportunidade de aplicar.',
        ],
      },
      {
        heading: 'Bancos de dados e sistemas de informações de recursos humanos (SIRH)',
        body: `Banco de dados de RH é o conjunto organizado de registros sobre pessoas e processos de gestão: dados cadastrais, cargos e lotações, remuneração e benefícios, frequência, avaliação de desempenho, capacitação, saúde ocupacional e movimentações. Sistema de informações de recursos humanos (SIRH) é o conjunto de pessoas, processos e tecnologia que coleta, armazena, processa e disponibiliza essas informações para decisões operacionais, táticas e estratégicas — da folha de pagamento ao planejamento de força de trabalho e à sucessão de funções críticas. No governo federal, sistemas estruturantes de pessoal integram cadastro, pagamento e gestão, e a qualidade do dado cadastral afeta direitos, pagamentos e indicadores.

Indicadores derivados do SIRH incluem quadro de pessoal por unidade e cargo, vacâncias, turnover (rotatividade), absenteísmo, horas e investimento em capacitação, distribuição de avaliações de desempenho, tempo de provimento de vagas e projeções de aposentadoria. Informação boa exige dado atualizado na fonte, padronização de conceitos, integração entre sistemas para evitar retrabalho e divergências, e trilhas de auditoria sobre quem alterou o quê. Decisão de pessoas tomada com dado velho ou conceito divergente entre áreas é erro de gestão que a banca ilustra com folha, lotação e capacitação desencontradas.`,
        keyPoints: [
          'SIRH transforma registros de pessoas em informação para decidir.',
          'Indicadores: turnover, absenteísmo, vacâncias, capacitação, aposentadorias projetadas.',
          'Qualidade do dado na fonte sustenta direitos, pagamento e planejamento.',
        ],
      },
      {
        heading: 'Privacidade, LGPD e uso responsável dos dados de pessoas',
        body: `Dados de servidores e candidatos são dados pessoais protegidos pela Lei Geral de Proteção de Dados (LGPD): seu tratamento deve ter finalidade legítima e específica, limitar-se ao mínimo necessário, ser seguro contra acessos indevidos e vazamentos, e respeitar direitos dos titulares, como acesso e correção de informações. Dados sensíveis, como saúde, exigem cautela reforçada e base legal adequada. Acesso ao SIRH deve seguir o princípio do menor privilégio: cada perfil enxerga apenas o necessário às suas atribuições, com registro de acessos e alterações.

O uso analítico de dados de pessoas (people analytics) pode apoiar planejamento, prevenção de adoecimento e melhoria de processos, mas não pode produzir discriminação indevida nem decisões automatizadas opacas sobre indivíduos. Em prova, a alternativa correta combina uso gerencial dos dados com finalidade, minimização, segurança e transparência; a errada expõe dados pessoais a quem não precisa, usa informação de saúde para punir ou compartilha cadastro de servidores sem fundamento. Tecnologia de RH sem governança de dados vira risco jurídico e de confiança.`,
        keyPoints: [
          'LGPD: finalidade, minimização, segurança e direitos do titular.',
          'Menor privilégio: acesso só ao necessário, com trilha de auditoria.',
          'People analytics não pode discriminar nem decidir de forma opaca.',
        ],
      },
    ],
    glossary: [
      { term: 'LNT', definition: 'Levantamento de necessidades de treinamento nos níveis organizacional, de tarefas e de pessoas.' },
      { term: 'Andragogia', definition: 'Princípios da aprendizagem de adultos: relevância prática, experiência, autonomia e participação.' },
      { term: 'Transferência de treinamento', definition: 'Aplicação, no trabalho, do que foi aprendido na capacitação; nível de comportamento de Kirkpatrick.' },
      { term: 'SIRH', definition: 'Sistema de informações de recursos humanos que integra dados de pessoas para apoiar decisões.' },
      { term: 'Turnover', definition: 'Índice de rotatividade de pessoal em um período, indicador de retenção e clima.' },
    ],
    concreteExample: {
      title: 'Curso bem avaliado que não mudou o trabalho',
      scenario: 'Servidores fazem curso de planilhas avançadas e avaliam o instrutor com nota máxima. Na prova final, a maioria é aprovada. Três meses depois, porém, ninguém usa as técnicas, porque as chefias continuam pedindo relatórios no formato antigo e não há tempo reservado para redesenhar as planilhas. A área de RH propõe repetir o curso para mais turmas.',
      resolution: 'Pelos níveis de Kirkpatrick, houve reação positiva e aprendizagem, mas não comportamento (transferência) nem resultados. Repetir o curso ataca o nível errado: o problema está no ambiente de aplicação. A intervenção correta envolve chefias, redesenho dos relatórios, oportunidade e incentivo ao uso, e só então medir resultados como tempo economizado e redução de erros.',
    },
    trap: 'A FGV chama de "avaliação de resultados" o questionário de satisfação ao final do curso. Satisfação é reação (nível 1 de Kirkpatrick); resultado é impacto em indicadores organizacionais (nível 4), e ROI é o quinto nível de Phillips.',
    activities: [
      {
        id: 'gpe4-a1', type: 'quiz',
        prompt: 'Capacitar o servidor para a tarefa atual, em curto prazo, e prepará-lo para funções futuras de maior complexidade correspondem, respectivamente, a:',
        options: ['Desenvolvimento e treinamento.', 'Educação e recrutamento.', 'Treinamento e desenvolvimento.', 'Seleção e avaliação.'],
        correctIndex: 2,
        feedback: 'Treinamento foca o cargo atual em curto prazo; desenvolvimento prepara para desafios futuros em médio e longo prazo, e educação é formação ampla e continuada.',
      },
      {
        id: 'gpe4-a2', type: 'caso_pratico',
        prompt: 'Noventa dias após uma capacitação, verifica-se se os analistas passaram a aplicar a nova técnica nas rotinas. No modelo de Kirkpatrick, avalia-se o nível de:',
        options: ['Reação.', 'Comportamento/transferência.', 'Aprendizagem.', 'Retorno sobre o investimento.'],
        correctIndex: 1,
        feedback: 'Observar a aplicação no trabalho mede comportamento ou transferência, terceiro nível de Kirkpatrick; reação é satisfação, aprendizagem é aquisição e ROI é o quinto nível de Phillips.',
      },
      {
        id: 'gpe4-a3', type: 'quiz',
        prompt: 'O levantamento de necessidades de treinamento deve analisar os níveis:',
        options: ['Organizacional, de tarefas e de pessoas.', 'Apenas o interesse individual dos servidores.', 'Somente o orçamento disponível.', 'Exclusivamente a oferta de cursos do mercado.'],
        correctIndex: 0,
        feedback: 'O LNT cruza necessidades da organização, requisitos das tarefas e lacunas das pessoas, evitando capacitação genérica desconectada de problemas reais.',
      },
      {
        id: 'gpe4-a4', type: 'quiz',
        prompt: 'No uso de sistemas de informações de RH, está de acordo com a LGPD:',
        options: ['Dar acesso irrestrito aos dados de saúde dos servidores às chefias.', 'Compartilhar cadastros pessoais com terceiros sem fundamento legal.', 'Usar dados sensíveis para punir servidores de forma opaca.', 'Limitar o acesso ao mínimo necessário, com finalidade definida e registro de acessos.'],
        correctIndex: 3,
        feedback: 'Finalidade, minimização, segurança, menor privilégio e trilha de auditoria concretizam a LGPD no SIRH; exposição excessiva e uso discriminatório de dados violam a lei.',
      },
    ],
  },
};
