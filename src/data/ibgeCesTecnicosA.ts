import { Question } from '../types';

/**
 * Questões DIFÍCEIS autorais estilo Cesgranrio — Conhecimentos Técnicos
 * CT1–CT10 do IBGE Recenseador (12º Censo Agro 2027): 2 por tópico, com
 * 1 extra em CT2 e 1 extra em CT6 (22 no total). Enunciado em dois
 * parágrafos (contextualização de campo + comando), alternativas
 * paralelas e próximas; conteúdo fiel ao programa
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
const CT8 = 'Descritivo do setor e cobertura territorial';
const CT9 = 'Divisão político-administrativa e geocódigo';
const CT10 = 'Situação e tipo dos setores censitários';

const SEEDS: Seed[] = [
  // ---------------- CT1 — O IBGE e a produção de informações ----------------
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'Em um setor de estradas de terra e porteiras sem placa, o recenseador propõe dispensar a conferência de mapa, descritivo e geocódigo e registrar apenas as respostas de produção, argumentando que o resultado do Censo Agro é um retrato produtivo e que a localização exata de cada unidade seria detalhe cartográfico. Ele acrescenta que conhece bem a região, onde cresceu, e que os produtores o reconhecem pelo nome. Um colega pondera que duas unidades vizinhas têm denominações parecidas e acessos pelo mesmo ramal.\n\nConsiderando a situação descrita, conclui-se que:',
    correct: 'A localização precisa integra a produção da informação censitária, pois é ela que permite saber onde cada unidade está e contá-la uma única vez no território.',
    distractors: [
      'A localização precisa é dispensável quando o recenseador conhece a região, bastando registrar o município de cada unidade entrevistada.',
      'A localização precisa só importa para unidades de grande produção, pois as pequenas não alteram o retrato produtivo do município.',
      'A localização precisa deve ser substituída pela denominação local da unidade, que é a referência mais reconhecida pelos moradores.',
      'A localização precisa pode ser definida depois da coleta, a partir da memória do recenseador sobre o percurso realizado.',
    ],
    explanation: 'Passo a passo: (1) o IBGE produz informações estatísticas e geográficas, e no Censo Agro as duas frentes andam juntas — mapa, descritivo e geocódigo localizam, o questionário caracteriza a produção. (2) Sem localização conferida, não se sabe se a unidade pertence ao setor nem se já foi contada pelo vizinho, e omissão e duplicidade passam despercebidas, sobretudo com denominações parecidas no mesmo ramal. A pegadinha atrai porque o conhecimento local e o reconhecimento pelos produtores parecem substituir o instrumento, e os distratores oferecem atalhos plausíveis: só o município, só as grandes, o nome local ou a memória posterior. Nenhum deles cumpre a função geográfica que sustenta a cobertura e a comparabilidade do dado.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'Encerrada a apuração, a prefeitura de um município pretende usar os resultados divulgados do Censo Agro, agregados por município, para planejar a recuperação de estradas vicinais e a organização de uma feira de produtores. Um recenseador que atuou na coleta afirma que qualquer uso dos dados pela prefeitura violaria o sigilo estatístico e que os resultados deveriam ficar restritos ao IBGE. A prefeitura, por sua vez, não pediu nomes, endereços nem respostas de produtores específicos.\n\nDe acordo com a finalidade do Censo Agro, a conduta adequada é:',
    correct: 'Reconhecer o uso legítimo dos resultados agregados para planejamento, mantendo sigilosas apenas as informações individualizadas de cada produtor.',
    distractors: [
      'Impedir o uso dos resultados agregados, pois o sigilo estatístico veda qualquer aproveitamento dos dados fora do IBGE.',
      'Autorizar o uso dos resultados agregados somente se a prefeitura também receber as respostas individuais que os originaram.',
      'Permitir o uso dos resultados agregados apenas para a feira, vedando o planejamento de estradas por ser obra pública.',
      'Condicionar o uso dos resultados agregados à autorização verbal de cada produtor entrevistado no município.',
    ],
    explanation: 'O raciocínio separa dois planos: a informação individualizada é sigilosa e de finalidade exclusivamente estatística, mas o resultado agregado é justamente o produto que retrata a realidade e apoia cidadania e planejamento — planejar estradas e feira a partir do retrato municipal é uso típico desse produto. A pegadinha atrai pelo excesso de zelo: transformar sigilo em proibição total de uso esvazia a finalidade do censo. Os demais distratores invertem a proteção, exigindo entregar o dado individual ou colher autorizações que não são o mecanismo da divulgação agregada, ou criam distinção inexistente entre tipos de planejamento público.',
  },

  // ---------------- CT2 — Objetivo, abrangência e referência ----------------
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Um estabelecimento manteve sua área em pousio e reforma de cercas durante todo o ano de 2026, sem colheita nem criação naquele ano, mas existia como unidade em 31 de dezembro de 2026 e retomou o plantio no início de 2027. Na entrevista, o produtor sugere duas saídas: excluir a unidade, porque nada produziu no ano investigado, ou registrar a produção que espera obter em 2027 como se fosse de 2026, para não parecer improdutivo. Ele mostra, orgulhoso, a lavoura nova já germinando atrás da sede.\n\nNesse caso, o recenseador deve:',
    correct: 'Manter a apuração da unidade, registrando a ausência de produção no período de 2026 e a condição existente em 31/12/2026, sem antecipar a produção de 2027.',
    distractors: [
      'Excluir a unidade do levantamento, porque estabelecimento sem produção em 2026 não pertence ao ano investigado pelo censo.',
      'Registrar a produção esperada em 2027 como produção de 2026, compensando o ano de pousio e reforma das cercas.',
      'Registrar metade da produção esperada em 2027, como média entre o ano parado e o ano de retomada do plantio.',
      'Transferir o registro da unidade para a coleta seguinte, quando houver produção efetiva para declarar ao recenseador.',
    ],
    explanation: 'Separe os três tempos: coleta em 2027, período de referência de 01/01 a 31/12/2026 e data de referência em 31/12/2026. A unidade existia na data e atravessou o período sem produzir — e ausência de produção no período também é informação a registrar conforme o instrumento, não motivo de exclusão automática. A pegadinha atrai dos dois lados: excluir parece coerente com "nada aconteceu", e antecipar a safra de 2027 parece fazer justiça ao produtor; a média entre os anos e a transferência para depois são variantes do mesmo erro. Todas apagam o retrato fiel de 2026, seja omitindo a unidade, seja inventando produção que naquele ano não houve.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Um produtor colheu e armazenou sua safra ainda em 2025 e vendeu todo o estoque em dezembro de 2026, quando o preço melhorou. Na entrevista, ele pede que essa quantidade seja lançada como produção de 2026, argumentando que foi em 2026 que o dinheiro entrou e que o galpão só esvaziou naquele ano. O caderno de anotações dele, com a data da colheita de 2025, está sobre a mesa durante a conversa.\n\nConsiderando a referência de cada informação, o recenseador deve:',
    correct: 'Não confundir a venda ocorrida em 2026 com produção de 2026, registrando cada fato conforme a referência própria do item perguntado.',
    distractors: [
      'Lançar a quantidade vendida como produção de 2026, porque foi nesse ano que o estoque saiu do galpão e gerou receita.',
      'Lançar metade da quantidade como produção de 2026, dividindo o resultado entre o ano da colheita e o ano da venda.',
      'Excluir qualquer registro do estoque, já que colheita e venda caíram em anos diferentes do período investigado.',
      'Registrar a venda como se tivesse ocorrido em 2025, para reunir colheita e comercialização no mesmo ano.',
    ],
    explanation: 'O período de referência é o ano de 2026, mas nem todo fato de 2026 é produção de 2026: a colheita foi em 2025 e a venda, em dezembro de 2026, são eventos distintos, e cada item do instrumento segue sua referência própria. A pegadinha atrai porque a entrada do dinheiro e o galpão esvaziando são os sinais visíveis de 2026, e o produtor os apresenta como "o ano da safra". Lançar a venda como produção desloca a colheita de ano, dividir ao meio inventa uma repartição, excluir tudo apaga fatos que os itens podem pedir e retroagir a venda fabrica uma data. O correto é manter cada fato no seu tempo e responder item a item.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Um setor rural de um município pequeno foi indicado pela prefeitura como área sem nenhuma fazenda, apenas com moradias e um campo de futebol. Com base nessa indicação, um recenseador propõe não percorrer o setor e registrar de imediato que não há estabelecimentos a recensear, economizando dois dias de deslocamento em estrada precária. A lista prévia do setor, porém, traz alguns endereços antigos ainda não verificados em campo.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Percorrer o setor e apurar os endereços em campo, pois a ausência de estabelecimentos só pode ser constatada pela cobertura do território atribuído.',
    distractors: [
      'Aceitar a indicação da prefeitura e encerrar o setor sem percurso, já que o órgão municipal conhece a própria área.',
      'Percorrer apenas os endereços da lista prévia e encerrar o setor, sem verificar o restante do território atribuído.',
      'Registrar os endereços antigos como estabelecimentos ativos, compensando a impossibilidade de confirmar a área vazia.',
      'Transferir o setor ao município vizinho, onde há fazendas conhecidas e o percurso rende mais entrevistas.',
    ],
    explanation: 'A abrangência do censo é nacional e a cobertura é territorial: todo o território é dividido em setores para que nenhuma área fique sem percurso, e é a apuração em campo que decide se há unidade recenseável. Indicação de terceiros, ainda que de órgão municipal, não substitui a verificação — e a lista prévia com endereços não verificados reforça que há o que conferir. A pegadinha atrai pela economia de tempo e pela autoridade de quem "conhece a área"; percorrer só a lista repete o erro de tratar a lista como o setor inteiro, registrar os antigos como ativos inventa unidades e transferir o setor abandona a atribuição. Ausência confirmada pelo percurso é resultado válido; ausência presumida é omissão potencial.',
  },

  // ---------------- CT3 — Estrutura censitária e funções de campo ----------------
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'No início da semana, o AOR reorganiza os horários de funcionamento do posto censitário e a escala de uso dos veículos da equipe. Um recenseador interpreta a mudança como autorização para também reorganizar, por conta própria, a ordem de classificação das unidades do seu setor, adotando um critério que considera mais rápido. Ele argumenta que, se a gestão do posto pode mudar rotinas, quem está em campo pode mudar procedimentos de coleta.\n\nNesse caso, o recenseador deve:',
    correct: 'Cumprir a nova rotina do posto e manter os conceitos e procedimentos oficiais de coleta, levando qualquer dúvida de classificação ao manual e ao ACS.',
    distractors: [
      'Adotar o critério próprio de classificação, porque a reorganização do posto indica flexibilidade geral nos procedimentos.',
      'Ignorar a nova rotina do posto, já que mudança administrativa não pode afetar o trabalho de quem coleta em campo.',
      'Pedir ao AOR que aprove o critério próprio de classificação, pois quem gere o posto define também os conceitos da coleta.',
      'Combinar o critério próprio com os colegas do posto, de modo que toda a equipe classifique as unidades do mesmo jeito.',
    ],
    explanation: 'Cada função tem seu verbo: o AOR gere o posto — horários, veículos, organização da base —, mas conceito e procedimento de classificação não nascem da gestão do posto nem da iniciativa de quem coleta; moram no manual, e a dúvida de campo sobe ao ACS, supervisor direto. A pegadinha atrai pela analogia falsa entre mudar rotina administrativa e mudar regra de coleta, reforçada pela busca de aprovação no lugar errado ou pelo acordo entre colegas. Uniformidade local em torno de critério inventado continua sendo desvio e quebra a padronização nacional. O extremo oposto, ignorar a rotina do posto, também erra: a reorganização administrativa deve ser cumprida no seu âmbito.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'Em um mesmo dia, um recenseador recebe duas demandas: o AOR solicita o preenchimento de um controle administrativo do posto, com o registro dos deslocamentos da semana, e o ACS orienta a revisita a uma unidade do setor cuja entrevista ficou incompleta. Com pouco tempo, o recenseador cogita atender apenas à demanda que considerar mais importante e deixar a outra sem resposta, alegando que não pode servir a duas chefias ao mesmo tempo.\n\nConsiderando a estrutura censitária, a conduta adequada é:',
    correct: 'Atender às duas demandas nos respectivos âmbitos, organizando o tempo e comunicando eventual conflito de prazo pela cadeia de supervisão.',
    distractors: [
      'Atender apenas ao ACS, porque a supervisão direta dispensa o recenseador de qualquer controle administrativo do posto.',
      'Atender apenas ao AOR, porque quem gere o posto tem precedência sobre a orientação de coleta do supervisor.',
      'Recusar as duas demandas até que AOR e ACS decidam entre si qual delas deve ser cumprida pela equipe.',
      'Delegar a revisita ao colega do setor vizinho e preencher apenas o controle administrativo solicitado pelo posto.',
    ],
    explanation: 'A estrutura de campo não é uma disputa de chefias: o AOR gere o posto e seus controles administrativos, o ACS supervisiona diretamente a coleta e orienta a revisita, e as duas demandas coexistem em âmbitos diferentes. A pegadinha atrai porque o tempo curto sugere escolher uma e descartar a outra, e cada distrator elege um vencedor — supervisão contra administração ou administração contra supervisão —, recusa tudo ou empurra a coleta ao vizinho sem reorganização. Se os prazos realmente colidirem, o conflito se comunica pela cadeia para ser reorganizado, em vez de resolvido pelo silêncio diante de uma das demandas.',
  },

  // ---------------- CT4 — Setor, área de trabalho e posto censitário ----------------
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'A área de trabalho de uma equipe abrange um único município, dividido em vários setores atribuídos a recenseadores diferentes. Um deles, por morar no município e conhecer todos os povoados, passa a se considerar responsável pela coleta municipal inteira e começa a visitar unidades de setores vizinhos sempre que sobra tempo no seu dia. Ele registra essas visitas em anotações próprias, para entregar depois a quem de direito.\n\nConsiderando a situação descrita, conclui-se que:',
    correct: 'A responsabilidade do recenseador é o setor que lhe foi atribuído, ainda que a área de trabalho coincida com o município inteiro.',
    distractors: [
      'A responsabilidade do recenseador é o município inteiro, pois área de trabalho e setor se equivalem quando há um só município.',
      'A responsabilidade do recenseador se estende aos setores vizinhos sempre que ele tiver tempo livre e conhecer os povoados.',
      'A responsabilidade do recenseador inclui os setores vizinhos, desde que as visitas sejam anotadas e entregues depois.',
      'A responsabilidade do recenseador é apenas o povoado onde mora, cabendo o restante do município à equipe do posto.',
    ],
    explanation: 'Área de trabalho organiza a operação sobre um ou mais municípios; setor é o recorte territorial de coleta atribuído a um recenseador. Mesmo quando a área coincide com um único município, ela continua dividida em setores, e cada recenseador responde pelo seu. A pegadinha atrai porque a coincidência geográfica sugere equivalência entre área, município e setor, e porque conhecer os povoados e anotar as visitas parece tornar a invasão inofensiva. Não torna: coletar no setor do colega gera duplicidade ou registro fora do recorte, e anotação particular não substitui a atribuição oficial. Ajuda a outro setor só como reorganização orientada pela supervisão.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'Um mesmo prédio abriga, temporariamente, o posto censitário de duas equipes que atuam em áreas de trabalho distintas, com setores em municípios diferentes. Ao ver no quadro de avisos a lista de setores da outra equipe, um recenseador conclui que, por compartilharem o posto, os setores das duas áreas formam um conjunto único e que ele pode coletar também nos setores afixados ao lado dos seus.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Coletar somente nos setores que lhe foram atribuídos, pois compartilhar o posto de apoio não funde áreas de trabalho nem setores.',
    distractors: [
      'Coletar também nos setores da outra equipe, já que o posto comum unifica a área de coleta das duas equipes.',
      'Coletar nos setores da outra equipe apenas nos dias em que o posto estiver com poucos recenseadores presentes.',
      'Trocar de setor com um colega da outra equipe por acordo direto, aproveitando a convivência no mesmo prédio.',
      'Aguardar no posto até que as duas áreas sejam formalmente unificadas, suspendendo a coleta dos próprios setores.',
    ],
    explanation: 'Posto censitário é base temporária de apoio e gerenciamento; ele não define território de coleta. Duas equipes podem dividir o prédio sem que suas áreas de trabalho e setores se fundam: quem delimita onde cada um coleta continua sendo o setor atribuído, com mapa e descritivo. A pegadinha atrai porque a proximidade física — mesmo quadro de avisos, mesma sala — imita uma unidade operacional que não existe no recorte territorial. Coletar nos setores alheios, trocar por acordo direto ou esperar uma unificação imaginária são variantes de redesenhar a atribuição por conta própria; o correto é cumprir o próprio setor e tratar qualquer ajuda como reorganização da supervisão.',
  },

  // ---------------- CT5 — Instrumentos: mapa, descritivo, MME, DMC e manual ----------------
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Durante uma entrevista, o recenseador percebe que o DMC permitiu avançar e concluir o registro sem detalhar uma atividade que ele viu no local e que o manual manda investigar. Como o aparelho não apresentou crítica nem bloqueio, ele conclui que o sistema validou o procedimento e que o detalhamento é opcional naquele caso. O informante, já de saída para a roça, confirma que a atividade existe e é regular.\n\nNesse caso, o recenseador deve:',
    correct: 'Confrontar o registro com o manual e corrigir a apuração conforme o procedimento, pois o DMC registra e apoia, mas não define o conceito a investigar.',
    distractors: [
      'Manter o registro como está, porque a ausência de crítica do DMC comprova que o procedimento adotado foi o correto.',
      'Excluir a atividade do registro, já que o fluxo do DMC não a detalhou e o sistema conhece as regras da operação.',
      'Registrar a atividade apenas em anotação pessoal, sem alterar o questionário concluído no aparelho de coleta.',
      'Pedir ao apoio de tecnologia que redefina a atividade no sistema, dispensando a conferência com o manual vigente.',
    ],
    explanation: 'Os instrumentos são complementares e têm funções distintas: o DMC registra questionário, endereços e mapas e aplica fluxos e críticas, mas quem define conceito e procedimento é o manual, aplicado pelo recenseador. A ausência de bloqueio na tela não valida uma apuração incompleta, assim como uma falha do aparelho não prova inexistência no campo. A pegadinha atrai porque o sistema parece uma autoridade que "deixou passar", e os distratores aceitam essa autoridade de formas diferentes: manter, excluir, anotar por fora ou pedir redefinição ao apoio de tecnologia — que cuida de equipamento e sistema, não de conceito. O correto é voltar ao manual, completar a apuração pelo procedimento e, persistindo dúvida, acionar o ACS.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Para planejar a rota da semana, um recenseador usa apenas o Mapa Municipal Estatístico, que mostra os setores e as estradas do município, e traça o caminho mais curto até as unidades do seu setor. Ele não consulta o mapa do setor nem o descritivo, que registram uma área excluída atravessada pela estrada escolhida e observações sobre um trecho de acesso difícil em época de chuva. A rota traçada é, no papel, a mais rápida das alternativas.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Refazer o planejamento cruzando MME, mapa do setor, descritivo e lista de endereços, pois cada instrumento responde a uma parte da rota.',
    distractors: [
      'Manter a rota do MME, porque a visão municipal é a mais ampla e prevalece sobre o detalhe do mapa do setor.',
      'Manter a rota do MME e coletar também na área excluída, já que o caminho passa por dentro dela de qualquer forma.',
      'Descartar o MME do planejamento e usar somente a lista de endereços, que indica onde estão as unidades conhecidas.',
      'Aguardar uma edição atualizada do MME que já incorpore as exclusões e observações registradas no descritivo.',
    ],
    explanation: 'Planejamento de rota cruza instrumentos: o MME dá a visão municipal de setores e acessos, o mapa do setor detalha o recorte, o descritivo informa perímetro, exclusões e acessibilidade, e a lista indica as unidades conhecidas. Usar só a visão ampla produz a rota mais curta no papel e errada no território, atravessando área excluída e ignorando o acesso difícil. A pegadinha atrai porque "mais amplo" soa como "mais oficial", invertendo a relação entre contexto e detalhe. Coletar na área excluída por conveniência gera sobreposição, descartar o MME perde o contexto municipal e esperar nova edição paralisa o trabalho que os instrumentos atuais já permitem planejar.',
  },

  // ---------------- CT6 — Lista prévia e atualização de endereços ----------------
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Ao chegar a um endereço da lista prévia, o recenseador encontra a casa fechada, o terreiro varrido e nenhum sinal de abandono. Um vizinho informa que o produtor viajou para visitar parentes e costuma passar alguns dias fora, mas mantém a produção ativa no local. O recenseador, com outros endereços aguardando no mesmo ramal, cogita encerrar aquele registro de uma vez para não precisar voltar.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar a situação encontrada e seguir o procedimento previsto para a unidade não abordada, sem excluí-la nem tomar o vizinho como informante.',
    distractors: [
      'Excluir o endereço da atualização, porque casa fechada na visita equivale a unidade inexistente no setor.',
      'Entrevistar o vizinho como se fosse o produtor, aproveitando que ele conhece a rotina e a produção do local.',
      'Marcar a unidade como entrevistada e preencher o registro com o que se observa do terreiro e das plantações.',
      'Substituir o endereço por outra unidade do ramal que esteja com o produtor presente no momento da visita.',
    ],
    explanation: 'Casa vazia ou fechada na visita não é sinônimo de unidade inexistente: a atualização de endereços confirma existentes, inclui novos e trata os não localizados ou não abordados conforme o protocolo, sem exclusão automática após uma tentativa frustrada. O relato do vizinho orienta a verificação — indica que a produção continua e que vale o procedimento de retorno ou registro —, mas não vira resposta do produtor. A pegadinha atrai porque encerrar o registro economiza o retorno ao ramal, e cada distrator oferece um fechamento rápido: excluir, entrevistar terceiro, preencher pela observação ou trocar por outra unidade. Todos fabricam cobertura ou omissão; o correto é registrar a situação real e cumprir o procedimento.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Em uma mesma semana de percurso, o recenseador encontra duas estufas novas de cultivo, ausentes da lista prévia, e constata que dois endereços antigos da lista correspondem a galpões demolidos, hoje apenas terreno baldio. Para manter inalterado o total de endereços do setor, um colega sugere simplesmente trocar os registros: apagar os demolidos sem anotação e lançar as estufas nos lugares vagos, como se fossem os mesmos endereços.\n\nConsiderando a atualização de endereços, conclui-se que:',
    correct: 'Cada situação deve ser tratada por si: incluir as unidades novas encontradas e registrar os endereços demolidos conforme o protocolo, sem compensação contábil.',
    distractors: [
      'A troca de registros é adequada, porque o total de endereços do setor permanece correto após a substituição.',
      'As estufas novas devem aguardar a próxima operação, já que a lista prévia define os endereços da coleta atual.',
      'Os galpões demolidos devem ser mantidos como ativos, para equilibrar a inclusão das duas estufas encontradas.',
      'Apenas uma estufa deve ser incluída e apenas um galpão tratado, de modo a não alterar o planejamento da equipe.',
    ],
    explanation: 'A atualização trabalha com situações reais, não com totais: unidade nova encontrada se inclui após verificação, endereço que não existe mais se trata pelo protocolo, e um fato não compensa o outro. Trocar registros para preservar a contagem apaga o histórico dos demolidos e faz as estufas herdarem endereços que não são os delas, corrompendo a localização de ambas. A pegadinha atrai porque o total "fecha" e parece sinal de organização, mas cobertura correta não é número redondo: é cada endereço confirmado, incluído ou tratado conforme o encontrado em campo. Adiar as novas gera omissão, manter demolidos como ativos cria fantasmas e incluir só metade resolve a conta, não o território.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'A lista prévia traz o endereço de uma casa na vila onde um produtor pernoita durante a semana, enquanto suas terras e instalações de produção ficam em outro ponto do mesmo setor, também alcançável pelo percurso. Ao visitar a casa, o recenseador cogita abrir um registro para a residência e outro para a área de produção, tratando os dois endereços como dois estabelecimentos distintos do mesmo produtor.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Apurar a relação entre a residência e a área de produção e tratar os endereços conforme o protocolo, sem duplicar a unidade só por haver dois endereços.',
    distractors: [
      'Abrir dois registros completos, porque cada endereço da lista prévia corresponde a um estabelecimento independente.',
      'Registrar apenas a residência da vila, porque é onde o produtor é encontrado com mais facilidade pela equipe.',
      'Registrar apenas a área de produção e apagar a residência da atualização, sem anotar a relação entre os endereços.',
      'Transferir a área de produção para o setor da residência, reunindo os dois registros sob o mesmo endereço da vila.',
    ],
    explanation: 'Endereço na lista não é sinônimo de estabelecimento: a lista reúne unidades conhecidas, e a atualização apura em campo o que cada endereço representa. Residência ligada a exploração situada em outro ponto exige investigar a relação entre os endereços, em vez de presumir duas unidades ou apagar uma delas sem registro. A pegadinha atrai porque dois endereços parecem pedir dois questionários, e porque registrar só onde o produtor é encontrado é mais cômodo. Duplicar infla a cobertura, registrar só a casa desloca a produção, apagar sem anotar perde a atualização e transferir de setor redesenha a atribuição. O correto é apurar a situação e aplicar o tratamento do protocolo, com dúvida levada à supervisão.',
  },

  // ---------------- CT7 — Navegação, legenda, escala e imagem de satélite ----------------
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'No mapa do setor, cuja escala é 1:25.000, o trecho em linha reta entre o posto de combustível da rodovia e a entrada de um ramal mede 6 cm. A estrada real entre esses pontos, porém, faz curvas e um desvio em torno de uma lagoa, e o recenseador precisa estimar o deslocamento para planejar o dia de percurso. Um colega afirma que basta converter a medida do mapa para saber a distância que será percorrida.\n\nConsiderando a situação descrita, conclui-se que:',
    correct: 'A conversão da escala indica 1,5 km em linha reta, mas o percurso real será maior por causa das curvas e do desvio da estrada.',
    distractors: [
      'A conversão da escala indica 1,5 km de percurso real, pois a escala já incorpora as curvas da estrada desenhada.',
      'A conversão da escala indica 15 km em linha reta, e o percurso real será ainda maior por causa do desvio da lagoa.',
      'A conversão da escala indica 0,15 km em linha reta, distância curta o bastante para dispensar o planejamento do dia.',
      'A conversão da escala é desnecessária, porque a distância do percurso se mede diretamente com a régua sobre o mapa.',
    ],
    explanation: 'Faça a conta em duas etapas: primeiro a escala, depois o terreno. Em 1:25.000, cada centímetro vale 250 m, logo 6 cm correspondem a 1.500 m, ou 1,5 km — mas isso é a distância em linha reta entre os pontos, não o comprimento da estrada sinuosa que contorna a lagoa. A pegadinha atrai porque a conversão correta dá sensação de resposta completa, e o colega reforça o atalho; os demais distratores erram a casa decimal na conversão ou dispensam a escala. Para planejar deslocamento, o recenseador usa a distância convertida como referência mínima e considera o acréscimo do percurso real, sem confundir traço reto com caminho percorrido.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'A cópia do mapa do setor foi impressa girada, e a seta norte do desenho aponta para a lateral da folha, não para o topo. Sem perceber, o recenseador orienta o percurso como se o topo da folha fosse o norte e passa a procurar um ramal do lado oposto ao que o mapa indica, embora a legenda e a escala da cópia estejam legíveis. Ele só estranha quando os elementos do terreno não combinam com o desenho.\n\nNesse caso, o recenseador deve:',
    correct: 'Reorientar o mapa pela seta norte, relacionando o desenho aos pontos cardeais do terreno antes de retomar a navegação pelo setor.',
    distractors: [
      'Consultar a legenda do mapa, que indica para qual lado da folha o norte deve ser considerado durante o percurso.',
      'Recalcular a escala da cópia, pois o giro da impressão altera a proporção entre o desenho e o terreno.',
      'Seguir o percurso pelo lado oposto ao indicado, compensando o giro da folha com a inversão da rota.',
      'Descartar o mapa girado e navegar apenas pela lista de endereços até o fim do setor atribuído.',
    ],
    explanation: 'Cada elemento do mapa tem uma função: a legenda define o significado dos símbolos, a escala converte distâncias e a seta norte define a orientação, permitindo relacionar o desenho aos pontos cardeais do terreno. Com a folha girada, o norte continua sendo o da seta, não o topo do papel; navegar pelo topo inverte a leitura e faz os elementos não combinarem com o desenho. A pegadinha atrai porque legenda e escala legíveis passam sensação de mapa confiável e desviam a atenção do elemento que realmente falhou na leitura. Recalcular escala não corrige orientação, inverter a rota por conta própria perpetua o erro e descartar o mapa abandona o instrumento que delimita o setor.',
  },

  // ---------------- CT8 — Descritivo do setor e cobertura territorial ----------------
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'Em um trecho do perímetro, o descritivo do setor indica limite por linha seca entre dois marcos, atravessando um campo aberto. Desde a última operação, foi construída no local uma cerca nova, que faz uma curva para contornar uma área alagada, e os moradores passaram a dizer que a divisa entre as propriedades segue a cerca. Algumas construções ficam entre a linha reta dos marcos e a curva da cerca.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Seguir o limite descrito entre os marcos, registrar a divergência da cerca e comunicá-la ao ACS, sem redesenhar o perímetro pela cerca nova.',
    distractors: [
      'Adotar a cerca nova como limite do setor, porque ela é o elemento físico mais visível e reconhecido pelos moradores.',
      'Coletar as construções entre a linha dos marcos e a cerca nos dois setores envolvidos, para nenhuma ficar de fora.',
      'Ignorar as construções da faixa entre a linha e a cerca, já que a divisa local se tornou impossível de definir.',
      'Deslocar os marcos do descritivo até a curva da cerca, alinhando o perímetro ao desenho atual do terreno.',
    ],
    explanation: 'Linha seca é o trecho de limite em linha reta entre marcos, sem acompanhar elemento físico do terreno: quem define esse trecho é o descritivo, não a cerca construída depois nem o costume dos moradores. A pegadinha atrai porque a cerca é visível, recente e socialmente reconhecida como divisa, enquanto a linha entre marcos é abstrata no campo aberto. Adotar a cerca ou deslocar marcos redesenha o perímetro por decisão própria e produz limites incompatíveis com o setor vizinho; coletar nos dois lados duplica e ignorar a faixa omite. O correto é manter o limite descrito, registrar a divergência encontrada e escalá-la ao ACS para orientação.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'Para aproveitar uma carona, um recenseador iniciou o trabalho pelo meio do setor, percorreu os acessos do interior e entrevistou as unidades encontradas, mas não conferiu o trecho do perímetro compreendido entre o ponto final e o ponto inicial descritos no descritivo. Ao fim do dia, ele considera a cobertura concluída, pois todas as unidades que viu foram visitadas e a lista prévia foi esgotada.\n\nConsiderando a cobertura territorial do setor, conclui-se que:',
    correct: 'A cobertura está incompleta, pois o trecho de perímetro não conferido pode conter acessos e unidades ainda não verificados em campo.',
    distractors: [
      'A cobertura está completa, porque esgotar a lista prévia equivale a percorrer todo o território do setor atribuído.',
      'A cobertura está completa, porque o interior percorrido contém necessariamente todas as unidades do perímetro.',
      'A cobertura só se completa com a visita ao posto censitário, onde o percurso do dia deve ser encerrado.',
      'A cobertura está incompleta apenas se houver unidades na lista prévia ainda não entrevistadas pelo recenseador.',
    ],
    explanation: 'Cobertura territorial é percurso completo dentro do perímetro, e não apenas visita aos endereços conhecidos: o descritivo traz ponto inicial e final justamente para fechar o contorno que precisa ser conferido, e trecho de perímetro sem verificação pode esconder acesso e unidade fora da lista. A pegadinha atrai porque a lista esgotada e as unidades vistas dão sensação de trabalho terminado — mas lista prévia não é o setor, e o que não foi percorrido não pode ser dado como vazio. Encerrar no posto também não comprova cobertura. O correto é reconhecer a pendência, conferir o trecho restante e só então concluir o setor, comunicando a supervisão se houver dificuldade.',
  },

  // ---------------- CT9 — Divisão político-administrativa e geocódigo ----------------
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Um distrito de um município é dividido em vários setores censitários, dois deles atribuídos a recenseadores diferentes que se encontram na sede distrital. Um deles propõe que, por estarem no mesmo distrito, cada um possa coletar em qualquer dos dois setores conforme a conveniência do dia, já que a divisão político-administrativa seria a mesma para ambos. Os mapas e descritivos dos dois setores trazem geocódigos distintos.\n\nNesse caso, o recenseador deve:',
    correct: 'Coletar somente no setor que lhe foi atribuído, pois o distrito é subdivisão do município e o setor é a unidade estatística de coleta.',
    distractors: [
      'Aceitar a proposta, porque setores do mesmo distrito formam uma única área de coleta para a equipe local.',
      'Aceitar a proposta apenas nos dias em que os dois recenseadores estiverem juntos na sede do distrito.',
      'Unificar os dois geocódigos em um só registro, já que ambos pertencem ao mesmo distrito do município.',
      'Transferir a coleta dos dois setores à administração distrital, que responde pela divisão político-administrativa.',
    ],
    explanation: 'A hierarquia territorial mistura dois planos que não se confundem: UF, município, distrito e subdistrito formam a divisão político-administrativa, enquanto o setor é a unidade estatística de coleta, identificada unicamente pelo geocódigo. Um distrito pode conter vários setores, e estar no mesmo distrito não funde os recortes nem autoriza coletar no setor do colega. A pegadinha atrai porque a sede distrital comum e a conveniência do dia imitam uma área única, e os geocódigos distintos são o sinal concreto de que são unidades diferentes. Unificar códigos ou delegar à administração distrital também apaga a atribuição; ajuda entre setores só como reorganização da supervisão.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Ao conferir os instrumentos antes do percurso, uma recenseadora verifica que mapa, descritivo e DMC trazem o mesmo geocódigo para o seu setor, situado em um distrito do município. No endereço de correspondência de uma unidade, porém, consta o nome de um povoado que os moradores associam a outro distrito, e ela cogita alterar o geocódigo do registro para o distrito mencionado no envelope. A unidade está fisicamente dentro do perímetro descrito.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Manter o geocódigo conferido nos instrumentos e registrar a divergência de denominação, sem editar o código territorial por conta própria.',
    distractors: [
      'Alterar o geocódigo para o distrito do envelope, porque o endereço de correspondência define a localização oficial.',
      'Trocar o geocódigo pelo nome do povoado, que é a referência territorial mais conhecida pelos moradores locais.',
      'Registrar a unidade nos dois distritos, garantindo que ela seja encontrada em qualquer consulta posterior.',
      'Excluir a unidade do setor, pois a divergência de distrito torna sua localização impossível de confirmar.',
    ],
    explanation: 'O geocódigo identifica unicamente o setor e reúne suas referências territoriais; quando mapa, descritivo e DMC concordam e a unidade está dentro do perímetro descrito, é esse código que vale para a atribuição. Nome de povoado em envelope e associação feita por moradores são referências de uso local, não a divisão territorial oficial que organiza a coleta. A pegadinha atrai porque o endereço escrito parece documento mais concreto que o código, e porque registrar nos dois lados parece prudência. Editar o código por conta própria desloca a unidade de recorte, duplicar gera dupla contagem e excluir cria omissão. Divergência de denominação se registra e, se gerar dúvida real, se leva à supervisão.',
  },

  // ---------------- CT10 — Situação e tipo dos setores censitários ----------------
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Uma área que nas operações anteriores era tratada como rural passou a constar, nos instrumentos atuais, como setor de situação urbana, após a expansão do perímetro da cidade. Um produtor antigo da área afirma que ali sempre foi roça e pede que sua unidade seja registrada no setor rural vizinho, onde, segundo ele, o censo reconheceria melhor a produção. A unidade mantém atividade agropecuária regular e está dentro do perímetro do setor urbano atual.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar a unidade no setor em que ela está localizada, pelos critérios de recenseabilidade, sem transferi-la por causa da situação do setor.',
    distractors: [
      'Transferir o registro ao setor rural vizinho, porque a história da área prevalece sobre a situação atual do setor.',
      'Excluir a unidade do levantamento, porque setor de situação urbana não comporta estabelecimento agropecuário.',
      'Registrar a unidade nos dois setores, um pela situação atual e outro pela tradição rural da área ocupada.',
      'Reclassificar o setor como rural no mapa, corrigindo a situação conforme a atividade predominante encontrada.',
    ],
    explanation: 'Situação do setor é característica do recorte territorial — urbano ou rural — e organiza a operação, mas não decide o enquadramento da unidade nem autoriza transferi-la de setor. Unidade com produção investigada dentro de setor urbano é apurada pelos critérios de recenseabilidade, no recorte onde está localizada. A pegadinha atrai porque a memória do produtor e a atividade visível parecem mais verdadeiras que a classificação atual dos instrumentos, e cada distrator cede a essa impressão de um jeito: transferir, excluir, duplicar ou reclassificar o setor por conta própria. Nenhum cabe ao recenseador; divergência sobre o recorte se registra e se comunica à supervisão, sem redesenhar situação nem limite.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Em um setor de ocupação dispersa, as unidades ficam isoladas ao longo de caminhos longos, com grandes distâncias entre uma porteira e outra. Para cumprir o prazo, o recenseador propõe visitar apenas as unidades próximas à estrada principal e registrar as demais como não localizadas, argumentando que o tipo do setor já indica que ali quase não há ocupação a recensear. O descritivo, porém, indica acessos por todo o perímetro do setor.\n\nConsiderando a situação descrita, conclui-se que:',
    correct: 'O tipo do setor orienta o planejamento do percurso, mas não dispensa a cobertura das unidades dispersas nem autoriza registrá-las sem verificação.',
    distractors: [
      'A proposta é adequada, porque setor de ocupação dispersa tem, por definição, poucas unidades a recensear.',
      'A proposta é adequada se as unidades da estrada principal forem entrevistadas, pois representam o conjunto do setor.',
      'As unidades afastadas devem ser transferidas ao setor vizinho, onde o percurso é mais concentrado e rápido.',
      'O setor deve ser reclassificado como aglomerado rural, para que o percurso passe a ser feito de forma concentrada.',
    ],
    explanation: 'Tipo do setor descreve a característica do recorte — aqui, ocupação dispersa, com unidades isoladas — e serve para planejar percurso e abordagem, não para reduzir a cobertura nem predeterminar o que será encontrado. Registrar como não localizada unidade que nem foi procurada fabrica uma situação e gera omissão, justamente onde o descritivo indica acessos por todo o perímetro. A pegadinha atrai porque a distância entre porteiras e o prazo apertado tornam o atalho tentador, e porque o rótulo "dispersa" soa como "quase vazia". Amostra de estrada principal não representa o setor em um censo, transferir unidades redesenha a atribuição e reclassificar o tipo não encurta caminho algum.',
  },
];

const counters = new Map<string, number>();

export const IBGE_CES_TECNICOS_A: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces-ct${topicNumber}-${String(next).padStart(2, '0')}`,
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
