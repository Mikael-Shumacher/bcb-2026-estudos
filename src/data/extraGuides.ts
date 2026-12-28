import { StudyArticle } from '../types';

/**
 * 11 Apostilas Detalhadas para Concursos do Maranhão (IPREV-MA Técnico Previdenciário,
 * TJ-MA, MP-MA, TCE-MA, DETRAN-MA) e Carreiras Nível Médio / Direito / Bancárias.
 */
export const EXTRA_DETAILED_GUIDES: StudyArticle[] = [
  {
    id: 'guide-prev-1',
    subjectId: 'previdenciario',
    topicId: 'prev-1',
    editalCode: 'DP 1',
    title: 'Seguridade Social na CF/88 (Arts. 194–204): Princípios e Custeio',
    subtitle: 'Saúde, Assistência e Previdência Social, princípios constitucionais e tríplice fonte',
    readTimeMin: 12,
    tags: ['Seguridade Social', 'CF Art. 194', 'IPREV-MA', 'INSS'],
    sections: [
      {
        heading: '1. O Tripé da Seguridade Social (P.A.S.)',
        body: 'A Seguridade Social é um conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade destinado a assegurar os direitos relativos à Saúde, à Previdência e à Assistência Social (art. 194 da CF/88).',
        keyPoints: [
          'Saúde (art. 196): direito de TODOS e dever do Estado — acesso universal e igualitário, INDEPENDENTE de contribuição.',
          'Assistência Social (art. 203): prestada a quem dela necessitar, INDEPENDENTE de contribuição (ex.: BPC/LOAS de 1 salário mínimo ao idoso ≥ 65 anos ou pessoa com deficiência de baixa renda).',
          'Previdência Social (art. 201): caráter CONTRIBUTIVO e filiação OBRIGATÓRIA — só tem direito quem contribui (salvo dependentes do segurado).',
        ],
      },
      {
        heading: '2. Princípios Constitucionais da Seguridade (Art. 194, Parágrafo Único)',
        body: 'A FCC e o Cebraspe cobram literalmente os sete incisos do parágrafo único do art. 194:',
        keyPoints: [
          'Universalidade da cobertura (riscos sociais) e do atendimento (pessoas).',
          'Uniformidade e equivalência dos benefícios e serviços às populações urbanas e rurais.',
          'Seletividade e distributividade na prestação dos benefícios e serviços (o legislador escolhe os riscos e distribui renda aos mais necessitados).',
          'Irredutibilidade do valor dos benefícios (em regra preservação do valor real na Previdência; na Seguridade, valor nominal).',
          'Equidade na forma de participação no custeio (quem ganha mais ou lucra mais contribui com mais).',
          'Diversidade da base de financiamento e Caráter democrático e descentralizado da administração (gestão quadripartite: trabalhadores, empregadores, aposentados e Governo).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Gestão Quadripartite',
        definition: 'Participação nos órgãos colegiados de quatro segmentos: trabalhadores, empregadores, aposentados e Governo.',
        example: 'Conselho Estadual de Previdência do IPREV-MA.',
      },
      {
        term: 'Regra da Contrapartida (Art. 195, § 5º)',
        definition: 'Nenhum benefício ou serviço da seguridade social poderá ser criado, majorado ou estendido sem a correspondente fonte de custeio total.',
        example: 'Lei não pode criar novo auxílio sem indicar de onde virá o dinheiro.',
      },
    ],
    concreteExample: {
      title: 'Exemplo Prático — Diferença entre Previdência e Assistência',
      scenario: 'Dona Maria, 67 anos, nunca contribuiu para o INSS nem para o IPREV-MA, e sua família possui renda per capita inferior a 1/4 do salário mínimo.',
      resolution: 'Ela não tem direito à aposentadoria previdenciária (que exige contribuição), mas tem direito ao BPC/LOAS (Benefício de Prestação Continuada da Assistência Social, 1 salário mínimo mensal, sem 13º salário).',
    },
    fgvTrap: 'Pegadinha clássica FCC/Cebraspe: dizer que a Assistência Social exige contribuição prévia ou que a Previdência é gratuita para todos. Previdência = CONTRIBUTIVA; Saúde e Assistência = NÃO contributivas.',
    activities: [
      {
        id: 'act-prev-1',
        type: 'quiz',
        prompt: 'Segundo a CF/88, a gestão da seguridade social tem caráter democrático e descentralizado mediante gestão quadripartite, com participação de:',
        options: [
          'União, Estados, Distrito Federal e Municípios.',
          'Trabalhadores, empregadores, aposentados e Governo.',
          'Poder Executivo, Legislativo, Judiciário e Ministério Público.',
          'Sindicatos, empresas privadas, bancos e seguradoras.',
        ],
        correctIndex: 1,
        feedback: 'Correto! Art. 194, parágrafo único, VII da CF: trabalhadores, empregadores, aposentados e Governo.',
      },
    ],
  },
  {
    id: 'guide-prev-2',
    subjectId: 'previdenciario',
    topicId: 'prev-2',
    editalCode: 'DP 2–4',
    title: 'RPPS (Art. 40 CF + EC 103/19), IPREV-MA / FEPA e RGPS (Leis 8.212 e 8.213)',
    subtitle: 'Regimes Próprios dos Servidores do Maranhão, FEPA, segurados, dependentes e benefícios',
    readTimeMin: 14,
    tags: ['RPPS', 'IPREV-MA', 'FEPA', 'RGPS'],
    sections: [
      {
        heading: '1. RPPS (Servidores Efetivos) x RGPS (Regime Geral / INSS)',
        body: 'Servidores titulares de cargo EFETIVO vinculam-se ao Regime Próprio de Previdência Social (RPPS — art. 40 da CF). Já empregados públicos (CLT), temporários e servidores exclusivamente em comissão (sem vínculo efetivo) vinculam-se obrigatoriamente ao RGPS (INSS).',
        keyPoints: [
          'No Estado do Maranhão, o IPREV-MA (Instituto de Previdência dos Servidores do Estado do Maranhão) gerencia o RPPS estadual e o FEPA (Fundo Estadual de Pensão e Aposentadoria — LC Estadual nº 73/2004).',
          'A EC nº 103/2019 vedou a instituição de novos RPPS e restringiu o rol de benefícios dos RPPS exclusivamente a Aposentadorias e Pensão por Morte (auxílio-doença/salário-maternidade passam a ser pagos diretamente pelo ente público como benefício estatutário).',
          'É assegurada a contagem recíproca de tempo de contribuição entre RGPS e RPPS, com compensação financeira entre os regimes.',
        ],
      },
      {
        heading: '2. Dependentes no RGPS (Art. 16 Lei 8.213/91 — Ordem de Classes)',
        body: 'A existência de dependente de uma classe EXCLUI o direito às prestações dos das classes seguintes:',
        keyPoints: [
          'Classe 1 (dependência econômica PRESUMIDA): cônjuge, companheiro(a) e filho não emancipado menor de 21 anos ou inválido/com deficiência intelectual, mental ou grave.',
          'Classe 2 (precisa comprovar dependência): pais.',
          'Classe 3 (precisa comprovar dependência): irmão não emancipado menor de 21 anos ou inválido/com deficiência.',
          'Enteado e menor tutelado equiparam-se a filho mediante declaração do segurado e comprovada dependência econômica.',
        ],
      },
    ],
    glossary: [
      {
        term: 'FEPA (LC Estadual nº 73/2004-MA)',
        definition: 'Fundo Estadual de Pensão e Aposentadoria do Maranhão, gerido pelo IPREV-MA para custear aposentadorias e pensões dos servidores efetivos estaduais.',
      },
      {
        term: 'Carência',
        definition: 'Número mínimo de contribuições mensais indispensáveis para que o beneficiário faça jus ao benefício (ex.: 12 contribuições para auxílio por incapacidade temporária; 180 para aposentadoria programada).',
      },
    ],
    concreteExample: {
      title: 'Exemplo IPREV-MA — Cargo em Comissão x Cargo Efetivo',
      scenario: 'João é nomeado exclusivamente para cargo em comissão na SEAD-MA (sem concurso público). Maria é aprovada para Técnica Previdenciária efetiva do IPREV-MA.',
      resolution: 'João (exclusivamente comissionado) contribui obrigatoriamente para o RGPS (INSS). Maria (cargo efetivo) vincula-se ao RPPS do Estado do Maranhão (IPREV-MA / FEPA).',
    },
    fgvTrap: 'Cuidado na FCC: pais (Classe 2) NÃO têm dependência econômica presumida — precisam comprovar dependência. Além disso, a presença de filho menor (Classe 1) exclui os pais do recebimento da pensão.',
    activities: [
      {
        id: 'act-prev-2',
        type: 'caso_pratico',
        prompt: 'Após a EC nº 103/2019, o rol de benefícios custeados diretamente pelo RPPS limita-se a:',
        options: [
          'Aposentadorias, pensão por morte, auxílio-reclusão e salário-família.',
          'Aposentadorias e pensão por morte.',
          'Apenas aposentadoria por idade e por invalidez.',
          'Auxílio-doença, salário-maternidade e pensão por morte.',
        ],
        correctIndex: 1,
        feedback: 'Exato! Art. 9º, § 2º da EC 103/2019: o rol de benefícios dos RPPS fica limitado às aposentadorias e à pensão por morte.',
      },
    ],
  },
  {
    id: 'guide-dir-ma-6107',
    subjectId: 'direito',
    topicId: 'dir-5',
    editalCode: 'MA 6.107',
    title: 'Estatuto dos Servidores Públicos do Maranhão (Lei Estadual nº 6.107/1994)',
    subtitle: 'Provimento, posse, exercício, estágio probatório, licenças e regime disciplinar no Estado do MA',
    readTimeMin: 12,
    tags: ['Lei 6.107/94', 'Maranhão', 'IPREV-MA', 'DETRAN-MA'],
    sections: [
      {
        heading: '1. Estrutura da Lei nº 6.107/1994 (Estatuto do Servidor Civil do MA)',
        body: 'Inspirada na Lei Federal nº 8.112/90, a Lei Estadual nº 6.107/1994 rege os servidores públicos civis da Administração Direta, Autarquias (como IPREV-MA e DETRAN-MA) e Fundações do Estado do Maranhão.',
        keyPoints: [
          'Posse: prazo de 30 dias contados da publicação do ato de provimento, prorrogável por mais 30 dias a requerimento do interessado.',
          'Exercício: prazo de 15 dias contados da data da posse. Se tomar posse e não entrar em exercício, será exonerado!',
          'Formas de provimento: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução.',
          'Estabilidade (CF art. 41): adquirida após 3 anos de efetivo exercício e aprovação em avaliação especial de desempenho.',
        ],
      },
      {
        heading: '2. Direitos, Licenças e Penalidades Disciplinares no MA',
        body: 'Os deveres, vedações e penalidades seguem o padrão estatutário com atenção especial aos prazos prescricionais:',
        keyPoints: [
          'Penalidades: repreensão/advertência, suspensão (até 90 dias), demissão, cassação de aposentadoria/disponibilidade e destituição de cargo em comissão.',
          'Prescrição disciplinar: 5 anos (demissão/cassação/destituição), 2 anos (suspensão) e 180 dias (advertência).',
          'Acumulação remunerada: proibida, salvo compatibilidade de horários nos casos constitucionais (2 de professor; 1 de professor + 1 técnico/científico; 2 privativos de saúde).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Reintegração (Lei 6.107/94)',
        definition: 'Reinvestidura do servidor estável no cargo anteriormente ocupado quando invalidada sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens.',
      },
      {
        term: 'Readaptação',
        definition: 'Investidura do servidor em cargo de atribuições e responsabilidades compatíveis com a limitação que tenha sofrido em sua capacidade física ou mental.',
      },
    ],
    concreteExample: {
      title: 'Exemplo Concreto — Posse vs. Exercício no IPREV-MA',
      scenario: 'Aprovado no IPREV-MA, Lucas teve a nomeação publicada em 02/03, tomou posse em 20/03, mas viajou e não compareceu para iniciar suas atividades até 10/04.',
      resolution: 'Como passaram mais de 15 dias da posse sem entrada em exercício, o ato não fica "sem efeito" (isso seria antes da posse); Lucas sofrerá EXONERAÇÃO DE OFÍCIO.',
    },
    fgvTrap: 'Jamais confunda: não tomou POSSE → ato tornado SEM EFEITO; tomou posse mas não entrou em EXERCÍCIO → EXONERAÇÃO de ofício.',
    activities: [
      {
        id: 'act-ma-6107',
        type: 'quiz',
        prompt: 'Na Lei Estadual nº 6.107/1994 (Maranhão), qual é o prazo inicial para a posse após a publicação do ato de provimento e para entrar em exercício após a posse?',
        options: [
          '15 dias para posse e 30 dias para exercício.',
          '30 dias para posse e 15 dias para exercício.',
          '10 dias para posse e 10 dias para exercício.',
          '60 dias para posse e 30 dias para exercício.',
        ],
        correctIndex: 1,
        feedback: 'Perfeito! Posse em até 30 dias da publicação e exercício em até 15 dias da posse.',
      },
    ],
  },
  {
    id: 'guide-ma-1',
    subjectId: 'historia_geo_ma',
    topicId: 'ma-1',
    editalCode: 'MA 1–2',
    title: 'História do Maranhão: França Equinocial, Revolta de Beckman e Balaiada',
    subtitle: 'Da fundação de São Luís (1612) à adesão à Independência (1823) e República',
    readTimeMin: 11,
    tags: ['História do MA', 'São Luís', 'Balaiada', 'Beckman'],
    sections: [
      {
        heading: '1. Colônia: França Equinocial, Estado do Maranhão e Revolta de Beckman',
        body: 'Em 1612, franceses comandados por Daniel de La Touche (Senhor de La Ravardière) fundaram o Forte de São Luís (França Equinocial), sendo expulsos pelos portugueses em 1615 (Batalha de Guaxenduba / Jerônimo de Albuquerque).',
        keyPoints: [
          '1621: Criação do Estado do Maranhão (separado do Estado do Brasil) — ligação administrativa direta com Lisboa devido às correntes marítimas.',
          'Revolta de Beckman (1684): liderada por Manuel Beckman em São Luís contra o monopólio da Companhia de Comércio do Maranhão (preços abusivos, falta de escravizados africanos) e contra os jesuítas (Padre Antônio Vieira) que impediam a escravização indígena.',
          'Adesão à Independência: ocorreu tardiamente em 28 de julho de 1823 (data magna estadual), após atuação naval de Lorde Cochrane.',
        ],
      },
      {
        heading: '2. Século XIX e XX: Algodão, Atenas Brasileira e Guerra da Balaiada',
        body: 'A Companhia Geral do Grão-Pará e Maranhão (Era Pombalina) impulsionou a lavoura de algodão e arroz no Vale do Itapecuru, enriquecendo São Luís e Alcântara e formando a elite intelectual que rendeu o apelido de "Atenas Brasileira" (Gonçalves Dias, Aluísio Azevedo, Coelho Neto).',
        keyPoints: [
          'Balaiada (1838–1841): grande revolta popular no interior maranhense (Caxias, Tutóia, Brejo) liderada por Manuel Francisco dos Anjos Ferreira ("O Balaio"), Raimundo Gomes ("Cara Preta") e Cosme Bento (líder quilombola de 3 mil negros), reprimida por Luís Alves de Lima e Silva (futuro Duque de Caxias).',
          'Século XX: Vitorinismo (hegemonia política de Vitorino Freire a partir de 1945) e expansão da fronteira agrícola/industrial a partir da década de 1960–1980.',
        ],
      },
    ],
    glossary: [
      {
        term: 'França Equinocial (1612–1615)',
        definition: 'Tentativa colonial francesa na Ilha de Upaon-Açu que originou a cidade de São Luís.',
      },
      {
        term: '28 de Julho de 1823',
        definition: 'Data da Adesão do Maranhão à Independência do Brasil — feriado estadual no Maranhão.',
      },
    ],
    concreteExample: {
      title: 'Exemplo FCC — Líderes da Balaiada',
      scenario: 'Questão da FCC pergunta qual revolta regencial no Maranhão uniu vaqueiros, artesãos e quilombolas sob liderança de Raimundo Gomes, Manuel "Balaio" e Preto Cosme.',
      resolution: 'Trata-se da Balaiada (1838–1841), sufocada pelas tropas imperiais comandadas por Luís Alves de Lima e Silva, que recebeu o título de Barão de Caxias.',
    },
    fgvTrap: 'Não confunda: Revolta de Beckman (1684, elite proprietária de São Luís contra monopólio comercial) vs. Balaiada (1838–1841, revolta popular e quilombola no interior).',
    activities: [
      {
        id: 'act-ma-1',
        type: 'quiz',
        prompt: 'A Revolta de Beckman (1684), ocorrida em São Luís, teve como principal motivação:',
        options: [
          'A luta pela abolição imediata da escravidão africana no Brasil.',
          'O descontentamento com o monopólio da Companhia de Comércio do Maranhão e a atuação dos jesuítas sobre a mão de obra indígena.',
          'A oposição à construção do Porto do Itaqui na década de 1970.',
          'A defesa da permanência do domínio francês na Ilha de São Luís.',
        ],
        correctIndex: 1,
        feedback: 'Correto! Manuel Beckman liderou proprietários locais contra os abusos da Companhia de Comércio e a proibição jesuíta de escravizar indígenas.',
      },
    ],
  },
  {
    id: 'guide-ma-2',
    subjectId: 'historia_geo_ma',
    topicId: 'ma-3',
    editalCode: 'MA 3–4',
    title: 'Geografia do Maranhão: Biomas, Bacias Hidrográficas e Economia Logística',
    subtitle: 'Mata dos Cocais, Lençóis, Chapada das Mesas, Porto do Itaqui, Carajás e MATOPIBA',
    readTimeMin: 11,
    tags: ['Geografia MA', 'Porto do Itaqui', 'Biomas MA', 'MATOPIBA'],
    sections: [
      {
        heading: '1. Quadro Natural: Zona de Transição Ecológica',
        body: 'O Maranhão ocupa posição geográfica estratégica entre o Norte e o Nordeste, apresentando três grandes domínios morfoclimáticos:',
        keyPoints: [
          'Oeste/Noroeste (Pré-Amazônia Maranhense): clima equatorial úmido e remanescentes da Floresta Amazônica.',
          'Centro/Leste: Mata dos Cocais (transição com predominância de babaçu e carnaúba).',
          'Sul/Sudeste: Cerrado (onde fica o Parque Nacional da Chapada das Mesas, em Carolina/Riachão).',
          'Litoral: Reentrâncias Maranhenses (litoral ocidental recortado com manguezais) e Lençóis Maranhenses + Delta do Parnaíba (litoral oriental, com forte crescimento de energia eólica em Paulino Neves/Tutóia).',
        ],
      },
      {
        heading: '2. Hidrografia, Infraestrutura e Economia Maranhense',
        body: 'Principais rios genuinamente maranhenses: Itapecuru (abastece grande parte de São Luís), Mearim, Pindaré e Grajaú, além dos rios de divisa Parnaíba (PI) e Tocantins (TO).',
        keyPoints: [
          'Corredor Logístico Norte: Estrada de Ferro Carajás (EFC, minério de ferro do Pará até o Terminal da Ponta da Madeira) e Ferrovia Norte-Sul ligadas ao Complexo Portuário do Itaqui (São Luís).',
          'Imperatriz ("Portal da Amazônia"): 2ª maior cidade e polo comercial/serviços do sudoeste, impulsionada pela Rodovia Belém-Brasília (BR-010).',
          'MATOPIBA (Sul do Maranhão — Balsas): fronteira agrícola moderna de soja, milho e algodão; Alcântara: Centro de Lançamento Espacial (CLA).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Mata dos Cocais',
        definition: 'Formação vegetal de transição típica do Maranhão e Piauí, rica em palmeiras de babaçu e carnaúba.',
      },
      {
        term: 'Complexo Portuário do Itaqui',
        definition: 'Um dos portos públicos de maior calado e movimentação do Brasil, localizado em São Luís, escoando grãos (MATOPIBA), celulose e combustíveis.',
      },
    ],
    concreteExample: {
      title: 'Exemplo Concreto — Litoral Oriental vs. Litoral Ocidental',
      scenario: 'Questão de concurso do MA pede para associar o Parque dos Lençóis Maranhenses e os parques eólicos recentes à porção correta do litoral.',
      resolution: 'Lençóis Maranhenses (Barreirinhas/Santo Amaro) e energia eólica (Paulino Neves) ficam no LITORAL ORIENTAL; as Reentrâncias Maranhenses e Alcântara ficam no LITORAL OCIDENTAL.',
    },
    fgvTrap: 'O Rio Itapecuru nasce no sul do Maranhão (Serra do Itapecuru/Mirador) e deságua na Baía de São José — é genuinamente maranhense e vital para o abastecimento de água da Grande São Luís.',
    activities: [
      {
        id: 'act-ma-2',
        type: 'quiz',
        prompt: 'Qual município maranhense é referência na região sul como polo da fronteira agrícola do MATOPIBA (soja e grãos)?',
        options: ['Alcântara.', 'Balsas.', 'Barreirinhas.', 'Pinheiro.'],
        correctIndex: 1,
        feedback: 'Exato! Balsas (sul do MA, domínio do Cerrado) é o principal polo produtor de grãos do Maranhão no MATOPIBA.',
      },
    ],
  },
  {
    id: 'guide-pcp-1',
    subjectId: 'penal_processual',
    topicId: 'pcp-1',
    editalCode: 'DP 312–327',
    title: 'Direito Penal: Crimes contra a Administração Pública (TJ-MA / MP-MA / PF)',
    subtitle: 'Peculato, concussão, corrupção passiva e ativa, prevaricação e conceito de funcionário público',
    readTimeMin: 13,
    tags: ['Direito Penal', 'Peculato', 'Corrupção', 'TJ-MA / MP-MA'],
    sections: [
      {
        heading: '1. Os 5 Crimes Funcionais que Mais Caem em Provas de Direito e Nível Médio',
        body: 'Nos arts. 312 a 327 do Código Penal, a banca testa a diferença exata entre os verbos nucleares de cada tipo penal:',
        keyPoints: [
          'Peculato (art. 312): apropriar-se de dinheiro/bem móvel público ou particular de que tem a posse em razão do cargo, ou desviá-lo. ÚNICO dos grandes crimes funcionais que admite modalidade CULPOSA (art. 312, § 2º — facilita crime de outrem por negligência/imprudência)!',
          'Concussão (art. 316): EXIGIR (impor, intimidar) vantagem indevida, para si ou para outrem, em razão da função. Crime FORMAL (consuma-se com a exigência, mesmo sem receber o dinheiro).',
          'Corrupção Passiva (art. 317): SOLICITAR (pedir), RECEBER ou ACEITAR promessa de vantagem indevida.',
          'Corrupção Ativa (art. 333 — praticada por PARTICULAR): OFERECER ou PROMETER vantagem indevida a funcionário público.',
          'Prevaricação (art. 319): retardar ou deixar de praticar ato de ofício, ou praticá-lo contra lei, para satisfazer INTERESSE OU SENTIMENTO PESSOAL.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Funcionário Público para Fins Penais (Art. 327 CP)',
        definition: 'Quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública (inclui estagiários, jurados, mesários e empregados de empresas públicas/SEM).',
      },
      {
        term: 'Condescendência Criminosa (Art. 320 CP)',
        definition: 'Deixar o superior hierárquico, por INDULGÊNCIA (pena/dó), de responsabilizar subordinado que cometeu infração ou não comunicar o fato à autoridade competente.',
      },
    ],
    concreteExample: {
      title: 'Exemplo Prático — Concussão vs. Corrupção Passiva',
      scenario: 'Um agente público diz ao cidadão: "Se você não me pagar R$ 500 agora, vou bloquear seu processo". Outro agente apenas pede educadamente: "Dá uma força de R$ 500 para agilizar".',
      resolution: 'No primeiro caso há EXIGÊNCIA/ameaça → CONCUSSÃO (art. 316). No segundo há SOLICITAÇÃO → CORRUPÇÃO PASSIVA (art. 317).',
    },
    fgvTrap: 'Na FGV/FCC, se o particular apenas CEDER à exigência do servidor (concussão), o particular NÃO comete corrupção ativa (pois foi vítima de extorsão estatal)! Corrupção ativa só existe com os verbos OFERECER ou PROMETER.',
    activities: [
      {
        id: 'act-pcp-1',
        type: 'caso_pratico',
        prompt: 'Servidor público deixou de autuar um amigo por pura amizade pessoal, violando dever de ofício sem pedir nem receber dinheiro. Ele cometeu:',
        options: [
          'Corrupção passiva.',
          'Concussão.',
          'Prevaricação.',
          'Peculato culposo.',
        ],
        correctIndex: 2,
        feedback: 'Exato! Retardar/omitir ato de ofício para satisfazer interesse ou sentimento pessoal (amizade/rancor) caracteriza PREVARICAÇÃO (art. 319 CP).',
      },
    ],
  },
  {
    id: 'guide-pcp-2',
    subjectId: 'penal_processual',
    topicId: 'pcp-2',
    editalCode: 'DC/CPC',
    title: 'Direito Civil & Processo Civil para Concursos de Tribunais (TJ-MA / MP-MA)',
    subtitle: 'Personalidade, pessoas jurídicas, atos processuais, prazos em dias úteis e recursos no CPC/15',
    readTimeMin: 12,
    tags: ['Direito Civil', 'Processo Civil', 'Prazos CPC', 'TJ-MA'],
    sections: [
      {
        heading: '1. Direito Civil Essencial (Arts. 1º a 44 do Código Civil)',
        body: 'A personalidade civil da pessoa começa do nascimento com vida, mas a lei põe a salvo, desde a concepção, os direitos do nascituro.',
        keyPoints: [
          'Absolutamente incapazes (art. 3º): SOMENTE os menores de 16 anos.',
          'Relativamente incapazes (art. 4º): maiores de 16 e menores de 18 anos; ébrios habituais e viciados em tóxico; os que por causa transitória/permanente não puderem exprimir sua vontade; pródigos.',
          'Pessoas Jurídicas de Direito Público Interno (art. 41): União, Estados, DF, Territórios, Municípios, Autarquias (ex.: IPREV-MA, DETRAN-MA, BCB) e associações públicas.',
        ],
      },
      {
        heading: '2. Processo Civil (CPC/2015) — Prazos, Citação e Recursos',
        body: 'No CPC/2015, os prazos processuais contam-se somente em DIAS ÚTEIS, excluindo o dia do começo e incluindo o dia do vencimento.',
        keyPoints: [
          'Prazo padrão de contestação, apelação e agravo de instrumento: 15 dias úteis.',
          'Prazo dos Embargos de Declaração (contradição, omissão, obscuridade ou erro material): 5 dias úteis.',
          'Ministério Público, Fazenda Pública e Defensoria Pública gozam de prazo em DOBRO para todas as suas manifestações processuais.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Citação vs. Intimação',
        definition: 'Citação convoca o réu/interessado para integrar a relação processual; Intimação dá ciência dos atos e termos do processo para que alguém faça ou deixe de fazer algo.',
      },
    ],
    concreteExample: {
      title: 'Exemplo — Contagem de Prazo no CPC',
      scenario: 'Um advogado particular é intimado na quarta-feira útil para apresentar Embargos de Declaração.',
      resolution: 'Exclui-se a quarta-feira (dia do começo) e começa a contar na quinta-feira, contando apenas dias úteis (5 dias úteis no total).',
    },
    fgvTrap: 'No Processo Penal (CPP), os prazos contam-se em DIAS CORRIDOS; no Processo Civil (CPC/15), contam-se em DIAS ÚTEIS!',
    activities: [
      {
        id: 'act-pcp-2',
        type: 'quiz',
        prompt: 'No Código de Processo Civil (CPC/2015), qual é o prazo para interposição de Embargos de Declaração pela parte privada?',
        options: ['5 dias corridos.', '5 dias úteis.', '10 dias úteis.', '15 dias úteis.'],
        correctIndex: 1,
        feedback: 'Correto! Art. 1.023 do CPC: os embargos serão opostos no prazo de 5 dias úteis.',
      },
    ],
  },
  {
    id: 'guide-ce-1',
    subjectId: 'controle_externo',
    topicId: 'ce-1',
    editalCode: 'CE 1–3',
    title: 'Controle Externo (Arts. 70–75 CF), TCE-MA e Contabilidade Pública',
    subtitle: 'Fiscalização contábil/financeira, parecer prévio, tomada de contas e Balanço Patrimonial',
    readTimeMin: 11,
    tags: ['TCE-MA', 'Controle Externo', 'Contabilidade Pública'],
    sections: [
      {
        heading: '1. Controle Externo na CF/88 (Arts. 70–75)',
        body: 'O Controle Externo é exercido pelo Poder Legislativo (Congresso Nacional / Assembleia Legislativa do MA) com o auxílio do Tribunal de Contas (TCU / TCE-MA).',
        keyPoints: [
          'Critérios de fiscalização (art. 70): Legalidade, Legitimidade, Economicidade, aplicação das subvenções e renúncia de receitas.',
          'Contas do Chefe do Executivo (Governador/Prefeito): o Tribunal de Contas emite PARECER PRÉVIO, mas quem JULGA é o Poder Legislativo!',
          'Contas dos demais administradores/ordenadores de despesa: o próprio Tribunal de Contas JULGA diretamente e pode aplicar multa e imputar débito (título executivo extrajudicial).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Tomada de Contas Especial (TCE)',
        definition: 'Processo administrativo formalizado para apurar fatos, identificar responsáveis e quantificar dano ao erário visando ao ressarcimento.',
      },
    ],
    concreteExample: {
      title: 'Exemplo — Julgamento de Contas no TCE-MA',
      scenario: 'O TCE-MA analisa as contas anuais do Governador do Estado e também as contas de um ordenador de despesas de uma autarquia estadual.',
      resolution: 'Nas contas do Governador, o TCE-MA emite PARECER PRÉVIO e a Assembleia Legislativa julga. Nas contas do ordenador de despesas da autarquia, o próprio TCE-MA julga!',
    },
    fgvTrap: 'O Tribunal de Contas NÃO integra o Poder Judiciário — é órgão autônomo auxiliar do Poder Legislativo, sem subordinação hierárquica.',
    activities: [
      {
        id: 'act-ce-1',
        type: 'quiz',
        prompt: 'Em relação às contas anuais prestadas pelo Chefe do Poder Executivo, compete ao Tribunal de Contas:',
        options: [
          'Julgá-las em definitivo, sem participação do Legislativo.',
          'Apreciá-las mediante parecer prévio, cabendo o julgamento ao Poder Legislativo.',
          'Submetê-las ao Supremo Tribunal Federal para homologação.',
          'Arquivá-las após 180 dias se não houver denúncia.',
        ],
        correctIndex: 1,
        feedback: 'Exato! Art. 71, I da CF/88 (aplicável por simetria aos Estados/TCE-MA).',
      },
    ],
  },
  {
    id: 'guide-cb-1',
    subjectId: 'conhecimentos_bancarios',
    topicId: 'cb-1',
    editalCode: 'CB 1–4',
    title: 'Conhecimentos Bancários: SFN, CMN, BCB, Pix, Open Finance e PLD',
    subtitle: 'Estrutura do Sistema Financeiro Nacional, Política Monetária e Prevenção à Lavagem de Dinheiro',
    readTimeMin: 12,
    tags: ['Conh. Bancários', 'SFN', 'Banco do Brasil', 'Caixa'],
    sections: [
      {
        heading: '1. Estrutura do Sistema Financeiro Nacional (SFN)',
        body: 'O SFN divide-se em três níveis hierárquicos: Órgãos Normativos (definem regras), Entidades Supervisoras (fiscalizam) e Operadores (intermediam recursos).',
        keyPoints: [
          'Normativos: CMN (Conselho Monetário Nacional — órgão máximo do SFN para moeda e crédito), CNSP (seguros) e CNPC (previdência complementar).',
          'Supervisores: Banco Central do Brasil — BCB (bancos, Pix, câmbio, meta de inflação via Copom/Selic), CVM (mercado de valores mobiliários/ações), SUSEP e PREVIC.',
          'Lavagem de Dinheiro (Lei nº 9.613/98): 3 etapas clássicas — Colocação (inserir dinheiro ilícito no sistema), Ocultação (camadas de transações para apagar rastro) e Integração (retorno à economia com aparência lícita). Comunicação ao COAF é sigilosa e obrigatória.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Open Finance',
        definition: 'Ecossistema regulado pelo BCB que permite o compartilhamento padronizado de dados e serviços financeiros entre instituições autorizadas mediante CONSENTIMENTO prévio do cliente.',
      },
      {
        term: 'FGC (Fundo Garantidor de Créditos)',
        definition: 'Entidade privada sem fins lucrativos que protege depositantes/investidores (poupança, CDB, RDB, LCI, LCA) até R$ 250.000 por CPF e por instituição (teto global de R$ 1 milhão a cada 4 anos).',
      },
    ],
    concreteExample: {
      title: 'Exemplo Cesgranrio — Normativo vs. Supervisor',
      scenario: 'Questão pergunta qual órgão emite papel-moeda, executa o recolhimento compulsório e define a taxa Selic Meta.',
      resolution: 'Quem formula a política é o CMN (normativo), mas quem EXECUTA (emite moeda, recolhe compulsório, opera open market e define a Selic via Copom) é o BANCO CENTRAL (BCB).',
    },
    fgvTrap: 'O CMN NÃO fiscaliza bancos e NÃO emite moeda — é órgão exclusivamente normativo! Quem fiscaliza bancos e emite papel-moeda é o Banco Central.',
    activities: [
      {
        id: 'act-cb-1',
        type: 'quiz',
        prompt: 'Na prevenção à lavagem de dinheiro (Lei nº 9.613/1998), quais são as três etapas clássicas do processo?',
        options: [
          'Captação, aplicação e resgate.',
          'Colocação, ocultação e integração.',
          'Empenho, liquidação e pagamento.',
          'Origem, transferência e prescrição.',
        ],
        correctIndex: 1,
        feedback: 'Perfeito! Colocação (placement), Ocultação (layering) e Integração (integration).',
      },
    ],
  },
  {
    id: 'guide-tr-1',
    subjectId: 'legislacao_transito',
    topicId: 'tr-1',
    editalCode: 'CTB 1–3',
    title: 'Legislação de Trânsito (CTB — Lei nº 9.503/97) para DETRAN-MA',
    subtitle: 'Sistema Nacional de Trânsito, CNH, pontuação 20/30/40, infrações e medidas administrativas',
    readTimeMin: 11,
    tags: ['CTB', 'DETRAN-MA', 'Trânsito'],
    sections: [
      {
        heading: '1. Sistema Nacional de Trânsito (SNT) e Pontuação da CNH (Lei nº 14.071/20)',
        body: 'O CONTRAN é o órgão máximo normativo e consultivo do SNT; o DETRAN-MA é órgão executivo estadual responsável por habilitação, registro e licenciamento de veículos no Maranhão.',
        keyPoints: [
          'Limite de pontos na CNH em 12 meses (art. 261): 20 pontos (se houver 2 ou mais infrações gravíssimas), 30 pontos (se houver 1 gravíssima) e 40 pontos (se NÃO houver nenhuma gravíssima — ou para motorista com EAR).',
          'Validade do exame de aptidão física/mental (CNH): 10 anos (< 50 anos de idade), 5 anos (50 a 69 anos) e 3 anos (≥ 70 anos).',
          'Infrações e Pontos: Leve (3 pts), Média (4 pts), Grave (5 pts) e Gravíssima (7 pts).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Penalidade vs. Medida Administrativa',
        definition: 'Penalidades (art. 256): advertência, multa, suspensão, cassação, frequência obrigatória em curso. Medidas Administrativas (art. 269 — começam com R/T): Retenção, Remoção, Recolhimento, Transbordo.',
      },
    ],
    concreteExample: {
      title: 'Exemplo FCC — Pontuação CNH no DETRAN-MA',
      scenario: 'Condutor sem EAR acumulou 32 pontos em 12 meses, sendo 1 infração gravíssima e as demais médias.',
      resolution: 'Com 1 infração gravíssima, o limite é de 30 pontos. Como atingiu 32 pontos, terá instaurado processo de suspensão do direito de dirigir.',
    },
    fgvTrap: 'Remoção e Retenção do veículo são MEDIDAS ADMINISTRATIVAS (aplicadas no ato pela fiscalização), e NÃO penalidades!',
    activities: [
      {
        id: 'act-tr-1',
        type: 'quiz',
        prompt: 'No CTB atualizado, o limite de pontos em 12 meses para suspensão da CNH de condutor que cometeu apenas infrações médias e graves (nenhuma gravíssima) é de:',
        options: ['20 pontos.', '30 pontos.', '40 pontos.', '50 pontos.'],
        correctIndex: 2,
        feedback: 'Exato! Sem infração gravíssima nos últimos 12 meses, o teto é de 40 pontos.',
      },
    ],
  },
  {
    id: 'guide-ibge-1',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-1',
    editalCode: 'IBGE 1-3',
    title: 'Conhecimentos Técnicos do IBGE: Setor Censitário, PNAD e Sigilo Estatístico',
    subtitle: 'Organização territorial de coleta, Censo vs. PNAD Contínua, Lei nº 5.534/68 e Código de Ética do IBGE',
    readTimeMin: 12,
    tags: ['IBGE', 'APM', 'Setor Censitário', 'Sigilo Estatístico'],
    sections: [
      {
        heading: '1. Estrutura de Campo: Posto de Coleta e Setor Censitário',
        body: 'O Setor Censitário é a menor unidade territorial contínua usada pelo IBGE para planejar e executar a coleta em campo, respeitando limites físicos identificáveis (ruas, rios, estradas). Já o Posto de Coleta é o espaço físico de apoio operacional onde o Agente de Pesquisas e Mapeamento (APM) recebe orientações, sincroniza o Dispositivo Móvel de Coleta (DMC) e presta contas à supervisão.',
        keyPoints: [
          'Setor Censitário: área contínua, urbana ou rural, percorrida por um agente/recenseador.',
          'Área de Ponderação: agrupamento de setores contíguos para divulgação de resultados amostrais.',
          'Domicílio Particular (permanente ou improvisado) vs. Domicílio Coletivo (hotéis, quartéis, hospitais, presídios).',
        ],
      },
      {
        heading: '2. Censo Demográfico vs. PNAD Contínua & Sigilo (Lei nº 5.534/68)',
        body: 'O Censo Demográfico é uma pesquisa universal (visita 100% dos domicílios) realizada decenalmente. A PNAD Contínua é amostral e permanente (acompanha trabalho, rendimento e habitação). Pela Lei nº 5.534/1968, o informante é obrigado a prestar as informações, mas o IBGE garante sigilo absoluto: os dados jamais podem servir de prova fiscal, administrativa ou judicial.',
      },
    ],
    glossary: [
      { term: 'Morador Habitual', definition: 'Pessoa que tem o domicílio como local habitual de residência na data de referência, mesmo ausente temporariamente (até 12 meses).' },
      { term: 'Comissão de Ética do IBGE', definition: 'Órgão responsável por orientar, aconselhar e aplicar a penalidade de censura mediante parecer fundamentado.' },
    ],
    concreteExample: {
      title: 'Exemplo FGV — Recusa de Informante em Campo',
      scenario: 'Um comerciante teme fornecer o faturamento na pesquisa do IBGE com receio de autuação pela Receita Federal.',
      resolution: 'O APM deve explicar que a Lei nº 5.534/68 torna a resposta obrigatória, mas assegura sigilo absoluto e proíbe o uso das informações como prova fiscal ou judicial.',
    },
    fgvTrap: 'O Código de Ética do IBGE aplica-se tanto a servidores efetivos quanto a contratados temporários (APM, ACS, ACM, Recenseador), dentro ou fora do expediente!',
    activities: [
      {
        id: 'act-ibge-1',
        type: 'quiz',
        prompt: 'Qual a única penalidade que a Comissão de Ética do IBGE pode aplicar diretamente por infração ética?',
        options: ['Demissão sumária.', 'Suspensão de 30 dias.', 'Censura.', 'Multa pecuniária.'],
        correctIndex: 2,
        feedback: 'Perfeito! A Comissão de Ética aplica apenas a penalidade de censura.',
      },
    ],
  },
  {
    id: 'guide-geo-1',
    subjectId: 'geografia_geral',
    topicId: 'geo-1',
    editalCode: 'GEO 1-3',
    title: 'Cartografia, Escalas, Fusos Horários e Regionalização Oficial do IBGE',
    subtitle: 'Cálculo de escalas (E = d/D), projeções cartográficas, 5 Grandes Regiões e biomas brasileiros',
    readTimeMin: 11,
    tags: ['Geografia', 'IBGE', 'Cartografia', 'Escalas'],
    sections: [
      {
        heading: '1. Escala Cartográfica e Projeções',
        body: 'A escala numérica (E = d / D) indica quantas vezes a realidade foi reduzida no mapa. Para converter centímetros em quilômetros rapidamente, corte 5 zeros do denominador! Ex.: 1:50.000 → 1 cm = 0,5 km (500 m); 1:250.000 → 1 cm = 2,5 km. Nas projeções, Mercator é conforme (preserva ângulos/formas, distorce áreas nos polos) e Peters é equivalente (preserva áreas, distorce formas).',
        keyPoints: [
          'Escala GRANDE (ex.: 1:10.000) = denominador pequeno = MUITO detalhe (planta urbana).',
          'Escala PEQUENA (ex.: 1:5.000.000) = denominador grande = POUCO detalhe (mapa-múndi).',
          'Brasil tem 4 fusos horários (todos a oeste de Greenwich): -2h (ilhas), -3h (Brasília/MA), -4h (MT/MS/AM leste) e -5h (AC e oeste do AM).',
        ],
      },
      {
        heading: '2. Regionalização Oficial do IBGE vs. Complexos Geoeconômicos',
        body: 'O IBGE divide o Brasil em 5 Grandes Regiões respeitando os limites dos estados (o Maranhão é oficialmente Região Nordeste; o Tocantins é Região Norte). Já a divisão geoeconômica (Amazônia, Nordeste e Centro-Sul) não respeita divisas estaduais (ex.: oeste do Maranhão na Amazônia e sul de MG/GO no Centro-Sul).',
      },
    ],
    glossary: [
      { term: 'Latitude e Longitude', definition: 'Latitude (0° a 90° N/S) mede distância ao Equador (paralelos); Longitude (0° a 180° L/O) mede distância a Greenwich (meridianos).' },
    ],
    concreteExample: {
      title: 'Cálculo Rápido de Escala — IBGE',
      scenario: 'Em um mapa na escala 1:200.000, uma avenida mede 4 cm. Qual sua extensão real?',
      resolution: '1 cm = 2 km (cortando 5 zeros de 200.000). Logo, 4 cm × 2 km = 8 km.',
    },
    fgvTrap: 'Cuidado com a pegadinha clássica: "Meio-Norte" NÃO é região oficial do IBGE — oficialmente o Maranhão pertence à Região Nordeste!',
    activities: [
      {
        id: 'act-geo-1',
        type: 'quiz',
        prompt: 'Em uma carta topográfica na escala 1:50.000, uma estrada reta de 8 cm no papel equivale no terreno a:',
        options: ['400 metros.', '4 quilômetros.', '40 quilômetros.', '8 quilômetros.'],
        correctIndex: 1,
        feedback: 'Exato! 1 cm = 500 m (0,5 km), portanto 8 cm × 0,5 km = 4 km.',
      },
    ],
  },
];
