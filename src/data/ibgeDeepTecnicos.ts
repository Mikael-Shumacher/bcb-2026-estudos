import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado de Conhecimentos Técnicos (Censo Agro) do concurso
 * IBGE Recenseador — 12º Censo Agro 2027, Edital 03/2026, banca Cesgranrio.
 * São 30 das 60 questões da prova. Cada tópico (CT1–CT19) tem explicação
 * específica, distinções que a prova cobra, exemplo de campo resolvido,
 * pegadinha típica e 4 atividades de fixação próprias.
 */
export const IBGE_DEEP_TECNICOS: IbgeDeepContentMap = {
  'ibge-rec-ct-01': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'O que o IBGE faz: retratar o Brasil com estatística e geografia',
        body: `O IBGE coordena e produz informações estatísticas e geográficas para retratar a realidade brasileira e apoiar a cidadania e o planejamento. Isso significa duas frentes que se complementam: a estatística, que conta e caracteriza fenômenos (população, produção, preços, trabalho), e a geografia/cartografia, que localiza esses fenômenos no território (mapas, limites, divisões territoriais). No Censo Agro, as duas frentes aparecem juntas: o recenseador usa mapa, descritivo e geocódigo (geografia) para coletar dados de produção e estrutura rural (estatística).

Entender essa dupla natureza explica por que a prova cobra tanto conceito de produção quanto leitura de mapa e limite de setor. Não é "burocracia": sem a base geográfica, não se sabe onde cada unidade está nem se ela foi contada uma única vez; sem o conceito estatístico, não se sabe o que exatamente foi contado.`,
        keyPoints: [
          'IBGE = informações estatísticas + geográficas.',
          'No Censo Agro: mapa/geocódigo localizam; questionário caracteriza a produção.',
          'Finalidade: retratar a realidade para cidadania e planejamento, não fiscalizar o produtor.',
        ],
      },
      {
        heading: 'Censo × pesquisa amostral: a distinção que abre a prova',
        body: `Um censo investiga todas as unidades do universo definido; uma pesquisa amostral observa apenas uma parcela selecionada desse universo e estima o todo a partir dela. O Censo Agro é uma investigação censitária: a meta operacional é percorrer o território e recensear cada estabelecimento que atenda aos critérios, sem deixar unidade de fora (omissão) e sem contar a mesma unidade duas vezes (duplicidade).

É dessa distinção que nasce quase todo o procedimento de campo: lista prévia que precisa ser atualizada, percurso completo do setor, inclusão de unidade nova encontrada, cuidado com áreas em mais de um setor. Se fosse amostra, bastaria visitar as unidades sorteadas; como é censo, o recenseador precisa cobrir o setor inteiro e tratar também o que não estava previsto.

Exemplos clássicos ajudam a fixar: o Censo Demográfico é universal (todos os domicílios) e ocorre a cada dez anos; já pesquisas como a PNAD Contínua são amostrais e acompanham periodicamente temas como força de trabalho e rendimento; o IPCA é o índice oficial de inflação. A Cesgranrio gosta de trocar os rótulos: chamar o Censo Agro de "amostra dos maiores produtores" é erro, porque o universo é definido pelos critérios de recenseabilidade, não por tamanho.`,
        keyPoints: [
          'Censo = universo completo definido pelos critérios; amostra = parcela que estima o todo.',
          'Erros centrais do censo: omissão e duplicidade.',
          'Tamanho, valor ou venda não definem o universo do Censo Agro.',
        ],
        callout: 'Pegadinha clássica: "o censo entrevista uma amostra representativa dos produtores". Não entrevista: ele busca todas as unidades do universo delimitado pelos conceitos.',
      },
      {
        heading: 'Para que servem os resultados do Censo Agro',
        body: `Os resultados municipais e regionais permitem acompanhar mudanças produtivas ao longo do tempo e orientar políticas públicas: onde a produção cresce ou recua, como se estrutura a exploração agropecuária, florestal e aquícola, qual o peso da produção de subsistência. Para comparar municípios ou edições do censo, é indispensável que todas as equipes apliquem os mesmos conceitos e procedimentos — é a padronização que torna os números comparáveis.

Daí decorre uma regra prática para o recenseador: ele não adapta o conceito à realidade local ("aqui todo mundo chama isso de sítio, então conto como estabelecimento"). Quem define o que entra é o manual e o questionário; o campo apura os fatos e classifica segundo o critério comum. Se cada equipe inventasse seu critério, a comparação entre municípios perderia o sentido.`,
        keyPoints: [
          'Dado censitário serve para comparar territórios e períodos.',
          'Comparabilidade exige conceito padronizado aplicado por todas as equipes.',
          'Nome local ("sítio", "roça", "fazenda") não substitui o critério do manual.',
        ],
      },
      {
        heading: 'O que o censo não é: nem fiscalização, nem cadastro de benefícios',
        body: `O Censo Agro não determina preço, não concede nem corta benefício, não autua o produtor e não divulga respostas individualizadas. As informações prestadas têm caráter sigiloso e destinam-se exclusivamente a fins estatísticos. Essa garantia é o que permite pedir dados sensíveis de produção e estrutura sem transformar a entrevista em interrogatório fiscal.

Na prática de campo, isso muda a abordagem: o recenseador explica a finalidade estatística, garante o sigilo e registra fielmente o que o informante declara. Prometer vantagem ("se responder, entra no programa X") ou ameaçar consequência ("se não responder, perde o benefício") distorce a resposta e viola a natureza da operação. A prova costuma testar exatamente esse limite em cenários de abordagem.`,
        keyPoints: [
          'Finalidade exclusivamente estatística; dado individualizado é sigiloso.',
          'Nada de prometer benefício ou ameaçar punição para obter resposta.',
          'Registrar fielmente ≠ divulgar: coleta completa, divulgação só agregada.',
        ],
      },
      {
        heading: 'Como a Cesgranrio transforma isso em questão',
        body: `Neste tópico, a banca costuma montar cenários de comparação: um município quer comparar sua estrutura agropecuária com outro; um candidato afirma que o censo é amostral; um morador pergunta se a resposta vai para a fiscalização. A alternativa correta quase sempre combina três ideias: cobertura do universo definido, conceitos padronizados e sigilo/finalidade estatística.

Os distratores típicos são: "a amostra é mais completa que o censo", "o censo cobre só quem vende", "os resultados identificam cada produtor" e "cada equipe pode adaptar o conceito local". Ao ler a questão, pergunte: a alternativa preserva universo completo + padronização + sigilo? Se quebrar um dos três, está errada.`,
        keyPoints: [
          'Teste mental: universo completo? conceito padronizado? sigilo preservado?',
          'Distrator favorito: trocar censo por amostra ou limitar o universo a grandes/vendedores.',
        ],
      },
    ],
    glossary: [
      { term: 'Universo (censitário)', definition: 'Conjunto de todas as unidades que atendem aos critérios da investigação e devem ser recenseadas.', example: 'No Censo Agro, todos os estabelecimentos agropecuários, florestais e aquícolas que cumprem os critérios, grandes ou pequenos.' },
      { term: 'Pesquisa amostral', definition: 'Levantamento que observa uma parcela selecionada do universo e estima o todo.', example: 'A PNAD Contínua acompanha força de trabalho e rendimento por amostra, sem visitar todos os domicílios.' },
      { term: 'Omissão e duplicidade', definition: 'Os dois erros de cobertura do censo: deixar unidade de fora ou contar a mesma unidade duas vezes.', example: 'Ignorar um galpão novo fora da lista é omissão; registrar a mesma unidade em dois setores é duplicidade.' },
      { term: 'Padronização conceitual', definition: 'Aplicação dos mesmos conceitos e procedimentos por todas as equipes, para os resultados serem comparáveis.', example: 'Duas equipes em municípios diferentes classificam a horta de subsistência pelo mesmo critério do manual.' },
    ],
    concreteExample: {
      title: 'O produtor que só aceita responder "se for para o cadastro do benefício"',
      scenario: 'Durante a abordagem, um produtor pergunta se as respostas vão servir para liberar um financiamento e diz que, se for só "para estatística", não quer perder tempo. Um colega sugere prometer que o cadastro ajuda no crédito para conseguir a entrevista.',
      resolution: 'Passo 1 — regra aplicável: o Censo Agro é investigação estatística censitária, com sigilo das informações individualizadas e finalidade de retratar a realidade e apoiar planejamento; não é cadastro de benefício nem fiscalização. Passo 2 — decisão: explicar com calma a finalidade, garantir o sigilo, mostrar que a unidade dele faz parte do universo que precisa ser retratado (inclusive produção pequena ou de subsistência) e conduzir a entrevista registrando fielmente as respostas. Passo 3 — se a recusa persistir, registrar a situação conforme o procedimento e comunicar a supervisão, sem inventar respostas. O que NÃO fazer: prometer vantagem, ameaçar perda de benefício ou preencher o questionário com estimativa para "não perder a unidade" — isso quebra sigilo, padronização e fidelidade do dado.',
    },
    trap: 'Trocar censo por amostra ou reduzir o universo: alternativas como "o Censo Agro entrevista uma amostra dos maiores produtores" ou "só entra quem vende a produção" parecem plausíveis, mas o censo cobre todas as unidades do universo definido pelos critérios — incluindo pequenas e de subsistência.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-01-1', type: 'quiz',
        prompt: 'Um município quer comparar sua estrutura agropecuária com a do município vizinho usando os resultados do Censo Agro. O que torna essa comparação válida?',
        options: [
          'A aplicação de conceitos e procedimentos padronizados sobre o universo investigado nos dois municípios.',
          'A divulgação das respostas identificadas de cada produtor dos dois municípios.',
          'O fato de o censo ter entrevistado apenas os maiores produtores de cada município.',
          'Cada equipe ter adaptado os conceitos à realidade local de seu município.',
        ],
        correctIndex: 0,
        feedback: 'Comparabilidade nasce de conceito padronizado aplicado ao universo definido. Adaptar o critério por equipe destruiria a comparação; divulgar resposta identificada viola o sigilo; e o censo não se limita aos maiores produtores.',
      },
      {
        id: 'fix-ibge-rec-ct-01-2', type: 'quiz',
        prompt: 'Qual afirmação distingue corretamente o Censo Agro de uma pesquisa amostral?',
        options: [
          'A pesquisa amostral visita todas as unidades do universo.',
          'O censo busca recensear todas as unidades do universo delimitado pelos critérios; a amostral observa uma parcela.',
          'Os dois levantamentos têm sempre o mesmo conjunto de unidades visitadas.',
          'O censo observa uma parcela sorteada e estima o restante.',
        ],
        correctIndex: 1,
        feedback: 'A distinção central é a cobertura: censo = universo completo definido; amostra = parcela que estima o todo. As duas primeiras alternativas invertem os conceitos, e a última apaga a diferença de desenho.',
      },
      {
        id: 'fix-ibge-rec-ct-01-3', type: 'quiz',
        prompt: 'Durante a abordagem, o produtor pergunta se as respostas serão usadas pela fiscalização para cobrar imposto. Qual é a conduta correta do recenseador?',
        options: [
          'Encerrar a visita sem registrar nada, para não constranger o produtor.',
          'Confirmar que os dados podem ser repassados, para o produtor responder com mais cuidado.',
          'Explicar que as informações têm finalidade exclusivamente estatística e caráter sigiloso, sem divulgação individualizada.',
          'Prometer um benefício em troca das respostas completas.',
        ],
        correctIndex: 2,
        feedback: 'O dado censitário é sigiloso e só serve a fins estatísticos — é isso que deve ser explicado. Confirmar repasse à fiscalização é falso e quebra a confiança; prometer benefício distorce a resposta; abandonar sem registro gera omissão e ignora o procedimento para a situação.',
      },
      {
        id: 'fix-ibge-rec-ct-01-4', type: 'quiz',
        prompt: 'Uma equipe decide não visitar pequenas unidades de subsistência do setor porque "não vendem nada e não afetam o resultado". Qual é o problema dessa decisão?',
        options: [
          'O problema é apenas não ter avisado o posto censitário.',
          'A decisão está certa se as unidades forem pequenas, pois tamanho define o enquadramento.',
          'Nenhum: o universo do Censo Agro é formado só por quem vende produção.',
          'A equipe gerou omissão: o universo é definido pelos critérios de recenseabilidade, que incluem produção para subsistência.',
        ],
        correctIndex: 3,
        feedback: 'Censo cobre o universo definido pelos critérios — e subsistência pode ser finalidade recenseável. Pular unidades por tamanho ou ausência de venda cria omissão e quebra a padronização; avisar o posto não corrige a exclusão indevida.',
      },
    ],
  },
  'ibge-rec-ct-02': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Os três tempos do 12º Censo Agro: coleta, período e data',
        body: `O 12º Censo Agro tem três marcos temporais que não podem ser confundidos. A coleta ocorre em 2027 — é quando o recenseador vai a campo e faz a entrevista. O período de referência vai de 1º de janeiro a 31 de dezembro de 2026 — é o ano sobre o qual se pergunta o que aconteceu (produção, atividades, eventos ao longo do ano). A data de referência é 31 de dezembro de 2026 — um marco pontual, o retrato da condição existente naquele dia.

Guarde a lógica: pergunta-se em 2027 sobre o ano de 2026, com uma "foto" tirada em 31/12/2026. Quem troca os anos — registrando a produção como se fosse de 2027, ou considerando só o dia da entrevista — erra a referência e contamina o dado. A banca sabe que essa é a confusão mais fácil de induzir e volta a ela em vários formatos.`,
        keyPoints: [
          'Coleta: 2027 (quando se pergunta).',
          'Período de referência: 01/01/2026 a 31/12/2026 (o ano investigado).',
          'Data de referência: 31/12/2026 (a foto pontual).',
        ],
        codeBlock: 'COLETA (entrevista) ......... 2027\nPERÍODO DE REFERÊNCIA ....... 01/01/2026 a 31/12/2026\nDATA DE REFERÊNCIA .......... 31/12/2026',
      },
      {
        heading: 'Data × período: foto × filme',
        body: `A melhor imagem para não confundir: o período de referência é um filme do ano de 2026 — tudo o que aconteceu entre janeiro e dezembro pode ser relevante para as perguntas de fluxo (colheu, criou, explorou, vendeu). A data de referência é uma foto em 31/12/2026 — interessa a condição existente naquele instante (a unidade existia? qual era sua situação naquele dia?).

Por isso uma atividade pode ser relevante para o período e, ao mesmo tempo, não existir mais na data: uma cultura colhida em outubro de 2026 e encerrada antes do fim do ano entra na lógica do período, enquanto a condição em 31/12 deve ser registrada conforme o questionário. Não é contradição nem dupla contagem: são recortes diferentes respondendo a perguntas diferentes. Cada variável do instrumento segue sua referência própria, e o recenseador aplica a instrução de cada item em vez de usar um único "tempo" para tudo.`,
        keyPoints: [
          'Período = filme do ano (fluxos e eventos).',
          'Data = foto de 31/12/2026 (condição pontual).',
          'Atividade encerrada no meio de 2026 pode contar para o período sem existir na data.',
        ],
        callout: 'A pegadinha-mãe do tópico: tratar data e período como sinônimos, ou usar o dia da entrevista (2027) como referência de todas as respostas.',
      },
      {
        heading: 'Objetivo e abrangência: o que o censo investiga',
        body: `O objetivo é investigar os estabelecimentos agropecuários, florestais e aquícolas no Brasil — sua estrutura e sua produção. Repare no trio: não é só agricultura e pecuária; exploração florestal e aquicultura também fazem parte do universo, desde que atendam aos critérios de recenseabilidade. Quem reduz o Censo Agro a "fazenda com plantação e gado" erra questões de enquadramento nos tópicos seguintes.

A abrangência é nacional e censitária: o território inteiro é dividido em setores de coleta para que nenhuma área fique sem cobertura. Isso não significa que todo endereço vira estabelecimento — significa que todo o território é percorrido e cada unidade encontrada é apurada pelos critérios. Abrangência territorial completa e critério de enquadramento são coisas diferentes: a primeira garante que ninguém seja esquecido; o segundo decide quem entra no questionário.`,
        keyPoints: [
          'Universo temático: agropecuária + florestal + aquícola.',
          'Abrangência nacional com cobertura territorial completa por setores.',
          'Percorrer tudo ≠ recensear todo endereço: o critério decide o enquadramento.',
        ],
      },
      {
        heading: 'Situações de campo em que a referência decide a resposta',
        body: `Três situações aparecem repetidamente. Primeira: o estabelecimento encerrou as atividades durante 2026. Não se apaga o ano: aplica-se a referência de cada pergunta — o que ocorreu no período é registrado conforme o instrumento, e a condição na data de referência também. Segunda: a unidade foi criada depois de 31/12/2026, já em 2027. Ela não existia na data de referência nem produziu no período; tratá-la como se tivesse produzido em 2026 inventa dado. Terceira: o informante responde pensando "hoje" (dia da entrevista em 2027). Cabe ao recenseador reconduzir a pergunta: "estou perguntando sobre o ano de 2026" ou "sobre a situação em 31 de dezembro de 2026", conforme o item.

Em nenhuma dessas situações o recenseador "ajusta" a resposta por conta própria, estima o que teria acontecido ou duplica o registro — uma para cada referência. Ele pergunta com a referência certa, registra o que o informante declara para aquela referência e segue o fluxo do questionário. Dúvida sobre qual referência vale para um item se resolve no manual e, persistindo, com a supervisão.`,
        keyPoints: [
          'Encerrou em 2026: período e data são registrados cada um a seu modo.',
          'Surgiu em 2027: não produziu em 2026 — não inventar passado.',
          'Informante responde "hoje": reconduzir para a referência do item.',
        ],
      },
      {
        heading: 'Como a Cesgranrio cobra o CT2',
        body: `O formato típico é um mini-cenário com datas: cultura colhida em outubro de 2026 e unidade encerrada em dezembro; coleta em 2027 e candidato concluindo que tudo deve descrever o dia da entrevista; atividade iniciada em 2027 sendo lançada no período. A alternativa correta sempre separa os três marcos e aplica a referência específica de cada pergunta.

Os distratores seguem um roteiro: trocar 2026 por 2027, reduzir o período a um dia, esticar a data para o ano inteiro, excluir tudo porque a unidade não existe mais na entrevista, ou duplicar o registro. Diante de qualquer questão com data, sublinhe mentalmente: isto é coleta, período ou data? Só depois leia as alternativas.`,
        keyPoints: [
          'Questão com data: classifique cada marco antes de olhar as alternativas.',
          'Distratores: ano trocado, período virando dia, data virando ano, exclusão total, duplicidade.',
        ],
      },
    ],
    glossary: [
      { term: 'Período de referência', definition: 'Intervalo sobre o qual se investigam os eventos e fluxos: 01/01/2026 a 31/12/2026.', example: 'Uma colheita feita em outubro de 2026 pertence ao período, mesmo que a entrevista seja em 2027.' },
      { term: 'Data de referência', definition: 'Marco pontual da condição investigada: 31/12/2026.', example: 'A situação do estabelecimento existente em 31/12/2026 é o retrato da data, ainda que ele feche em 2027.' },
      { term: 'Coleta', definition: 'Momento da operação de campo e da entrevista, em 2027; não é a referência das respostas.', example: 'O recenseador visita em 2027, mas pergunta sobre 2026.' },
      { term: 'Abrangência', definition: 'Extensão temática e territorial da investigação: estabelecimentos agropecuários, florestais e aquícolas em todo o Brasil.', example: 'Uma unidade de aquicultura entra no universo temático, se cumprir os critérios.' },
    ],
    concreteExample: {
      title: 'A cultura colhida em outubro e o estabelecimento fechado em dezembro',
      scenario: 'Em 2027, o recenseador entrevista um produtor que colheu uma cultura em outubro de 2026, mas encerrou as atividades do estabelecimento em dezembro de 2026, antes do dia 31. O produtor diz: "Não adianta registrar, porque no fim do ano eu já tinha fechado — e hoje, em 2027, não produzo nada."',
      resolution: 'Passo 1 — separar os marcos: coleta em 2027; período de referência é todo o ano de 2026; data de referência é 31/12/2026. Passo 2 — aplicar cada referência ao item correspondente: a colheita de outubro é fato do período e deve ser registrada conforme as perguntas de fluxo do questionário; a condição em 31/12/2026 (unidade já encerrada) é registrada conforme os itens que usam a data. Passo 3 — explicar ao produtor que o censo retrata 2026, não o dia da entrevista. O que NÃO fazer: excluir tudo porque a unidade não existe mais em 2027; lançar a colheita como produção de 2027; ou criar dois registros, um para cada referência.',
    },
    trap: 'Confundir os três tempos: usar o dia da entrevista (2027) como referência de tudo, tratar a data de 31/12/2026 como se fosse o ano inteiro, ou excluir a unidade que encerrou em 2026 ignorando o que ela produziu no período.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-02-1', type: 'quiz',
        prompt: 'No 12º Censo Agro, a coleta ocorre em 2027. Qual é o período de referência das informações investigadas?',
        options: [
          'De 1º de janeiro a 31 de dezembro de 2026.',
          'Apenas o dia da entrevista de cada produtor.',
          'Os cinco anos anteriores à entrevista.',
          'De 1º de janeiro a 31 de dezembro de 2027.',
        ],
        correctIndex: 0,
        feedback: 'Coleta em 2027, período de referência em 2026 (01/01 a 31/12/2026). Trocar para 2027 confunde coleta com referência; reduzir ao dia da entrevista apaga o ano investigado.',
      },
      {
        id: 'fix-ibge-rec-ct-02-2', type: 'quiz',
        prompt: 'Um produtor colheu uma cultura em outubro de 2026 e encerrou o estabelecimento em novembro de 2026. Como tratar essa situação?',
        options: [
          'Registrar a colheita como produção de 2027, ano da entrevista.',
          'Aplicar a referência de cada pergunta: a colheita é fato do período de 2026 e a condição em 31/12/2026 é registrada conforme o questionário.',
          'Criar dois estabelecimentos, um para o período e outro para a data.',
          'Excluir tudo, pois em 31/12/2026 a unidade já não existia.',
        ],
        correctIndex: 1,
        feedback: 'Período (filme de 2026) e data (foto de 31/12/2026) respondem a perguntas diferentes. Excluir tudo apaga o período; lançar em 2027 troca a referência; duplicar o registro cria duplicidade.',
      },
      {
        id: 'fix-ibge-rec-ct-02-3', type: 'quiz',
        prompt: 'Uma unidade produtiva foi instalada em março de 2027 e o informante quer que sua produção atual seja registrada no censo. Qual é a conduta correta?',
        options: [
          'Registrar a produção de 2027 como se fosse do período de referência.',
          'Estimar quanto ela teria produzido em 2026 e registrar a estimativa.',
          'Não atribuir a ela produção de 2026, pois não existia no período nem na data de referência, seguindo o tratamento do instrumento para a situação.',
          'Registrar a unidade no setor vizinho, onde há estabelecimentos mais antigos.',
        ],
        correctIndex: 2,
        feedback: 'A referência é 2026: unidade criada em 2027 não produziu no período nem existia em 31/12/2026. Lançar produção atual ou estimar passado inventa dado; mudar de setor não resolve referência temporal.',
      },
      {
        id: 'fix-ibge-rec-ct-02-4', type: 'quiz',
        prompt: 'Qual alternativa descreve corretamente a abrangência temática do 12º Censo Agro?',
        options: [
          'Todos os endereços rurais, independentemente de haver atividade produtiva.',
          'Somente grandes propriedades com registro formal.',
          'Apenas estabelecimentos com lavoura e pecuária que vendem a produção.',
          'Estabelecimentos agropecuários, florestais e aquícolas, apurados pelos critérios de recenseabilidade.',
        ],
        correctIndex: 3,
        feedback: 'O universo inclui agropecuária, exploração florestal e aquicultura, sempre pelos critérios. Limitar a quem vende ou a grandes propriedades reduz o universo; incluir todo endereço rural ignora o critério de enquadramento.',
      },
    ],
  },
  'ibge-rec-ct-03': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Estrutura permanente × estrutura temporária',
        body: `A operação censitária integra estruturas permanentes e temporárias do IBGE. A estrutura permanente é a instituição que existe antes e depois do censo: define conceitos, metodologia, sistemas e garante a comparabilidade. A estrutura temporária é montada para a coleta: postos censitários, equipes de campo e funções criadas para dar conta de percorrer o território inteiro em um período determinado — é nela que o recenseador atua.

Essa distinção explica a hierarquia: o recenseador não define conceito nem redesenha setor porque essas decisões pertencem à estrutura que responde pela padronização nacional. O trabalho dele é executar a coleta com fidelidade ao treinamento, registrar o que encontra e escalar divergências pela cadeia de supervisão, em vez de resolvê-las sozinho no campo.`,
        keyPoints: [
          'Permanente: conceitos, método, sistemas, comparabilidade.',
          'Temporária: postos e equipes de coleta, incluindo o recenseador.',
          'Quem coleta não redefine conceito nem limite por conta própria.',
        ],
      },
      {
        heading: 'As funções de campo e o que cada uma faz',
        body: `O material do edital resume a cadeia assim: o AOR gere o posto censitário; o ACA apoia a administração; o ACI apoia a tecnologia (equipamentos e sistemas); o ACR acompanha os postos e a produtividade; o ACS supervisiona diretamente os recenseadores; o Recenseador coleta as informações em campo; e CNQ/CEQ monitoram a qualidade. Não decore só as siglas: decore o verbo de cada uma, porque a prova troca os verbos entre as funções.

Repare na lógica de apoio: administração (ACA) e tecnologia (ACI) sustentam a operação; gestão do posto (AOR) e acompanhamento de produtividade (ACR) organizam o trabalho; supervisão (ACS) orienta quem coleta; qualidade (CNQ/CEQ) verifica se o processo está produzindo dado confiável. Quando a questão pergunta "a quem recorrer", a resposta depende do tipo de problema: dúvida de coleta e de limite vai ao ACS; problema de equipamento ou sistema envolve o apoio de tecnologia; questão administrativa, o apoio correspondente.`,
        keyPoints: [
          'AOR gere o posto; ACA apoia administração; ACI apoia tecnologia.',
          'ACR acompanha postos e produtividade; ACS supervisiona o recenseador.',
          'Recenseador coleta; CNQ/CEQ monitoram qualidade.',
        ],
        codeBlock: 'AOR  → gere o posto censitário\nACA  → apoio administrativo\nACI  → apoio de tecnologia\nACR  → acompanha postos e produtividade\nACS  → supervisiona diretamente o recenseador\nRecenseador → coleta presencial em campo\nCNQ/CEQ → monitoramento da qualidade',
      },
      {
        heading: 'O ACS é o supervisor direto: a regra de ouro da prova',
        body: `No edital do Recenseador, a coleta é presencial e o supervisor direto é o ACS (Agente Censitário Supervisor). É a ele que o recenseador leva dúvida de campo, divergência de limite, inconsistência entre instrumentos, dificuldade de acesso e situação não prevista no manual. A cadeia existe para que a decisão seja padronizada: se cada recenseador resolvesse a divergência do seu jeito, setores vizinhos tratariam o mesmo caso de formas opostas.

Isso não significa paralisia: o recenseador registra a ocorrência, preserva a informação já coletada, segue a orientação recebida e, quando a orientação é aguardar análise, não conclui a parte afetada por conta própria. Discordar da orientação não autoriza descumpri-la: registra-se a divergência e cumpre-se a cadeia. A alternativa "alterar o mapa e comunicar depois" é quase sempre o distrator errado, em qualquer tópico.`,
        keyPoints: [
          'Dúvida de campo/limite/acesso → ACS, supervisor direto.',
          'Registrar a ocorrência e seguir a orientação; discordância não autoriza decisão unilateral.',
          '"Corrigir primeiro e avisar depois" é o erro clássico.',
        ],
        callout: 'Se a alternativa manda o recenseador decidir sozinho sobre limite, conceito ou divergência — ou pedir ao informante que decida — ela está errada, mesmo que pareça "prática".',
      },
      {
        heading: 'Qualidade não é só conferir no fim: CNQ/CEQ e o papel de todos',
        body: `O monitoramento de qualidade (CNQ/CEQ) acompanha a operação para detectar problemas de processo: cobertura incompleta, inconsistências repetidas, desvios de procedimento. Mas qualidade não é tarefa exclusiva de quem monitora: ela começa no recenseador que aplica o conceito certo, registra fielmente e comunica divergência em vez de escondê-la para "fechar o setor".

Um colega usando procedimento diferente do treinamento, por exemplo, não é assunto para "combinar um meio-termo" entre recenseadores: comunica-se a supervisão para que o padrão seja restabelecido. Uniformidade local obtida combinando um desvio continua sendo desvio — e quebra a comparabilidade nacional que justifica a estrutura permanente.`,
        keyPoints: [
          'CNQ/CEQ monitoram qualidade do processo, não substituem a coleta correta.',
          'Desvio de procedimento de colega se comunica à supervisão, não se "combina".',
          'Esconder divergência para fechar o setor destrói qualidade.',
        ],
      },
      {
        heading: 'Como a Cesgranrio cobra o CT3',
        body: `Dois formatos dominam: trocar a função das siglas ("o ACI supervisiona os recenseadores", "o recenseador gere o posto") e montar cenário de divergência em que o recenseador precisa decidir a quem recorrer. No primeiro, vença pelo verbo de cada função. No segundo, a resposta correta quase sempre é registrar e acionar o ACS, seguindo a orientação.

Distratores recorrentes: pedir ao informante que escolha o setor, alterar geocódigo para fechar a coleta, ignorar a orientação porque discorda, tratar problema de tecnologia como decisão de conceito. Pergunte sempre: esta decisão está dentro da atribuição do recenseador? Se envolve limite, conceito ou procedimento, ela sobe a cadeia.`,
        keyPoints: [
          'Sigla se decora pelo verbo: gerir, apoiar, acompanhar, supervisionar, coletar, monitorar.',
          'Cenário de divergência → registrar + ACS + seguir orientação.',
        ],
      },
    ],
    glossary: [
      { term: 'ACS', definition: 'Agente Censitário Supervisor, responsável pela supervisão direta dos recenseadores em campo.', example: 'Dúvida sobre limite do setor é levada ao ACS antes de continuar a coleta na área afetada.' },
      { term: 'AOR', definition: 'Função que gere o posto censitário, a base operacional temporária da coleta.', example: 'Organização do posto e da equipe local passa pela gestão do AOR, não pelo recenseador.' },
      { term: 'ACI e ACA', definition: 'Apoios de tecnologia (ACI) e de administração (ACA) que sustentam a operação de campo.', example: 'Falha de equipamento/sistema envolve o apoio de tecnologia; questão administrativa, o ACA.' },
      { term: 'CNQ/CEQ', definition: 'Instâncias de monitoramento da qualidade da operação censitária.', example: 'Inconsistências repetidas em vários setores são detectadas pelo monitoramento de qualidade.' },
    ],
    concreteExample: {
      title: 'O limite que não fecha e a pressa para concluir o setor',
      scenario: 'Ao percorrer o setor, o recenseador percebe que o marco descrito como limite não existe mais e que dois acessos podem pertencer ao setor vizinho. Faltam poucos dias para o prazo interno da equipe e um colega sugere: "Desenha o limite pelo caminho novo, coleta tudo e avisa o supervisor no relatório final."',
      resolution: 'Passo 1 — reconhecer a atribuição: limite de setor não é decisão do recenseador; a supervisão direta é do ACS. Passo 2 — registrar a divergência com o máximo de precisão (onde, o que o descritivo diz, o que foi encontrado) e comunicar o ACS, seguindo a orientação sobre como tratar os acessos afetados. Passo 3 — continuar a coleta nas partes sem divergência, sem concluir a área duvidosa por conta própria. O que NÃO fazer: redesenhar o perímetro, coletar nos dois lados "para garantir", pedir a um morador que defina o limite ou alterar o geocódigo — tudo isso gera duplicidade ou omissão e quebra a padronização.',
    },
    trap: 'Trocar os verbos das funções e, principalmente, autorizar decisão unilateral: qualquer alternativa em que o recenseador redesenha limite, define conceito, ignora a orientação do ACS ou delega a decisão ao informante está errada.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-03-1', type: 'quiz',
        prompt: 'Um recenseador identifica divergência entre o limite descrito e o caminho encontrado em campo. Qual conduta respeita a estrutura de supervisão?',
        options: [
          'Registrar a divergência, levá-la ao ACS e seguir a orientação operacional.',
          'Pedir ao produtor mais próximo que defina a qual setor pertence o acesso.',
          'Coletar nos dois lados do limite para não omitir nenhuma unidade.',
          'Redesenhar o limite pelo caminho atual e comunicar no relatório final.',
        ],
        correctIndex: 0,
        feedback: 'O ACS é o supervisor direto e limite não se redesenha unilateralmente. Delegar ao informante transfere uma decisão oficial; coletar nos dois lados gera duplicidade.',
      },
      {
        id: 'fix-ibge-rec-ct-03-2', type: 'quiz',
        prompt: 'Assinale a associação correta entre função e atribuição na operação censitária:',
        options: [
          'Recenseador — gere o posto censitário.',
          'AOR — gere o posto censitário; ACS — supervisiona os recenseadores.',
          'ACA — define os conceitos do questionário.',
          'ACI — supervisiona diretamente os recenseadores.',
        ],
        correctIndex: 1,
        feedback: 'AOR gere o posto e ACS supervisiona quem coleta. ACI apoia tecnologia (não supervisiona), o recenseador coleta (não gere o posto) e conceito é definição da estrutura permanente, não do apoio administrativo.',
      },
      {
        id: 'fix-ibge-rec-ct-03-3', type: 'quiz',
        prompt: 'O ACS orienta que uma inconsistência territorial seja analisada antes de a coleta continuar naquela área. O recenseador discorda e acha a análise desnecessária. O que ele deve fazer?',
        options: [
          'Ignorar a orientação e concluir o setor, pois conhece melhor o terreno.',
          'Alterar o mapa conforme seu julgamento e avisar depois.',
          'Registrar a ocorrência e cumprir a orientação da supervisão, sem decisão unilateral.',
          'Submeter a decisão a votação entre os produtores da área.',
        ],
        correctIndex: 2,
        feedback: 'A cadeia de supervisão existe para padronizar decisões; discordância se registra, não se impõe. Concluir por conta própria ou votar com informantes quebra o procedimento.',
      },
      {
        id: 'fix-ibge-rec-ct-03-4', type: 'quiz',
        prompt: 'Um recenseador percebe que um colega aplica procedimento diferente do treinamento para classificar unidades. Qual é a atitude adequada?',
        options: [
          'Alterar os dados já coletados pelo colega sem consultar ninguém.',
          'Adotar o procedimento do colega para manter uniformidade na equipe local.',
          'Combinar com o colega um procedimento intermediário.',
          'Comunicar a supervisão e seguir as orientações oficiais de coleta.',
        ],
        correctIndex: 3,
        feedback: 'Desvio de procedimento se comunica à supervisão para restabelecer o padrão. Uniformidade local em torno de um desvio continua sendo desvio, e corrigir dados alheios sem consulta viola o procedimento.',
      },
    ],
  },
  'ibge-rec-ct-04': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Setor censitário: o recorte territorial da coleta',
        body: `O setor censitário é o recorte territorial de coleta atribuído a um recenseador. É a unidade que organiza a cobertura: o território do país é dividido em setores para que cada pedaço tenha um responsável, nenhuma área fique sem percurso e nenhuma unidade seja contada duas vezes. O setor é identificado pelo geocódigo e delimitado pelo mapa e pelo descritivo que o recenseador recebe.

Pense no setor como a "área de responsabilidade" do recenseador. Dentro dele, ele deve percorrer, localizar acessos, atualizar a lista de endereços e apurar as unidades. Fora dele, a responsabilidade é de outro recenseador — coletar além do limite, mesmo com boa intenção, invade a área do colega e gera duplicidade.`,
        keyPoints: [
          'Setor = recorte territorial atribuído a um recenseador.',
          'Identificado pelo geocódigo; delimitado por mapa e descritivo.',
          'Coletar fora do setor gera duplicidade; não percorrer dentro gera omissão.',
        ],
      },
      {
        heading: 'Área de trabalho: um ou mais municípios',
        body: `A área de trabalho reúne um ou mais municípios e organiza a operação em escala maior que o setor. Enquanto o setor é a unidade fina da coleta (o percurso de um recenseador), a área de trabalho é o recorte de organização da equipe e da supervisão sobre um conjunto de setores e municípios.

Confundir os dois leva a erros de escala: o recenseador não "cobre a área de trabalho", ele cobre o setor que lhe foi atribuído dentro dela. Da mesma forma, um problema que afeta vários setores ou municípios sobe na cadeia operacional, porque ultrapassa a atribuição de um único recenseador.`,
        keyPoints: [
          'Área de trabalho = um ou mais municípios (organização da operação).',
          'Setor = unidade fina de coleta de um recenseador.',
          'O recenseador responde pelo seu setor, não pela área inteira.',
        ],
      },
      {
        heading: 'Posto censitário: base de apoio, não território de coleta',
        body: `O posto censitário é a base operacional temporária de gerenciamento da coleta: é onde a equipe se organiza, recebe orientação, trata pendências e tem apoio administrativo e de tecnologia. Ele é gerido pelo AOR. O ponto decisivo: o posto não é um recorte territorial de coleta e não substitui os limites do setor.

Por isso o posto pode ficar fora do setor de um recenseador — até em outro município — sem que isso invalide o setor ou desloque sua área. Encerrar o expediente no posto também não comprova cobertura: cobertura se comprova pelo percurso e registro da área atribuída. A prova adora a inferência errada "o posto fica aqui, logo o setor termina aqui".`,
        keyPoints: [
          'Posto = base temporária de apoio e gerenciamento (gestão do AOR).',
          'Posto fora do setor não invalida nem desloca o setor.',
          'Presença no posto ≠ cobertura territorial realizada.',
        ],
        callout: 'Pegadinha central do CT4: tratar posto como limite geográfico. O posto apoia a equipe; quem define onde coletar é o setor, com mapa e descritivo.',
      },
      {
        heading: 'Como os três conceitos se encaixam na operação',
        body: `Na prática, a engrenagem é: a área de trabalho (municípios) é dividida em setores; cada setor é atribuído a um recenseador, que o percorre com mapa, descritivo, lista de endereços e DMC; o posto dá suporte a essa equipe, com supervisão do ACS e gestão do AOR. Quando surge divergência de limite, ela é tratada pela supervisão — não pelo deslocamento do posto nem pela vontade do recenseador.

Um teste rápido para questões: se a alternativa usa o posto para definir território, está errada; se usa a área de trabalho como se fosse o percurso de um recenseador, está errada; se atribui ao setor a função de base administrativa, também. Cada conceito tem um verbo: setor delimita a coleta, área de trabalho organiza municípios, posto apoia e gerencia.`,
        keyPoints: [
          'Setor delimita; área de trabalho organiza; posto apoia/gerencia.',
          'Divergência de limite se resolve pela supervisão, não mudando o posto.',
        ],
        codeBlock: 'ÁREA DE TRABALHO → um ou mais municípios (organização)\n  └─ SETORES → recorte territorial de cada recenseador\nPOSTO CENSITÁRIO → base temporária de apoio/gerenciamento',
      },
      {
        heading: 'Decisões de campo envolvendo setor, área e posto',
        body: `Situação típica: ao fim do dia, resta uma parte do setor sem percurso, mas o recenseador já retornou ao posto. A inferência correta é que a cobertura está incompleta e precisa ser concluída conforme o planejamento com a supervisão — o retorno ao posto não "fecha" o setor. Outra: o recenseador descobre uma unidade logo além do limite, em área do colega. Ele não a coleta por conta própria; comunica a informação pela cadeia para que o responsável a trate, evitando duplicidade.

Também é comum a dúvida inversa: uma unidade da lista prévia está dentro do setor, mas o acesso se dá por estrada que passa pelo setor vizinho. O que define a atribuição é a localização da unidade no recorte territorial, não o caminho usado para chegar — e qualquer dúvida concreta de limite vai ao ACS com mapa e descritivo em mãos.`,
        keyPoints: [
          'Setor sem percurso completo = cobertura incompleta, mesmo após voltar ao posto.',
          'Unidade além do limite: comunicar, não coletar por conta própria.',
          'Atribuição segue a localização no setor, não a estrada de acesso.',
        ],
      },
    ],
    glossary: [
      { term: 'Setor censitário', definition: 'Recorte territorial de coleta atribuído a um recenseador, identificado pelo geocódigo.', example: 'Mapa e descritivo definem a área que o recenseador deve percorrer.' },
      { term: 'Área de trabalho', definition: 'Recorte de organização da operação que reúne um ou mais municípios.', example: 'Vários setores de dois municípios podem compor uma mesma área de trabalho.' },
      { term: 'Posto censitário', definition: 'Base operacional temporária de apoio e gerenciamento da coleta, gerida pelo AOR.', example: 'A equipe recebe orientação e trata pendências no posto, que pode ficar fora do setor.' },
      { term: 'Cobertura', definition: 'Percurso e registro completos da área atribuída, sem omissão nem duplicidade.', example: 'Setor com trecho não percorrido tem cobertura incompleta, ainda que a lista prévia tenha sido visitada.' },
    ],
    concreteExample: {
      title: 'O posto em outro município e o setor "que terminaria no posto"',
      scenario: 'O posto censitário da equipe fica na sede de um município vizinho, fora do setor rural atribuído à recenseadora. Ao planejar o percurso, ela conclui que sua área de coleta "vai até onde dá para voltar ao posto no mesmo dia" e deixa um trecho distante do setor para depois, sem comunicar ninguém.',
      resolution: 'Passo 1 — separar os conceitos: o posto é base de apoio e pode ficar fora do setor; quem define a área de coleta é o setor, delimitado por mapa e descritivo. Passo 2 — planejar o percurso para cobrir o setor inteiro, organizando rotas e dias com a supervisão (ACS), inclusive o trecho distante. Passo 3 — se houver dificuldade real de acesso ou prazo, comunicar o ACS para reorganização operacional, em vez de encolher o setor por conta própria. O que NÃO fazer: tratar a distância até o posto como limite, considerar o setor concluído por ter voltado ao posto, ou transferir o trecho ao colega sem passar pela supervisão.',
    },
    trap: 'Usar o posto censitário como limite territorial ("o setor termina no posto", "posto fora do setor invalida a coleta") ou confundir área de trabalho com o percurso de um único recenseador.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-04-1', type: 'quiz',
        prompt: 'O posto censitário fica fora do setor atribuído ao recenseador. O que isso significa?',
        options: [
          'A base de apoio e a área territorial de coleta são elementos distintos; o setor continua definido pelo seu recorte oficial.',
          'O limite do setor está inválido e deve ser redesenhado.',
          'A coleta deve ocorrer somente dentro do posto.',
          'O setor passa a ser o local onde está o posto.',
        ],
        correctIndex: 0,
        feedback: 'Posto é apoio/gerenciamento; setor é o recorte territorial. A localização do posto não desloca nem invalida o setor, e coleta se faz no território atribuído.',
      },
      {
        id: 'fix-ibge-rec-ct-04-2', type: 'quiz',
        prompt: 'Um recenseador encerra o expediente no posto, mas uma parte do seu setor ainda não foi percorrida. Qual inferência é correta?',
        options: [
          'O trecho restante passa automaticamente ao setor vizinho.',
          'A presença no posto não comprova a cobertura; o trecho pendente precisa ser percorrido e registrado conforme o planejamento com a supervisão.',
          'O setor deve ser reduzido ao trecho já percorrido.',
          'A cobertura está completa, pois ele retornou ao posto.',
        ],
        correctIndex: 1,
        feedback: 'Cobertura é percurso e registro da área atribuída. Voltar ao posto não fecha o setor, o trecho não muda de dono sozinho e o recenseador não encolhe o próprio setor.',
      },
      {
        id: 'fix-ibge-rec-ct-04-3', type: 'quiz',
        prompt: 'Qual afirmação distingue corretamente área de trabalho e setor censitário?',
        options: [
          'Setor é a base administrativa da equipe; área de trabalho é o mapa do percurso.',
          'Área de trabalho é o percurso diário de um recenseador; setor reúne vários municípios.',
          'Área de trabalho reúne um ou mais municípios para organizar a operação; setor é o recorte territorial de coleta atribuído a um recenseador.',
          'Os dois termos são sinônimos e podem ser trocados em qualquer documento.',
        ],
        correctIndex: 2,
        feedback: 'Área de trabalho organiza municípios; setor é a unidade fina de coleta. A primeira alternativa inverte as escalas, e as demais apagam a distinção ou trocam o setor pela base administrativa (que é o posto).',
      },
      {
        id: 'fix-ibge-rec-ct-04-4', type: 'quiz',
        prompt: 'Ao percorrer o limite do seu setor, o recenseador encontra uma unidade produtiva logo além da divisa, já no setor do colega. Qual é a conduta adequada?',
        options: [
          'Alterar o limite no mapa para incluir a unidade no seu setor.',
          'Coletar a unidade, pois está perto e assim evita omissão.',
          'Ignorar a unidade e não comunicar ninguém.',
          'Comunicar a informação pela cadeia de supervisão para que o responsável pelo setor a trate, sem coletar fora do seu limite.',
        ],
        correctIndex: 3,
        feedback: 'Coletar além do limite invade a área do colega e gera duplicidade; ignorar sem comunicar pode gerar omissão. O correto é escalar a informação pela supervisão. Redesenhar limite é decisão que não cabe ao recenseador.',
      },
    ],
  },
  'ibge-rec-ct-05': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Cinco instrumentos, cinco funções — nenhum substitui o outro',
        body: `O trabalho de campo se apoia em instrumentos complementares: o mapa do setor mostra o recorte territorial e os elementos de referência; o descritivo descreve textualmente o perímetro (ponto inicial/final, limites, exclusões); o Mapa Municipal Estatístico (MME) mostra os setores e acessos no contexto do município; o DMC (dispositivo móvel de coleta) registra questionário, mapas e endereços; e o manual orienta conceitos e procedimentos.

A palavra-chave é complementaridade. Cada instrumento responde a uma pergunta diferente: onde é meu setor (mapa/descritivo), como ele se encaixa no município e por onde chego (MME), onde registro e consulto a lista (DMC), como classifico e procedo (manual). Quando um deles falha ou diverge dos outros, a solução não é eleger um "vencedor" e descartar os demais: é confrontar as informações e, persistindo a divergência, acionar a supervisão.`,
        keyPoints: [
          'Mapa: recorte e referências. Descritivo: perímetro em texto.',
          'MME: setores e acessos no município. DMC: registro, questionário, lista.',
          'Manual: conceitos e procedimentos. Nenhum substitui o outro.',
        ],
        codeBlock: 'MAPA DO SETOR → onde é minha área e seus elementos\nDESCRITIVO    → perímetro descrito (início/fim, limites, exclusões)\nMME           → setores e acessos no contexto municipal\nDMC           → questionário, mapas digitais e lista de endereços\nMANUAL        → conceitos e procedimentos oficiais',
      },
      {
        heading: 'Mapa e descritivo: a dupla que define o limite',
        body: `Mapa e descritivo definem juntos a área do recenseador. O mapa dá a visão espacial — forma do setor, estradas, rios, construções, setores vizinhos. O descritivo dá a descrição ordenada do perímetro: ponto inicial, percurso pelos elementos de limite (rios, estradas, caminhos, linhas secas), ponto final, setores excluídos e observações de acessibilidade.

Ler só o mapa sem o descritivo é arriscado: uma linha no desenho pode ser interpretada de várias formas, e é o texto do descritivo que diz exatamente por onde o perímetro passa e o que está excluído. Ler só o descritivo sem o mapa também: perde-se a noção espacial de rotas e vizinhanças. O procedimento correto cruza os dois antes de sair a campo e sempre que surge dúvida de limite.`,
        keyPoints: [
          'Mapa = visão espacial; descritivo = perímetro ordenado em texto.',
          'Descritivo informa exclusões e acessibilidade que o desenho não mostra sozinho.',
          'Dúvida de limite se confere na dupla mapa + descritivo.',
        ],
      },
      {
        heading: 'MME: o setor dentro do município',
        body: `O Mapa Municipal Estatístico mostra os setores e os acessos no âmbito do município. Ele serve para planejar: entender como os setores se distribuem, quais estradas ligam as áreas, onde estão os acessos principais e como o setor do recenseador se relaciona com os vizinhos. É o instrumento de visão ampla, enquanto o mapa do setor é o de detalhe.

No planejamento de uma rota rural, o cruzamento típico é: MME para a visão municipal e os acessos, mapa do setor para o detalhe do recorte, descritivo para o perímetro e exclusões, e lista de endereços no DMC para as unidades conhecidas. Usar só o MME para decidir limite fino, ou só o mapa do setor sem saber como chegar, são erros opostos que a prova explora.`,
        keyPoints: [
          'MME = visão municipal: setores e acessos.',
          'Planejamento de rota cruza MME + mapa do setor + descritivo + lista.',
          'MME não decide limite fino; mapa do setor não mostra o contexto municipal.',
        ],
      },
      {
        heading: 'DMC: ferramenta de registro, não autoridade conceitual',
        body: `O DMC registra o questionário e apresenta recursos como mapas e a lista de endereços. Ele ajuda muito — organiza a coleta, aplica fluxos e críticas, guarda o que foi registrado — mas não elimina a leitura do mapa nem a conferência humana, não define sozinho quem é unidade recenseável, não substitui treinamento e manual e não garante que a informação registrada seja verdadeira.

Duas ilusões precisam ser desfeitas. Primeira: "está no DMC, logo está certo" — a lista prévia pode estar desatualizada e o ponto automático de GPS pode cair longe da entrada. Segunda: "o DMC falhou, logo não existe unidade" — falha de camada, sinal ou equipamento não prova inexistência de acesso ou estabelecimento; usam-se os instrumentos disponíveis, registra-se a ocorrência e comunica-se a supervisão (e o apoio de tecnologia) conforme o procedimento.`,
        keyPoints: [
          'DMC registra e apoia; quem classifica é o recenseador pelo manual.',
          'Estar no DMC não garante verdade; falhar no DMC não prova inexistência.',
          'Falha tecnológica se registra e se comunica, sem presumir o campo.',
        ],
        callout: 'Pegadinha do CT5: eleger um instrumento como infalível ("siga sempre a imagem", "a lista do DMC decide", "o GPS define o limite"). A resposta certa confronta instrumentos e escala a divergência.',
      },
      {
        heading: 'Manual: onde moram o conceito e o procedimento',
        body: `O manual é a referência de conceitos e procedimentos: o que é estabelecimento recenseável, como tratar produtor sem área, como registrar endereço, o que fazer diante de cada situação especial. Quando a memória do treinamento falha ou o caso concreto não se encaixa no exemplo decorado, é ao manual que se recorre — e, se ainda restar dúvida de aplicação, ao ACS.

Isso tem uma consequência para a prova: alternativas que mandam decidir "pelo bom senso", "pela experiência local" ou "pelo que o informante acha" estão erradas quando existe regra no manual. O bom senso ajuda a abordar pessoas; quem decide enquadramento e procedimento é o critério oficial.`,
        keyPoints: [
          'Manual = conceitos e procedimentos oficiais.',
          'Caso não previsto na memória: manual primeiro, ACS depois.',
          '"Bom senso" não substitui critério de enquadramento.',
        ],
      },
      {
        heading: 'Divergência entre instrumentos: o procedimento em três passos',
        body: `Quando DMC, descritivo, mapa e imagem contam histórias diferentes, o roteiro é: (1) confrontar os instrumentos entre si e com a observação de campo; (2) registrar a divergência com precisão, sem apagar nem "corrigir" o documento oficial; (3) buscar orientação da supervisão antes de alterar cobertura, limite ou registro. Coletar nos dois lados e "remover duplicidade depois por conta própria" não é atalho aceitável.

Exemplo: a imagem indica construção nova, a lista não tem o endereço e o GPS oscila. A decisão segura é confirmar o local com mapa, percurso e observação em campo e registrar a unidade segundo o protocolo — sem descartar a construção por não constar da lista, sem aceitar qualquer coordenada e sem deduzir produção pelo tamanho do telhado.`,
        keyPoints: [
          'Confrontar → registrar a divergência → orientação da supervisão.',
          'Nunca apagar a divergência escolhendo o instrumento "mais conveniente".',
          'Imagem nova + lista vazia = verificar em campo, não descartar nem inventar.',
        ],
      },
    ],
    glossary: [
      { term: 'MME (Mapa Municipal Estatístico)', definition: 'Mapa que mostra os setores censitários e os acessos no contexto do município.', example: 'Antes da rota rural, o recenseador usa o MME para ver por quais estradas se chega ao setor.' },
      { term: 'DMC', definition: 'Dispositivo móvel de coleta que registra questionário, mapas e lista de endereços e aplica fluxos e críticas.', example: 'A entrevista é registrada no DMC, mas a classificação da unidade segue o manual.' },
      { term: 'Descritivo do setor', definition: 'Descrição textual do perímetro: ponto inicial/final, elementos de limite, exclusões e observações.', example: 'O descritivo informa que uma área está excluída do setor, ainda que apareça perto do trajeto.' },
      { term: 'Manual', definition: 'Referência oficial de conceitos e procedimentos da operação.', example: 'Diante de um produtor sem área, o recenseador confere no manual o tratamento previsto.' },
    ],
    concreteExample: {
      title: 'Três instrumentos, três histórias sobre o mesmo acesso',
      scenario: 'No planejamento do dia, o DMC mostra um acesso por uma estrada de terra; o descritivo indica como marco de limite um caminho diferente; e a imagem de satélite sugere uma terceira rota, aparentemente mais curta. O recenseador pensa em seguir a imagem, redesenhar o trecho no mapa e ganhar tempo.',
      resolution: 'Passo 1 — confrontar: sobrepor mapa do setor, descritivo e MME, identificando exatamente onde as informações divergem e qual trecho do limite está em dúvida. Passo 2 — registrar a divergência e comunicar o ACS antes de alterar cobertura ou percurso na área afetada, seguindo a orientação recebida. Passo 3 — em campo, verificar os elementos reais (estrada, caminho, marco) sem tratar nenhum instrumento isolado como infalível. O que NÃO fazer: seguir sempre a imagem mais recente, usar o DMC como fonte única, escolher a rota mais curta redesenhando o perímetro ou descartar o descritivo porque o GPS está ativo.',
    },
    trap: 'Eleger um instrumento como autoridade absoluta: "a lista do DMC decide", "a imagem de satélite substitui o descritivo", "o GPS define o limite" ou "o DMC define quem é recenseável". Instrumentos são complementares e divergência se confronta e se escala.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-05-1', type: 'quiz',
        prompt: 'Ao planejar um percurso rural, qual uso dos instrumentos está correto?',
        options: [
          'Cruzar MME, mapa do setor, descritivo e recursos do DMC, conforme o manual.',
          'Usar apenas a lista prévia, mesmo que existam endereços novos.',
          'Confiar só no GPS automático, sem revisar mapa e descritivo.',
          'Usar somente a imagem de satélite, sem conferir os limites do setor.',
        ],
        correctIndex: 0,
        feedback: 'Cada instrumento tem função complementar: MME dá o contexto municipal, mapa e descritivo definem o recorte, DMC registra e lista, manual orienta. Isolar qualquer um deles cria risco de omissão ou duplicidade.',
      },
      {
        id: 'fix-ibge-rec-ct-05-2', type: 'quiz',
        prompt: 'Qual é o papel do DMC na operação censitária?',
        options: [
          'Substituir o treinamento e o manual.',
          'Apoiar o registro, apresentando questionário, mapas e endereços, sem eliminar a conferência humana.',
          'Alterar os limites oficiais quando o sinal estiver fraco.',
          'Definir por conta própria quem é unidade recenseável.',
        ],
        correctIndex: 1,
        feedback: 'O DMC é ferramenta de registro e apoio. Quem classifica é o recenseador aplicando o manual; limite oficial não muda por falha de sinal, e nenhum equipamento substitui treinamento.',
      },
      {
        id: 'fix-ibge-rec-ct-05-3', type: 'quiz',
        prompt: 'O mapa municipal mostra um acesso, mas o DMC não carrega a camada correspondente. Qual alternativa mantém a qualidade da coleta?',
        options: [
          'Registrar uma coordenada aproximada sem conferir o local.',
          'Encerrar o setor porque a camada não carregou.',
          'Usar os instrumentos disponíveis, registrar a falha e comunicá-la, sem presumir que o acesso não existe.',
          'Criar o acesso no limite de outro setor.',
        ],
        correctIndex: 2,
        feedback: 'Falha tecnológica não prova inexistência do acesso. O correto é trabalhar com os demais instrumentos, registrar e comunicar a falha. Encerrar o setor gera omissão; inventar acesso ou coordenada gera dado falso.',
      },
      {
        id: 'fix-ibge-rec-ct-05-4', type: 'quiz',
        prompt: 'No DMC há lista de endereços e mapa, mas o descritivo aponta um limite distinto do desenho. Qual ação reduz o risco de omissão ou duplicidade?',
        options: [
          'Escolher o limite mais curto e apagar o outro.',
          'Priorizar sempre a lista, mesmo diante do mapa.',
          'Coletar nos dois lados e remover duplicidades depois por conta própria.',
          'Conferir os instrumentos, registrar a divergência e buscar orientação antes de alterar a cobertura.',
        ],
        correctIndex: 3,
        feedback: 'Divergência entre instrumentos se confronta, se registra e se escala à supervisão. Apagar uma versão, eleger a lista como infalível ou coletar em dobro cria exatamente os erros que o procedimento evita.',
      },
    ],
  },
  'ibge-rec-ct-06': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'O que é a lista prévia e de onde ela vem',
        body: `A lista prévia carregada no DMC reúne as unidades conhecidas por censos anteriores e por registros administrativos. Ela é o ponto de partida do trabalho: diz ao recenseador o que já se sabe que existe (ou existiu) no setor, para que ele não comece do zero. Mas o nome entrega o limite: é prévia, ou seja, anterior à verificação de campo — e o território muda entre uma operação e outra.

Unidades surgem, fecham, mudam de atividade, são demolidas ou passam a funcionar sazonalmente. Por isso a lista orienta a busca, mas não a encerra: a ausência de um endereço nela não prova que ele inexiste, e a presença nela não prova que a unidade continua existindo nem que é recenseável. Quem prova é a verificação em campo, com percurso do setor.`,
        keyPoints: [
          'Lista prévia = unidades de censos anteriores + registros administrativos.',
          'É ponto de partida, não retrato atual garantido.',
          'Ausência na lista não prova inexistência; presença não prova recenseabilidade.',
        ],
      },
      {
        heading: 'Atualização em campo: confirmar, incluir, tratar o não localizado',
        body: `O trabalho de atualização tem três movimentos. Confirmar os endereços existentes, verificando em campo o que a lista anuncia. Incluir os novos encontrados — por imagem, durante o percurso ou por indicação que se verifica no local — visitando e registrando a unidade conforme o protocolo. E tratar os que não foram localizados conforme o procedimento previsto, após a verificação devida, sem exclusão automática por uma única tentativa frustrada.

Repare que os três movimentos exigem campo. Não se confirma endereço da cadeira do posto, não se inclui unidade só porque alguém mencionou, e não se exclui porque "parecia vazio". Cada situação encontrada tem um tratamento de registro previsto; o recenseador aplica o protocolo em vez de improvisar um desfecho.`,
        keyPoints: [
          'Confirmar existentes, incluir novos encontrados, tratar não localizados pelo protocolo.',
          'Nenhum dos três movimentos se faz sem verificação em campo.',
          'Uma tentativa frustrada não autoriza exclusão automática.',
        ],
        callout: 'Pegadinha do CT6: tratar a lista prévia como definitiva — ignorar unidade nova porque "não estava carregada" ou forçar entrevista em endereço listado sem apurar a situação.',
      },
      {
        heading: 'Endereço na lista ≠ estabelecimento recenseável',
        body: `A lista é de endereços/unidades conhecidas; o enquadramento como estabelecimento recenseável depende dos critérios apurados na abordagem. Um endereço listado pode corresponder hoje a uma residência sem atividade investigada; nesse caso, registra-se a situação conforme o procedimento e distingue-se o endereço da unidade recenseável, em vez de forçar uma entrevista agropecuária só porque o endereço estava na lista.

O inverso também ocorre: uma casa listada como residência pode ser o endereço de contato de uma exploração localizada em terreno distante. Aí o recenseador investiga a localização e a relação com a unidade segundo os critérios, sem confundir endereço com estabelecimento e sem criar dois registros automaticamente. Endereço é onde se localiza; estabelecimento é a unidade de produção/exploração — conceitos que se cruzam, mas não se confundem.`,
        keyPoints: [
          'Lista traz endereços conhecidos; recenseabilidade se apura pelos critérios.',
          'Endereço listado sem atividade: registrar a situação, não forçar entrevista.',
          'Residência ligada a exploração distante: investigar a relação, sem duplicar.',
        ],
      },
      {
        heading: 'Situações que a atualização precisa saber tratar',
        body: `Alguns cenários se repetem. Unidade vazia na visita, mas que funciona sazonalmente segundo o vizinho: aplica-se o procedimento de visita e registro para a situação, verificando a unidade antes de classificá-la — sem excluir de imediato, sem marcar como entrevistada com respostas do vizinho e sem tratar relato de terceiro como resposta do produtor. Endereço novo encontrado e outro demolido no mesmo percurso: inclui-se o novo e trata-se o não localizado pelo protocolo, sem "substituir" um pelo outro para manter o total.

Galpão novo visto no percurso, fora da lista, com atividade produtiva constatada: a lista estava incompleta e o achado é tratado conforme o protocolo de inclusão. Em todos os casos, o fio condutor é o mesmo: verificar, registrar a situação real e aplicar o tratamento previsto — nunca estimar produção sem abordagem, duplicar endereço próximo ou redesenhar o setor para acomodar o achado.`,
        keyPoints: [
          'Vazia na visita ≠ inexistente: seguir o procedimento da situação.',
          'Relato de vizinho orienta a verificação, não vira resposta do produtor.',
          'Novo + demolido: incluir um e tratar o outro, sem substituição contábil.',
        ],
      },
      {
        heading: 'Por que a atualização é o coração da cobertura',
        body: `Se o censo precisa cobrir o universo sem omissão nem duplicidade, a atualização da lista é onde isso se ganha ou se perde. Ignorar unidade nova gera omissão; manter endereço inexistente como confirmado gera dado fantasma; duplicar registro para "compensar" gera duplicidade. O percurso completo do setor, e não apenas a visita aos endereços listados, é o que transforma a lista prévia em retrato atual.

Para a prova, guarde o teste: a alternativa manda confiar na lista sem verificar, descartar o que não está nela, excluir sem conferir ou preencher sem abordar? Está errada. A alternativa manda percorrer, verificar, incluir o novo e tratar o não localizado pelo protocolo? É a correta.`,
        keyPoints: [
          'Atualização bem feita = sem omissão, sem fantasma, sem duplicidade.',
          'Percurso do setor inteiro, não só visita à lista.',
        ],
      },
    ],
    glossary: [
      { term: 'Lista prévia', definition: 'Relação inicial de endereços/unidades conhecidos por censos anteriores e registros administrativos, carregada no DMC.', example: 'O recenseador parte da lista, mas percorre o setor para confirmar e atualizar.' },
      { term: 'Atualização de endereços', definition: 'Verificação em campo que confirma existentes, inclui novos encontrados e trata os não localizados conforme o protocolo.', example: 'Um estabelecimento novo visto no percurso é visitado e incluído.' },
      { term: 'Unidade não localizada', definition: 'Endereço da lista que não foi encontrado na verificação; seu tratamento segue o procedimento previsto, sem exclusão automática.', example: 'Após conferir o local e o entorno, registra-se a situação conforme o protocolo.' },
      { term: 'Omissão', definition: 'Deixar de recensear unidade que pertence ao universo, por exemplo ignorando achado fora da lista.', example: 'Descartar o galpão novo porque não estava pré-carregado é omissão.' },
    ],
    concreteExample: {
      title: 'O galpão novo, a casa vazia e o endereço demolido no mesmo dia',
      scenario: 'Num único percurso, a recenseadora encontra: um galpão com atividade produtiva que não consta da lista prévia; um endereço listado que está vazio, com o vizinho afirmando que a unidade funciona só na época da colheita; e um endereço listado cujo imóvel foi demolido. Um colega sugere ignorar o galpão, excluir a casa vazia e "trocar" o demolido pelo galpão para manter a contagem.',
      resolution: 'Passo 1 — galpão novo: verificar a unidade e incluí-la conforme critérios e protocolo; a lista prévia estava incompleta. Passo 2 — casa vazia sazonal: aplicar o procedimento de visita/registro para a situação e verificar a unidade antes de classificá-la, sem excluir de imediato e sem usar o vizinho como informante. Passo 3 — imóvel demolido: após a conferência, tratar o endereço não localizado conforme o protocolo. O que NÃO fazer: ignorar o achado fora da lista, excluir por uma visita vazia, substituir um endereço por outro para fechar a conta ou estimar produção sem abordagem.',
    },
    trap: 'Tratar a lista prévia como definitiva: ignorar unidade nova não listada, forçar entrevista em endereço listado sem atividade, excluir o não localizado sem verificação ou substituir endereços para manter o total.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-06-1', type: 'quiz',
        prompt: 'Durante o percurso, a equipe encontra um estabelecimento produtivo que não aparece na lista prévia. Qual é o procedimento adequado?',
        options: [
          'Verificar a unidade e incluí-la conforme os critérios e o protocolo.',
          'Registrar produção estimada sem fazer a abordagem.',
          'Alterar o limite do setor para incorporá-lo.',
          'Ignorá-lo, porque a lista já foi carregada no DMC.',
        ],
        correctIndex: 0,
        feedback: 'A lista prévia não é exaustiva: achado em campo se verifica e se inclui pelo protocolo. Ignorar gera omissão; estimar sem abordar inventa dado; limite de setor não muda por achado.',
      },
      {
        id: 'fix-ibge-rec-ct-06-2', type: 'quiz',
        prompt: 'Um endereço da lista não foi localizado na primeira tentativa de visita. O que deve orientar a atualização?',
        options: [
          'A exclusão automática, sem qualquer conferência.',
          'A verificação em campo e os procedimentos de registro previstos para a situação.',
          'A substituição por um endereço escolhido pelo informante.',
          'A manutenção obrigatória como unidade confirmada.',
        ],
        correctIndex: 1,
        feedback: 'Não localizado se trata pelo protocolo após verificação — nem exclusão automática, nem confirmação fictícia, nem substituição arbitrária por outro endereço.',
      },
      {
        id: 'fix-ibge-rec-ct-06-3', type: 'quiz',
        prompt: 'A equipe revisita um endereço listado e constata que hoje é uma residência sem atividade investigada. Como evitar erro de classificação?',
        options: [
          'Forçar a entrevista agropecuária, pois o endereço estava na lista.',
          'Excluir o endereço sem registrar o resultado da verificação.',
          'Registrar a situação conforme o procedimento, distinguindo endereço de unidade recenseável.',
          'Classificar a residência como estabelecimento por estar em setor rural.',
        ],
        correctIndex: 2,
        feedback: 'Estar na lista não torna o endereço recenseável. Registra-se a situação verificada; forçar entrevista ou classificar pela localização rural inventa unidade, e excluir sem registro apaga a verificação.',
      },
      {
        id: 'fix-ibge-rec-ct-06-4', type: 'quiz',
        prompt: 'Um endereço listado está vazio na visita, mas o vizinho informa que a unidade funciona sazonalmente. Qual é a melhor decisão?',
        options: [
          'Criar um segundo endereço para a mesma unidade em outro ramal.',
          'Excluir imediatamente, pois estava vazio no momento da visita.',
          'Marcar como entrevistada usando as informações do vizinho.',
          'Aplicar o procedimento de visita e registro para a situação, verificando a unidade antes de classificá-la.',
        ],
        correctIndex: 3,
        feedback: 'Visita sem informante não autoriza exclusão automática nem resposta de terceiro. Segue-se o procedimento da situação e verifica-se a unidade; duplicar endereço gera duplicidade.',
      },
    ],
  },
  'ibge-rec-ct-07': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Legenda: o dicionário dos símbolos do mapa',
        body: `Todo mapa usa símbolos convencionais — cores, traços, ícones — para representar estradas, caminhos, rios, construções, limites e outros elementos. A legenda é o dicionário que traduz esses símbolos. Sem consultá-la, o leitor projeta o significado que imagina: uma linha pontilhada pode ser caminho, limite ou trilha, e só a legenda do documento diz qual é o caso.

Por isso, diante de um croqui com estrada pontilhada e rio em azul, a identificação correta vem da legenda — não do título, não da escala (que trata de distância, não de significado) e não da seta norte (que trata de orientação). Se a legenda estiver ilegível, o risco principal é interpretar símbolos errados; a equipe deve obter referência legível antes de usar aqueles símbolos para decidir percurso ou limite.`,
        keyPoints: [
          'Legenda define significado de símbolos; escala define distância; norte define orientação.',
          'Não adivinhe símbolo pela aparência: consulte a legenda do documento.',
          'Legenda ilegível = obter referência legível antes de decidir.',
        ],
      },
      {
        heading: 'Escala: converter distância do mapa em distância real',
        body: `A escala indica a proporção entre a distância no mapa e a distância no terreno. Na escala 1:50.000, cada unidade no mapa corresponde a 50.000 unidades iguais no terreno: 1 cm no mapa = 50.000 cm = 500 m reais. O cálculo é sempre o mesmo: multiplica-se a medida do mapa pelo denominador da escala e converte-se a unidade.

Exemplos que a prova repete com números trocados: em 1:50.000, 3 cm = 150.000 cm = 1,5 km; em 1:25.000, 4 cm = 100.000 cm = 1 km; em 1:100.000, 2,8 cm = 2,8 km; em 1:20.000, 8,5 cm = 170.000 cm = 1,7 km. O erro mais comum é esquecer a conversão de centímetros para metros/quilômetros e responder 150 km ou 150 m. Faça em duas etapas escritas: primeiro a multiplicação, depois a conversão (100 cm = 1 m; 100.000 cm = 1 km).`,
        keyPoints: [
          'Distância real = medida no mapa × denominador da escala.',
          'Converta no fim: 100.000 cm = 1 km.',
          '1:50.000 → 1 cm = 500 m; 3 cm = 1,5 km.',
        ],
        codeBlock: 'ESCALA 1:50.000\n1 cm no mapa = 50.000 cm = 500 m no terreno\n3 cm no mapa = 150.000 cm = 1.500 m = 1,5 km\nRegra: multiplique pelo denominador e converta a unidade.',
      },
      {
        heading: 'Distância em linha reta × distância do percurso real',
        body: `A escala mede a distância correspondente ao traço medido no mapa. Se o traço é uma linha reta entre dois pontos, o resultado é a distância em linha reta; o caminho real, com curvas, desvios e contornos, é maior. A prova explora isso acrescentando um percentual ou um trecho extra: rota de 2,4 cm em 1:50.000 equivale a 1,2 km em linha reta; com desvio que acrescenta 35%, a extensão estimada é 1,2 × 1,35 = 1,62 km.

Da mesma forma, um trecho que não aparece no mapa (um acesso novo de 0,7 km) soma-se à distância convertida, não se mistura à escala. Separe sempre: primeiro converta o que está no mapa, depois aplique acréscimos do terreno. Quem soma percentual antes de converter, ou ignora o desvio, cai no distrator preparado.`,
        keyPoints: [
          'Escala converte o traço medido; curva e desvio aumentam o percurso real.',
          'Ordem: converter pela escala → aplicar acréscimo do terreno.',
          'Trecho fora do mapa soma depois da conversão.',
        ],
      },
      {
        heading: 'Imagem de satélite: apoio para reconhecer, não para redefinir',
        body: `A imagem orbital (de satélite) ajuda a reconhecer estradas, cursos d'água e construções e a comparar o mapa com a realidade atual do terreno. Ela é especialmente útil para perceber construção nova, caminho que mudou ou acesso que não aparece na lista. Mas imagem é fotografia de um momento, com interpretação própria: telhado visível não prova atividade produtiva, e estrada aparente não redefine limite oficial.

Quando a imagem parece mostrar uma estrada fora do limite desenhado, ou o leito de um rio diferente do usado como referência, o recenseador confere mapa e descritivo e comunica a divergência à supervisão. Não se redesenha o setor com base apenas na imagem, não se usa o GPS como autoridade para mudar geocódigo e não se coleta "em qualquer lado" sem registrar a dúvida.`,
        keyPoints: [
          'Imagem ajuda a reconhecer elementos e comparar com o mapa.',
          'Construção visível não prova produção; estrada aparente não muda limite.',
          'Divergência imagem × mapa/descritivo → registrar e acionar supervisão.',
        ],
        callout: 'Pegadinha do CT7: transformar apoio em autoridade — "a imagem é mais recente, logo o limite é o da imagem". Limite oficial só muda pelo procedimento da operação, nunca pela interpretação individual da imagem ou do GPS.',
      },
      {
        heading: 'Navegação em campo: comparar mapa e realidade o tempo todo',
        body: `Navegar bem é um ciclo: orientar-se pelo mapa e pela legenda, estimar distâncias pela escala, reconhecer elementos no terreno (estrada, rio, construção) e conferir se correspondem ao desenho. Quando correspondem, o percurso avança com segurança; quando não correspondem, registra-se a divergência em vez de forçar a realidade a caber no mapa — ou o mapa a caber na realidade.

Esse cuidado protege a cobertura: um acesso mal interpretado pode deixar unidades sem visita (omissão) ou levar a equipe ao setor vizinho (duplicidade). Por isso a leitura cartográfica não é "matemática decorativa" da prova: é a habilidade que decide onde o recenseador pisa.`,
        keyPoints: [
          'Ciclo: orientar → estimar pela escala → reconhecer no terreno → conferir.',
          'Divergência se registra; não se força mapa nem terreno.',
          'Erro de navegação vira omissão ou duplicidade.',
        ],
      },
    ],
    glossary: [
      { term: 'Legenda', definition: 'Quadro que explica o significado dos símbolos, cores e traços usados no mapa.', example: 'É a legenda que diz se a linha pontilhada é caminho ou limite.' },
      { term: 'Escala', definition: 'Proporção entre a distância no mapa e a distância correspondente no terreno.', example: 'Em 1:50.000, 2 cm representam 1 km no terreno.' },
      { term: 'Imagem de satélite (orbital)', definition: 'Imagem da superfície obtida por sensor orbital, usada como apoio para reconhecer estradas, rios e construções.', example: 'A imagem mostra uma construção nova que será verificada em campo.' },
      { term: 'Orientação (norte)', definition: 'Referência de direção do mapa, que permite relacionar o desenho com os pontos cardeais no terreno.', example: 'A seta norte ajuda a saber para que lado do setor fica determinado acesso.' },
    ],
    concreteExample: {
      title: 'A estrada que a imagem mostra fora do limite',
      scenario: 'Comparando a imagem de satélite com o mapa do setor, o recenseador vê uma estrada de terra bem marcada que, pela imagem, parece ficar fora do limite desenhado — e há construções ao longo dela. Ele pensa em redesenhar o limite seguindo a estrada da imagem e coletar as construções para não omitir ninguém.',
      resolution: 'Passo 1 — conferir os instrumentos oficiais: mapa do setor e descritivo dizem por onde passa o perímetro e quais elementos são limite; a legenda confirma o significado dos símbolos. Passo 2 — registrar a divergência entre imagem e limite oficial e comunicá-la ao ACS, seguindo a orientação sobre as construções afetadas. Passo 3 — só coletar onde a orientação confirmar, para não invadir o setor vizinho nem duplicar unidades. O que NÃO fazer: redesenhar o setor pela imagem, usar o GPS para alterar o geocódigo, ignorar os limites oficiais ou coletar dos dois lados sem registrar a dúvida.',
    },
    trap: 'Dois erros gêmeos: errar a conversão da escala (esquecer cm → km ou ignorar desvio do percurso) e dar à imagem/GPS poder de redefinir limite oficial.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-07-1', type: 'quiz',
        prompt: 'Em um mapa na escala 1:50.000, uma distância de 3 cm corresponde, no terreno, a:',
        options: ['1,5 km.', '15 km.', '150 m.', '500 m.'],
        correctIndex: 0,
        feedback: '3 × 50.000 = 150.000 cm = 1.500 m = 1,5 km. Os distratores nascem de errar a conversão de unidade ou a multiplicação.',
      },
      {
        id: 'fix-ibge-rec-ct-07-2', type: 'quiz',
        prompt: 'Um caminho mede 2,4 cm em mapa de escala 1:50.000. Um desvio de campo acrescenta 35% à distância em linha reta. Qual é a extensão estimada do percurso?',
        options: ['1,35 km.', '1,62 km.', '2,4 km.', '1,2 km.'],
        correctIndex: 1,
        feedback: 'Primeiro converta: 2,4 cm em 1:50.000 = 1,2 km. Depois aplique o desvio: 1,2 × 1,35 = 1,62 km. Responder 1,2 km ignora o desvio; 1,35 km confunde o percentual com distância.',
      },
      {
        id: 'fix-ibge-rec-ct-07-3', type: 'quiz',
        prompt: 'Uma imagem de satélite parece mostrar uma estrada fora do limite desenhado no mapa do setor. O recenseador deve:',
        options: [
          'Coletar em qualquer lado da estrada sem registrar a dúvida.',
          'Redesenhar o setor com base somente na imagem.',
          'Conferir mapa e descritivo e comunicar a divergência à supervisão.',
          'Usar o GPS como autoridade para mudar o geocódigo.',
        ],
        correctIndex: 2,
        feedback: 'Imagem e GPS são apoios de reconhecimento, não autoridades de limite. Divergência se confere nos instrumentos oficiais e se escala; redesenhar ou coletar sem critério gera duplicidade ou omissão.',
      },
      {
        id: 'fix-ibge-rec-ct-07-4', type: 'quiz',
        prompt: 'Um croqui mostra uma estrada pontilhada e um rio em azul. Para identificar corretamente o significado desses símbolos, o recenseador deve consultar:',
        options: [
          'Apenas o título do documento.',
          'A escala numérica, que define o significado dos símbolos.',
          'A direção norte, que substitui a explicação dos símbolos.',
          'A legenda do croqui.',
        ],
        correctIndex: 3,
        feedback: 'Legenda traduz símbolos; escala trata de distância e norte, de orientação. Título não explica convenção gráfica.',
      },
    ],
  },
  'ibge-rec-ct-08': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'O que o descritivo contém',
        body: `O descritivo do setor é a descrição textual e ordenada do perímetro: ponto inicial e ponto final, o percurso pelos elementos de limite, os setores excluídos, as áreas não setorizadas e informações de acessibilidade e observações. Ele é a "receita" de como contornar o setor: começa aqui, segue por este elemento, dobra naquele marco, exclui aquela área, termina ali.

Enquanto o mapa mostra a forma, o descritivo amarra a interpretação: é ele que diz, por exemplo, que determinada área desenhada perto do trajeto está excluída do setor, ou que certo trecho tem acesso difícil. Ignorar o descritivo e trabalhar só com o desenho é abrir mão justamente das informações que evitam sobreposição com o setor vizinho.`,
        keyPoints: [
          'Descritivo: ponto inicial/final, perímetro, exclusões, áreas não setorizadas, acessibilidade.',
          'Ele amarra a interpretação do desenho do mapa.',
          'Exclusão indicada no descritivo vale mesmo se a área parece "do setor".',
        ],
      },
      {
        heading: 'Elementos de limite: rios, estradas, caminhos e linhas secas',
        body: `Os limites do setor seguem elementos identificáveis no terreno sempre que possível: rios e cursos d'água, estradas, caminhos e também linhas secas — trechos retos imaginários entre marcos, usados onde não há elemento físico conveniente. Conhecer o tipo de elemento ajuda a procurar o limite certo: limite por rio se acompanha pelo curso d'água; limite por linha seca se orienta pelos marcos e referências descritos, não por uma cerca qualquer que apareça no caminho.

O problema prático é que elementos físicos mudam: estrada é desviada, ponte cai, leito de rio parece diferente na imagem, caminho some na vegetação. A mudança do elemento não muda automaticamente o limite oficial. O recenseador registra a discrepância e busca orientação, usando a descrição oficial até receber decisão da supervisão.`,
        keyPoints: [
          'Limites seguem rios, estradas, caminhos ou linhas secas entre marcos.',
          'Linha seca se segue pelos marcos descritos, não por cerca improvisada.',
          'Elemento mudou ≠ limite mudou: registrar e escalar.',
        ],
      },
      {
        heading: 'Setores excluídos e áreas não setorizadas',
        body: `O descritivo pode indicar setores excluídos — áreas que, embora desenhadas dentro ou junto ao perímetro aparente, não pertencem à coleta daquele setor — e áreas não setorizadas, que não integram o recorte de coleta da forma usual. A regra é simples e rígida: respeitar a exclusão e não incluir a área na coleta do setor, mesmo que ela esteja perto do trajeto e "dê para aproveitar a viagem".

Incluir área excluída gera sobreposição: o responsável por ela também a coletará, e as unidades serão contadas duas vezes. Apagar a indicação do descritivo ou transferir a área para o próprio setor no DMC são versões do mesmo erro. Se a lista prévia trouxer um endereço dentro da área excluída, há inconsistência entre instrumentos: comunica-se e segue-se a delimitação e a orientação oficial antes de coletar.`,
        keyPoints: [
          'Área excluída não entra na coleta do setor, nem por conveniência de rota.',
          'Incluir excluída = sobreposição e duplicidade.',
          'Endereço da lista dentro de área excluída = inconsistência a escalar.',
        ],
        callout: 'Pegadinha do CT8: "já que estou aqui do lado, coleto a área excluída também". Proximidade não transfere atribuição; exclusão do descritivo se respeita.',
      },
      {
        heading: 'Cobertura territorial: percorrer o perímetro e o interior',
        body: `Cobertura não é só visitar os endereços da lista: é percorrer o setor de modo a não deixar trecho sem verificação, respeitando o perímetro descrito. O descritivo orienta esse percurso ao indicar por onde o setor começa, como contorna e onde termina, além de alertar para acessibilidade — informação que ajuda a planejar rotas, dias e ordem das visitas.

Quando um marco do descritivo não é encontrado, a conduta é registrar a inconsistência e buscar orientação da supervisão, sem criar perímetro aproximado, sem coletar no setor vizinho "para compensar" e sem desconsiderar os pontos restantes. Um marco ausente é um problema localizado a ser resolvido pela cadeia operacional; ele não anula o restante da descrição.`,
        keyPoints: [
          'Cobertura = percurso completo dentro do perímetro, não só a lista.',
          'Marco não encontrado: registrar e escalar, mantendo o restante do descritivo.',
          'Não compensar dúvida coletando no setor vizinho.',
        ],
      },
      {
        heading: 'O que o recenseador nunca faz com o perímetro',
        body: `Três proibições resumem o tópico: não redesenhar o perímetro por conta própria, não coletar em setor/área excluída e não delegar a definição do limite a morador, imagem ou GPS. A opinião de quem mora no local é informação útil para localizar elementos, mas não é decisão oficial de limite; a imagem ajuda a reconhecer, mas não redefine; o GPS posiciona, mas não atribui setor.

A alternativa correta nas questões de CT8 quase sempre contém os verbos registrar, comunicar e aguardar/seguir orientação. As erradas contêm redesenhar, transferir, compensar, apagar ou decidir pelo caminho mais curto. Aprenda a reconhecer o verbo e você acerta o tópico.`,
        keyPoints: [
          'Nunca: redesenhar perímetro, coletar em área excluída, delegar limite.',
          'Sempre: registrar a divergência, comunicar o ACS, seguir orientação.',
        ],
      },
    ],
    glossary: [
      { term: 'Descritivo do setor', definition: 'Descrição ordenada do perímetro com ponto inicial/final, elementos de limite, exclusões e observações de acessibilidade.', example: 'O descritivo indica que o limite segue o rio até a ponte e depois uma linha seca.' },
      { term: 'Linha seca', definition: 'Trecho de limite em linha reta entre marcos, sem acompanhar elemento físico do terreno.', example: 'Onde não há estrada nem rio, o perímetro segue uma linha seca entre dois marcos descritos.' },
      { term: 'Setor/área excluída', definition: 'Área indicada no descritivo como fora da coleta daquele setor, ainda que próxima ou desenhada junto ao perímetro.', example: 'O recenseador não coleta na área excluída, mesmo passando ao lado dela.' },
      { term: 'Área não setorizada', definition: 'Área que não integra o recorte usual de setores de coleta, conforme indicado nos instrumentos.', example: 'O descritivo alerta para a área não setorizada para o recenseador não a tratar como parte do seu percurso.' },
    ],
    concreteExample: {
      title: 'A ponte destruída no ponto final do descritivo',
      scenario: 'O descritivo indica o ponto final do setor logo após uma ponte sobre o rio. Ao chegar, a recenseadora descobre que a ponte foi destruída há anos e o acesso atual contorna o rio por outra estrada, bem mais longa. Um morador afirma que "agora o limite é a estrada nova" e sugere atualizar o ponto final para encurtar o percurso.',
      resolution: 'Passo 1 — manter a referência oficial: o perímetro continua sendo o do descritivo até decisão da operação; a destruição da ponte é uma mudança do elemento, não do limite. Passo 2 — registrar a mudança observada (ponte destruída, novo acesso pelo contorno) e solicitar orientação do ACS sobre a cobertura do trecho afetado. Passo 3 — planejar o percurso pelo acesso existente sem transferir área ao setor vizinho nem parar a coleta no rio sem comunicar. O que NÃO fazer: atualizar sozinha o ponto final, aceitar a definição do morador como decisão oficial ou usar o limite municipal como substituto do descritivo.',
    },
    trap: 'Redesenhar o perímetro diante de marco ausente ou elemento mudado, coletar em área excluída por conveniência, ou aceitar morador/imagem/GPS como definidores do limite.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-08-1', type: 'quiz',
        prompt: 'O descritivo indica o ponto inicial e o percurso do perímetro, mas um marco não foi encontrado em campo. Qual é a conduta correta?',
        options: [
          'Registrar a inconsistência e buscar orientação da supervisão.',
          'Coletar no setor vizinho para compensar o trecho duvidoso.',
          'Pedir que um morador redefina o limite oficial.',
          'Criar um novo perímetro aproximado pelo caminho mais visível.',
        ],
        correctIndex: 0,
        feedback: 'Marco ausente se registra e se escala; o restante do descritivo continua válido. Perímetro aproximado, compensação no vizinho e definição por morador são decisões que não cabem ao recenseador.',
      },
      {
        id: 'fix-ibge-rec-ct-08-2', type: 'quiz',
        prompt: 'Uma área está indicada como excluída do setor no descritivo, mas fica bem ao lado do trajeto do recenseador. Ele deve:',
        options: [
          'Incluí-la na coleta, aproveitando a proximidade.',
          'Respeitar a exclusão e não incluí-la na coleta daquele setor.',
          'Transferi-la para o próprio setor no DMC.',
          'Contá-la duas vezes para garantir cobertura.',
        ],
        correctIndex: 1,
        feedback: 'Exclusão do descritivo se respeita: incluir a área gera sobreposição com o responsável por ela. Proximidade não transfere atribuição, e duplicar contagem é o erro oposto da cobertura.',
      },
      {
        id: 'fix-ibge-rec-ct-08-3', type: 'quiz',
        prompt: 'Uma estrada indicada como limite do setor foi desviada há anos e já não coincide com o caminho atual. O recenseador deve:',
        options: [
          'Ignorar o perímetro e coletar apenas os endereços da lista.',
          'Mover sozinho o limite para a estrada atual.',
          'Relatar a discrepância e usar a descrição oficial até receber orientação.',
          'Atribuir a área ao setor que tiver mais endereços.',
        ],
        correctIndex: 2,
        feedback: 'Mudança do elemento físico não muda automaticamente o limite oficial. Registra-se e escala-se a discrepância; mover o limite, redistribuir área ou abandonar o perímetro quebra a cobertura.',
      },
      {
        id: 'fix-ibge-rec-ct-08-4', type: 'quiz',
        prompt: 'O descritivo exclui uma área, mas a lista prévia apresenta um endereço dentro dela. Qual ação evita sobreposição entre setores?',
        options: [
          'Mover a área excluída para dentro do setor no mapa.',
          'Coletar nos dois setores e apagar uma resposta depois.',
          'Ignorar o descritivo porque a lista é mais recente.',
          'Comunicar a inconsistência e seguir a delimitação e a orientação oficial antes de coletar.',
        ],
        correctIndex: 3,
        feedback: 'Inconsistência entre lista e descritivo se comunica e se resolve pela delimitação oficial e orientação da supervisão. Coletar em dobro, eleger a lista como infalível ou mover a área gera duplicidade.',
      },
    ],
  },
  'ibge-rec-ct-09': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'A hierarquia territorial: UF, município, distrito, subdistrito, setor',
        body: `Para localizar qualquer unidade, o recenseador precisa reconhecer a divisão político-administrativa e sua relação com o recorte censitário: unidade da Federação (UF/estado), município, distrito e subdistrito são divisões político-administrativas do território; o setor censitário é a unidade estatística de coleta, desenhada para a operação. São sistemas que se encaixam, mas com finalidades diferentes.

O distrito, por exemplo, é subdivisão do município — não é sinônimo de setor, não é parte do DMC e não define sozinho onde o recenseador coleta. Um distrito pode conter vários setores, e a atribuição de coleta é sempre pelo setor. Trocar distrito por setor é um dos erros de vocabulário que a prova testa diretamente.`,
        keyPoints: [
          'UF → município → distrito → subdistrito: divisão político-administrativa.',
          'Setor: unidade estatística de coleta, com finalidade operacional.',
          'Distrito ≠ setor; um distrito pode ter vários setores.',
        ],
        codeBlock: 'UF (estado)\n └─ Município\n     └─ Distrito\n         └─ Subdistrito\nSetor censitário → unidade estatística de coleta (geocódigo)',
      },
      {
        heading: 'Geocódigo: a identidade única do setor',
        body: `O geocódigo identifica unicamente o setor e reúne os códigos territoriais que o situam na hierarquia. É a "identidade" do recorte de coleta: com ele, mapa, descritivo, lista de endereços e registros do DMC podem ser conferidos entre si para garantir que todos falam do mesmo setor.

Por isso, antes de iniciar o percurso, o recenseador usa o geocódigo do mapa e do descritivo para confirmar a área de trabalho. Geocódigo não é número pessoal do informante, não é quantidade de estabelecimentos, não é escala do mapa e não é nome informal de estrada — distratores que a prova já usou. Se o geocódigo de uma anotação diverge do mapa, há inconsistência de identificação territorial a investigar, pois ela pode levar a cobertura ou atribuição incorreta.`,
        keyPoints: [
          'Geocódigo identifica unicamente o setor e reúne códigos territoriais.',
          'Conferir geocódigo entre mapa, descritivo e DMC antes do percurso.',
          'Divergência de geocódigo = risco de atribuição/cobertura errada.',
        ],
      },
      {
        heading: 'Quando os códigos divergem: distrito certo, setor errado',
        body: `Nem toda divergência é grosseira. Um endereço pode estar associado ao distrito certo, mas ao geocódigo de outro setor; ou o mapa indicar distrito A e o dispositivo mostrar distrito B, no mesmo município. Mesmo "quase certo", o registro está inconsistente: a equipe deve conferir geocódigo e referências do setor e relatar a divergência antes de validar a área, sem editar códigos por conta própria.

O mesmo vale quando a coordenada está correta, mas o código de município diverge do mapa do setor. Coordenada e geocódigo cumprem funções complementares — uma posiciona o ponto, o outro identifica o recorte — e nenhuma substitui a conferência da outra. Escolher "o primeiro valor digitado", a opinião do informante sobre o município ou o código do posto são saídas erradas.`,
        keyPoints: [
          'Distrito certo + geocódigo errado = inconsistência do mesmo jeito.',
          'Coordenada correta não dispensa conferir código territorial.',
          'Não editar código por conta própria: conferir e relatar.',
        ],
        callout: 'Pegadinha do CT9: "o município coincide, então o distrito/setor divergente não importa". Importa: é o geocódigo do setor que garante atribuição e cobertura corretas.',
      },
      {
        heading: 'Divisão territorial muda; o registro precisa acompanhar',
        body: `Limites e divisões podem ser atualizados entre operações: um setor pode ser dividido em dois, por exemplo, e registros antigos podem ainda aparecer com o geocódigo anterior. Diante disso, a equipe confere a correspondência atual entre geocódigo, mapa, setor e atribuição de coleta — em vez de confiar no registro antigo ou presumir que "sempre foi assim".

Essa conferência protege contra os dois erros de cobertura: coletar no setor errado (duplicidade com o colega) ou deixar de coletar porque o registro parecia pertencer a outra área (omissão). Valor de produção, unidade de área, data da entrevista e titularidade do imóvel não têm relação com essa verificação territorial — são distratores de outro assunto.`,
        keyPoints: [
          'Setor dividido/registro antigo: conferir correspondência atual do geocódigo.',
          'Registro desatualizado gera duplicidade ou omissão se for seguido cegamente.',
        ],
      },
      {
        heading: 'Como a Cesgranrio cobra o CT9',
        body: `O tópico aparece em três formatos: definição (o que é geocódigo; relação distrito × setor), divergência de códigos em cenário de campo e atualização de divisão territorial. Nos três, a resposta correta preserva a hierarquia, trata o geocódigo como identidade do setor e manda conferir/relatar inconsistência sem edição unilateral.

Desconfie de alternativas que transformam geocódigo em dado pessoal ou medida, que igualam distrito e setor, que mandam ignorar divergência porque "o município é o mesmo" ou que registram a unidade em dois distritos "para garantir". Garantia de cobertura vem de identificação correta, não de registro dobrado.`,
        keyPoints: [
          'Geocódigo = identidade do setor; distrito = subdivisão municipal.',
          'Divergência de código: conferir instrumentos e relatar, sem editar sozinho.',
        ],
      },
    ],
    glossary: [
      { term: 'Geocódigo', definition: 'Código que identifica unicamente o setor censitário, reunindo suas referências territoriais.', example: 'O recenseador confere se o geocódigo do mapa é o mesmo do descritivo e do DMC.' },
      { term: 'Distrito', definition: 'Subdivisão político-administrativa do município.', example: 'Um distrito rural pode conter vários setores censitários de coleta.' },
      { term: 'Subdistrito', definition: 'Subdivisão do distrito na divisão político-administrativa.', example: 'O endereço é situado na hierarquia UF, município, distrito e subdistrito.' },
      { term: 'UF (unidade da Federação)', definition: 'Estado ou Distrito Federal, nível superior da divisão político-administrativa considerada na localização.', example: 'A hierarquia territorial começa pela UF e desce até o setor de coleta.' },
    ],
    concreteExample: {
      title: 'O mesmo município, o distrito trocado no dispositivo',
      scenario: 'Ao conferir o material, a recenseadora nota que o mapa do seu setor indica o distrito A, mas no DMC o setor aparece associado ao distrito B — embora o município seja o mesmo e o geocódigo pareça igual. Um colega diz para ignorar: "o município coincide, é o que importa; se der problema, registra nos dois distritos".',
      resolution: 'Passo 1 — reconhecer a inconsistência: distrito divergente entre mapa e dispositivo é problema de identificação territorial, mesmo com município igual. Passo 2 — conferir geocódigo e referências do setor nos instrumentos (mapa, descritivo, DMC) e relatar a divergência ao ACS antes de validar a área de coleta. Passo 3 — coletar somente após a orientação confirmar a atribuição correta. O que NÃO fazer: ignorar a divergência, escolher o distrito mais próximo por estimativa, editar o código por conta própria ou registrar em ambos os distritos.',
    },
    trap: 'Igualar distrito e setor, tratar geocódigo como dado pessoal/medida, ou ignorar divergência de código porque o município coincide.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-09-1', type: 'quiz',
        prompt: 'Qual afirmação descreve corretamente o geocódigo do setor?',
        options: [
          'É um identificador territorial que permite reconhecer unicamente o setor.',
          'É a escala usada para medir distâncias no mapa.',
          'É a quantidade de estabelecimentos do município.',
          'É o número pessoal do informante entrevistado.',
        ],
        correctIndex: 0,
        feedback: 'Geocódigo é a identidade territorial do setor, reunindo seus códigos. Não é dado pessoal, escala nem contagem de unidades.',
      },
      {
        id: 'fix-ibge-rec-ct-09-2', type: 'quiz',
        prompt: 'Qual relação entre distrito e setor está correta?',
        options: [
          'Setor é sempre maior que o estado.',
          'Distrito é subdivisão municipal; setor é unidade territorial estatística de coleta.',
          'Setor define a divisão política do país.',
          'Distrito e setor são sinônimos em qualquer contexto.',
        ],
        correctIndex: 1,
        feedback: 'Distrito pertence à divisão político-administrativa do município; setor é recorte estatístico-operacional. Igualar os dois ou inverter a hierarquia são os erros do tópico.',
      },
      {
        id: 'fix-ibge-rec-ct-09-3', type: 'quiz',
        prompt: 'Um endereço foi associado ao distrito correto, mas ao geocódigo de outro setor. Qual é o principal risco?',
        options: [
          'Alteração do período de referência do censo.',
          'Mudança automática da atividade declarada pelo produtor.',
          'Atribuição territorial incorreta, com possível duplicidade ou omissão na coleta.',
          'Conversão errada de metros para quilômetros.',
        ],
        correctIndex: 2,
        feedback: 'O geocódigo identifica o setor responsável pela coleta; se ele está errado, a unidade pode ser coletada duas vezes ou nenhuma. Os demais itens não têm relação com identificação territorial.',
      },
      {
        id: 'fix-ibge-rec-ct-09-4', type: 'quiz',
        prompt: 'A coordenada de um ponto está correta, mas o código de município no cadastro diverge do mapa do setor. O que deve prevalecer?',
        options: [
          'O código do posto censitário.',
          'A coordenada, que substitui todos os códigos territoriais.',
          'O primeiro valor digitado no dispositivo.',
          'A conferência da inconsistência nos instrumentos territoriais e sua comunicação, sem editar códigos por conta própria.',
        ],
        correctIndex: 3,
        feedback: 'Coordenada e geocódigo são complementares: um posiciona, o outro identifica o recorte. Divergência se confere e se relata; não se resolve por ordem de digitação nem pelo código do posto.',
      },
    ],
  },
  'ibge-rec-ct-10': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Situação do setor: o recorte é urbano ou rural?',
        body: `A situação do setor distingue recortes urbanos e rurais. Ela descreve a característica territorial da área de coleta e ajuda a organizar a operação: setores urbanos e rurais têm densidades, acessos e ritmos de percurso diferentes, e o planejamento da equipe leva isso em conta.

O erro a evitar é transformar situação em critério de enquadramento. Estar em setor rural não torna um endereço estabelecimento agropecuário; estar em setor urbano não exclui automaticamente uma unidade com produção investigada. Situação descreve o território; quem decide a recenseabilidade é a atividade e a finalidade apuradas pelos critérios do censo.`,
        keyPoints: [
          'Situação = urbano ou rural (característica do recorte).',
          'Situação organiza a operação, não decide enquadramento.',
          'Setor rural ≠ todo endereço é estabelecimento; setor urbano ≠ exclusão automática.',
        ],
      },
      {
        heading: 'Tipo do setor: características específicas e procedimentos',
        body: `Além da situação, o tipo do setor indica características específicas do recorte e possíveis procedimentos de coleta associados. O material menciona, entre outros, setores de ocupação dispersa, aglomerados rurais, setores urbanos e tipos especiais. Cada tipo sinaliza um padrão de ocupação que afeta como o recenseador percorre, localiza acessos e aborda as unidades.

Uma unidade em aglomerado rural, por exemplo, está concentrada junto a outras moradias; outra, em ocupação dispersa, está isolada ao longo de caminhos. O tipo ajuda a preparar o trabalho, mas continua sem responder à pergunta central do questionário: aquela unidade mantém exploração agropecuária, florestal ou aquícola nos critérios do censo? Tipo especial também não determina respostas nem dispensa entrevista: orienta a operação, e a unidade segue os critérios próprios.`,
        keyPoints: [
          'Tipo = característica específica do recorte (dispersa, aglomerado rural, urbano, especial...).',
          'Tipo orienta percurso e abordagem; não substitui critério de recenseabilidade.',
          'Setor especial não dispensa entrevista nem predetermina respostas.',
        ],
        callout: 'Pegadinha do CT10: usar situação/tipo como atalho de classificação — "é rural, então entra" ou "é urbano, então sai". A banca monta pares de locais com a mesma aparência e atividades diferentes para punir esse atalho.',
      },
      {
        heading: 'Aparência rural não é critério: atividade e finalidade decidem',
        body: `Duas áreas podem ter a mesma aparência rural e tratamentos opostos: uma é área de lazer, outra mantém produção para subsistência. O que as distingue não é a cor do telhado, a distância da sede municipal, o tamanho visual ou a placa na entrada — é a atividade e a finalidade investigadas conforme os conceitos do censo.

O mesmo raciocínio vale dentro de um único setor rural onde coexistem escola, comércio e uma unidade com cultivo comercial: a classificação do setor não transforma todas as unidades em estabelecimentos agropecuários. Cada endereço é apurado pelo que nele acontece, não pelo rótulo do recorte onde ele está.`,
        keyPoints: [
          'Mesma aparência, atividades diferentes = tratamentos diferentes.',
          'Escola e comércio em setor rural não viram estabelecimento agropecuário.',
          'Placa, tamanho e distância não são critérios de enquadramento.',
        ],
      },
      {
        heading: 'Unidade produtiva em setor urbano: verificar, não excluir',
        body: `Uma unidade em setor urbano que mantém produção agropecuária deve ter o enquadramento verificado pelos critérios de recenseabilidade, sem exclusão automática pela localização na cidade — e também sem inclusão automática só porque há alguma produção. Localização é um dado do endereço; recenseabilidade é conclusão da apuração.

Esse equilíbrio é a marca do tópico: nem o rótulo do setor inclui, nem o rótulo exclui. O recenseador aborda, pergunta sobre atividade e finalidade, aplica o questionário e registra conforme os critérios. Transferir a unidade para o setor rural mais próximo, só porque ela produz, é outro erro: setor se define pelo recorte territorial, não pela atividade de quem está dentro dele.`,
        keyPoints: [
          'Produção em área urbana: apurar pelos critérios, sem excluir nem incluir pelo rótulo.',
          'Não se transfere unidade de setor por causa da atividade dela.',
        ],
      },
      {
        heading: 'Como a Cesgranrio cobra o CT10',
        body: `O formato clássico é o par contrastante: dois locais de aparência rural, um de lazer e outro produtivo; setor rural com escola, comércio e cultivo; unidade produtiva em setor urbano; aglomerado rural sem produção versus ocupação dispersa com produção para venda. Em todos, a alternativa correta invoca atividade, finalidade e critérios — e rejeita situação/tipo como decisão automática.

Ao ler a questão, separe duas perguntas: o que o enunciado diz sobre o setor (situação/tipo) e o que diz sobre a unidade (atividade/finalidade)? A resposta certa usa a segunda para enquadrar e a primeira apenas como contexto operacional.`,
        keyPoints: [
          'Separe: dado do setor (contexto) × dado da unidade (enquadramento).',
          'Alternativa que decide pelo rótulo do setor está errada.',
        ],
      },
    ],
    glossary: [
      { term: 'Situação do setor', definition: 'Classificação do recorte territorial como urbano ou rural.', example: 'Um setor rural de grande extensão exige planejamento de percurso diferente do setor urbano.' },
      { term: 'Tipo do setor', definition: 'Característica específica do recorte, como ocupação dispersa, aglomerado rural, urbano ou especial, com possíveis procedimentos associados.', example: 'No aglomerado rural as moradias são concentradas; na ocupação dispersa, isoladas.' },
      { term: 'Aglomerado rural', definition: 'Recorte rural com ocupação concentrada de moradias/unidades.', example: 'Mesmo no aglomerado, cada unidade só entra se houver exploração nos critérios.' },
      { term: 'Ocupação dispersa', definition: 'Padrão de ocupação espalhada pelo território, com unidades isoladas.', example: 'Na ocupação dispersa, localizar acessos e percorrer caminhos é parte central do trabalho.' },
    ],
    concreteExample: {
      title: 'A escola, o comércio e o cultivo no mesmo setor rural',
      scenario: 'Em um setor classificado como rural, o recenseador encontra uma escola, um pequeno comércio e uma unidade com cultivo comercial. Como o setor é rural e o prazo está apertado, ele cogita aplicar o questionário agropecuário aos três endereços "para não omitir ninguém" — e, no setor urbano vizinho, pular uma unidade com produção porque "cidade não é lugar de censo agro".',
      resolution: 'Passo 1 — separar setor de unidade: a situação rural descreve o recorte, não transforma escola e comércio em estabelecimentos agropecuários. Passo 2 — apurar cada endereço pela atividade e finalidade: a unidade com cultivo é investigada pelos critérios; escola e comércio recebem o tratamento previsto para endereços sem exploração recenseável. Passo 3 — no setor urbano, verificar a unidade produtiva pelos mesmos critérios, sem exclusão automática pela localização. O que NÃO fazer: incluir pelo rótulo rural, excluir pelo rótulo urbano ou transferir a unidade urbana para o setor rural.',
    },
    trap: 'Decidir recenseabilidade pelo rótulo do setor: incluir tudo que está em setor rural (inclusive escola, comércio e lazer) ou excluir produção só porque está em setor urbano.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-10-1', type: 'quiz',
        prompt: 'A classificação urbana ou rural de um setor e o seu tipo servem para:',
        options: [
          'Descrever características territoriais relevantes para a organização da coleta.',
          'Substituir os critérios de recenseabilidade das unidades.',
          'Definir as respostas do produtor sobre sua atividade.',
          'Determinar automaticamente se há estabelecimento agropecuário em cada endereço.',
        ],
        correctIndex: 0,
        feedback: 'Situação e tipo caracterizam o recorte e orientam a operação. Enquadramento de unidade depende de atividade, finalidade e critérios — não do rótulo do setor.',
      },
      {
        id: 'fix-ibge-rec-ct-10-2', type: 'quiz',
        prompt: 'Uma unidade está em setor urbano e mantém produção agropecuária. O enquadramento deve:',
        options: [
          'Ser incluído automaticamente por ter produção.',
          'Ser verificado pelos critérios de recenseabilidade, sem decidir apenas pela localização urbana.',
          'Ser transferido para o setor rural mais próximo.',
          'Ser excluído automaticamente por estar na cidade.',
        ],
        correctIndex: 1,
        feedback: 'Nem exclusão nem inclusão automática: apura-se atividade e finalidade pelos critérios. Setor se define pelo território, não pela atividade da unidade, por isso não há transferência.',
      },
      {
        id: 'fix-ibge-rec-ct-10-3', type: 'quiz',
        prompt: 'Duas áreas têm aparência rural: uma é usada como lazer e a outra mantém produção para subsistência. Qual critério orienta a distinção entre elas?',
        options: [
          'O nome usado na placa de entrada.',
          'O tamanho visual das áreas.',
          'A atividade e a finalidade investigadas, conforme os conceitos do censo.',
          'A distância até a sede municipal.',
        ],
        correctIndex: 2,
        feedback: 'Aparência, tamanho, distância e placa não enquadram ninguém. O que distingue lazer de produção de subsistência é a atividade e a finalidade apuradas na abordagem.',
      },
      {
        id: 'fix-ibge-rec-ct-10-4', type: 'quiz',
        prompt: 'Um setor rural contém uma escola, um comércio e uma unidade com cultivo comercial. Qual afirmação está correta?',
        options: [
          'Escola e comércio devem ser agrupados como uma única unidade rural.',
          'O cultivo comercial não pode existir em setor rural.',
          'Todos os endereços do setor devem responder ao questionário agropecuário.',
          'A classificação do setor não transforma todas as unidades em estabelecimentos agropecuários; cada uma é apurada pelos critérios.',
        ],
        correctIndex: 3,
        feedback: 'O rótulo rural descreve o recorte, não a atividade de cada endereço. Escola e comércio não viram estabelecimento pelo setor, e o cultivo é apurado pelos critérios próprios.',
      },
    ],
  },
  'ibge-rec-ct-11': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Povos e Comunidades Tradicionais: organização e território próprios',
        body: `Povos e Comunidades Tradicionais (PCTs) têm organização social e relação próprias com o território. Isso significa que a chegada da equipe censitária não é um evento neutro: há formas próprias de representação, de decisão coletiva e de uso do espaço, e o acesso para a coleta precisa respeitar essa organização em vez de tratá-la como um conjunto qualquer de endereços.

Respeito, consulta e planejamento de acesso são parte da operação — não gentileza opcional. Entrar sem comunicação prévia para "acelerar a coleta", por exemplo, pode inviabilizar o trabalho inteiro e ferir o procedimento previsto. O tempo gasto articulando o acesso é tempo de operação bem gasto.`,
        keyPoints: [
          'PCTs: organização e relação com o território próprias.',
          'Acesso se planeja e se articula; não se entra sem comunicação.',
          'Respeito e consulta são procedimento, não favor.',
        ],
      },
      {
        heading: 'AIO: recorte operacional que pode cruzar setores',
        body: `A AIO é um recorte operacional que pode cruzar setores censitários. Ela existe para organizar a abordagem em territórios cuja lógica de ocupação não coincide com o desenho dos setores: a comunidade pode estar distribuída por vários setores, e a equipe precisa planejar o acesso considerando esse conjunto.

O ponto que a prova cobra: AIO não é um setor censitário e não substitui os limites oficiais. Planeja-se o acesso considerando a AIO, mas mantém-se a identificação e a cobertura de cada setor conforme seus limites e geocódigos. Tratar toda a AIO como um único setor, ignorar os geocódigos ou contar cada unidade duas vezes (uma por recorte) são os erros clássicos. Recorte operacional organiza a abordagem; recorte censitário organiza a cobertura e o registro.`,
        keyPoints: [
          'AIO = recorte operacional; pode atravessar vários setores.',
          'AIO não vira setor nem apaga geocódigos e limites oficiais.',
          'Planejar pela AIO, registrar e cobrir por setor.',
        ],
        codeBlock: 'AIO → organiza a ABORDAGEM no território tradicional\nSetor → organiza COBERTURA e REGISTRO (limite + geocódigo)\nOs dois coexistem: nenhum substitui o outro.',
      },
      {
        heading: 'Articulação de acesso: lideranças e instituições',
        body: `O acesso a território de povo ou comunidade tradicional deve ser articulado com lideranças e instituições pertinentes, combinando previamente como e quando a equipe entra, por onde circula e como as entrevistas serão organizadas. Se a comunidade solicita que a entrada seja combinada ou que a coleta ocorra em horário acordado, a equipe atende ao combinado e organiza os registros por setor.

Articular não significa transferir a coleta: a liderança não responde por todos os produtores, não define o geocódigo e não substitui as entrevistas individuais previstas. A articulação abre a porta e legitima a presença da equipe; o conteúdo das respostas continua sendo apurado com cada informante, conforme o questionário.`,
        keyPoints: [
          'Combinar acesso e horários com lideranças/instituições pertinentes.',
          'Liderança articula a entrada; não responde por todos nem define limite.',
          'Entrevistas seguem o questionário, com cada informante.',
        ],
      },
      {
        heading: 'Pertencimento é autodeclaratório',
        body: `O pertencimento a povo ou comunidade tradicional é autodeclaratório: registra-se a declaração do informante sem corrigir, julgar ou substituir por impressão pessoal. Não se infere identidade pela aparência, pelo nome do povoado, pela localização no território ou pela resposta do vizinho; e não se exige que a liderança classifique todos os moradores.

Para o recenseador, a regra prática é: perguntar conforme o instrumento, registrar o que foi declarado e seguir. Se a declaração parecer "inesperada" para quem coleta, isso não autoriza ajuste — a autodeclaração é justamente o critério, e o julgamento do coletor é o que o procedimento quer eliminar.`,
        keyPoints: [
          'Pertencimento: vale a autodeclaração do informante.',
          'Não inferir por aparência, localidade, vizinho ou liderança.',
          'Registrar sem corrigir nem julgar a identidade declarada.',
        ],
        callout: 'Pegadinha do CT11: substituir a autodeclaração por inferência — "mora no território, logo pertence" ou "não parece pertencer, logo corrijo". Localização e aparência não são critério de identidade.',
      },
      {
        heading: 'Como a Cesgranrio cobra o CT11',
        body: `Os cenários típicos combinam três elementos: comunidade distribuída por vários setores (AIO × setor), pedido de acesso combinado (articulação) e declaração de pertencimento (autodeclaração). A alternativa correta atende aos três ao mesmo tempo: articula o acesso, mantém identificação por setor e registra a autodeclaração.

Os distratores quebram um dos três: tratar a AIO como setor único, entrar sem aviso, esperar resposta coletiva da liderança, presumir pertencimento pelo território ou substituir a resposta por cadastro/mapa. Diante da questão, confira os três eixos antes de marcar.`,
        keyPoints: [
          'Confira: articulação de acesso + setor preservado + autodeclaração respeitada.',
          'Distrator quebra um dos três eixos.',
        ],
      },
    ],
    glossary: [
      { term: 'PCT (Povos e Comunidades Tradicionais)', definition: 'Grupos com organização social e relação próprias com o território, cuja abordagem exige articulação e respeito aos procedimentos de acesso.', example: 'A equipe combina previamente a entrada com a representação da comunidade.' },
      { term: 'AIO', definition: 'Recorte operacional que pode cruzar setores censitários para organizar a abordagem em determinado território.', example: 'A AIO abrange dois setores; o acesso é planejado em conjunto e o registro, por setor.' },
      { term: 'Autodeclaração', definition: 'Declaração do próprio informante sobre seu pertencimento, registrada sem correção ou julgamento do recenseador.', example: 'O informante declara seu pertencimento e a resposta é registrada como declarada.' },
      { term: 'Articulação de acesso', definition: 'Combinação prévia da entrada e da organização da coleta com lideranças e instituições pertinentes.', example: 'Horário e trajeto da coleta são acordados antes da visita.' },
    ],
    concreteExample: {
      title: 'Comunidade em dois setores e o pedido de acesso combinado',
      scenario: 'Uma comunidade tradicional está distribuída por dois setores censitários, dentro de uma mesma AIO. A representação local pede que a entrada da equipe seja combinada previamente e que as entrevistas ocorram em horário acordado. Um integrante da equipe sugere entrar sem aviso para "ganhar um dia" e registrar tudo como um único setor, já que é a mesma comunidade.',
      resolution: 'Passo 1 — articular o acesso: combinar entrada, horário e organização das entrevistas com a representação e as instituições pertinentes, respeitando o combinado. Passo 2 — planejar considerando a AIO, mas manter a identificação e a cobertura de cada setor, com seus limites e geocódigos, sem fundir os registros. Passo 3 — entrevistar cada informante conforme o questionário, registrando o pertencimento autodeclarado sem inferir pela localidade. O que NÃO fazer: entrar sem comunicação, tratar a AIO como setor único, pedir que a liderança responda por todos ou presumir identidade pelo território.',
    },
    trap: 'Confundir AIO com setor censitário, entrar sem articulação de acesso, transformar a liderança em respondente coletivo ou inferir pertencimento em vez de registrar a autodeclaração.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-11-1', type: 'quiz',
        prompt: 'Ao acessar território de povo ou comunidade tradicional, a equipe deve:',
        options: [
          'Planejar o acesso e articular a abordagem com as instâncias e lideranças pertinentes.',
          'Inferir o pertencimento dos moradores pela aparência.',
          'Exigir que a liderança responda por todos os produtores.',
          'Entrar sem comunicação prévia para acelerar a coleta.',
        ],
        correctIndex: 0,
        feedback: 'Respeito, consulta e planejamento de acesso fazem parte da operação. Entrada sem aviso, inferência de identidade e resposta coletiva da liderança violam o procedimento.',
      },
      {
        id: 'fix-ibge-rec-ct-11-2', type: 'quiz',
        prompt: 'Uma AIO atravessa dois setores censitários. Como conciliar o recorte operacional e o setor?',
        options: [
          'Ignorar os setores e usar apenas o limite da AIO.',
          'Planejar o acesso considerando a AIO, mantendo identificação e cobertura de cada setor conforme os limites oficiais.',
          'Contar cada unidade duas vezes, uma por recorte.',
          'Tratar toda a AIO como um único setor censitário.',
        ],
        correctIndex: 1,
        feedback: 'AIO organiza a abordagem; setor organiza cobertura e registro. Fundir os recortes ou duplicar contagem destrói a identificação territorial.',
      },
      {
        id: 'fix-ibge-rec-ct-11-3', type: 'quiz',
        prompt: 'Como deve ser registrado o pertencimento declarado por um informante de comunidade tradicional?',
        options: [
          'Conforme a impressão pessoal do recenseador.',
          'Somente após validação pelos vizinhos.',
          'De forma respeitosa, sem o recenseador corrigir ou julgar a autodeclaração.',
          'Com uma categoria escolhida pela liderança para todos os moradores.',
        ],
        correctIndex: 2,
        feedback: 'Pertencimento é autodeclaratório. Impressão do coletor, validação por vizinhos e classificação coletiva pela liderança substituem indevidamente a declaração do informante.',
      },
      {
        id: 'fix-ibge-rec-ct-11-4', type: 'quiz',
        prompt: 'Um integrante da equipe sugere inferir a identidade tradicional de um morador pela localidade onde ele vive. Qual resposta está correta?',
        options: [
          'Usar a resposta do vizinho para todos os moradores do ramal.',
          'Substituir a resposta pelos dados do mapa da AIO.',
          'Classificar pelo nome do povoado é suficiente.',
          'Registrar a autodeclaração conforme o procedimento, sem inferir identidade pela localização.',
        ],
        correctIndex: 3,
        feedback: 'Localização, nome do povoado, vizinho e mapa não declaram identidade por ninguém. O registro segue a autodeclaração do informante.',
      },
    ],
  },
  'ibge-rec-ct-12': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Para que serve o endereço no CNEFE',
        body: `O endereço registrado segundo o CNEFE (Cadastro Nacional de Endereços para Fins Estatísticos) tem uma função prática: permitir localizar e individualizar a unidade — encontrá-la de novo, distingui-la das vizinhas e situá-la no setor correto. Um bom endereço é aquele que outra pessoa, com o registro na mão, consegue usar para chegar ao mesmo acesso sem depender da memória de quem coletou.

Por isso o registro combina componentes padronizados: logradouro, localidade, CEP, número, modificador, complemento e ponto de referência. Cada componente cumpre um papel na individualização, e omitir todos os complementos "para simplificar" costuma produzir endereços genéricos que não distinguem unidades vizinhas.`,
        keyPoints: [
          'Endereço CNEFE: localizar e individualizar a unidade.',
          'Componentes: logradouro, localidade, CEP, número, modificador, complemento, ponto de referência.',
          'Teste do bom endereço: outra pessoa encontra o mesmo acesso só com o registro.',
        ],
        codeBlock: 'ENDEREÇO (CNEFE)\nlogradouro + número (+ modificador) + complemento\nlocalidade + CEP\nponto de referência (fixo, visível, útil — sem nome de pessoa)',
      },
      {
        heading: 'Forma oficial primeiro; forma local quando não há oficial',
        body: `A regra de preenchimento é priorizar a forma oficial do endereço — nome oficial do logradouro, numeração existente, CEP correspondente. Quando a forma oficial não existe ou está incompleta (situação comum em área rural: sem placa, sem número, sem CEP), usa-se a forma local que individualize a unidade, como o nome pelo qual o caminho é conhecido, registrado de modo padronizado conforme o manual.

O que não se faz é inventar oficialidade: criar nome oficial de estrada, fabricar número ou CEP para "completar os campos" gera dado falso que depois ninguém consegue conferir. Também não se deixa tudo em branco esperando placa oficial, nem se copia o endereço da unidade vizinha. Forma local honesta e individualizadora vale mais que forma oficial inventada.`,
        keyPoints: [
          'Priorizar forma oficial; sem ela, forma local individualizadora.',
          'Nunca inventar logradouro oficial, número ou CEP.',
          'Não copiar endereço do vizinho nem deixar o registro vazio.',
        ],
      },
      {
        heading: 'Ponto de referência: fixo, visível, útil — e sem pessoa',
        body: `Quando falta número ou o logradouro não basta, o ponto de referência ajuda a localizar o acesso. Ele deve ser fixo (não desaparece de um dia para outro), visível (quem chega consegue ver) e útil (realmente aproxima do ponto certo). Referência genérica como "perto de algum sítio" ou temporária, como um veículo estacionado, não cumpre a função.

E há uma vedação expressa: o ponto de referência não pode identificar pessoa. Nada de nome completo de morador, produtor ou vizinho como referência do endereço — isso expõe dado pessoal e ainda é mau localizador, porque pessoas mudam e nomes se repetem. Referência boa é elemento do terreno ou construção identificável: ponte, caixa-d'água, entroncamento, construção característica — sempre combinada para diferenciar a unidade das vizinhas.`,
        keyPoints: [
          'Referência: fixa + visível + útil.',
          'Proibido usar nome de pessoa como ponto de referência.',
          'Referência genérica ou temporária não individualiza.',
        ],
        callout: 'Pegadinha do CT12: usar nome de pessoa como referência ("casa do fulano") ou referência compartilhada e vaga ("casa azul", havendo três casas azuis no ramal).',
      },
      {
        heading: 'Individualizar: o endereço precisa distinguir vizinhos',
        body: `Dois ramais com o mesmo nome local e o mesmo ponto de referência ("ponte de madeira no km 4") mostram o problema: a referência compartilhada não distingue as unidades. Falta um complemento ou referência adicional que diferencie cada endereço, sem dado pessoal desnecessário. O mesmo vale para "casa azul" quando há três casas azuis: é preciso acrescentar elemento diferenciador fixo e visível.

Também faz parte da individualização não criar duplicidade: dois acessos para a mesma unidade não geram dois endereços como se fossem duas unidades; completa-se o endereço com forma oficial e referência adequada, registrando a unidade uma única vez. Endereço duplicado hoje vira unidade duplicada amanhã.`,
        keyPoints: [
          'Referência igual para vários endereços não individualiza: acrescentar diferenciador.',
          'Dois acessos da mesma unidade ≠ dois endereços/unidades.',
          'Complemento e modificador existem para distinguir, não para enfeitar.',
        ],
      },
      {
        heading: 'Endereço, coordenada e estabelecimento: três registros diferentes',
        body: `Endereço localiza pela descrição (logradouro, localidade, referência); coordenada localiza pela posição geográfica do ponto de acesso; estabelecimento é a unidade de produção/exploração apurada pelos critérios. Um registro não substitui o outro: guardar só a coordenada e abandonar o endereço, ou só o endereço sem o ponto de acesso, empobrece a localização e dificulta revisita e conferência.

Na prova, desconfie de alternativas que trocam um registro pelo outro ("registrar apenas coordenadas, sem endereço") ou que usam o endereço para decidir recenseabilidade. Endereço bem registrado ajuda a encontrar a unidade; quem decide se ela entra no censo é o critério aplicado na abordagem.`,
        keyPoints: [
          'Endereço descreve, coordenada posiciona, estabelecimento é a unidade apurada.',
          'Nenhum dos três substitui os outros dois.',
        ],
      },
    ],
    glossary: [
      { term: 'CNEFE', definition: 'Cadastro Nacional de Endereços para Fins Estatísticos, padrão de registro de endereços usado na operação.', example: 'O endereço da unidade é registrado nos componentes do CNEFE para poder ser localizado depois.' },
      { term: 'Logradouro e localidade', definition: 'Componentes do endereço que indicam a via/caminho e o lugar onde a unidade se situa.', example: 'Sem logradouro oficial, registra-se a forma local do caminho que individualize a unidade.' },
      { term: 'Modificador e complemento', definition: 'Elementos que detalham o número/endereço para distinguir unidades próximas.', example: 'O complemento diferencia duas unidades no mesmo ramal e com a mesma referência geral.' },
      { term: 'Ponto de referência', definition: 'Elemento fixo, visível e útil que ajuda a localizar o acesso, sem identificar pessoas.', example: '“Ponte de madeira no km 4, acesso logo após a caixa-d’água” localiza sem expor ninguém.' },
    ],
    concreteExample: {
      title: 'Sem placa, sem número, sem CEP — e três casas azuis',
      scenario: 'Um estabelecimento rural não tem placa, número nem CEP. O caminho é conhecido localmente como "ramal da caixa-d’água" e há três casas azuis ao longo dele. O recenseador cogita inventar um número e um CEP para completar os campos, ou registrar a referência como o nome do morador mais antigo do ramal.',
      resolution: 'Passo 1 — usar a forma local padronizada: registrar o ramal pelo nome conhecido, com localidade e os componentes disponíveis, sem inventar número ou CEP oficial. Passo 2 — construir referência individualizadora: elemento fixo e visível que diferencie esta unidade das outras casas azuis (por exemplo, posição em relação à caixa-d’água e a outro marco do caminho), sem nome de pessoa. Passo 3 — conferir se outra pessoa conseguiria encontrar o mesmo acesso só com o registro. O que NÃO fazer: fabricar oficialidade, usar nome de morador como referência, repetir "casa azul" genérico ou copiar o endereço do vizinho.',
    },
    trap: 'Inventar nome oficial/número/CEP, usar nome de pessoa como ponto de referência, ou registrar referência vaga e compartilhada que não distingue a unidade das vizinhas.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-12-1', type: 'quiz',
        prompt: 'Um estabelecimento rural não possui número na entrada. Qual referência é mais adequada para individualizar o endereço?',
        options: [
          'Uma referência fixa, visível e útil para localizar o acesso.',
          'Uma descrição genérica como “perto de algum sítio”.',
          'Um ponto temporário que pode desaparecer no dia seguinte.',
          'O nome completo de uma pessoa que mora nas proximidades.',
        ],
        correctIndex: 0,
        feedback: 'Ponto de referência deve ser fixo, visível e útil, sem identificar pessoa. Nome de morador expõe dado pessoal; descrição genérica e ponto temporário não localizam.',
      },
      {
        id: 'fix-ibge-rec-ct-12-2', type: 'quiz',
        prompt: 'Ao registrar um endereço no CNEFE, a equipe deve priorizar:',
        options: [
          'Apelidos de pessoas como substitutos do logradouro.',
          'A forma oficial disponível e, na ausência dela, uma forma local que individualize a unidade.',
          'A criação de nomes oficiais pelo recenseador.',
          'A repetição do mesmo ponto de referência para todo o setor.',
        ],
        correctIndex: 1,
        feedback: 'Forma oficial primeiro; sem ela, forma local individualizadora. Criar nome oficial inventa dado, apelido de pessoa viola a regra da referência e repetir referência apaga a individualização.',
      },
      {
        id: 'fix-ibge-rec-ct-12-3', type: 'quiz',
        prompt: 'O endereço rural não tem logradouro oficial, número ou CEP. Qual registro é mais apropriado?',
        options: [
          'Deixar todos os campos vazios até haver placa oficial.',
          'Inventar nome oficial de estrada e CEP para completar o cadastro.',
          'Usar a forma local que individualize a unidade e uma referência fixa útil, conforme as regras.',
          'Copiar o endereço de uma unidade vizinha.',
        ],
        correctIndex: 2,
        feedback: 'Sem forma oficial, usa-se a forma local que individualiza, com referência fixa e útil. Inventar oficialidade gera dado falso; deixar vazio ou copiar vizinho impede localizar a unidade.',
      },
      {
        id: 'fix-ibge-rec-ct-12-4', type: 'quiz',
        prompt: 'Dois ramais têm o mesmo nome local e compartilham a referência “ponte de madeira no km 4”. O que falta para individualizar cada endereço?',
        options: [
          'A duplicação do mesmo endereço em cada ramal.',
          'Um CEP inventado para cada local.',
          'O nome de um morador como identificador obrigatório.',
          'Um complemento ou referência adicional que distinga a unidade, sem dado pessoal desnecessário.',
        ],
        correctIndex: 3,
        feedback: 'Referência compartilhada não distingue unidades: acrescenta-se complemento/referência diferenciadora. Nome de pessoa é vedado, duplicar endereço gera duplicidade e CEP inventado é dado falso.',
      },
    ],
  },
  'ibge-rec-ct-13': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Latitude e longitude: os dois eixos da posição',
        body: `Coordenadas geográficas posicionam um ponto na superfície da Terra com dois valores. A latitude mede a posição ao norte ou ao sul do Equador; a longitude mede a posição a leste ou a oeste do meridiano de Greenwich. Trocar os dois é o erro conceitual básico do tópico — e a prova o testa tanto na definição quanto na leitura de valores.

No padrão decimal usual, os sinais indicam os hemisférios: latitude negativa está ao sul do Equador e longitude negativa, a oeste de Greenwich. Assim, latitude −4,5 e longitude −44,2 descrevem um ponto ao sul e a oeste; latitude 0 está sobre o Equador, qualquer que seja a longitude. Antes de interpretar qualquer par de coordenadas, pergunte: qual valor é latitude, qual é longitude, e o que o sinal de cada um diz?`,
        keyPoints: [
          'Latitude: norte/sul do Equador. Longitude: leste/oeste de Greenwich.',
          'Sinal negativo: latitude ao sul; longitude a oeste (padrão decimal usual).',
          'Latitude 0 = sobre o Equador.',
        ],
        codeBlock: 'LATITUDE  → norte (+) / sul (−) do Equador\nLONGITUDE → leste (+) / oeste (−) de Greenwich\nEx.: lat −4,5, long −44,2 → sul e oeste',
      },
      {
        heading: 'Ponto de acesso: a coordenada deve representar a entrada da unidade',
        body: `No Censo Agro, a coordenada não é um ponto qualquer do terreno: ela deve representar o ponto de acesso do estabelecimento, capturada manualmente no acesso da unidade, preferencialmente na entrada da sede, conferindo mapa e terreno. É esse ponto que permitirá localizar a unidade depois e relacioná-la ao setor e ao endereço registrados.

Por isso, coordenada no meio da estrada, no centro geométrico do setor, na prefeitura ou em ponto aleatório do mapa não cumpre a função, ainda que seja um número "preciso". Precisão sem representatividade é erro: o valor pode ter muitas casas decimais e, mesmo assim, apontar para o lugar errado do ponto de vista operacional.`,
        keyPoints: [
          'Coordenada = ponto de acesso, preferencialmente entrada da sede.',
          'Captura manual no local, conferindo mapa e terreno.',
          'Ponto preciso no lugar errado continua errado.',
        ],
      },
      {
        heading: 'Não aceitar o ponto automático sem verificar',
        body: `O GPS pode registrar automaticamente um ponto deslocado: no meio da estrada, a centenas de metros da entrada, ou oscilando com sinal fraco. A conduta correta é conferir no local e registrar o ponto pertinente à entrada, conforme o procedimento de campo — nunca aceitar o ponto automático sem verificar se ele representa o acesso do estabelecimento.

Se o aparelho registra a coordenada junto à estrada e a entrada da sede fica a 600 m dali, mantém-se o quê? Não o primeiro ponto captado: corrige-se a captura para o acesso real. E nada de mover o limite do setor até o ponto automático, usar a coordenada da sede municipal ou apagar o endereço e encerrar a entrevista por causa de uma coordenada ruim.`,
        keyPoints: [
          'Ponto automático se verifica; não se aceita cegamente.',
          'Entrada a 600 m do ponto captado: registrar o acesso correto.',
          'Coordenada errada não muda limite nem cancela a entrevista.',
        ],
        callout: 'Pegadinha do CT13: "o GPS é sempre exato, aceite o ponto". Equipamento posiciona; quem garante que o ponto representa o acesso é a conferência humana no terreno.',
      },
      {
        heading: 'Coordenada, endereço e setor: conferência cruzada',
        body: `Coordenada, endereço CNEFE e geocódigo do setor devem contar a mesma história de localização. Se a coordenada cai fora do setor onde o endereço foi registrado, ou o endereço sugere um ramal e o ponto cai em outro, há divergência a registrar e tratar conforme o procedimento e a supervisão — inclusive porque o DMC pode apontar crítica de consistência entre endereço e coordenada.

Essa conferência cruzada é o que impede que um erro de captura vire erro de cobertura: unidade posicionada no setor vizinho pode ser contada duas vezes ou nenhuma. O recenseador não "ajusta" a coordenada para caber no setor nem altera o endereço para combinar com o ponto; ele verifica no terreno onde está o acesso e registra a verdade conferida.`,
        keyPoints: [
          'Coordenada × endereço × geocódigo devem ser coerentes.',
          'Divergência se verifica no terreno e se trata pelo procedimento.',
          'Não ajustar coordenada para "caber" no setor.',
        ],
      },
      {
        heading: 'Como a Cesgranrio cobra o CT13',
        body: `Dois formatos: leitura de sinais/hemisférios (valores negativos, latitude zero) e cenário de captura (ponto automático deslocado, entrada distante, sinal oscilante). No primeiro, vença separando latitude de longitude e lendo cada sinal. No segundo, a resposta correta sempre manda conferir e registrar o ponto de acesso real.

Distratores: inverter latitude e longitude, trocar sul/oeste por norte/leste, aceitar o ponto automático, usar coordenada da prefeitura ou do centro do setor, mover limite até o ponto. Se a alternativa dispensa a verificação humana, está errada.`,
        keyPoints: [
          'Leia cada coordenada com seu eixo e seu sinal.',
          'Cenário de captura: conferir no local e registrar o acesso.',
        ],
      },
    ],
    glossary: [
      { term: 'Latitude', definition: 'Coordenada que mede a posição ao norte ou ao sul do Equador.', example: 'Latitude negativa indica posição ao sul do Equador.' },
      { term: 'Longitude', definition: 'Coordenada que mede a posição a leste ou a oeste do meridiano de Greenwich.', example: 'Longitude −47° indica ponto a oeste de Greenwich.' },
      { term: 'Ponto de acesso', definition: 'Local de entrada da unidade, preferencialmente a entrada da sede, onde a coordenada deve ser capturada.', example: 'A coordenada é registrada na porteira de entrada do estabelecimento, não no meio da estrada.' },
      { term: 'Captura manual', definition: 'Registro da coordenada feito pelo recenseador no local do acesso, com conferência de mapa e terreno.', example: 'Com sinal oscilante, o recenseador confere a posição antes de confirmar o ponto.' },
    ],
    concreteExample: {
      title: 'O ponto automático no meio da estrada',
      scenario: 'Ao chegar a um estabelecimento, o DMC registra automaticamente uma coordenada no meio da estrada principal. A entrada da sede, porém, fica a cerca de 600 m dali, por um caminho de terra. O recenseador cogita manter o ponto captado "porque o GPS é exato" e seguir para a entrevista.',
      resolution: 'Passo 1 — reconhecer o problema: o ponto automático não representa o acesso da unidade; precisão do aparelho não garante representatividade. Passo 2 — ir até a entrada da sede, conferir mapa e terreno e capturar manualmente a coordenada no ponto de acesso, conforme o procedimento. Passo 3 — verificar a coerência entre coordenada, endereço registrado e setor. O que NÃO fazer: manter o primeiro ponto sem verificar, mover o limite do setor até o ponto automático, usar a coordenada da prefeitura ou apagar o endereço por causa da captura ruim.',
    },
    trap: 'Aceitar o ponto automático do GPS sem verificar se representa o acesso, e inverter latitude/longitude ou os hemisférios dos sinais.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-13-1', type: 'quiz',
        prompt: 'No registro de localização da unidade, latitude e longitude indicam, respectivamente:',
        options: [
          'Posição ao norte/sul do Equador e a leste/oeste de Greenwich.',
          'Posição a leste/oeste de Greenwich e ao norte/sul do Equador.',
          'A escala e a legenda do mapa do setor.',
          'Distância e altitude do terreno.',
        ],
        correctIndex: 0,
        feedback: 'Latitude se refere ao Equador; longitude, a Greenwich. A terceira alternativa inverte os eixos, erro clássico do tópico.',
      },
      {
        id: 'fix-ibge-rec-ct-13-2', type: 'quiz',
        prompt: 'As coordenadas de um ponto são latitude −4,5 e longitude −44,2. A localização está, respectivamente:',
        options: [
          'Ao sul do Equador e a leste de Greenwich.',
          'Ao sul do Equador e a oeste de Greenwich.',
          'Sobre o Equador e sobre Greenwich.',
          'Ao norte do Equador e a leste de Greenwich.',
        ],
        correctIndex: 1,
        feedback: 'No padrão decimal, latitude negativa é sul e longitude negativa é oeste. Os distratores trocam um ou os dois hemisférios.',
      },
      {
        id: 'fix-ibge-rec-ct-13-3', type: 'quiz',
        prompt: 'O DMC registra a coordenada junto à estrada, mas a entrada da sede fica a 600 m dali. Para representar o acesso ao estabelecimento, é necessário:',
        options: [
          'Substituir a coordenada pelo centro geométrico do setor.',
          'Manter sempre o ponto captado primeiro, pois o GPS é exato.',
          'Conferir no local e registrar o ponto pertinente à entrada, conforme o procedimento.',
          'Usar a coordenada da prefeitura do município.',
        ],
        correctIndex: 2,
        feedback: 'A coordenada deve representar o ponto de acesso, conferido no terreno. Ponto automático deslocado, prefeitura e centro do setor não representam a entrada da unidade.',
      },
      {
        id: 'fix-ibge-rec-ct-13-4', type: 'quiz',
        prompt: 'O GPS registra 0° de latitude e longitude −47°. O ponto está:',
        options: [
          'Ao norte do Equador e a leste de Greenwich.',
          'Sobre Greenwich e ao sul do Equador.',
          'Ao sul do Equador e a leste de Greenwich.',
          'Sobre o Equador e a oeste de Greenwich.',
        ],
        correctIndex: 3,
        feedback: 'Latitude zero é a linha do Equador; longitude negativa é oeste de Greenwich. As demais alternativas deslocam o ponto de hemisfério.',
      },
    ],
  },
  'ibge-rec-ct-14': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'O conceito de estabelecimento recenseável',
        body: `Estabelecimento recenseável é a unidade de produção/exploração, total ou parcial, agropecuária, florestal ou aquícola, destinada à venda ou à subsistência, que atende aos critérios do censo. Cada palavra do conceito trabalha: "unidade de produção/exploração" indica que há atividade produtiva organizada; "total ou parcial" lembra que a exploração pode ocupar parte de uma área ou conviver com outras atividades; o trio "agropecuária, florestal ou aquícola" define o campo temático; e "venda ou subsistência" define as finalidades aceitas.

Guarde também o que o conceito não diz: ele não exige tamanho mínimo aparente, localização rural, forma jurídica específica nem valor mínimo de produção. Tamanho, localização, forma jurídica e valor, isolados, não definem o enquadramento — são exatamente os atalhos que a prova oferece como distrator.`,
        keyPoints: [
          'Unidade de produção/exploração agropecuária, florestal ou aquícola.',
          'Finalidade: venda ou subsistência.',
          'Tamanho, localização, forma jurídica e valor não decidem sozinhos.',
        ],
      },
      {
        heading: 'Subsistência também é produção censitária',
        body: `Produção para subsistência — aquela que sustenta em maior parte a alimentação da família, por exemplo uma horta que abastece a casa — pode caracterizar exploração recenseável, ainda que nada seja vendido. A ausência de venda, inclusive de venda em dinheiro, não exclui automaticamente a unidade: troca por sementes, fornecimento gratuito a vizinhos e consumo familiar são destinos que precisam ser apurados, não motivos de exclusão sumária.

O contraste é com a horta de lazer: cultivo recreativo, sem finalidade de sustento, não caracteriza exploração. Entre a horta que alimenta a família e a horta de passatempo, quem decide é a apuração da atividade e da finalidade na abordagem, segundo os critérios — não o olhar do recenseador sobre o tamanho do canteiro.`,
        keyPoints: [
          'Subsistência pode ser finalidade recenseável, mesmo sem venda.',
          'Horta que sustenta a família ≠ horta de lazer.',
          'Finalidade se apura perguntando, não olhando de fora.',
        ],
        callout: 'Pegadinha do CT14: "não vende, logo não entra" e seu espelho "tem plantação, logo entra". Venda não é requisito único e aparência não é critério; atividade + finalidade + critérios decidem.',
      },
      {
        heading: 'Venda e subsistência podem coexistir na mesma unidade',
        body: `Uma família pode consumir a maior parte da produção e vender apenas o excedente; ou vender parte e trocar outra. Isso não divide a horta em duas unidades, não exclui a unidade porque "a maior parte é consumo" e não transforma a subsistência em comércio. Venda e subsistência são finalidades que coexistem, e o questionário registra a exploração conforme seus itens.

Da mesma forma, produção pequena e irregular, destinada principalmente ao consumo familiar, não está automaticamente excluída: irregularidade e tamanho são características a registrar, não sentença de exclusão. O recenseador investiga a exploração e sua finalidade; estimar o valor da produção para decidir apenas por ele é outro atalho proibido.`,
        keyPoints: [
          'Consumo familiar + venda do excedente = uma unidade, duas finalidades.',
          'Pequena e irregular não significa excluída.',
          'Não decidir pelo valor estimado da produção.',
        ],
      },
      {
        heading: 'A classificação passa pela abordagem, não pela aparência',
        body: `A decisão de enquadramento nasce da abordagem e do questionário: perguntar o que se produz/explora, com que finalidade, em que condições — e aplicar os critérios do manual às respostas. Decidir olhando de fora, pela placa, pelo tamanho do galpão ou pela impressão de "isso aqui é só um quintal", substitui o critério por preconceito visual.

Isso vale nos dois sentidos: não incluir automaticamente porque há animais ou plantação visível, e não excluir automaticamente porque a unidade é pequena, urbana ou sem venda. Inclusão automática sem verificar critério é tão errada quanto exclusão automática — a prova coloca as duas como distratores da mesma questão.`,
        keyPoints: [
          'Enquadramento = abordagem + questionário + critérios do manual.',
          'Nem inclusão automática pela aparência, nem exclusão automática pelo tamanho.',
        ],
      },
      {
        heading: 'Produtor, proprietário e estabelecimento não são sinônimos',
        body: `Um fio que atravessa os tópicos seguintes: estabelecimento é a unidade de exploração; produtor é quem conduz essa exploração; proprietário é quem detém a terra ou o bem. As três figuras podem coincidir ou não — terra arrendada, exploração comunitária, áreas de donos diferentes administradas em conjunto. Confundir os termos leva a contar unidades pelo número de matrículas ou de donos, em vez de analisar a exploração.

Neste tópico, basta fixar a base: o censo recenseia a unidade de produção/exploração que atende aos critérios, conduzida por um produtor, esteja ela em terra própria ou não. Os casos em que propriedade, produtor e estabelecimento se separam são tratados nas situações especiais (CT17) e no produtor sem área (CT16).`,
        keyPoints: [
          'Estabelecimento = unidade de exploração; produtor = quem a conduz; proprietário = dono da terra/bem.',
          'Não contar unidades por matrícula ou por dono.',
        ],
      },
    ],
    glossary: [
      { term: 'Estabelecimento recenseável', definition: 'Unidade de produção/exploração agropecuária, florestal ou aquícola, para venda ou subsistência, que atende aos critérios do censo.', example: 'Uma pequena criação para consumo da família pode ser estabelecimento, apurados os critérios.' },
      { term: 'Produção de subsistência', definition: 'Produção destinada principalmente ao sustento/consumo do produtor e sua família.', example: 'A horta que fornece a maior parte das hortaliças da casa é produção de subsistência.' },
      { term: 'Exploração', definition: 'Atividade produtiva conduzida na unidade, total ou parcial, sobre a qual incidem os critérios de enquadramento.', example: 'O viveiro de mudas é a exploração; a loja ao lado revende insumos.' },
      { term: 'Produtor', definition: 'Quem conduz a exploração da unidade, podendo ou não ser proprietário da terra.', example: 'O arrendatário que cultiva a terra é o produtor, ainda que o dono seja outro.' },
    ],
    concreteExample: {
      title: 'A horta que alimenta a família e vende o excedente',
      scenario: 'Uma família mantém uma horta pequena: a maior parte das hortaliças vai para a mesa de casa e, quando sobra, vende o excedente a vizinhos, às vezes trocando por sementes. Um recenseador cogita excluir a unidade porque "é pequena, irregular e quase não vende"; outro, incluir sem perguntar nada porque "tem plantação".',
      resolution: 'Passo 1 — abordar e apurar: o que se cultiva, com que finalidade, qual o destino da produção (consumo, venda do excedente, troca). Passo 2 — aplicar os critérios: subsistência pode caracterizar exploração e venda do excedente coexiste com ela, sem dividir a unidade nem excluir pelo tamanho/irregularidade. Passo 3 — registrar conforme o questionário o que foi apurado. O que NÃO fazer: excluir pela ausência de venda regular, incluir automaticamente pela aparência, estimar valor para decidir ou classificar a troca como comércio para mudar o enquadramento.',
    },
    trap: 'Excluir unidade de subsistência por não vender (ou por ser pequena/irregular) e, no espelho, incluir automaticamente qualquer plantação ou criação visível sem apurar atividade, finalidade e critérios.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-14-1', type: 'quiz',
        prompt: 'Uma família mantém pequena produção de hortaliças principalmente para consumo próprio, sem vender. O fato de não vender a produção:',
        options: [
          'Não exclui automaticamente a unidade; subsistência também pode ser finalidade recenseável.',
          'Transforma automaticamente a horta em atividade de lazer.',
          'Dispensa a verificação dos critérios do questionário.',
          'Exclui sempre a unidade do Censo Agro.',
        ],
        correctIndex: 0,
        feedback: 'A finalidade pode ser venda ou subsistência. Não vender não exclui nem converte a horta em lazer; o enquadramento depende da apuração dos critérios.',
      },
      {
        id: 'fix-ibge-rec-ct-14-2', type: 'quiz',
        prompt: 'Qual informação isolada NÃO basta para decidir se uma unidade é recenseável?',
        options: [
          'A finalidade de venda ou subsistência.',
          'O tamanho aparente ou o valor da produção, sem apurar atividade e critérios.',
          'As respostas obtidas na abordagem conforme o questionário.',
          'A existência de exploração agropecuária, florestal ou aquícola.',
        ],
        correctIndex: 1,
        feedback: 'Tamanho e valor, isolados, não enquadram nem excluem. O que decide é a exploração e a finalidade apuradas pelos critérios.',
      },
      {
        id: 'fix-ibge-rec-ct-14-3', type: 'quiz',
        prompt: 'Uma unidade produz alimento para a família e vende apenas o excedente. Qual avaliação é mais consistente?',
        options: [
          'O excedente deve ser estimado como se fosse a produção total.',
          'A venda pequena exclui a unidade do censo.',
          'Venda e subsistência podem coexistir; deve-se investigar a exploração pelos critérios censitários.',
          'A unidade deve ser dividida em duas, uma por finalidade.',
        ],
        correctIndex: 2,
        feedback: 'Finalidades coexistem na mesma unidade, sem divisão nem exclusão. Estimar produção inventa dado; o correto é apurar e registrar conforme o questionário.',
      },
      {
        id: 'fix-ibge-rec-ct-14-4', type: 'quiz',
        prompt: 'Uma produção é pequena, irregular e destinada principalmente ao consumo da família. O que não se pode concluir apenas disso?',
        options: [
          'Que tamanho e valor não bastam isoladamente para decidir.',
          'Que a finalidade pode incluir subsistência.',
          'Que a produção deve ser apurada conforme o questionário.',
          'Que a unidade está automaticamente excluída do censo.',
        ],
        correctIndex: 3,
        feedback: 'Pequena, irregular e de subsistência são características a registrar, não sentença de exclusão. A apuração pelos critérios é que decide.',
      },
    ],
  },
  'ibge-rec-ct-15': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'O campo das atividades investigadas',
        body: `O Censo Agro abrange um leque amplo de atividades produtivas: lavouras temporárias e permanentes, horticultura, cultivo sem solo, criação de animais, aquicultura e exploração florestal. Repare na amplitude: do cultivo em solo ao cultivo sem solo, da lavoura ao viveiro, da criação em terra à criação na água. Quem imagina o censo restrito a "plantação e gado" subestima o universo e erra enquadramentos.

Ao mesmo tempo, amplitude não é vale-tudo: cada atividade só entra se configurar exploração nos critérios do censo, com finalidade de venda ou subsistência. O trabalho do recenseador é reconhecer a atividade pelo que ela é — produção/exploração — e não pelo nome do empreendimento ou pelo endereço onde ela acontece.`,
        keyPoints: [
          'Abrange lavouras, horticultura, cultivo sem solo, criação, aquicultura e exploração florestal.',
          'Amplitude temática não dispensa critério de exploração e finalidade.',
        ],
      },
      {
        heading: 'Produzir × revender: a fronteira mais cobrada',
        body: `A distinção decisiva do tópico é entre produzir/explorar e apenas comercializar. Um pesque-pague com engorda/criação de peixes pode configurar atividade aquícola investigada; um local que compra peixes de terceiros e apenas os revende, sem criação nem engorda, não se enquadra como criação aquícola só por comercializar peixe ou por ter tanque e clientes.

O mesmo raciocínio separa o viveiro que produz mudas para plantio da loja que revende ferramentas e insumos no mesmo endereço: investiga-se a atividade produtiva do viveiro e distingue-se a revenda comercial, sem classificar o endereço inteiro pelo comércio e sem contar cada venda como produção. Nome fantasia, presença de produto agropecuário na prateleira e movimento de clientes não são critérios — produção/exploração, sim.`,
        keyPoints: [
          'Criação/engorda pode entrar; compra e revenda sem produção, não.',
          'Viveiro produtor ≠ loja revendedora, mesmo no mesmo endereço.',
          'Produto na prateleira não prova produção no local.',
        ],
        callout: 'Pegadinha do CT15: classificar pelo produto ou pelo nome do negócio ("vende peixe, logo é aquicultura"; "vende muda e ferramenta, logo tudo é produção"). Pergunte sempre: há produção/exploração aqui, ou só revenda?',
      },
      {
        heading: 'Lazer isolado e unidades que não configuram exploração',
        body: `Lazer isolado não configura unidade recenseável: a horta exclusivamente recreativa, os animais de estimação e o quintal de passatempo não viram estabelecimento só porque têm aparência rural. Lojas, escolas e certos animais/atividades excluídos também não configuram unidade pelo simples fato de estarem no setor ou no endereço.

Isso não significa ignorar o endereço: significa apurar e registrar a situação conforme o procedimento, sem abrir uma unidade para cada espécie de animal, sem tratar todo quintal como unidade agropecuária e sem registrar produção estimada para preencher questionário. A fronteira é a exploração produtiva com finalidade de venda ou subsistência, apurada na abordagem.`,
        keyPoints: [
          'Lazer isolado, loja e escola não configuram exploração recenseável.',
          'Animal de estimação e horta recreativa não criam unidade.',
          'Apurar e registrar a situação, sem inventar produção.',
        ],
      },
      {
        heading: 'Atividades que coexistem no mesmo endereço',
        body: `Um mesmo endereço pode reunir exploração recenseável e atividade não recenseável: sítio com criação de aves e hospedagem; viveiro de mudas e loja de insumos; produção agrícola e serviço turístico. A conduta é separar analiticamente: investigar a exploração produtiva segundo os critérios, sem classificar a hospedagem ou a revenda como produção agropecuária — e sem excluir a criação só porque existe hospedagem no local.

Os dois erros espelhados são: contaminar tudo pela atividade comercial ("é comércio, então nada entra") e contaminar tudo pela produção ("há criação, então tudo entra, inclusive cada hóspede como produtor"). Nem um, nem outro: cada atividade é analisada pelo que é, e a unidade é definida pelas regras de exploração e estabelecimento.`,
        keyPoints: [
          'Mesmo endereço, atividades diferentes: analisar cada uma pelo que é.',
          'Comércio no local não exclui a produção; produção não inclui o comércio.',
        ],
      },
      {
        heading: 'Como decidir em campo: três perguntas',
        body: `Diante de qualquer endereço, o roteiro de apuração é: (1) há produção/exploração agropecuária, florestal ou aquícola acontecendo aqui — ou só revenda, serviço ou lazer? (2) a finalidade é venda ou subsistência? (3) os critérios do manual para esta situação estão atendidos? Só com as respostas da abordagem é que se classifica.

Se alguma resposta ficar duvidosa — por exemplo, não está claro se há engorda ou só revenda de peixes — aprofunda-se a pergunta ao informante e, persistindo a dúvida de enquadramento, recorre-se ao manual e à supervisão. O que nunca se faz é decidir pela aparência do endereço, pelo nome na placa ou pela pressa de fechar o setor.`,
        keyPoints: [
          'Há produção/exploração? Finalidade venda/subsistência? Critérios atendidos?',
          'Dúvida de enquadramento: aprofundar a apuração, manual e supervisão.',
        ],
      },
    ],
    glossary: [
      { term: 'Aquicultura (criação)', definition: 'Criação/engorda de organismos aquáticos como atividade produtiva investigada.', example: 'Pesque-pague que engorda os peixes pode configurar exploração aquícola.' },
      { term: 'Revenda', definition: 'Compra de produto de terceiros para comercialização, sem produção/exploração no local.', example: 'Comprar peixe pronto e revendê-lo não é criação aquícola.' },
      { term: 'Cultivo sem solo', definition: 'Produção vegetal sem uso direto do solo, incluída no campo das atividades investigadas.', example: 'Uma unidade de cultivo sem solo é apurada pelos mesmos critérios de exploração e finalidade.' },
      { term: 'Lazer isolado', definition: 'Uso recreativo sem exploração produtiva, que não configura unidade recenseável.', example: 'Horta só de passatempo e animais de estimação não criam estabelecimento.' },
    ],
    concreteExample: {
      title: 'O pesque-pague que só revende e o viveiro com loja',
      scenario: 'No mesmo setor, há dois endereços: um pesque-pague que compra todos os peixes de terceiros e apenas os revende aos clientes, sem criação nem engorda; e uma propriedade com viveiro que produz mudas para plantio e uma loja que revende ferramentas. O recenseador cogita classificar o pesque-pague como aquicultura "porque tem tanque e peixe" e excluir o viveiro "porque o endereço é comércio".',
      resolution: 'Passo 1 — pesque-pague: apurar se há criação/engorda; havendo só compra e revenda, a atividade, isoladamente, não configura criação aquícola, e registra-se a situação conforme o procedimento. Passo 2 — viveiro com loja: investigar a exploração produtiva do viveiro pelos critérios e distinguir a revenda de ferramentas, sem excluir a produção por causa da loja nem contar cada venda como produção. Passo 3 — registrar cada endereço pelo que nele realmente acontece. O que NÃO fazer: classificar pelo produto/nome do negócio, contaminar o endereço inteiro por uma das atividades ou estimar produção inexistente.',
    },
    trap: 'Confundir revenda com produção (peixe revendido virando "aquicultura", loja de insumos virando "produção") e transformar lazer isolado, loja ou escola em unidade recenseável pela aparência rural.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-15-1', type: 'quiz',
        prompt: 'Um pesque-pague compra todos os peixes de terceiros e apenas os revende, sem criação ou engorda. A atividade, isoladamente:',
        options: [
          'Não configura criação aquícola apenas por haver comércio de peixe.',
          'Deve ser registrada como lavoura temporária.',
          'É recenseável pela presença de clientes no local.',
          'É sempre aquicultura, por ocorrer em tanque com clientes.',
        ],
        correctIndex: 0,
        feedback: 'Sem criação/engorda, há revenda, não exploração aquícola. Tanque, cliente e produto na prateleira não substituem a produção.',
      },
      {
        id: 'fix-ibge-rec-ct-15-2', type: 'quiz',
        prompt: 'Uma propriedade tem animais de estimação e uma horta exclusivamente recreativa, sem exploração produtiva. O recenseador deve:',
        options: [
          'Registrar produção estimada para preencher o questionário.',
          'Aplicar os critérios e não classificar como estabelecimento apenas pela aparência rural.',
          'Abrir uma unidade para cada espécie de animal.',
          'Incluir automaticamente, por haver animais e plantação.',
        ],
        correctIndex: 1,
        feedback: 'Lazer isolado não configura exploração. Aparência rural não enquadra, estimativa inventa dado e multiplicar unidades por espécie gera duplicidade.',
      },
      {
        id: 'fix-ibge-rec-ct-15-3', type: 'quiz',
        prompt: 'Uma empresa mantém viveiro para produzir mudas destinadas ao plantio e vende ferramentas no mesmo endereço. Como analisar?',
        options: [
          'Considerar toda a empresa comércio e ignorar o viveiro.',
          'Classificar cada ferramenta vendida como produção agrícola.',
          'Separar a exploração produtiva do viveiro da atividade de revenda e aplicar os critérios pertinentes.',
          'Excluir o endereço por ter atividade comercial.',
        ],
        correctIndex: 2,
        feedback: 'Atividades coexistentes se analisam separadamente: produção do viveiro pelos critérios, revenda como comércio. Nem o comércio apaga a produção, nem a produção inclui a revenda.',
      },
      {
        id: 'fix-ibge-rec-ct-15-4', type: 'quiz',
        prompt: 'Um sítio mantém criação de aves e também oferece hospedagem. Qual procedimento está correto?',
        options: [
          'Classificar todo o endereço pelo serviço turístico.',
          'Excluir a criação porque há hospedagem no local.',
          'Contar cada hóspede como produtor.',
          'Investigar a criação produtiva segundo os critérios, sem classificar a hospedagem como produção agropecuária.',
        ],
        correctIndex: 3,
        feedback: 'A criação é apurada como exploração; a hospedagem, como serviço. Um não exclui nem contamina o outro, e hóspede não é produtor.',
      },
    ],
  },
  'ibge-rec-ct-16': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'O conceito: produzir sem manter área',
        body: `Produtor sem área é quem desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência. A definição quebra a intuição de que "produtor" exige terra: o que caracteriza o produtor é conduzir uma exploração produtiva; a área é um dos meios possíveis, não um requisito universal.

O exemplo clássico do material é o extrativista que coletou babaçu no período de referência: mesmo sem área própria, sua atividade produtiva pode ser investigada, com o questionário registrando a atividade conforme o caso. Ausência de propriedade não significa ausência de produção censitária — essa é a frase que resume o tópico.`,
        keyPoints: [
          'Produtor sem área: atividade produtiva sem área própria ou ocupada na data de referência.',
          'Produtor se define pela exploração que conduz, não pela terra que possui.',
          'Extrativista sem área própria pode ser investigado.',
        ],
      },
      {
        heading: 'Sem área não é sem critério: a atividade precisa ser produção',
        body: `A ausência de área, sozinha, não enquadra ninguém. É preciso que a atividade efetivamente exercida atenda ao conceito de produção/exploração investigado. Uma pessoa que apenas presta serviço de colheita para vários produtores, sem manter produção própria nem explorar produto por conta própria, não vira automaticamente produtora sem área: apura-se a atividade e verifica-se se ela atende à definição.

O mesmo cuidado vale para pesca artesanal ou extração vegetal sem área: a informação central é a natureza da atividade e sua inclusão nos critérios específicos para produtor sem área — não a existência de matrícula de imóvel, o tamanho da área do vizinho ou o valor estimado pelo recenseador. Nem inclusão automática pela falta de terra, nem exclusão automática pela falta de terra.`,
        keyPoints: [
          'Falta de área não inclui nem exclui automaticamente.',
          'Serviço prestado a terceiros ≠ produção própria, sem apuração.',
          'Decide a natureza da atividade nos critérios do manual.',
        ],
        callout: 'Pegadinha do CT16 em duas direções: exigir título de propriedade para entrevistar, ou classificar qualquer trabalhador sem terra como produtor sem área sem apurar a atividade.',
      },
      {
        heading: 'Atuação em vários locais sem multiplicar a unidade',
        body: `O produtor sem área frequentemente atua em vários locais: coleta em áreas públicas e privadas, em diferentes pontos do território. Isso não multiplica a unidade: não se registra um produtor para cada local de coleta, não se atribui a ele a soma das áreas visitadas e não se inventa uma área fictícia a partir do volume coletado.

Segue-se a definição e os procedimentos de identificação do produtor sem área previstos no instrumento, evitando duplicar por local de atividade. A pergunta operacional é "quem é o produtor e qual é a sua atividade?", e não "quantos lugares ele frequentou?". Cada lugar frequentado não é um estabelecimento novo.`,
        keyPoints: [
          'Vários locais de atuação ≠ várias unidades.',
          'Não atribuir área fictícia nem somar áreas de terceiros ao produtor.',
          'Identificação segue o procedimento específico do instrumento.',
        ],
      },
      {
        heading: 'Data de referência e período no produtor sem área',
        body: `O conceito amarra as duas referências temporais do censo: a ausência de área é avaliada na data de referência (31/12/2026), enquanto a atividade produtiva é apurada no período de referência (o ano de 2026). O extrativista que coletou durante 2026 e não mantinha área própria ou ocupada em 31/12/2026 se encaixa na lógica do conceito; já quem mantinha área ocupada na data segue o tratamento das unidades com área.

Essa amarração evita dois erros: classificar pela situação do dia da entrevista em 2027 e ignorar a atividade do período porque hoje a pessoa não produz mais. Como nos demais tópicos, cada elemento é apurado na sua referência, conforme as instruções do questionário.`,
        keyPoints: [
          'Sem área: condição na data de referência (31/12/2026).',
          'Atividade: apurada no período de referência (2026).',
          'Não classificar pela situação do dia da entrevista.',
        ],
      },
      {
        heading: 'Como a Cesgranrio cobra o CT16',
        body: `Os cenários típicos: extrativista sem terra coletando em áreas de terceiros; pescador artesanal sem área; prestador de serviço de colheita sem produção própria; produtor sem área atuando em vários locais. A resposta correta sempre investiga a atividade e aplica o tratamento específico, sem exigir propriedade e sem duplicar por local.

Distratores: exigir matrícula como condição da entrevista, atribuir área fictícia pelo volume, contar uma unidade por local de coleta, registrar a atividade como se fosse endereço. Se a alternativa transforma falta de terra em exclusão — ou em inclusão automática — está errada.`,
        keyPoints: [
          'Investigar a atividade + tratamento de produtor sem área.',
          'Sem exigir propriedade, sem inventar área, sem duplicar por local.',
        ],
      },
    ],
    glossary: [
      { term: 'Produtor sem área', definition: 'Produtor que desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência.', example: 'Extrativista que coletou babaçu em 2026 sem área própria pode ser investigado nessa condição.' },
      { term: 'Extrativismo', definition: 'Exploração de produtos da natureza por coleta, como frutos nativos, podendo ocorrer sem área própria.', example: 'A coleta de frutos em áreas públicas e privadas é apurada como atividade do produtor.' },
      { term: 'Área ocupada', definition: 'Área mantida pelo produtor para sua exploração, ainda que não seja de sua propriedade.', example: 'Quem mantém área ocupada na data de referência não se enquadra como produtor sem área.' },
      { term: 'Produção por conta própria', definition: 'Exploração conduzida pelo próprio produtor, distinta da simples prestação de serviço a terceiros.', example: 'Colher para outros, sem produção própria, exige apuração antes de qualquer enquadramento.' },
    ],
    concreteExample: {
      title: 'A extrativista que coleta em áreas de terceiros',
      scenario: 'Uma extrativista coletou frutos nativos durante 2026 em áreas públicas e privadas de vários locais, vendendo parte do produto, sem manter área própria ou ocupada em 31/12/2026. Um recenseador cogita não entrevistá-la por falta de título de terra; outro sugere registrá-la uma vez em cada local de coleta, atribuindo-lhe a área de cada lugar.',
      resolution: 'Passo 1 — apurar a atividade: o que foi coletado no período de referência, com que finalidade e em que condições, verificando o enquadramento nos critérios de produtor sem área. Passo 2 — registrar a produtora uma única vez, com o tratamento específico do questionário, sem exigir matrícula de imóvel. Passo 3 — não atribuir área fictícia nem somar as áreas de terceiros onde ela coletou. O que NÃO fazer: excluir por falta de propriedade, duplicar por local de atividade, estimar uma área pelo volume coletado ou registrar a atividade como endereço.',
    },
    trap: 'Exigir propriedade da terra para reconhecer o produtor — ou, no espelho, classificar automaticamente como produtor sem área quem só presta serviço a terceiros, sem apurar se há produção por conta própria.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-16-1', type: 'quiz',
        prompt: 'Uma pessoa coleta frutos nativos em áreas de terceiros, sem manter área própria ou ocupada. A ausência de terra própria:',
        options: [
          'Não elimina a possibilidade de enquadramento como produtor sem área.',
          'Converte a atividade automaticamente em comércio.',
          'Obriga a equipe a atribuir uma área fictícia à pessoa.',
          'Impede qualquer investigação censitária.',
        ],
        correctIndex: 0,
        feedback: 'Produtor sem área exerce atividade produtiva sem manter área. Falta de propriedade não exclui, não vira comércio por si só e não autoriza inventar área.',
      },
      {
        id: 'fix-ibge-rec-ct-16-2', type: 'quiz',
        prompt: 'No caso de produtor sem área, o registro deve:',
        options: [
          'Ser duplicado em cada local onde houve coleta.',
          'Seguir o tratamento previsto no questionário e no manual para essa situação.',
          'Usar uma área estimada pelo recenseador.',
          'Ser omitido por falta de propriedade.',
        ],
        correctIndex: 1,
        feedback: 'Há tratamento específico para o produtor sem área. Omitir gera exclusão indevida; duplicar por local e estimar área inventam unidade e dado.',
      },
      {
        id: 'fix-ibge-rec-ct-16-3', type: 'quiz',
        prompt: 'Uma pessoa presta serviço de colheita para vários produtores, mas não mantém produção própria nem explora produto por conta própria. O que a equipe deve fazer?',
        options: [
          'Classificá-la automaticamente como produtora sem área.',
          'Atribuir a ela a soma das áreas dos clientes.',
          'Apurar a atividade e verificar se atende à definição de produtor sem área, sem presumir que todo serviço seja produção.',
          'Excluir qualquer pergunta porque ela não possui terra.',
        ],
        correctIndex: 2,
        feedback: 'Ausência de área não basta: a atividade precisa ser produção/exploração nos critérios. Serviço a terceiros exige apuração, e falta de terra não dispensa a abordagem.',
      },
      {
        id: 'fix-ibge-rec-ct-16-4', type: 'quiz',
        prompt: 'Um produtor sem área atua em vários locais de coleta. Para evitar multiplicação indevida da unidade, o recenseador deve:',
        options: [
          'Atribuir toda a área visitada ao produtor.',
          'Excluir o produtor por não haver endereço fixo de produção.',
          'Registrar uma unidade em cada local visitado.',
          'Seguir a definição e os procedimentos de identificação do produtor sem área, evitando duplicar por local de atividade.',
        ],
        correctIndex: 3,
        feedback: 'Local de atuação não é unidade nova. Identifica-se o produtor e sua atividade pelo procedimento específico, sem duplicar nem atribuir áreas de terceiros.',
      },
    ],
  },
  'ibge-rec-ct-17': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Por que existem situações especiais',
        body: `A realidade produtiva nem sempre cabe no desenho simples de "uma propriedade, um produtor, um estabelecimento, dentro de um setor". Há indústria com atividade agropecuária, confinamento, propriedades e estabelecimentos que não coincidem, sede separada das áreas de produção, terras em setores ou municípios diferentes, áreas não contínuas, partilha, litígio, unidade nova ou sem produção e exploração comunitária.

As situações especiais são as regras do manual para esses casos: elas dizem como definir a unidade e onde localizá-la, para que o mesmo estabelecimento não seja contado duas vezes nem desapareça entre dois setores. O recenseador não precisa decorar uma resposta para cada combinação imaginável; precisa reconhecer que está diante de uma situação especial, apurar os fatos relevantes e aplicar a regra correspondente — com apoio do manual e da supervisão quando a aplicação não for evidente.`,
        keyPoints: [
          'Situação especial = caso que foge do desenho simples propriedade/produtor/setor.',
          'Função da regra: definir a unidade e localizá-la sem duplicidade nem omissão.',
          'Reconhecer o caso, apurar os fatos, aplicar a regra do manual.',
        ],
      },
      {
        heading: 'Áreas em mais de um setor ou município: a regra da sede',
        body: `Quando um estabelecimento possui terras em mais de um setor (ou município) e tem sede identificável, a referência territorial é o setor onde está localizada a sede. Sem sede, aplica-se a regra específica da maior parte das terras. Essa regra existe para dar um único endereço censitário à unidade: contar o estabelecimento integralmente em cada setor ou município triplicaria o registro.

Repare no que a regra não diz: não é o setor de menor área, não é o setor escolhido pelo informante a cada visita, não é o setor do posto censitário e não é o município mais populoso. É sede; na falta dela, maior parte das terras — sempre junto às demais orientações para áreas em setores distintos. Diante de parcelas em três setores com sede em um deles, localiza-se pela sede, sem registrar cada parcela como estabelecimento separado.`,
        keyPoints: [
          'Com sede: setor da sede. Sem sede: maior parte das terras.',
          'Nunca contar a mesma unidade integralmente em cada setor/município.',
          'Informante não escolhe o setor; posto não define localização.',
        ],
        codeBlock: 'ÁREAS EM VÁRIOS SETORES/MUNICÍPIOS\nTem sede identificável? → setor da SEDE\nNão tem sede? → setor da MAIOR PARTE das terras\nRegistro único, sem duplicar por parcela.',
      },
      {
        heading: 'Áreas não contínuas: um estabelecimento ou vários?',
        body: `Duas áreas não contíguas pertencentes ao mesmo produtor não formam automaticamente um único estabelecimento — e também não são automaticamente dois. Áreas não contínuas só formam um estabelecimento se cumprirem simultaneamente os critérios do manual, que consideram a organização da exploração como um todo. Produtor comum, sozinho, não basta; distância entre parcelas, sozinha, também não decide.

O mesmo cuidado vale para duas parcelas não contíguas, uma com sede e outra maior, em que o produtor afirma que formam um estabelecimento: aplica-se a regra oficial de sede e os critérios de continuidade/exploração, sem decidir apenas pela declaração do produtor ou pelo tamanho da parcela. E em exploração comunitária com áreas descontínuas e sem sede definida, aplicam-se os critérios específicos de exploração e localização, registrando a dúvida à supervisão quando necessário — sem unir automaticamente só porque a exploração é comunitária.`,
        keyPoints: [
          'Áreas descontínuas: um estabelecimento só se todos os critérios do manual forem atendidos.',
          'Mesmo produtor não basta; declaração do produtor não decide sozinha.',
          'Exploração comunitária não une áreas automaticamente.',
        ],
        callout: 'Pegadinha do CT17: transformar um indício em regra — "mesmo dono, logo um estabelecimento"; "parcelas separadas, logo vários"; "é comunitário, logo une tudo". A decisão é conjunta, pelos critérios.',
      },
      {
        heading: 'Propriedade, produtor e estabelecimento podem se separar',
        body: `Duas propriedades contíguas de pessoas diferentes, administradas em conjunto por uma cooperativa, ilustram a separação dos conceitos: contiguidade não determina estabelecimento único, a cooperativa não se torna automaticamente produtora de toda unidade, e a titularidade não obriga a uma unidade por matrícula. O que orienta a definição é o conjunto das regras sobre produtor, exploração e estabelecimento.

Na outra ponta, indústria com atividade agropecuária e confinamento mostram que a forma do empreendimento não apaga a exploração: apura-se a atividade produtiva existente e aplica-se o tratamento previsto, em vez de classificar o endereço inteiro pelo rótulo industrial ou pela estrutura física. Em todos os casos, o recenseador apura quem conduz a exploração, como ela se organiza e onde está a sede — os fatos que as regras usam.`,
        keyPoints: [
          'Contiguidade, administrador e matrícula não definem a unidade sozinhos.',
          'Indústria/confinamento: apurar a exploração, não classificar pelo rótulo.',
          'Fatos-chave: quem conduz, como se organiza, onde é a sede.',
        ],
      },
      {
        heading: 'Partilha, litígio, unidade nova e sem produção',
        body: `Partilha e litígio sobre a terra não suspendem o censo nem autorizam o recenseador a decidir quem é o dono: apura-se a exploração efetivamente conduzida e aplica-se a regra do manual para a situação, registrando o caso conforme o procedimento. A disputa jurídica é contexto; a unidade censitária se define pela exploração e pelos critérios, não pela sentença que ainda não saiu.

Unidade nova e unidade sem produção no período também têm tratamento próprio: não se inventa produção passada para a unidade que surgiu depois da referência, nem se apaga automaticamente a que existia e não produziu — aplica-se a referência temporal e o tratamento do instrumento para cada caso. Em situação especial, o erro mais caro é improvisar um desfecho "razoável" em vez de aplicar a regra prevista e, na dúvida, escalar ao ACS.`,
        keyPoints: [
          'Litígio/partilha: recenseador não decide propriedade; apura a exploração.',
          'Unidade nova/sem produção: tratamento próprio, sem inventar passado.',
          'Dúvida em situação especial: manual + supervisão, sem improviso.',
        ],
      },
      {
        heading: 'Como a Cesgranrio cobra o CT17',
        body: `É o tópico dos cenários compostos: parcelas em vários setores com sede, áreas descontínuas com mesmo produtor, exploração comunitária sem sede, propriedades contíguas com administração conjunta. A alternativa correta aplica a regra (sede/maior parte; critérios simultâneos) e evita duplicidade; as erradas escolhem um indício isolado — tamanho, declaração, contiguidade, município populoso, primeira entrevista.

Estratégia de leitura: identifique primeiro qual é a situação especial do enunciado, depois pergunte qual fato a regra usa (sede? maior parte? critérios de exploração?). Se a alternativa decide por fato que a regra não usa, elimine.`,
        keyPoints: [
          'Identifique a situação especial e o fato que a regra usa.',
          'Alternativa que decide por indício isolado está errada.',
        ],
      },
    ],
    glossary: [
      { term: 'Sede', definition: 'Local de referência do estabelecimento usado para sua localização territorial quando há áreas em mais de um setor.', example: 'Com terras em dois setores e sede em um deles, a unidade é localizada no setor da sede.' },
      { term: 'Áreas não contínuas (descontínuas)', definition: 'Parcelas separadas espacialmente que só formam um estabelecimento se cumprirem simultaneamente os critérios do manual.', example: 'Duas parcelas do mesmo produtor são analisadas pelos critérios de exploração, não só pelo dono comum.' },
      { term: 'Exploração comunitária', definition: 'Exploração conduzida coletivamente, cujo enquadramento e localização seguem critérios específicos.', example: 'Áreas comunitárias descontínuas sem sede são tratadas pelos critérios de exploração e localização.' },
      { term: 'Situação especial', definition: 'Caso previsto no manual que foge do desenho simples de propriedade, produtor, estabelecimento e setor.', example: 'Indústria com atividade agropecuária é apurada pela exploração existente, conforme a regra do caso.' },
    ],
    concreteExample: {
      title: 'Parcelas em três setores, sede em um deles',
      scenario: 'Uma unidade ocupa parcelas em três setores diferentes, com sede identificável em um deles, onde fica a administração da exploração. O produtor sugere registrar a unidade nos três setores "para cada equipe ficar com a sua parte", e um colega propõe usar o setor da parcela maior, já que é onde está a maior área plantada.',
      resolution: 'Passo 1 — identificar a situação especial: áreas em mais de um setor com sede identificável. Passo 2 — aplicar a regra da sede: a referência territorial é o setor da sede, com registro único da unidade, junto às demais orientações para áreas em setores distintos. Passo 3 — comunicar a informação necessária pela supervisão para que os outros setores não dupliquem o registro. O que NÃO fazer: contar a unidade integralmente em cada setor, escolher o setor pela maior parcela havendo sede, deixar o informante escolher o setor ou usar o setor do posto censitário.',
    },
    trap: 'Decidir situação especial por indício isolado: mesmo produtor, contiguidade, declaração do informante, tamanho da parcela ou exploração comunitária — em vez de aplicar sede/maior parte e os critérios simultâneos do manual.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-17-1', type: 'quiz',
        prompt: 'Um estabelecimento possui terras em dois setores e uma sede identificável. Segundo a regra do material, a referência territorial será:',
        options: [
          'O setor em que está localizada a sede.',
          'Os dois setores, contando a mesma unidade duas vezes.',
          'O setor do posto censitário.',
          'O setor com menor área.',
        ],
        correctIndex: 0,
        feedback: 'Com sede, localiza-se pelo setor da sede; sem sede, pela maior parte das terras. Contar nos dois gera duplicidade, e posto não define localização.',
      },
      {
        id: 'fix-ibge-rec-ct-17-2', type: 'quiz',
        prompt: 'Duas áreas não contíguas pertencem ao mesmo produtor. Qual conclusão é adequada?',
        options: [
          'Nunca podem integrar um mesmo estabelecimento.',
          'A reunião em um estabelecimento depende de todos os critérios do manual, não apenas do produtor comum.',
          'Devem ser contadas duas vezes por estarem separadas.',
          'Sempre formam um estabelecimento único.',
        ],
        correctIndex: 1,
        feedback: 'Áreas descontínuas exigem análise conjunta dos critérios de exploração e organização. Produtor comum não basta, separação física não decide sozinha e duplicar contagem é erro.',
      },
      {
        id: 'fix-ibge-rec-ct-17-3', type: 'quiz',
        prompt: 'Uma unidade ocupa terras em dois municípios, com sede em um deles e áreas descontínuas. Para evitar dupla contagem, a equipe deve:',
        options: [
          'Criar um estabelecimento para cada talhão, sem análise.',
          'Contar a mesma unidade integralmente em cada município.',
          'Aplicar as regras de localização pela sede e os critérios de continuidade/exploração do manual.',
          'Registrar sempre no município de maior população.',
        ],
        correctIndex: 2,
        feedback: 'Sede e critérios de exploração/continuidade definem unidade e localização. Contar em cada município duplica; população e talhão isolado não são critérios da regra.',
      },
      {
        id: 'fix-ibge-rec-ct-17-4', type: 'quiz',
        prompt: 'Duas propriedades contíguas pertencem a pessoas diferentes, mas são administradas em conjunto por uma cooperativa. Qual fator deve orientar a definição da unidade?',
        options: [
          'A titularidade, que sempre obriga a uma unidade por matrícula.',
          'A contiguidade, que sempre determina um estabelecimento único.',
          'A cooperativa, que automaticamente se torna produtora de toda unidade.',
          'As regras sobre produtor, exploração e estabelecimento, não apenas a contiguidade ou o administrador.',
        ],
        correctIndex: 3,
        feedback: 'Propriedade, produtor e estabelecimento não são sinônimos. Contiguidade, administrador e matrícula são indícios; a definição segue as regras de exploração do manual.',
      },
    ],
  },
  'ibge-rec-ct-18': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Sigilo estatístico: o que a lei garante',
        body: `As informações prestadas ao IBGE têm caráter sigiloso, destinam-se exclusivamente a fins estatísticos e não podem ser objeto de certidão nem servir de prova em processo administrativo, fiscal ou judicial — é a garantia da Lei nº 5.534/1968, a lei do sigilo estatístico. O recenseador deve manter o sigilo das informações individualizadas e proteger a confidencialidade dos dados, observando a legislação e as normas internas da operação.

Essa garantia não é detalhe jurídico distante: é ela que sustenta a entrevista. O produtor só declara produção, estrutura e condições reais porque sabe que a resposta individual não será divulgada nem usada contra ele. Quebrar o sigilo uma vez compromete a confiança de toda a comunidade na operação inteira.`,
        keyPoints: [
          'Lei nº 5.534/1968: informação ao IBGE é sigilosa e só para fins estatísticos.',
          'Não serve de certidão nem de prova em processo administrativo, fiscal ou judicial.',
          'Sigilo sustenta a confiança que torna a entrevista possível.',
        ],
      },
      {
        heading: 'Sigilo não é omissão: registrar tudo, divulgar nada individual',
        body: `Um mal-entendido perigoso é tratar sigilo como licença para não registrar: deixar campos em branco, substituir respostas por médias municipais ou omitir informações "para proteger o produtor". Sigilo não autoriza omitir informações necessárias ao censo; elas devem ser registradas fielmente no DMC e protegidas contra divulgação.

A fórmula é: coleta completa e fiel, divulgação apenas de forma agregada e estatística. Quem omite dado em nome do sigilo destrói a finalidade estatística; quem divulga dado individual em nome da "transparência" destrói a garantia legal. Os dois erros aparecem como distratores espelhados nas questões do tópico.`,
        keyPoints: [
          'Registrar fielmente tudo que o instrumento pede.',
          'Proteger contra divulgação individualizada.',
          'Omitir ou trocar resposta por média não é sigilo: é dado falso/ausente.',
        ],
        callout: 'Pegadinha do CT18: apresentar omissão como proteção ("para preservar o sigilo, não registro") ou divulgação como comprovação ("mostro o questionário para provar a visita"). Sigilo é registrar e guardar, não apagar nem expor.',
      },
      {
        heading: 'Condutas que violam o sigilo no dia a dia',
        body: `As violações típicas são concretas: divulgar respostas individualizadas para comprovar visita, compartilhar credenciais ou acesso com outro recenseador, enviar questionário por mensagem pessoal, comentar dados de um produtor com vizinhos ou com equipe de outro setor sem autorização, e usar nome de pessoa como ponto de referência do endereço. Cada uma expõe informação que deveria permanecer confidencial.

Também viola o espírito da regra prometer uso indevido ou ameaçar com uso indevido: dizer que o dado vai para fiscalização, crédito ou benefício — para obter resposta — apresenta como possível exatamente o uso que a lei veda. A conduta correta diante de pedido de terceiro para ver respostas é recusar a divulgação e manter a confidencialidade, conforme as normas da operação, sem negociar "só o nome" ou "só um dado".`,
        keyPoints: [
          'Não divulgar resposta individual, nem para comprovar visita.',
          'Não compartilhar credenciais nem enviar questionário por canal pessoal.',
          'Pedido de terceiro: recusar e manter confidencialidade, sem exceções negociadas.',
        ],
      },
      {
        heading: 'Sigilo e endereço: referência sem identificar pessoas',
        body: `O sigilo aparece até no preenchimento do endereço: não se identificam pessoas nos componentes do endereço, e o ponto de referência deve ser fixo, visível e útil para localizar o estabelecimento — ponte, caixa-d'água, entroncamento — sem incluir nome de produtor ou morador. É a mesma regra do CT12 vista pelo ângulo da proteção de dados.

Isso mostra que sigilo não é só "não contar o que ouviu": é desenhar cada registro para não expor quem respondeu. Endereço com nome de pessoa, anotação solta com dados identificados e conversa de posto sobre produtor específico são vazamentos práticos que o procedimento quer evitar.`,
        keyPoints: [
          'Componentes do endereço não identificam pessoas.',
          'Referência útil e impessoal localiza sem expor.',
          'Sigilo vale para registro, conversa e circulação interna sem autorização.',
        ],
      },
      {
        heading: 'Ética e sigilo: o comportamento esperado',
        body: `O material de ética do IBGE reforça que dignidade, decoro, zelo, eficácia e consciência dos princípios morais norteiam a atuação do servidor e do agente em campo. No contexto do censo, isso se traduz em tratar o informante com respeito, guardar o que foi confiado e não usar a posição de coletor para obter vantagem, curiosidade ou influência local.

Para a prova, o teste é comportamental: a alternativa protege a informação individualizada e mantém o registro fiel? Se ela expõe, negocia, omite ou usa o dado fora da finalidade estatística, está errada — ainda que venha disfarçada de ajuda, transparência ou praticidade.`,
        keyPoints: [
          'Ética em campo: respeito ao informante e guarda do dado confiado.',
          'Teste da questão: protege o individual e mantém o registro fiel?',
        ],
      },
    ],
    glossary: [
      { term: 'Sigilo estatístico', definition: 'Garantia legal de que as informações prestadas ao IBGE são sigilosas e destinadas exclusivamente a fins estatísticos (Lei nº 5.534/1968).', example: 'A resposta individual do produtor não é divulgada nem usada como prova em processo.' },
      { term: 'Informação individualizada', definition: 'Dado que identifica ou permite identificar a resposta de uma unidade ou pessoa específica.', example: 'Mostrar o questionário de um produtor a um terceiro divulga informação individualizada.' },
      { term: 'Confidencialidade', definition: 'Proteção dos dados coletados contra acesso, uso ou divulgação não autorizados.', example: 'Não compartilhar credenciais do DMC preserva a confidencialidade.' },
      { term: 'Finalidade estatística', definition: 'Uso dos dados apenas para produzir estatísticas, sem uso administrativo, fiscal ou judicial contra o informante.', example: 'Os resultados são divulgados de forma agregada, por município ou região.' },
    ],
    concreteExample: {
      title: 'O pedido para "só dar uma olhadinha" nas respostas do vizinho',
      scenario: 'Após uma entrevista, um morador influente da localidade pede ao recenseador para ver as respostas do vizinho, alegando que precisa conferir se ele declarou a área corretamente para uma disputa de limite. Oferece, em troca, indicar todos os acessos escondidos do setor.',
      resolution: 'Passo 1 — recusar a divulgação: as informações individualizadas são sigilosas, destinam-se exclusivamente a fins estatísticos e não servem de prova em disputa alguma. Passo 2 — manter a confidencialidade sem negociar exceções ("só o nome", "só a área") e sem confirmar nem negar conteúdo específico do questionário alheio. Passo 3 — seguir a coleta normalmente, registrando fielmente as informações no DMC e, se houver insistência ou pressão, comunicar a supervisão. O que NÃO fazer: mostrar o questionário, resumir respostas do vizinho, trocar dado por ajuda de acesso ou omitir informações do próprio registro em nome do sigilo.',
    },
    trap: 'Tratar sigilo como omissão (não registrar, trocar por média) ou como negociável (divulgar "só um pouco", mostrar para comprovar visita, usar nome de pessoa no endereço).',
    activities: [
      {
        id: 'fix-ibge-rec-ct-18-1', type: 'quiz',
        prompt: 'Durante a coleta, qual procedimento protege o sigilo das informações?',
        options: [
          'Preservar o sigilo e a confidencialidade, registrando fielmente as informações no DMC.',
          'Compartilhar credenciais com outro recenseador da equipe.',
          'Substituir as respostas por médias municipais.',
          'Divulgar respostas individualizadas para comprovar a visita.',
        ],
        correctIndex: 0,
        feedback: 'Sigilo é registrar fielmente e proteger contra divulgação. Expor resposta, compartilhar credencial e trocar dado por média violam a garantia ou falsificam o registro.',
      },
      {
        id: 'fix-ibge-rec-ct-18-2', type: 'quiz',
        prompt: 'Um recenseador é solicitado a mostrar respostas individualizadas a uma pessoa externa à operação. Qual conduta preserva o sigilo?',
        options: [
          'Compartilhar apenas o nome do produtor, sem os valores.',
          'Recusar a divulgação e manter a confidencialidade das informações, conforme as normas da operação.',
          'Divulgar se o pedido vier de alguém de outro setor da operação.',
          'Enviar o questionário por mensagem pessoal, que é mais discreto.',
        ],
        correctIndex: 1,
        feedback: 'Informação individualizada não se divulga, nem parcialmente, nem por canal pessoal, nem para outro setor sem autorização. A conduta é recusar e manter a confidencialidade.',
      },
      {
        id: 'fix-ibge-rec-ct-18-3', type: 'quiz',
        prompt: 'Como registrar um ponto de referência sem violar o sigilo estatístico?',
        options: [
          'Divulgar o questionário para a comunidade conferir o endereço.',
          'Usar o nome completo do produtor como ponto de referência.',
          'Usar referência fixa, visível e útil, sem identificar pessoas no endereço.',
          'Omitir todas as informações do endereço para preservar o sigilo.',
        ],
        correctIndex: 2,
        feedback: 'Referência impessoal e útil localiza sem expor. Nome de pessoa identifica; omitir tudo impede localizar; divulgar questionário quebra o sigilo.',
      },
      {
        id: 'fix-ibge-rec-ct-18-4', type: 'quiz',
        prompt: 'Um produtor pergunta se suas respostas poderão ser usadas como prova em uma disputa fiscal. Qual é a informação correta?',
        options: [
          'Sim, mas apenas os dados de área declarados.',
          'Depende de autorização verbal do próprio produtor no momento da entrevista.',
          'Sim, se a autoridade fiscal solicitar formalmente ao recenseador.',
          'Não: as informações têm caráter sigiloso, destinam-se exclusivamente a fins estatísticos e não servem de prova em processo administrativo, fiscal ou judicial.',
        ],
        correctIndex: 3,
        feedback: 'É a garantia da Lei nº 5.534/1968: sigilo e finalidade exclusivamente estatística, sem uso como certidão ou prova. Não há exceção por tipo de dado ou autorização verbal em campo.',
      },
    ],
  },
  'ibge-rec-ct-19': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Crítica e consistência: o questionário conferindo a si mesmo',
        body: `Crítica e consistência são os mecanismos que verificam se as respostas do questionário fazem sentido entre si e com os demais registros: conceitos, fluxos e regras de consistência, críticas automáticas e pendências apontadas pelo DMC. Se uma resposta contradiz outra, ou o endereço diverge da coordenada, o sistema sinaliza para que a divergência seja tratada — não para que seja escondida.

Entenda a crítica como aliada, não como obstáculo burocrático: ela detecta em campo, com o informante ainda acessível, erros que depois seriam impossíveis de corrigir sem nova visita. Ignorar a crítica para "agilizar a coleta" transfere o problema para uma etapa em que ele custa muito mais caro — ou vira dado errado publicado.`,
        keyPoints: [
          'Consistência: respostas coerentes entre si e com endereço/coordenada.',
          'Crítica automática do DMC sinaliza divergência para tratamento em campo.',
          'Ignorar crítica para ganhar tempo cria dado errado ou retrabalho.',
        ],
      },
      {
        heading: 'Fluxos do questionário: a ordem das perguntas também é regra',
        body: `O questionário tem fluxos: dependendo da resposta, certos itens são perguntados, pulados ou detalhados. Seguir o fluxo não é formalidade — é o que garante que cada unidade responda ao conjunto certo de perguntas e que os conceitos sejam aplicados na sequência prevista. Pular item por achar que "já sabe a resposta" ou forçar pergunta fora do fluxo quebra a padronização.

Quando o fluxo parece não comportar a situação real do informante, a saída não é improvisar um atalho no registro: registra-se conforme o instrumento e busca-se orientação do manual e da supervisão. A situação especial tem tratamento previsto; o atalho individual, não.`,
        keyPoints: [
          'Fluxo define o que perguntar, pular e detalhar conforme as respostas.',
          'Não pular item por presunção nem forçar pergunta fora do fluxo.',
          'Situação fora do fluxo aparente: instrumento, manual e supervisão.',
        ],
      },
      {
        heading: 'Diante da inconsistência: confirmar, não estimar',
        body: `Apontada uma inconsistência, o procedimento é confirmar a divergência com o informante e seguir as críticas, os fluxos e a orientação do sistema e da supervisão. Confirmar significa voltar à fonte: reler a pergunta, verificar se houve erro de compreensão ou de digitação e registrar a resposta correta declarada.

O que nunca se faz é substituir a resposta inconsistente por média do setor, estimativa do recenseador, informação de terceiro sem confirmação ou cópia da resposta de outro estabelecimento. Também não se apagam todas as respostas anteriores nem se altera endereço ou coordenada sem consultar o informante e verificar o terreno. Estimativa pode até fechar a tela do DMC, mas fecha com dado inventado.`,
        keyPoints: [
          'Inconsistência → confirmar com o informante e seguir sistema/supervisão.',
          'Proibido: média, estimativa, terceiro sem confirmação, cópia de outra unidade.',
          'Não apagar o questionário nem alterar registro sem verificação.',
        ],
        callout: 'Pegadinha do CT19: qualquer alternativa que "resolve" a pendência inventando número — média, estimativa, valor do vizinho — está errada, mesmo que destrave o DMC.',
      },
      {
        heading: 'Pendências: registrar e sanar pelo procedimento',
        body: `Nem toda pendência se resolve na hora: divergência entre endereço e coordenada, por exemplo, pode exigir confrontar mapa e descritivo, voltar ao local ou aguardar orientação. Nesses casos, registra-se a pendência e sana-se conforme o DMC e a supervisão, sem inventar dados para concluir antes da hora.

Registrar a pendência com precisão é parte do trabalho de qualidade: o que diverge, onde, o que já foi conferido e o que falta. Pendência bem registrada pode ser resolvida pela cadeia operacional; pendência escondida vira inconsistência silenciosa no banco de dados. Concluir o setor com pendência tratada pelo procedimento é diferente de concluir fingindo que ela não existe.`,
        keyPoints: [
          'Pendência se registra com precisão e se sana pelo procedimento.',
          'Endereço × coordenada divergentes: confrontar mapa/descritivo e escalar.',
          'Esconder pendência é pior que registrá-la.',
        ],
      },
      {
        heading: 'Consistência começa antes da crítica: conceito certo na pergunta',
        body: `Muitas inconsistências nascem de conceito aplicado errado na abordagem: perguntar sobre o ano errado, confundir endereço com estabelecimento, classificar pela aparência. A crítica automática pega parte desses erros, mas não todos — por isso dominar os tópicos anteriores é também dominar consistência. Quem aplica data/período, critérios e instrumentos corretamente gera menos pendência.

Para a prova, o CT19 fecha o ciclo dos 19 tópicos: a alternativa correta sempre combina confirmar com o informante, seguir crítica/fluxo/sistema e acionar a supervisão; as erradas estimam, ignoram, apagam, copiam ou alteram limite para resolver divergência. Reconheceu o verbo inventar, elimine.`,
        keyPoints: [
          'Crítica pega parte dos erros; conceito certo evita a maioria.',
          'Correta: confirmar + seguir sistema + supervisão. Errada: estimar/ignorar/apagar/copiar.',
        ],
      },
    ],
    glossary: [
      { term: 'Crítica automática', definition: 'Verificação do sistema que aponta inconsistência entre respostas ou registros para tratamento em campo.', example: 'O DMC critica a divergência entre endereço e coordenada registrada.' },
      { term: 'Consistência', definition: 'Coerência entre as respostas do questionário e os demais registros da unidade.', example: 'Área, atividade e finalidade declaradas devem ser compatíveis entre si.' },
      { term: 'Fluxo do questionário', definition: 'Sequência prevista de perguntas, saltos e detalhamentos conforme as respostas dadas.', example: 'Quem não mantém determinada atividade não responde ao detalhamento dela.' },
      { term: 'Pendência', definition: 'Divergência ou incompletude registrada que aguarda tratamento conforme o procedimento e a supervisão.', example: 'A pendência de coordenada é registrada e sanada após conferência no local.' },
    ],
    concreteExample: {
      title: 'A crítica entre endereço e coordenada no fim do dia',
      scenario: 'Ao concluir uma entrevista, o DMC aponta crítica de consistência: a coordenada registrada cai longe do endereço informado e fora do setor esperado. É fim de dia, o informante já se despediu e o recenseador cogita substituir a coordenada pela média das unidades vizinhas para liberar o questionário.',
      resolution: 'Passo 1 — não inventar: média de vizinhos, estimativa ou cópia de outra unidade são proibidas como solução de consistência. Passo 2 — registrar a pendência com precisão e confrontar mapa, descritivo e endereço para entender a divergência; confirmar com o informante o que for necessário, voltando ao local se preciso para capturar o ponto de acesso correto. Passo 3 — sanar a pendência conforme o DMC e a orientação da supervisão antes de concluir. O que NÃO fazer: ignorar a crítica para agilizar, apagar as respostas, alterar o endereço sem consultar o informante ou mudar o limite do setor para a coordenada "caber".',
    },
    trap: 'Resolver inconsistência inventando dado — média, estimativa, informação de terceiro ou cópia de outra unidade — ou ignorar/apagar a crítica para concluir mais rápido.',
    activities: [
      {
        id: 'fix-ibge-rec-ct-19-1', type: 'quiz',
        prompt: 'O DMC aponta inconsistência entre uma resposta e outra informação do questionário. Qual conduta está correta?',
        options: [
          'Confirmar a divergência com o informante e seguir as críticas, fluxos e orientação da supervisão.',
          'Apagar todas as respostas anteriores e recomeçar sem registrar o ocorrido.',
          'Corrigir a resposta por estimativa do recenseador.',
          'Ignorar a inconsistência para agilizar a coleta.',
        ],
        correctIndex: 0,
        feedback: 'Consistência se trata confirmando com a fonte e seguindo sistema e supervisão. Estimar inventa dado, ignorar esconde o erro e apagar destrói o registro.',
      },
      {
        id: 'fix-ibge-rec-ct-19-2', type: 'quiz',
        prompt: 'Como tratar uma pendência de consistência sem inventar informações?',
        options: [
          'Usar informação de terceiro sem confirmação do informante.',
          'Registrar a pendência e saná-la conforme o DMC e a supervisão.',
          'Alterar o limite do setor para resolver a divergência.',
          'Preencher com uma média do setor para fechar o questionário.',
        ],
        correctIndex: 1,
        feedback: 'Pendência se registra e se sana pelo procedimento. Média e terceiro sem confirmação inventam dado; limite de setor não se altera para acomodar divergência.',
      },
      {
        id: 'fix-ibge-rec-ct-19-3', type: 'quiz',
        prompt: 'O DMC apresenta crítica automática entre endereço e coordenada de uma unidade. Qual procedimento evita alterar dados sem verificação?',
        options: [
          'Substituir a coordenada por uma média das unidades próximas.',
          'Alterar o endereço sem consultar o informante.',
          'Registrar a pendência, confirmar as informações e seguir a orientação do sistema e da supervisão.',
          'Copiar a coordenada de outro estabelecimento do setor.',
        ],
        correctIndex: 2,
        feedback: 'Endereço e coordenada divergentes se conferem no terreno e com o informante, com registro da pendência. Média, alteração sem consulta e cópia são formas de inventar o dado.',
      },
      {
        id: 'fix-ibge-rec-ct-19-4', type: 'quiz',
        prompt: 'Durante a entrevista, o fluxo do questionário pula um detalhamento em razão da resposta anterior do informante. O recenseador deve:',
        options: [
          'Preencher os itens pulados com valores estimados.',
          'Encerrar a entrevista, pois o fluxo indica erro do sistema.',
          'Forçar as perguntas puladas, pois mais informação é sempre melhor.',
          'Seguir o fluxo previsto, que define o que perguntar conforme as respostas e os conceitos.',
        ],
        correctIndex: 3,
        feedback: 'Fluxo é regra do instrumento: ele garante o conjunto certo de perguntas para cada situação. Forçar itens, estimar valores ou encerrar a entrevista quebra a padronização.',
      },
    ],
  },
};
