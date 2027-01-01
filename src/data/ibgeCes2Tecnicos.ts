import { Question } from '../types';

/**
 * Lote 2 Cesgranrio — Conhecimentos Técnicos CT1–CT19 do IBGE
 * Recenseador (12º Censo Agro 2027): 38 questões difíceis autorais,
 * exatamente 2 por tópico, ids ibge-ces2-ctNN-01/02. Enunciado em dois
 * parágrafos (contextualização de campo com detalhe distrator + comando
 * direto), 5 alternativas paralelas e próximas, explicação que ensina e
 * nomeia a pegadinha. Conteúdo fiel ao programa
 * (ibgeRecenseadorProgram.ts) e ao aprofundamento (ibgeDeepTecnicos.ts),
 * sem números ou regras oficiais além dos que constam do repositório.
 * examInfo.contestId = 'ibge-apm-2026' impede vazamento para outros
 * concursos. Arquivo ainda não integrado ao engine (integração a cargo
 * do coordenador).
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
const CT11 = 'Povos e Comunidades Tradicionais e AIO';
const CT12 = 'Endereço segundo o CNEFE';
const CT13 = 'Coordenadas geográficas e ponto de acesso';
const CT14 = 'Estabelecimento recenseável e produção de subsistência';
const CT15 = 'Atividades e unidades não recenseáveis';
const CT16 = 'Produtor sem área';
const CT17 = 'Situações especiais e formas de exploração';
const CT18 = 'Sigilo estatístico e proteção de dados';
const CT19 = 'Crítica e consistência do questionário';

const SEEDS: Seed[] = [
  // ---------------- CT1 — O IBGE e a produção de informações ----------------
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'Numa reunião no posto censitário, um recenseador veterano propõe que a equipe adote um critério local de classificação: na região, todo quintal com alguma plantação é chamado de “sítio”, e ele considera mais justo contar todos eles como estabelecimentos, ainda que o manual exija apurar atividade e finalidade. Ele lembra que conhece os moradores pelo nome e que o município vizinho, segundo ouviu dizer, seria mais rigoroso na aplicação dos conceitos.\n\nConsiderando a finalidade da produção de informações do IBGE, a conduta adequada é:',
    correct: 'Aplicar o conceito padronizado do manual, pois é a uniformidade de critério entre equipes e municípios que torna os resultados comparáveis.',
    distractors: [
      'Adotar o critério local da equipe, pois a denominação usada pelos moradores retrata melhor a realidade daquela região.',
      'Adotar o critério local apenas nos quintais menores, mantendo o conceito do manual nas unidades de maior produção.',
      'Consultar os moradores sobre o critério preferido, já que são eles os retratados pelos resultados do levantamento.',
      'Alternar o critério conforme o setor, de modo que cada recenseador classifique segundo o costume da sua área.',
    ],
    explanation: 'O dado censitário serve para comparar territórios e períodos, e essa comparação só funciona se todas as equipes aplicarem os mesmos conceitos: quem define o que entra é o manual e o questionário, não o nome local (“sítio”, “roça”, “fazenda”) nem o senso de justiça da equipe. A pegadinha atrai porque o critério local parece mais fiel à realidade e o veterano conhece a região, mas cada adaptação quebra a padronização e faz o município parecer diferente do vizinho por método, não por produção. Restringir o desvio aos quintais pequenos, votar o critério com os moradores ou variar por setor são formas menores do mesmo erro: trocar conceito comum por costume local.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'Durante uma abordagem, um morador observa que o IBGE já acompanha preços e mercado de trabalho ouvindo apenas uma parte selecionada da população, e conclui que o Censo Agro também poderia entrevistar só uma parcela dos produtores de cada setor, estimando o restante. Ele sugere escolher as unidades mais acessíveis pela estrada principal, para a equipe terminar mais cedo e ainda assim “representar” o setor inteiro.\n\nDe acordo com a natureza do Censo Agro, conclui-se que:',
    correct: 'O Censo Agro é investigação censitária e busca todas as unidades do universo definido pelos critérios, sem substituir a cobertura por uma parcela estimada.',
    distractors: [
      'O Censo Agro pode ouvir uma parcela acessível do setor, desde que a estimativa do restante seja feita com cuidado.',
      'O Censo Agro deve ouvir apenas as maiores unidades do setor, porque elas representam a maior parte da produção local.',
      'O Censo Agro pode dispensar as unidades de subsistência, porque pesquisas por parcela já retratam esse perfil de produtor.',
      'O Censo Agro só precisa cobrir todo o setor quando não houver nenhuma pesquisa amostral em andamento no município.',
    ],
    explanation: 'A distinção que abre o tópico é censo × pesquisa amostral: a amostra observa uma parcela selecionada e estima o todo, como fazem levantamentos periódicos de preços e de trabalho; o censo investiga o universo completo definido pelos critérios de recenseabilidade, e é dessa meta que nascem o percurso integral do setor e a atualização da lista. A pegadinha atrai porque o morador cita operações reais do IBGE e porque estimar a partir dos acessíveis parece eficiente, mas os erros centrais do censo são omissão e duplicidade, e deixar unidades de fora por conveniência é omissão programada. Tamanho, venda ou existência de outra pesquisa não redefinem o universo censitário.',
  },

  // ---------------- CT2 — Objetivo, abrangência e referência ----------------
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Um produtor manteve criação de aves durante a primeira metade de 2026 e encerrou a atividade em agosto daquele ano, vendendo o plantel e esvaziando o galpão, que permaneceu sem uso até o fim do ano. Na entrevista, em 2027, ele afirma que, como em 31 de dezembro de 2026 já não havia animal algum, nada deve ser registrado sobre a criação, e mostra o galpão limpo como prova de que a atividade “não existiu” para o censo.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar a atividade ocorrida ao longo do período de 2026 e a condição existente em 31/12/2026, cada informação conforme a referência do item perguntado.',
    distractors: [
      'Omitir qualquer registro da criação, porque a condição de 31/12/2026 é a única referência válida para todos os itens.',
      'Registrar o plantel como existente em 31/12/2026, porque a atividade ocupou a maior parte do ano investigado.',
      'Registrar metade do plantel vendido, como média entre o período de atividade e o galpão vazio do fim do ano.',
      'Transferir o registro da criação para a operação seguinte, quando o produtor decidir retomar a atividade no galpão.',
    ],
    explanation: 'Separe a foto do filme: a data de referência, 31/12/2026, retrata a condição pontual — galpão vazio, sem plantel —, enquanto o período de referência, de 01/01 a 31/12/2026, abrange os fluxos e eventos do ano, incluindo uma atividade encerrada em agosto. A pegadinha atrai porque o galpão limpo é a evidência visível na entrevista e sugere que “nada existiu”, mas atividade encerrada no meio do ano pode contar para o período sem existir na data. Omitir tudo apaga o filme, manter o plantel na foto inventa efetivo, tirar média fabrica número e adiar para a próxima operação desloca o fato de ano: cada item responde à sua própria referência.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Um estabelecimento foi implantado somente no início de 2027: o terreno foi comprado, cercado e plantado depois da virada do ano, e na visita do recenseador a lavoura já está vistosa. O produtor pede que a produção em andamento seja lançada como se fosse de 2026, argumentando que o investimento foi planejado ainda naquele ano e que seria injusto a unidade aparecer sem produção no levantamento.\n\nConsiderando as referências do 12º Censo Agro, o recenseador deve:',
    correct: 'Apurar a unidade sem inventar produção de 2026, registrando cada item conforme o período e a data de referência, ainda que a atividade atual seja vistosa.',
    distractors: [
      'Lançar a produção atual como produção de 2026, porque o planejamento do investimento ocorreu naquele ano.',
      'Lançar parte da produção atual como de 2026, proporcionalmente aos meses de planejamento do empreendimento.',
      'Excluir a unidade de qualquer apuração, porque ela não existia durante o ano investigado pelo levantamento.',
      'Antecipar a data de referência da unidade para o dia da entrevista, de modo a incluir a lavoura já implantada.',
    ],
    explanation: 'Os três tempos não se negociam: coleta em 2027, período de referência em 2026 e data de referência em 31/12/2026. Unidade surgida em 2027 não produziu em 2026, e planejamento ou investimento preparatório não é produção do ano investigado; ao mesmo tempo, a apuração segue o instrumento, sem exclusão automática decidida pelo recenseador nem antecipação de referência. A pegadinha atrai pelo apelo à justiça e pela lavoura vistosa diante dos olhos, que faz o presente parecer o retrato devido. Lançar a safra atual, rateá-la pelos meses de plano ou mover a data são variantes de inventar passado; o correto é registrar fielmente o que cabe em cada referência.',
  },

  // ---------------- CT3 — Estrutura censitária e funções de campo ----------------
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'Numa tarde em que o AOR está em deslocamento entre postos, quem atende a equipe é o ACA, que organiza controles administrativos e confere documentos da base. Um recenseador, diante de uma dúvida sobre o limite do seu setor, pede ao ACA que autorize a coleta de algumas unidades situadas além do perímetro descrito, argumentando que, na ausência do gestor do posto, cabe a quem está presente decidir para o trabalho não parar.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar a dúvida de limite e levá-la ao ACS, seu supervisor direto, pois o apoio administrativo não substitui a supervisão de campo.',
    distractors: [
      'Aceitar a decisão do ACA sobre o limite, porque quem responde pelo posto no momento assume também a supervisão da coleta.',
      'Coletar as unidades além do perímetro por conta própria, já que a ausência do AOR suspende a cadeia de supervisão.',
      'Pedir ao informante mais antigo do ramal que indique onde passa o limite, aproveitando o conhecimento local.',
      'Encerrar o setor sem tratar as unidades da faixa duvidosa, para não depender de nenhuma decisão da estrutura.',
    ],
    explanation: 'Cada função se decora pelo verbo: o AOR gere o posto, o ACA apoia a administração, o ACI apoia a tecnologia, o ACR acompanha postos e produtividade e o ACS supervisiona diretamente o recenseador — é a ele que vão dúvida de campo, de limite e de acesso. A pegadinha atrai porque a presença física do ACA na base imita autoridade para decidir qualquer assunto, e porque esperar parece travar o trabalho. Mas apoio administrativo não vira supervisão de coleta na ausência do gestor, assim como coletar por conta própria, delegar o limite ao morador ou abandonar a faixa duvidosa trocam o procedimento por improviso, omissão ou duplicidade.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'Um recenseador percebe que um colega de setor vizinho vem encerrando registros de unidades que não visitou, copiando respostas de entrevistas anteriores para cumprir o prazo. Ao ser confrontado, o colega pede silêncio em nome da amizade e sugere que, se houver problema, os dois “ajustem” os registros juntos antes da entrega. O recenseador teme ser visto como delator pela equipe do posto.\n\nConsiderando a estrutura censitária, a conduta adequada é:',
    correct: 'Comunicar o desvio à supervisão, pois a qualidade da coleta não se resolve com acordo entre colegas nem com ajuste silencioso de registros.',
    distractors: [
      'Manter silêncio sobre o desvio, porque a relação entre colegas de equipe prevalece sobre o monitoramento de qualidade.',
      'Corrigir sozinho os registros do colega, refazendo as visitas sem comunicar o ocorrido à supervisão do posto.',
      'Aceitar o ajuste conjunto dos registros, desde que os valores copiados pareçam plausíveis para aquelas unidades.',
      'Aguardar o monitoramento de qualidade descobrir o desvio, sem tomar nenhuma iniciativa diante do que presenciou.',
    ],
    explanation: 'Qualidade não é só conferir no fim: o monitoramento existe, mas desvio de procedimento presenciado se comunica à supervisão, e não se “combina” entre colegas. A pegadinha atrai pelo constrangimento social — amizade, medo de parecer delator — e pelas saídas que parecem resolver sem exposição: silenciar, refazer sozinho ou ajustar em dupla. Todas preservam o problema e ainda contaminam registros com dado fabricado ou refeito fora do procedimento. Esperar passivamente o monitoramento também erra, porque quem viu a fabricação de entrevistas e nada fez permitiu que omissão e dado falso seguissem para a base como se fossem coleta.',
  },

  // ---------------- CT4 — Setor, área de trabalho e posto censitário ----------------
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'Em um dia de chuva intensa, um recenseador permaneceu no posto censitário conferindo a lista prévia, organizando anotações e telefonando para alguns produtores do seu setor para combinar visitas. Ao fim do dia, ele propõe registrar o setor como coberto naquela jornada, argumentando que esteve na base da operação, tratou de assuntos do setor e falou com informantes, ainda que sem percorrer o território atribuído.\n\nConsiderando a situação descrita, conclui-se que:',
    correct: 'A presença no posto e os contatos de organização não equivalem à cobertura territorial, que exige o percurso do setor e a apuração em campo.',
    distractors: [
      'O dia no posto conta como cobertura, porque o posto é a base a partir da qual o setor é gerenciado pela equipe.',
      'Os telefonemas aos produtores substituem o percurso, desde que os informantes confirmem os dados por telefone.',
      'A conferência da lista prévia no posto conclui a cobertura, pois a lista reúne as unidades conhecidas do setor.',
      'A chuva transfere automaticamente a cobertura do dia para o posto, dispensando o percurso posterior do trecho.',
    ],
    explanation: 'Posto censitário é base temporária de apoio e gerenciamento; setor é o recorte territorial de coleta, e cobertura é percurso dentro dele, com apuração presencial das unidades. A pegadinha atrai porque o dia foi trabalhado e produtivo — lista conferida, visitas combinadas — e porque o posto concentra a operação, imitando o centro do setor. Mas presença na base não é cobertura realizada: telefonema organiza, não entrevista nem verifica o território, e a lista prévia não esgota o que o percurso pode encontrar. O correto é aproveitar o dia de organização e cumprir o percurso quando possível, comunicando à supervisão o atraso causado pela chuva.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'O setor atribuído a um recenseador é atravessado por uma rodovia: a maior parte das unidades fica perto do posto censitário, mas um trecho menor, do outro lado da pista, exige um desvio longo por estrada de terra. Como esse trecho fica próximo ao posto de outra equipe, o recenseador propõe entregar definitivamente essa parte ao colega da equipe vizinha, por acordo direto entre os dois, e concentrar-se apenas no lado mais acessível.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Manter a responsabilidade pelo setor inteiro que lhe foi atribuído, levando qualquer dificuldade de percurso à supervisão para eventual reorganização.',
    distractors: [
      'Entregar o trecho distante ao colega vizinho, porque a proximidade do outro posto redefine a atribuição do recorte.',
      'Coletar apenas o lado acessível do setor e registrar o trecho distante como área sem unidades a recensear.',
      'Dividir o setor pela rodovia em dois registros próprios, tratando cada lado como um setor independente.',
      'Aguardar que a outra equipe perceba o trecho descoberto e o assuma, sem comunicar a dificuldade encontrada.',
    ],
    explanation: 'Quem delimita onde cada um coleta é o setor atribuído, com mapa e descritivo — não a rodovia, não a distância do posto e não o acordo entre colegas. A pegadinha atrai porque a entrega do trecho parece racional do ponto de vista logístico e o outro posto está mesmo mais perto, mas redesenhar a atribuição por conta própria gera risco de duplicidade, omissão e registro fora do recorte, além de quebrar a responsabilidade sobre a cobertura. Registrar o trecho como vazio sem percurso fabrica ausência, e esperar a outra equipe descobrir o problema abandona a comunicação. Dificuldade real de acesso se leva ao ACS, que pode reorganizar o trabalho pelo procedimento.',
  },

  // ---------------- CT5 — Instrumentos: mapa, descritivo, MME, DMC e manual ----------------
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Ao preparar o percurso, um recenseador nota que a lista de endereços carregada no DMC para o seu setor está vazia, embora a imagem de satélite exibida no aparelho mostre telhados e galpões espalhados pelo território. Ele cogita duas saídas rápidas: concluir que o setor não tem unidades, já que nada foi carregado, ou lançar cada telhado visível na imagem como um estabelecimento a entrevistar.\n\nNesse caso, o recenseador deve:',
    correct: 'Percorrer o setor e verificar em campo o que existe, pois lista vazia não prova inexistência e telhado na imagem não prova estabelecimento.',
    distractors: [
      'Concluir que o setor não tem unidades, porque a lista do DMC reúne tudo o que a operação conhece do território.',
      'Lançar cada telhado da imagem como estabelecimento, porque a imagem é o registro mais recente da área.',
      'Aguardar o carregamento de uma lista completa antes de qualquer percurso, suspendendo o trabalho no setor.',
      'Copiar a lista de endereços do setor vizinho, adaptando os registros ao território que apresenta telhados.',
    ],
    explanation: 'Os instrumentos se complementam e nenhum é infalível: a lista prévia reúne unidades conhecidas por censos anteriores e registros administrativos, de modo que estar vazia não garante território vazio; a imagem ajuda a reconhecer construções e acessos, mas telhado visível não prova atividade nem recenseabilidade. A pegadinha atrai dos dois lados — confiar no vazio do aparelho ou confiar no desenho da imagem — porque ambas as saídas dispensam o percurso. Esperar uma lista perfeita paralisa a operação e copiar a do vizinho inventa cobertura. O procedimento é confrontar os instrumentos, percorrer o setor, apurar o que existe e registrar divergências para a supervisão.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Diante de uma forma de exploração que nunca viu — animais criados em galpões fechados, sem pastagem, com ração comprada de terceiros —, um recenseador decide classificá-la pelo bom senso, concluindo que aquilo “parece indústria” e portanto não deve ser investigado. Ele não consulta o manual, que traz no DMC apenas em versão resumida na tela inicial, nem pergunta ao supervisor, para não demonstrar insegurança diante do produtor.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Consultar o manual para o conceito e o procedimento aplicáveis e, persistindo a dúvida, levá-la ao ACS, sem classificar pelo bom senso.',
    distractors: [
      'Manter a classificação pelo bom senso, porque a experiência de campo substitui o conceito escrito do manual.',
      'Perguntar ao produtor se ele se considera indústria ou produtor rural e registrar a resposta como classificação.',
      'Excluir a unidade do registro até que uma operação futura defina como tratar esse tipo de exploração.',
      'Registrar a unidade apenas se o DMC apresentar alguma crítica automática apontando a atividade encontrada.',
    ],
    explanation: 'É no manual que moram o conceito e o procedimento oficiais; caso não previsto na memória se resolve consultando o manual primeiro e o ACS depois, nunca pelo bom senso ou pela aparência da instalação. A pegadinha atrai porque galpão fechado e ração comprada imitam uma fábrica e porque consultar parece fraqueza diante do produtor, mas situações especiais como o confinamento têm tratamento próprio justamente para não depender de impressão. Delegar a classificação ao informante, excluir até uma operação futura ou esperar crítica do aparelho são formas de abdicar do critério: o DMC registra e apoia, quem classifica é o recenseador pelo manual.',
  },

  // ---------------- CT6 — Lista prévia e atualização de endereços ----------------
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Durante o percurso, o recenseador descobre, atrás de uma faixa de mata, uma estufa nova em plena atividade, ausente da lista prévia, mas encontra a porteira trancada e nenhum responsável no local. Um colega sugere não registrar nada por enquanto: como a unidade não estava carregada no DMC, ela só passaria a existir para a operação quando a lista fosse atualizada pelo sistema, em uma etapa posterior da coleta.\n\nConsiderando a atualização de endereços, conclui-se que:',
    correct: 'A unidade encontrada deve ser incluída e tratada conforme o protocolo da situação, pois a ausência na lista prévia não prova inexistência.',
    distractors: [
      'Nada deve ser registrado até a lista ser atualizada pelo sistema, porque só existe para a coleta o endereço carregado.',
      'A estufa deve ser registrada como entrevistada, com base na atividade visível através da cerca da propriedade.',
      'A estufa deve ser lançada no endereço de outra unidade do ramal, para não criar registro fora da lista prévia.',
      'A porteira trancada encerra a apuração, e a unidade deve ser tratada como inexistente no setor atribuído.',
    ],
    explanation: 'A lista prévia é ponto de partida, não retrato garantido do território: unidade nova encontrada em campo se inclui após verificação e se trata pelo protocolo, inclusive quando o responsável está ausente na primeira tentativa. A pegadinha atrai porque o sistema parece a fonte oficial da existência — se não está carregado, não existe — e porque a porteira trancada oferece um fechamento rápido. Mas ausência na lista não prova inexistência, assim como presença não prova recenseabilidade. Registrar como entrevistada pela observação, pendurar o registro em outro endereço ou declarar inexistência são atalhos que geram dado falso, duplicidade ou omissão.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Ao chegar a um endereço da lista prévia próximo à divisa do setor, o recenseador é informado pelo produtor de que já foi entrevistado dias antes por um colega do setor vizinho, que o abordou pela estrada de acesso. O produtor mostra até o comprovante da visita e pede para não responder tudo de novo. O recenseador cogita apagar o endereço da sua atualização, sem anotação, para não duplicar o trabalho.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar a situação encontrada e comunicá-la à supervisão, sem reentrevistar a unidade nem apagar o endereço sem tratamento.',
    distractors: [
      'Reentrevistar o produtor integralmente, porque o endereço consta da lista prévia do seu próprio setor.',
      'Apagar o endereço da atualização sem anotação, já que a entrevista anterior resolveu a cobertura da unidade.',
      'Copiar as respostas que o produtor lembrar da entrevista anterior e lançá-las como um novo registro do setor.',
      'Transferir o endereço ao setor vizinho por acordo direto com o colega, encerrando a pendência entre os dois.',
    ],
    explanation: 'Endereço da lista encontrado já entrevistado por outra equipe é sinal de possível duplicidade ou de atribuição divergente, e situação assim se registra e se escala à supervisão, que decide o tratamento e a correção dos recortes envolvidos. A pegadinha atrai porque apagar sem anotação parece limpar a pendência e poupar o produtor, mas apaga também o rastro da inconsistência e pode consolidar cobertura no setor errado. Reentrevistar duplica a unidade, copiar respostas de memória fabrica um segundo registro e transferir por acordo redesenha a atribuição. O correto preserva a informação do ocorrido e deixa a decisão para a cadeia de supervisão.',
  },

  // ---------------- CT7 — Navegação, legenda, escala e imagem de satélite ----------------
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'No mapa do setor, uma linha azul fina e sinuosa atravessa a área de coleta, e o recenseador, habituado a mapas rodoviários, interpreta o traço como um caminho vicinal por onde pretende encurtar o percurso. A legenda do documento, impressa no canto da folha, está legível, mas ele não a consulta, confiando na aparência do símbolo e na cor que costuma indicar estrada em outros mapas que já usou.\n\nNesse caso, o recenseador deve:',
    correct: 'Consultar a legenda do mapa para saber o que o símbolo representa antes de planejar o percurso, sem adivinhar o significado pela aparência.',
    distractors: [
      'Seguir a linha azul como caminho, porque a cor azul indica estrada nos mapas de uso comum da região.',
      'Recalcular a escala do mapa, pois é a escala que define o significado de cada símbolo desenhado na folha.',
      'Orientar-se apenas pela seta norte, que também informa quais traços do desenho são caminhos transitáveis.',
      'Descartar o mapa do setor e navegar pela imagem de satélite, onde os caminhos aparecem fotografados.',
    ],
    explanation: 'Cada elemento do mapa tem função própria: a legenda é o dicionário dos símbolos, a escala converte distâncias e a seta norte define a orientação. Linha azul sinuosa pode ser curso d’água, e símbolo não se adivinha pela aparência nem por hábito de outros mapas — consulta-se a legenda do documento em uso. A pegadinha atrai porque a interpretação imediata economiza tempo e o traço “parece” caminho, mas seguir um córrego como estrada desorganiza o percurso e pode gerar trecho de setor sem cobertura. Recalcular escala, olhar o norte ou trocar o mapa pela imagem não responde à pergunta que só a legenda resolve: o que aquele símbolo significa.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'Na imagem de satélite do setor, uma grande estrutura retangular de telhado claro aparece em meio a uma área de vegetação, e o recenseador a marca como provável galpão de produção. Ao chegar ao local, encontra apenas uma quadra poliesportiva coberta de um clube de lazer, sem plantio, criação ou qualquer exploração agropecuária, florestal ou aquícola no terreno, embora o telhado corresponda exatamente ao da imagem.\n\nConsiderando a situação descrita, conclui-se que:',
    correct: 'A imagem ajudou a localizar a construção, mas quem decide o enquadramento é a apuração da atividade e da finalidade encontradas em campo.',
    distractors: [
      'A estrutura deve ser registrada como estabelecimento, porque a imagem de satélite comprovou a existência da construção.',
      'O clube deve ser lançado como unidade produtiva, já que ocupa área ampla em meio à vegetação do setor rural.',
      'A divergência entre imagem e campo autoriza redesenhar o limite do setor, excluindo a área do clube de lazer.',
      'O registro deve aguardar uma imagem mais recente, que confirme se a estrutura passou a abrigar alguma produção.',
    ],
    explanation: 'Imagem de satélite é apoio para reconhecer elementos — estradas, cursos d’água, construções — e comparar com o mapa; ela não prova produção nem redefine limite ou enquadramento. Construção visível pode ser clube, escola ou depósito, e lazer isolado não configura exploração recenseável: quem decide é a apuração de atividade e finalidade em campo, pelos critérios do manual. A pegadinha atrai porque o telhado da imagem “acertou” o local e passa sensação de prova completa, mas acertar a construção não é acertar a classificação. Registrar o clube, redesenhar o perímetro ou esperar nova imagem trocam a verificação de campo por interpretação de desenho.',
  },

  // ---------------- CT8 — Descritivo do setor e cobertura territorial ----------------
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'O descritivo do setor indica, em um dos lados do perímetro, uma área não setorizada que o percurso precisa contornar, sem unidades atribuídas a nenhum recenseador naquele trecho. Ao atravessar a área por um atalho, o recenseador avista duas casas com quintais cultivados e cogita entrevistá-las, argumentando que, se ninguém cobre aquele pedaço, a coleta dele é melhor do que a omissão das famílias.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Respeitar o descritivo, não coletar na área não setorizada por conta própria e registrar o observado para orientação da supervisão.',
    distractors: [
      'Entrevistar as duas casas, porque área sem recenseador atribuído pode ser coberta por quem passar pelo local.',
      'Entrevistar apenas a casa mais próxima do atalho, reduzindo a omissão sem assumir a área inteira.',
      'Incorporar a área ao perímetro do seu setor no mapa, corrigindo o descritivo conforme o terreno encontrado.',
      'Ignorar as casas e também o registro da observação, já que a área não pertence ao seu setor de coleta.',
    ],
    explanation: 'O descritivo amarra a interpretação do mapa: perímetro, setores excluídos e áreas não setorizadas valem mesmo quando o terreno parece “do setor” ou quando ninguém parece cobrir o trecho. Coletar por iniciativa própria em área fora da atribuição gera sobreposição e registro sem recorte válido, ainda que a intenção seja evitar omissão. A pegadinha atrai justamente pelo apelo humanitário — famílias sem visita — e pela proximidade física do atalho. Entrevistar uma casa só ou redesenhar o perímetro são versões menores do mesmo desvio, e o extremo oposto, nem registrar o observado, desperdiça informação útil. O correto é respeitar o descritivo, anotar o que viu e escalar ao ACS.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'Em um trecho do perímetro, o descritivo do setor indica como referência um marco de pedra junto a uma bifurcação de caminhos. Ao chegar ao local, a recenseadora não encontra marco algum: há apenas uma cerca recente de um dos lados e uma árvore isolada do outro. Um morador afirma que o marco “sempre foi” a árvore, e ela cogita adotar a cerca como novo ponto de referência para fechar o perímetro sem atrasar o percurso.\n\nNesse caso, a recenseadora deve:',
    correct: 'Registrar o marco não encontrado e comunicar a divergência ao ACS, mantendo o restante do descritivo sem inventar um novo marco.',
    distractors: [
      'Adotar a cerca recente como marco, porque ela é o elemento físico mais visível junto à bifurcação dos caminhos.',
      'Adotar a árvore indicada pelo morador, porque o conhecimento local substitui o marco desaparecido do descritivo.',
      'Coletar dos dois lados da bifurcação, garantindo que nenhuma unidade fique fora por causa do marco ausente.',
      'Abandonar o trecho do perímetro e encerrar o setor, já que sem o marco o limite se tornou impossível de seguir.',
    ],
    explanation: 'Marco não encontrado é divergência a registrar e escalar, mantendo o restante do descritivo e aguardando orientação — não é licença para eleger um substituto no terreno. A pegadinha atrai porque cerca e árvore são elementos concretos e o morador oferece uma certeza pronta, enquanto o marco descrito virou abstração; mas adotar qualquer um deles redesenha o perímetro por decisão individual e produz limite incompatível com o setor vizinho. Coletar dos dois lados duplica, e abandonar o trecho omite. O procedimento preserva o que o descritivo ainda define, documenta o que sumiu e deixa a redefinição para a supervisão.',
  },

  // ---------------- CT9 — Divisão político-administrativa e geocódigo ----------------
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'A lista prévia de um setor traz uma unidade associada a um município de nome idêntico ao de um município vizinho, situado em outra unidade da federação, do outro lado de um rio que marca a divisa estadual. O recenseador, ao ler apenas o nome do município no registro antigo, conclui que a unidade foi carregada no setor errado e cogita transferi-la para a equipe do estado vizinho, sem conferir os demais instrumentos.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Conferir o geocódigo completo e os instrumentos do setor antes de qualquer conclusão, pois o nome do município, sozinho, não identifica o recorte.',
    distractors: [
      'Transferir a unidade à equipe do estado vizinho, porque o nome do município indica a qual lado do rio ela pertence.',
      'Registrar a unidade nos dois estados, garantindo que ela seja contada em qualquer dos municípios homônimos.',
      'Excluir a unidade da atualização, já que a homonímia torna impossível saber a que município ela pertence.',
      'Alterar o nome do município no registro para o do estado vizinho, corrigindo a lista conforme a leitura feita.',
    ],
    explanation: 'A hierarquia territorial — UF, município, distrito, subdistrito — e o setor estatístico se amarram no geocódigo, que identifica unicamente o setor e reúne seus códigos territoriais. Nome de município repetido em outra UF é justamente o caso em que ler só o nome engana: quem confirma a atribuição é a conferência do geocódigo entre mapa, descritivo e DMC, e não a semelhança do topônimo. A pegadinha atrai porque o rio e a divisa estadual dão uma história pronta para o “erro” da lista. Transferir, duplicar, excluir ou editar o registro a partir dessa leitura são decisões sem conferência; divergência real de código se relata, não se corrige por conta própria.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Ao conferir os instrumentos antes do percurso, um recenseador percebe que o geocódigo exibido no DMC diverge do geocódigo impresso no mapa e no descritivo do seu setor, embora o distrito indicado seja o mesmo nos três. Como a coordenada de uma unidade já visitada caiu exatamente no ponto esperado do terreno, ele conclui que a divergência de código é detalhe burocrático e pretende seguir a coleta sem registrar o fato.\n\nConsiderando a situação descrita, conclui-se que:',
    correct: 'A divergência de geocódigo é inconsistência a conferir e relatar, pois coordenada correta não dispensa a identidade territorial do setor.',
    distractors: [
      'A divergência é irrelevante, porque o distrito coincide nos instrumentos e a coordenada confirmou o local da unidade.',
      'O geocódigo do DMC deve ser editado pelo recenseador até igualar o do mapa, encerrando a divergência no aparelho.',
      'O mapa e o descritivo devem ser descartados, já que o DMC é o instrumento que registra as respostas da coleta.',
      'A coleta deve ser suspensa até o fim da operação, porque setor com código divergente não pode ser percorrido.',
    ],
    explanation: 'Geocódigo é a identidade única do setor: distrito certo com geocódigo errado continua sendo inconsistência, porque é o código do setor que garante atribuição e cobertura corretas e evita duplicidade ou omissão entre recortes vizinhos. Coordenada bem capturada posiciona a unidade, mas não substitui a conferência do código territorial — são registros diferentes. A pegadinha atrai porque dois sinais parecem absolver o terceiro: o distrito coincide e o ponto caiu no lugar certo. Editar o código por conta própria, descartar mapa e descritivo ou paralisar o setor até o fim da operação exageram ou apagam o problema; o correto é conferir os instrumentos e relatar a divergência à supervisão.',
  },

  // ---------------- CT10 — Situação e tipo dos setores censitários ----------------
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Em um setor de situação urbana, o recenseador encontra, lado a lado, um parque municipal amplo, com gramados e árvores ornamentais de lazer, e uma pequena estufa comercial de hortaliças mantida por uma família. Um colega sugere registrar o parque como estabelecimento, pelo tamanho da área verde, e excluir a estufa, por estar em área urbana e ocupar pouco espaço no quarteirão.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar cada local pela atividade e pela finalidade encontradas, sem decidir o enquadramento pelo rótulo urbano do setor nem pelo tamanho da área.',
    distractors: [
      'Registrar o parque como estabelecimento e excluir a estufa, conforme o tamanho de cada área e a situação do setor.',
      'Registrar os dois locais como estabelecimentos, porque ambos mantêm vegetação cuidada dentro do setor urbano.',
      'Excluir os dois locais do levantamento, porque setor de situação urbana não comporta unidade de produção.',
      'Transferir a estufa para o setor rural vizinho, onde a produção de hortaliças seria reconhecida pelo censo.',
    ],
    explanation: 'Situação do setor é característica do recorte — urbano ou rural — e organiza a operação, mas não decide enquadramento: setor urbano não exclui automaticamente unidade produtiva, e área verde ampla de lazer não vira estabelecimento pelo tamanho. Quem decide é a apuração de atividade e finalidade de cada local, pelos critérios de recenseabilidade. A pegadinha atrai porque os dois sinais visuais apontam ao contrário do critério: o parque impressiona pela extensão e a estufa parece pequena demais para o quarteirão urbano. Registrar ambos, excluir ambos ou transferir a estufa são variantes de decidir pelo rótulo do setor e pela aparência, em vez de separar dado do setor e dado da unidade.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Uma equipe recebe um setor de tipo especial, com procedimento de abordagem próprio em razão das características do recorte. Um recenseador, supondo que todas as unidades dali desenvolvem a mesma atividade, propõe pré-preencher os itens de produção dos questionários com as respostas da primeira entrevista, apenas confirmando os dados com cada informante para ganhar tempo no percurso.\n\nConsiderando a situação descrita, conclui-se que:',
    correct: 'O tipo do setor orienta a abordagem, mas não predetermina as respostas: cada unidade deve ser apurada pelo questionário, com seu informante.',
    distractors: [
      'O pré-preenchimento é adequado, porque setor de tipo especial reúne unidades de atividade necessariamente idêntica.',
      'O pré-preenchimento é adequado apenas nos itens de produção, mantendo a apuração individual dos demais itens.',
      'As entrevistas podem ser dispensadas no setor especial, bastando aplicar o procedimento de abordagem previsto.',
      'As respostas da primeira unidade podem ser copiadas se o informante seguinte não contestar os dados apresentados.',
    ],
    explanation: 'Tipo do setor indica característica específica do recorte e pode exigir procedimento próprio de abordagem, mas não substitui o critério de recenseabilidade nem predetermina o conteúdo das entrevistas. A pegadinha atrai porque a homogeneidade suposta do recorte parece autorizar um atalho de preenchimento, e confirmar com o informante soa como apuração; na prática, apresentar resposta pronta induz concordância e fabrica dado igual para unidades diferentes. Copiar só a produção, dispensar entrevistas ou aceitar o silêncio como confirmação são graus do mesmo erro. Cada unidade se apura pelo fluxo do questionário, com as respostas do seu próprio informante.',
  },

  // ---------------- CT11 — Povos e Comunidades Tradicionais e AIO ----------------
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Durante a coleta em uma comunidade tradicional, um informante declara pertencer à comunidade, embora seu nome não conste da relação de famílias apresentada pela liderança na articulação do acesso. Um colega sugere corrigir o registro para “não pertencente”, argumentando que a relação oficial da liderança é mais confiável do que a declaração individual e que manter a divergência prejudicaria a organização da AIO.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar a autodeclaração do informante sem corrigi-la, pois o pertencimento é autodeclaratório e não se infere de relação de terceiros.',
    distractors: [
      'Corrigir o registro conforme a relação da liderança, porque ela representa oficialmente a comunidade no território.',
      'Registrar o pertencimento como duvidoso e deixar o item em branco, até a liderança confirmar a situação da família.',
      'Perguntar aos vizinhos se o informante pertence à comunidade e registrar a opinião predominante do entorno.',
      'Excluir o informante da coleta da AIO, já que a divergência de pertencimento impede o registro da unidade.',
    ],
    explanation: 'Pertencimento a povo ou comunidade tradicional é autodeclaratório: vale a declaração do informante, registrada sem correção nem julgamento, e não se infere por aparência, localidade, vizinho ou liderança. A relação apresentada na articulação do acesso organiza a entrada da equipe, mas não define a identidade de cada morador. A pegadinha atrai porque a lista da liderança parece documento oficial e a divergência soa como erro a limpar para a AIO “fechar”, mas corrigir a autodeclaração substitui o critério pelo juízo de terceiros. Deixar em branco, votar com vizinhos ou excluir o informante também apagam a declaração que o instrumento manda registrar fielmente.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Para viabilizar a coleta em uma comunidade tradicional de difícil acesso, uma instituição parceira ajudou na articulação com as lideranças e cedeu transporte até o local. No início das entrevistas, o técnico da instituição pede para permanecer dentro das casas durante as conversas e anotar as respostas de produção, a fim de montar um relatório próprio de acompanhamento das famílias atendidas por seus projetos.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Agradecer o apoio de acesso e realizar as entrevistas com cada informante sem a presença do técnico anotando respostas, preservando o sigilo das informações.',
    distractors: [
      'Permitir a presença do técnico nas entrevistas, porque quem articulou o acesso tem direito de acompanhar a coleta.',
      'Permitir as anotações do técnico apenas nas unidades atendidas pelos projetos da instituição parceira.',
      'Entregar ao técnico, ao fim do dia, um resumo das respostas coletadas, em retribuição ao transporte cedido.',
      'Suspender a coleta na comunidade, já que a participação da instituição parceira inviabiliza a operação no local.',
    ],
    explanation: 'Articulação de acesso e sigilo são eixos diferentes do mesmo procedimento: lideranças e instituições ajudam a combinar entrada, caminho e horários, mas a entrevista é com cada informante e a informação individualizada é sigilosa, de finalidade exclusivamente estatística. A pegadinha atrai pela gratidão devida ao apoio logístico e pela aparência de parceria legítima, mas presença de terceiro anotando respostas constrange o informante e divulga dado que não pode circular. Limitar a anotação às famílias dos projetos ou entregar resumo ao fim do dia mantém a violação em escala menor, e suspender a coleta puniria a comunidade por um pedido que basta recusar com respeito.',
  },

  // ---------------- CT12 — Endereço segundo o CNEFE ----------------
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Uma unidade produtiva fica em ramal sem placa e sem CEP conhecido pelos moradores, e o DMC sinaliza o componente vazio ao salvar o endereço. Para o sistema aceitar o registro sem pendência, um colega sugere lançar o CEP do posto censitário, que ele sabe de cor, ou copiar o CEP de uma unidade vizinha já registrada na mesma estrada, argumentando que algum código é melhor do que nenhum.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar os componentes reais do endereço, com a forma local que individualize a unidade, sem inventar nem copiar CEP de outro local.',
    distractors: [
      'Lançar o CEP do posto censitário, porque um código válido no sistema é melhor do que o componente vazio.',
      'Copiar o CEP da unidade vizinha, já que endereços da mesma estrada compartilham a mesma área postal.',
      'Deixar o endereço inteiro em branco, porque sem CEP o registro de localização perde a utilidade para a operação.',
      'Usar o nome do produtor como componente do endereço, compensando a ausência do código postal conhecido.',
    ],
    explanation: 'Endereço segundo o CNEFE serve para localizar e individualizar a unidade: prioriza-se a forma oficial e, sem ela, usa-se a forma local que individualize — nunca se inventa logradouro, número ou CEP, nem se copia o do vizinho ou o do posto. A pegadinha atrai porque o sistema sinaliza o vazio e um código “válido” parece resolver a pendência, mas CEP emprestado aponta para outro lugar e corrompe a localização que o endereço deveria garantir. Deixar tudo em branco desperdiça os componentes reais disponíveis, e usar nome de pessoa como referência é vedado. O teste do bom endereço é outra pessoa encontrar o mesmo acesso só com o registro.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Para registrar o endereço de uma unidade em ramal sem numeração, o recenseador escolhe como ponto de referência “ao lado do caminhão vermelho”, veículo que estava estacionado junto à porteira no momento da visita. O produtor avisa que o caminhão é de um freteiro e sai para entregas quase todos os dias, ficando o local sem nenhum veículo na maior parte do tempo, embora haja uma caixa d’água elevada e fixa a poucos metros da entrada.\n\nConsiderando os critérios de endereço do CNEFE, conclui-se que:',
    correct: 'A referência deve ser fixa, visível e útil, como a caixa d’água elevada, e não um elemento temporário que desaparece do local.',
    distractors: [
      'A referência ao caminhão é adequada, porque ele estava visível no momento em que o endereço foi registrado.',
      'A referência deve ser o nome do freteiro dono do caminhão, que os moradores do ramal conhecem bem.',
      'Nenhuma referência deve ser registrada, porque em ramal sem numeração o endereço não pode ser individualizado.',
      'A referência deve mencionar o caminhão e a caixa d’água, acumulando elementos para compensar a mobilidade de um deles.',
    ],
    explanation: 'Ponto de referência precisa ser fixo, visível e útil para que outra pessoa encontre o mesmo acesso depois: referência temporária, como veículo que sai todos os dias, não individualiza e ainda induz a procurar o elemento errado. A pegadinha atrai porque o caminhão vermelho é o elemento mais chamativo da cena da visita e parece a melhor marca do lugar, mas o endereço é feito para o futuro, não para a fotografia do momento. Usar o nome do freteiro viola a proibição de identificar pessoa na referência, omitir tudo abandona a individualização possível e acumular o elemento móvel com o fixo mantém a parte que engana. A caixa d’água elevada cumpre os três critérios.',
  },

  // ---------------- CT13 — Coordenadas geográficas e ponto de acesso ----------------
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Ao anotar manualmente os valores exibidos na tela para conferência posterior, um recenseador percebe que o ponto plotado caiu muito longe do setor, embora a captura tenha sido feita na entrada da sede. Comparando os números, ele nota que os valores de latitude e longitude foram transcritos em ordem trocada na anotação, e um colega sugere simplesmente aceitar o ponto plotado, já que os dois números “estão lá”, apenas invertidos.\n\nNesse caso, o recenseador deve:',
    correct: 'Verificar cada coordenada com seu eixo e seu sinal e registrar o ponto de acesso correto, sem aceitar a posição gerada pela inversão dos valores.',
    distractors: [
      'Aceitar o ponto plotado, porque os dois valores foram capturados no local e a ordem entre eles não altera a posição.',
      'Inverter também o sinal dos dois valores, compensando a troca de ordem feita na transcrição manual.',
      'Apagar a coordenada do registro, já que endereço e geocódigo bastam para localizar a unidade entrevistada.',
      'Deslocar o ponto no mapa até a entrada da sede, arrastando o marcador para o local aproximado da visita.',
    ],
    explanation: 'Latitude e longitude são eixos diferentes: latitude mede a posição ao norte ou ao sul do Equador, longitude a leste ou a oeste de Greenwich, e trocar os valores entre si gera um ponto em outro lugar do planeta, ainda que os números sejam os mesmos. A pegadinha atrai porque “os dois números estão lá” soa como informação completa, mas coordenada é par ordenado com eixo e sinal, e ponto preciso no lugar errado continua errado. Inverter sinais compensa um erro com outro, apagar a coordenada abandona um registro exigido e arrastar o marcador fabrica posição aproximada. O correto é conferir eixo e sinal e registrar o acesso real da unidade.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Em uma unidade de área extensa, o produtor pede que a coordenada seja capturada no meio do talhão principal, argumentando que aquele ponto representa melhor o estabelecimento do que a porteira de entrada, que fica num canto da propriedade junto à estrada. A sede, com galpão e moradia, está próxima a essa entrada, e é por ali que veículos e visitas chegam à unidade.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Capturar a coordenada manualmente no ponto de acesso da unidade, preferencialmente na entrada da sede, conferindo mapa e terreno.',
    distractors: [
      'Capturar a coordenada no meio do talhão, porque o centro geométrico representa melhor a área do estabelecimento.',
      'Capturar a coordenada no ponto mais alto da propriedade, de onde se avista a maior parte das terras da unidade.',
      'Registrar a média entre a entrada e o centro do talhão, equilibrando acesso e representatividade da área.',
      'Aceitar o ponto automático exibido pelo aparelho, qualquer que seja o local em que ele tenha sido gerado.',
    ],
    explanation: 'A coordenada do Censo Agro representa o ponto de acesso da unidade, preferencialmente a entrada da sede, capturada manualmente no local e conferida com mapa e terreno — ela serve para chegar à unidade, não para marcar o centro da área. A pegadinha atrai porque o meio do talhão parece “mais representativo” do estabelecimento e o produtor defende esse ponto com convicção, mas quem usar o registro depois precisará encontrar a entrada, não o meio da lavoura. Ponto mais alto, média entre dois pontos e aceitação cega do automático são variantes de trocar o critério de acesso por impressão de representatividade ou por comodidade do equipamento.',
  },

  // ---------------- CT14 — Estabelecimento recenseável e subsistência ----------------
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Uma família mantém, em área própria, cultivo de hortaliças e criação de galinhas cuja produção sustenta a maior parte da alimentação da casa; o excedente ocasional é doado a parentes e vizinhos, sem qualquer venda. Um colega conclui que a unidade não deve ser investigada, porque, sem comercialização e com doação do que sobra, não haveria atividade econômica a retratar no levantamento.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar a unidade pelos critérios de recenseabilidade, pois a produção voltada à subsistência familiar pode caracterizar exploração investigada, mesmo sem venda.',
    distractors: [
      'Excluir a unidade do levantamento, porque só a produção destinada à venda configura atividade econômica recenseável.',
      'Registrar a unidade apenas se a família passar a vender o excedente, transformando a doação em comercialização.',
      'Lançar o valor estimado das doações como se fosse venda, para a produção aparecer nos resultados do censo.',
      'Registrar somente a criação de galinhas, porque cultivo de hortaliças para consumo próprio é atividade doméstica.',
    ],
    explanation: 'Estabelecimento recenseável é unidade de produção ou exploração agropecuária, florestal ou aquícola voltada à venda ou à subsistência: venda não é requisito único, e horta que sustenta a família difere de horta de lazer justamente pela finalidade, que se apura perguntando, não olhando de fora. A pegadinha atrai porque a ausência de dinheiro circulando — e ainda a doação do excedente — imita atividade sem relevância econômica, mas o peso da produção de subsistência é parte do retrato que o censo busca. Condicionar o registro a venda futura, converter doação em venda fictícia ou fatiar a unidade por tipo de produto são formas de apagar ou inventar finalidade.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'O responsável por uma unidade de cultivo e criação regularmente conduzida apresenta um documento de registro formal da atividade em nome de uma firma familiar e afirma que, por se tratar de empresa, e não de produtor pessoa física, o estabelecimento não deveria ser entrevistado pelo Censo Agro. A exploração é conduzida no local, com plantio, criação e venda da produção ao longo do ano investigado.\n\nConsiderando o conceito de estabelecimento recenseável, conclui-se que:',
    correct: 'A forma jurídica não decide sozinha o enquadramento: apura-se a exploração conduzida, pelos critérios do manual, seja o responsável pessoa física ou firma.',
    distractors: [
      'A unidade deve ser excluída, porque o Censo Agro investiga apenas produtores pessoas físicas, sem registro formal.',
      'A unidade deve ser registrada apenas na parte conduzida sem documento, separando a firma da exploração real.',
      'O registro deve ser feito em nome do contador da firma, que representa formalmente a atividade perante terceiros.',
      'A entrevista deve aguardar o encerramento formal da firma, para a unidade voltar a ser tratada como produção familiar.',
    ],
    explanation: 'Tamanho, localização, forma jurídica e valor não definem sozinhos o enquadramento: o que caracteriza o estabelecimento é a unidade de produção ou exploração conduzida, apurada pela abordagem e pelo questionário segundo os critérios do manual. A pegadinha atrai porque o documento formal da firma imita uma fronteira entre “empresa” e “produção rural”, como se o papel mudasse a natureza da exploração que acontece no terreno. Excluir a unidade, fatiá-la pela parte documentada, trocar o informante pelo contador ou esperar o fim da firma são decisões pelo rótulo jurídico. Produtor é quem conduz a exploração, proprietário é o dono do bem e estabelecimento é a unidade explorada — três papéis que não se confundem.',
  },

  // ---------------- CT15 — Atividades e unidades não recenseáveis ----------------
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Num viveiro de mudas, parte das bancadas é ocupada por mudas produzidas no próprio local, a partir de sementes e estaquia conduzidas pelo responsável, e parte por mudas prontas compradas de um fornecedor e apenas revendidas aos clientes. O dono pede que todo o movimento do viveiro seja lançado como produção, argumentando que, para o cliente, não há diferença entre a muda produzida e a muda revendida.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar a produção realizada no local e não tratar a revenda de mudas compradas como produção própria, analisando cada atividade pelo que ela é.',
    distractors: [
      'Lançar todo o movimento como produção, porque o viveiro é um único negócio e o cliente não distingue as mudas.',
      'Excluir o viveiro inteiro do levantamento, porque a presença de revenda contamina a atividade produtiva do local.',
      'Registrar a revenda como produção e excluir as mudas próprias, que ainda não geraram receita para o negócio.',
      'Lançar metade do movimento como produção, dividindo o resultado entre as bancadas próprias e as compradas.',
    ],
    explanation: 'A fronteira mais cobrada do tópico é produzir × revender: viveiro produtor não é loja revendedora, ainda que ocupem o mesmo endereço e vendam o mesmo produto na prateleira. Muda produzida no local é exploração investigada; muda comprada pronta e revendida é comércio, e produto exposto não prova produção no local. A pegadinha atrai porque o negócio é um só e a muda é indistinguível para o cliente, mas o censo apura a atividade, não a vitrine. Excluir tudo por causa da revenda comete o erro espelhado, inverter as parcelas troca os papéis e dividir ao meio inventa proporção: cada atividade se analisa pelo que é, com as três perguntas — há produção, qual a finalidade, os critérios são atendidos.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Num mesmo endereço funcionam uma loja de rações e insumos, que revende produtos comprados de distribuidores, e, nos fundos do terreno, uma criação de porcos conduzida pelo mesmo dono, com animais engordados e vendidos ao longo do ano. Um colega sugere excluir o endereço inteiro do levantamento, porque a fachada comercial mostraria que ali funciona um comércio, e não uma unidade de produção.\n\nConsiderando as atividades investigadas, conclui-se que:',
    correct: 'A loja não configura exploração recenseável, mas sua presença não exclui a criação conduzida nos fundos, que deve ser apurada pelos critérios.',
    distractors: [
      'O endereço inteiro deve ser excluído, porque a atividade comercial da fachada define a natureza do local.',
      'O endereço inteiro deve ser incluído como produção, somando a revenda de insumos à criação de porcos.',
      'A criação deve ser registrada como parte da loja, já que os animais consomem ração vendida no próprio comércio.',
      'A apuração deve aguardar o fechamento da loja, para a criação aparecer como atividade principal do endereço.',
    ],
    explanation: 'Atividades que coexistem no mesmo endereço se analisam cada uma pelo que é: comércio no local não exclui a produção, e produção não inclui o comércio. Loja que revende insumos comprados não é exploração recenseável, mas a criação conduzida nos fundos, com engorda e venda, é atividade investigada e se apura pelos critérios. A pegadinha atrai porque a fachada comercial domina a primeira impressão e o dono é o mesmo, sugerindo uma natureza única para o endereço. Excluir tudo apaga a criação, incluir tudo transforma revenda em produção, fundir os registros mistura os papéis e esperar o fechamento da loja adia uma apuração que o campo já pode fazer.',
  },

  // ---------------- CT16 — Produtor sem área ----------------
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Durante todo o ano de 2026, uma coletora de sementes nativas trabalhou em matas de terceiros e em áreas públicas, vendendo o material coletado a viveiros da região, sem manter área própria ou ocupada. Somente em janeiro de 2027, já na época da coleta, ela comprou um pequeno lote e começou a preparar o terreno. Um colega afirma que, por agora ter terra, ela não pode mais ser tratada na apuração da atividade exercida em 2026.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar a atividade exercida no período de 2026 considerando a condição de sem área na data de referência, sem reclassificar pela situação do dia da entrevista.',
    distractors: [
      'Descartar a atividade de 2026, porque a compra do lote em 2027 encerrou a condição de produtora sem área.',
      'Atribuir o lote comprado em 2027 como área da exploração de 2026, completando o registro com a terra atual.',
      'Registrar a coletora apenas como proprietária do novo lote, ignorando a coleta de sementes do ano investigado.',
      'Somar as matas de terceiros onde coletou como área ocupada por ela, para o registro não ficar sem área.',
    ],
    explanation: 'No produtor sem área, as referências se separam: a condição de não manter área própria ou ocupada é a da data de referência, 31/12/2026, e a atividade produtiva é a exercida no período de 2026. A compra do lote em janeiro de 2027 muda o presente da entrevistada, não o retrato do ano investigado. A pegadinha atrai porque a terra recém-comprada é o fato visível na visita e parece corrigir a “falta” de área, mas classificar pela situação do dia da entrevista desloca as duas referências. Descartar a atividade gera omissão, retroagir o lote inventa área em 2026 e somar matas de terceiros atribui ao produtor terra que ele nunca ocupou.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Um transportador passa o ano recolhendo leite nas fazendas da região e entregando o produto ao laticínio, cobrando pelo frete, sem manter área própria ou ocupada e sem conduzir criação ou cultivo por conta própria. Ao saber que o censo investiga também produtor sem área, ele pede para ser registrado nessa condição, argumentando que trabalha com produção agropecuária todos os dias e não possui terra.\n\nConsiderando o conceito de produtor sem área, conclui-se que:',
    correct: 'A ausência de área não basta: é preciso apurar se há atividade de produção conduzida pelo próprio trabalhador, e não apenas serviço prestado a terceiros.',
    distractors: [
      'O transportador deve ser registrado como produtor sem área, porque trabalha diariamente com produto agropecuário.',
      'O transportador deve ser registrado como produtor sem área apenas nos meses em que o frete é mais frequente.',
      'A produção de leite das fazendas atendidas deve ser atribuída ao transportador, que a movimenta até o laticínio.',
      'O laticínio deve ser registrado como produtor sem área, já que recebe a produção sem manter as fazendas fornecedoras.',
    ],
    explanation: 'Produtor sem área desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência — a falta de terra não inclui nem exclui automaticamente, e serviço prestado a terceiros não é, sem apuração, produção própria. O transportador movimenta o leite alheio e cobra pelo frete; quem conduz a exploração são as fazendas fornecedoras. A pegadinha atrai porque ele reúne os dois sinais superficiais do conceito — sem terra e lidando com produto agropecuário —, mas falta o elemento central: conduzir produção. Registrar por frequência de frete, atribuir-lhe o leite das fazendas ou deslocar a condição ao laticínio são formas de classificar pelo rótulo, sem apurar a natureza da atividade nos critérios do manual.',
  },

  // ---------------- CT17 — Situações especiais e formas de exploração ----------------
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Um mesmo produtor mantém duas áreas de cultivo separadas por vários quilômetros, sem continuidade entre elas, administradas pela mesma pessoa de confiança e registradas sob o mesmo nome. Na entrevista, ele afirma que, sendo o mesmo dono e o mesmo administrador, as duas áreas formam necessariamente um único estabelecimento, e pede um só questionário reunindo as produções dos dois locais.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar os fatos da organização das áreas e aplicar os critérios do manual em conjunto, sem decidir pela identidade do dono ou do administrador isoladamente.',
    distractors: [
      'Aceitar um único questionário, porque mesmo dono e mesmo administrador definem um só estabelecimento.',
      'Exigir dois questionários de imediato, porque áreas sem continuidade formam sempre estabelecimentos distintos.',
      'Aceitar a declaração do produtor como decisão final, já que ele conhece a organização das próprias áreas.',
      'Reunir as áreas apenas se houver estrada ligando os dois locais, pois a ligação física cria a continuidade exigida.',
    ],
    explanation: 'Áreas não contínuas só formam um estabelecimento se cumprirem simultaneamente os critérios do manual: mesmo produtor não basta, declaração do produtor não decide sozinha e contiguidade, administrador ou matrícula não definem a unidade isoladamente. A pegadinha atrai porque dono e administrador únicos dão sensação de unidade evidente — e o pedido de um só questionário parece simplificar o trabalho —, mas situação especial se resolve apurando os fatos de organização e aplicando a regra em conjunto. Exigir dois questionários pela simples separação comete o erro espelhado, transformar indício em regra, e eleger a estrada como critério inventa uma condição que o manual não colocou sozinha.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Uma empresa mantém galpões de confinamento onde engorda animais próprios para venda, comprando toda a ração de terceiros e sem manter pastagens. O responsável afirma que a operação é industrial, com estrutura de fábrica e funcionários uniformizados, e que portanto não deve ser investigada pelo Censo Agro, que trataria apenas de fazendas com terra e pasto.\n\nConsiderando as situações especiais de exploração, conclui-se que:',
    correct: 'A exploração deve ser apurada pelo que é conduzido no local, sem classificar pelo rótulo industrial nem exigir pastagem própria para investigar a criação.',
    distractors: [
      'A unidade deve ser excluída, porque confinamento com ração comprada é atividade industrial, fora do censo agropecuário.',
      'A unidade deve ser registrada apenas se a empresa adquirir pastagens, passando a ter estrutura de fazenda tradicional.',
      'A produção deve ser atribuída aos fornecedores de ração, que sustentam materialmente a engorda dos animais.',
      'Os animais devem ser registrados nas fazendas de origem, onde nasceram, e não no local onde são engordados.',
    ],
    explanation: 'Indústria com atividade agropecuária e confinamento são situações especiais previstas justamente para serem apuradas pela exploração conduzida, e não classificadas pelo rótulo: galpão, uniforme e ração comprada não apagam o fato de haver criação e engorda de animais próprios para venda. A pegadinha atrai porque a estrutura imita uma fábrica e a ausência de pasto quebra a imagem clássica de fazenda, mas o censo investiga a atividade e a forma de exploração, não a paisagem. Excluir a unidade, condicionar o registro à compra de pastagem, atribuir a produção aos fornecedores de ração ou devolvê-la às fazendas de origem deslocam ou apagam a exploração real; dúvida de enquadramento se resolve com manual e supervisão.',
  },

  // ---------------- CT18 — Sigilo estatístico e proteção de dados ----------------
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Após a entrevista, um produtor pede ao recenseador uma declaração do IBGE confirmando a área e a produção que acabou de declarar, para juntar como prova em uma disputa administrativa sobre a posse da terra. Ele argumenta que os dados são dele, que foi ele quem os forneceu e que um papel timbrado apenas confirmaria a verdade do que foi registrado no questionário.\n\nNesse caso, o recenseador deve:',
    correct: 'Recusar a declaração, explicando que a informação prestada ao IBGE é sigilosa, de finalidade exclusivamente estatística, e não serve de certidão nem de prova.',
    distractors: [
      'Emitir a declaração solicitada, porque os dados pertencem ao produtor que os forneceu durante a entrevista.',
      'Emitir a declaração apenas com a área declarada, omitindo a produção para preservar parte do sigilo estatístico.',
      'Entregar uma cópia do questionário ao produtor, para que ele mesmo apresente o documento onde precisar.',
      'Confirmar verbalmente os dados à autoridade do processo, sem emitir documento, como forma de ajudar o produtor.',
    ],
    explanation: 'A garantia que sustenta a entrevista é legal: pela Lei nº 5.534/1968, a informação prestada ao IBGE é sigilosa e destina-se exclusivamente a fins estatísticos, não servindo de certidão nem de prova em processo administrativo, fiscal ou judicial. A pegadinha atrai porque o pedido parece justo — os dados são do próprio produtor e confirmariam a verdade —, mas transformar o censo em fonte de prova destruiria a confiança que permite declarar sem medo de uso contra si. Emitir declaração parcial, entregar cópia do questionário ou confirmar verbalmente são divulgações em graus diferentes do mesmo dado individualizado; o correto é recusar com respeito e explicar a finalidade estatística.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Com o prazo apertado, um colega pede emprestadas as credenciais de acesso ao DMC de outro recenseador para adiantar o lançamento de registros enquanto o dono do aparelho está em campo. Ele garante que usará o acesso apenas para os questionários da equipe e que ninguém perceberá a troca, já que os dados lançados serão os mesmos que o colega lançaria ao retornar ao posto.\n\nConsiderando o sigilo e a proteção de dados, a conduta adequada é:',
    correct: 'Não compartilhar credenciais nem lançar registros em nome de outro, mantendo cada acesso individual e a responsabilidade sobre os dados coletados.',
    distractors: [
      'Compartilhar as credenciais apenas dentro da equipe, porque os dados lançados serão os mesmos de qualquer forma.',
      'Compartilhar as credenciais se o colega prometer não abrir questionários de unidades que não visitou pessoalmente.',
      'Enviar fotos das telas dos questionários pelo celular pessoal, para o colega adiantar os lançamentos à distância.',
      'Deixar o aparelho desbloqueado no posto, de modo que qualquer membro da equipe possa concluir os registros pendentes.',
    ],
    explanation: 'Sigilo também é conduta operacional: não se compartilham credenciais, não se envia questionário por canal pessoal e não se expõe o aparelho com dados individualizados, porque o acesso individual é o que vincula cada registro a quem coletou e protege a confidencialidade do que foi confiado. A pegadinha atrai porque o empréstimo parece inofensivo — mesma equipe, mesmos dados, prazo apertado —, mas registro lançado sob identidade alheia quebra a rastreabilidade e abre a base a quem não responde por ela. Promessa de uso restrito, foto de tela pelo celular pessoal e aparelho desbloqueado são exposições equivalentes; o correto é cada recenseador lançar os próprios registros com o próprio acesso, comunicando à supervisão o atraso.',
  },

  // ---------------- CT19 — Crítica e consistência do questionário ----------------
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Durante a entrevista com um produtor idoso que trabalha apenas com a família, o recenseador presume que não há mão de obra contratada na unidade e cogita pular o detalhamento sobre pessoal ocupado, para encurtar a conversa e não cansar o informante. O fluxo do DMC, porém, apresenta os itens na sequência prevista a partir das respostas já dadas, e o produtor ainda não foi perguntado sobre o assunto.\n\nNesse caso, o recenseador deve:',
    correct: 'Seguir o fluxo do questionário e perguntar os itens previstos, sem pular detalhamento por presunção sobre a situação da unidade.',
    distractors: [
      'Pular o detalhamento de pessoal ocupado, porque a idade do produtor e o trabalho familiar dispensam a pergunta.',
      'Preencher os itens de pessoal com zero por conta própria, já que a presunção do recenseador é bem fundamentada.',
      'Perguntar apenas se há empregados permanentes, omitindo os demais itens do fluxo para encurtar a entrevista.',
      'Deixar os itens em branco e decidir o preenchimento no posto, conforme o perfil das outras unidades do setor.',
    ],
    explanation: 'O fluxo do questionário também é regra: ele define o que perguntar, pular e detalhar conforme as respostas do informante, e não conforme a presunção de quem coleta. Produtor idoso em trabalho familiar pode ter diarista em época de colheita, e só a pergunta revela isso. A pegadinha atrai porque pular o item parece gentileza com o informante e economia de tempo, mas presunção registrada vira dado: lançar zero por conta própria, perguntar só parte do fluxo ou decidir no posto pelo perfil dos vizinhos são formas de substituir a declaração pela expectativa do recenseador. Consistência começa antes da crítica, com o conceito certo aplicado à pergunta certa.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Ao fim da semana, um recenseador acumula pendências de consistência em vários registros e, para entregar o setor como concluído dentro do prazo, cogita simplesmente apagar as pendências apontadas pelo DMC, sem tratar as divergências. Ele argumenta que as entrevistas foram feitas, que os produtores responderam de boa-fé e que pendência registrada só atrasaria a equipe e prejudicaria sua avaliação de produtividade.\n\nConsiderando a crítica e a consistência do questionário, conclui-se que:',
    correct: 'As pendências devem ser registradas com precisão e sanadas pelo procedimento, com orientação do sistema e da supervisão, e não apagadas para fechar o setor.',
    distractors: [
      'As pendências podem ser apagadas, porque as entrevistas realizadas de boa-fé dispensam a conferência de consistência.',
      'As pendências podem ser apagadas se os valores envolvidos forem pequenos em relação ao total do setor coletado.',
      'Os registros com pendência devem ser excluídos da base, para o setor ser entregue apenas com questionários limpos.',
      'As divergências devem ser ajustadas por média dos valores declarados, destravando o DMC sem novo contato com informantes.',
    ],
    explanation: 'Crítica automática do DMC sinaliza divergência para tratamento em campo, e pendência se registra com precisão e se sana pelo procedimento — confirmar com o informante quando cabível e seguir a orientação do sistema e da supervisão. Esconder pendência é pior do que registrá-la, porque entrega dado inconsistente como se estivesse conferido. A pegadinha atrai porque o prazo e a avaliação de produtividade pressionam pelo fechamento, e a boa-fé das respostas parece absolver a divergência, mas consistência não mede intenção: mede coerência entre respostas, endereço e coordenada. Apagar, excluir registro ou ajustar por média são maneiras de fabricar limpeza; o correto expõe a pendência e a resolve pelo caminho previsto.',
  },
];

const counters = new Map<string, number>();

export const IBGE_CES2_TECNICOS: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces2-ct${topicNumber}-${String(next).padStart(2, '0')}`,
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
