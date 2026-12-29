import { StudyArticle } from '../types';

/**
 * 17 Apostilas Detalhadas Complementares — Cobertura 100% Tópico-a-Tópico
 * Fecha todas as lacunas de estudo nas 8 disciplinas de concursos estaduais/federais:
 * Previdenciário (prev-3, prev-4), História/Geo MA (ma-2, ma-4),
 * Conhecimentos Bancários (cb-2, cb-3, cb-4), Penal/Civil/Proc (pcp-3, pcp-4),
 * Controle Externo/Contab (ce-2, ce-3), Trânsito/CTB (tr-2, tr-3),
 * Conhecimentos Técnicos IBGE (ibge-2, ibge-3) e Geografia Geral (geo-2, geo-3).
 */
export const EXTRA_DETAILED_GUIDES_PART2: StudyArticle[] = [
  // ==================== PREVIDENCIÁRIO (prev-3 e prev-4) ====================
  {
    id: 'guide-prev-3',
    subjectId: 'previdenciario',
    topicId: 'prev-3',
    editalCode: 'DP 3',
    title: 'RGPS: Segurados, Dependentes, Filiação, Custeio e Carência (Leis 8.212 e 8.213/91)',
    subtitle: 'Todas as categorias de segurados obrigatórios e facultativos, período de graça, salário de contribuição e tabela de carência',
    readTimeMin: 16,
    tags: ['RGPS', 'Segurados', 'Dependentes', 'Carência', 'Lei 8.212', 'Lei 8.213'],
    sections: [
      {
        heading: '1. Segurados Obrigatórios (Art. 11 da Lei 8.213/91) vs. Facultativos',
        body: 'No Regime Geral de Previdência Social (RGPS), a filiação é obrigatória para quem exerce atividade remunerada lícita (salvo quem já vincula-se a RPPS pelo mesmo cargo). Já o segurado facultativo é o maior de 16 anos que não exerce atividade remunerada e decide contribuir por vontade própria.',
        keyPoints: [
          'Empregado: vínculo CLT com subordinação, habitualidade, onerosidade e pessoalidade; inclui também o brasileiro em missão no exterior e o servidor exclusivamente em comissão.',
          'Empregado Doméstico: presta serviço contínuo (mais de 2 dias por semana) no âmbito residencial, sem fins lucrativos (LC nº 150/2015).',
          'Contribuinte Individual: autônomos em geral, sócios que recebem pró-labore, síndico remunerado, MEI e trabalhador que presta serviço por conta própria.',
          'Trabalhador Avulso: presta serviço urbano ou rural a diversas empresas sem vínculo empregatício, com intermediação obrigatória de OGMO ou sindicato.',
          'Segurado Especial: produtor rural, pescador artesanal ou indígena em regime de economia familiar (sem empregados permanentes); contribui sobre a receita bruta da comercialização.',
          'Facultativo: estudante, dona de casa, síndico não remunerado, presidiário não remunerado — exige filiação formal (inscrição + pagamento da 1ª contribuição em dia).',
        ],
        callout: 'Idade mínima: 16 anos como regra geral (ou 14 anos na condição de menor aprendiz como segurado obrigatório empregado).',
      },
      {
        heading: '2. Dependentes (3 Classes) e Filiação vs. Inscrição',
        body: 'Filiação é o vínculo jurídico com a Previdência (nasce automaticamente do trabalho para o obrigatório; nasce do pagamento da 1ª contribuição em dia para o facultativo). Inscrição é o ato cadastral (registro no CNIS). Os dependentes dividem-se em três classes excludentes entre si:',
        codeBlock: `CLASSE 1 (Dependência PRESUMIDA)
  • Cônjuge, companheiro(a) e filho < 21 anos (não emancipado) ou inválido/deficiente.
  • Enteado e menor tutelado equiparam-se a filho (exigem declaração + prova de dependência).

CLASSE 2 (Dependência COMPROVADA)
  • Pais (excluídos se houver qualquer dependente na Classe 1).

CLASSE 3 (Dependência COMPROVADA)
  • Irmão < 21 anos (não emancipado) ou inválido/deficiente (excluído por Classes 1 e 2).`,
        keyPoints: [
          'Dependentes de uma mesma classe concorrem em igualdade de condições no rateio da pensão por morte.',
          'A existência de qualquer dependente da Classe 1 afasta definitivamente as Classes 2 e 3.',
        ],
      },
      {
        heading: '3. Manutenção da Qualidade de Segurado (Período de Graça — Art. 15)',
        body: 'Mesmo sem contribuir, o segurado mantém seus direitos perante o INSS durante o chamado período de graça:',
        keyPoints: [
          'Sem limite de prazo: quem está em gozo de benefício (exceto auxílio-acidente).',
          'Até 12 meses após cessar contribuições: regra geral para segurado obrigatório (prorrogável para 24 meses se já tiver mais de 120 contribuições sem perda anterior).',
          'Acréscimo de +12 meses (podendo chegar a 36 meses!): se comprovar situação de desemprego involuntário junto ao órgão do Ministério do Trabalho.',
          'Até 6 meses após cessar contribuições: segurado facultativo.',
          'Até 12 meses após livramento (detido/recluso) ou após segregação (doença de segregação compulsória).',
          'Até 3 meses após o licenciamento para o incorporado às Forças Armadas.',
        ],
      },
      {
        heading: '4. Salário de Contribuição e Tabela de Carência (Art. 25)',
        body: 'O Salário de Contribuição (SC) é a base de cálculo da contribuição previdenciária (respeitando o piso do salário mínimo e o teto do RGPS). Não integram o SC as parcelas indenizatórias (diárias, auxílio-alimentação não pecuniário, férias indenizadas, FGTS e aviso prévio indenizado). Já a carência é o número mínimo de contribuições mensais para ter acesso a determinado benefício:',
        codeBlock: `BENEFÍCIO                                    | CARÊNCIA
---------------------------------------------+------------------------
Auxílio-acidente, pensão por morte,          | 0 meses (ISENTOS)
salário-família e auxílio-reclusão? (*)      | (*) Reclusão: 24 meses!
Salário-maternidade (empregada/dom./avulsa)  | 0 meses (ISENTO)
Salário-maternidade (CI, facult., especial)  | 10 meses (*)
Auxílio incapacidade temp. / Apos. inválid.  | 12 meses (exc. acidente)
Auxílio-reclusão                             | 24 meses
Aposentadoria programada / idade / especial  | 180 contribuições mensais`,
        callout: 'Atenção: não há incidência de carência nos casos de acidente de qualquer natureza ou doença grave listada em portaria interministerial (ex.: tuberculose ativa, neoplasia maligna, cardiopatia grave).',
      },
    ],
    glossary: [
      { term: 'Filiação', definition: 'Vínculo jurídico entre o segurado e a Previdência Social; é automática pelo trabalho para os obrigatórios e volitiva para os facultativos.' },
      { term: 'Inscrição', definition: 'Ato formal de cadastramento do segurado ou dependente junto ao INSS (CNIS).' },
      { term: 'Período de Graça', definition: 'Prazo durante o qual o cidadão mantém a qualidade de segurado e proteção previdenciária mesmo sem recolher contribuições.' },
      { term: 'Carência', definition: 'Número mínimo de contribuições mensais pagas em dia exigido para fruição do benefício (não se confunde com tempo de contribuição).' },
      { term: 'Segurado Especial', definition: 'Trabalhador rural, pescador artesanal ou indígena em regime de economia familiar que comprova exercício de atividade rural.' },
    ],
    concreteExample: {
      title: 'Cálculo de Período de Graça — Caso de Prova FCC/Cebraspe',
      scenario: 'Marcos contribuiu como empregado por 11 anos ininterruptos (132 meses), foi demitido sem justa causa e comprovou recebimento de seguro-desemprego.',
      resolution: 'Regra base: 12 meses + 12 meses por ultrapassar 120 contribuições sem perda anterior + 12 meses por desemprego involuntário = 36 meses de período de graça! (Em geral, some mais ~1,5 mês pela regra de vencimento da contribuição do art. 15, § 4º).',
    },
    fgvTrap: 'Pegadinha clássica: dizer que o período de graça do segurado facultativo é de 12 meses (é 6 meses!) ou confundir filiação (vínculo jurídico) com inscrição (cadastro). Também não esqueça que o auxílio-reclusão exige 24 meses de carência desde a Lei 13.846/2019.',
    activities: [
      {
        id: 'act-prev3-1',
        type: 'quiz',
        prompt: 'Qual o período de graça ordinário (sem prorrogações) para o segurado facultativo após cessar suas contribuições?',
        options: ['3 meses.', '6 meses.', '12 meses.', '24 meses.'],
        correctIndex: 1,
        feedback: 'Exato! Conforme art. 15, VI da Lei 8.213/91, o segurado facultativo mantém a qualidade de segurado por até 6 meses após cessar as contribuições.',
      },
      {
        id: 'act-prev3-2',
        type: 'caso_pratico',
        prompt: 'Ana trabalhou como empregada doméstica por 2 anos, pediu demissão e faleceu 4 meses depois deixando marido e pais idosos. Quem tem direito à pensão por morte?',
        options: [
          'Apenas o marido (Classe 1), excluindo os pais (Classe 2).',
          'Marido e pais dividem em partes iguais.',
          'Ninguém, pois não houve 24 meses de contribuição.',
          'Apenas os pais, se comprovarem necessidade.',
        ],
        correctIndex: 0,
        feedback: 'Correto! Ana estava no período de graça (12 meses), pensão por morte independe de carência (0 meses) e o cônjuge (Classe 1) exclui os pais (Classe 2).',
      },
    ],
  },
  {
    id: 'guide-prev-4',
    subjectId: 'previdenciario',
    topicId: 'prev-4',
    editalCode: 'DP 4',
    title: 'Benefícios do RGPS, Acidente de Trabalho e BPC/LOAS',
    subtitle: 'Regras pós-EC 103/2019 para aposentadorias, auxílios, pensão por morte, CAT/NTEP e benefício assistencial',
    readTimeMin: 16,
    tags: ['Benefícios RGPS', 'Acidente de Trabalho', 'BPC/LOAS', 'EC 103/2019'],
    sections: [
      {
        heading: '1. Aposentadorias no RGPS (Após a EC nº 103/2019)',
        body: 'A Reforma da Previdência (EC nº 103/2019) extinguiu a aposentadoria por tempo de contribuição pura para novos filiados, mantendo a aposentadoria programada, a especial e a por incapacidade permanente:',
        keyPoints: [
          'Aposentadoria Programada: Mulher = 62 anos de idade + 15 anos de contribuição; Homem = 65 anos de idade + 20 anos de contribuição (15 anos para quem já era filiado antes da EC 103/2019).',
          'Aposentadoria do Professor (educação básica): redução de 5 anos na idade (57 mulher / 60 homem) + 25 anos de efetivo magistério.',
          'Aposentadoria Especial (agentes nocivos químicos, físicos ou biológicos): 15, 20 ou 25 anos de exposição permanente + idade mínima (55, 58 ou 60 anos).',
          'Aposentadoria por Incapacidade Permanente (antiga invalidez): exige 12 meses de carência (dispensada em acidente/doença grave). Cálculo: 60% da média + 2% por ano acima de 15 (M) / 20 (H), ou 100% se decorrente de acidente de trabalho/doença ocupacional.',
        ],
      },
      {
        heading: '2. Auxílios, Salários e Pensão por Morte',
        body: 'Cada prestação exige atenção especial aos requisitos de renda, carência e cumulatividade:',
        codeBlock: `PRESTAÇÃO                   | REQUISITO-CHAVE                           | ABONO ANUAL (13º)?
----------------------------+-------------------------------------------+-------------------
Auxílio Incap. Temporária   | Incapacidade > 15 dias (empregado)        | Sim
Auxílio-Acidente            | Sequela definitiva (INDENIZATÓRIO < SM!)  | Sim (não acumula aposent.)
Auxílio-Reclusão            | Segurado baixa renda em regime FECHADO    | Sim (24m carência)
Salário-Família             | Filho < 14 anos / inválido (baixa renda)  | NÃO (cota fixa)
Salário-Maternidade         | 120 dias (regra) • parto/adoção/aborto    | Sim
Pensão por Morte            | Cota: 50% + 10%/dependente (teto 100%)    | Sim`,
        callout: 'O Auxílio-Acidente tem natureza indenizatória: pode ter valor INFERIOR ao salário mínimo (50% do salário de benefício) e permite continuar trabalhando normalmente!',
      },
      {
        heading: '3. Acidente de Trabalho (Arts. 19–21 da Lei 8.213/91), CAT e NTEP',
        body: 'Considera-se acidente de trabalho o evento ocorrido pelo exercício do trabalho que provoque lesão corporal ou perturbação funcional que cause morte, perda ou redução da capacidade laborativa:',
        keyPoints: [
          'Doença Profissional (tecnopatia): produzida ou desencadeada pelo exercício do trabalho peculiar a determinada atividade (ex.: silicose em mineiros).',
          'Doença do Trabalho (mesopatia): adquirida em função de condições especiais em que o trabalho é realizado (ex.: LER/DORT por ergonomia inadequada).',
          'Equiparações (art. 21): acidente de trajeto (residência ↔ trabalho), ato de sabotagem/ofensa física no trabalho, desabamento/inundação.',
          'CAT (Comunicação de Acidente de Trabalho): deve ser emitida pela empresa até o 1º dia útil seguinte ao acidente (ou imediatamente em caso de morte).',
          'Estabilidade acidentária (art. 118): 12 meses após a cessação do auxílio por incapacidade temporária acidentário (B91).',
        ],
      },
      {
        heading: '4. Benefício de Prestação Continuada (BPC/LOAS — Lei nº 8.742/93)',
        body: 'O BPC é um benefício da ASSISTÊNCIA SOCIAL (e NÃO previdenciário!), gerido operacionalmente pelo INSS com recursos da União:',
        keyPoints: [
          'Público-alvo: idoso com 65 anos ou mais OU pessoa com deficiência de qualquer idade (impedimento de longo prazo ≥ 2 anos).',
          'Critério de renda: renda familiar mensal per capita inferior a 1/4 do salário mínimo (observados critérios legais e jurisprudenciais de flexibilização).',
          'NÃO exige contribuição prévia, NÃO paga 13º salário e NÃO gera pensão por morte aos dependentes.',
          'É inacumulável com benefícios da seguridade social (salvo assistência médica e pensões especiais indenizatórias).',
        ],
      },
    ],
    glossary: [
      { term: 'Auxílio-Acidente', definition: 'Benefício indenizatório (50% do SB) pago ao segurado que fica com sequela permanente redutora da capacidade de trabalho habitual.' },
      { term: 'CAT', definition: 'Comunicação de Acidente de Trabalho: obrigatória até o 1º dia útil seguinte ao fato, ou de imediato em caso de óbito.' },
      { term: 'NTEP', definition: 'Nexo Técnico Epidemiológico Previdenciário: cruza o CID da doença com o CNAE da empresa para presumir natureza acidentária.' },
      { term: 'BPC/LOAS', definition: 'Benefício assistencial de 1 salário mínimo mensal, sem 13º salário e sem pensão por morte, para idoso ≥ 65 anos ou PCD de baixa renda.' },
      { term: 'Cota da Pensão por Morte', definition: 'Regra EC 103/2019: 50% de cota familiar + 10% por dependente (máximo de 100%); se houver dependente inválido/PCD grave, pode ir a 100%.' },
    ],
    concreteExample: {
      title: 'Cálculo de Pensão por Morte pós-EC 103/2019',
      scenario: 'Segurado aposentado recebendo R$ 3.000,00 falece deixando cônjuge e dois filhos menores (total = 3 dependentes).',
      resolution: 'Cota familiar (50%) + 3 × 10% (30%) = 80% de R$ 3.000,00 = R$ 2.400,00 rateados em partes iguais (R$ 800,00 para cada um). Quando um filho completar 21 anos, sua cota de 10% NÃO reverte aos demais (cai para 70%!).',
    },
    fgvTrap: 'Cuidado com as três maiores pegadinhas da banca: (1) BPC é para idoso com 65+ anos (não 60!) e NÃO tem 13º; (2) cota de filho cessada na pensão por morte NÃO reverte aos outros dependentes após a EC 103/2019; (3) auxílio-reclusão só cabe para regime FECHADO.',
    activities: [
      {
        id: 'act-prev4-1',
        type: 'quiz',
        prompt: 'Qual benefício do RGPS tem natureza indenizatória, pode ser inferior ao salário mínimo e cessa com a concessão de qualquer aposentadoria?',
        options: ['Auxílio-reclusão.', 'Auxílio-acidente.', 'Salário-maternidade.', 'BPC/LOAS.'],
        correctIndex: 1,
        feedback: 'Perfeito! O auxílio-acidente corresponde a 50% do salário de benefício (podendo ficar abaixo de 1 SM) e não pode ser acumulado com aposentadoria.',
      },
      {
        id: 'act-prev4-2',
        type: 'caso_pratico',
        prompt: 'Sobre o Benefício de Prestação Continuada (BPC/LOAS), assinale a afirmativa correta:',
        options: [
          'Exige no mínimo 12 meses de contribuição ao INSS.',
          'Garante o pagamento de 13º salário integral em dezembro.',
          'Gera direito à pensão por morte ao cônjuge sobrevivente.',
          'É devido ao idoso com 65 anos ou mais em situação de vulnerabilidade, sem exigir contribuição.',
        ],
        correctIndex: 3,
        feedback: 'Correto! O BPC é assistencial: exige 65+ anos (ou PCD de longo prazo) e renda per capita baixa, sem contribuição, sem 13º e sem pensão por morte.',
      },
    ],
  },

  // ==================== HISTÓRIA E GEO DO MARANHÃO (ma-2 e ma-4) ====================
  {
    id: 'guide-ma-2',
    subjectId: 'historia_geo_ma',
    topicId: 'ma-2',
    editalCode: 'MA 2',
    title: 'História do Maranhão II: Balaiada, República, Vitorinismo e Contemporaneidade',
    subtitle: 'Da revolta regencial (1838–1841) à Atenas Brasileira, Era Vargas, Greve de 1951 e política maranhense recente',
    readTimeMin: 14,
    tags: ['Balaiada', 'Atenas Brasileira', 'Vitorinismo', 'Maranhão'],
    sections: [
      {
        heading: '1. A Guerra da Balaiada (1838–1841)',
        body: 'Maior insurreição popular do Maranhão no Período Regencial, desencadeada pela miséria sertaneja, tributação abusiva, recrutamento militar forçado e disputa política entre liberais (Bemtivis) e conservadores (Cabanos).',
        keyPoints: [
          'Raimundo Gomes ("Cara Preta"): vaqueiro piauiense que liderou o ataque à cadeia de Vila da Manga em dezembro de 1838.',
          'Manuel Francisco dos Anjos Ferreira ("Balaio"): artesão de cestos que deu nome ao movimento.',
          'Cosme Bento das Chagas ("Negro Cosme"): líder de mais de 3 mil escravizados aquilombados na Fazenda Lagoa Amarela.',
          'Repressão: o governo imperial nomeou Luís Alves de Lima e Silva (futuro Duque de Caxias), que venceu os rebeldes em 1841 usando anistia para dividir líderes livres e escravizados.',
        ],
      },
      {
        heading: '2. Ciclo do Algodão, Declínio e a "Atenas Brasileira"',
        body: 'Entre o final do século XVIII e meados do XIX, o algodão e o arroz impulsionaram uma rica elite literária e arquitetônica em São Luís e Alcântara, gerando o apogeu do patrimônio azulejar e intelectual.',
        keyPoints: [
          'Guerra de Secessão dos EUA (1861–1865) gerou breve pico de exportação algodoeira; com a recuperação americana e a Abolição (1888), a economia agroexportadora maranhense entrou em estagnação.',
          'Atenas Brasileira: apelido atribuído a São Luís no século XIX pela concentração de escritores e poetas como Gonçalves Dias, Odorico Mendes, Sotero dos Reis, Aluísio Azevedo e Graça Aranha.',
        ],
      },
      {
        heading: '3. República, Era Vargas e o Vitorinismo (1945–1964)',
        body: 'Na Primeira República predominou o coronelismo e as oligarquias regionais. Na Era Vargas, o Maranhão viveu forte centralização administrativa. Após 1945, consolidou-se a hegemonia política de Vitorino Freire.',
        codeBlock: `CRONOLOGIA POLÍTICA DO MARANHÃO (SÉC. XIX–XX)
1838–1841 → Revolta da Balaiada (Caxias pacifica e recebe título de Barão)
1888–1889 → Abolição e transição tardia para a República
1930–1945 → Interventorias da Era Vargas (destaque: Paulo Ramos)
1945–1964 → Vitorinismo (PSD / grupo de Vitorino Freire)
1951      → Greve de 1951 em São Luís (protesto popular contra fraude eleitoral)
1966+     → Ascensão de José Sarney e projetos de infraestrutura (Itaqui/EFC)`,
      },
      {
        heading: '4. Greve de 1951 e Maranhão Contemporâneo',
        body: 'Em 1951, a população de São Luís protagonizou uma greve geral histórica contra a posse considerada fraudulenta de Eugênio Barros (apoiado por Vitorino Freire), reforçando a consciência cívica na capital. Nas décadas seguintes, grandes projetos minerais e logísticos (Carajás, Alumar, Porto do Itaqui) transformaram o perfil econômico do estado.',
      },
    ],
    glossary: [
      { term: 'Bemtivis e Cabanos', definition: 'Partidos locais no Maranhão imperial: Bemtivis (liberais) e Cabanos (conservadores) disputavam o poder provincial na véspera da Balaiada.' },
      { term: 'Cosme Bento das Chagas', definition: 'Líder negro ex-escravizado que comandou o maior quilombo aliado à Balaiada e foi enforcado após o fim da revolta.' },
      { term: 'Atenas Brasileira', definition: 'Título cultural conferido a São Luís no século XIX pela efervescência literária e educacional (ex.: Gonçalves Dias).' },
      { term: 'Vitorinismo', definition: 'Correlação de forças políticas hegemonizada por Vitorino Freire entre 1945 e 1964 no Maranhão.' },
      { term: 'Greve de 1951', definition: 'Movimento popular de massa em São Luís contestando o resultado eleitoral para governador do Estado.' },
    ],
    concreteExample: {
      title: 'Questão Clássica — Diferença entre Cabanagem e Balaiada',
      scenario: 'A banca FCC apresenta um texto sobre a aliança entre vaqueiros, artesãos de cestos e quilombolas liderados por Negro Cosme durante a Regência.',
      resolution: 'Trata-se da BALAIADA (Maranhão, 1838–1841), reprimida pelo futuro Duque de Caxias. Não confunda com a Cabanagem (Grão-Pará, 1835–1840) nem com a Sabinada (Bahia).',
    },
    fgvTrap: 'FCC e IBFC adoram trocar os líderes: na Balaiada, os três grandes nomes são Raimundo Gomes (Cara Preta), Manuel Francisco (Balaio) e Cosme Bento (Negro Cosme). E a pacificação foi liderada por Luís Alves de Lima e Silva (Barão/Duque de Caxias).',
    activities: [
      {
        id: 'act-ma2-1',
        type: 'quiz',
        prompt: 'Qual militar imperial foi enviado ao Maranhão para reprimir a Revolta da Balaiada (1838–1841), recebendo posteriormente o título nobiliárquico relacionado ao município maranhense?',
        options: [
          'Duque de Caxias (Luís Alves de Lima e Silva).',
          'Marquês de Pombal.',
          'Almirante Tamandaré.',
          'General Osório.',
        ],
        correctIndex: 0,
        feedback: 'Exato! Luís Alves de Lima e Silva recebeu o título de Barão de Caxias após derrotar a Balaiada em Caxias/MA.',
      },
      {
        id: 'act-ma2-2',
        type: 'quiz',
        prompt: 'O episódio popular ocorrido em São Luís em 1951 contra a posse de Eugênio Barros ficou conhecido como:',
        options: ['Revolta da Chibata.', 'Greve de 1951.', 'Revolta de Beckman.', 'Sedição de Juazeiro.'],
        correctIndex: 1,
        feedback: 'Correto! A Greve de 1951 foi uma mobilização urbana marcante contra o Vitorinismo e alegações de fraude eleitoral.',
      },
    ],
  },
  {
    id: 'guide-ma-4',
    subjectId: 'historia_geo_ma',
    topicId: 'ma-4',
    editalCode: 'MA 4',
    title: 'Geografia Econômica, Logística e População do Maranhão',
    subtitle: 'Corredor de exportação Itaqui–Carajás, MATOPIBA, Imperatriz, Centro de Lançamento de Alcântara e energia limpa',
    readTimeMin: 14,
    tags: ['Porto do Itaqui', 'Ferrovia Carajás', 'MATOPIBA', 'Alcântara', 'MA'],
    sections: [
      {
        heading: '1. Complexo Portuário do Itaqui e Corredor Logístico Multimodal',
        body: 'O Maranhão ocupa posição geoestratégica no Arco Norte brasileiro, encurtando o tempo de navegação para Europa, América do Norte e Canal do Panamá em até 5 dias quando comparado a portos do Sudeste.',
        keyPoints: [
          'Porto do Itaqui (São Luís): porto público de águas profundas (variação de maré até 7 m, calado natural privilegiado), escoador de grãos, fertilizantes, combustíveis e celulose.',
          'Terminal Marítimo de Ponta da Madeira (Vale): um dos maiores exportadores de minério de ferro do planeta.',
          'Estrada de Ferro Carajás (EFC): liga Parauapebas (PA) a São Luís (MA) e também transporta passageiros e cargas gerais.',
          'Ferrovia Norte-Sul (FNS): conecta-se à EFC em Açailândia/MA, trazendo grãos do sul do MA, TO e GO para o Itaqui.',
        ],
      },
      {
        heading: '2. Fronteira Agrícola (MATOPIBA) e Polo Industrial de Imperatriz',
        body: 'O sul maranhense (especialmente Balsas e região dos Gerais de Balsas) é um dos polos mais dinâmicos de soja, milho e algodão do Brasil.',
        keyPoints: [
          'MATOPIBA: acrônimo formado por Maranhão, Tocantins, Piauí e Bahia — última grande fronteira agrícola do Cerrado brasileiro.',
          'Imperatriz: 2ª maior cidade do Maranhão, situada às margens do Rio Tocantins e da BR-010 (Belém-Brasília), forte polo comercial, universitário e de celulose (Suzano).',
          'Açailândia: entroncamento ferroviário e polo siderúrgico de ferro-gusa.',
        ],
      },
      {
        heading: '3. Centro de Lançamento de Alcântara (CLA) e Matriz Energética',
        body: 'Localizado a cerca de 2°18′ ao sul da Linha do Equador, o CLA oferece vantagem física mundial única para lançamento de foguetes:',
        codeBlock: `POR QUE ALCÂNTARA É ESTRATÉGICO?
• Proximidade da Linha do Equador → maior velocidade de rotação da Terra
• Economia estimada de ~25% a 30% de combustível por lançamento
• Ampla área oceânica a leste e norte (segurança contra queda de estágios)
• Baixa densidade demográfica e clima estável sem furacões/terremotos`,
        keyPoints: [
          'Energia Eólica: o litoral leste (Paulino Neves, Barreirinhas e Tutóia — Complexo Delta) tornou-se referência nacional em energia eólica pelos ventos alísios constantes.',
          'Gás Natural: produção onshore relevante na Bacia do Parnaíba (ex.: Santo Antônio dos Lopes — Eneva).',
        ],
      },
      {
        heading: '4. Demografia e Desafios Socioeconômicos (IBGE)',
        body: 'Segundo o Censo 2022 do IBGE, o Maranhão tem cerca de 6,77 milhões de habitantes distribuídos em 217 municípios. A Região Metropolitana da Grande São Luís concentra grande parcela do PIB de serviços e comércio, coexistindo com desafios históricos de saneamento e IDHM que demandam políticas públicas estaduais integradas.',
      },
    ],
    glossary: [
      { term: 'Arco Norte', definition: 'Conjunto de portos e hidrovias situados acima do paralelo 16°S (como Itaqui/MA, Barcarena/PA e Santarém/PA) voltados à exportação agrícola e mineral.' },
      { term: 'MATOPIBA', definition: 'Região de expansão agropecuária no Cerrado que abrange áreas de MA, TO, PI e BA (no MA, destaque para Balsas).' },
      { term: 'EFC (Estrada de Ferro Carajás)', definition: 'Ferrovia de 892 km que escoa minério de ferro do Pará até o Terminal de Ponta da Madeira em São Luís.' },
      { term: 'CLA (Alcântara)', definition: 'Centro de Lançamento de Alcântara, base espacial brasileira com economia de combustível por estar próxima ao Equador.' },
      { term: 'Ventos Alísios', definition: 'Ventos constantes que sopram no litoral maranhense, viabilizando parques eólicos de alto fator de capacidade em Paulino Neves e região.' },
    ],
    concreteExample: {
      title: 'Logística Integrada — Como a Soja de Balsas Chega ao Porto',
      scenario: 'Um produtor de soja em Balsas (sul do MA) precisa exportar sua safra para a Ásia e Europa com menor custo.',
      resolution: 'A carga segue por rodovia até o pátio multimodal da Ferrovia Norte-Sul / EFC (em Porto Franco ou Açailândia) e percorre os trilhos até o Terminal de Grãos (Tegram) no Porto do Itaqui, em São Luís.',
    },
    fgvTrap: 'FCC costuma trocar o porto público (Itaqui) pelo terminal privado da Vale (Ponta da Madeira), e esquecer que a cidade de Balsas fica no Cerrado (sul do MA) — nunca na Floresta Amazônica!',
    activities: [
      {
        id: 'act-ma4-1',
        type: 'quiz',
        prompt: 'A principal vantagem física do Centro de Lançamento de Alcântara (MA) para o lançamento de veículos espaciais decorre de sua:',
        options: [
          'altitude superior a 2.500 metros acima do nível do mar.',
          'proximidade com a Linha do Equador, aproveitando a rotação da Terra.',
          'localização no extremo sul do continente americano.',
          'proximidade imediata da Serra dos Carajás.',
        ],
        correctIndex: 1,
        feedback: 'Exato! A cerca de 2° ao sul do Equador, Alcântara economiza até 30% de propelente graças à maior velocidade tangencial da Terra.',
      },
      {
        id: 'act-ma4-2',
        type: 'quiz',
        prompt: 'Qual município maranhense é o principal polo produtor de grãos (soja/milho) integrante da fronteira agrícola do MATOPIBA?',
        options: ['Barreirinhas.', 'Balsas.', 'Pinheiro.', 'Alcântara.'],
        correctIndex: 1,
        feedback: 'Correto! Balsas lidera o agronegócio do Cerrado maranhense no sul do Estado.',
      },
    ],
  },

  // ==================== CONHECIMENTOS BANCÁRIOS (cb-2, cb-3, cb-4) ====================
  {
    id: 'guide-cb-2',
    subjectId: 'conhecimentos_bancarios',
    topicId: 'cb-2',
    editalCode: 'CB 2',
    title: 'Política Monetária, Taxa Selic, COPOM e Produtos Bancários',
    subtitle: 'Compulsório, redesconto, open market, CDB/RDB, LCI/LCA, Poupança, Pix e Open Finance',
    readTimeMin: 15,
    tags: ['Selic', 'COPOM', 'Política Monetária', 'Pix', 'Open Finance'],
    sections: [
      {
        heading: '1. Os 3 Instrumentos Clássicos de Política Monetária',
        body: 'Para controlar a inflação (Regime de Metas — meta fixada pelo CMN e perseguida pelo Banco Central), o BCB regula a liquidez (quantidade de moeda em circulação) usando três ferramentas clássicas:',
        codeBlock: `INSTRUMENTO       | PARA CONTER INFLAÇÃO (CONTRACIONISTA) | PARA AQUECER ECONOMIA (EXPANSIONISTA)
------------------+---------------------------------------+--------------------------------------
Dep. Compulsório  | ELEVA a alíquota (retém + dinheiro)   | REDUZ a alíquota (libera crédito)
Redesconto        | ELEVA a taxa p/ bancos                | REDUZ a taxa p/ bancos
Open Market       | VENDE títulos públicos (tira R$)      | COMPRA títulos públicos (injeta R$)`,
        callout: 'O Open Market (mercado aberto) é o instrumento mais ÁGIL e utilizado no dia a dia pelo Banco Central para manter a Selic Over próxima da meta definida pelo COPOM.',
      },
      {
        heading: '2. COPOM, Taxa Selic Meta vs. Selic Over e CDI',
        body: 'O Comitê de Política Monetária (COPOM), formado pela Diretoria Colegiada e Presidente do BCB, reúne-se 8 vezes ao ano (a cada ~45 dias) para definir a Taxa Selic Meta.',
        keyPoints: [
          'Selic Meta: taxa de referência anunciada pelo COPOM.',
          'Selic Over (efetiva): média ponderada das operações compromissadas de 1 dia lastreadas em títulos públicos federais.',
          'CDI / DI: taxa das operações interbancárias lastreadas em títulos privados (costuma ficar cerca de 0,10 p.p. abaixo da Selic).',
        ],
      },
      {
        heading: '3. Produtos de Captação Bancária (Renda Fixa)',
        body: 'Bancos captam recursos junto a clientes para financiar operações de crédito:',
        keyPoints: [
          'CDB (Certificado de Depósito Bancário): nominativo, pode ser transferido/negociado; paga IR regressivo (22,5% a 15%); coberto pelo FGC.',
          'RDB (Recibo de Depósito Bancário): inegociável e intransferível; paga IR regressivo; coberto pelo FGC.',
          'LCI e LCA (Letras de Crédito Imobiliário / Agronegócio): ISENTAS de IR para pessoa física; cobertas pelo FGC; possuem prazo mínimo de carência.',
          'Poupança: isenta de IR para PF e coberta pelo FGC; se Selic > 8,5% a.a., rende 0,5% a.m. + TR; se Selic ≤ 8,5% a.a., rende 70% da Selic + TR.',
        ],
      },
      {
        heading: '4. Pix e Open Finance (Inovação do Banco Central)',
        body: 'O Pix é o arranjo de pagamentos instantâneos criado e gerido pelo BCB (operação 24/7, liquidação em segundos, gratuito para pessoas físicas na maioria dos casos). O Open Finance permite ao cliente compartilhar, mediante consentimento expresso e revogável, seus dados cadastrais e financeiros entre instituições autorizadas pelo BCB para obter crédito e serviços mais baratos.',
      },
    ],
    glossary: [
      { term: 'Open Market', definition: 'Compra e venda de títulos públicos pelo BCB para controlar diariamente a liquidez da economia.' },
      { term: 'Depósito Compulsório', definition: 'Parcela dos depósitos dos clientes que os bancos são obrigados a recolher junto ao Banco Central.' },
      { term: 'LCI / LCA', definition: 'Títulos emitidos por bancos lastreados em crédito imobiliário ou do agronegócio, isentos de IR para pessoa física.' },
      { term: 'Pix', definition: 'Sistema de pagamentos instantâneos do BCB disponível 24h por dia, todos os dias do ano, com liquidação em segundos.' },
      { term: 'Open Finance', definition: 'Ecossistema padronizado e seguro de compartilhamento de dados financeiros controlado pelo próprio cliente (consentimento LGPD).' },
    ],
    concreteExample: {
      title: 'Regra de Rentabilidade da Poupança',
      scenario: 'O COPOM elevou a taxa Selic para 11,75% ao ano. Qual regra remunera a caderneta de poupança?',
      resolution: 'Como a Selic está ACIMA de 8,5% a.a., vale a regra antiga: 0,5% ao mês + Taxa Referencial (TR). Se caísse para 8,0% a.a., passaria a render 70% de 8,0% (= 5,6% a.a.) + TR.',
    },
    fgvTrap: 'Cesgranrio e FGV trocam quem fixa a meta de inflação (CMN!) com quem persegue a meta ajustando a Selic (COPOM/BCB!). Lembre também que o RDB é INTRANSFERÍVEL, enquanto o CDB é negociável.',
    activities: [
      {
        id: 'act-cb2-1',
        type: 'quiz',
        prompt: 'Quando o Banco Central deseja adotar uma política monetária CONTRACIONISTA (retirar moeda da economia para frear a inflação), ele deve:',
        options: [
          'Reduzir o depósito compulsório e comprar títulos públicos.',
          'Aumentar o depósito compulsório e vender títulos públicos no open market.',
          'Reduzir a taxa de redesconto e ampliar o prazo de financiamento.',
          'Autorizar redução livre da reserva bancária obrigatória.',
        ],
        correctIndex: 1,
        feedback: 'Perfeito! Aumentar o compulsório retém dinheiro dos bancos e vender títulos públicos recolhe liquidez do mercado.',
      },
      {
        id: 'act-cb2-2',
        type: 'quiz',
        prompt: 'Entre os produtos bancários abaixo, qual é simultaneamente intransferível e sujeito ao Imposto de Renda para pessoa física?',
        options: ['LCI.', 'LCA.', 'RDB.', 'Poupança.'],
        correctIndex: 2,
        feedback: 'Exato! O RDB (Recibo de Depósito Bancário) é intransferível/inegociável e sofre incidência da tabela regressiva de IR.',
      },
    ],
  },
  {
    id: 'guide-cb-3',
    subjectId: 'conhecimentos_bancarios',
    topicId: 'cb-3',
    editalCode: 'CB 3',
    title: 'Garantias do SFN, FGC, Mercado de Capitais e Câmbio',
    subtitle: 'Aval vs. Fiança, Penhor, Hipoteca, Alienação Fiduciária, ações/debêntures na B3 e taxa de câmbio',
    readTimeMin: 15,
    tags: ['Garantias', 'FGC', 'Mercado de Capitais', 'Câmbio'],
    sections: [
      {
        heading: '1. Garantias Pessoais (Fidejussórias): Aval vs. Fiança',
        body: 'As garantias dividem-se em pessoais (baseadas no patrimônio geral de um terceiro) e reais (vinculadas a um bem específico). O duelo mais clássico de provas bancárias é Aval × Fiança:',
        codeBlock: `CRITÉRIO                 | AVAL                          | FIANÇA
-------------------------+-------------------------------+-----------------------------
Natureza jurídica        | Cambial (títulos de crédito)  | Contratual (contratos gerais)
Outorga conjugal         | Em regra necessária (art.1647)| Necessária (exc. separ. abs.)
Benefício de ordem       | NÃO existe (solidariedade)    | SIM (salvo renúncia expressa)
Autonomia                | Autônomo (independente)       | Acessório (segue o contrato)`,
        callout: 'No Aval, o credor pode cobrar diretamente do avalista sem precisar acionar antes o devedor principal (não há benefício de ordem).',
      },
      {
        heading: '2. Garantias Reais: Penhor, Hipoteca e Alienação Fiduciária',
        body: 'Nas garantias reais, um bem determinado garante o pagamento da dívida com direito de preferência:',
        keyPoints: [
          'Penhor: recai sobre bem MÓVEL (em regra, há transferência da posse ao credor — ex.: joias na Caixa).',
          'Hipoteca: recai sobre bem IMÓVEL (além de navios e aeronaves); a propriedade e a posse permanecem com o devedor.',
          'Alienação Fiduciária: o devedor transfere a PROPRIEDADE resolúvel ao banco (credor fiduciário) e fica apenas com a posse direta até quitar a dívida (muito usada em veículos e imóveis por permitir retomada extrajudicial mais ágil).',
        ],
      },
      {
        heading: '3. Fundo Garantidor de Créditos (FGC) e Mercado de Capitais',
        body: 'O FGC é entidade privada sem fins lucrativos que protege depositantes e investidores em caso de intervenção ou liquidação extrajudicial da instituição financeira:',
        keyPoints: [
          'Limite ordinário do FGC: até R$ 250.000 por CPF/CNPJ e por conglomerado financeiro (com teto global de R$ 1 milhão a cada período de 4 anos).',
          'Produtos cobertos: conta corrente, poupança, CDB, RDB, LCI, LCA, LC. NÃO cobre: fundos de investimento, ações, debêntures, Tesouro Direto e previdência privada.',
          'Mercado de Capitais (B3 / CVM): ações Ordinárias (ON — dão direito a voto) e Preferenciais (PN — preferência no recebimento de dividendos); debêntures são títulos de dívida de médio/longo prazo emitidos por sociedades anônimas não financeiras.',
        ],
      },
      {
        heading: '4. Mercado de Câmbio e Taxa PTAX',
        body: 'No Brasil vigora o regime de câmbio FLUTUANTE (sujo, pois o BCB pode intervir via swaps ou venda de reservas para conter volatilidade excessiva). A taxa PTAX é a média aritmética das cotações de dólar apuradas pelo Banco Central em janelas diárias, servindo de referência oficial para contratos e derivativos.',
      },
    ],
    glossary: [
      { term: 'Aval', definition: 'Garantia pessoal típica de títulos de crédito (cheque, nota promissória, letra de câmbio); é autônomo e solidário.' },
      { term: 'Alienação Fiduciária', definition: 'Modalidade em que a propriedade resolúvel do bem fica com o banco até a quitação integral do financiamento.' },
      { term: 'FGC', definition: 'Fundo Garantidor de Créditos — garante até R$ 250 mil por CPF/conglomerado (teto de R$ 1 milhão em 4 anos).' },
      { term: 'Debênture', definition: 'Título de dívida emitido por empresas S.A. não financeiras para captar recursos de longo prazo (não tem FGC).' },
      { term: 'PTAX', definition: 'Taxa de referência do dólar comercial divulgada diariamente pelo Banco Central do Brasil.' },
    ],
    concreteExample: {
      title: 'Cálculo de Cobertura do FGC',
      scenario: 'Uma investidora possui R$ 200.000 em CDB no Banco X e R$ 150.000 em LCI no mesmo conglomerado financeiro do Banco X. O banco entra em liquidação.',
      resolution: 'Como o limite de R$ 250.000 é por CPF E por conglomerado financeiro, ela receberá apenas R$ 250.000 do FGC (o excedente de R$ 100.000 entra na fila da massa liquidanda).',
    },
    fgvTrap: 'Cuidado: Tesouro Direto, Fundos de Investimento e Debêntures NÃO têm cobertura do FGC! E em conta conjunta, o limite de R$ 250 mil é dividido entre os titulares (e não multiplicado).',
    activities: [
      {
        id: 'act-cb3-1',
        type: 'quiz',
        prompt: 'Na modalidade de garantia em que o financiamento transfere a propriedade resolúvel do imóvel ou veículo ao banco, mantendo o devedor apenas na posse direta até a quitação, temos:',
        options: ['Penhor mercantil.', 'Hipoteca.', 'Alienação fiduciária.', 'Fiança bancária.'],
        correctIndex: 2,
        feedback: 'Exato! Na alienação fiduciária há desdobramento da posse e transferência da propriedade resolúvel ao credor fiduciário.',
      },
      {
        id: 'act-cb3-2',
        type: 'quiz',
        prompt: 'Qual aplicação abaixo NÃO conta com a proteção do Fundo Garantidor de Créditos (FGC)?',
        options: ['CDB.', 'LCI.', 'Caderneta de Poupança.', 'Debênture corporativa.'],
        correctIndex: 3,
        feedback: 'Correto! Debêntures são títulos de crédito corporativo emitidos por S.A. não financeiras e não possuem cobertura do FGC.',
      },
    ],
  },
  {
    id: 'guide-cb-4',
    subjectId: 'conhecimentos_bancarios',
    topicId: 'cb-4',
    editalCode: 'CB 4',
    title: 'Prevenção à Lavagem de Dinheiro (Lei nº 9.613/98), COAF e Sigilo Bancário (LC nº 105/01)',
    subtitle: 'As 3 fases da lavagem (Colocação, Ocultação e Integração), deveres de compliance/KYC e quebras legais de sigilo',
    readTimeMin: 14,
    tags: ['Lavagem de Dinheiro', 'COAF', 'Sigilo Bancário', 'LC 105/2001'],
    sections: [
      {
        heading: '1. O Crime de Lavagem de Dinheiro (Lei nº 9.613/1998 alterada pela Lei 12.683/12)',
        body: 'Consiste em ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes, direta ou indiretamente, de infração penal (crime OU contravenção penal — não existe mais rol taxativo de crimes antecedentes!).',
        codeBlock: `AS 3 FASES DA LAVAGEM DE DINHEIRO (COI)
1. COLOCAÇÃO (Placement)   → Inserção do dinheiro ilícito no sistema financeiro
                             (ex.: depósitos fracionados / smurfing).
2. OCULTAÇÃO (Layering)    → Camadas complexas de transferências/offshores para
                             quebrar o rastro contábil da origem.
3. INTEGRAÇÃO (Integration)→ Retorno do recurso à economia formal com aparência
                             lícita (compra de imóveis, empresas, obras de arte).`,
      },
      {
        heading: '2. Deveres de Compliance, KYC e Comunicação ao COAF',
        body: 'Bancos, corretoras, seguradoras, joalherias, imobiliárias e outros setores obrigados devem adotar controles internos rigorosos (Conheça Seu Cliente — KYC):',
        keyPoints: [
          'Identificar e manter cadastro atualizado de clientes e beneficiários finais (guarda de registros por no mínimo 5 anos).',
          'Atenção redobrada a Pessoas Expostas Politicamente (PEPs — titulares de cargos públicos relevantes nos últimos 5 anos e familiares/estreitos colaboradores).',
          'Comunicação ao COAF (Unidade de Inteligência Financeira): em até 24 horas da ocorrência de operação suspeita ou em espécie ≥ R$ 50.000,00 (regra BCB), SEM dar ciência ao cliente!',
        ],
      },
      {
        heading: '3. O COAF (Conselho de Controle de Atividades Financeiras)',
        body: 'O COAF é a Unidade de Inteligência Financeira (UIF) do Brasil, vinculada administrativamente ao Banco Central (com autonomia técnica e operacional). Ele recebe, examina e identifica ocorrências suspeitas de atividades ilícitas e envia Relatórios de Inteligência Financeira (RIF) às autoridades competentes (MP, PF, Receita), mas NÃO investiga, NÃO bloqueia contas e NÃO aplica pena criminal.',
      },
      {
        heading: '4. Sigilo Bancário (Lei Complementar nº 105/2001)',
        body: 'As instituições financeiras devem conservar sigilo em suas operações ativas, passivas e serviços prestados. Contudo, o sigilo NÃO é absoluto:',
        keyPoints: [
          'NÃO constitui quebra de sigilo: troca de informações entre instituições para fins cadastrais, fornecimento de informações ao BCB/CVM no poder de fiscalização, comunicação ao COAF e informações à Receita Federal em procedimento fiscal regularmente instaurado (STF validou a LC 105/01).',
          'CPI federal ou estadual (não municipal!) pode quebrar sigilo bancário por ato fundamentado da maioria absoluta.',
          'Crime de quebra ilegal de sigilo: reclusão de 1 a 4 anos e multa.',
        ],
      },
    ],
    glossary: [
      { term: 'Smurfing', definition: 'Técnica da fase de Colocação que consiste em fracionar grandes valores em espécie em vários pequenos depósitos abaixo do limite de alerta.' },
      { term: 'KYC (Know Your Customer)', definition: 'Conjunto de procedimentos de identificação e qualificação do cliente e da origem lícita de seus recursos.' },
      { term: 'PEP', definition: 'Pessoa Exposta Politicamente: quem ocupa ou ocupou nos últimos 5 anos cargo/função pública relevante.' },
      { term: 'RIF', definition: 'Relatório de Inteligência Financeira emitido pelo COAF para subsidiar investigações do MP e da Polícia.' },
      { term: 'COAF', definition: 'Unidade de Inteligência Financeira (UIF) vinculada administrativamente ao BCB — não possui poder de polícia criminal.' },
    ],
    concreteExample: {
      title: 'Identificando a Fase da Lavagem em Prova',
      scenario: 'Um esquema compra fazendas, restaurantes e obras de arte superfaturadas utilizando recursos que já passaram por diversas empresas de fachada no exterior.',
      resolution: 'Essa etapa final, em que o dinheiro reingressa na economia com aparência lícita, denomina-se INTEGRAÇÃO.',
    },
    fgvTrap: 'Atenção dupla! (1) O COAF NÃO faz busca e apreensão nem prende ninguém — ele apenas produz inteligência financeira (RIF); (2) ao comunicar uma operação suspeita ao COAF, o banco está PROIBIDO de avisar o cliente!',
    activities: [
      {
        id: 'act-cb4-1',
        type: 'quiz',
        prompt: 'No ciclo de lavagem de dinheiro, a realização de sucessivas transferências eletrônicas entre contas de empresas offshore visando apagar o rastro de origem do recurso caracteriza a fase de:',
        options: ['Colocação.', 'Ocultação (ou Estratificação).', 'Integração.', 'Conversão fiscal.'],
        correctIndex: 1,
        feedback: 'Correto! Criar camadas de transações para dificultar o rastreamento da origem ilícita é a fase de Ocultação (Layering).',
      },
      {
        id: 'act-cb4-2',
        type: 'quiz',
        prompt: 'Segundo a Lei nº 9.613/1998, ao comunicar uma operação suspeita ao COAF, a instituição financeira deve:',
        options: [
          'Notificar formalmente o cliente com prazo de 10 dias para defesa prévia.',
          'Manter sigilo absoluto e não dar ciência do fato às pessoas envolvidas.',
          'Bloquear permanentemente a conta por iniciativa própria.',
          'Aguardar autorização prévia do Supremo Tribunal Federal.',
        ],
        correctIndex: 1,
        feedback: 'Exato! Art. 11, II da Lei 9.613/98: a comunicação deve ser feita em sigilo, sem dar ciência ao cliente.',
      },
    ],
  },

  // ==================== PENAL / CIVIL / PROCESSUAL (pcp-3 e pcp-4) ====================
  {
    id: 'guide-pcp-3',
    subjectId: 'penal_processual',
    topicId: 'pcp-3',
    editalCode: 'CPC 1',
    title: 'Processo Civil (CPC/2015): Normas Fundamentais, Atos, Prazos e Nulidades',
    subtitle: 'Jurisdição, ação, litisconsórcio, contagem em dias úteis, citação/intimação eletrônica e teoria das nulidades',
    readTimeMin: 15,
    tags: ['CPC/2015', 'Prazos', 'Citação', 'Intimação', 'TJ-MA'],
    sections: [
      {
        heading: '1. Normas Fundamentais e Princípios do CPC/2015 (Arts. 1º–12)',
        body: 'O CPC/2015 constitucionalizou o processo civil, priorizando solução consensual, cooperação entre os sujeitos e decisão de mérito em tempo razoável:',
        keyPoints: [
          'Inércia da jurisdição (art. 2º): o processo começa por iniciativa da parte, mas desenvolve-se por impulso oficial.',
          'Primazia da decisão de mérito (art. 4º e 6º): sempre que possível, o juiz deve sanar vícios formais antes de extinguir o processo sem julgar o pedido.',
          'Boa-fé objetiva e cooperação (arts. 5º–6º) + proibição da decisão-surpresa (art. 10 — o juiz não pode decidir com base em fundamento sem ouvir as partes antes).',
        ],
      },
      {
        heading: '2. Competência e Litisconsórcio',
        body: 'A competência absoluta (matéria, pessoa, função) pode ser reconhecida de ofício e não pode ser modificada pelas partes. A relativa (valor e território) prorroga-se se não alegada em preliminar de contestação. No litisconsórcio (pluralidade de partes no mesmo polo):',
        keyPoints: [
          'Necessário: imposto por lei ou natureza da relação jurídica (ex.: ação de anulação de casamento).',
          'Facultativo: por conveniência/conexão, podendo ser limitado pelo juiz em caso de prejuízo à defesa ou rapidez.',
          'Unitário: o juiz deve decidir o mérito de modo IDÊNTICO para todos os litisconsortes; Simples: pode decidir de forma diferente.',
        ],
      },
      {
        heading: '3. Prazos Processuais (Art. 219) e Ordem Cronológica',
        body: 'Regra de ouro em concursos de tribunais (TJ-MA / MP-MA): no CPC/2015, os prazos processuais são contados EXCLUSIVAMENTE em DIAS ÚTEIS, excluindo o dia do começo e incluindo o dia do vencimento (art. 224).',
        codeBlock: `CONTAGEM DE PRAZOS NO CPC/2015
• Apenas DIAS ÚTEIS (art. 219) — não inclui fins de semana nem feriados.
• Regra de inclusão/exclusão: EXCLUI o dia do início e INCLUI o do vencimento.
• Fazenda Pública, MP e Defensoria: prazo em DOBRO para manifestações (salvo prazo próprio).
• Recesso forense (20/dez a 20/jan): suspensão de prazos (art. 220).`,
      },
      {
        heading: '4. Citação, Intimação e Nulidades (Instrumentalidade das Formas)',
        body: 'Citação (art. 238) é o ato pelo qual o réu é convocado para integrar a relação processual (requisito de validade — salvo comparecimento espontâneo!). Intimação (art. 269) dá ciência dos atos e termos do processo às partes e procuradores. Na Lei 14.195/2021, a citação é preferencialmente por meio eletrônico (Domicílio Judicial Eletrônico). Nas nulidades, aplica-se a instrumentalidade das formas (art. 277): mesmo praticado de modo diverso, o ato vale se atingir sua finalidade sem prejuízo (pas de nullité sans grief).',
      },
    ],
    glossary: [
      { term: 'Decisão-Surpresa', definition: 'Decisão baseada em fundamento não submetido previamente ao contraditório das partes — vedada pelo art. 10 do CPC.' },
      { term: 'Litisconsórcio Unitário', definition: 'Ocorre quando a decisão de mérito deve ser obrigatoriamente uniforme para todos os litisconsortes.' },
      { term: 'Citação', definition: 'Ato de convocação do réu, executado ou interessado para integrar a relação processual.' },
      { term: 'Intimação', definition: 'Ato de comunicação processual para ciência de decisões, despachos e prazos.' },
      { term: 'Instrumentalidade das Formas', definition: 'Regra que aproveita atos com vício formal sempre que cumpram sua finalidade sem causar prejuízo.' },
    ],
    concreteExample: {
      title: 'Contagem de Prazo em Dias Úteis (TJ-MA)',
      scenario: 'Uma intimação de prazo de 5 dias úteis (Embargos de Declaração) é disponibilizada na quinta-feira e publicada na sexta-feira (ambos dias úteis).',
      resolution: 'O dia do começo (sexta-feira) é excluído. A contagem inicia no próximo dia útil (segunda-feira = dia 1), terça (dia 2), quarta (dia 3), quinta (dia 4) e vence na sexta-feira seguinte (dia 5).',
    },
    fgvTrap: 'Cuidado: não confunda CPC (prazos em DIAS ÚTEIS!) com CPP (no Processo Penal, os prazos continuam sendo contados em DIAS CORRIDOS!).',
    activities: [
      {
        id: 'act-pcp3-1',
        type: 'quiz',
        prompt: 'No Código de Processo Civil (Lei nº 13.105/2015), na contagem de prazos processuais em dias estabelecidos por lei ou pelo juiz:',
        options: [
          'Computam-se apenas os dias úteis.',
          'Computam-se todos os dias corridos, inclusive domingos.',
          'Inclui-se o dia do começo e exclui-se o dia do vencimento.',
          'Os prazos da Fazenda Pública correm em quádruplo para contestar.',
        ],
        correctIndex: 0,
        feedback: 'Exato! Art. 219 do CPC/2015: computam-se somente os dias úteis, excluindo o dia do começo e incluindo o do vencimento.',
      },
      {
        id: 'act-pcp3-2',
        type: 'quiz',
        prompt: 'A falta de citação do réu é suprida automaticamente quando:',
        options: [
          'O oficial de justiça certifica o endereço antigo.',
          'O réu comparece espontaneamente aos autos.',
          'O autor solicita prazo adicional.',
          'Transcorrem 30 dias do protocolo.',
        ],
        correctIndex: 1,
        feedback: 'Correto! Art. 239, § 1º do CPC: o comparecimento espontâneo do réu supre a falta ou a nulidade da citação.',
      },
    ],
  },
  {
    id: 'guide-pcp-4',
    subjectId: 'penal_processual',
    topicId: 'pcp-4',
    editalCode: 'CPC/CPP',
    title: 'Recursos Cíveis, Tutelas Provisórias e Inquérito Policial (CPP)',
    subtitle: 'Apelação, agravo de instrumento, embargos de declaração, tutelas de urgência/evidência e características do inquérito',
    readTimeMin: 16,
    tags: ['Recursos CPC', 'Tutelas Provisórias', 'Inquérito Policial', 'CPP'],
    sections: [
      {
        heading: '1. Principais Recursos Cíveis (CPC/2015)',
        body: 'No CPC/2015, quase todos os recursos têm prazo unificado de 15 dias úteis — a exceção clássica de prova são os Embargos de Declaração (5 dias úteis!):',
        codeBlock: `RECURSO                 | DECISÃO ALVO                      | PRAZO (ÚTEIS)
------------------------+-----------------------------------+--------------
Apelação                | Sentença (encerra 1º grau)        | 15 dias
Agravo de Instrumento   | Interlocutórias do rol art. 1.015 | 15 dias
Embargos de Declaração  | Obscuridade, contradição, omissão | 5 dias
Recurso Especial (STJ)  | Violação a lei federal            | 15 dias
Recurso Extraordinário  | Violação à Constituição Federal   | 15 dias`,
        callout: 'Os Embargos de Declaração interrompem o prazo para a interposição de outro recurso por ambas as partes (art. 1.026 CPC).',
      },
      {
        heading: '2. Tutelas Provisórias (Arts. 294–311 do CPC)',
        body: 'Permitem antecipar ou assegurar a efetividade do direito antes da sentença final:',
        keyPoints: [
          'Tutela de Urgência (Antecipada ou Cautelar): exige dois requisitos cumulativos — probabilidade do direito (fumus boni iuris) + perigo de dano ou risco ao resultado útil do processo (periculum in mora).',
          'Tutela de Evidência: dispensa comprovação de perigo de dano! Concede-se quando o direito é patente (ex.: abuso do direito de defesa, tese vinculante em recurso repetitivo ou prova documental sem oposição idônea).',
        ],
      },
      {
        heading: '3. Inquérito Policial (CPP): Características Fundamentais',
        body: 'O Inquérito Policial (IP) é procedimento administrativo presidido pela autoridade policial para colher elementos de informação sobre autoria e materialidade da infração penal. Mnêmônico clássico: D-I-S-E-I-O:',
        keyPoints: [
          'Dispensável: o MP pode oferecer denúncia diretamente se já possuir elementos suficientes.',
          'Inquisitorial: não há contraditório pleno nem ampla defesa obrigatória (Súmula Vinculante 14 garante ao advogado acesso apenas às provas já documentadas).',
          'Sigiloso (art. 20), Escrito (art. 9º), Oficial (órgão do Estado) e Oficioso (iniciado de ofício nos crimes de ação pública incondicionada).',
          'Indisponível (art. 17): a autoridade policial NÃO PODE mandar arquivar autos de inquérito!',
        ],
      },
      {
        heading: '4. Provas no Processo Penal',
        body: 'O juiz forma sua convicção pela livre apreciação da prova produzida em contraditório judicial, não podendo fundamentar decisão exclusivamente nos elementos informativos colhidos na investigação (art. 155 CPP), ressalvadas provas cautelares, não repetíveis e antecipadas. Provas obtidas por meios ilícitos são inadmissíveis (art. 157 CPP) e devem ser desentranhadas.',
      },
    ],
    glossary: [
      { term: 'Embargos de Declaração', definition: 'Recurso de 5 dias úteis para sanar omissão, contradição, obscuridade ou erro material na decisão.' },
      { term: 'Tutela de Evidência', definition: 'Tutela provisória que dispensa demonstração de perigo de dano ou urgência quando o direito da parte está fortemente demonstrado.' },
      { term: 'Indisponibilidade do IP', definition: 'Regra do art. 17 do CPP que proíbe o delegado de polícia de arquivar o inquérito policial.' },
      { term: 'Súmula Vinculante 14', definition: 'Assegura ao defensor amplo acesso aos elementos de prova já documentados no inquérito policial (não às diligências em curso).' },
      { term: 'Prova Não Repetível', definition: 'Prova que pode desaparecer com o tempo (ex.: exame de corpo de delito), admitida para fundamentar sentença mesmo feita no IP.' },
    ],
    concreteExample: {
      title: 'Arquivamento do Inquérito Policial',
      scenario: 'Após encerrar as diligências, o delegado conclui que não houve crime e arquiva diretamente os autos do inquérito na própria delegacia.',
      resolution: 'Ato ILEGAL! Pelo art. 17 do CPP, o inquérito é indisponível: a autoridade policial jamais pode arquivar os autos (deve relatá-los e encaminhar ao MP/Juiz conforme rito legal).',
    },
    fgvTrap: 'Não caia na pegadinha: na Tutela de EVIDÊNCIA não há exigência de urgência/perigo de dano! E os Embargos de Declaração têm prazo de 5 dias úteis (os demais recursos cíveis principais têm 15 dias úteis).',
    activities: [
      {
        id: 'act-pcp4-1',
        type: 'quiz',
        prompt: 'Qual recurso cível possui prazo de 5 dias úteis e interrompe o prazo para outros recursos?',
        options: ['Apelação.', 'Agravo de instrumento.', 'Embargos de declaração.', 'Recurso ordinário.'],
        correctIndex: 2,
        feedback: 'Exato! Os Embargos de Declaração (art. 1.023 CPC) têm prazo de 5 dias úteis e interrompem o prazo para os demais recursos.',
      },
      {
        id: 'act-pcp4-2',
        type: 'quiz',
        prompt: 'Nos termos do Código de Processo Penal, a característica do inquérito policial que impede o delegado de arquivar os autos denomina-se:',
        options: ['Contraditório diferido.', 'Indisponibilidade.', 'Jurisdicionalidade.', 'Obrigatoriedade recursal.'],
        correctIndex: 1,
        feedback: 'Correto! Art. 17 do CPP: o inquérito policial é indisponível pela autoridade policial.',
      },
    ],
  },

  // ==================== CONTROLE EXTERNO E CONTABILIDADE (ce-2 e ce-3) ====================
  {
    id: 'guide-ce-2',
    subjectId: 'controle_externo',
    topicId: 'ce-2',
    editalCode: 'CE 2',
    title: 'Contabilidade Geral & Aplicada ao Setor Público (MCASP / CASP)',
    subtitle: 'Equação patrimonial, PCASP, VPA vs. VPD, regimes orçamentário vs. patrimonial e os 4 Balanços Públicos',
    readTimeMin: 16,
    tags: ['CASP', 'MCASP', 'PCASP', 'VPA', 'VPD', 'TCE-MA'],
    sections: [
      {
        heading: '1. Equação Fundamental Patrimonial e Naturezas de Informação',
        body: 'Tanto na contabilidade geral quanto na pública vigora a equação patrimonial: ATIVO − PASSIVO = PATRIMÔNIO LÍQUIDO (Situação Líquida). No setor público (PCASP), as contas dividem-se em 8 classes segundo 3 naturezas de informação:',
        codeBlock: `NATUREZA          | CLASSES DO PCASP
------------------+----------------------------------------------------
Patrimonial       | 1 Ativo  •  2 Passivo/PL  •  3 VPD  •  4 VPA
Orçamentária      | 5 Controle Aprovação      •  6 Controle Execução
De Controle       | 7 Controles Devedores     •  8 Controles Credores`,
        keyPoints: [
          'VPA (Variação Patrimonial Aumentativa): aumenta o Patrimônio Líquido (ex.: receita tributária auferida pelo fato gerador, valorização de ativo).',
          'VPD (Variação Patrimonial Diminutiva): reduz o Patrimônio Líquido (ex.: depreciação, folha de salários por competência, perda de estoque).',
        ],
      },
      {
        heading: '2. Regime Orçamentário (Lei 4.320/64) vs. Regime Patrimonial (MCASP)',
        body: 'A distinção mais cobrada pelo Cebraspe (TCE-MA) e FGV:',
        keyPoints: [
          'Enfoque Orçamentário (art. 35 Lei 4.320/64): regime misto — CAIXA para receitas (arrecadadas no exercício) e COMPETÊNCIA orçamentária para despesas (legalmente empenhadas).',
          'Enfoque Patrimonial (MCASP / NBC TSP): regime de COMPETÊNCIA INTEGRAL para VPA e VPD (reconhece-se quando ocorre o fato gerador, independentemente de pagamento ou recebimento).',
        ],
      },
      {
        heading: '3. Demonstrações Contábeis Aplicadas ao Setor Público (DCASP)',
        body: 'Conheça o papel exato de cada balanço exigido pela Lei nº 4.320/64 e pelo MCASP:',
        keyPoints: [
          'Balanço Orçamentário (BO): compara receitas previstas × realizadas e despesas fixadas × empenhadas/liquidadas/pagas (apurando déficit/superávit orçamentário).',
          'Balanço Financeiro (BF): evidencia receitas e despesas orçamentárias + ingressos e dispêndios extraorçamentários (ex.: cauções, restos a pagar) e saldos de caixa inicial/final.',
          'Demonstração das Variações Patrimoniais (DVP): equivale à DRE da iniciativa privada! Confronta VPAs e VPDs para apurar o Resultado Patrimonial do período.',
          'Balanço Patrimonial (BP): evidencia ativos e passivos financeiros/permanentes, patrimônio líquido e saldo patrimonial (superávit financeiro = Ativo Financeiro − Passivo Financeiro).',
        ],
      },
      {
        heading: '4. Fatos Permutativos, Modificativos e Mistos',
        body: 'A compra de um veículo à vista troca dinheiro (ativo) por veículo (ativo): é fato PERMUTATIVO (não altera o PL). A depreciação do veículo gera uma VPD e reduz o PL: é fato MODIFICATIVO diminutivo. Já o pagamento de dívida com juros é fato MISTO diminutivo.',
      },
    ],
    glossary: [
      { term: 'VPA', definition: 'Variação Patrimonial Aumentativa: transação que eleva o patrimônio líquido público independentemente do recebimento em caixa.' },
      { term: 'VPD', definition: 'Variação Patrimonial Diminutiva: transação que reduz o patrimônio líquido público (ex.: depreciação, consumo de material).' },
      { term: 'Superávit Financeiro', definition: 'Diferença positiva entre Ativo Financeiro e Passivo Financeiro apurada no Balanço Patrimonial — fonte para abrir créditos adicionais!' },
      { term: 'DVP', definition: 'Demonstração das Variações Patrimoniais: evidencia o resultado patrimonial (VPAs − VPDs), equivalente à DRE.' },
      { term: 'PCASP', definition: 'Plano de Contas Aplicado ao Setor Público, estruturado em 8 classes separando informações patrimoniais, orçamentárias e de controle.' },
    ],
    concreteExample: {
      title: 'Impacto de uma Depreciação no Setor Público',
      scenario: 'Um órgão estadual contabiliza R$ 50.000 de depreciação anual de seus computadores.',
      resolution: 'A depreciação NÃO é despesa orçamentária (não há empenho nem saída de caixa!), mas é registrada sob enfoque PATRIMONIAL como VPD na DVP, reduzindo o ativo imobilizado líquido e o patrimônio líquido.',
    },
    fgvTrap: 'Cebraspe adora afirmar que a DVP é um balanço orçamentário ou que o superávit financeiro é calculado no Balanço Orçamentário — ERRADO! Superávit financeiro sai do Balanço Patrimonial (AF − PF).',
    activities: [
      {
        id: 'act-ce2-1',
        type: 'quiz',
        prompt: 'Qual demonstração contábil do setor público evidencia as Variações Patrimoniais Aumentativas (VPA) e Diminutivas (VPD) para apurar o Resultado Patrimonial do exercício?',
        options: ['Balanço Orçamentário.', 'Balanço Financeiro.', 'Demonstração das Variações Patrimoniais (DVP).', 'Balanço Patrimonial.'],
        correctIndex: 2,
        feedback: 'Exato! A DVP corresponde à DRE do setor privado e confronta VPAs e VPDs pelo regime de competência.',
      },
      {
        id: 'act-ce2-2',
        type: 'quiz',
        prompt: 'No setor público, a aquisição de material de escritório mediante empenho e pagamento à vista gera um fato contábil patrimonial do tipo:',
        options: ['Permutativo (troca de caixa por estoque, antes do consumo).', 'Modificativo aumentativo.', 'Extraorçamentário neutro.', 'Receita de capital.'],
        correctIndex: 0,
        feedback: 'Correto! No enfoque patrimonial, comprar para estoque troca Ativo (Caixa) por Ativo (Estoque) — a VPD só surge quando o material é consumido.',
      },
    ],
  },
  {
    id: 'guide-ce-3',
    subjectId: 'controle_externo',
    topicId: 'ce-3',
    editalCode: 'CE 3',
    title: 'Auditoria Governamental (NBASP): Planejamento, Evidências e Achados',
    subtitle: 'Tipos de auditoria, matriz de planejamento, elementos do achado (CCCE), amostragem e relatórios',
    readTimeMin: 14,
    tags: ['Auditoria', 'NBASP', 'TCE-MA', 'Achados', 'Evidências'],
    sections: [
      {
        heading: '1. Tipos de Auditoria Governamental (NBASP / ISSAI)',
        body: 'No âmbito dos Tribunais de Contas (TCU / TCE-MA) e da Controladoria, a auditoria governamental divide-se em três espécies fundamentais:',
        keyPoints: [
          'Auditoria Financeira: avalia se as demonstrações contábeis estão livres de distorções relevantes conforme o marco contábil.',
          'Auditoria de Conformidade (Legalidade): verifica se atos, contratos e licitações obedecem às leis e regulamentos.',
          'Auditoria Operacional (de Desempenho): avalia os 3Es — Economicidade, Eficiência e Eficácia (além da Efetividade) de políticas públicas.',
        ],
      },
      {
        heading: '2. Etapas da Auditoria e Matriz de Planejamento',
        body: 'Todo trabalho de auditoria segue um ciclo estruturado: Planejamento → Execução → Relatório → Monitoramento. No planejamento elabora-se a Matriz de Planejamento, que conecta questões de auditoria, critérios, fontes de evidência e procedimentos.',
      },
      {
        heading: '3. Os 4 Elementos do Achado de Auditoria (Mnemônico: C-C-C-E)',
        body: 'Achado de auditoria é a diferença relevante entre a situação encontrada na prática e o que a norma ou meta exige:',
        codeBlock: `• CRITÉRIO  → "Como DEVERIA ser" (lei, norma, contrato, meta).
• CONDIÇÃO  → "Como ESTÁ na realidade" (fato comprovado pelas evidências).
• CAUSA     → "POR QUE ocorreu" (falha de controle, ausência de treinamento).
• EFEITO    → "QUAL A CONSEQUÊNCIA" (dano ao erário, atraso, ineficiência).`,
        callout: 'Sem evidência suficiente (quantidade) e apropriada/adequada (qualidade e confiabilidade), não existe achado de auditoria!',
      },
      {
        heading: '4. Evidências, Papéis de Trabalho e Relatórios',
        body: 'As evidências classificam-se em física (inspeção in loco), documental (notas fiscais, contratos), testemunhal (entrevistas/declarações) e analítica (cálculos, conciliações). Tudo fica documentado nos Papéis de Trabalho, que sustentam o Relatório de Auditoria e as conclusões ou pareceres.',
      },
    ],
    glossary: [
      { term: 'Auditoria Operacional', definition: 'Examina programas e ações governamentais quanto à economicidade, eficiência, eficácia e efetividade.' },
      { term: 'Evidência Suficiente e Apropriada', definition: 'Suficiência refere-se à quantidade; apropriação refere-se à qualidade, relevância e confiabilidade da prova.' },
      { term: 'Critério vs. Condição', definition: 'Critério é o padrão legal esperado; Condição é a situação real encontrada pelo auditor.' },
      { term: 'Papéis de Trabalho', definition: 'Registros organizados das análises, testes, evidências e conclusões obtidos pelo auditor durante o trabalho.' },
      { term: 'Risco de Auditoria', definition: 'Risco de o auditor emitir opinião inadequada quando há distorção relevante (Risco Inerente × Controle × Detecção).' },
    ],
    concreteExample: {
      title: 'Montando um Achado de Auditoria Completo',
      scenario: 'O TCE-MA inspeciona uma obra e constata que foram pagos R$ 200 mil por asfalto ainda não executado porque o fiscal não conferiu a medição.',
      resolution: 'Critério: Lei 14.133/21 exige liquidação com verificação da entrega. Condição: pagamento antecipado sem execução física. Causa: falha na fiscalização contratual. Efeito: dano ao erário de R$ 200 mil.',
    },
    fgvTrap: 'Cebraspe costuma trocar "suficiência" (quantidade) com "adequação/apropriação" (qualidade)! Também nunca diga que evidência testemunhal sozinha tem mais força que evidência documental ou inspeção física.',
    activities: [
      {
        id: 'act-ce3-1',
        type: 'quiz',
        prompt: 'Em um achado de auditoria governamental, o elemento que descreve "a situação existente encontrada pelo auditor, em contraste com o padrão exigido", denomina-se:',
        options: ['Critério.', 'Condição.', 'Causa.', 'Recomendação.'],
        correctIndex: 1,
        feedback: 'Exato! Condição = o que de fato ocorre; Critério = o que deveria ocorrer segundo a norma.',
      },
      {
        id: 'act-ce3-2',
        type: 'quiz',
        prompt: 'A auditoria governamental que examina se um programa público alcançou resultados sociais reais com bom uso dos recursos classifica-se como:',
        options: ['Operacional (de desempenho).', 'Patrimonial restrita.', 'Contábil preliminar.', 'Judicial de ofício.'],
        correctIndex: 0,
        feedback: 'Correto! A auditoria operacional analisa economicidade, eficiência, eficácia e efetividade.',
      },
    ],
  },

  // ==================== LEGISLAÇÃO DE TRÂNSITO / CTB (tr-2 e tr-3) ====================
  {
    id: 'guide-tr-2',
    subjectId: 'legislacao_transito',
    topicId: 'tr-2',
    editalCode: 'CTB 2',
    title: 'CTB: Habilitação (CNH), Categorias, Pontuação e Registro de Veículos',
    subtitle: 'PPD, categorias A–E, validade da CNH (10/5/3 anos), teto 20/30/40 pontos e transferência (CRLV-e / ATPV-e)',
    readTimeMin: 14,
    tags: ['CTB', 'CNH', 'DETRAN-MA', 'Pontuação', 'Lei 14.071'],
    sections: [
      {
        heading: '1. Requisitos e Categorias da CNH (Arts. 140 e 143 do CTB)',
        body: 'Para habilitar-se, o candidato deve ser penalmente imputável, saber ler e escrever e possuir documento de identidade e CPF. No primeiro ano recebe a PPD (Permissão para Dirigir): não pode cometer infração grave, gravíssima ou ser reincidente em média.',
        codeBlock: `CAT. | VEÍCULOS PERMITIDOS
-----+------------------------------------------------------------------
  A  | Motocicletas, motonetas, triciclos (2 ou 3 rodas, c/ ou s/ carro).
  B  | Automóveis até 3.500 kg PBT e até 8 lugares (+ motorista).
  C  | Carga acima de 3.500 kg PBT (exige 1 ano de B sem grave/grav./reinc.).
  D  | Passageiros com mais de 8 lugares (idade mín. 21 anos).
  E  | Combinação com unidade acoplada ≥ 6.000 kg ou > 8 lugares (21 anos).`,
      },
      {
        heading: '2. Validade da CNH e Exame Toxicológico (Lei nº 14.071/2020)',
        body: 'A validade do exame de aptidão física e mental foi ampliada pela Lei nº 14.071/2020:',
        keyPoints: [
          '10 anos: condutores com idade INFERIOR a 50 anos.',
          '5 anos: condutores com idade igual ou superior a 50 anos e inferior a 70 anos.',
          '3 anos: condutores com idade igual ou superior a 70 anos.',
          'Exame toxicológico periódico: obrigatório a cada 2 anos e 6 meses para condutores das categorias C, D e E (idade < 70 anos).',
        ],
      },
      {
        heading: '3. Sistema de Pontuação para Suspensão (Art. 261 CTB)',
        body: 'Em um período de 12 meses, a suspensão do direito de dirigir por pontos segue a regra escalonada da Lei nº 14.071/2020:',
        keyPoints: [
          '20 pontos: se constarem 2 ou mais infrações gravíssimas no prontuário.',
          '30 pontos: se constar 1 infração gravíssima.',
          '40 pontos: se NÃO constar nenhuma infração gravíssima (ou SEMPRE 40 pontos para condutor que Exerce Atividade Remunerada — EAR, independentemente da natureza das infrações!).',
        ],
      },
      {
        heading: '4. Registro, Licenciamento Anual (CRLV-e) e Transferência',
        body: 'Todo veículo automotor deve ser registrado no órgão executivo estadual (DETRAN-MA). Na transferência de propriedade (ATPV-e), o comprador tem prazo de 30 dias para providenciar a expedição de novo Certificado de Registro do Veículo (CRV); o vendedor deve comunicar a venda em até 60 dias para se eximir de responsabilidade solidária por infrações futuras.',
      },
    ],
    glossary: [
      { term: 'PPD', definition: 'Permissão para Dirigir, válida por 1 ano. Se o condutor cometer grave, gravíssima ou reincidir em média, perde a PPD.' },
      { term: 'PBT', definition: 'Peso Bruto Total — soma do peso do veículo vazio (tara) com sua lotação/carga máxima.' },
      { term: 'EAR', definition: 'Observação "Exerce Atividade Remunerada" na CNH — dá direito ao limite fixo de 40 pontos em 12 meses.' },
      { term: 'CRLV-e', definition: 'Certificado de Registro e Licenciamento de Veículo em meio digital, obrigatório para circular.' },
      { term: 'ATPV-e', definition: 'Autorização para Transferência de Propriedade do Veículo em meio digital.' },
    ],
    concreteExample: {
      title: 'Suspensão da CNH — Comparando EAR vs. Não-EAR',
      scenario: 'Um motorista profissional (com EAR na CNH) acumula 36 pontos em 12 meses contendo 2 infrações gravíssimas.',
      resolution: 'Se NÃO tivesse EAR, estaria suspenso (teto de 20 pontos por ter 2 gravíssimas). Como possui EAR, seu teto é fixo de 40 pontos: portanto, NÃO sofrerá suspensão por pontos!',
    },
    fgvTrap: 'FCC cobra muito a idade de corte da validade da CNH: menor de 50 = 10 anos; de 50 a 69 = 5 anos; 70 ou mais = 3 anos! Não confunda com os antigos 65 anos.',
    activities: [
      {
        id: 'act-tr2-1',
        type: 'quiz',
        prompt: 'De acordo com o CTB atualizado pela Lei nº 14.071/2020, qual a validade do exame de aptidão física e mental da CNH para um condutor de 55 anos?',
        options: ['3 anos.', '5 anos.', '7 anos.', '10 anos.'],
        correctIndex: 1,
        feedback: 'Exato! De 50 anos (inclusive) até menos de 70 anos, a validade da CNH é de 5 anos.',
      },
      {
        id: 'act-tr2-2',
        type: 'quiz',
        prompt: 'Para fins de pontuação e suspensão da CNH em 12 meses, um condutor que exerce atividade remunerada (EAR) atinge o limite em:',
        options: ['20 pontos.', '30 pontos.', '40 pontos, independentemente da natureza das infrações.', '50 pontos.'],
        correctIndex: 2,
        feedback: 'Correto! Art. 261, § 5º do CTB: para quem exerce atividade remunerada, a penalidade ocorre com 40 pontos independentemente da natureza das infrações.',
      },
    ],
  },
  {
    id: 'guide-tr-3',
    subjectId: 'legislacao_transito',
    topicId: 'tr-3',
    editalCode: 'CTB 3',
    title: 'CTB: Infrações, Penalidades, Medidas Administrativas e Processo (JARI)',
    subtitle: 'Distinção penalidade (art. 256) vs. medida administrativa (art. 269), advertência por escrito e prazos de defesa/recurso',
    readTimeMin: 14,
    tags: ['CTB', 'Penalidades', 'JARI', 'DETRAN-MA'],
    sections: [
      {
        heading: '1. Classificação das Infrações e Fator Multiplicador',
        body: 'As infrações classificam-se por gravidade em Leve (3 pts), Média (4 pts), Grave (5 pts) e Gravíssima (7 pts). Em condutas de altíssimo risco (ex.: dirigir sob influência de álcool — 10x), o valor da multa gravíssima sofre fator multiplicador, mas a pontuação continua sendo 7 pontos (ou suspensão direta!).',
      },
      {
        heading: '2. Penalidades (Art. 256) vs. Medidas Administrativas (Art. 269)',
        body: 'A questão favorita da FCC no DETRAN-MA separa o que é penalidade (aplicada após processo administrativo) do que é medida administrativa (adotada de imediato no ato da abordagem — quase sempre começa com R ou T!):',
        codeBlock: `PENALIDADES (Art. 256)                    | MEDIDAS ADMINISTRATIVAS (Art. 269 — "R/T")
------------------------------------------+-------------------------------------------
• Advertência por escrito                 | • Retenção do veículo
• Multa                                   | • Remoção do veículo (guincho)
• Suspensão do direito de dirigir         | • Recolhimento da CNH / CRV / CRLV
• Cassação da CNH ou PPD                  | • Transbordo do excesso de carga
• Frequência obrigatória em curso recicl. | • Realização de teste de alcoolemia`,
        callout: 'A Advertência por Escrito passou a ser OBRIGATÓRIA (não mais discricionária!) para infrações leves ou médias se o condutor não cometeu nenhuma outra infração nos últimos 12 meses (art. 267 CTB).',
      },
      {
        heading: '3. Processo Administrativo: Dupla Notificação e Recursos',
        body: 'O devido processo legal exige duas notificações sucessivas (Súmula 312 do STJ):',
        keyPoints: [
          '1ª Notificação (de Autuação — NA): expedida no prazo máximo de 30 dias da infração (sob pena de arquivamento do auto!). Abre prazo mínimo de 30 dias para Defesa Prévia e indicação do real infrator.',
          '2ª Notificação (de Penalidade — NP): expedida em até 180 dias (sem defesa) ou 360 dias (com defesa), abrindo prazo para Recurso em 1ª instância à JARI.',
          '2ª instância: contra decisão da JARI cabe recurso em 30 dias ao CETRAN (órgão estadual) ou colegiado especial/CONTRAN (órgãos federais).',
        ],
      },
      {
        heading: '4. Cassação da CNH e Crimes de Trânsito (Breve Panorama)',
        body: 'Ocorre a cassação da CNH quando o condutor dirige com a CNH suspensa, quando reincide no prazo de 12 meses em infrações específicas (arts. 162 III, 163, 164, 165, 173–175) ou em condenação judicial por delito de trânsito. A reabilitação só ocorre após 2 anos da cassação.',
      },
    ],
    glossary: [
      { term: 'Advertência por Escrito', definition: 'Penalidade substitutiva obrigatória em infrações leves/médias para quem não possui nenhuma infração nos últimos 12 meses.' },
      { term: 'Retenção vs. Remoção', definition: 'Retenção mantém o veículo no local para sanar falha; Remoção guincha o veículo ao pátio credenciado.' },
      { term: 'JARI', definition: 'Junta Administrativa de Recursos de Infrações — órgão colegiado que julga recursos de 1ª instância.' },
      { term: 'Decadência de 30 dias', definition: 'Se a Notificação de Autuação não for expedida em até 30 dias da infração, o auto deve ser arquivado.' },
      { term: 'Cassação da CNH', definition: 'Perda definitiva do documento de habilitação, exigindo novo processo de reabilitação após 2 anos.' },
    ],
    concreteExample: {
      title: 'Distinção Clássica em Prova do DETRAN-MA',
      scenario: 'Um motorista estaciona sobre a faixa de pedestres e o agente aciona o guincho para levar o carro ao pátio, lavrando auto de infração.',
      resolution: 'A remoção ao pátio é MEDIDA ADMINISTRATIVA (imediata). A multa futura (após as 2 notificações e direito de defesa) é PENALIDADE.',
    },
    fgvTrap: 'Cuidado: desde a Lei 14.071/2020, o prazo mínimo para defesa prévia e apresentação do condutor subiu de 15 para 30 dias, e a advertência por escrito tornou-se obrigatória (e não faculdade da autoridade).',
    activities: [
      {
        id: 'act-tr3-1',
        type: 'quiz',
        prompt: 'Conforme o art. 269 do CTB, são consideradas MEDIDAS ADMINISTRATIVAS (e não penalidades):',
        options: [
          'Multa e advertência por escrito.',
          'Suspensão e cassação da CNH.',
          'Retenção e remoção do veículo.',
          'Curso obrigatório de reciclagem e multa.',
        ],
        correctIndex: 2,
        feedback: 'Exato! Retenção, remoção, recolhimento e transbordo são medidas administrativas (art. 269).',
      },
      {
        id: 'act-tr3-2',
        type: 'quiz',
        prompt: 'A instância responsável pelo julgamento do recurso administrativo em 1º grau contra penalidade imposta por órgão de trânsito é:',
        options: ['CONTRAN.', 'JARI.', 'DETRAN-Geral.', 'Tribunal de Justiça.'],
        correctIndex: 1,
        feedback: 'Correto! A JARI julga os recursos em 1ª instância; o CETRAN julga em 2ª instância estadual.',
      },
    ],
  },

  // ==================== IBGE CONHECIMENTOS TÉCNICOS (ibge-2 e ibge-3) ====================
  {
    id: 'guide-ibge-2',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-2',
    editalCode: 'IBGE 2',
    title: 'Pesquisas Estruturais e Conjunturais: Censo, PNAD Contínua e IPCA',
    subtitle: 'Diferença entre universo e amostra, domicílios particulares vs. coletivos, morador habitual e inflação oficial',
    readTimeMin: 14,
    tags: ['Censo Demográfico', 'PNAD Contínua', 'IPCA', 'IBGE'],
    sections: [
      {
        heading: '1. Censo Demográfico (Universo) vs. PNAD Contínua (Amostral)',
        body: 'Uma das distinções mais recorrentes em provas de Recenseador e APM do IBGE é entre pesquisas censitárias (estruturais) e pesquisas amostrais (conjunturais):',
        codeBlock: `PESQUISA          | ABRANGÊNCIA | PERIODICIDADE          | FOCO PRINCIPAL
------------------+-------------+------------------------+------------------------------------
Censo Demográfico | 100% (Univ.)| Decenal (10 em 10 anos)| Retrato estrutural da população
PNAD Contínua     | Amostral    | Mensal / Trimestral    | Mercado de trabalho, renda, educação
IPCA / INPC       | Amostral    | Mensal                 | Inflação oficial / custo de vida`,
      },
      {
        heading: '2. Espécies de Domicílios na Coleta do IBGE',
        body: 'O IBGE define domicílio como local estruturalmente separado e independente destinado a servir de habitação:',
        keyPoints: [
          'Domicílio Particular Permanente: construído especificamente para habitação (casa, apartamento, cômodo). Pode estar Ocupado, Vago ou de Uso Ocasional (veraneio).',
          'Domicílio Particular Improvisado: local que NÃO foi construído para moradia (loja, barraca, carroça, viaduto), mas estava servindo de residência na data de referência.',
          'Domicílio Coletivo: instituição com normas administrativas próprias (hotel, asilo, hospital, presídio, quartel, convento).',
        ],
      },
      {
        heading: '3. Morador Habitual e Data de Referência',
        body: 'Todos os questionários do Censo retratam a realidade em uma data fixa (Data de Referência). É contado como morador habitual quem tem o domicílio como residência principal — mesmo ausente temporariamente por até 12 meses (ex.: viagem ou internação). Pessoas de passagem (visitas) NÃO são recenseadas naquele domicílio.',
      },
      {
        heading: '4. Índices Oficiais de Preços (IPCA vs. INPC)',
        body: 'O IBGE produz os dois principais índices de inflação do país (Sistema Nacional de Índices de Preços ao Consumidor):',
        keyPoints: [
          'IPCA (Índice Nacional de Preços ao Consumidor Amplo): inflação OFICIAL do governo federal (regime de metas do COPOM); famílias com renda de 1 a 40 salários mínimos.',
          'INPC (Índice Nacional de Preços ao Consumidor): mede variação para famílias com renda de 1 a 5 salários mínimos (mais sensível a alimentos e transporte).',
        ],
      },
    ],
    glossary: [
      { term: 'PNAD Contínua', definition: 'Pesquisa Nacional por Amostra de Domicílios Contínua — mede desocupação, informalidade e renda no Brasil.' },
      { term: 'Domicílio de Uso Ocasional', definition: 'Domicílio particular permanente usado eventualmente (férias, fins de semana), sem moradores habituais.' },
      { term: 'Data de Referência', definition: 'Dia específico fixado pelo IBGE para fotografar todas as características da população no Censo.' },
      { term: 'IPCA', definition: 'Índice oficial de inflação do Brasil (1 a 40 salários mínimos), monitorado pelo Banco Central.' },
      { term: 'INPC', definition: 'Índice de preços focado em famílias de renda menor (1 a 5 salários mínimos).' },
    ],
    concreteExample: {
      title: 'Classificação de Domicílio — Pegadinha IBGE/FGV',
      scenario: 'Durante a coleta censitária, o recenseador encontra uma família dormindo dentro de uma oficina mecânica fechada (sem cômodos de moradia).',
      resolution: 'Trata-se de Domicílio Particular IMPROVISADO (não foi construído para moradia, mas abriga pessoas na data de referência).',
    },
    fgvTrap: 'Cuidado: não confunda a faixa de renda do IPCA (1 a 40 SM) com a do INPC (1 a 5 SM)! E visitas temporárias de parentes que moram em outra cidade NÃO devem ser contadas como moradores daquele domicílio.',
    activities: [
      {
        id: 'act-ibge2-1',
        type: 'quiz',
        prompt: 'Uma casa de praia mobiliada utilizada apenas nos fins de semana e feriados por uma família residente na capital classifica-se como domicílio:',
        options: ['Particular improvisado.', 'Particular permanente de uso ocasional.', 'Coletivo sem morador.', 'Particular vago abandonado.'],
        correctIndex: 1,
        feedback: 'Exato! Casa destinada à moradia utilizada esporadicamente para descanso é domicílio particular permanente de uso ocasional.',
      },
      {
        id: 'act-ibge2-2',
        type: 'quiz',
        prompt: 'Qual é o índice oficial de inflação do Brasil medido pelo IBGE para famílias de 1 a 40 salários mínimos?',
        options: ['IGP-M.', 'INPC.', 'IPCA.', 'SELIC Over.'],
        correctIndex: 2,
        feedback: 'Correto! O IPCA (1 a 40 SM) é o índice oficial do sistema de metas de inflação do país.',
      },
    ],
  },
  {
    id: 'guide-ibge-3',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-3',
    editalCode: 'IBGE 3',
    title: 'Sigilo Estatístico (Lei nº 5.534/68) e Código de Ética do IBGE',
    subtitle: 'Obrigatoriedade de resposta, proteção contra uso fiscal/judicial, condutas vedadas e atuação da Comissão de Ética',
    readTimeMin: 13,
    tags: ['Sigilo Estatístico', 'Lei 5.534/68', 'Código de Ética IBGE', 'APM'],
    sections: [
      {
        heading: '1. Lei nº 5.534/1968 — Obrigatoriedade e Sigilo Absoluto',
        body: 'Todo cidadão ou pessoa jurídica domiciliada no Brasil é obrigado a prestar as informações solicitadas pelo IBGE para os levantamentos estatísticos oficiais. Em contrapartida, a lei garante sigilo absoluto:',
        keyPoints: [
          'As informações são usadas EXCLUSIVAMENTE para fins estatísticos (publicadas de forma agregada/anonimizada).',
          'NÃO podem ser objeto de certidão nem servir de prova em processo administrativo, fiscal ou judicial (salvo em caso de infração penal contra a própria lei estatística).',
          'A recusa injustificada ou prestação de informação falsa sujeita o infrator a multa pecuniária prevista em lei.',
        ],
      },
      {
        heading: '2. Deveres do Servidor / Agente do IBGE (Código de Ética)',
        body: 'O Código de Ética Profissional do IBGE aplica-se tanto a servidores efetivos quanto a contratados temporários (Recenseador, APM, ACS, ACM), mesmo fora do horário de trabalho:',
        keyPoints: [
          'Identificar-se adequadamente com crachá, colete e credencial oficial.',
          'Tratar todo informante com urbanidade, cortesia e absoluto respeito à privacidade.',
          'Jamais alterar, inventar ou omitir dados coletados (imputar respostas sem visitar o domicílio é falta gravíssima!).',
          'Respeitar o sigilo mesmo após o término do contrato com o IBGE.',
        ],
      },
      {
        heading: '3. Vedações Expressas no Trabalho de Campo',
        body: 'É expressamente proibido ao recenseador/APM:',
        keyPoints: [
          'Usar o cargo/função para obter favores, vantagens pessoais ou fazer propaganda político-partidária ou comercial durante a coleta.',
          'Comentar informações pessoais de um morador com vizinhos, parentes ou em redes sociais.',
          'Retirar sem autorização legal qualquer documento, questionário, mapa ou equipamento (DMC) da repartição.',
        ],
      },
      {
        heading: '4. Comissão de Ética do IBGE',
        body: 'A Comissão de Ética orienta e aconselha sobre ética profissional e julga desvios de conduta. A única penalidade que a Comissão de Ética pode aplicar diretamente é a CENSURA, fundamentada em parecer assinado por todos os seus integrantes (encaminhando casos graves à autoridade competente para sanção administrativa disciplinar).',
      },
    ],
    glossary: [
      { term: 'Lei nº 5.534/1968', definition: 'Lei do Sigilo Estatístico: torna obrigatória a resposta ao IBGE e proíbe uso fiscal, judicial ou administrativo dos dados.' },
      { term: 'Imputação Indevida', definition: 'Fraude gravíssima consistente em inventar respostas no questionário sem realizar a entrevista real.' },
      { term: 'Censura', definition: 'Única penalidade aplicável diretamente pela Comissão de Ética do IBGE (registrada em parecer fundamentado).' },
      { term: 'Anonimização / Agregação', definition: 'Divulgação de dados apenas por médias e totais territoriais, impedindo identificar qualquer informante individual.' },
      { term: 'Temporários no Código de Ética', definition: 'Recenseadores, APMs, ACS e ACMs submetem-se integralmente ao Código de Ética do IBGE.' },
    ],
    concreteExample: {
      title: 'Solicitação Policial de Endereço Coletado pelo IBGE',
      scenario: 'Um delegado pede ao chefe do Posto de Coleta a lista nominal de moradores e a renda declarada em determinada rua para instruir um inquérito tributário.',
      resolution: 'O pedido DEVE ser recusado com base no art. 1º, parágrafo único da Lei nº 5.534/1968: dados estatísticos têm sigilo absoluto e não servem de prova em processo fiscal, administrativo ou judicial.',
    },
    fgvTrap: 'FGV adora cobrar: "O Código de Ética do IBGE vale apenas para servidores concursados efetivos?" FALSO! Vale também para contratados temporários como APM e Recenseador, e abrange a vida privada quando afeta a dignidade da função!',
    activities: [
      {
        id: 'act-ibge3-1',
        type: 'quiz',
        prompt: 'Conforme a Lei nº 5.534/1968, as informações prestadas por cidadãos e empresas ao IBGE:',
        options: [
          'São encaminhadas à Receita Federal para cruzamento fiscal.',
          'Têm caráter facultativo e são publicadas com nome do declarante.',
          'São obrigatórias e sigilosas, vedado seu uso como prova fiscal ou judicial.',
          'Ficam disponíveis em consulta pública nominal no portal do IBGE.',
        ],
        correctIndex: 2,
        feedback: 'Exato! Resposta obrigatória + sigilo absoluto exclusivo para fins estatísticos.',
      },
      {
        id: 'act-ibge3-2',
        type: 'quiz',
        prompt: 'A pena máxima aplicável diretamente pela Comissão de Ética do IBGE ao agente infrator é:',
        options: ['Multa de um salário.', 'Demissão por justa causa.', 'Suspensão de 60 dias.', 'Censura.'],
        correctIndex: 3,
        feedback: 'Correto! A Comissão de Ética aplica exclusivamente a penalidade de censura.',
      },
    ],
  },

  // ==================== GEOGRAFIA GERAL E DO BRASIL (geo-2 e geo-3) ====================
  {
    id: 'guide-geo-2',
    subjectId: 'geografia_geral',
    topicId: 'geo-2',
    editalCode: 'GEO 2',
    title: 'Regionalização do Brasil (IBGE) e Dinâmica Populacional (Censo 2022)',
    subtitle: '5 Macrorregiões, Regiões Intermediárias/Imediatas (2017), Complexos Geoeconômicos, pirâmide etária e urbanização',
    readTimeMin: 14,
    tags: ['Regionalização', 'Demografia', 'Censo 2022', 'Urbanização', 'IBGE'],
    sections: [
      {
        heading: '1. Divisão Regional Oficial (IBGE) vs. Regiões Geoeconômicas',
        body: 'As bancas comparam continuamente as duas principais regionalizações do território brasileiro:',
        codeBlock: `CRITÉRIO                     | IBGE (5 Macrorregiões)      | GEOECONÔMICA (Pedro Pinchas Geiger)
-----------------------------+-----------------------------+------------------------------------
Divisões                     | N, NE, CO, SE e S           | Amazônia, Nordeste e Centro-Sul
Respeita divisas estaduais?  | SIM (rigorosamente)         | NÃO (corta estados como MA, MG, TO)
Situação do Maranhão         | 100% no Nordeste            | Oeste na Amazônia; resto no Nordeste`,
        callout: 'Em 2017, o IBGE substituiu as antigas mesorregiões e microrregiões pelas Regiões Geográficas Intermediárias (133) e Regiões Geográficas Imediatas (510), baseadas na hierarquia da rede urbana!',
      },
      {
        heading: '2. Transição Demográfica e Censo 2022',
        body: 'O Brasil atravessa estágio avançado de transição demográfica, com envelhecimento populacional acelerado:',
        keyPoints: [
          'População total (Censo 2022): cerca de 203 milhões de habitantes (menor taxa média de crescimento anual da história: ~0,52% a.a.).',
          'Queda acentuada da taxa de fecundidade (abaixo da taxa de reposição de 2,1 filhos por mulher) e aumento da expectativa de vida.',
          'Pirâmide etária: base estreitando (menos nascimentos) e topo alargando (mais idosos 60+/65+), pressionando políticas previdenciárias (INSS/IPREV-MA) e saúde pública.',
        ],
      },
      {
        heading: '3. Urbanização Brasileira e Rede Urbana',
        body: 'Mais de 85% dos brasileiros vivem em áreas urbanas. A urbanização foi rápida e concentrada (êxodo rural acelerado entre 1950 e 1980), gerando metropolização, conurbação (encontro físico de cidades vizinhas — ex.: São Luís/Paço do Lumiar/São José de Ribamar) e fenômenos como macrocefalia urbana.',
      },
      {
        heading: '4. Fluxos Migratórios Recentes',
        body: 'Enquanto no século XX predominavam migrações do Nordeste rumo ao Sudeste, a partir dos anos 1990 ganhou força a migração de retorno (Nordeste/Sul), além da interiorização rumo às fronteiras agrícolas do Centro-Oeste e Arco Norte (ex.: MATOPIBA).',
      },
    ],
    glossary: [
      { term: 'Conurbação', definition: 'Crescimento e junção física de duas ou mais manchas urbanas vizinhas (ex.: municípios da Grande São Luís).' },
      { term: 'Bônus Demográfico', definition: 'Período em que a proporção de população em idade ativa (15–64 anos) é maior do que a de dependentes (crianças e idosos).' },
      { term: 'Taxa de Fecundidade', definition: 'Número médio de filhos por mulher em idade fértil (no Brasil já está abaixo de 2,1).' },
      { term: 'Região Geográfica Imediata', definition: 'Recorte regional criado pelo IBGE em 2017 em substituição às microrregiões, focado nos centros urbanos locais.' },
      { term: 'Macrocefalia Urbana', definition: 'Crescimento urbano desordenado e acelerado sem infraestrutura proporcional (saneamento, moradia, transporte).' },
    ],
    concreteExample: {
      title: 'Interpretação de Pirâmide Etária',
      scenario: 'Um gráfico do IBGE compara as pirâmides etárias do Brasil em 1980 (base larga e topo estreito) e em 2022 (base estreita e topo mais largo).',
      resolution: 'Essa transição evidencia redução da taxa de natalidade/fecundidade e aumento da longevidade — característica típica de países em envelhecimento demográfico.',
    },
    fgvTrap: 'Nunca confunda! As Regiões Geográficas Intermediárias e Imediatas (2017) substituíram MESORREGIÕES e MICRORREGIÕES (1989) — e NÃO as 5 grandes regiões (Norte, Nordeste, Centro-Oeste, Sudeste e Sul).',
    activities: [
      {
        id: 'act-geo2-1',
        type: 'quiz',
        prompt: 'Na atualização da Divisão Regional do Brasil promovida pelo IBGE em 2017, as antigas mesorregiões e microrregiões deram lugar às:',
        options: [
          'Regiões Geoeconômicas e Bacias Federais.',
          'Regiões Geográficas Intermediárias e Regiões Geográficas Imediatas.',
          'Macrorregiões Metrópoles e Subdistritos Rurais.',
          'Zonas de Ponderação e Setores Censitários.',
        ],
        correctIndex: 1,
        feedback: 'Exato! O IBGE adotou em 2017 as Regiões Geográficas Intermediárias (133) e Imediatas (510).',
      },
      {
        id: 'act-geo2-2',
        type: 'quiz',
        prompt: 'No desenho atual da pirâmide etária brasileira divulgado pelo Censo 2022, observa-se principalmente:',
        options: [
          'Alargamento contínuo da base devido ao aumento da natalidade.',
          'Estreitamento da base e alargamento do corpo e do topo.',
          'Ausência de crescimento da população idosa.',
          'Redução drástica da expectativa de vida.',
        ],
        correctIndex: 1,
        feedback: 'Correto! Menos nascimentos estreitam a base e a maior expectativa de vida alarga o topo da pirâmide.',
      },
    ],
  },
  {
    id: 'guide-geo-3',
    subjectId: 'geografia_geral',
    topicId: 'geo-3',
    editalCode: 'GEO 3',
    title: 'Biomas, Domínios Morfoclimáticos, Climas e Hidrografia do Brasil',
    subtitle: 'Os 6 biomas oficiais, domínios de Ab’Sáber, relevo brasileiro, grandes bacias hidrográficas e matriz energética',
    readTimeMin: 15,
    tags: ['Biomas', 'Domínios Morfoclimáticos', 'Hidrografia', 'Matriz Energética'],
    sections: [
      {
        heading: '1. Os 6 Biomas Oficiais do Brasil (IBGE)',
        body: 'O Brasil abriga seis grandes biomas terrestres reconhecidos oficialmente pelo IBGE, com destaque para a megabiodiversidade e as faixas de transição:',
        codeBlock: `BIOMA           | REGIÃO PREDOMINANTE   | CARACTERÍSTICA-CHAVE
----------------+-----------------------+---------------------------------------
Amazônia        | Norte (+ oeste do MA) | Maior bioma; latifoliada, perene, úmida
Cerrado         | Centro-Oeste (+ S MA) | Savana; casca grossa, raízes profundas
Caatinga        | Nordeste (semiárido)  | Exclusivamente BR; xerófitas/caducifólia
Mata Atlântica  | Faixa litorânea       | Hotspot mais desmatado/ameaçado
Pampa           | Rio Grande do Sul     | Campos sulinos de gramíneas
Pantanal        | MT / MS               | Maior planície alagável do mundo`,
      },
      {
        heading: '2. Domínios Morfoclimáticos (Aziz Ab’Sáber) e Relevo (Jurandyr Ross)',
        body: 'Diferente dos biomas do IBGE, Ab’Sáber definiu 6 Domínios Morfoclimáticos (integrando clima, solo, relevo e vegetação): Amazônico, Cerrado, Mares de Morros, Caatinga, Araucárias e Pradarias — além das Faixas de Transição, como a Mata dos Cocais (MA/PI/TO). Na classificação de relevo de Jurandyr Ross (1989), predominam no Brasil os Planaltos, Depressões e Planícies (não há dobramentos modernos/montanhas recentes no Brasil!).',
      },
      {
        heading: '3. Climas e Principais Bacias Hidrográficas',
        body: 'Por estar majoritariamente entre o Equador e o Trópico de Capricórnio, o Brasil apresenta predomínio de climas quentes e úmidos (Equatorial, Tropical típico, Tropical litorâneo úmido, Semiárido, Subtropical). Nas bacias hidrográficas:',
        keyPoints: [
          'Bacia Amazônica: maior bacia hidrográfica do mundo em volume de água e extensão; rios predominantemente de planície (navegação).',
          'Bacia do Paraná: maior potencial hidrelétrico INSTALADO no Brasil (ex.: Itaipu).',
          'Bacia do São Francisco ("Rio da Integração Nacional"): nasce em MG, atravessa o semiárido nordestino e deságua entre AL/SE.',
          'Bacia do Tocantins-Araguaia: maior bacia totalmente brasileira (ex.: UHE Tucuruí).',
        ],
      },
      {
        heading: '4. Matriz Energética vs. Matriz Elétrica Brasileira',
        body: 'Atenção à distinção clássica: Matriz Energética engloba TODA a energia consumida (transportes, indústria, residências — cerca de ~46–49% renovável no Brasil, muito acima da média mundial!). Matriz Elétrica refere-se apenas à geração de ELETRICIDADE (mais de 85% renovável no Brasil, liderada por hidrelétricas, eólica e solar em rápida expansão).',
      },
    ],
    glossary: [
      { term: 'Caatinga', definition: 'Único bioma exclusivamente brasileiro, adaptado ao clima semiárido (plantas xerófitas como cactos e mandacaru).' },
      { term: 'Mata dos Cocais', definition: 'Faixa de transição entre Amazônia, Cerrado e Caatinga, com predominância de babaçu e carnaúba no Maranhão e Piauí.' },
      { term: 'Bacia do Tocantins-Araguaia', definition: 'Maior bacia hidrográfica inteiramente situada em território brasileiro.' },
      { term: 'Cerrado', definition: 'Savana brasileira considerada "berço das águas" por abrigar nascentes das bacias Amazônica, São Francisco e Platina.' },
      { term: 'Matriz Elétrica', definition: 'Conjunto de fontes usadas especificamente para gerar eletricidade (no Brasil, >85% renovável).' },
    ],
    concreteExample: {
      title: 'Identificando Domínio vs. Bioma no Maranhão',
      scenario: 'A prova pergunta qual formação vegetal do centro-norte do Maranhão funciona como faixa de transição ecológica segundo Aziz Ab’Sáber.',
      resolution: 'É a Mata dos Cocais (palmeiras de babaçu e carnaúba), situada entre o Domínio Amazônico, o Cerrado e a Caatinga.',
    },
    fgvTrap: 'Duas pegadinhas garantidas: (1) o Brasil NÃO possui dobramentos modernos (montanhas jovens como os Andes); (2) a maior bacia totalmente brasileira é Tocantins-Araguaia (a Amazônica é internacional!).',
    activities: [
      {
        id: 'act-geo3-1',
        type: 'quiz',
        prompt: 'Qual bioma é exclusivamente brasileiro e apresenta vegetação xerófita adaptada à baixa pluviosidade do clima semiárido?',
        options: ['Cerrado.', 'Pantanal.', 'Caatinga.', 'Pampa.'],
        correctIndex: 2,
        feedback: 'Exato! A Caatinga é o único bioma exclusivamente brasileiro.',
      },
      {
        id: 'act-geo3-2',
        type: 'quiz',
        prompt: 'Qual é a maior bacia hidrográfica inteiramente localizada em território brasileiro?',
        options: ['Bacia Amazônica.', 'Bacia do Paraná.', 'Bacia do Tocantins-Araguaia.', 'Bacia do Uruguai.'],
        correctIndex: 2,
        feedback: 'Correto! A Bacia Amazônica é a maior do mundo, mas abrange vários países; a maior totalmente brasileira é a do Tocantins-Araguaia.',
      },
    ],
  },
];
