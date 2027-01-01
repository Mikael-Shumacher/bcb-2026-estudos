import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado de Geografia e História do Maranhão — IPREV-MA
 * (Técnico Previdenciário, Edital Unificado MA 01/2026, banca FCC).
 * Os 17 tópicos seguem o programa em iprevMaranhaoProgram.ts (4 tópicos-base
 * do syllabus + 13 tópicos G3.5–G3.17). Datas e fatos usados são os
 * consagrados na historiografia/geografia escolar e os registrados no
 * material do repositório (studyLibrary/syllabus); onde não há lastro para
 * número específico (população, percentual, área), o texto ensina o
 * conceito e o processo, sem inventar dado.
 */
export const IPREV_DEEP_MARANHAO: IbgeDeepContentMap = {
  // ---------------------------------------------------------- base-ma-1
  'iprev-ma-base-ma-1': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Por que o Maranhão foi disputado por três potências europeias',
        body: `No início do século XVII, o litoral entre o Ceará e a foz do Amazonas era a faixa menos ocupada pelos portugueses na América. Portugal concentrava gente e engenhos no litoral açucareiro (Pernambuco, Bahia), e o norte ficava longe, mal defendido e povoado por nações indígenas numerosas que comerciavam com franceses e holandeses. Para a França, aquela costa era a porta de entrada para uma colônia própria na América do Sul; para Portugal, era a rota que ligava o Brasil ao Caribe e à Europa pelo caminho mais curto do Atlântico.\n\nEntenda a lógica da banca: a FCC não cobra a França Equinocial como curiosidade, e sim como parte da disputa atlântica. Quem dominasse a foz do Amazonas e o litoral maranhense controlava a entrada da bacia amazônica, o comércio de drogas do sertão (cacau, cravo, canela, madeiras) e a mão de obra indígena. É por isso que, depois de expulsar os franceses, Portugal não tratou o Maranhão como simples capitania do Brasil: criou uma unidade separada, o Estado do Maranhão e Grão-Pará.`,
        keyPoints: [
          'Litoral norte mal ocupado por Portugal no início do séc. XVII = alvo de franceses e holandeses.',
          'Valor estratégico: entrada da Amazônia, drogas do sertão e trabalho indígena.',
          'Resposta portuguesa: administração separada do restante do Brasil.',
        ],
      },
      {
        heading: '2. França Equinocial e a fundação de São Luís (1612–1615)',
        body: `Em 1612, uma expedição francesa comandada por Daniel de La Touche, senhor de La Ravardière, fundou na ilha de Upaon-Açu o forte e a povoação de São Luís, nome em homenagem ao rei Luís XIII da França. O projeto, conhecido como França Equinocial, pretendia criar uma colônia francesa duradoura, com aliança com os tupinambás da região, que já comerciavam pau-brasil e outros produtos com europeus.\n\nA reação portuguesa partiu de Pernambuco e do Ceará, com tropas que avançaram pelo litoral e cercaram os franceses. Em 1615, os franceses foram derrotados e expulsos, e São Luís passou ao domínio português, mantendo o nome. Guarde o par de datas que a FCC mais cobra neste tema: 1612, fundação francesa; 1615, retomada portuguesa. A pegadinha clássica é trocar a nacionalidade do fundador ou dizer que São Luís nasceu portuguesa como as demais capitais coloniais — ela é a exceção famosa, fundada por franceses.`,
        keyPoints: [
          '1612: Daniel de La Touche funda São Luís (homenagem a Luís XIII).',
          '1615: portugueses expulsam os franceses; a cidade mantém o nome.',
          'Aliança franco-tupinambá sustentava o projeto da França Equinocial.',
        ],
        codeBlock: `1612  Franceses fundam São Luís (França Equinocial)
1615  Portugueses retomam a ilha e expulsam os franceses
1621  Criação do Estado do Maranhão e Grão-Pará
1641-1644  Ocupação holandesa de São Luís
1684  Revolta de Beckman
1823  Adesão do Maranhão à Independência`,
      },
      {
        heading: '3. Estado do Maranhão e Grão-Pará: um Brasil separado',
        body: `Em 1621, a Coroa portuguesa criou o Estado do Maranhão e Grão-Pará, unidade administrativa distinta do Estado do Brasil, subordinada diretamente a Lisboa e com capital em São Luís (depois também com governo no Pará). A separação tinha razão prática: os ventos e as correntes tornavam a viagem de São Luís a Lisboa mais rápida do que a ligação com Salvador, e a economia do norte — coleta de drogas do sertão, criação de gado, depois algodão e arroz — era diferente da economia açucareira.\n\nEssa separação durou, com reorganizações, até o século XVIII, quando as reformas pombalinas integraram a região ao conjunto colonial. Para a prova, o essencial é o conceito: durante boa parte do período colonial, o Maranhão não era uma capitania comum do Brasil, mas parte de um Estado próprio, ligado direto à metrópole. Isso explica o sentimento de autonomia das elites locais, a força dos comerciantes de São Luís e, mais tarde, a adesão tardia à Independência.`,
        keyPoints: [
          '1621: Estado do Maranhão e Grão-Pará, separado do Estado do Brasil.',
          'Subordinação direta a Lisboa; capital inicial em São Luís.',
          'Separação explica autonomia local e adesão tardia em 1823.',
        ],
      },
      {
        heading: '4. Holandeses, Companhia de Comércio e a Revolta de Beckman (1684)',
        body: `No contexto da União Ibérica e da guerra entre Portugal e Holanda, os holandeses ocuparam São Luís entre 1641 e 1644, buscando controlar o litoral norte e suas rotas. Foram expulsos por forças locais e portuguesas, mas a ocupação mostrou, mais uma vez, a fragilidade da defesa da região.\n\nDécadas depois, o conflito foi interno. A Coroa concedeu a uma Companhia de Comércio o monopólio de trazer escravizados africanos e mercadorias e de comprar a produção local. Os colonos maranhenses, endividados e dependentes do trabalho indígena — que os jesuítas tentavam proteger do cativeiro —, revoltaram-se em 1684, liderados pelos irmãos Manuel e Tomás Beckman. Os revoltosos tomaram São Luís, expulsaram os jesuítas e exigiram o fim do monopólio. A Coroa reagiu: Beckman foi executado e a revolta, sufocada, embora o monopólio tenha sido revisto depois. A FCC cobra Beckman como revolta de colonos contra o monopólio comercial e contra a proteção jesuítica aos indígenas — não como movimento de independência.`,
        keyPoints: [
          '1641–1644: ocupação holandesa de São Luís.',
          '1684: Beckman contra o monopólio da Companhia de Comércio e contra os jesuítas.',
          'Beckman não é separatismo: é revolta de colonos por interesses econômicos.',
        ],
      },
      {
        heading: '5. Da colônia à adesão de 1823',
        body: `Ao longo do século XVIII, a economia maranhense se transformou com o algodão e o arroz, impulsionados pela Companhia Geral de Comércio do Grão-Pará e Maranhão, criada nas reformas do Marquês de Pombal. São Luís virou porto exportador importante, com elite comercial rica e sociedade escravista consolidada — base do que depois seria chamado de Atenas Brasileira.\n\nQuando D. Pedro proclamou a Independência em 1822, as autoridades e parte da elite maranhense, ligadas a Portugal pelo comércio, resistiram a aderir. Só em 1823, com a pressão de forças imperiais comandadas pelo almirante Lorde Cochrane, o Maranhão aderiu formalmente ao Império do Brasil. Por isso se fala em adesão tardia: o Maranhão foi das últimas províncias a entrar no Brasil independente. A data de 28 de julho de 1823 é celebrada no estado como marco dessa adesão.`,
        keyPoints: [
          'Séc. XVIII: algodão e arroz enriquecem São Luís (era pombalina).',
          '1822: Independência; Maranhão resiste por laços com Portugal.',
          '1823: adesão tardia, sob pressão de Lorde Cochrane.',
        ],
      },
    ],
    glossary: [
      { term: 'França Equinocial', definition: 'Projeto francês de colonização do litoral maranhense, com a fundação de São Luís em 1612.', example: 'Daniel de La Touche comandou a expedição da França Equinocial.' },
      { term: 'Estado do Maranhão e Grão-Pará', definition: 'Unidade administrativa colonial separada do Estado do Brasil, criada em 1621 e subordinada a Lisboa.', example: 'São Luís foi capital desse Estado no século XVII.' },
      { term: 'Drogas do sertão', definition: 'Produtos da floresta amazônica coletados para exportação, como cacau, cravo e canela.', example: 'A coleta de drogas do sertão dependia do trabalho indígena.' },
      { term: 'Monopólio comercial', definition: 'Privilégio exclusivo de comerciar, concedido pela Coroa a uma companhia.', example: 'O monopólio da Companhia de Comércio provocou a Revolta de Beckman.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Sobre a formação colonial do Maranhão, é correto afirmar: (A) São Luís foi fundada por portugueses em 1612 e tomada pelos franceses em 1615; (B) o Maranhão integrou, desde 1621, o Estado do Brasil com capital em Salvador; (C) a Revolta de Beckman (1684) expressou a reação de colonos ao monopólio da Companhia de Comércio e à atuação dos jesuítas; (D) o Maranhão aderiu à Independência imediatamente em setembro de 1822.',
      resolution: 'Gabarito: C. A inverte fundação e retomada (franceses fundam em 1612; portugueses retomam em 1615). B erra porque em 1621 criou-se um Estado separado, ligado a Lisboa. D erra porque a adesão foi tardia, em 1823, sob pressão de Cochrane. A FCC monta os distratores trocando datas, nacionalidades e o sentido do movimento.',
    },
    trap: 'A FCC troca o fundador de São Luís (francês, não português), inverte 1612/1615 e apresenta Beckman como movimento separatista ou abolicionista — foi revolta de colonos escravistas contra monopólio e jesuítas.',
    activities: [
      { id: 'ma-b1-a1', type: 'quiz', prompt: 'São Luís foi fundada em 1612 por:', options: ['Espanhóis da União Ibérica', 'Portugueses vindos de Pernambuco', 'Franceses de Daniel de La Touche', 'Holandeses da Companhia das Índias'], correctIndex: 2, feedback: 'São Luís nasceu francesa, no projeto da França Equinocial de Daniel de La Touche, em homenagem a Luís XIII. Os portugueses só retomaram a cidade em 1615, expulsando os franceses e mantendo o nome.' },
      { id: 'ma-b1-a2', type: 'quiz', prompt: 'A criação do Estado do Maranhão e Grão-Pará, em 1621, significou que a região:', options: ['Ficou subordinada diretamente a Lisboa, separada do Estado do Brasil', 'Tornou-se independente de Portugal', 'Foi entregue aos holandeses', 'Passou a ser governada a partir de Salvador'], correctIndex: 0, feedback: 'O Estado do Maranhão e Grão-Pará era uma unidade separada do Estado do Brasil, ligada diretamente à metrópole. Essa separação ajuda a explicar a autonomia local e a adesão tardia à Independência.' },
      { id: 'ma-b1-a3', type: 'quiz', prompt: 'A Revolta de Beckman (1684) foi dirigida principalmente contra:', options: ['A presença francesa em São Luís', 'O governo de Lorde Cochrane', 'A escravidão africana e o tráfico', 'O monopólio da Companhia de Comércio e a proteção jesuítica aos indígenas'], correctIndex: 3, feedback: 'Os colonos liderados pelos irmãos Beckman reagiam ao monopólio comercial e queriam acesso livre ao trabalho indígena, protegido pelos jesuítas. Não foi movimento abolicionista nem separatista.' },
      { id: 'ma-b1-a4', type: 'quiz', prompt: 'A adesão do Maranhão à Independência do Brasil ocorreu:', options: ['Em 1822, junto com o Grito do Ipiranga', 'Em 1823, de forma tardia, sob pressão das forças de Lorde Cochrane', 'Em 1684, após a Revolta de Beckman', 'Apenas na Proclamação da República'], correctIndex: 1, feedback: 'As elites maranhenses, ligadas comercialmente a Portugal, resistiram em 1822. A adesão formal só veio em 1823, com a presença da esquadra imperial de Lorde Cochrane — daí a expressão adesão tardia.' },
    ],
  },
  // ---------------------------------------------------------- base-ma-2
  'iprev-ma-base-ma-2': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Balaiada (1838–1841): a maior revolta popular do Maranhão',
        body: `Durante o Período Regencial, o Brasil viveu revoltas em várias províncias, e a do Maranhão foi uma das maiores: a Balaiada, entre 1838 e 1841. O nome vem de Manuel dos Anjos Ferreira, o Balaio, fabricante de balaios (cestos) que aderiu ao movimento após ter a família violentada por agentes do poder local. Ao lado dele, destacaram-se Raimundo Gomes, vaqueiro que liderou o início da revolta ao libertar presos, e Cosme Bento das Chagas, o Preto Cosme, líder de escravizados fugidos que formou um quilombo armado e deu ao movimento uma dimensão de luta contra a escravidão.\n\nAs causas combinavam pobreza e opressão no interior, recrutamento forçado para o Exército, abusos de autoridades locais, crise do algodão e a disputa entre os partidos provinciais — bem-te-vis, de tendência liberal, e cabanos, conservadores ligados à oligarquia. Quando a revolta escapou ao controle das elites que tentaram usá-la, o governo imperial enviou tropas comandadas por Luís Alves de Lima e Silva, futuro Duque de Caxias, que reprimiu o movimento com violência.`,
        keyPoints: [
          '1838–1841, Período Regencial: revolta popular de vaqueiros, pobres livres e escravizados.',
          'Lideranças: Manuel Balaio, Raimundo Gomes e Cosme Bento das Chagas.',
          'Repressão imperial de Luís Alves de Lima e Silva (futuro Caxias).',
        ],
        codeBlock: `CAUSAS: pobreza, recrutamento forçado, abusos locais,
        crise do algodão, disputa bem-te-vis x cabanos
BASE SOCIAL: vaqueiros, sertanejos pobres, escravizados
LÍDERES: Manuel Balaio | Raimundo Gomes | Preto Cosme
DESFECHO: repressão de Lima e Silva (futuro Caxias), 1841`,
      },
      {
        heading: '2. Ciclo do algodão e a Atenas Brasileira',
        body: `A riqueza que sustentou a elite maranhense do fim do século XVIII e do século XIX veio sobretudo do algodão, exportado para a indústria têxtil inglesa, ao lado do arroz. Fazendas no vale do Itapecuru e de outros rios, trabalhadas por escravizados africanos, abasteciam o porto de São Luís, onde comerciantes portugueses e brasileiros concentravam lucros, sobrados e vida urbana refinada.\n\nÉ nesse ambiente que São Luís ganhou o apelido de Atenas Brasileira, pela intensa vida literária e intelectual do século XIX: nomes como João Lisboa, Aluísio Azevedo, Arthur Azevedo, Coelho Neto e Graça Aranha nasceram ou se formaram nesse meio. A banca gosta do contraste: a mesma sociedade que produzia literatura de prestígio nacional assentava sobre escravidão e concentração de renda — e entrou em crise quando o algodão maranhense perdeu competitividade para o dos Estados Unidos e quando a escravidão caminhou para o fim.`,
        keyPoints: [
          'Algodão (e arroz) para exportação sustentaram a elite de São Luís.',
          'Atenas Brasileira: prestígio literário do séc. XIX sobre base escravista.',
          'Crise: concorrência norte-americana e fim da escravidão.',
        ],
      },
      {
        heading: '3. República, Era Vargas e o Maranhão do século XX',
        body: `Com a República, o Maranhão viveu o declínio da economia agroexportadora tradicional, a tentativa de industrialização têxtil em São Luís e a permanência do poder das oligarquias locais, típica da Primeira República. A crise de 1929 e a Era Vargas reorganizaram a política nacional, com interventores nomeados pelo governo federal nos estados e maior presença do Estado na economia.\n\nNo pós-guerra, o nome que marca a política maranhense é Vitorino Freire, cuja longa influência sobre a política estadual, a partir dos anos 1940 e 1950, ficou conhecida como vitorinismo: domínio de uma máquina política sobre cargos, eleições e recursos, com oposição perseguida e forte controle do interior. Para a prova, vitorinismo é sinônimo de oligarquia política duradoura no Maranhão do século XX — não confunda com um movimento popular ou com um partido ideológico moderno.`,
        keyPoints: [
          'Primeira República: oligarquias e declínio do algodão.',
          'Era Vargas: interventores e centralização federal.',
          'Vitorinismo: longa dominação política de Vitorino Freire no pós-guerra.',
        ],
      },
      {
        heading: '4. Grandes projetos, fronteira agrícola e urbanização',
        body: `A partir da segunda metade do século XX, o Maranhão foi incorporado a grandes projetos nacionais: a ferrovia e o porto ligados ao minério de Carajás, no Pará, escoado pelo Porto do Itaqui, em São Luís; o Centro de Lançamento de Alcântara; a expansão da fronteira agrícola no sul do estado, em direção ao cerrado de Balsas, dentro da região do MATOPIBA; e o crescimento de Imperatriz como polo do sudoeste, ligado ao Tocantins.\n\nEsses projetos trouxeram empregos, estradas e urbanização acelerada, mas também conflitos por terra, pressão sobre comunidades indígenas, quilombolas e camponesas e desigualdade entre a capital, os polos dinâmicos e o interior pobre. A FCC costuma cobrar essa leitura dupla: grandes projetos integram o Maranhão à economia nacional, sem eliminar automaticamente a pobreza e os conflitos territoriais.`,
        keyPoints: [
          'Itaqui + Estrada de Ferro Carajás: escoamento do minério do Pará.',
          'Alcântara (lançamentos), Balsas/MATOPIBA (soja), Imperatriz (polo do sudoeste).',
          'Integração econômica convive com conflitos por terra e desigualdade.',
        ],
      },
      {
        heading: '5. Redemocratização e contemporaneidade',
        body: `Com o fim do regime militar e a Constituição de 1988, o Maranhão viveu a redemocratização: eleições diretas para governador, fortalecimento de movimentos sociais — quebradeiras de coco babaçu, quilombolas, indígenas, trabalhadores rurais — e reconhecimento constitucional de direitos territoriais e culturais.\n\nNa contemporaneidade, o estado combina potencial logístico e energético (portos, ferrovias, energia eólica no litoral), agronegócio no sul, extrativismo do babaçu, pesca e turismo nos Lençóis Maranhenses e no centro histórico de São Luís, com indicadores sociais ainda desafiadores em educação, saneamento e renda. Sem números decorados, guarde a interpretação que a banca valoriza: o Maranhão atual é um estado de contrastes, onde modernização econômica e herança de concentração de terra e renda coexistem.`,
        keyPoints: [
          '1988: redemocratização e direitos de povos tradicionais na Constituição.',
          'Economia atual: logística, agronegócio, extrativismo, turismo e energia.',
          'Contraste estrutural: modernização com desigualdade persistente.',
        ],
      },
    ],
    glossary: [
      { term: 'Balaiada', definition: 'Revolta popular maranhense de 1838 a 1841, no Período Regencial.', example: 'Manuel Balaio, Raimundo Gomes e Preto Cosme lideraram a Balaiada.' },
      { term: 'Atenas Brasileira', definition: 'Apelido de São Luís pela vida literária e intelectual do século XIX.', example: 'Aluísio Azevedo é um dos nomes da Atenas Brasileira.' },
      { term: 'Vitorinismo', definition: 'Longo domínio político de Vitorino Freire e seu grupo sobre o Maranhão no século XX.', example: 'O vitorinismo é exemplo de oligarquia política estadual.' },
      { term: 'MATOPIBA', definition: 'Região de fronteira agrícola formada por áreas de Maranhão, Tocantins, Piauí e Bahia.', example: 'Balsas, no sul maranhense, integra o MATOPIBA.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Sobre a Balaiada, é correto afirmar: (A) foi uma revolta de fazendeiros escravistas em defesa do algodão; (B) reuniu vaqueiros, pobres livres e escravizados, e foi reprimida por forças imperiais comandadas por Lima e Silva; (C) resultou na independência do Maranhão; (D) ocorreu durante a Era Vargas.',
      resolution: 'Gabarito: B. A Balaiada (1838–1841) teve base popular e participação de escravizados liderados por Preto Cosme; não defendia a escravidão nem o separatismo. A repressão coube a Luís Alves de Lima e Silva, futuro Duque de Caxias. D erra o século: é revolta do Período Regencial.',
    },
    trap: 'A FCC apresenta a Balaiada como revolta de elites ou como separatista, e troca Caxias por outro comandante. Também confunde Atenas Brasileira (literatura do séc. XIX) com riqueza bem distribuída — era prestígio cultural sobre base escravista.',
    activities: [
      { id: 'ma-b2-a1', type: 'quiz', prompt: 'A Balaiada ocorreu no período:', options: ['Da redemocratização', 'Colonial, em 1684', 'Regencial, entre 1838 e 1841', 'Da Era Vargas'], correctIndex: 2, feedback: 'A Balaiada foi uma das grandes revoltas do Período Regencial, entre 1838 e 1841, no mesmo contexto de outras rebeliões provinciais do Império, como a Cabanagem e a Sabinada.' },
      { id: 'ma-b2-a2', type: 'quiz', prompt: 'Cosme Bento das Chagas, o Preto Cosme, destacou-se na Balaiada como líder de:', options: ['Escravizados fugidos organizados em quilombo armado', 'Tropas imperiais de repressão', 'Fazendeiros de algodão do Itapecuru', 'Comerciantes portugueses de São Luís'], correctIndex: 0, feedback: 'Preto Cosme liderou escravizados fugidos que aderiram à Balaiada, dando ao movimento uma dimensão de luta contra a escravidão — ponto que a banca usa para diferenciar a revolta de simples disputa partidária.' },
      { id: 'ma-b2-a3', type: 'quiz', prompt: 'O apelido Atenas Brasileira, dado a São Luís, refere-se:', options: ['Ao porto exportador de algodão', 'Às universidades criadas na República', 'À arquitetura grega do centro histórico', 'À intensa vida literária e intelectual do século XIX'], correctIndex: 3, feedback: 'São Luís foi chamada de Atenas Brasileira pela produção literária e intelectual do século XIX, com nomes como Aluísio Azevedo e Graça Aranha, sustentada economicamente pelo ciclo do algodão.' },
      { id: 'ma-b2-a4', type: 'quiz', prompt: 'O vitorinismo designa:', options: ['Um movimento popular de vaqueiros', 'O longo domínio político de Vitorino Freire sobre o Maranhão', 'A política de interventores da Era Vargas em todo o Brasil', 'Um programa de industrialização têxtil'], correctIndex: 1, feedback: 'Vitorinismo é o nome do domínio prolongado de Vitorino Freire e seu grupo sobre a política maranhense no século XX, exemplo clássico de oligarquia estadual com controle de cargos e eleições.' },
    ],
  },
  // ---------------------------------------------------------- base-ma-3
  'iprev-ma-base-ma-3': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Um estado de transição: Amazônia, Cerrado e Caatinga',
        body: `A ideia mais cobrada da geografia física maranhense é a de zona de transição. O Maranhão fica no Meio-Norte, entre a Amazônia úmida, a oeste, e o Nordeste semiárido, a leste. Por isso reúne, num mesmo estado, floresta amazônica no oeste, cerrado no sul e no leste, faixas de caatinga e, no centro, a Mata dos Cocais, floresta de transição dominada por palmeiras como o babaçu e a carnaúba.\n\nEssa transição não é uma linha no mapa: os biomas se interpenetram em mosaicos, conforme chuva, solo e relevo. A FCC cobra a associação correta entre região e vegetação — Amazônia no oeste (próximo ao Pará), cerrado no sul (Balsas, Chapada das Mesas), Mata dos Cocais no centro, manguezais e restingas no litoral. Quem decora um único bioma para o estado inteiro erra a questão.`,
        keyPoints: [
          'Maranhão = Meio-Norte, transição Amazônia–Cerrado–Caatinga.',
          'Oeste: Amazônia. Sul: Cerrado. Centro: Mata dos Cocais. Litoral: mangue/restinga.',
          'Biomas em mosaico, não em blocos com fronteira rígida.',
        ],
        codeBlock: `OESTE ....... Floresta Amazônica (mais úmido)
CENTRO ...... Mata dos Cocais (babaçu, carnaúba)
SUL/LESTE ... Cerrado (chapadas, soja em Balsas)
LITORAL ..... Manguezais, restingas, dunas (Lençóis)
EXTREMO LESTE  Influência da Caatinga (mais seco)`,
      },
      {
        heading: '2. Clima tropical com estação seca marcada',
        body: `O clima predominante é o tropical, quente o ano todo, com chuvas concentradas numa estação chuvosa — o chamado inverno maranhense, nos primeiros meses do ano — e uma estação seca bem definida no segundo semestre. A umidade diminui do oeste e do litoral para o leste e o sul interior, onde a seca é mais longa e a vegetação assume feições de cerrado e caatinga.\n\nPara a prova, relacione clima e paisagem: onde chove mais e por mais tempo, floresta; onde a seca se prolonga, cerrado e caatinga; no litoral, a brisa e a umidade sustentam manguezais. Também relacione clima e vida econômica: o calendário agrícola, a pesca, o turismo nos Lençóis (lagoas cheias após as chuvas) e os problemas de estiagem no interior dependem dessa sazonalidade. Não decore médias de temperatura ou milímetros de chuva sem fonte: a banca cobra o padrão e suas consequências, não o número isolado.`,
        keyPoints: [
          'Tropical quente, chuvas concentradas e estação seca marcada.',
          'Umidade cai do oeste/litoral para o leste/sul interior.',
          'Sazonalidade explica agricultura, lagoas dos Lençóis e estiagens.',
        ],
      },
      {
        heading: '3. Relevo: planície costeira, tabuleiros e chapadas',
        body: `O relevo maranhense é, em geral, de altitudes modestas. Junto ao litoral estende-se uma planície costeira larga, com praias, dunas, estuários e manguezais, recortada pelo Golfão Maranhense, onde ficam a ilha de São Luís e as baías de São Marcos e de São José. Para o interior, surgem tabuleiros e superfícies onduladas, e no sul e sudoeste elevam-se chapadas de arenito, como as da região da Chapada das Mesas, com escarpas, cachoeiras e rios de águas claras.\n\nA leitura que a FCC espera é relacional: planície costeira favorece portos, pesca e salinas, mas é vulnerável a inundações e erosão; tabuleiros e chapadas do sul, com solos planos, favoreceram a mecanização da soja; vales fluviais concentraram povoamento e agricultura tradicional. Relevo não é lista de nomes: é explicação de ocupação e economia.`,
        keyPoints: [
          'Litoral: planície, dunas, estuários, Golfão Maranhense.',
          'Interior: tabuleiros; sul: chapadas de arenito (Chapada das Mesas).',
          'Relevo explica portos, soja mecanizada e povoamento nos vales.',
        ],
      },
      {
        heading: '4. Hidrografia: Itapecuru, Mearim e os rios de divisa',
        body: `Dois rios são genuinamente maranhenses, nascem e deságuam dentro do estado: o Itapecuru, que banha Caxias e deságua na baía de São José, junto a São Luís, e o Mearim, um dos mais longos do estado, que recebe o Grajaú e o Pindaré e forma um grande sistema fluvial no centro-norte. Historicamente, o vale do Itapecuru foi o coração do ciclo do algodão, e os rios serviram de vias de transporte antes das rodovias.\n\nOutros rios importantes são de divisa: o Parnaíba separa o Maranhão do Piauí e forma, na foz, o Delta do Parnaíba; o Tocantins marca parte do limite com o Tocantins, banhando Imperatriz e Estreito; o Gurupi separa o estado do Pará. A pegadinha clássica é chamar Parnaíba ou Tocantins de rios exclusivamente maranhenses, ou atribuir ao Maranhão rios de outros estados. Guarde: Itapecuru e Mearim, genuínos; Parnaíba, Tocantins e Gurupi, divisas.`,
        keyPoints: [
          'Genuinamente maranhenses: Itapecuru e Mearim.',
          'Divisas: Parnaíba (PI), Tocantins (TO), Gurupi (PA).',
          'Vale do Itapecuru = antigo coração do algodão.',
        ],
      },
      {
        heading: '5. Lençóis Maranhenses e Chapada das Mesas: paisagens-símbolo',
        body: `Os Lençóis Maranhenses, no litoral norte, formam um vasto campo de dunas de areia branca entrecortado, na estação chuvosa, por lagoas de água doce represadas entre as dunas. É uma paisagem costeira singular, protegida como parque nacional, cuja dinâmica depende do vento que move a areia e da chuva que enche as lagoas — por isso o melhor período de visitação é logo após as chuvas, quando as lagoas estão cheias.\n\nNo sul, a Chapada das Mesas reúne chapadas de arenito, cânions e cachoeiras dos rios que descem para o Tocantins, também protegida como parque nacional. Os dois parques mostram os extremos do estado: litoral de dunas e lagoas, de um lado; cerrado de chapadas e águas claras, do outro. A FCC usa essas paisagens para cobrar bioma, clima e conservação ao mesmo tempo — e para testar se você confunde Lençóis com deserto: não é deserto, chove bastante; as lagoas são justamente prova disso.`,
        keyPoints: [
          'Lençóis: dunas + lagoas de chuva; não é deserto.',
          'Chapada das Mesas: arenito, cachoeiras e cerrado no sul.',
          'Ambos são parques nacionais e polos de ecoturismo.',
        ],
      },
    ],
    glossary: [
      { term: 'Mata dos Cocais', definition: 'Floresta de transição do centro maranhense, dominada por palmeiras como babaçu e carnaúba.', example: 'O extrativismo do babaçu ocorre na Mata dos Cocais.' },
      { term: 'Golfão Maranhense', definition: 'Grande reentrância do litoral onde ficam a ilha de São Luís e as baías de São Marcos e São José.', example: 'O Porto do Itaqui fica na baía de São Marcos.' },
      { term: 'Rio genuinamente maranhense', definition: 'Rio cuja bacia está inteiramente dentro do estado, como Itapecuru e Mearim.', example: 'O Parnaíba não é genuíno: é divisa com o Piauí.' },
      { term: 'Estuário', definition: 'Foz larga de rio onde a água doce se mistura à do mar, com manguezais.', example: 'Os estuários maranhenses sustentam pesca e coleta de caranguejo.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Assinale a associação correta: (A) oeste maranhense — caatinga; (B) sul, região de Balsas — cerrado; (C) centro do estado — floresta amazônica densa; (D) litoral — chapadas de arenito.',
      resolution: 'Gabarito: B. O sul é cerrado, hoje ocupado pela soja do MATOPIBA. O oeste é amazônico, o centro é Mata dos Cocais e o litoral é planície de dunas e manguezais; chapadas ficam no interior sul. A questão cobra o mapa mental da transição de biomas.',
    },
    trap: 'A FCC chama os Lençóis de deserto, atribui um único bioma ao estado inteiro e trata Parnaíba/Tocantins como rios só maranhenses. Também inverte oeste (Amazônia) e leste (mais seco).',
    activities: [
      { id: 'ma-b3-a1', type: 'quiz', prompt: 'A vegetação característica do centro do Maranhão, dominada pelo babaçu, é:', options: ['O pantanal', 'A caatinga', 'A Mata dos Cocais', 'A floresta de araucárias'], correctIndex: 2, feedback: 'A Mata dos Cocais é a floresta de transição do centro maranhense, com babaçu e carnaúba, base do extrativismo das quebradeiras de coco. Ela marca a passagem entre Amazônia, cerrado e caatinga.' },
      { id: 'ma-b3-a2', type: 'quiz', prompt: 'São rios genuinamente maranhenses:', options: ['Itapecuru e Mearim', 'Gurupi e Parnaíba', 'São Francisco e Itapecuru', 'Parnaíba e Tocantins'], correctIndex: 0, feedback: 'Itapecuru e Mearim nascem e deságuam dentro do Maranhão. Parnaíba, Tocantins e Gurupi são rios de divisa com Piauí, Tocantins e Pará, respectivamente — distinção muito cobrada.' },
      { id: 'ma-b3-a3', type: 'quiz', prompt: 'As lagoas dos Lençóis Maranhenses se formam porque:', options: ['O mar invade as dunas na maré alta', 'Rios perenes cortam o campo de dunas', 'É um deserto com oásis subterrâneos', 'A chuva da estação chuvosa fica represada entre as dunas'], correctIndex: 3, feedback: 'Chove bastante no litoral maranhense; na estação chuvosa, a água fica represada entre as dunas formando lagoas de água doce. Por isso os Lençóis não são deserto, apesar da paisagem de areia.' },
      { id: 'ma-b3-a4', type: 'quiz', prompt: 'A Chapada das Mesas, no sul do estado, associa-se a:', options: ['Manguezais e estuários', 'Chapadas de arenito, cachoeiras e cerrado', 'Dunas e lagoas costeiras', 'Floresta amazônica de várzea'], correctIndex: 1, feedback: 'A Chapada das Mesas é paisagem de interior: chapadas de arenito, escarpas e cachoeiras em área de cerrado, bem diferente do litoral de dunas e manguezais do norte do estado.' },
    ],
  },
  // ---------------------------------------------------------- base-ma-4
  'iprev-ma-base-ma-4': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Porto do Itaqui: a porta atlântica do Meio-Norte',
        body: `O Complexo Portuário do Itaqui, na baía de São Marcos, em São Luís, é um dos principais portos do Brasil e a grande porta de saída do Meio-Norte para o Atlântico. Sua posição, próxima às rotas do Atlântico Norte, e suas águas profundas permitem receber navios de grande porte, carregados com minério de ferro vindo de Carajás, grãos do MATOPIBA, combustíveis e outras cargas.\n\nEntenda o papel regional: o Itaqui não serve só ao Maranhão. Ele escoa produção do Pará (minério), do Tocantins, do Piauí e da Bahia agrícola, funcionando como porto de uma hinterlândia ampla. A FCC cobra essa ideia de integração: porto, ferrovias e rodovias formam um corredor logístico que liga o interior produtor ao mercado externo.`,
        keyPoints: [
          'Itaqui: baía de São Marcos, São Luís, águas profundas.',
          'Escoa minério de Carajás e grãos do MATOPIBA.',
          'Porto regional do Meio-Norte, não só do Maranhão.',
        ],
      },
      {
        heading: '2. Ferrovias: Carajás e Norte-Sul',
        body: `A Estrada de Ferro Carajás liga as minas de ferro de Carajás, no Pará, ao terminal da Ponta da Madeira, junto ao Itaqui, em São Luís. É uma ferrovia de carga pesada, construída para o minério, que também transporta passageiros no trajeto. Sem ela, o minério paraense não chegaria ao mar com a mesma competitividade.\n\nA Ferrovia Norte-Sul, por sua vez, corta o estado no sentido norte-sul, ligando o Maranhão ao Tocantins e ao centro do país, com papel crescente no transporte de grãos e combustíveis. Some-se a malha rodoviária — com eixos como a BR-135, que liga São Luís ao interior e ao Piauí, e a BR-010, no sudoeste — e tem-se o desenho logístico que a banca cobra: ferrovia para carga pesada e de longa distância, rodovia para distribuição regional, porto para exportação.`,
        keyPoints: [
          'EFC: minério de Carajás (PA) até a Ponta da Madeira/Itaqui.',
          'Norte-Sul: ligação do Maranhão ao Tocantins e ao Centro-Oeste.',
          'Rodovias distribuem; ferrovias e porto exportam em escala.',
        ],
        codeBlock: `CARAJÁS (PA) --Estrada de Ferro Carajás--> PONTA DA MADEIRA/ITAQUI
MATOPIBA (soja) --Norte-Sul + rodovias--> ITAQUI
ITAQUI --Atlântico--> mercados externos`,
      },
      {
        heading: '3. Polos econômicos: Imperatriz, Balsas, Alcântara e a capital',
        body: `A economia maranhense é policêntrica. São Luís concentra porto, indústria de transformação, comércio, serviços e administração pública. Imperatriz, no sudoeste, às margens do Tocantins e na divisa com o Tocantins, é polo comercial e de serviços de uma vasta região, com indústria ligada à madeira, ao papel e à agropecuária do entorno, vizinha ao polo siderúrgico de Açailândia. Balsas, no sul, é o centro do agronegócio da soja e do milho no cerrado maranhense, dentro do MATOPIBA. Alcântara abriga o Centro de Lançamento, instalação aeroespacial brasileira cuja localização próxima à Linha do Equador favorece lançamentos.\n\nA FCC gosta de trocar as funções desses polos: atribuir o centro de lançamento a São Luís, a soja a Imperatriz ou o porto a Balsas. Guarde o mapa: capital-porto, sudoeste comercial, sul agrícola, Alcântara aeroespacial.`,
        keyPoints: [
          'São Luís: porto, serviços, indústria e governo.',
          'Imperatriz: polo comercial do sudoeste (rio Tocantins).',
          'Balsas: soja do cerrado/MATOPIBA. Alcântara: lançamentos espaciais.',
        ],
      },
      {
        heading: '4. Agronegócio, extrativismo e energia',
        body: `No sul e leste do estado, o cerrado foi incorporado à agricultura mecanizada de soja, milho e algodão, com tecnologia, capital e integração a cadeias globais — é a frente do MATOPIBA. Ao mesmo tempo, grande parte do Maranhão vive de agricultura familiar, pecuária extensiva, pesca artesanal e extrativismo vegetal, sobretudo do babaçu, cuja coleta e quebra mobilizam milhares de famílias, em especial mulheres quebradeiras de coco.\n\nNa energia, o litoral maranhense, com ventos constantes, recebe parques eólicos, e o estado participa da geração hidrelétrica no rio Tocantins, na região de Estreito. A leitura correta para a prova é a da coexistência: agronegócio moderno e extrativismo tradicional, energia renovável e conflitos por terra e água. Reduzir o Maranhão a um só desses polos é o erro que os distratores exploram.`,
        keyPoints: [
          'MATOPIBA: soja/milho mecanizados no cerrado sul.',
          'Babaçu, pesca e agricultura familiar sustentam o interior.',
          'Eólica no litoral e hidrelétrica no Tocantins (Estreito).',
        ],
      },
      {
        heading: '5. População e rede urbana',
        body: `A população maranhense concentra-se sobretudo na faixa litorânea e nos polos regionais: a Região Metropolitana de São Luís, Imperatriz, e cidades médias como Timon (vizinha a Teresina), Caxias, Codó, Bacabal, Santa Inês, Açailândia e Balsas, que funcionam como centros de comércio e serviços para seus entornos. Entre esses polos, há extensas áreas rurais com povoamento disperso.\n\nHistoricamente, o Maranhão foi estado de emigração — maranhenses buscaram trabalho em outras regiões — e também de imigração interna, com a chegada de agricultores e empresários do Sul e do Centro-Oeste para a fronteira agrícola do cerrado. Urbanização acelerada, sem infraestrutura equivalente, gerou periferias precárias nas grandes cidades. Sem decorar números populacionais, guarde o processo: concentração metropolitana e em polos, interior disperso, migrações nos dois sentidos.`,
        keyPoints: [
          'Concentração: Grande São Luís, Imperatriz e cidades médias regionais.',
          'Emigração histórica e imigração para a fronteira agrícola.',
          'Urbanização rápida com déficit de infraestrutura.',
        ],
      },
    ],
    glossary: [
      { term: 'Hinterlândia', definition: 'Área interior atendida por um porto, de onde vêm e para onde vão as cargas.', example: 'A hinterlândia do Itaqui alcança Pará, Tocantins e Piauí.' },
      { term: 'Estrada de Ferro Carajás', definition: 'Ferrovia que liga as minas de Carajás (PA) ao terminal da Ponta da Madeira, em São Luís.', example: 'O minério de ferro chega ao mar pela EFC.' },
      { term: 'Centro de Lançamento de Alcântara', definition: 'Base aeroespacial brasileira em Alcântara (MA), favorecida pela proximidade do Equador.', example: 'Alcântara é o polo aeroespacial do estado.' },
      { term: 'Rede urbana', definition: 'Conjunto hierarquizado de cidades ligadas por fluxos de pessoas, bens e serviços.', example: 'Imperatriz e Balsas são nós da rede urbana maranhense.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'O minério de ferro de Carajás é exportado pelo Maranhão porque: (A) as minas ficam em São Luís; (B) a Estrada de Ferro Carajás liga as minas, no Pará, ao terminal da Ponta da Madeira/Itaqui; (C) o rio Itapecuru é navegável por navios oceânicos; (D) Balsas possui porto marítimo.',
      resolution: 'Gabarito: B. As minas estão no Pará; a ferrovia faz a ligação com o litoral maranhense, onde águas profundas permitem navios de grande porte. Os distratores trocam a localização das minas e inventam porto no interior — padrão típico da FCC.',
    },
    trap: 'A FCC troca funções dos polos (soja em Imperatriz, lançamento em São Luís, porto em Balsas) e sugere que o Itaqui serve só ao Maranhão, quando sua hinterlândia é regional.',
    activities: [
      { id: 'ma-b4-a1', type: 'quiz', prompt: 'O Porto do Itaqui localiza-se:', options: ['Na foz do rio Parnaíba', 'Em Imperatriz, no rio Tocantins', 'Na baía de São Marcos, em São Luís', 'Em Balsas, no sul do estado'], correctIndex: 2, feedback: 'O Itaqui fica na baía de São Marcos, no Golfão Maranhense, em São Luís. Suas águas profundas e a posição atlântica fazem dele o porto de saída do Meio-Norte para o mercado externo.' },
      { id: 'ma-b4-a2', type: 'quiz', prompt: 'A Estrada de Ferro Carajás tem como função principal:', options: ['Transportar minério de ferro de Carajás (PA) ao litoral maranhense', 'Escoar a soja de Balsas para o Piauí', 'Ligar Alcântara à capital', 'Ligar São Luís a Teresina para passageiros'], correctIndex: 0, feedback: 'A EFC foi construída para levar o minério de ferro das minas de Carajás, no Pará, até o terminal da Ponta da Madeira, junto ao Itaqui. É o eixo logístico mais cobrado sobre o Maranhão.' },
      { id: 'ma-b4-a3', type: 'quiz', prompt: 'Balsas destaca-se na economia maranhense como centro de:', options: ['Pesca oceânica e salinas', 'Indústria têxtil colonial', 'Lançamentos aeroespaciais', 'Agronegócio da soja e do milho no cerrado'], correctIndex: 3, feedback: 'Balsas, no sul do estado, é o polo do agronegócio mecanizado do cerrado maranhense, dentro da região do MATOPIBA, com soja e milho voltados também à exportação pelo Itaqui.' },
      { id: 'ma-b4-a4', type: 'quiz', prompt: 'O Centro de Lançamento de Alcântara aproveita, sobretudo:', options: ['As águas profundas da baía de São Marcos', 'A proximidade da Linha do Equador, favorável a lançamentos', 'O cerrado plano para pistas de pouso', 'A foz do rio Mearim'], correctIndex: 1, feedback: 'Alcântara fica próxima ao Equador, o que dá vantagem física aos lançamentos de foguetes e satélites. É a justificativa geográfica clássica cobrada em prova para a escolha do local.' },
    ],
  },
  // ---------------------------------------------------------- territory
  'iprev-ma-territory': {
    readTimeMin: 12,
    sections: [
      {
        heading: '1. Onde fica o Maranhão: Nordeste, Meio-Norte, Atlântico',
        body: `O Maranhão é um estado da Região Nordeste, mas com uma particularidade que define quase tudo o que a FCC cobra sobre ele: ocupa o Meio-Norte, a faixa de transição entre a Amazônia e o Nordeste. Ao norte, é banhado pelo oceano Atlântico, com litoral recortado por baías, estuários e o Golfão Maranhense. A oeste, faz divisa com o Pará; ao sul, com o Tocantins; a leste, com o Piauí.\n\nGuarde o mapa de limites, porque a banca adora incluir um vizinho falso: o Maranhão NÃO faz divisa com Ceará, Bahia, Goiás ou Mato Grosso. São apenas três estados limítrofes — Pará, Tocantins e Piauí — além do Atlântico. Os rios ajudam a fixar: Gurupi a oeste (Pará), Tocantins ao sul e sudoeste, Parnaíba a leste (Piauí).`,
        keyPoints: [
          'Região Nordeste, sub-região do Meio-Norte.',
          'Limites: Pará (oeste), Tocantins (sul), Piauí (leste), Atlântico (norte).',
          'Não limita com CE, BA, GO ou MT — distratores frequentes.',
        ],
        codeBlock: `              OCEANO ATLÂNTICO
        Pará  |   MARANHÃO   |  Piauí
              |              |
              ----- Tocantins -----`,
      },
      {
        heading: '2. Divisão político-administrativa: estado, municípios e capital',
        body: `Como os demais estados brasileiros, o Maranhão organiza-se em municípios, unidades político-administrativas com prefeito e câmara municipal, responsáveis por serviços locais como educação infantil e fundamental, saúde básica, limpeza urbana e ordenamento do solo. São mais de duzentos municípios, de tamanhos e populações muito desiguais: da capital São Luís, cidade grande e sede dos poderes estaduais, a pequenos municípios rurais do interior.\n\nNão confunda divisão político-administrativa com outras regionalizações. Mesorregiões e microrregiões do IBGE são recortes estatísticos e de planejamento; a Região Metropolitana da Grande São Luís é um arranjo de gestão compartilhada entre municípios vizinhos da capital; regiões de saúde ou de educação são recortes setoriais do governo estadual. Cada recorte tem finalidade própria, e a FCC testa se você mistura os critérios.`,
        keyPoints: [
          'Município: unidade político-administrativa com prefeito e câmara.',
          'Mais de duzentos municípios, muito desiguais entre si.',
          'Mesorregião, região metropolitana e região de saúde são recortes distintos.',
        ],
      },
      {
        heading: '3. Mesorregiões: o mapa de planejamento do IBGE',
        body: `Na regionalização clássica do IBGE, o Maranhão divide-se em cinco mesorregiões: Norte Maranhense, onde fica São Luís e o litoral mais povoado; Oeste Maranhense, de influência amazônica, com Imperatriz e Açailândia; Centro Maranhense, da Mata dos Cocais e de cidades como Bacabal e Santa Inês; Leste Maranhense, com Caxias, Codó e Timon, já voltado para o Piauí; e Sul Maranhense, do cerrado e de Balsas.\n\nUse as mesorregiões como mapa mental para associar lugar, bioma e economia: norte litorâneo e metropolitano, oeste amazônico e comercial, centro extrativista, leste de transição para o sertão e para Teresina, sul do agronegócio. Quando a questão citar uma cidade, localize primeiro a mesorregião: metade dos distratores cai só com essa localização.`,
        keyPoints: [
          'Cinco mesorregiões: Norte, Oeste, Centro, Leste e Sul Maranhense.',
          'Associe cada uma a bioma e economia predominantes.',
          'Localizar a cidade na mesorregião elimina distratores.',
        ],
      },
      {
        heading: '4. São Luís e a Grande São Luís',
        body: `A capital, São Luís, fica na ilha de Upaon-Açu, no Golfão Maranhense, entre as baías de São Marcos e de São José. É sede do governo estadual, do porto do Itaqui e do maior conjunto de serviços, universidades, hospitais e comércio do estado. Ao redor, municípios como São José de Ribamar, Paço do Lumiar e Raposa formam, com a capital, a Região Metropolitana da Grande São Luís, onde moradia, trabalho e transporte se misturam no cotidiano.\n\nA posição insular da capital tem consequências práticas cobradas em prova: a ligação com o continente depende de pontes e rodovias sobre o estreito dos Mosquitos, e a expansão urbana pressiona manguezais e áreas de proteção. Capital em ilha, porto em baía profunda e metrópole costeira são três traços que distinguem São Luís das demais capitais nordestinas.`,
        keyPoints: [
          'Capital insular: ilha de Upaon-Açu, entre duas baías.',
          'Grande São Luís: capital + municípios vizinhos integrados.',
          'Ligação com o continente por pontes/rodovias.',
        ],
      },
      {
        heading: '5. Como a FCC cobra localização e limites',
        body: `As questões desse tópico costumam vir em três formatos: identificar o estado limítrofe correto numa lista com intrusos; localizar uma cidade ou atividade na região certa (soja no sul, porto na capital, lançamento em Alcântara); e distinguir tipos de regionalização (administrativa, estatística, metropolitana, cultural). Em todos, o método é o mesmo: desenhe mentalmente o mapa com os três vizinhos e o oceano, posicione as cinco mesorregiões e só então leia as alternativas.\n\nCuidado com a regionalização cultural: dizer que o Maranhão é culturalmente próximo da Amazônia em parte do oeste, ou que o leste se relaciona com o Piauí, não muda a divisão administrativa. Cultura, economia e administração são camadas diferentes do território — a banca ganha ponto de quem as confunde.`,
        keyPoints: [
          'Formatos: vizinho intruso, localização de atividade, tipo de regionalização.',
          'Método: mapa mental com limites e mesorregiões antes das alternativas.',
          'Regionalização cultural não altera a divisão administrativa.',
        ],
      },
    ],
    glossary: [
      { term: 'Meio-Norte', definition: 'Faixa de transição entre Amazônia e Nordeste, onde se situa o Maranhão (e parte do Piauí).', example: 'O Meio-Norte explica a mistura de biomas maranhenses.' },
      { term: 'Mesorregião', definition: 'Recorte regional do IBGE para fins estatísticos e de planejamento, agrupando municípios.', example: 'Balsas fica no Sul Maranhense.' },
      { term: 'Região metropolitana', definition: 'Agrupamento de municípios vizinhos com integração urbana, para gestão de serviços comuns.', example: 'A Grande São Luís reúne a capital e municípios do entorno.' },
      { term: 'Divisa', definition: 'Limite entre estados, frequentemente marcado por rios como Parnaíba e Tocantins.', example: 'O rio Gurupi marca a divisa com o Pará.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'O Maranhão faz divisa com: (A) Pará, Tocantins e Piauí; (B) Pará, Ceará e Bahia; (C) Tocantins, Goiás e Piauí; (D) Piauí, Ceará e Tocantins.',
      resolution: 'Gabarito: A. São três vizinhos: Pará a oeste, Tocantins ao sul e Piauí a leste, além do Atlântico ao norte. Ceará, Bahia e Goiás são os intrusos clássicos que a FCC insere para quem confunde o mapa do Nordeste e do Centro-Oeste.',
    },
    trap: 'Incluir Ceará, Bahia ou Goiás entre os vizinhos do Maranhão e confundir mesorregião do IBGE com divisão político-administrativa ou com região metropolitana.',
    activities: [
      { id: 'ma-ter-a1', type: 'quiz', prompt: 'Assinale o conjunto correto de estados limítrofes do Maranhão:', options: ['Tocantins, Bahia e Piauí', 'Pará, Tocantins e Goiás', 'Pará, Tocantins e Piauí', 'Pará, Ceará e Piauí'], correctIndex: 2, feedback: 'O Maranhão limita-se com Pará a oeste, Tocantins ao sul e Piauí a leste, além do oceano Atlântico ao norte. Ceará, Bahia e Goiás não fazem divisa com o estado, embora apareçam como distratores.' },
      { id: 'ma-ter-a2', type: 'quiz', prompt: 'A capital São Luís situa-se:', options: ['Na ilha de Upaon-Açu, entre as baías de São Marcos e São José', 'Na divisa com o Piauí, junto a Timon', 'No sul do estado, próxima a Balsas', 'No interior, às margens do rio Mearim'], correctIndex: 0, feedback: 'São Luís é capital insular, na ilha de Upaon-Açu, no Golfão Maranhense. Essa posição explica o porto em baía profunda e a dependência de pontes para a ligação com o continente.' },
      { id: 'ma-ter-a3', type: 'quiz', prompt: 'As mesorregiões maranhenses do IBGE são:', options: ['Litoral, Sertão, Agreste e Zona da Mata', 'Amazônia, Cerrado e Caatinga', 'Metropolitana, Portuária e Agrícola', 'Norte, Oeste, Centro, Leste e Sul'], correctIndex: 3, feedback: 'São cinco mesorregiões: Norte, Oeste, Centro, Leste e Sul Maranhense. É um recorte estatístico e de planejamento do IBGE, não a divisão político-administrativa em municípios.' },
      { id: 'ma-ter-a4', type: 'quiz', prompt: 'A Região Metropolitana da Grande São Luís caracteriza-se por:', options: ['Ser um novo estado criado por lei federal', 'Reunir a capital e municípios vizinhos integrados no cotidiano urbano', 'Abranger todo o litoral maranhense', 'Substituir os municípios que a compõem'], correctIndex: 1, feedback: 'A região metropolitana agrupa municípios vizinhos com integração de moradia, trabalho e transporte para gestão compartilhada de serviços. Os municípios continuam existindo, com prefeitos e câmaras próprios.' },
    ],
  },
  // ---------------------------------------------------------- nature
  'iprev-ma-nature': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Solos: do latossolo do cerrado à lama do manguezal',
        body: `Os solos maranhenses acompanham o mosaico de biomas. Nos tabuleiros e chapadas do sul e do leste predominam latossolos e solos arenosos, profundos e planos, mas naturalmente pobres em nutrientes e ácidos — foi a correção com calcário e adubação, somada à mecanização, que viabilizou a soja do cerrado. Nos vales dos rios, solos aluviais mais férteis sustentaram historicamente o algodão, o arroz e a agricultura familiar. No litoral, solos salinos e encharcados dos manguezais sustentam um ecossistema, não lavouras convencionais.\n\nA lição para a prova é que fertilidade natural e aptidão agrícola não são sinônimos: o cerrado virou fronteira agrícola por tecnologia e capital, não por solo rico; e o manguezal, inútil para plantar soja, é essencial para pesca, proteção da costa e reprodução de espécies.`,
        keyPoints: [
          'Cerrado: solos planos, ácidos e pobres — corrigidos por tecnologia.',
          'Vales fluviais: solos aluviais férteis, agricultura tradicional.',
          'Manguezal: solo salino e encharcado, valor ecológico e pesqueiro.',
        ],
      },
      {
        heading: '2. Ecossistemas costeiros: manguezais, restingas, dunas e estuários',
        body: `O litoral maranhense é um dos mais recortados e ricos do Brasil, com extensos manguezais nos estuários, restingas sobre cordões arenosos, praias, dunas e lagoas costeiras. O manguezal funciona como berçário de peixes, camarões e caranguejos, protege a costa da erosão e sustenta comunidades de pescadores e marisqueiras. A restinga fixa a areia e abriga vegetação adaptada ao sal e ao vento.\n\nNos Lençóis Maranhenses, dunas móveis e lagoas sazonais formam um sistema dinâmico: o vento desloca a areia, a chuva enche as lagoas, a fauna se adapta ao ciclo. Tratar esses ambientes como terras vazias ou improdutivas é o erro conceitual que a FCC explora em alternativas sobre ocupação do litoral, portos e turismo.`,
        keyPoints: [
          'Manguezal: berçário de espécies, proteção costeira, pesca artesanal.',
          'Restinga: fixa areia, vegetação adaptada ao sal.',
          'Lençóis: sistema dinâmico de dunas e lagoas de chuva.',
        ],
      },
      {
        heading: '3. Florestas de transição e recursos vegetais',
        body: `No oeste, a floresta amazônica maranhense guarda madeiras, castanha e grande biodiversidade, pressionada pelo avanço da pecuária e da extração madeireira. No centro, a Mata dos Cocais oferece babaçu — coco, óleo, carvão da casca, palha — e carnaúba, de cuja palha se extrai cera. No cerrado do sul, além da agricultura, há frutos e plantas do extrativismo tradicional, como pequi e buriti nas veredas.\n\nEsses recursos sustentam cadeias econômicas inteiras sem derrubar a floresta, quando manejados de forma sustentável. A banca costuma opor extrativismo predatório (derrubada, queimada, extração sem reposição) a extrativismo sustentável (coleta que mantém a planta e o ecossistema), e cobrar o babaçu como recurso-símbolo do Maranhão.`,
        keyPoints: [
          'Oeste: floresta amazônica e seus produtos, sob pressão.',
          'Centro: babaçu e carnaúba da Mata dos Cocais.',
          'Extrativismo sustentável mantém a planta e a renda das famílias.',
        ],
      },
      {
        heading: '4. Água: bacias, várzeas e o regime das chuvas',
        body: `A água organiza a vida maranhense. As bacias do Itapecuru e do Mearim drenam o centro-norte; o Parnaíba, o leste; o Tocantins, o sudoeste. Na estação chuvosa, rios transbordam e formam várzeas e campos inundáveis, como os da Baixada Maranhense, região de lagos e campos entre o Mearim e o litoral, importante para pesca, pecuária extensiva e biodiversidade de aves.\n\nNa estação seca, o nível dos rios cai, lagoas encolhem e o interior mais seco enfrenta escassez. Esse pulso de cheia e vazante é o conceito-chave: ecossistemas e modos de vida tradicionais — pescadores, vazanteiros, criadores — são adaptados a ele. Barragens, desmatamento das margens e poluição alteram o pulso e geram conflitos, tema recorrente nas questões de meio ambiente da FCC.`,
        keyPoints: [
          'Bacias principais: Itapecuru, Mearim, Parnaíba e Tocantins.',
          'Baixada Maranhense: lagos e campos inundáveis entre Mearim e litoral.',
          'Pulso cheia–vazante organiza ecossistemas e modos de vida.',
        ],
        codeBlock: `BACIA        RIO PRINCIPAL     OBSERVAÇÃO
Itapecuru    Itapecuru         genuinamente maranhense
Mearim       Mearim/Grajaú     genuinamente maranhense
Parnaíba     Parnaíba          divisa com o Piauí
Tocantins    Tocantins         divisa com o Tocantins`,
      },
      {
        heading: '5. Recursos minerais e energéticos do território',
        body: `O subsolo e o litoral maranhenses oferecem recursos estratégicos. Há ocorrência de minerais como calcário, gesso e argilas usados na construção civil, além da posição do estado como corredor do minério de ferro de Carajás, extraído no Pará e exportado pelo Itaqui. No litoral, os ventos constantes sustentam parques de energia eólica; no rio Tocantins, a hidrelétrica de Estreito gera energia na divisa com o Tocantins.\n\nA distinção que a prova cobra é entre recurso localizado no estado e recurso que apenas passa por ele: o ferro de Carajás não é maranhense, embora gere empregos e receitas logísticas no Maranhão. Confundir origem e escoamento é distrator clássico.`,
        keyPoints: [
          'Calcário, gesso e argilas: recursos minerais locais.',
          'Ferro de Carajás: extraído no Pará, escoado pelo Maranhão.',
          'Eólica no litoral; hidrelétrica de Estreito no Tocantins.',
        ],
      },
    ],
    glossary: [
      { term: 'Latossolo', definition: 'Solo profundo e bem drenado, comum no cerrado, naturalmente ácido e pobre em nutrientes.', example: 'A soja do sul maranhense exige correção do latossolo.' },
      { term: 'Manguezal', definition: 'Ecossistema costeiro de solos salinos e encharcados, berçário de peixes e crustáceos.', example: 'Pescadores artesanais dependem do manguezal.' },
      { term: 'Baixada Maranhense', definition: 'Região de campos e lagos inundáveis entre o rio Mearim e o litoral.', example: 'A Baixada é importante para pesca e aves migratórias.' },
      { term: 'Várzea', definition: 'Planície inundável às margens de rios, fertilizada pelas cheias.', example: 'Cultivos de vazante aproveitam a várzea após a cheia.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'A expansão da soja no cerrado maranhense foi viabilizada, apesar da baixa fertilidade natural dos solos, principalmente por: (A) chuvas uniformes o ano todo; (B) correção do solo, adubação e mecanização em áreas planas; (C) solos de manguezal ricos em nutrientes; (D) irrigação com água do mar.',
      resolution: 'Gabarito: B. Os latossolos do cerrado são planos e mecanizáveis, mas ácidos e pobres; calcário, fertilizantes e tecnologia tornaram a produção competitiva. As demais alternativas invertem fatos: há estação seca marcada e manguezal não é solo de lavoura.',
    },
    trap: 'A FCC afirma que o cerrado tem solo naturalmente fértil, que manguezal é terra improdutiva sem função e que o ferro exportado pelo Itaqui é extraído no Maranhão.',
    activities: [
      { id: 'ma-nat-a1', type: 'quiz', prompt: 'Os solos do cerrado maranhense caracterizam-se por serem:', options: ['Impossíveis de cultivar em qualquer hipótese', 'Naturalmente ricos e dispensarem adubação', 'Planos e mecanizáveis, mas ácidos e pobres em nutrientes', 'Salinos e encharcados como os do manguezal'], correctIndex: 2, feedback: 'Latossolos e solos arenosos do cerrado são profundos e planos, favoráveis às máquinas, porém ácidos e pobres. A soja só se viabilizou com correção, adubação e tecnologia — ponto central das questões.' },
      { id: 'ma-nat-a2', type: 'quiz', prompt: 'A principal função ecológica do manguezal é:', options: ['Ser berçário de peixes e crustáceos e proteger a costa', 'Produzir madeira para exportação em larga escala', 'Armazenar água doce para irrigação', 'Servir de área para plantio de soja'], correctIndex: 0, feedback: 'O manguezal abriga a reprodução de peixes, camarões e caranguejos, protege o litoral da erosão e sustenta a pesca artesanal. Tratá-lo como terra vazia é o erro que a banca explora.' },
      { id: 'ma-nat-a3', type: 'quiz', prompt: 'A Baixada Maranhense é conhecida por:', options: ['Dunas e lagoas dos Lençóis', 'Floresta amazônica densa de terra firme', 'Chapadas de arenito e cachoeiras', 'Campos e lagos inundáveis, com pesca e pecuária extensiva'], correctIndex: 3, feedback: 'Entre o Mearim e o litoral, a Baixada reúne lagos e campos que inundam na estação chuvosa, sustentando pesca, criação extensiva e grande diversidade de aves adaptadas ao pulso das águas.' },
      { id: 'ma-nat-a4', type: 'quiz', prompt: 'Sobre o minério de ferro exportado pelo Itaqui, é correto dizer que ele:', options: ['É extraído em minas de São Luís', 'Vem de Carajás, no Pará, pela Estrada de Ferro Carajás', 'É retirado dos manguezais do Golfão', 'Chega de navio pelo rio Itapecuru'], correctIndex: 1, feedback: 'O ferro é paraense, de Carajás, e apenas escoa pelo Maranhão, pela ferrovia até a Ponta da Madeira/Itaqui. Distinguir origem do recurso e corredor de escoamento é cobrança recorrente da FCC.' },
    ],
  },
  // ---------------------------------------------------------- population
  'iprev-ma-population': {
    readTimeMin: 12,
    sections: [
      {
        heading: '1. Como a população muda: natalidade, mortalidade e migração',
        body: `A dinâmica demográfica de qualquer estado resulta de três componentes: nascimentos, mortes e migrações. No Maranhão, como no Brasil, a mortalidade caiu ao longo do século XX com saneamento, vacinas e assistência médica, e a natalidade também diminuiu com urbanização, escolarização feminina e acesso a métodos contraceptivos. O resultado é crescimento populacional mais lento e envelhecimento gradual da população.\n\nPara o IPREV-MA, esse tema tem ligação direta com a previdência: população que envelhece significa, com o tempo, mais aposentados e pensionistas em relação aos servidores ativos que contribuem. A FCC pode cobrar essa relação conceitual — transição demográfica e sustentabilidade previdenciária — sem pedir número algum. Guarde o processo, não a estatística decorada.`,
        keyPoints: [
          'Componentes: natalidade, mortalidade e migração.',
          'Transição demográfica: queda de mortalidade e de natalidade, envelhecimento.',
          'Envelhecimento pressiona o equilíbrio dos regimes de previdência.',
        ],
      },
      {
        heading: '2. Distribuição: concentração no litoral e nos polos, interior disperso',
        body: `A população maranhense não se distribui de forma uniforme. Concentra-se na Grande São Luís, em Imperatriz e nas cidades médias que comandam regiões — Timon, Caxias, Codó, Bacabal, Santa Inês, Açailândia, Balsas, entre outras. Fora desses polos, predomina povoamento rural disperso, em povoados, assentamentos, comunidades quilombolas e aldeias indígenas.\n\nPopulação total, sozinha, não diz nada sobre essa distribuição: dois municípios com o mesmo número de habitantes podem ter realidades opostas se um é urbano e denso e o outro é rural e extenso. Densidade demográfica, taxa de urbanização e hierarquia urbana são os conceitos que a banca cobra para ler o mapa populacional.`,
        keyPoints: [
          'Concentração metropolitana e em polos regionais.',
          'Interior com povoamento disperso e comunidades tradicionais.',
          'Leia densidade e urbanização, não só população total.',
        ],
      },
      {
        heading: '3. Migrações: saída histórica e chegada à fronteira agrícola',
        body: `O Maranhão tem longa história de emigração: gerações de maranhenses partiram para o Pará, para o Centro-Oeste, para o Sudeste e para outras frentes de trabalho, em busca de emprego e renda. Ao mesmo tempo, o estado recebeu migrantes: agricultores e empresários do Sul e do Centro-Oeste que ocuparam o cerrado de Balsas e do sul a partir das últimas décadas do século XX, além de fluxos para Imperatriz e para a capital.\n\nMigração não é só deslocamento: ela altera a demanda por escolas, saúde, moradia e transporte nas cidades de destino, esvazia áreas de origem e mistura culturas. Nas questões, identifique sempre direção do fluxo, motivo predominante (trabalho, terra, serviços) e efeito sobre origem e destino.`,
        keyPoints: [
          'Emigração histórica para outras regiões do país.',
          'Imigração para o cerrado agrícola e para os polos urbanos.',
          'Analise direção, motivo e efeitos na origem e no destino.',
        ],
      },
      {
        heading: '4. Urbanização e rede urbana maranhense',
        body: `A urbanização maranhense acelerou-se na segunda metade do século XX, com a saída do campo, a industrialização localizada, os grandes projetos e a expansão dos serviços. São Luís tornou-se metrópole regional; Imperatriz comanda o sudoeste e áreas do Tocantins e do Pará; Timon vive integrada a Teresina, capital do Piauí, do outro lado do rio Parnaíba; cidades médias atendem seus entornos com comércio, saúde e educação.\n\nUrbanização rápida sem planejamento gera periferias com déficit de saneamento, transporte e moradia, além de pressão sobre manguezais e áreas de risco. A leitura da FCC é crítica e conceitual: urbanizar não é sinônimo de desenvolver; importa a qualidade da infraestrutura e o acesso a serviços.`,
        keyPoints: [
          'Metrópole: São Luís. Polo do sudoeste: Imperatriz. Timon integrada a Teresina.',
          'Cidades médias comandam regiões do interior.',
          'Urbanização sem infraestrutura gera periferias precárias.',
        ],
        codeBlock: `METRÓPOLE ....... São Luís (Grande São Luís)
POLO REGIONAL ... Imperatriz (sudoeste)
CIDADES MÉDIAS .. Timon, Caxias, Codó, Bacabal,
                  Santa Inês, Açailândia, Balsas
INTERIOR ........ povoados e comunidades dispersas`,
      },
      {
        heading: '5. Estrutura etária, previdência e políticas públicas',
        body: `Quando a natalidade cai e a expectativa de vida aumenta, a pirâmide etária se alarga no topo: cresce a proporção de idosos. Para um instituto de previdência estadual, isso significa planejar benefícios de aposentadoria e pensão por períodos mais longos, com base de contribuintes que cresce mais devagar. É a ponte entre geografia da população e o trabalho do técnico previdenciário.\n\nAo mesmo tempo, o Maranhão ainda tem grande contingente de jovens demandando educação e primeiro emprego, e desigualdades regionais de acesso a serviços. Políticas públicas eficazes leem essa estrutura: onde estão crianças, idosos, trabalhadores informais e comunidades tradicionais, e que serviço cada grupo demanda. Sem números decorados, a banca cobra exatamente essa capacidade de leitura.`,
        keyPoints: [
          'Envelhecimento: mais idosos, benefícios por mais tempo.',
          'Jovens numerosos: demanda por educação e emprego.',
          'Política pública se planeja pela estrutura e distribuição da população.',
        ],
      },
    ],
    glossary: [
      { term: 'Transição demográfica', definition: 'Passagem de altas taxas de natalidade e mortalidade para taxas baixas, com envelhecimento populacional.', example: 'A transição demográfica pressiona a previdência.' },
      { term: 'Densidade demográfica', definition: 'Relação entre população e área, que mostra concentração ou dispersão.', example: 'A Grande São Luís tem densidade muito maior que o interior rural.' },
      { term: 'Taxa de urbanização', definition: 'Proporção da população que vive em áreas urbanas.', example: 'A urbanização maranhense acelerou no século XX.' },
      { term: 'Hierarquia urbana', definition: 'Ordenação das cidades por tamanho e alcance dos serviços que oferecem.', example: 'Imperatriz atende municípios de três estados.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'O envelhecimento da população maranhense, decorrente da queda da natalidade e do aumento da expectativa de vida, tende a: (A) reduzir a demanda por aposentadorias; (B) aumentar o tempo de pagamento de benefícios e exigir planejamento previdenciário; (C) eliminar a necessidade de escolas; (D) concentrar toda a população na capital.',
      resolution: 'Gabarito: B. Mais idosos vivendo por mais tempo significam benefícios pagos por períodos maiores, enquanto a base de contribuintes cresce mais devagar. É a relação conceitual entre transição demográfica e previdência que a FCC pode cobrar do candidato ao IPREV-MA.',
    },
    trap: 'A FCC trata população total como se mostrasse distribuição, apresenta urbanização como sinônimo automático de desenvolvimento e inverte os fluxos migratórios maranhenses.',
    activities: [
      { id: 'ma-pop-a1', type: 'quiz', prompt: 'A transição demográfica caracteriza-se por:', options: ['Concentração de toda a população nas capitais', 'Aumento simultâneo de natalidade e mortalidade', 'Queda da mortalidade e da natalidade, com envelhecimento populacional', 'Fim das migrações internas'], correctIndex: 2, feedback: 'Na transição demográfica, primeiro cai a mortalidade e depois a natalidade; o crescimento desacelera e a população envelhece, com efeitos diretos sobre saúde, educação e previdência.' },
      { id: 'ma-pop-a2', type: 'quiz', prompt: 'Sobre os fluxos migratórios maranhenses, é correto afirmar:', options: ['Há emigração histórica e também imigração para a fronteira agrícola do cerrado', 'As migrações ocorrem apenas entre municípios vizinhos', 'Migrantes do Sul ocuparam os manguezais do litoral', 'O estado só recebe migrantes, nunca perde população'], correctIndex: 0, feedback: 'O Maranhão perdeu população por emigração ao longo do século XX e, ao mesmo tempo, recebeu agricultores e empresários para o cerrado de Balsas e fluxos para Imperatriz e a capital.' },
      { id: 'ma-pop-a3', type: 'quiz', prompt: 'Timon destaca-se na rede urbana por:', options: ['Abrigar o Centro de Lançamento', 'Ser o maior porto do estado', 'Ser a capital do estado', 'Viver integrada a Teresina, do outro lado do rio Parnaíba'], correctIndex: 3, feedback: 'Timon, na divisa com o Piauí, forma um contínuo urbano com Teresina, compartilhando trabalho, comércio e serviços. É exemplo de integração urbana que atravessa a divisa estadual.' },
      { id: 'ma-pop-a4', type: 'caso_pratico', prompt: 'Uma prefeitura planeja serviços apenas pela população total do município, sem olhar distribuição e idade. O erro principal é:', options: ['Usar dados do IBGE', 'Ignorar densidade, urbanização e estrutura etária, que definem a demanda real', 'Consultar a população', 'Planejar serviços públicos'], correctIndex: 1, feedback: 'População total não mostra onde as pessoas estão nem o que demandam. Densidade, grau de urbanização e estrutura etária é que indicam necessidade de escolas, saúde, transporte e previdência em cada lugar.' },
    ],
  },
  // ---------------------------------------------------------- economy
  'iprev-ma-economy': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Os três setores na economia maranhense',
        body: `Organize a economia do estado pelos setores. O primário reúne agricultura, pecuária, pesca, extrativismo e mineração: soja e milho do cerrado, arroz e mandioca da agricultura familiar, gado extensivo, babaçu, pescado artesanal. O secundário transforma: indústrias de alimentos, papel e celulose, siderurgia no entorno de Açailândia, construção civil, beneficiamento de grãos e de coco. O terciário presta serviços: comércio, transporte, educação, saúde, administração pública, turismo e serviços portuários.\n\nNas cidades, predomina o terciário; no interior, o primário ainda emprega grande parte da população, muitas vezes de forma informal ou familiar. A FCC cobra a classificação correta de cada atividade e a percepção de que os setores se encadeiam: o babaçu coletado no primário vira óleo na indústria e é vendido pelo comércio.`,
        keyPoints: [
          'Primário: agricultura, pecuária, pesca, extrativismo, mineração.',
          'Secundário: transformação industrial e construção.',
          'Terciário: comércio, serviços, governo e turismo.',
        ],
        codeBlock: `PRIMÁRIO .... soja, mandioca, gado, babaçu, pesca
SECUNDÁRIO .. óleo de babaçu, papel, siderurgia, alimentos
TERCIÁRIO ... comércio, porto, saúde, educação, turismo`,
      },
      {
        heading: '2. Agricultura: agronegócio do cerrado e agricultura familiar',
        body: `Duas agriculturas convivem no Maranhão. No sul e leste, o agronegócio mecanizado de soja, milho e algodão, integrado a cadeias globais e ao porto do Itaqui, dentro da região do MATOPIBA. No restante do estado, a agricultura familiar produz mandioca, arroz, milho, feijão e hortaliças, muitas vezes em roças de corte e queima, assentamentos e comunidades tradicionais, abastecendo mercados locais e a alimentação das próprias famílias.\n\nA pecuária extensiva ocupa grandes áreas, sobretudo no oeste e no centro, e frequentemente avança sobre floresta e cerrado. Os conflitos entre agronegócio, pecuária e comunidades tradicionais por terra e água são parte estrutural dessa economia — e tema que a banca apresenta em alternativas de interpretação, não de decoreba.`,
        keyPoints: [
          'MATOPIBA: soja/milho mecanizados para mercado global.',
          'Agricultura familiar: mandioca, arroz, feijão para mercados locais.',
          'Pecuária extensiva e conflitos por terra completam o quadro.',
        ],
      },
      {
        heading: '3. Extrativismo, pesca e indústria',
        body: `O extrativismo do babaçu é a atividade-símbolo do interior maranhense: famílias, especialmente mulheres quebradeiras de coco, coletam e quebram o coco, vendendo amêndoas para a indústria de óleo e usando palha, casca e mesocarpo. A pesca artesanal, em rios, lagos da Baixada e no litoral de manguezais, sustenta comunidades inteiras e abastece feiras e mercados.\n\nA indústria concentra-se em polos: São Luís e entorno (alimentos, bebidas, metalurgia, serviços portuários), Açailândia e Imperatriz (siderurgia, papel e celulose, madeira), além de beneficiadoras de grãos e de babaçu espalhadas pelo interior. É uma industrialização localizada, não generalizada: grande parte dos municípios vive de agropecuária, comércio local e transferências de renda.`,
        keyPoints: [
          'Babaçu: extrativismo com protagonismo das quebradeiras de coco.',
          'Pesca artesanal em rios, lagos e manguezais.',
          'Indústria em polos: capital, Açailândia/Imperatriz, beneficiamento.',
        ],
      },
      {
        heading: '4. Comércio, serviços e turismo',
        body: `O comércio e os serviços empregam a maior parte da população urbana, das feiras e mercados municipais aos shoppings e serviços especializados da capital e de Imperatriz. A administração pública tem peso importante na renda de muitos municípios pequenos, onde prefeitura, escolas e postos de saúde estão entre os maiores empregadores formais — realidade que o candidato ao serviço público estadual deve compreender.\n\nO turismo cresce a partir de três atrativos principais: os Lençóis Maranhenses, o centro histórico de São Luís, reconhecido como patrimônio mundial, e as festas populares, como o São João com o bumba meu boi. Turismo gera renda, mas exige infraestrutura, qualificação e cuidado com ecossistemas frágeis e com as comunidades locais.`,
        keyPoints: [
          'Serviços e comércio lideram o emprego urbano.',
          'Setor público é empregador central em municípios pequenos.',
          'Turismo: Lençóis, centro histórico de São Luís e festas juninas.',
        ],
      },
      {
        heading: '5. Informalidade, renda e desigualdade regional',
        body: `Grande parte dos trabalhadores maranhenses está na informalidade ou em ocupações de baixa renda: agricultura familiar, extrativismo, pesca, comércio ambulante, serviços domésticos e construção. Isso significa menor cobertura previdenciária contributiva e maior dependência de políticas sociais — outra ponte direta com o trabalho do IPREV-MA e com a seguridade social.\n\nRegionalmente, a renda concentra-se na capital, em Imperatriz, no sul agrícola e nos corredores logísticos, enquanto municípios do centro e do leste enfrentam maiores dificuldades. A leitura correta, para a prova, é a de uma economia diversificada e desigual: moderna em alguns polos, tradicional e informal em grande parte do território.`,
        keyPoints: [
          'Informalidade ampla reduz cobertura previdenciária contributiva.',
          'Renda concentrada em polos e corredores logísticos.',
          'Economia diversificada, mas territorialmente desigual.',
        ],
      },
    ],
    glossary: [
      { term: 'Setor primário', definition: 'Atividades que extraem ou produzem matéria-prima: agricultura, pecuária, pesca, extrativismo, mineração.', example: 'A coleta do babaçu é atividade primária.' },
      { term: 'Agricultura familiar', definition: 'Produção agropecuária conduzida pela família, com mão de obra predominantemente familiar.', example: 'Mandioca e arroz de roças familiares abastecem feiras locais.' },
      { term: 'Informalidade', definition: 'Trabalho sem registro e sem cobertura plena de direitos e previdência.', example: 'Vendedores ambulantes e muitos extrativistas são informais.' },
      { term: 'Cadeia produtiva', definition: 'Sequência de etapas da matéria-prima ao produto final e sua comercialização.', example: 'Babaçu: coleta, quebra, óleo industrial e venda no comércio.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Classifique corretamente: (A) coleta do babaçu — setor terciário; (B) produção de óleo de babaçu em fábrica — setor secundário; (C) venda do óleo no supermercado — setor primário; (D) pesca artesanal — setor secundário.',
      resolution: 'Gabarito: B. Coleta e pesca são primárias; transformar amêndoa em óleo é indústria, setor secundário; vender no comércio é terciário. A FCC embaralha as etapas da mesma cadeia produtiva para testar a classificação.',
    },
    trap: 'Reduzir a economia maranhense à soja ou ao porto, classificar extrativismo como indústria e tratar turismo e serviços como atividades secundárias.',
    activities: [
      { id: 'ma-eco-a1', type: 'quiz', prompt: 'A coleta e a quebra do coco babaçu pelas quebradeiras são atividades do setor:', options: ['Quaternário, alta tecnologia', 'Terciário', 'Primário, extrativismo vegetal', 'Secundário, indústria pesada'], correctIndex: 2, feedback: 'Coletar produto da natureza é extrativismo, atividade primária. Só quando a amêndoa vira óleo em fábrica é que se entra no setor secundário, e a venda no comércio pertence ao terciário.' },
      { id: 'ma-eco-a2', type: 'quiz', prompt: 'O agronegócio mecanizado de soja concentra-se:', options: ['No cerrado do sul do estado, região de Balsas, no MATOPIBA', 'Na ilha de São Luís', 'Na Baixada Maranhense inundável', 'Nos manguezais do litoral norte'], correctIndex: 0, feedback: 'A soja mecanizada ocupa os chapadões de cerrado do sul maranhense, com Balsas como centro, integrada ao MATOPIBA e ao escoamento pelo porto do Itaqui.' },
      { id: 'ma-eco-a3', type: 'quiz', prompt: 'Em muitos municípios pequenos do interior, um dos maiores empregadores formais é:', options: ['O setor portuário', 'A indústria aeroespacial', 'A indústria automobilística', 'A administração pública, com escolas e saúde'], correctIndex: 3, feedback: 'Prefeituras, escolas e serviços de saúde estão entre os principais empregadores formais dos municípios pequenos, o que dá ao setor público peso central na renda local e na previdência municipal e estadual.' },
      { id: 'ma-eco-a4', type: 'quiz', prompt: 'Os principais atrativos turísticos maranhenses são:', options: ['Estações de esqui e vinícolas', 'Lençóis Maranhenses, centro histórico de São Luís e festas populares', 'Praias de águas frias do sul', 'Cânions do rio São Francisco'], correctIndex: 1, feedback: 'Dunas e lagoas dos Lençóis, o casario colonial do centro histórico ludovicense e o São João com bumba meu boi formam o tripé do turismo maranhense cobrado em prova.' },
    ],
  },
  // ---------------------------------------------------------- infrastructure
  'iprev-ma-infrastructure': {
    readTimeMin: 12,
    sections: [
      {
        heading: '1. Por que infraestrutura decide a economia de um estado',
        body: `Infraestrutura é o conjunto de redes que fazem o território funcionar: transportes, portos, energia, água, saneamento e comunicações. Sem ela, a produção não chega ao mercado, o custo do frete consome o lucro e serviços como saúde e educação não alcançam a população. Com ela, regiões antes isoladas se integram a cadeias produtivas nacionais e globais.\n\nNo Maranhão, a infraestrutura é desigual: corredores modernos ligam Carajás ao Itaqui e o cerrado agrícola aos portos, enquanto estradas vicinais precárias isolam comunidades rurais na estação chuvosa e o saneamento básico ainda falta em grande parte dos municípios. A FCC cobra essa leitura: infraestrutura como condição de desenvolvimento, não como garantia automática dele.`,
        keyPoints: [
          'Infraestrutura: transporte, porto, energia, água, saneamento, comunicações.',
          'Corredores modernos coexistem com isolamento rural e déficit de saneamento.',
          'Infraestrutura possibilita desenvolvimento; não o garante sozinha.',
        ],
      },
      {
        heading: '2. Portos: Itaqui, Ponta da Madeira e Alumar',
        body: `O complexo portuário da baía de São Marcos reúne terminais com funções distintas. O Porto do Itaqui, público, movimenta cargas variadas: grãos, combustíveis, fertilizantes, cargas gerais. O terminal da Ponta da Madeira, ligado à Estrada de Ferro Carajás, é especializado no minério de ferro. Há ainda terminal voltado à indústria do alumínio instalada no entorno da capital. Juntos, formam um dos maiores complexos portuários do país em movimentação.\n\nA vantagem natural é a profundidade da baía, que recebe navios de grande calado sem dragagem tão intensa quanto em outros portos, somada à posição próxima às rotas do Atlântico Norte. A banca troca as funções dos terminais: minério é Ponta da Madeira/EFC; cargas diversas e grãos, Itaqui.`,
        keyPoints: [
          'Itaqui: porto público, cargas variadas e grãos.',
          'Ponta da Madeira: terminal do minério de Carajás.',
          'Baía profunda e posição atlântica são as vantagens naturais.',
        ],
      },
      {
        heading: '3. Ferrovias e rodovias: os corredores do estado',
        body: `Duas ferrovias estruturam o Maranhão. A Estrada de Ferro Carajás traz o minério do Pará ao litoral, cruzando o oeste e o norte do estado. A Ferrovia Norte-Sul corta o estado de norte a sul, ligando a região de Açailândia e Imperatriz ao Tocantins e ao centro do país, com papel crescente para grãos e combustíveis. Ferrovia é o modal da carga pesada e de longa distância: minério, grãos, combustível.\n\nNas rodovias, eixos como a BR-135 ligam São Luís ao interior e ao Piauí; a BR-010 atende o sudoeste, na direção de Brasília; a BR-230 cruza o sul, na região de Balsas; e a BR-222 liga o norte ao Ceará passando pelo interior. Rodovia distribui o que a ferrovia e o porto movimentam em escala, mas estradas de terra precárias ainda isolam povoados na época das chuvas.`,
        keyPoints: [
          'EFC: minério. Norte-Sul: grãos e ligação ao centro do país.',
          'BR-135: capital–interior–Piauí. BR-010: sudoeste. BR-230: sul.',
          'Modal certo para cada carga: ferrovia escala, rodovia distribui.',
        ],
        codeBlock: `MINÉRIO ..... Carajás (PA) -EFC-> Ponta da Madeira
GRÃOS ....... MATOPIBA -Norte-Sul/rodovias-> Itaqui
DISTRIBUIÇÃO  rodovias federais e estaduais
ISOLAMENTO .. estradas vicinais na estação chuvosa`,
      },
      {
        heading: '4. Energia: eólica no litoral, hidrelétrica no Tocantins',
        body: `A matriz energética que atende o Maranhão combina fontes locais e do sistema interligado nacional. No litoral, ventos fortes e constantes sustentam parques eólicos, que geram energia renovável e arrendam terras de comunidades costeiras — com benefícios e conflitos que a banca pode explorar. No rio Tocantins, a hidrelétrica de Estreito, na divisa com o Tocantins, gera energia a partir do grande rio de divisa. Há ainda geração térmica e a distribuição, que precisa alcançar municípios distantes e comunidades rurais.\n\nEnergia é infraestrutura produtiva: indústria, porto, irrigação e refrigeração de pescado dependem dela. Ao mesmo tempo, grandes obras energéticas alteram rios, terras e modos de vida, exigindo licenciamento e compensações.`,
        keyPoints: [
          'Eólica: ventos do litoral maranhense.',
          'Hidrelétrica de Estreito: rio Tocantins, divisa estadual.',
          'Energia sustenta indústria e serviços; grandes obras geram impactos.',
        ],
      },
      {
        heading: '5. Saneamento, água e comunicações: o déficit silencioso',
        body: `Nem toda infraestrutura é obra grandiosa. Água tratada, esgotamento sanitário, coleta de lixo e internet de qualidade são redes que decidem saúde, educação e oportunidade — e são justamente as mais deficitárias em grande parte dos municípios maranhenses, sobretudo nas periferias urbanas e na zona rural.\n\nPara o servidor público, essa é a infraestrutura do cotidiano: posto de saúde sem água tratada, escola sem conectividade e bairro sem esgoto aparecem como doença, evasão e informalidade. A FCC valoriza candidatos que distinguem infraestrutura logística, voltada à exportação, de infraestrutura social, voltada à qualidade de vida — e percebem que o estado avançou mais na primeira que na segunda.`,
        keyPoints: [
          'Água, esgoto, lixo e internet decidem saúde e educação.',
          'Déficit maior nas periferias e na zona rural.',
          'Infraestrutura logística avançou mais que a social.',
        ],
      },
    ],
    glossary: [
      { term: 'Modal de transporte', definition: 'Meio de transporte: rodoviário, ferroviário, aquaviário, aéreo.', example: 'Minério em longa distância pede modal ferroviário.' },
      { term: 'Calado', definition: 'Profundidade que um navio ocupa abaixo da linha da água; portos profundos recebem navios maiores.', example: 'A baía de São Marcos recebe navios de grande calado.' },
      { term: 'Corredor logístico', definition: 'Conjunto integrado de vias e terminais que liga produção e mercado.', example: 'Carajás–EFC–Itaqui é um corredor logístico.' },
      { term: 'Saneamento básico', definition: 'Água tratada, esgotamento sanitário, coleta de lixo e drenagem urbana.', example: 'Saneamento é infraestrutura social essencial.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Para escoar grande volume de soja do sul maranhense até o exterior, a combinação mais adequada é: (A) estradas vicinais e pequenos barcos fluviais; (B) rodovias e Ferrovia Norte-Sul até o Porto do Itaqui; (C) transporte aéreo de cargas; (D) oleodutos até São Luís.',
      resolution: 'Gabarito: B. Grãos em grande volume pedem ferrovia e porto de águas profundas, com rodovias alimentando o corredor. Avião é caro para commodity, oleoduto transporta líquidos e estradas vicinais não dão escala — a questão cobra adequação de modal.',
    },
    trap: 'Trocar as funções de Itaqui e Ponta da Madeira, atribuir ao avião ou à rodovia o transporte de minério em escala e afirmar que grande obra, por si só, elimina pobreza e déficit de saneamento.',
    activities: [
      { id: 'ma-inf-a1', type: 'quiz', prompt: 'O terminal da Ponta da Madeira, junto ao Itaqui, é especializado em:', options: ['Lançamento de satélites', 'Turismo de cruzeiros', 'Embarque do minério de ferro de Carajás', 'Pesca artesanal'], correctIndex: 2, feedback: 'A Ponta da Madeira é o terminal do minério trazido pela Estrada de Ferro Carajás. O Itaqui, porto público vizinho, movimenta cargas variadas, como grãos, combustíveis e fertilizantes.' },
      { id: 'ma-inf-a2', type: 'quiz', prompt: 'A Ferrovia Norte-Sul é importante para o Maranhão porque:', options: ['Conecta o estado ao Tocantins e ao centro do país, para grãos e combustíveis', 'Transporta apenas passageiros urbanos', 'Substitui o Porto do Itaqui', 'Liga São Luís ao Ceará pelo litoral'], correctIndex: 0, feedback: 'A Norte-Sul corta o estado no sentido norte-sul e integra o Maranhão ao Tocantins e ao Centro-Oeste, compondo o corredor de escoamento de grãos até o litoral.' },
      { id: 'ma-inf-a3', type: 'quiz', prompt: 'Os parques eólicos maranhenses localizam-se sobretudo:', options: ['Na Baixada inundável', 'Às margens do rio Itapecuru', 'Nas chapadas do sul', 'No litoral, aproveitando ventos constantes'], correctIndex: 3, feedback: 'O litoral maranhense tem ventos fortes e regulares, condição ideal para geração eólica. Os parques ocupam áreas costeiras e geram debates sobre arrendamento de terras de comunidades locais.' },
      { id: 'ma-inf-a4', type: 'caso_pratico', prompt: 'Um município recebe uma grande rodovia de exportação, mas continua sem água tratada e esgoto. A leitura correta é:', options: ['Desenvolvimento completo foi alcançado', 'Houve avanço logístico sem infraestrutura social equivalente', 'Rodovia substitui saneamento', 'Saneamento é desnecessário onde há porto'], correctIndex: 1, feedback: 'Infraestrutura logística e infraestrutura social são dimensões diferentes. Corredores de exportação podem avançar enquanto água, esgoto e saúde seguem deficitários — contraste típico cobrado pela FCC.' },
    ],
  },
  // ---------------------------------------------------------- environment
  'iprev-ma-environment': {
    readTimeMin: 12,
    sections: [
      {
        heading: '1. Desenvolvimento sustentável: conceito e aplicação ao Maranhão',
        body: `Desenvolvimento sustentável é o que atende às necessidades do presente sem comprometer a capacidade das futuras gerações de atender às suas, equilibrando dimensões econômica, social e ambiental. Não é sinônimo de não produzir: é produzir com limites, tecnologia limpa, repartição de benefícios e proteção dos ecossistemas que sustentam a própria economia.\n\nNo Maranhão, o conceito se aplica a dilemas concretos: expandir soja sem derrubar cerrado e floresta remanescentes; gerar energia eólica sem expulsar comunidades costeiras; receber turistas nos Lençóis sem degradar dunas e lagoas; explorar o babaçu mantendo as palmeiras em pé. A FCC cobra a aplicação do conceito a casos, não a definição decorada isolada.`,
        keyPoints: [
          'Sustentável: presente atendido sem comprometer o futuro.',
          'Três dimensões: econômica, social e ambiental.',
          'Aplicação a casos concretos é o que a banca cobra.',
        ],
      },
      {
        heading: '2. Biodiversidade maranhense: o valor da transição de biomas',
        body: `Por reunir Amazônia, cerrado, caatinga, Mata dos Cocais e ecossistemas costeiros, o Maranhão abriga biodiversidade de vários biomas num só estado: aves migratórias nos campos da Baixada e nos manguezais, peixes e crustáceos nos estuários, fauna do cerrado nas chapadas do sul, espécies florestais no oeste amazônico. Áreas de transição costumam ser especialmente ricas, porque somam espécies de ambientes vizinhos.\n\nEssa riqueza é também econômica: pesca, extrativismo, turismo de natureza e serviços ambientais como regulação do clima e da água dependem dela. Perder biodiversidade é perder base produtiva, não apenas paisagem bonita — argumento central nas questões ambientais bem formuladas.`,
        keyPoints: [
          'Transição de biomas = biodiversidade somada.',
          'Manguezais, Baixada, cerrado e floresta abrigam fauna distinta.',
          'Biodiversidade sustenta pesca, extrativismo e turismo.',
        ],
      },
      {
        heading: '3. Impactos: desmatamento, queimadas, poluição e ocupação do litoral',
        body: `Os principais impactos ambientais maranhenses são conhecidos: desmatamento da floresta amazônica e do cerrado para pecuária e agricultura, queimadas que degradam solo e ar, assoreamento e poluição de rios por esgoto urbano e resíduos, ocupação irregular de manguezais e restingas nas periferias litorâneas, e pressão de grandes obras sobre comunidades e ecossistemas.\n\nCada impacto tem causa e consequência encadeadas: derrubar mata ciliar assoreia o rio, que perde peixes, que empobrece o pescador. A banca monta alternativas com a cadeia invertida ou com um único culpado simplista. Treine ler impacto como processo: atividade, alteração ambiental, efeito social e econômico.`,
        keyPoints: [
          'Desmatamento e queimadas: floresta e cerrado sob pressão.',
          'Rios: esgoto, assoreamento e perda de pesca.',
          'Litoral: ocupação de manguezal e restinga gera risco e degradação.',
        ],
        codeBlock: `ATIVIDADE -> ALTERAÇÃO -> EFEITO
derrubada da mata ciliar -> assoreamento -> menos peixes
esgoto sem tratamento -> poluição do rio -> doença e perda de pesca
ocupação do manguezal -> perda do berçário -> queda do pescado`,
      },
      {
        heading: '4. Unidades de conservação e proteção legal',
        body: `A proteção ambiental se faz, entre outros instrumentos, por unidades de conservação: parques nacionais como o dos Lençóis Maranhenses e o da Chapada das Mesas, reservas extrativistas onde comunidades tradicionais usam recursos de forma sustentável, áreas de proteção ambiental e terras indígenas e quilombolas, que também conservam ecossistemas. Cada categoria tem regras próprias: parque é de proteção integral, com visitação controlada; reserva extrativista admite moradia e uso sustentável por populações tradicionais.\n\nConfundir as categorias é erro clássico: nem toda área protegida proíbe presença humana, e nem toda presença humana é permitida em parque. Some-se o licenciamento ambiental, exigido para obras e atividades impactantes, com estudos e medidas de mitigação e compensação.`,
        keyPoints: [
          'Parque nacional: proteção integral, visitação controlada.',
          'Reserva extrativista: uso sustentável por comunidades tradicionais.',
          'Licenciamento: estudo, mitigação e compensação de impactos.',
        ],
      },
      {
        heading: '5. Mudanças climáticas e vulnerabilidade maranhense',
        body: `As mudanças climáticas afetam o Maranhão por vários caminhos: elevação do nível do mar e erosão em trechos do litoral baixo, chuvas mais irregulares com enchentes e estiagens mais severas, calor crescente nas cidades e pressão sobre a agricultura familiar e a pesca. Comunidades pobres, ribeirinhas e costeiras são as mais vulneráveis, porque dependem diretamente dos recursos naturais e têm menos infraestrutura de proteção.\n\nAdaptar-se significa proteger manguezais que amortecem o mar, recuperar matas ciliares, planejar a ocupação urbana fora de áreas de risco e diversificar fontes de renda e energia. A FCC pode cobrar essa relação entre clima, território e justiça social de forma conceitual, sem exigir dados numéricos.`,
        keyPoints: [
          'Litoral baixo: erosão e avanço do mar.',
          'Chuvas irregulares: enchentes e estiagens mais severas.',
          'Comunidades tradicionais e pobres são as mais vulneráveis.',
        ],
      },
    ],
    glossary: [
      { term: 'Desenvolvimento sustentável', definition: 'Desenvolvimento que equilibra economia, sociedade e ambiente, sem comprometer as futuras gerações.', example: 'Turismo controlado nos Lençóis busca ser sustentável.' },
      { term: 'Unidade de conservação', definition: 'Área legalmente protegida para conservar ecossistemas, com regras conforme a categoria.', example: 'Lençóis e Chapada das Mesas são parques nacionais.' },
      { term: 'Reserva extrativista', definition: 'Área protegida onde comunidades tradicionais usam recursos de forma sustentável.', example: 'Pescadores artesanais vivem e trabalham em reservas extrativistas costeiras.' },
      { term: 'Mitigação', definition: 'Medidas para reduzir impactos ambientais de uma atividade ou obra.', example: 'Recuperar mata ciliar mitiga o assoreamento do rio.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Uma empresa propõe ocupar manguezal para instalar galpões, alegando gerar empregos. Pela ótica do desenvolvimento sustentável, a proposta é problemática porque: (A) emprego nunca deve ser gerado no litoral; (B) destrói berçário de peixes e proteção costeira, prejudicando pesca e comunidades; (C) manguezal não tem função ambiental; (D) galpões são proibidos em todo o estado.',
      resolution: 'Gabarito: B. Sustentabilidade não proíbe produzir, mas exige considerar o custo ambiental e social: sem manguezal, caem pescado, renda de pescadores e proteção contra erosão. As demais alternativas exageram ou negam a função do ecossistema.',
    },
    trap: 'A FCC iguala sustentabilidade a proibição total de produzir, afirma que toda área protegida expulsa moradores e trata crescimento econômico como se eliminasse a necessidade de conservação.',
    activities: [
      { id: 'ma-env-a1', type: 'quiz', prompt: 'Desenvolvimento sustentável significa:', options: ['Proteger apenas parques nacionais', 'Parar toda atividade econômica', 'Equilibrar economia, sociedade e ambiente, preservando o futuro', 'Crescer primeiro e limpar depois, sem limites'], correctIndex: 2, feedback: 'Sustentabilidade é equilíbrio entre produzir, incluir socialmente e conservar ecossistemas, sem comprometer as futuras gerações. Não é proibição de produzir nem crescimento sem limites.' },
      { id: 'ma-env-a2', type: 'quiz', prompt: 'Numa reserva extrativista, em regra:', options: ['Comunidades tradicionais vivem e usam recursos de forma sustentável', 'Instalam-se indústrias pesadas', 'O acesso é livre para desmatamento', 'É proibida qualquer presença humana'], correctIndex: 0, feedback: 'A reserva extrativista protege o ecossistema justamente mantendo as comunidades tradicionais e seu uso sustentável dos recursos, diferente do parque de proteção integral.' },
      { id: 'ma-env-a3', type: 'quiz', prompt: 'A derrubada da mata ciliar de um rio tende a causar:', options: ['Elevação do nível do mar', 'Formação de dunas costeiras', 'Aumento da pesca', 'Assoreamento, piora da água e redução dos peixes'], correctIndex: 3, feedback: 'Sem vegetação nas margens, a chuva carrega solo para o leito, assoreando o rio e degradando o habitat dos peixes. É a cadeia de impactos que a banca cobra em sequência correta.' },
      { id: 'ma-env-a4', type: 'quiz', prompt: 'Diante das mudanças climáticas, são especialmente vulneráveis no Maranhão:', options: ['Somente moradores de chapadas altas', 'Comunidades costeiras e ribeirinhas dependentes de recursos naturais', 'Apenas grandes indústrias', 'Nenhuma população, pois o clima não muda'], correctIndex: 1, feedback: 'Quem vive da pesca, da roça e de áreas baixas do litoral e dos rios sente primeiro enchentes, estiagens e avanço do mar, e tem menos infraestrutura para se proteger.' },
    ],
  },
  // ---------------------------------------------------------- peoples
  'iprev-ma-peoples': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Quem são os povos e comunidades tradicionais',
        body: `Povos indígenas, comunidades quilombolas e outras comunidades tradicionais — quebradeiras de coco babaçu, pescadores artesanais, ribeirinhos, vazanteiros, sertanejos de fundo de pasto, entre outros — são grupos com organização social própria, cultura e modos de vida ligados ao território e aos recursos naturais. Não são resquícios do passado: são sujeitos contemporâneos, com direitos reconhecidos pela Constituição de 1988.\n\nO Maranhão tem presença marcante de todos eles: povos indígenas no oeste e centro-oeste do estado, como os Guajajara (Tenetehara) e os Kaapor; grande número de comunidades quilombolas em várias regiões; quebradeiras de coco na Mata dos Cocais; pescadores e marisqueiras no litoral e na Baixada. A FCC cobra respeito conceitual: cada povo tem história e organização próprias, não formam um bloco homogêneo.`,
        keyPoints: [
          'Indígenas, quilombolas, quebradeiras, pescadores, ribeirinhos e outros.',
          'Grupos contemporâneos, com direitos constitucionais.',
          'Cada povo tem organização e história próprias.',
        ],
      },
      {
        heading: '2. Povos indígenas: território, cultura e direitos',
        body: `Os povos indígenas maranhenses ocupam terras indígenas reconhecidas, sobretudo na faixa de floresta do oeste, onde mantêm línguas, rituais, roças, caça, pesca e coleta, em contato variado com a sociedade envolvente. A Constituição reconhece aos indígenas sua organização social, costumes, línguas e crenças, e os direitos originários sobre as terras que tradicionalmente ocupam, cabendo à União demarcá-las e protegê-las.\n\nEssas terras são também áreas de conservação: onde há terra indígena demarcada e protegida, a floresta tende a permanecer em pé. As ameaças recorrentes são invasões para madeira, garimpo, grilagem e pecuária. Para a prova, guarde: direito originário significa que o direito é anterior ao Estado brasileiro, não uma concessão dele.`,
        keyPoints: [
          'Terras indígenas sobretudo no oeste florestal do estado.',
          'CF/88: direitos originários, demarcação pela União.',
          'Terra indígena protegida conserva floresta e biodiversidade.',
        ],
      },
      {
        heading: '3. Comunidades quilombolas: da resistência à titulação',
        body: `Comunidades quilombolas são grupos formados, em sua origem, por africanos escravizados que fugiram e constituíram territórios de liberdade, somados a descendentes que mantêm cultura, parentesco e uso comum da terra. No Maranhão escravista do algodão, os quilombos foram numerosos, e hoje o estado reúne grande quantidade de comunidades quilombolas reconhecidas, em regiões como a Baixada, o litoral e o vale do Itapecuru.\n\nA Constituição, no artigo 68 do Ato das Disposições Constitucionais Transitórias, reconhece aos remanescentes de quilombos a propriedade definitiva das terras que ocupam, cabendo ao Estado emitir os títulos. O processo de reconhecimento e titulação é longo e disputado, porque envolve terras valorizadas e conflitos com fazendeiros e empresas. A banca cobra o fundamento constitucional e o sentido histórico: quilombo é resistência e territorialidade, não apenas fuga isolada.`,
        keyPoints: [
          'Origem na resistência à escravidão; cultura e uso comum da terra.',
          'ADCT, art. 68: propriedade definitiva e titulação pelo Estado.',
          'Titulação lenta e conflituosa é parte do tema.',
        ],
      },
      {
        heading: '4. Quebradeiras de coco, pescadores e ribeirinhos',
        body: `As quebradeiras de coco babaçu são mulheres do interior maranhense que coletam e quebram o coco, sustentando famílias e defendendo o livre acesso aos babaçuais contra cercamentos de fazendas. Sua luta gerou leis municipais e estaduais de proteção ao babaçu e tornou-se símbolo da defesa dos bens comuns. Pescadores artesanais e marisqueiras vivem de rios, lagos e manguezais, com conhecimento fino dos ciclos das águas e das espécies. Ribeirinhos e vazanteiros plantam nas margens e várzeas conforme a cheia e a vazante.\n\nEsses grupos mostram que território, para comunidades tradicionais, não é só propriedade individual registrada: é espaço de trabalho, cultura, parentesco e reprodução da vida, muitas vezes de uso comum. Cercar o babaçual ou poluir o rio atinge, ao mesmo tempo, renda, alimentação e identidade.`,
        keyPoints: [
          'Quebradeiras: defesa do livre acesso aos babaçuais.',
          'Pescadores e ribeirinhos: vida organizada pelo ciclo das águas.',
          'Território tradicional é uso comum, cultura e sustento.',
        ],
        codeBlock: `GRUPO            TERRITÓRIO/RECURSO        DIREITO EM JOGO
Indígenas        terras indígenas          direitos originários (CF)
Quilombolas      terras de quilombo        titulação (ADCT art. 68)
Quebradeiras     babaçuais de uso comum    livre acesso ao coco
Pescadores       rios, lagos, manguezais   pesca artesanal e defeso`,
      },
      {
        heading: '5. Conflitos, políticas públicas e o papel do servidor',
        body: `Os conflitos que envolvem esses povos giram em torno de terra, água e recursos: expansão do agronegócio e da pecuária, grandes obras, mineração, cercamento de áreas comuns e invasões. Do outro lado, políticas públicas de demarcação, titulação, saúde indígena, educação escolar diferenciada, compras públicas da agricultura familiar e proteção social buscam efetivar direitos.\n\nPara o técnico previdenciário, o tema aparece no atendimento: segurados e dependentes podem ser indígenas, quilombolas, pescadores ou extrativistas, com documentos, línguas e modos de vida que exigem atendimento respeitoso e sem preconceito. A FCC, em prova de conhecimentos do estado, cobra a postura cidadã e o conhecimento dos direitos, não estereótipos.`,
        keyPoints: [
          'Conflitos por terra, água e recursos comuns.',
          'Políticas de demarcação, titulação, saúde e educação diferenciadas.',
          'Atendimento público respeitoso à diversidade é parte do cargo.',
        ],
      },
    ],
    glossary: [
      { term: 'Direitos originários', definition: 'Direitos dos povos indígenas sobre suas terras, anteriores à formação do Estado brasileiro e reconhecidos pela Constituição.', example: 'A União demarca terras indígenas por dever constitucional.' },
      { term: 'Quilombo', definition: 'Território de resistência formado por africanos escravizados e seus descendentes, com cultura e uso comum da terra.', example: 'Comunidades quilombolas maranhenses buscam titulação de suas terras.' },
      { term: 'Babaçu livre', definition: 'Defesa do livre acesso das quebradeiras aos babaçuais, mesmo em terras cercadas.', example: 'Leis municipais protegem o babaçu livre em várias cidades.' },
      { term: 'Uso comum', definition: 'Forma coletiva de usar terra e recursos, típica de comunidades tradicionais.', example: 'Babaçuais e pesqueiros são frequentemente de uso comum.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Sobre comunidades quilombolas, é correto afirmar: (A) são grupos sem direito a terra, por não terem registro individual; (B) a Constituição reconhece aos remanescentes de quilombos a propriedade das terras que ocupam, com titulação pelo Estado; (C) existiram apenas no período colonial; (D) confundem-se com aldeias indígenas.',
      resolution: 'Gabarito: B, conforme o artigo 68 do ADCT. Quilombolas são comunidades contemporâneas, com cultura e territorialidade próprias, distintas dos povos indígenas. A ausência de título individual é justamente o que a titulação coletiva deve corrigir.',
    },
    trap: 'Tratar povos tradicionais como homogêneos ou como passado, negar direitos territoriais constitucionais e confundir quilombo com aldeia indígena ou com simples fuga sem organização.',
    activities: [
      { id: 'ma-peo-a1', type: 'quiz', prompt: 'Os direitos dos povos indígenas sobre suas terras são chamados originários porque:', options: ['Valem apenas para áreas urbanas', 'Foram criados por lei municipal recente', 'São anteriores ao Estado brasileiro e reconhecidos pela Constituição', 'Dependem de compra registrada em cartório'], correctIndex: 2, feedback: 'A Constituição reconhece que o direito indígena à terra é originário, isto é, anterior à formação do Estado, cabendo à União demarcar e proteger essas terras.' },
      { id: 'ma-peo-a2', type: 'quiz', prompt: 'O fundamento constitucional da titulação de terras quilombolas está:', options: ['No artigo 68 do ADCT da Constituição de 1988', 'Em decreto do período colonial', 'Na legislação portuária', 'No Código Civil, sobre usucapião urbana'], correctIndex: 0, feedback: 'O artigo 68 do Ato das Disposições Constitucionais Transitórias reconhece a propriedade definitiva das terras ocupadas por remanescentes de quilombos, com emissão de títulos pelo Estado.' },
      { id: 'ma-peo-a3', type: 'quiz', prompt: 'A luta das quebradeiras de coco babaçu defende principalmente:', options: ['O cercamento das áreas comuns', 'A proibição do extrativismo', 'A derrubada dos babaçuais para plantar soja', 'O livre acesso aos babaçuais e a preservação das palmeiras'], correctIndex: 3, feedback: 'As quebradeiras defendem o babaçu livre: acesso aos babaçuais mesmo onde há cercas, e a manutenção das palmeiras em pé, base de renda, alimentação e cultura de milhares de famílias.' },
      { id: 'ma-peo-a4', type: 'quiz', prompt: 'Para comunidades tradicionais, território significa sobretudo:', options: ['Apenas um lote com escritura individual', 'Espaço de trabalho, cultura, parentesco e uso comum dos recursos', 'Área sem qualquer regra de uso', 'Propriedade exclusiva do governo federal'], correctIndex: 1, feedback: 'O território tradicional articula sustento, cultura e relações sociais, frequentemente com uso comum de babaçuais, pesqueiros e roças. Reduzi-lo a escritura individual apaga essa dimensão coletiva.' },
    ],
  },
  // ---------------------------------------------------------- colonial
  'iprev-ma-colonial': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. O território antes dos europeus: povos originários',
        body: `Antes da colonização, o atual Maranhão era habitado por numerosos povos indígenas, entre eles grupos tupinambás no litoral e povos de outras línguas no interior, que viviam de roças de mandioca e milho, caça, pesca, coleta e comércio entre si. Não havia terra vazia: havia aldeias, caminhos, roças e redes de troca que os europeus encontraram e tentaram controlar.\n\nA colonização significou, para esses povos, guerras, epidemias de doenças trazidas da Europa, escravização, aldeamentos missionários e perda de terras. Ao mesmo tempo, indígenas resistiram, fugiram para o interior, negociaram alianças e transmitiram conhecimentos — alimentos, técnicas, nomes de lugares e rios — que permanecem na cultura maranhense. A FCC cobra essa dupla leitura: violência colonial e protagonismo indígena, sem romantizar nem apagar.`,
        keyPoints: [
          'Território povoado por nações indígenas antes de 1500.',
          'Colonização: guerra, epidemias, escravização e perda de terras.',
          'Resistência e herança cultural indígena persistem.',
        ],
      },
      {
        heading: '2. Franceses, portugueses e holandeses: a disputa pelo litoral',
        body: `A fundação de São Luís por franceses em 1612, no projeto da França Equinocial de Daniel de La Touche, e sua retomada pelos portugueses em 1615 abriram o período colonial maranhense. Seguiu-se a criação do Estado do Maranhão e Grão-Pará em 1621, separado do Estado do Brasil e ligado diretamente a Lisboa, e, décadas depois, a ocupação holandesa de São Luís entre 1641 e 1644.\n\nSão Luís tornou-se capital, porto e centro de poder: sede de governadores, câmara municipal de homens bons, ordens religiosas, comerciantes e senhores de escravizados. Do litoral, a ocupação avançou pelos rios — Itapecuru, Mearim, Pindaré — e pelo interior pecuarista, em processo lento e violento de tomada de terras indígenas.`,
        keyPoints: [
          '1612 França Equinocial; 1615 retomada portuguesa; 1621 Estado separado.',
          '1641–1644 ocupação holandesa de São Luís.',
          'Ocupação avança do litoral pelos rios e pelo interior.',
        ],
        codeBlock: `1612  Fundação francesa de São Luís
1615  Retomada portuguesa
1621  Estado do Maranhão e Grão-Pará
1641-1644  Ocupação holandesa
1684  Revolta de Beckman
1755  Companhia Geral (era pombalina) e algodão em expansão`,
      },
      {
        heading: '3. Economia colonial: drogas do sertão, gado e depois algodão',
        body: `No século XVII, a economia maranhense baseou-se na coleta de drogas do sertão — cacau, cravo, canela e outras especiarias da floresta —, na pesca, em roças de subsistência e na criação de gado que avançava pelo interior, em especial pelos campos e vales. Era uma economia pobre em comparação com o açúcar pernambucano e baiano, dependente do trabalho indígena escravizado ou aldeado, o que gerava conflito permanente entre colonos e jesuítas.\n\nNo século XVIII, as reformas do Marquês de Pombal e a Companhia Geral de Comércio do Grão-Pará e Maranhão estimularam algodão e arroz para exportação, com crédito, navios e escravizados africanos. São Luís enriqueceu, fazendas se multiplicaram nos vales fluviais e a sociedade escravista se consolidou — base econômica da Atenas Brasileira do século seguinte.`,
        keyPoints: [
          'Séc. XVII: drogas do sertão, gado, dependência do trabalho indígena.',
          'Conflito colonos x jesuítas pelo controle dos indígenas.',
          'Séc. XVIII: algodão e arroz com capital e escravizados africanos.',
        ],
      },
      {
        heading: '4. Sociedade colonial: hierarquia, escravidão e vida urbana',
        body: `A sociedade colonial maranhense era hierárquica e escravista: no topo, autoridades da Coroa, grandes comerciantes e fazendeiros; no meio, artesãos, pequenos comerciantes, funcionários e lavradores livres pobres; na base, a massa de escravizados indígenas e africanos e seus descendentes, além de libertos que lutavam por espaço. Cor da pele, origem e riqueza definiam direitos e prestígio.\n\nSão Luís concentrava igrejas, conventos, sobrados de azulejos, mercados e o porto. A cultura que se formou misturava matrizes portuguesa, indígena e africana — na língua, na comida, nas festas e nas religiões — sob dominação europeia. Entender essa mistura desigual é essencial para compreender a cultura maranhense atual, do bumba meu boi ao Tambor de Mina.`,
        keyPoints: [
          'Hierarquia por riqueza, origem e cor, sobre base escravista.',
          'São Luís: porto, sobrados, igrejas e comércio colonial.',
          'Cultura de matrizes portuguesa, indígena e africana, sob dominação.',
        ],
      },
      {
        heading: '5. Crise do sistema colonial e caminho para 1823',
        body: `No fim do século XVIII e início do XIX, ideias iluministas, a independência dos Estados Unidos, a Revolução Francesa e a revolta de escravizados no Haiti abalaram o mundo colonial. No Brasil, a vinda da família real em 1808 abriu os portos e aproximou o centro do poder. No Maranhão, a elite comercial de São Luís, enriquecida pelo algodão e ligada a Lisboa, resistiu às mudanças e, em 1822, à Independência.\n\nA adesão tardia de 1823, sob pressão de Lorde Cochrane, inseriu o Maranhão no Império do Brasil como província, mas sem romper a estrutura escravista e concentradora herdada da colônia. Essa continuidade explica tensões que explodiriam na Balaiada, poucos anos depois.`,
        keyPoints: [
          'Crise colonial: ideias novas e abalos no mundo atlântico.',
          'Elite ludovicense ligada a Lisboa resiste em 1822.',
          '1823: adesão ao Império sem ruptura da estrutura escravista.',
        ],
      },
    ],
    glossary: [
      { term: 'Drogas do sertão', definition: 'Produtos florestais coletados para exportação, como cacau, cravo e canela.', example: 'A coleta dependia do trabalho e do conhecimento indígenas.' },
      { term: 'Aldeamento', definition: 'Povoação indígena organizada por missionários, sob controle religioso e colonial.', example: 'Jesuítas administravam aldeamentos e disputavam indígenas com colonos.' },
      { term: 'Homens bons', definition: 'Elite local que compunha as câmaras municipais coloniais.', example: 'Comerciantes e fazendeiros eram os homens bons de São Luís.' },
      { term: 'Era pombalina', definition: 'Período das reformas do Marquês de Pombal, que estimularam algodão e arroz no Maranhão.', example: 'A Companhia Geral de Comércio é marco da era pombalina.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'A economia maranhense do século XVII caracterizou-se por: (A) grandes engenhos de açúcar como os de Pernambuco; (B) coleta de drogas do sertão e criação de gado, com forte dependência do trabalho indígena; (C) indústria têxtil mecanizada; (D) mineração de ouro em larga escala.',
      resolution: 'Gabarito: B. Antes do algodão do século XVIII, o Maranhão vivia de coleta florestal, gado e roças, disputando mão de obra indígena com os jesuítas. Açúcar de engenho, indústria e ouro são realidades de outras regiões e épocas — distratores por transplante.',
    },
    trap: 'Apresentar o território como vazio antes da colonização, atribuir ao Maranhão colonial a economia açucareira pernambucana ou a mineração mineira, e esquecer a separação administrativa do Estado do Maranhão e Grão-Pará.',
    activities: [
      { id: 'ma-col-a1', type: 'quiz', prompt: 'Antes da colonização europeia, o território do atual Maranhão:', options: ['Era ocupado apenas por franceses', 'Era vazio e sem ocupação humana', 'Era habitado por numerosos povos indígenas com aldeias e roças', 'Pertencia ao Império Inca'], correctIndex: 2, feedback: 'Povos indígenas numerosos viviam no litoral e no interior, com agricultura, caça, pesca e comércio. A ideia de terra vazia serviu para justificar a tomada colonial e deve ser rejeitada.' },
      { id: 'ma-col-a2', type: 'quiz', prompt: 'O conflito entre colonos e jesuítas no Maranhão colonial girava em torno:', options: ['Do controle e da escravização dos indígenas', 'Da fundação de São Luís pelos franceses', 'Do porto do Itaqui', 'Da energia eólica'], correctIndex: 0, feedback: 'Colonos queriam indígenas escravizados para suas fazendas e coletas; jesuítas os reuniam em aldeamentos e resistiam ao cativeiro, embora também os submetessem ao controle missionário.' },
      { id: 'ma-col-a3', type: 'quiz', prompt: 'A expansão do algodão e do arroz no século XVIII foi impulsionada por:', options: ['A Proclamação da República', 'A Estrada de Ferro Carajás', 'A Revolta de Beckman', 'As reformas pombalinas e a Companhia Geral de Comércio'], correctIndex: 3, feedback: 'Na era pombalina, a Companhia Geral de Comércio do Grão-Pará e Maranhão forneceu crédito, transporte e escravizados africanos, ligando a produção maranhense ao mercado europeu.' },
      { id: 'ma-col-a4', type: 'quiz', prompt: 'São Luís colonial destacava-se como:', options: ['Polo de lançamentos espaciais', 'Capital, porto e centro comercial e administrativo', 'Cidade mineradora do interior', 'Aldeia indígena sem presença europeia'], correctIndex: 1, feedback: 'São Luís concentrava governo, câmara municipal, ordens religiosas, comerciantes e o porto exportador, sendo o centro de poder da sociedade colonial maranhense.' },
    ],
  },
  // ---------------------------------------------------------- slavery
  'iprev-ma-slavery': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Escravidão indígena: a primeira forma de cativeiro',
        body: `Nos primeiros séculos de colonização, a mão de obra escravizada no Maranhão foi majoritariamente indígena. Colonos organizavam expedições de apresamento, compravam cativos de guerras entre povos indígenas e disputavam com os jesuítas o controle dos aldeados. A Coroa oscilou entre proibir e tolerar o cativeiro indígena, conforme a pressão dos colonos e das ordens religiosas.\n\nA escravidão indígena, somada a epidemias e guerras, dizimou populações inteiras do litoral e desorganizou sociedades originárias. Reconhecer esse processo corrige a ideia de que escravidão no Brasil foi apenas africana: no Maranhão setecentista, ela começou e se sustentou por muito tempo sobre indígenas.`,
        keyPoints: [
          'Séc. XVII: escravidão predominantemente indígena.',
          'Apresamento, guerras e epidemias dizimaram povos do litoral.',
          'Coroa oscilava entre proibição e tolerância do cativeiro.',
        ],
      },
      {
        heading: '2. Escravidão africana e o tráfico atlântico',
        body: `Com a expansão do algodão e do arroz no século XVIII, cresceu a importação de africanos escravizados, trazidos pelo tráfico atlântico para trabalhar nas fazendas dos vales do Itapecuru, do Mearim e de outros rios, nos engenhos, nas casas de São Luís e nos serviços urbanos. Africanos de diversas origens — entre eles povos de língua jeje, nagô e banto — trouxeram línguas, religiões, técnicas agrícolas, músicas e culinárias que moldaram a cultura maranhense.\n\nA escravidão era sistema econômico e de dominação: pessoas tratadas como mercadoria, famílias separadas, violência como instrumento de controle. Ao mesmo tempo, escravizados resistiam de muitas formas: fugas, quilombos, negociações, preservação religiosa e cultural, revoltas. A Balaiada, com a participação de escravizados liderados por Preto Cosme, é expressão maranhense dessa resistência.`,
        keyPoints: [
          'Séc. XVIII: tráfico africano alimenta algodão e arroz.',
          'Africanos trouxeram culturas que formaram o Maranhão.',
          'Resistência: fugas, quilombos, religião, revoltas.',
        ],
      },
      {
        heading: '3. O ciclo do algodão: fazendas, porto e riqueza concentrada',
        body: `O ciclo do algodão ligou o Maranhão à indústria têxtil inglesa: fazendas escravistas produziam a fibra, descaroçadores e prensas a preparavam, tropas e barcos fluviais a levavam a São Luís, e navios a exportavam para a Europa. Comerciantes, fazendeiros e autoridades acumularam riqueza, construíram sobrados e financiaram a vida cultural da Atenas Brasileira.\n\nA riqueza, porém, era concentrada e dependente: dependia do preço internacional, da concorrência do algodão norte-americano, produzido também com escravidão em escala maior, e da manutenção do cativeiro. Quando esses pilares ruíram, ao longo do século XIX, a economia maranhense entrou em longa crise. A FCC cobra essa estrutura: ciclo econômico, trabalho escravizado e dependência externa andam juntos.`,
        keyPoints: [
          'Algodão para a indústria inglesa, via porto de São Luís.',
          'Riqueza concentrada em comerciantes e fazendeiros.',
          'Dependência de preços externos e da escravidão.',
        ],
        codeBlock: `FAZENDA (trabalho escravizado) -> RIO/ESTRADA -> SÃO LUÍS
-> NAVIO -> INDÚSTRIA TÊXTIL INGLESA
Crise: concorrência dos EUA + fim do tráfico e da escravidão`,
      },
      {
        heading: '4. Abolição sem inclusão: o pós-1888 maranhense',
        body: `O tráfico atlântico foi proibido em 1850 e a escravidão, abolida em 1888, no processo nacional que incluiu leis graduais e pressão do movimento abolicionista e dos próprios escravizados. No Maranhão, como no restante do Brasil, a abolição não veio acompanhada de terra, educação ou reparação para os libertos: muitos permaneceram nas fazendas em condições precárias, migraram para as cidades ou formaram comunidades quilombolas e camponesas.\n\nAs consequências de longo prazo — concentração de terra, racismo, desigualdade de renda e de acesso a serviços — atravessam a história maranhense até o presente e aparecem nas lutas quilombolas por titulação e nas políticas de igualdade racial. Para a prova, abolição é marco jurídico, não solução social automática.`,
        keyPoints: [
          '1850 fim do tráfico; 1888 abolição da escravidão.',
          'Libertos sem terra nem reparação: exclusão persistente.',
          'Heranças: concentração fundiária e desigualdade racial.',
        ],
      },
      {
        heading: '5. Memória, cultura afro-maranhense e o que a FCC cobra',
        body: `A presença africana e afrodescendente marca profundamente o Maranhão: no Tambor de Mina e no Tambor de Crioula, no bumba meu boi, na culinária, no vocabulário, nas festas e nas comunidades quilombolas. Reconhecer essa matriz é parte do conhecimento do estado que o edital exige, tanto quanto datas e rios.\n\nNas questões, a banca testa três coisas: a sequência escravidão indígena, escravidão africana e ciclo do algodão; a relação entre riqueza cultural da Atenas Brasileira e base escravista; e a resistência negra, dos quilombos à Balaiada. Alternativas que separam economia de escravidão, ou que apresentam a abolição como inclusão completa, devem ser descartadas.`,
        keyPoints: [
          'Matriz africana: religião, música, culinária, quilombos.',
          'Sequência: cativeiro indígena, africano, algodão, abolição.',
          'Economia e escravidão não se separam na análise.',
        ],
      },
    ],
    glossary: [
      { term: 'Tráfico atlântico', definition: 'Comércio de africanos escravizados através do Atlântico para as Américas.', example: 'O tráfico abasteceu as fazendas de algodão maranhenses.' },
      { term: 'Ciclo do algodão', definition: 'Período de expansão da produção e exportação de algodão, nos séculos XVIII e XIX.', example: 'O vale do Itapecuru foi coração do ciclo do algodão.' },
      { term: 'Abolição', definition: 'Extinção legal da escravidão no Brasil, em 1888.', example: 'A abolição não garantiu terra nem reparação aos libertos.' },
      { term: 'Quilombo', definition: 'Território de resistência de escravizados fugidos e seus descendentes.', example: 'Quilombos maranhenses persistem como comunidades reconhecidas.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Sobre trabalho e economia no Maranhão colonial e imperial, é correto afirmar: (A) a escravidão foi apenas africana desde o início; (B) o algodão expandiu-se com trabalho escravizado africano e exportação por São Luís; (C) a abolição distribuiu terras aos libertos; (D) quilombos não existiram no Maranhão.',
      resolution: 'Gabarito: B. Antes do algodão, predominou o cativeiro indígena; com o ciclo algodoeiro, cresceu o tráfico africano. A abolição de 1888 não incluiu reforma agrária, e os quilombos maranhenses são numerosos e historicamente documentados.',
    },
    trap: 'Apagar a escravidão indígena, separar o ciclo do algodão do trabalho escravizado e apresentar a abolição como inclusão social completa dos libertos.',
    activities: [
      { id: 'ma-sla-a1', type: 'quiz', prompt: 'Nos séculos XVI e XVII, a mão de obra escravizada predominante no Maranhão era:', options: ['Asiática, de trabalhadores contratados', 'Africana, trazida pelo tráfico', 'Indígena, obtida por apresamento e guerras', 'Europeia, de imigrantes assalariados'], correctIndex: 2, feedback: 'Antes da expansão do algodão, colonos escravizavam indígenas em larga escala, disputando-os com os jesuítas. O tráfico africano cresceu depois, com as fazendas algodoeiras do século XVIII.' },
      { id: 'ma-sla-a2', type: 'quiz', prompt: 'O ciclo do algodão maranhense ligava-se principalmente:', options: ['À indústria têxtil inglesa, com exportação por São Luís', 'Ao mercado interno de tecidos artesanais apenas', 'À mineração de ouro de Minas Gerais', 'Ao porto de Santos'], correctIndex: 0, feedback: 'O algodão dos vales fluviais descia para São Luís e era exportado para as fábricas inglesas, gerando a riqueza concentrada que sustentou a elite e a vida cultural da capital.' },
      { id: 'ma-sla-a3', type: 'quiz', prompt: 'A participação de escravizados na Balaiada, liderados por Preto Cosme, demonstra:', options: ['Ausência de escravidão no Maranhão', 'Aliança com tropas imperiais', 'Apoio dos escravizados aos fazendeiros', 'Resistência negra organizada contra a escravidão'], correctIndex: 3, feedback: 'Escravizados fugidos formaram força própria na Balaiada sob Cosme Bento das Chagas, mostrando que a resistência negra foi ativa e organizada, não apenas fuga individual.' },
      { id: 'ma-sla-a4', type: 'quiz', prompt: 'Após a abolição de 1888, os libertos maranhenses, em geral:', options: ['Receberam terras e indenização do Estado', 'Permaneceram sem terra e sem reparação, em condições precárias', 'Foram todos contratados como funcionários públicos', 'Deixaram o Brasil em massa'], correctIndex: 1, feedback: 'A abolição extinguiu o cativeiro sem reforma agrária nem políticas de inclusão. A exclusão resultante ajuda a explicar desigualdades e lutas quilombolas que persistem até hoje.' },
    ],
  },
  // ---------------------------------------------------------- independence
  'iprev-ma-independence': {
    readTimeMin: 12,
    sections: [
      {
        heading: '1. O Maranhão às vésperas da Independência',
        body: `No início do século XIX, o Maranhão era uma capitania rica em algodão, governada por autoridades ligadas a Lisboa e por uma elite comercial e fazendeira que lucrava com o comércio direto com Portugal. A separação administrativa histórica — o antigo Estado do Maranhão e Grão-Pará — havia criado hábitos de autonomia e de ligação direta com a metrópole, mais do que com o Rio de Janeiro.\n\nQuando a família real portuguesa se instalou no Brasil em 1808 e, depois, quando D. João VI retornou a Portugal e as Cortes de Lisboa tentaram recolonizar o Brasil, o Maranhão acompanhou o debate com cautela: para muitos comerciantes ludovicenses, o vínculo com Portugal era garantia de mercado e de ordem escravista.`,
        keyPoints: [
          'Elite do algodão ligada comercialmente a Lisboa.',
          'Tradição de ligação direta com a metrópole.',
          'Medo de perder mercado e de abalar a ordem escravista.',
        ],
      },
      {
        heading: '2. 1822: Independência proclamada, Maranhão resistente',
        body: `Em 7 de setembro de 1822, D. Pedro proclamou a Independência do Brasil. Várias províncias aderiram ao novo Império, mas outras, com fortes guarnições e interesses portugueses — Maranhão, Pará, Bahia, Piauí e Cisplatina — resistiram, e foi preciso guerra e pressão militar para incorporá-las.\n\nNo Maranhão, autoridades e parte da elite mantiveram fidelidade a Lisboa, enquanto setores locais favoráveis à adesão se mobilizavam e o interior vivia tensões próprias. A província não se tornou independente de Portugal por decisão própria em 1822: foi incorporada ao Brasil no ano seguinte, em processo negociado sob ameaça de força.`,
        keyPoints: [
          '1822: Independência no centro-sul; províncias do norte resistem.',
          'Maranhão mantém fidelidade a Lisboa inicialmente.',
          'Incorporação exigiu pressão militar imperial.',
        ],
        codeBlock: `1808  Família real no Brasil; abertura dos portos
1822  Independência proclamada; Maranhão resiste
1823  Adesão maranhense sob pressão de Cochrane
1824  Constituição do Império; províncias organizadas`,
      },
      {
        heading: '3. 1823: a adesão e o papel de Lorde Cochrane',
        body: `Em 1823, a esquadra imperial comandada pelo almirante escocês Lorde Cochrane, a serviço de D. Pedro, chegou ao litoral norte após atuar na Bahia. Diante da força naval e da mobilização interna favorável ao Império, as autoridades maranhenses aderiram formalmente ao Brasil, em julho de 1823 — data celebrada no estado em 28 de julho como marco da adesão.\n\nCochrane é personagem típico de prova: mercenário naval britânico que ajudou a consolidar a Independência nas províncias resistentes do norte e nordeste. Não confunda seu papel com o de fundador ou governador do Maranhão: ele foi o instrumento de pressão militar que viabilizou a adesão.`,
        keyPoints: [
          'Julho de 1823: adesão formal do Maranhão ao Império.',
          'Lorde Cochrane comandava a esquadra imperial de pressão.',
          '28 de julho é a data comemorativa estadual da adesão.',
        ],
      },
      {
        heading: '4. Formação da província no Império',
        body: `Incorporado ao Império, o Maranhão tornou-se província, governada por presidente nomeado pelo imperador e, a partir das reformas liberais da década de 1830, com Assembleia Legislativa provincial. São Luís manteve-se capital e porto algodoeiro; a escravidão continuou base da economia; e as disputas entre grupos locais — depois organizados em bem-te-vis e cabanos — marcaram a política provincial.\n\nA província não era um estado federado como hoje: no Império unitário, o poder central nomeava presidentes e controlava forças armadas e justiça. Entender essa diferença evita anacronismos que a FCC explora, como atribuir ao Maranhão imperial autonomia de estado republicano.`,
        keyPoints: [
          'Província imperial: presidente nomeado pelo imperador.',
          'Assembleia provincial a partir dos anos 1830.',
          'Império unitário: sem autonomia federativa estadual.',
        ],
      },
      {
        heading: '5. Tensões que levam à Balaiada',
        body: `A adesão não resolveu os problemas sociais: pobreza no interior, recrutamento forçado, abusos de autoridades, crise do algodão e escravidão mantida criaram o caldo em que, quinze anos depois, explodiria a Balaiada. A disputa entre bem-te-vis, liberais que se apresentavam como defensores dos pobres, e cabanos, conservadores ligados à oligarquia, deu forma política ao descontentamento.\n\nPara fechar o tópico, guarde a sequência causal que a banca valoriza: ligação com Lisboa, resistência em 1822, adesão pressionada em 1823, província escravista e desigual, revolta popular em 1838. Quem domina a cadeia acerta tanto questões de data quanto de interpretação.`,
        keyPoints: [
          'Adesão sem reformas sociais mantém tensões.',
          'Bem-te-vis x cabanos organizam a disputa provincial.',
          'Sequência: resistência, adesão, província, Balaiada.',
        ],
      },
    ],
    glossary: [
      { term: 'Adesão tardia', definition: 'Incorporação do Maranhão ao Brasil independente apenas em 1823, após resistência inicial.', example: 'A adesão tardia é marca da história maranhense.' },
      { term: 'Província', definition: 'Unidade administrativa do Império, governada por presidente nomeado pelo imperador.', example: 'O Maranhão foi província até a República.' },
      { term: 'Lorde Cochrane', definition: 'Almirante britânico a serviço de D. Pedro, cuja esquadra pressionou as províncias resistentes.', example: 'Cochrane atuou na Bahia e no Maranhão em 1823.' },
      { term: 'Bem-te-vis e cabanos', definition: 'Grupos políticos provinciais maranhenses, liberais e conservadores, em disputa nos anos 1830.', example: 'A disputa bem-te-vis x cabanos antecedeu a Balaiada.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'É correto afirmar que o Maranhão: (A) proclamou sua independência de Portugal em 1822 e depois se uniu ao Brasil; (B) aderiu ao Império em 1823, após resistência e sob pressão da esquadra de Cochrane; (C) tornou-se estado federado em 1823; (D) aboliu a escravidão ao aderir ao Império.',
      resolution: 'Gabarito: B. O Maranhão resistiu em 1822 e aderiu em 1823 sob pressão militar. Virou província de um Império unitário, não estado federado, e manteve a escravidão por mais seis décadas.',
    },
    trap: 'Confundir adesão de 1823 com fundação do estado ou com independência própria, atribuir autonomia federativa à província imperial e esquecer o papel de Cochrane.',
    activities: [
      { id: 'ma-ind-a1', type: 'quiz', prompt: 'A adesão do Maranhão à Independência ocorreu:', options: ['Em 1615, com a expulsão dos franceses', 'Em setembro de 1822, sem resistência', 'Em 1823, de forma tardia e sob pressão imperial', 'Em 1889, com a República'], correctIndex: 2, feedback: 'O Maranhão foi das províncias resistentes em 1822, por seus laços com Portugal. A adesão formal só veio em julho de 1823, diante da esquadra de Lorde Cochrane.' },
      { id: 'ma-ind-a2', type: 'quiz', prompt: 'Lorde Cochrane destacou-se no processo por:', options: ['Comandar a esquadra imperial que pressionou as províncias resistentes', 'Governar o Maranhão por décadas', 'Liderar a Balaiada', 'Fundar São Luís'], correctIndex: 0, feedback: 'Cochrane era o almirante a serviço de D. Pedro cuja força naval ajudou a consolidar a Independência na Bahia e no Maranhão, viabilizando a adesão de 1823.' },
      { id: 'ma-ind-a3', type: 'quiz', prompt: 'No Império, o Maranhão era uma província, o que significava:', options: ['Independência completa de Portugal e do Brasil', 'Governo por prefeito eleito da capital', 'Autonomia federativa igual à dos estados atuais', 'Governo por presidente nomeado pelo imperador, em Estado unitário'], correctIndex: 3, feedback: 'Província imperial não é estado federado: o presidente era nomeado pelo imperador e o poder central controlava as decisões principais, embora houvesse assembleia provincial.' },
      { id: 'ma-ind-a4', type: 'quiz', prompt: 'A resistência maranhense em 1822 explica-se, sobretudo:', options: ['Pela ausência de elite comercial', 'Pelos laços econômicos e políticos da elite com Portugal', 'Pela abolição da escravidão', 'Pela ocupação holandesa'], correctIndex: 1, feedback: 'Comerciantes e fazendeiros do algodão lucravam com a ligação direta a Lisboa e temiam perder mercado e abalar a ordem escravista, por isso resistiram à adesão imediata.' },
    ],
  },
  // ---------------------------------------------------------- balaiada
  'iprev-ma-balaiada': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Contexto: Regência, crise do algodão e disputa provincial',
        body: `A Balaiada ocorreu entre 1838 e 1841, durante o Período Regencial, quando o Brasil, sem imperador maior de idade, vivia revoltas em várias províncias: Cabanagem no Pará, Sabinada na Bahia, Farroupilha no sul. No Maranhão, somavam-se a crise do algodão, que empobrecia fazendeiros e trabalhadores, a pobreza do interior sertanejo e a disputa entre bem-te-vis, liberais, e cabanos, conservadores ligados à oligarquia provincial.\n\nO governo cabano apertava o recrutamento forçado para o Exército e a Guarda Nacional, perseguia adversários e mantinha autoridades abusivas no interior. Para vaqueiros, lavradores pobres e escravizados, a opressão cotidiana era o combustível; a disputa partidária foi a faísca que os grupos de elite tentaram usar — e perderam o controle.`,
        keyPoints: [
          '1838–1841, Período Regencial de revoltas provinciais.',
          'Crise do algodão, pobreza e recrutamento forçado.',
          'Disputa bem-te-vis x cabanos como faísca política.',
        ],
      },
      {
        heading: '2. Causas profundas: pobreza, opressão e escravidão',
        body: `As causas da Balaiada vão além da briga de partidos. No interior, sertanejos pobres viviam sob o poder de fazendeiros e autoridades locais, sujeitos a recrutamento, impostos e violência. Escravizados das fazendas de algodão buscavam fugir do cativeiro. A queda do algodão reduziu renda e empregos, e a promessa bem-te-vi de defender os pobres criou expectativa de mudança.\n\nPor isso a revolta reuniu base social ampla e heterogênea: vaqueiros, lavradores, artesãos, pobres livres e escravizados. Essa composição é o que a distingue de simples golpe de elite e o que a FCC mais cobra: Balaiada como movimento popular com dimensão social e antiescravista, ainda que sem programa unificado.`,
        keyPoints: [
          'Base ampla: vaqueiros, pobres livres e escravizados.',
          'Opressão local e recrutamento como causas cotidianas.',
          'Dimensão antiescravista com a adesão de Preto Cosme.',
        ],
      },
      {
        heading: '3. Personagens: Balaio, Raimundo Gomes e Preto Cosme',
        body: `Três lideranças simbolizam a revolta. Raimundo Gomes, vaqueiro, deu início ao movimento ao libertar presos, entre eles seu irmão, recrutado à força. Manuel dos Anjos Ferreira, o Balaio, fabricante de balaios, aderiu após sua família ser violentada por agentes do poder, e seu apelido deu nome à revolta. Cosme Bento das Chagas, o Preto Cosme, liderou escravizados fugidos que formaram um quilombo armado e lutaram contra fazendeiros e tropas do governo.\n\nGuarde a função de cada um: Gomes, o estopim do recrutamento; Balaio, o nome e o sertanejo pobre; Cosme, a luta contra a escravidão. A banca troca os papéis e atribui a liderança a fazendeiros ou a autoridades — distrator que cai com esse mapa.`,
        keyPoints: [
          'Raimundo Gomes: libertação de presos e início da revolta.',
          'Manuel Balaio: apelido que nomeia o movimento.',
          'Preto Cosme: liderança dos escravizados fugidos.',
        ],
        codeBlock: `RAIMUNDO GOMES  vaqueiro; liberta presos recrutados
MANUEL BALAIO   fabricante de balaios; nome da revolta
PRETO COSME     líder de escravizados fugidos (quilombo armado)
LIMA E SILVA    comandante da repressão imperial`,
      },
      {
        heading: '4. Desenvolvimento: do interior à ameaça a São Luís',
        body: `A revolta espalhou-se pelo interior, tomou vilas como Caxias e chegou a ameaçar a capital, reunindo milhares de combatentes em seu auge. Bem-te-vis que haviam incentivado o descontentamento assustaram-se com a radicalização popular e com a participação de escravizados, aproximando-se do governo para conter o movimento.\n\nO Império reagiu enviando tropas e nomeando Luís Alves de Lima e Silva, futuro Duque de Caxias, para comandar a repressão e governar a província. Com superioridade militar, anistias seletivas para dividir os revoltosos e violência contra os que resistiam, o governo retomou as vilas e desarticulou as forças balaias até 1841.`,
        keyPoints: [
          'Expansão pelo interior, tomada de vilas, ameaça à capital.',
          'Elites bem-te-vis recuam diante da radicalização popular.',
          'Repressão de Lima e Silva combina força e anistia seletiva.',
        ],
      },
      {
        heading: '5. Consequências e memória',
        body: `A Balaiada foi derrotada, seus líderes mortos ou presos, e a ordem oligárquica e escravista restaurada. Não houve reforma agrária, abolição ou mudança estrutural imediata. Ainda assim, o movimento revelou a força e os limites da mobilização popular no Império e deixou memória duradoura no Maranhão, onde Balaio, Gomes e Cosme são lembrados como símbolos de resistência.\n\nPara a prova, consequência correta é repressão e restauração da ordem, com aprendizado político para as elites: disputas partidárias que mobilizam o povo podem escapar ao controle. Alternativas que atribuem à Balaiada a abolição, a independência do Maranhão ou a queda da monarquia estão erradas por excesso de efeito.`,
        keyPoints: [
          'Derrota popular e restauração da ordem escravista.',
          'Sem abolição nem reforma agrária imediatas.',
          'Memória de resistência permanece na cultura maranhense.',
        ],
      },
    ],
    glossary: [
      { term: 'Balaiada', definition: 'Revolta popular maranhense de 1838 a 1841, no Período Regencial.', example: 'O nome vem do apelido de Manuel dos Anjos Ferreira, o Balaio.' },
      { term: 'Recrutamento forçado', definition: 'Alistamento compulsório e violento de homens pobres para o Exército e a Guarda Nacional.', example: 'O recrutamento forçado foi estopim da Balaiada.' },
      { term: 'Bem-te-vis', definition: 'Grupo liberal provincial que se apresentava como defensor dos pobres contra os cabanos.', example: 'Bem-te-vis tentaram usar o descontentamento popular.' },
      { term: 'Anistia seletiva', definition: 'Perdão oferecido a parte dos revoltosos para dividir o movimento.', example: 'Lima e Silva combinou anistia e repressão militar.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'A Balaiada pode ser caracterizada como: (A) movimento separatista de fazendeiros; (B) revolta popular de vaqueiros, pobres livres e escravizados, reprimida pelo Império; (C) levante militar pela República; (D) revolta de comerciantes portugueses contra impostos.',
      resolution: 'Gabarito: B. A base social ampla e a participação de escravizados definem a Balaiada. Não buscava separar o Maranhão nem proclamar a República, e seus líderes eram homens do povo, não a elite comercial.',
    },
    trap: 'Reduzir a Balaiada a briga de partidos ou a revolta isolada, trocar os papéis de Balaio, Gomes e Cosme e atribuir a ela efeitos que não teve, como abolição ou independência.',
    activities: [
      { id: 'ma-bal-a1', type: 'quiz', prompt: 'O nome Balaiada deriva de:', options: ['O partido bem-te-vi', 'Uma cidade do interior', 'Manuel dos Anjos Ferreira, fabricante de balaios', 'Um rio maranhense'], correctIndex: 2, feedback: 'Manuel dos Anjos Ferreira era conhecido como Balaio por fabricar balaios, cestos de palha. Sua adesão, após violência contra sua família, deu nome popular a toda a revolta.' },
      { id: 'ma-bal-a2', type: 'quiz', prompt: 'Entre as causas da Balaiada estavam:', options: ['Pobreza, recrutamento forçado, abusos locais e crise do algodão', 'A construção do Porto do Itaqui', 'A energia eólica no litoral', 'A proclamação da República'], correctIndex: 0, feedback: 'O descontentamento combinava crise econômica do algodão, opressão de autoridades locais, recrutamento violento e escravidão, no contexto das revoltas do Período Regencial.' },
      { id: 'ma-bal-a3', type: 'quiz', prompt: 'A repressão imperial à Balaiada foi comandada por:', options: ['Daniel de La Touche', 'Vitorino Freire', 'Lorde Cochrane', 'Luís Alves de Lima e Silva, futuro Duque de Caxias'], correctIndex: 3, feedback: 'Lima e Silva foi enviado pelo Império para governar a província e comandar as tropas, combinando superioridade militar, anistias seletivas e violência até derrotar o movimento em 1841.' },
      { id: 'ma-bal-a4', type: 'quiz', prompt: 'Como consequência imediata da Balaiada, ocorreu:', options: ['A abolição da escravidão no Maranhão', 'A restauração da ordem oligárquica e escravista, sem reformas estruturais', 'A independência do Maranhão', 'A reforma agrária no interior'], correctIndex: 1, feedback: 'Derrotada a revolta, líderes foram mortos ou presos e a estrutura de poder e escravidão permaneceu. Seu legado foi a memória de resistência, não uma mudança institucional imediata.' },
    ],
  },
  // ---------------------------------------------------------- republic
  'iprev-ma-republic': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Primeira República: oligarquias e declínio do algodão',
        body: `Com a Proclamação da República em 1889, o Maranhão tornou-se estado federado, mas o poder continuou com oligarquias locais, em eleições controladas e política de governadores típica da Primeira República. A economia do algodão, já enfraquecida, perdeu espaço; tentativas de industrialização têxtil em São Luís aproveitaram a fibra local e a mão de obra urbana, sem transformar a estrutura estadual.\n\nO interior permanecia pobre, com agricultura de subsistência, pecuária extensiva e extrativismo do babaçu em expansão. A República mudou o regime e o nome da unidade — de província a estado — sem romper, de imediato, concentração de terra e poder.`,
        keyPoints: [
          '1889: de província a estado federado.',
          'Oligarquias e eleições controladas na Primeira República.',
          'Indústria têxtil localizada; interior pobre e extrativista.',
        ],
      },
      {
        heading: '2. Era Vargas, interventores e reorganização do Estado',
        body: `A Revolução de 1930 e a Era Vargas centralizaram o poder federal: governadores eleitos foram substituídos, em vários momentos, por interventores nomeados pelo presidente, e o Estado brasileiro expandiu sua presença na economia, no trabalho e na previdência — é dessa época a criação dos institutos de aposentadoria e pensão por categoria profissional, origem remota do sistema previdenciário atual.\n\nNo Maranhão, o período reorganizou elites políticas e abriu caminho para novas lideranças. Para o candidato ao IPREV-MA, vale a ponte histórica: a previdência social brasileira nasceu corporativa e fragmentada, e só com a Constituição de 1988 foi integrada ao conceito amplo de seguridade social.`,
        keyPoints: [
          '1930: centralização federal e interventores nos estados.',
          'Era Vargas cria institutos de previdência por categoria.',
          'Seguridade social ampla só vem com a Constituição de 1988.',
        ],
      },
      {
        heading: '3. Vitorinismo: a longa oligarquia do século XX',
        body: `A partir dos anos 1940 e 1950, Vitorino Freire construiu uma máquina política que dominou o Maranhão por décadas, controlando eleições, cargos públicos, prefeituras e recursos, com oposição perseguida e forte presença no interior. Esse domínio ficou conhecido como vitorinismo e é o exemplo maranhense clássico de oligarquia estadual no Brasil republicano.\n\nO vitorinismo só perdeu força com as mudanças do regime militar e das décadas seguintes, quando novas lideranças e grupos disputaram o poder estadual. Em prova, associe vitorinismo a dominação política prolongada e personalista — não a programa econômico, movimento popular ou partido ideológico.`,
        keyPoints: [
          'Vitorino Freire domina a política estadual por décadas.',
          'Controle de cargos, eleições e prefeituras.',
          'Exemplo clássico de oligarquia republicana.',
        ],
        codeBlock: `1889  República: Maranhão vira estado federado
1930  Era Vargas: interventores e previdência por categoria
1940-60  Vitorinismo: oligarquia de Vitorino Freire
1964-85  Regime militar e grandes projetos
1988  Constituição e redemocratização`,
      },
      {
        heading: '4. Regime militar, grandes projetos e fronteira agrícola',
        body: `Durante o regime militar (1964–1985), o Maranhão foi alvo de políticas de integração nacional: rodovias, incentivos à ocupação da Amazônia e do cerrado, o projeto do minério de Carajás com ferrovia e porto em São Luís, o Centro de Lançamento de Alcântara e a expansão da fronteira agrícola no sul, que atraiu migrantes do Sul e do Centro-Oeste para Balsas e região.\n\nEsses projetos modernizaram corredores econômicos e aceleraram a urbanização de São Luís e Imperatriz, mas também intensificaram conflitos por terra com indígenas, quilombolas e camponeses, e concentraram benefícios. A leitura equilibrada — integração e conflito ao mesmo tempo — é a que a FCC recompensa.`,
        keyPoints: [
          'Integração nacional: rodovias, Carajás/Itaqui, Alcântara.',
          'Fronteira agrícola do sul atrai migrantes e capital.',
          'Modernização com conflitos por terra e concentração.',
        ],
      },
      {
        heading: '5. Redemocratização e Maranhão contemporâneo',
        body: `Com o fim do regime militar e a Constituição de 1988, o Maranhão viveu eleições diretas, fortalecimento de movimentos sociais e reconhecimento de direitos de povos indígenas, quilombolas e comunidades tradicionais. A economia diversificou-se: logística portuária e ferroviária, agronegócio do MATOPIBA, indústria localizada, energia eólica, turismo e serviços.\n\nPersistem desafios de educação, saneamento, renda e desigualdade regional. O Maranhão contemporâneo é, assim, um estado de contrastes: inserido em cadeias globais pelo porto e pela soja, e ainda marcado por informalidade e pobreza em grande parte do interior. Reduzir o presente a um único governo ou a um único setor é o erro a evitar.`,
        keyPoints: [
          '1988: democracia, direitos sociais e de povos tradicionais.',
          'Economia diversificada: porto, soja, energia, turismo, serviços.',
          'Contrastes entre polos modernos e interior pobre.',
        ],
      },
    ],
    glossary: [
      { term: 'Oligarquia', definition: 'Domínio político prolongado de um grupo ou família sobre um estado ou região.', example: 'O vitorinismo foi uma oligarquia maranhense.' },
      { term: 'Interventor', definition: 'Governante estadual nomeado pelo presidente em períodos de centralização, como na Era Vargas.', example: 'Interventores substituíram governadores eleitos após 1930.' },
      { term: 'Seguridade social', definition: 'Conjunto integrado de saúde, previdência e assistência social previsto na Constituição de 1988.', example: 'O IPREV-MA atua no pilar previdenciário da seguridade.' },
      { term: 'Redemocratização', definition: 'Retorno ao regime democrático após o regime militar, consolidado com a Constituição de 1988.', example: 'Eleições diretas para governador marcam a redemocratização.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'O vitorinismo, na história política maranhense, corresponde: (A) a um movimento de vaqueiros do século XIX; (B) ao longo domínio político de Vitorino Freire e seu grupo no século XX; (C) à política de interventores de Vargas em todo o país; (D) a um programa de industrialização têxtil.',
      resolution: 'Gabarito: B. Vitorinismo é oligarquia estadual personalista do pós-guerra. Não se confunde com a Balaiada, com a Era Vargas nacional nem com política industrial.',
    },
    trap: 'Confundir vitorinismo com Era Vargas ou com movimento popular, atribuir grandes projetos a um só governo e apresentar a República de 1889 como ruptura social completa no Maranhão.',
    activities: [
      { id: 'ma-rep-a1', type: 'quiz', prompt: 'Com a República, em 1889, o Maranhão passou de:', options: ['Município a capital federal', 'Estado a província', 'Província a estado federado', 'Colônia a reino'], correctIndex: 2, feedback: 'No Império unitário, o Maranhão era província governada por presidente nomeado. Com a República federativa, tornou-se estado, embora oligarquias locais tenham mantido o poder.' },
      { id: 'ma-rep-a2', type: 'quiz', prompt: 'Na Era Vargas, a previdência brasileira organizou-se inicialmente:', options: ['Em institutos de aposentadoria por categoria profissional', 'Apenas para servidores estaduais', 'Sem qualquer participação do Estado', 'Como seguridade social universal'], correctIndex: 0, feedback: 'Os institutos por categoria, criados a partir dos anos 1930, são a origem do sistema previdenciário. A integração em seguridade social ampla só veio com a Constituição de 1988.' },
      { id: 'ma-rep-a3', type: 'quiz', prompt: 'Grandes projetos que integraram o Maranhão à economia nacional incluem:', options: ['A construção de Brasília no sul do estado', 'A hidrelétrica de Itaipu no rio Mearim', 'O metrô de São Luís ligando o Piauí', 'Porto do Itaqui com a ferrovia de Carajás e o Centro de Lançamento de Alcântara'], correctIndex: 3, feedback: 'Itaqui/EFC, Alcântara, rodovias e a fronteira agrícola do sul são os marcos da integração maranhense, com benefícios econômicos e conflitos territoriais associados.' },
      { id: 'ma-rep-a4', type: 'quiz', prompt: 'A Constituição de 1988 representou para o Maranhão:', options: ['O retorno ao regime militar', 'Redemocratização e reconhecimento de direitos sociais e de povos tradicionais', 'A extinção dos municípios', 'A volta à condição de província'], correctIndex: 1, feedback: 'A Constituição consolidou a democracia, eleições diretas e direitos de indígenas, quilombolas e trabalhadores, base institucional do Maranhão contemporâneo e do próprio IPREV-MA.' },
    ],
  },
  // ---------------------------------------------------------- culture
  'iprev-ma-culture': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Bumba meu boi: o auto, a festa e o São João maranhense',
        body: `O bumba meu boi é a manifestação cultural mais emblemática do Maranhão, celebrada sobretudo nas festas juninas, em torno do São João. Grupos de brincantes encenam o auto do boi: a história de Pai Francisco, que mata o boi mais bonito do fazendeiro para satisfazer o desejo de sua mulher grávida, Mãe Catirina, de comer a língua do animal; descoberto, é perseguido, e o boi é ressuscitado por curandeiros, com festa final. Ao redor, cantadores, tambores, matracas, caboclos, índias e o próprio boi bordado de miçangas e canutilhos dançam em arraiais por todo o estado.\n\nExistem diferentes sotaques — estilos regionais de ritmo, instrumentação e figurino, como os de Matraca, Zabumba e Orquestra —, que mostram a diversidade interna da brincadeira. O bumba meu boi foi reconhecido como patrimônio cultural brasileiro e, depois, patrimônio cultural imaterial da humanidade. Para a prova: auto do boi, Pai Francisco e Catirina, junho, sotaques.`,
        keyPoints: [
          'Auto do boi: Pai Francisco, Mãe Catirina, morte e ressurreição do boi.',
          'Festa junina, arraiais e diferentes sotaques regionais.',
          'Patrimônio imaterial do Brasil e da humanidade.',
        ],
      },
      {
        heading: '2. Tambor de Crioula e Tambor de Mina: não confunda',
        body: `Duas manifestações afro-maranhenses de nome parecido têm naturezas diferentes, e a FCC adora a confusão. O Tambor de Crioula é dança e festa: mulheres de saia rodada dançam ao som de tambores, com a punga, o encontro de umbigos entre dançantes, em louvor a São Benedito e em celebrações comunitárias. É expressão cultural e devocional, aberta à festa.\n\nO Tambor de Mina é religião afro-brasileira: culto a voduns e encantados, com terreiros, sacerdotes e sacerdotisas, rituais, cantos e danças sagradas, formado a partir de tradições africanas trazidas por escravizados. Um é brincadeira dançada; o outro, religião. Tratar os dois como sinônimos é erro conceitual e desrespeito religioso.`,
        keyPoints: [
          'Tambor de Crioula: dança, saias rodadas, punga, São Benedito.',
          'Tambor de Mina: religião afro-brasileira, voduns e encantados.',
          'Nomes parecidos, naturezas distintas.',
        ],
        codeBlock: `BUMBA MEU BOI ..... auto teatral junino (Pai Francisco/Catirina)
TAMBOR DE CRIOULA . dança afro-maranhense (punga, São Benedito)
TAMBOR DE MINA .... religião afro-brasileira (voduns/encantados)
CACURIÁ ........... dança junina de origem afro-maranhense`,
      },
      {
        heading: '3. Reggae, cacuriá e outras festas populares',
        body: `São Luís é conhecida como a Jamaica Brasileira pela força do reggae, que chegou pelo rádio e pelos discos trazidos por marinheiros e se enraizou em clubes, radiolas e festas populares, com dança a dois e repertório próprio de clássicos. O reggae maranhense mostra como uma cultura global pode ser apropriada e transformada localmente, virando identidade da capital.\n\nSomam-se o cacuriá, dança junina de origem afro-maranhense com coreografia alegre e cantigas de duplo sentido; as quadrilhas juninas; a Festa do Divino Espírito Santo, com impérios, caixeiras e rituais católicos populares em cidades como Alcântara; e o carnaval de rua ludovicense. O calendário festivo maranhense é patrimônio vivo e movimenta turismo e economia criativa.`,
        keyPoints: [
          'Reggae: São Luís como Jamaica Brasileira, radiolas e clubes.',
          'Cacuriá e quadrilhas: danças do ciclo junino.',
          'Festa do Divino: catolicismo popular, caixeiras e impérios.',
        ],
      },
      {
        heading: '4. Literatura e a Atenas Brasileira',
        body: `A tradição literária maranhense remonta ao século XIX, quando São Luís, enriquecida pelo algodão, ganhou o apelido de Atenas Brasileira. Nomes como João Lisboa, no jornalismo e na crônica política, e depois Aluísio Azevedo, autor de O Cortiço, Arthur Azevedo, teatrólogo, Coelho Neto e Graça Aranha projetaram a literatura maranhense nacionalmente.\n\nNo século XX, escritores como Josué Montello, romancista e memorialista de São Luís, mantiveram essa tradição. Para a prova, associe autor e obra sem inventar: Aluísio Azevedo e o naturalismo de O Cortiço são a referência mais cobrada; a Atenas Brasileira é o contexto do século XIX escravista que financiou aquela vida intelectual.`,
        keyPoints: [
          'Atenas Brasileira: vida literária do século XIX.',
          'Aluísio Azevedo, O Cortiço; Arthur Azevedo, teatro.',
          'Josué Montello representa a literatura maranhense do séc. XX.',
        ],
      },
      {
        heading: '5. Patrimônio material e imaterial: casario, azulejos e saberes',
        body: `O patrimônio cultural maranhense é material e imaterial. Material: o centro histórico de São Luís, com casarões coloniais revestidos de azulejos portugueses, ruas de pedra e igrejas, reconhecido como patrimônio mundial; conjuntos urbanos históricos como o de Alcântara; sítios e museus. Imaterial: bumba meu boi, Tambor de Crioula, saberes das quebradeiras, culinária — arroz de cuxá, torta de camarão, juçara com farinha —, modos de fazer e festas.\n\nPatrimônio não é só passado congelado: é identidade, turismo, renda e direito cultural das comunidades. Preservar exige cuidar dos prédios e, igualmente, das pessoas que mantêm as brincadeiras, os terreiros e os saberes. A FCC cobra essa dupla dimensão e a diferença entre tombar um bem material e registrar um bem imaterial.`,
        keyPoints: [
          'Material: centro histórico azulejado de São Luís, Alcântara.',
          'Imaterial: festas, danças, saberes e culinária.',
          'Preservar é cuidar de bens e das comunidades que os mantêm.',
        ],
      },
    ],
    glossary: [
      { term: 'Auto do boi', definition: 'Encenação teatral do bumba meu boi, com Pai Francisco, Mãe Catirina e a ressurreição do boi.', example: 'O auto é encenado nos arraiais juninos.' },
      { term: 'Sotaque', definition: 'Estilo regional de bumba meu boi, com ritmo, instrumentos e figurinos próprios.', example: 'Matraca, Zabumba e Orquestra são sotaques conhecidos.' },
      { term: 'Punga', definition: 'Encontro de umbigos entre dançantes do Tambor de Crioula.', example: 'A punga marca a troca de dançantes na roda.' },
      { term: 'Patrimônio imaterial', definition: 'Bens culturais vivos, como festas, danças, saberes e modos de fazer.', example: 'O bumba meu boi é patrimônio imaterial reconhecido.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC resolvida',
      scenario: 'Assinale a associação correta: (A) Tambor de Mina — dança junina de saias rodadas; (B) Tambor de Crioula — religião de voduns; (C) bumba meu boi — auto de Pai Francisco e Mãe Catirina nas festas juninas; (D) reggae — manifestação colonial portuguesa.',
      resolution: 'Gabarito: C. A e B trocam Crioula e Mina: Crioula é dança com punga; Mina é religião afro-brasileira. O reggae é apropriação contemporânea jamaicana em São Luís, não herança colonial portuguesa.',
    },
    trap: 'Trocar Tambor de Crioula e Tambor de Mina, reduzir o bumba meu boi a dança sem auto teatral e tratar patrimônio apenas como prédios antigos, esquecendo festas e saberes.',
    activities: [
      { id: 'ma-cul-a1', type: 'quiz', prompt: 'No auto do bumba meu boi, Pai Francisco mata o boi para:', options: ['Encerrar a festa junina', 'Vender a carne no mercado', 'Satisfazer o desejo de Mãe Catirina, grávida, de comer a língua do boi', 'Cumprir ordem do fazendeiro'], correctIndex: 2, feedback: 'O enredo gira em torno do desejo de Catirina, da morte do boi mais bonito do fazendeiro, da perseguição a Pai Francisco e da ressurreição do animal, que encerra a brincadeira em festa.' },
      { id: 'ma-cul-a2', type: 'quiz', prompt: 'O Tambor de Mina é:', options: ['Uma religião afro-brasileira de culto a voduns e encantados', 'Um instrumento de percussão do reggae', 'Uma festa portuguesa colonial', 'Uma dança junina de quadrilha'], correctIndex: 0, feedback: 'O Tambor de Mina é religião formada por tradições africanas no Maranhão, com terreiros e rituais próprios. Não se confunde com o Tambor de Crioula, que é dança e festa.' },
      { id: 'ma-cul-a3', type: 'quiz', prompt: 'São Luís é chamada de Jamaica Brasileira por causa:', options: ['Da colonização jamaicana', 'Das praias de areia branca', 'Do clima caribenho', 'Da força do reggae em clubes, radiolas e festas populares'], correctIndex: 3, feedback: 'O reggae chegou a São Luís e foi apropriado localmente, com radiolas, clubes e dança própria, tornando-se marca identitária da capital maranhense.' },
      { id: 'ma-cul-a4', type: 'quiz', prompt: 'O centro histórico de São Luís destaca-se pelo:', options: ['Palácios de mármore grego', 'Casario colonial revestido de azulejos portugueses', 'Arranha-céus modernistas', 'Fortes de pedra no interior'], correctIndex: 1, feedback: 'Sobrados azulejados, ruas de pedra e igrejas coloniais formam o conjunto reconhecido como patrimônio mundial, herança do período do algodão e do comércio com Portugal.' },
    ],
  },
};
