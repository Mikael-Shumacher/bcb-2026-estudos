import { Question } from '../types';

/**
 * Questões DIFÍCEIS autorais estilo Cesgranrio — Conhecimentos Técnicos
 * CT1–CT7 do IBGE Recenseador (12º Censo Agro 2027): 3 por tópico, com
 * 1 extra em CT2 e 1 extra em CT6 (23 no total). Cenários de campo com
 * decisão entre alternativas próximas; conteúdo fiel ao programa
 * (ibgeRecenseadorProgram.ts) e ao aprofundamento (ibgeDeepTecnicos.ts),
 * sem números ou regras oficiais além dos que constam do repositório.
 * examInfo.contestId = 'ibge-apm-2026' impede vazamento para outros
 * concursos.
 */

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const CT1 = 'O IBGE e a produção de informações';
const CT2 = 'Objetivo, abrangência e referência do 12º Censo Agro';
const CT3 = 'Estrutura censitária e funções de campo';
const CT4 = 'Setor, área de trabalho e posto censitário';
const CT5 = 'Instrumentos: mapa, descritivo, MME, DMC e manual';
const CT6 = 'Lista prévia e atualização de endereços';
const CT7 = 'Navegação, legenda, escala e imagem de satélite';

const SEEDS: Seed[] = [
  // ---------------- CT1 — O IBGE e a produção de informações ----------------
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'Dois municípios vizinhos serão comparados pelos resultados do Censo Agro. No primeiro, a equipe registrou também as pequenas unidades voltadas à alimentação da família; no segundo, um recenseador deixou essas unidades de fora por julgá-las "sem importância econômica". Para restabelecer a comparabilidade, a conduta adequada é:',
    correct: 'Comunicar a divergência à supervisão e aplicar o mesmo critério de enquadramento nos dois municípios, apurando as unidades que foram indevidamente omitidas.',
    distractors: [
      'Excluir também do primeiro município as unidades de subsistência, de modo que os dois resultados fiquem calculados sobre a mesma base.',
      'Estimar a produção omitida no segundo município pela média observada no primeiro e acrescentar esse valor ao resultado.',
      'Manter os dois levantamentos como estão e apenas acrescentar uma nota explicando que os critérios locais foram diferentes.',
      'Aceitar a diferença, porque cada município tem realidade própria e o censo deve retratar o critério adotado por cada equipe.',
    ],
    explanation: 'Passo a passo: (1) o censo cobre o universo definido pelos critérios, que incluem produção para subsistência; omiti-la é omissão, não "limpeza" do dado. (2) Comparabilidade exige conceito padronizado aplicado por todas as equipes. A pegadinha mais forte é excluir dos dois lados para "igualar a base": isso iguala o erro, mas continua fora do universo investigado. Estimar pela média do vizinho inventa dado, e a nota de rodapé não corrige cobertura desigual. O caminho é escalar a divergência e apurar o que faltou pelo critério comum.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'Encerrada a coleta de um setor, uma autoridade local pede ao recenseador a relação nominal dos produtores entrevistados, com endereço e tipo de produção, para convidá-los a uma feira municipal. O recenseador deve:',
    correct: 'Não fornecer a relação individualizada, pois as informações coletadas são sigilosas e de finalidade estatística, podendo ser divulgadas apenas de forma agregada.',
    distractors: [
      'Fornecer apenas nomes e endereços, sem os dados de produção, já que a finalidade do pedido é apenas fazer convites.',
      'Fornecer a relação completa, porque a coleta do setor já terminou e o sigilo só vale durante a entrevista.',
      'Fornecer a relação somente dos maiores produtores, cujas atividades já são conhecidas publicamente no município.',
      'Fornecer a relação desde que o supervisor autorize verbalmente, pois a autorização interna afasta o sigilo estatístico.',
    ],
    explanation: 'O dado censitário individualizado é sigiloso e serve exclusivamente a fins estatísticos; a divulgação é agregada, sem identificar o produtor. A pegadinha atrai porque o pedido parece inofensivo (um convite para feira) e porque as alternativas oferecem "meio-termos": só nomes, só os grandes, só depois da coleta ou com aval do supervisor. Nenhum deles muda a natureza da informação: nome + endereço + produção identifica a unidade e expõe o que foi declarado sob garantia de sigilo. A resposta correta recusa a lista e aponta a via legítima, o resultado agregado.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'Em um trecho do setor há uma grande propriedade e várias unidades pequenas de subsistência. Para ganhar tempo, um colega propõe entrevistar a grande propriedade e uma única unidade pequena "representativa", estimando as demais por proporção. Essa proposta deve ser recusada porque:',
    correct: 'O Censo Agro é investigação censitária do universo definido pelos critérios: cada unidade que os atende deve ser apurada, e não estimada a partir de outra.',
    distractors: [
      'A unidade pequena escolhida deveria ser sorteada formalmente, e não indicada pelo recenseador, para a estimativa ser válida.',
      'A estimativa por proporção só é permitida quando as unidades pequenas vendem parte da produção ao mercado local.',
      'O problema é apenas o tamanho da propriedade grande, que deveria ser dividida em partes proporcionais às unidades pequenas.',
      'Unidades de subsistência só podem ser estimadas depois que todas as propriedades comerciais do setor forem entrevistadas.',
    ],
    explanation: 'A proposta importa a lógica da pesquisa amostral para dentro de um censo. Na amostral, observa-se uma parcela e estima-se o todo; no Censo Agro, busca-se recensear todas as unidades do universo delimitado pelos critérios, sem omissão nem duplicidade. A pegadinha atrai porque "representativa" e "proporção" soam tecnicamente rigorosas, e os distratores discutem como aperfeiçoar a estimativa (sorteio, venda parcial, ordem das entrevistas). O erro está na premissa: nenhuma dessas condições autoriza deixar unidade do universo sem apuração própria.',
  },

  // ---------------- CT2 — Objetivo, abrangência e referência ----------------
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Um produtor mantinha um rebanho em 31 de dezembro de 2026, mas vendeu todos os animais em janeiro de 2027, antes da visita do recenseador. Na entrevista, ele pede que a condição do estabelecimento seja registrada como "sem animais", pois é a situação atual. O recenseador deve:',
    correct: 'Registrar a condição existente em 31/12/2026 nos itens que usam a data de referência, sem substituí-la pela situação do dia da entrevista.',
    distractors: [
      'Registrar "sem animais", porque a coleta ocorre em 2027 e deve retratar a realidade encontrada na visita.',
      'Registrar metade do rebanho, como média entre a situação de dezembro de 2026 e a situação atual.',
      'Excluir o estabelecimento do levantamento, pois na data da coleta ele já não tinha animais.',
      'Registrar o rebanho duas vezes: uma como condição de 2026 e outra como condição de 2027.',
    ],
    explanation: 'Separe os três tempos: coleta em 2027, período de referência de 01/01 a 31/12/2026 e data de referência em 31/12/2026. A condição pedida é a "foto" de 31/12/2026, quando o rebanho ainda existia; a venda de janeiro de 2027 é posterior à referência e não apaga aquela condição. A pegadinha atrai porque a situação atual é a visível no campo e o informante a apresenta como "a verdade de hoje". Média entre os dois momentos e dupla contagem inventam dado, e excluir a unidade confunde a data da entrevista com a referência da pergunta.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Uma cultura foi plantada em dezembro de 2026 e colhida em fevereiro de 2027. O produtor quer que a colheita seja lançada como produção do período investigado, argumentando que o plantio ocorreu ainda em 2026. A conduta correta é:',
    correct: 'Não antecipar para o período de referência um fato ocorrido em 2027, registrando cada informação conforme a referência própria do item perguntado.',
    distractors: [
      'Lançar a colheita no período de referência, porque o ciclo da cultura começou dentro do ano de 2026.',
      'Lançar metade da colheita em 2026 e metade em 2027, dividindo o ciclo entre os dois anos.',
      'Excluir qualquer registro da cultura, já que plantio e colheita caíram em anos diferentes.',
      'Registrar a colheita como se tivesse ocorrido em dezembro de 2026, para fechar o ciclo no mesmo ano.',
    ],
    explanation: 'O período de referência é o ano de 2026 (01/01 a 31/12/2026) e a data de referência é 31/12/2026; a entrevista, em 2027, não desloca esses marcos. A colheita de fevereiro de 2027 é fato posterior ao período, ainda que o plantio tenha sido em 2026: cada item segue sua referência, e o que existia em 31/12/2026 é tratado conforme o instrumento, sem transformar colheita futura em produção do ano investigado. A pegadinha atrai pela ideia de "ciclo único" da cultura, que sugere lançar tudo junto, dividir ao meio ou adiantar a data — três formas de inventar um fato que, em 2026, ainda não tinha acontecido.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Em uma mesma unidade há criação de peixes em tanques e plantio de árvores para exploração florestal, sem lavoura nem pecuária. O responsável afirma que o Censo Agro é "só para fazenda com plantação e gado" e se oferece para responder apenas se houver perguntas sobre agricultura. O recenseador deve:',
    correct: 'Explicar que o levantamento investiga estabelecimentos agropecuários, florestais e aquícolas, apurando a unidade pelos critérios de recenseabilidade.',
    distractors: [
      'Aceitar a recusa parcial e registrar somente a atividade que o responsável considerar principal.',
      'Registrar apenas a criação de peixes, porque exploração florestal pertence a outro levantamento.',
      'Registrar apenas o plantio de árvores, porque aquicultura só entra quando há venda para frigorífico.',
      'Encerrar a visita sem registro, pois sem lavoura ou pecuária não há o que investigar na unidade.',
    ],
    explanation: 'A abrangência temática do 12º Censo Agro é um trio: estabelecimentos agropecuários, florestais e aquícolas. Reduzir o censo a "plantação e gado" é o erro que o cenário induz, reforçado pela convicção do informante. Os distratores aceitam metade da recusa — só a atividade principal, só os peixes, só as árvores — ou desistem da unidade, e todos encolhem o universo investigado. O correto é esclarecer a abrangência e apurar a unidade pelos critérios, registrando as atividades que o instrumento prevê, sem deixar o informante redesenhar o objeto do censo.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Um estabelecimento iniciou suas atividades em novembro de 2026 e existia em 31 de dezembro de 2026. O produtor sugere duas soluções: ou excluir a unidade, porque ela não funcionou o ano inteiro, ou multiplicar a produção dos dois meses para estimar um ano completo. O recenseador deve:',
    correct: 'Manter a unidade e registrar os fatos reais ocorridos no período de referência, sem excluir pelo funcionamento parcial nem anualizar a produção.',
    distractors: [
      'Excluir a unidade, porque só entra no período de referência quem produziu de janeiro a dezembro de 2026.',
      'Anualizar a produção, multiplicando o resultado dos dois meses até completar doze meses equivalentes.',
      'Registrar a produção como se o estabelecimento tivesse funcionado desde janeiro de 2026.',
      'Transferir o registro para 2027, primeiro ano completo de funcionamento da unidade.',
    ],
    explanation: 'O período de referência (2026) é o intervalo sobre o qual se pergunta o que aconteceu; funcionar só parte dele não exclui a unidade, que inclusive existia na data de referência, 31/12/2026. Registra-se o que de fato ocorreu em novembro e dezembro. A pegadinha atrai porque as duas sugestões do produtor parecem "justas": excluir quem não completou o ano ou compensar com uma conta de anualização. Ambas distorcem o retrato — uma gera omissão, a outra inventa dez meses de produção. Transferir para 2027 troca a referência, e fingir funcionamento desde janeiro fabrica passado.',
  },

  // ---------------- CT3 — Estrutura censitária e funções de campo ----------------
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'Durante uma visita, o DMC apresenta falha de sincronização e, ao mesmo tempo, surge dúvida sobre como classificar a atividade encontrada na unidade. Para tratar os dois problemas, o recenseador deve:',
    correct: 'Registrar a falha e buscar o apoio de tecnologia para o equipamento, e resolver a dúvida de classificação pelo manual e, persistindo, com o ACS.',
    distractors: [
      'Pedir ao apoio de tecnologia que defina a classificação da atividade, já que ele acompanha o sistema de coleta.',
      'Pedir ao ACS que conserte a sincronização do DMC e deixar a classificação para o critério do informante.',
      'Suspender a entrevista e só retornar quando o equipamento estiver perfeito, sem registrar a ocorrência.',
      'Classificar a atividade pelo bom senso e descartar o registro feito no DMC com falha.',
    ],
    explanation: 'Cada problema tem seu canal: o ACI apoia a tecnologia (equipamentos e sistemas), enquanto dúvida de conceito se resolve pelo manual e pela supervisão direta do ACS. A pegadinha mistura os dois canais — quem mexe no sistema não define conceito, e o supervisor não é o técnico do equipamento — e ainda oferece saídas aparentemente prudentes, como suspender tudo ou confiar no bom senso. Registrar a ocorrência preserva o trabalho já feito; descartar o registro ou delegar a classificação ao informante quebra padronização e pode gerar omissão.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'O acompanhamento de produtividade da equipe está atrasado e é sugerido ao recenseador que pule os acessos mais distantes do seu setor, registrando-os como não localizados, para fechar a meta da semana. O ACS, porém, orientou o percurso completo da área. O recenseador deve:',
    correct: 'Cumprir a orientação de percorrer o setor e comunicar o conflito pela cadeia de supervisão, sem registrar como não localizado o que não foi verificado.',
    distractors: [
      'Seguir a sugestão de pular os acessos distantes, porque a produtividade é o indicador que mede a qualidade da coleta.',
      'Percorrer apenas metade dos acessos distantes, equilibrando a meta de produtividade com a orientação do ACS.',
      'Registrar os acessos distantes como não localizados e visitá-los somente se sobrar tempo na semana seguinte.',
      'Transferir os acessos distantes ao recenseador do setor vizinho, sem comunicar a supervisão.',
    ],
    explanation: 'Produtividade se acompanha (função do ACR), mas não autoriza omitir cobertura: registrar como não localizado um acesso que nem foi verificado fabrica uma situação e gera omissão. A supervisão direta do recenseador é o ACS, e divergência entre cobrança de meta e orientação de coleta se comunica pela cadeia, não se resolve no atalho. A pegadinha atrai porque a meta é concreta e o prazo aperta; as alternativas de "meio-termo" — pular metade, deixar para depois, empurrar ao vizinho — continuam descumprindo o percurso completo que garante a cobertura do setor.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'O monitoramento de qualidade aponta inconsistências repetidas nos registros de um recenseador. Para "limpar" as pendências rapidamente, ele pensa em corrigir as respostas antigas de memória, ajustando os valores ao que considera mais provável. A conduta adequada é:',
    correct: 'Não alterar respostas por estimativa própria: seguir a orientação da supervisão e do monitoramento, confrontando ou verificando as informações conforme o procedimento.',
    distractors: [
      'Corrigir os valores pela média dos demais registros do setor, eliminando as inconsistências apontadas.',
      'Apagar os registros inconsistentes e recadastrar as unidades como se fossem novas.',
      'Pedir a vizinhos das unidades que confirmem os valores, substituindo as respostas originais.',
      'Ignorar o apontamento, porque o monitoramento de qualidade apenas observa e não gera providência em campo.',
    ],
    explanation: 'CNQ/CEQ monitoram a qualidade justamente para que inconsistências sejam tratadas pelo procedimento, não maquiadas. Corrigir de memória, pela média ou pela palavra do vizinho substitui a declaração do informante por estimativa de terceiros e destrói a fidelidade do dado; apagar e recadastrar gera duplicidade e apaga o histórico. A pegadinha atrai porque "limpar a pendência" parece eficiência e porque o monitoramento pode soar como instância distante, sem efeito prático. O correto é tratar cada inconsistência com verificação e orientação da supervisão, preservando o que foi declarado.',
  },

  // ---------------- CT4 — Setor, área de trabalho e posto censitário ----------------
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'A área de trabalho da equipe reúne três municípios. Uma recenseadora concluiu o percurso do seu setor e percebe que um colega, em outro município da mesma área, está muito atrasado. Para ajudar, ela deve:',
    correct: 'Oferecer ajuda pela cadeia de supervisão, coletando em outro setor somente se houver reorganização operacional orientada pelo ACS.',
    distractors: [
      'Entrar no setor do colega e coletar as unidades restantes, já que os dois municípios pertencem à mesma área de trabalho.',
      'Assumir metade do setor do colega e registrar as unidades no seu próprio setor, para não perder tempo com formalidades.',
      'Aguardar no posto censitário até o colega terminar, pois ajudar em outro município é proibido em qualquer hipótese.',
      'Coletar apenas as unidades próximas à divisa entre os municípios, onde a atribuição de setor é menos importante.',
    ],
    explanation: 'Área de trabalho organiza a operação sobre um ou mais municípios, mas quem delimita a coleta de cada recenseador é o setor que lhe foi atribuído. Estar na mesma área não autoriza invadir o setor do colega: coleta duplicada ou registrada no setor errado compromete a cobertura dos dois lados. A pegadinha atrai pelo espírito de equipe e pela ideia de que a área comum torna os setores intercambiáveis. Ajuda é possível, mas como reorganização decidida pela supervisão; e o extremo oposto — proibição absoluta de ajudar — também está errado.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'A sede de um estabelecimento está dentro do setor A, mas o único portão de acesso fica em uma estrada que passa pelo setor B. O recenseador do setor B argumenta que a unidade é dele, pois é pelo seu território que se entra. A atribuição correta:',
    correct: 'Segue a localização da unidade no recorte territorial, conferida em mapa e descritivo, e qualquer dúvida de limite deve ser levada ao ACS.',
    distractors: [
      'Segue o portão de acesso, porque é o ponto onde o recenseador efetivamente chega à unidade.',
      'Segue a estrada de acesso, de modo que a unidade pertence ao setor por onde passa a via principal.',
      'Pode ser definida por acordo entre os dois recenseadores, conforme a conveniência de percurso de cada um.',
      'Deve ser duplicada nos dois setores, garantindo que a unidade não fique fora do levantamento.',
    ],
    explanation: 'O setor é um recorte territorial: a atribuição decorre de onde a unidade está localizada nesse recorte, delimitado por mapa e descritivo, e não do caminho usado para alcançá-la. A pegadinha atrai porque, na prática, o portão e a estrada são o que o recenseador do setor B enxerga primeiro, e o acordo entre colegas parece resolver sem burocracia. Mas conveniência de percurso não redesenha limite, e registrar nos dois lados é duplicidade. Persistindo dúvida concreta sobre o limite, a decisão sobe ao ACS com os instrumentos em mãos.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'No meio da operação, o posto censitário é transferido para um prédio maior, em outro bairro. Um recenseador conclui que os setores ao redor do endereço antigo devem ser redistribuídos em torno do novo posto, para equilibrar as distâncias. Essa conclusão está errada porque:',
    correct: 'O posto é base temporária de apoio e gerenciamento; sua mudança de endereço não altera os limites dos setores nem redistribui a área de coleta.',
    distractors: [
      'A redistribuição só poderia ocorrer se o novo posto ficasse fora da área de trabalho da equipe.',
      'Os setores só mudam quando o posto é transferido para outro município, e não para outro bairro.',
      'O equilíbrio de distâncias deve ser calculado a partir da residência de cada recenseador, e não do posto.',
      'A mudança do posto suspende a coleta até que todos os mapas sejam redesenhados em torno do novo endereço.',
    ],
    explanation: 'Posto censitário apoia e gerencia a equipe; quem define onde cada um coleta é o setor, com seu recorte oficial em mapa e descritivo. Trocar o prédio do apoio não desloca perímetro nenhum. A pegadinha atrai porque a distância até a base influencia o dia a dia e parece natural "rebalancear" os setores em torno dela — e os distratores aceitam a redistribuição mudando só a condição (outro município, fora da área, residência do recenseador). Nenhuma dessas condições transforma o posto em limite territorial, nem a mudança suspende a coleta.',
  },

  // ---------------- CT5 — Instrumentos: mapa, descritivo, MME, DMC e manual ----------------
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Um informante que já trabalhou em censo anterior afirma que, "na época dele", certa situação era tratada de outro jeito, e o recenseador fica em dúvida porque sua memória do treinamento também não é clara. Para decidir o procedimento, ele deve recorrer:',
    correct: 'Ao manual vigente da operação e, persistindo dúvida de aplicação ao caso concreto, à orientação do ACS.',
    distractors: [
      'À experiência do informante, que conhece a prática de campo melhor do que o texto do manual.',
      'Ao bom senso, escolhendo o tratamento que parecer mais razoável para aquela unidade específica.',
      'À lista de endereços do DMC, que indica como situações semelhantes foram tratadas antes.',
      'Ao Mapa Municipal Estatístico, que mostra como os setores vizinhos resolveram casos parecidos.',
    ],
    explanation: 'Conceitos e procedimentos moram no manual da operação atual; memória de treinamento e experiência de censo anterior não substituem a regra vigente, e caso concreto duvidoso se leva ao ACS. A pegadinha atrai porque o informante fala com autoridade de quem "já fez" e porque bom senso parece virtude suficiente em campo. Mas cada equipe decidindo pelo próprio critério destrói a padronização. Lista do DMC e MME têm outras funções — endereços conhecidos e visão municipal de setores e acessos — e não definem procedimento de classificação.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Ao planejar a rota, o recenseador percebe que um caminho interno, desenhado no mapa do seu setor e mencionado no descritivo, não aparece no Mapa Municipal Estatístico. Ele pensa em descartar esse caminho e as unidades ao longo dele, já que "não constam do mapa do município". A decisão correta é:',
    correct: 'Manter o caminho no planejamento, cruzando mapa do setor, descritivo e verificação em campo, pois o MME dá a visão municipal e não decide o detalhe do setor.',
    distractors: [
      'Descartar o caminho, porque o MME é o mapa oficial do município e prevalece sobre o mapa do setor.',
      'Coletar as unidades do caminho apenas se elas constarem da lista prévia carregada no DMC.',
      'Transferir as unidades do caminho ao setor vizinho, cujo mapa talvez represente melhor a área.',
      'Aguardar uma nova edição do MME antes de percorrer qualquer trecho que ele não represente.',
    ],
    explanation: 'Os instrumentos são complementares: o MME mostra setores e acessos no contexto do município (visão ampla), enquanto mapa do setor e descritivo detalham o recorte e o perímetro. Ausência no MME não prova inexistência de caminho nem de unidade. A pegadinha atrai porque "mapa do município" soa mais oficial e abrangente que o mapa do setor, invertendo a relação entre visão ampla e detalhe. Condicionar a coleta à lista prévia ou empurrar as unidades ao vizinho gera omissão; o correto é cruzar os instrumentos e verificar em campo.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Em um trecho sem sinal, a camada de imagem do DMC não carrega, embora o questionário e a lista de endereços estejam acessíveis no aparelho. O recenseador dispõe ainda do mapa do setor, do descritivo e do MME. Diante da falha, ele deve:',
    correct: 'Prosseguir com os instrumentos disponíveis, registrando a ocorrência e comunicando a supervisão e o apoio de tecnologia conforme o procedimento.',
    distractors: [
      'Suspender todo o percurso e retornar ao posto até que a imagem volte a carregar no aparelho.',
      'Coletar somente os endereços da lista prévia, já que sem a imagem é impossível encontrar unidades novas.',
      'Presumir que os acessos não exibidos na tela não existem e encerrar o trecho como coberto.',
      'Substituir mapa, descritivo e MME pela posição do GPS, que dispensa qualquer conferência em campo.',
    ],
    explanation: 'Falha de camada, sinal ou equipamento não prova inexistência de acesso ou de estabelecimento, e nenhum instrumento isolado é indispensável a ponto de paralisar a cobertura: mapa do setor, descritivo e MME continuam orientando limites, perímetro e acessos, enquanto lista e questionário seguem no DMC. A pegadinha atrai porque a tela incompleta passa sensação de trabalho inviável ou, no polo oposto, de que só existe o que a tela mostra. Suspender tudo atrasa sem necessidade, coletar só a lista gera omissão de unidades novas e confiar só no GPS abandona a conferência humana. Registra-se a falha, comunica-se quem apoia a tecnologia e a supervisão, e o percurso continua com o que está disponível.',
  },

  // ---------------- CT6 — Lista prévia e atualização de endereços ----------------
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'A lista prévia traz dois endereços distintos em uma mesma estrada. Em campo, o recenseador constata que se trata de um único estabelecimento, com duas entradas para a mesma área de produção. A conduta adequada é:',
    correct: 'Verificar a situação em campo e tratar os registros conforme o protocolo, evitando entrevistar a mesma unidade duas vezes ou excluir um endereço sem apuração.',
    distractors: [
      'Aplicar dois questionários, um para cada endereço da lista, e deixar a duplicidade para ser resolvida na apuração.',
      'Excluir imediatamente o segundo endereço, pois a constatação visual de uma só área já resolve a atualização.',
      'Entrevistar a unidade uma vez e copiar as respostas para o segundo endereço, mantendo a contagem da lista.',
      'Ignorar os dois endereços até que a lista prévia seja corrigida pela equipe do posto censitário.',
    ],
    explanation: 'A lista prévia reúne unidades conhecidas de censos anteriores e registros administrativos, e a atualização em campo confirma o que existe, inclui o novo e trata o não localizado pelo protocolo. Dois endereços para uma só unidade são risco clássico de duplicidade: dois questionários, ou cópia de respostas, contam a mesma produção duas vezes. A pegadinha oposta — excluir na hora, só pela impressão visual — pula a apuração e o registro previstos. Ignorar os dois gera omissão. O correto é verificar e aplicar o tratamento do protocolo à situação real encontrada.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Um endereço da lista prévia, que constava como unidade produtiva, hoje abriga apenas uma oficina mecânica, sem qualquer atividade agropecuária, florestal ou aquícola. O dono insiste em responder ao questionário "porque o endereço está na lista do IBGE". O recenseador deve:',
    correct: 'Apurar a situação encontrada e registrar o endereço conforme o procedimento, sem forçar uma entrevista agropecuária onde não há atividade investigada.',
    distractors: [
      'Aplicar o questionário completo, pois endereço listado tem direito garantido de ser recenseado como estabelecimento.',
      'Registrar a oficina como estabelecimento agropecuário, já que ela ocupa o lugar de uma antiga unidade produtiva.',
      'Excluir o endereço da atualização sem qualquer registro, porque ele não interessa mais ao levantamento.',
      'Substituir esse endereço por outra unidade produtiva próxima, mantendo o total de entrevistas do setor.',
    ],
    explanation: 'Endereço na lista não é sinônimo de estabelecimento recenseável: a lista traz unidades conhecidas, e o enquadramento depende da atividade apurada em campo. Oficina sem produção investigada não vira unidade agropecuária por ocupar o lugar de uma antiga, nem a insistência do dono cria recenseabilidade. A pegadinha atrai porque "estar na lista" parece um direito adquirido e porque excluir sem registro ou trocar por outra unidade parecem formas rápidas de fechar a conta — mas uma apaga a atualização e a outra fabrica cobertura. Registra-se a situação real pelo procedimento.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Um morador informa ao recenseador que, atrás de uma área de mata do setor, existe uma unidade produtiva que não consta da lista prévia e cujo acesso não é visível da estrada. Diante dessa indicação, o recenseador deve:',
    correct: 'Usar a indicação como pista para verificar a unidade em campo, incluindo-a conforme o protocolo somente após a constatação e a apuração devidas.',
    distractors: [
      'Incluir a unidade de imediato, preenchendo o registro com as informações fornecidas pelo morador.',
      'Ignorar a indicação, porque unidade fora da lista prévia não pode ser incorporada à coleta do setor.',
      'Marcar a unidade como entrevistada, já que o morador conhece a produção do local.',
      'Pedir ao morador que conduza a entrevista com o produtor e traga as respostas ao posto censitário.',
    ],
    explanation: 'Relato de terceiro orienta a verificação, mas não substitui a abordagem: incluir e preencher com dados do morador, ou marcar como entrevistada, transforma boato em resposta oficial. O erro oposto — ignorar porque não está na lista — trata a lista prévia como definitiva e gera omissão, justamente o que a atualização de endereços existe para evitar. A pegadinha atrai dos dois lados: a indicação parece informação suficiente e a lista parece fronteira do trabalho. O correto é percorrer, localizar e apurar a unidade, incluindo-a pelo protocolo se confirmada.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'No endereço indicado pela lista prévia, a placa com o nome antigo foi trocada e o estabelecimento passou a ser conhecido por outra denominação, embora seja a mesma unidade, no mesmo local e com a mesma atividade. Na atualização, o recenseador deve:',
    correct: 'Confirmar a unidade existente e atualizar seu registro conforme o protocolo, sem tratá-la como endereço novo nem como não localizada.',
    distractors: [
      'Registrar o endereço antigo como não localizado e incluir um endereço novo com a denominação atual.',
      'Manter os dois registros ativos, um com cada nome, para garantir que a unidade seja encontrada depois.',
      'Excluir a unidade da lista, porque a mudança de nome indica que se trata de outro estabelecimento.',
      'Entrevistar a unidade duas vezes, uma para cada denominação, e deixar a escolha do registro para a supervisão.',
    ],
    explanation: 'A atualização confirma os existentes, inclui os novos e trata os não localizados — e esta unidade existe, apenas mudou de denominação. A pegadinha atrai porque a troca de placa imita o roteiro "sumiu um, surgiu outro": registrar não localizado + inclusão nova mantém a contagem, mas cria um fantasma e um registro desconectado do histórico; manter os dois nomes ou entrevistar duas vezes gera duplicidade. Excluir presume troca de estabelecimento sem apuração. O correto é confirmar a identidade da unidade em campo e atualizar o registro pelo protocolo.',
  },

  // ---------------- CT7 — Navegação, legenda, escala e imagem de satélite ----------------
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'Para conferir a escala de uma cópia do mapa do setor, o recenseador mede no papel a distância entre dois marcos conhecidos: 4,5 cm. No terreno, a distância em linha reta entre esses marcos é de 2,25 km. A escala da cópia é de:',
    correct: '1:50.000, pois 2,25 km equivalem a 225.000 cm, e 225.000 divididos por 4,5 resultam em 50.000.',
    distractors: [
      '1:5.000, pois 2,25 km divididos por 4,5 cm resultam em 0,5 km para cada centímetro do mapa.',
      '1:25.000, pois cada centímetro da cópia corresponde a 250 m entre os dois marcos.',
      '1:500.000, pois 2,25 km equivalem a 2.250.000 cm no terreno.',
      '1:22.500, pois o denominador da escala é a distância real em metros entre os marcos.',
    ],
    explanation: 'Aqui a conta é inversa à usual: em vez de partir da escala para achar a distância real, parte-se das duas distâncias para achar o denominador. Primeiro iguale as unidades: 2,25 km = 225.000 cm. Depois divida pelo traço no papel: 225.000 ÷ 4,5 = 50.000, ou seja, escala 1:50.000 (cada centímetro vale 500 m). A pegadinha atrai quem divide 2,25 por 4,5 e para no 0,5 sem converter quilômetros para centímetros, gerando 1:5.000, ou quem erra uma casa na conversão e chega a 1:500.000. Conferir a escala assim protege contra cópia ampliada ou reduzida, em que o denominador impresso já não corresponde ao papel.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'A cópia do mapa entregue à equipe perdeu as cores na impressão, e uma linha tracejada do desenho pode representar tanto um caminho quanto um limite de setor. A legenda da cópia está ilegível. Antes de usar essa linha para decidir o percurso, o recenseador deve:',
    correct: 'Obter uma referência legível da legenda e confirmar o significado do símbolo, em vez de deduzi-lo pela aparência do traço.',
    distractors: [
      'Interpretar a linha como caminho, porque traço tracejado em mapa rural geralmente indica estrada de terra.',
      'Consultar a escala do mapa, que define o significado de cada símbolo utilizado no desenho.',
      'Consultar a seta norte, que indica se a linha tracejada é caminho ou limite do setor.',
      'Seguir a linha até o fim e decidir sua natureza conforme o que encontrar no terreno.',
    ],
    explanation: 'Legenda é o dicionário dos símbolos: só ela diz se o tracejado é caminho, limite ou outro elemento, e símbolo não se adivinha pela aparência nem por hábito de outros mapas. A pegadinha mistura as funções dos elementos do mapa — escala trata de distância, seta norte de orientação, nenhuma das duas define significado de símbolo. Seguir a linha "para ver no que dá" pode levar a equipe ao setor vizinho e gerar duplicidade ou omissão. Com a legenda ilegível, o passo correto é obter referência legível antes de decidir percurso ou limite.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'O descritivo do setor usa um rio como elemento de limite. Em campo, o recenseador percebe que o leito atual do rio se deslocou e que, entre o traçado do mapa e o leito novo, há construções cuja atribuição ficou duvidosa. A conduta adequada é:',
    correct: 'Conferir mapa e descritivo, registrar a divergência e comunicá-la ao ACS, sem redesenhar o limite pelo leito novo nem coletar a faixa duvidosa por decisão própria.',
    distractors: [
      'Adotar o leito atual como novo limite, porque o elemento natural presente no terreno prevalece sobre o desenho.',
      'Coletar as construções da faixa duvidosa nos dois setores envolvidos, para que nenhuma fique de fora.',
      'Ignorar as construções da faixa, já que a divergência do rio torna impossível atribuí-las a qualquer setor.',
      'Usar a posição do GPS no leito novo para alterar o geocódigo das construções da faixa.',
    ],
    explanation: 'Imagem, GPS e observação do terreno ajudam a reconhecer elementos e a comparar mapa e realidade, mas não redefinem limite oficial: o perímetro é o do mapa e do descritivo, e divergência se registra e se escala ao ACS. A pegadinha atrai porque o rio "de verdade" está ali, deslocado, e parece natural seguir a natureza — porém cada recenseador redesenhando pelo leito que enxerga produziria limites incompatíveis entre setores vizinhos. Coletar nos dois lados duplica, ignorar omite e trocar geocódigo por GPS usurpa uma decisão da operação.',
  },
];

const counters = new Map<string, number>();

export const IBGE_HARD_TECNICOS_A: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-hard-ct${topicNumber}-${String(next).padStart(2, '0')}`,
    subjectId: 'ibge_tecnicos',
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
