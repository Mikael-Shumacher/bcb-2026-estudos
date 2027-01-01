import { Question } from '../types';

/**
 * Lote 3 Cesgranrio — Conhecimentos Técnicos CT1–CT19 do IBGE
 * Recenseador (12º Censo Agro 2027): 57 questões difíceis autorais,
 * exatamente 3 por tópico, ids ibge-ces3-ctNN-01/02/03. Enunciado em
 * dois parágrafos (contextualização de campo com detalhe distrator +
 * comando direto), 5 alternativas paralelas e próximas, explicação
 * formatada que ensina e nomeia a pegadinha. Conteúdo fiel ao programa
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
    statement: 'Ao fim da entrevista, um produtor pede ao recenseador que encaminhe suas respostas ao órgão de fiscalização do município, pois quer provar que sua área está regular e, de quebra, que o vizinho planta em faixa que não deveria. Ele oferece cópia dos documentos da propriedade, diz que confia na equipe por ela usar colete oficial e argumenta que, se o IBGE já coletou tudo, bastaria repassar o registro a quem fiscaliza.\n\nConsiderando a finalidade da produção de informações do IBGE, a conduta adequada é:',
    correct: 'Esclarecer que o censo produz informação estatística e geográfica, não fiscalização, e que as respostas individualizadas não são repassadas para esse fim.',
    distractors: [
      'Encaminhar as respostas ao órgão municipal, pois a regularidade comprovada em campo é um dos produtos esperados do censo.',
      'Encaminhar apenas os dados do vizinho citado, preservando o sigilo de quem fez o pedido à equipe de coleta.',
      'Entregar ao produtor uma cópia do questionário preenchido, para que ele mesmo a apresente ao órgão de fiscalização.',
      'Registrar o pedido no questionário como observação, para que a apuração decida sobre o repasse ao município.',
    ],
    explanation: 'O IBGE retrata a realidade brasileira com estatística e geografia para apoiar cidadania e planejamento; o Censo Agro não é fiscalização nem cadastro de benefícios.\n\n— <b>Registro:</b> as respostas são coletadas para compor o retrato agregado do setor produtivo.\n— <b>Repasses:</b> informação individualizada não vira prova em disputa de terra nem denúncia contra vizinho.\n\nA pegadinha atrai porque o pedido parece justo e o colete oficial sugere poder de polícia, mas ceder a ele destruiria a confiança de que depende a franqueza dos demais informantes. Entregar cópia do questionário ou anotar o pedido para a apuração são formas menores do mesmo desvio de finalidade.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'A secretaria de agricultura de um município pequeno procura o posto censitário antes mesmo do fim da coleta e pede a relação dos produtores com maior produção declarada, para montar um programa municipal de apoio dirigido justamente a quem mais produz. O secretário argumenta que o dado já existe nos aparelhos da equipe, que o programa beneficiaria a economia local e que a prefeitura cedeu a sala onde o posto funciona.\n\nNesse caso, a equipe deve:',
    correct: 'Não fornecer a relação individualizada e orientar que os resultados serão divulgados de forma agregada, úteis ao planejamento municipal sem expor produtores.',
    distractors: [
      'Fornecer a relação apenas com nomes e atividades, omitindo os valores de produção declarados por cada produtor.',
      'Fornecer a relação ao fim da coleta, quando os questionários já tiverem sido transmitidos e conferidos pela supervisão.',
      'Fornecer a relação dos maiores produtores, porque o programa municipal de apoio é finalidade compatível com o censo.',
      'Pedir autorização verbal aos produtores citados e, com o consentimento deles, entregar a relação à secretaria.',
    ],
    explanation: 'Os resultados do Censo Agro servem ao planejamento — acompanhar mudanças produtivas e orientar políticas públicas — justamente porque são divulgados de forma agregada, por município e tipo de atividade, sem identificar quem respondeu o quê.\n\n— <b>Uso legítimo:</b> o retrato agregado orienta o programa municipal.\n— <b>Uso vedado:</b> transformar respostas individualizadas em lista de beneficiários ou de alvos.\n\nA pegadinha atrai porque a finalidade parece nobre e a prefeitura ajuda a operação, mas sigilo não depende da boa intenção de quem pede nem do momento da coleta. Omitir valores, esperar o fim da coleta ou colher consentimento verbal não convertem dado censitário em cadastro administrativo.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1,
    statement: 'Num treinamento, um recenseador recém-admitido afirma que o trabalho do IBGE se resume a aplicar questionários, e que mapa, descritivo e geocódigo seriam apenas burocracia herdada de operações antigas. Para ele, bastaria entrevistar bem quem produz, pois o resultado final seria uma tabela de produção por município, sem relação com o território onde cada unidade se encontra.\n\nDe acordo com a produção de informações do IBGE, conclui-se que:',
    correct: 'Estatística e geografia caminham juntas: a base territorial que localiza cada unidade no seu setor é parte do retrato produzido, e não acessório do questionário.',
    distractors: [
      'A base territorial serve apenas para a equipe não se perder em campo, sem qualquer relação com os resultados divulgados.',
      'Mapa e geocódigo importam somente nos setores urbanos, onde os endereços são mais numerosos e próximos entre si.',
      'A localização das unidades pode ser reconstruída depois da coleta, a partir da memória dos recenseadores que as visitaram.',
      'O questionário bem aplicado dispensa a base territorial, porque a produção declarada já identifica o município da unidade.',
    ],
    explanation: 'O IBGE coordena e produz informações <b>estatísticas e geográficas</b>: contar a produção sem saber onde ela está não retrata o território, e é a base territorial — setores, limites, geocódigos, endereços e coordenadas — que permite agregar resultados por município, distrito e setor sem omissão nem duplicidade.\n\n— <b>Questionário:</b> levanta o que se produz e como se produz.\n— <b>Base territorial:</b> garante que cada unidade entre uma única vez, no lugar certo.\n\nA pegadinha atrai porque a entrevista é a parte visível do trabalho, mas reconstruir localização de memória ou dispensar o mapa troca método por improviso e quebra a comparabilidade dos resultados.',
  },

  // ---------------- CT2 — Objetivo, abrangência e referência ----------------
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Um estabelecimento manteve plantio e colheita regulares ao longo de 2026 e, em fevereiro de 2027, antes da visita da equipe, foi vendido e teve suas instalações desativadas pelo novo dono, que pretende usar o terreno para outro fim. Ao ser procurado, o antigo produtor afirma que nada há para registrar, pois, no dia da entrevista, a unidade já não existe, e o terreno vazio comprovaria isso.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar a unidade conforme a situação e a atividade do período e da data de referência de 2026, pois a coleta de 2027 investiga aquele ano, e não o dia da visita.',
    distractors: [
      'Excluir a unidade do registro, porque estabelecimento desativado antes da entrevista não faz parte do universo investigado.',
      'Registrar a unidade com os dados do novo dono e do uso atual do terreno, que é a situação encontrada em campo.',
      'Registrar apenas a venda ocorrida em 2027, pois é o fato mais recente e documentado da história da unidade.',
      'Adiar o registro para a próxima operação censitária, quando a situação definitiva do terreno estiver consolidada.',
    ],
    explanation: 'O 12º Censo Agro tem três tempos que não se confundem:\n\n— <b>Coleta:</b> ocorre em 2027, quando a equipe visita o campo.\n— <b>Período de referência:</b> de 01/01 a 31/12/2026, quando os eventos investigados aconteceram.\n— <b>Data de referência:</b> 31/12/2026, a foto da condição existente naquele dia.\n\nA pegadinha atrai porque o terreno vazio parece encerrar o assunto, mas quem define o que entra é a referência de 2026, não o estado do local no dia da visita. Registrar o uso atual ou só a venda troca o ano investigado pelo ano da coleta e apaga uma unidade que existiu e produziu no período.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Uma produtora iniciou o plantio de uma cultura ainda em 2026, cuidou da lavoura durante os últimos meses daquele ano e só realizou a colheita no começo de 2027, já com a equipe em campo no município. Na entrevista, ela pergunta se deve declarar a lavoura, já que a colheita não aconteceu dentro de 2026, e o marido sugere declarar tudo como se a colheita tivesse ocorrido em dezembro, para “não complicar” o questionário.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar cada informação conforme a referência do item perguntado, sem deslocar a colheita de 2027 para dentro do período de referência de 2026.',
    distractors: [
      'Omitir a lavoura por completo, porque colheita fora de 2026 retira a unidade do universo do censo daquele ano.',
      'Registrar a colheita como ocorrida em dezembro de 2026, pois o plantio e os tratos culturais foram daquele ano.',
      'Registrar a lavoura apenas se a produtora repetir o plantio em 2027, confirmando a continuidade da atividade.',
      'Registrar a produção estimada da colheita de 2027 no lugar da produção efetivamente obtida no período de referência.',
    ],
    explanation: 'A distinção foto × filme decide a cena: a <b>data de referência</b> (31/12/2026) fixa a condição existente naquele dia, e o <b>período de referência</b> (o ano de 2026) abrange os eventos ocorridos ao longo dele; cada item do questionário aponta para uma dessas referências.\n\nA pegadinha atrai em duas direções opostas: omitir a lavoura porque a colheita escapou do ano, ou puxar a colheita para dezembro para simplificar. As duas trocam a referência do item pela conveniência da conversa. Estimar produção futura ou condicionar o registro à repetição do plantio também substitui o fato referenciado por expectativa.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2,
    statement: 'Num setor à beira de um reservatório, o recenseador encontra tanques de criação de peixes em plena atividade, uma área de reflorestamento manejada por uma família e, ao lado, uma lavoura tradicional de milho. Um colega de outro setor comenta que, por ser “Censo Agro”, só a lavoura deveria entrar, e que peixe e floresta seriam assunto de outros levantamentos, com equipes próprias.\n\nConsiderando a abrangência do 12º Censo Agro, conclui-se que:',
    correct: 'O censo investiga estabelecimentos agropecuários, florestais e aquícolas, de modo que as três unidades devem ser apuradas pelos critérios de recenseabilidade.',
    distractors: [
      'Somente a lavoura de milho deve ser apurada, porque aquicultura e floresta escapam ao objeto de um censo agropecuário.',
      'A criação de peixes deve ser apurada, mas o reflorestamento familiar deve ficar para levantamento florestal específico.',
      'O reflorestamento deve ser apurado, mas os tanques de peixes só entram se a produção for vendida fora do município.',
      'As três unidades só devem ser apuradas se pertencerem ao mesmo produtor e funcionarem no mesmo endereço.',
    ],
    explanation: 'A abrangência do 12º Censo Agro cobre a produção <b>agropecuária, florestal e aquícola</b> do país: lavoura, criação, exploração florestal e aquicultura fazem parte do mesmo retrato da estrutura e da produção rural.\n\n— <b>Entra pela atividade:</b> cultivo, criação, floresta manejada e criação de peixes são investigados.\n— <b>Não entra pelo rótulo:</b> o nome “Agro” não exclui floresta nem aquicultura.\n\nA pegadinha atrai porque o senso comum associa censo agropecuário apenas a plantação e gado. Condicionar a entrada à venda externa ou a um único produtor inventa critérios que não definem a abrangência; quem decide cada caso é a apuração da atividade e da finalidade.',
  },

  // ---------------- CT3 — Estrutura censitária e funções de campo ----------------
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'No meio do percurso, o DMC de um recenseador passa a travar sempre que ele tenta abrir o mapa do setor, embora o questionário funcione normalmente. Ele cogita seguir coletando sem o mapa, já que conhece bem os ramais, e só comunicar o problema no fim da semana, quando entregasse o setor. Um colega sugere, em vez disso, procurar diretamente o AOR, que gerencia o posto, para pedir um aparelho novo.\n\nNesse caso, a conduta adequada é:',
    correct: 'Comunicar o problema pela cadeia de supervisão, levando a dúvida de campo ao ACS e o suporte de tecnologia ao ACI, sem coletar sem os instrumentos previstos.',
    distractors: [
      'Seguir coletando sem o mapa até o fim da semana, pois o conhecimento dos ramais substitui o instrumento durante o percurso.',
      'Procurar diretamente o AOR para trocar o aparelho, já que é ele quem gerencia o posto e resolve todas as demandas da equipe.',
      'Pedir ao ACA que reinstale o mapa no aparelho, porque o apoio administrativo do posto abrange também o suporte de tecnologia.',
      'Encerrar os registros do dia sem abrir o mapa e conferir os limites apenas na revisão noturna, no posto censitário.',
    ],
    explanation: 'Cada função da estrutura temporária tem um papel, e a cena mistura dois deles:\n\n— <b>ACS:</b> supervisor direto do recenseador; é a ele que vão as dúvidas de campo e de limite.\n— <b>ACI:</b> apoio de tecnologia; é quem trata de aparelho, sistema e suporte técnico.\n— <b>AOR:</b> gere o posto; <b>ACA:</b> apoia a administração.\n\nA pegadinha atrai porque conhecer os ramais e pular etapas parece eficiente, mas coletar sem mapa quebra a cobertura territorial, e procurar a função errada atrasa a solução. A cadeia de supervisão existe para que cada problema chegue a quem pode resolvê-lo sem interromper a coleta mais do que o necessário.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'Durante a coleta, uma equipe recebe a visita de profissionais de monitoramento de qualidade, que acompanham entrevistas, conferem registros e apontam inconsistências em alguns questionários já transmitidos. Um recenseador comenta com o colega que, com esse acompanhamento, a equipe poderia relaxar a conferência em campo, pois qualquer erro seria percebido e corrigido depois pelo monitoramento.\n\nConsiderando a estrutura censitária e as funções de campo, conclui-se que:',
    correct: 'O monitoramento de qualidade acompanha e aponta problemas, mas não substitui a coleta cuidadosa nem a conferência de quem entrevista e supervisiona em campo.',
    distractors: [
      'O monitoramento assume a correção dos registros apontados, dispensando a equipe de campo de rever os questionários transmitidos.',
      'A conferência em campo pode ser reduzida nos setores visitados pelo monitoramento, porque neles o erro já foi eliminado.',
      'As inconsistências apontadas devem ser corrigidas pelo próprio monitoramento, que tem acesso direto aos registros da equipe.',
      'O recenseador deve aguardar a visita do monitoramento antes de transmitir, para que nenhum registro saia sem a revisão de qualidade.',
    ],
    explanation: 'Qualidade não é só conferir no fim: CNQ e CEQ <b>monitoram</b> a qualidade da operação, mas quem coleta é o recenseador, quem supervisiona em campo é o ACS, e é nesse nível que o erro se evita e se corrige com o informante ainda acessível.\n\nA pegadinha atrai porque a presença do monitoramento sugere uma rede de segurança que absolveria o descuido. Na prática, inconsistência descoberta tarde custa retorno ao campo ou vira pendência; transferir a correção ao monitoramento ou travar a transmissão à espera da visita troca responsabilidade de campo por dependência de uma etapa que foi desenhada para acompanhar, não para coletar.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3,
    statement: 'Um recenseador percebe que o setor vizinho, de outro posto da mesma área, está muito atrasado, enquanto o seu próprio setor avança bem. Ele propõe ao colega de lá que os dois troquem alguns registros já coletados e reorganizem os setores entre si, para equilibrar a produtividade dos dois postos, sem envolver a supervisão, já que ambos conhecem a região e a troca seria apenas operacional.\n\nNesse caso, o recenseador deve:',
    correct: 'Levar a situação ao ACS, seu supervisor direto, pois reorganização de setores e acompanhamento de produtividade seguem a cadeia de supervisão, e não acordo entre recenseadores.',
    distractors: [
      'Fazer a troca combinada com o colega, porque equilibrar a produtividade entre postos é decisão operacional de quem está em campo.',
      'Assumir parte do setor vizinho por conta própria, registrando as entrevistas no próprio aparelho para adiantar a coleta.',
      'Procurar o ACA do outro posto para formalizar a troca, já que o apoio administrativo coordena os recenseadores dos dois postos.',
      'Aguardar o monitoramento de qualidade apontar o atraso, pois é ele quem redistribui setores entre equipes de postos diferentes.',
    ],
    explanation: 'A operação integra estruturas permanentes e temporárias com papéis definidos:\n\n— <b>Recenseador:</b> coleta no setor que lhe foi atribuído.\n— <b>ACS:</b> supervisiona diretamente e recebe dúvidas e problemas de campo.\n— <b>ACR:</b> acompanha postos e produtividade na sua área.\n\nA pegadinha atrai porque a intenção é ajudar e os dois conhecem a região, mas setor atribuído, registro lançado e produtividade acompanhada fazem parte do controle da cobertura: acordo informal entre recenseadores quebra a rastreabilidade de quem coletou onde. Atraso de posto vizinho se comunica pela cadeia, para que a reorganização, se houver, seja decisão de supervisão.',
  },

  // ---------------- CT4 — Setor, área de trabalho e posto censitário ----------------
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'A área de trabalho de uma equipe reúne dois municípios vizinhos, e o posto censitário foi instalado na sede de um deles, onde há sala cedida e melhor acesso à internet. Um recenseador cujo setor fica inteiramente no outro município argumenta que, como o posto está fora do seu município, ele deveria atender apenas os setores próximos ao posto e deixar os mais distantes para outra equipe.\n\nConsiderando os conceitos de setor, área de trabalho e posto censitário, conclui-se que:',
    correct: 'Área de trabalho pode reunir mais de um município e o posto é base operacional de apoio; o que define a coleta de cada recenseador é o setor que lhe foi atribuído.',
    distractors: [
      'O recenseador deve atender apenas setores do município onde o posto está instalado, porque o posto delimita a área de coleta da equipe.',
      'Os setores do outro município devem ser transferidos à equipe do posto mais próximo, ainda que fora da área de trabalho definida.',
      'A área de trabalho deve ser reduzida a um único município sempre que o posto for instalado na sede de um deles.',
      'O setor distante do posto pode ser coletado por amostragem de unidades acessíveis, compensando o deslocamento maior da equipe.',
    ],
    explanation: 'Os três conceitos se encaixam sem se confundir:\n\n— <b>Setor censitário:</b> recorte territorial de coleta atribuído a um recenseador.\n— <b>Área de trabalho:</b> reúne um ou mais municípios sob uma mesma organização de coleta.\n— <b>Posto censitário:</b> base operacional temporária de gerenciamento e apoio.\n\nA pegadinha atrai porque a distância real do deslocamento parece justificar o recorte, mas localização do posto não redesenha área de trabalho nem transfere setor. Coletar por amostragem os setores distantes, então, abandona a cobertura censitária justamente onde ela é mais difícil.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'Um setor rural é atravessado por um rio largo, e todas as pontes ficam fora dos limites do setor, de modo que o recenseador precisa sair da sua área, atravessar pelo município vizinho e reentrar no setor para alcançar as unidades da outra margem. Ele propõe à supervisão tratar as duas margens como dois setores, ou deixar a margem menor para o recenseador do setor vizinho, que já trabalha daquele lado do rio.\n\nNesse caso, a conduta adequada é:',
    correct: 'Manter o setor como um só recorte de coleta, planejando o percurso com a supervisão, sem repartir o setor nem ceder parte dele por conveniência de acesso.',
    distractors: [
      'Dividir o setor em dois recortes independentes, um para cada margem, e registrar a divisão nos instrumentos da equipe.',
      'Ceder as unidades da margem menor ao recenseador vizinho, que as alcançaria sem atravessar o rio nem sair da sua área.',
      'Coletar apenas a margem onde fica a maioria das unidades e estimar as da outra margem a partir das entrevistas realizadas.',
      'Registrar as unidades da outra margem no setor vizinho, já que o acesso a elas se dá pelo território daquele setor.',
    ],
    explanation: 'O setor é o recorte territorial atribuído a um recenseador, definido por mapa e descritivo; dificuldade de acesso é problema de <b>percurso</b>, não de desenho do recorte. Sair da área para atravessar uma ponte e reentrar não transfere unidades de setor, assim como a margem menor não muda de dono porque o vizinho está mais perto.\n\nA pegadinha atrai porque a solução geográfica parece óbvia no terreno, mas repartir, ceder ou registrar no setor vizinho quebra a cobertura desenhada e abre espaço para omissão e duplicidade. O caminho previsto é planejar a rota com o ACS, mantendo o setor íntegro.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4,
    statement: 'Ao fim do dia, um recenseador retorna ao posto censitário e percebe que ainda faltam duas unidades do seu setor, localizadas num ramal que passa bem atrás do prédio do posto, mas já dentro do setor vizinho segundo o mapa. Como o ramal está a poucos minutos a pé e ele conhece os produtores, cogita entrevistá-los na manhã seguinte, antes de o colega do setor vizinho chegar àquela área.\n\nNesse caso, o recenseador deve:',
    correct: 'Não entrevistar unidades do setor vizinho por proximidade do posto; deve concluir o próprio setor e comunicar qualquer dúvida de limite ao ACS.',
    distractors: [
      'Entrevistar as duas unidades, porque a proximidade do posto torna a coleta mais eficiente para a operação como um todo.',
      'Entrevistar as unidades e entregar os registros ao colega do setor vizinho, para que ele os lance no próprio aparelho.',
      'Entrevistar apenas a unidade que já consta da sua lista prévia, deixando a outra para o recenseador do setor vizinho.',
      'Aguardar o colega no ramal e acompanhá-lo nas entrevistas, dividindo com ele a responsabilidade pelos registros.',
    ],
    explanation: 'O posto é base de apoio, não território de coleta: quem define onde cada recenseador entrevista é o <b>limite do setor</b> no mapa e no descritivo, e não a distância até o prédio do posto nem o conhecimento pessoal dos produtores.\n\nA pegadinha atrai porque a ajuda parece inofensiva e economizaria deslocamento, mas unidade entrevistada fora do setor atribuído gera registro no recorte errado e risco de duplicidade quando o colega chegar. Se houver dúvida real sobre de que lado do limite as unidades estão, ela se leva ao ACS antes da entrevista, e não se resolve entrevistando primeiro.',
  },

  // ---------------- CT5 — Instrumentos: mapa, descritivo, MME, DMC e manual ----------------
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Diante de uma estufa de cultivo sem solo que nunca tinha visto, um recenseador fica em dúvida sobre o enquadramento da unidade e cogita decidir pela opinião dos colegas num grupo de mensagens, onde cada um relata como tratou casos parecidos no seu setor. Um colega mais experiente afirma que o grupo resolve mais rápido que qualquer consulta e que o manual, depois do treinamento, serviria apenas para tirar dúvida de principiante.\n\nConsiderando a função dos instrumentos de coleta, conclui-se que:',
    correct: 'A dúvida de conceito se resolve no manual e, persistindo, com a supervisão; opinião de grupo de mensagens não substitui o instrumento que guarda conceitos e procedimentos.',
    distractors: [
      'A decisão pode seguir a maioria do grupo de mensagens, porque a experiência coletiva da equipe equivale ao manual de coleta.',
      'O enquadramento pode ser decidido pelo fluxo do DMC: se o aparelho abrir o questionário, a unidade é recenseável.',
      'A unidade deve ser excluída enquanto houver dúvida, pois cultivo sem solo foge ao padrão das unidades do setor.',
      'O recenseador pode aplicar o critério do setor vizinho, onde uma estufa semelhante já foi entrevistada pela outra equipe.',
    ],
    explanation: 'Cinco instrumentos, cinco funções, nenhum substitui o outro:\n\n— <b>Manual:</b> onde moram o conceito e o procedimento, inclusive o que é recenseável.\n— <b>DMC:</b> ferramenta de registro, com mapas, endereços e críticas de consistência.\n— <b>Mapa e descritivo:</b> definem limite e percurso; <b>MME:</b> situa o setor no município.\n\nA pegadinha atrai porque o grupo de mensagens é rápido e a experiência dos colegas parece confiável, mas critério que varia por conversa quebra a padronização entre setores. Fluxo do aparelho também não decide conceito: crítica de consistência sinaliza divergência para conferência, não sentença de enquadramento.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Para planejar a semana, um recenseador estuda o Mapa Municipal Estatístico e identifica, nele, os setores do município, as principais estradas e a posição do seu recorte em relação aos povoados. Satisfeito com a visão geral, ele decide dispensar o mapa do setor e o descritivo no percurso, argumentando que o MME já mostra onde o setor começa e termina e quais acessos existem na região.\n\nNesse caso, o recenseador deve:',
    correct: 'Usar o MME como visão do município e levar também mapa e descritivo do setor, que são os instrumentos que definem limite, perímetro e percurso da coleta.',
    distractors: [
      'Coletar apenas com o MME, porque ele reúne setores e acessos do município inteiro num único instrumento de campo.',
      'Coletar apenas com o mapa do setor, dispensando o descritivo sempre que o MME mostrar as estradas da região.',
      'Usar o MME para redesenhar o limite do setor onde ele divergir das estradas atuais do município.',
      'Substituir mapa e descritivo pela imagem de satélite do DMC, que mostra o terreno com mais detalhe que o MME.',
    ],
    explanation: 'O <b>MME</b> mostra o setor dentro do município — setores vizinhos, acessos principais, posição relativa — e é excelente para planejar deslocamentos. Quem define o limite fino do recorte, porém, é a dupla <b>mapa do setor + descritivo</b>, com perímetro, ponto inicial e final e referências de limite.\n\nA pegadinha atrai porque a visão municipal parece completa, mas ela não tem o detalhe que separa uma unidade do seu setor da unidade do vizinho. Redesenhar limite a partir do MME ou trocar os instrumentos pela imagem de satélite repete o mesmo erro: usar instrumento de apoio como se fosse instrumento de definição.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5,
    statement: 'Durante o percurso, o recenseador encontra uma estrada nova, aberta depois da elaboração dos instrumentos, que corta o setor e passou a ser o acesso principal de várias unidades. No mapa, a estrada não existe; no descritivo, o limite daquele lado segue por um caminho antigo, hoje quase fechado pela vegetação. Ele cogita atualizar o mapa por conta própria, redesenhando o limite pela estrada nova, que é a referência que os moradores usam.\n\nNesse caso, a conduta adequada é:',
    correct: 'Coletar seguindo mapa e descritivo vigentes, registrar a divergência encontrada e comunicá-la à supervisão, sem redesenhar limite por conta própria.',
    distractors: [
      'Redesenhar o limite pela estrada nova, porque o instrumento deve retratar a referência atual usada pelos moradores.',
      'Ignorar as unidades acessadas pela estrada nova, já que elas não aparecem nos instrumentos recebidos pela equipe.',
      'Transferir as unidades da estrada nova ao setor vizinho, cujo mapa talvez já registre o traçado atual da via.',
      'Substituir o descritivo pela descrição dos moradores, que conhecem melhor os acessos atuais do setor.',
    ],
    explanation: 'Divergência entre instrumento e terreno se trata em três movimentos: <b>conferir</b> mapa, descritivo e realidade; <b>registrar</b> a inconsistência encontrada; <b>comunicar</b> à supervisão e aguardar orientação. O recenseador não redesenha perímetro, porque o limite vale para os dois lados: mudar um lado sem o outro cria faixa sem dono ou faixa com dois donos.\n\nA pegadinha atrai porque a estrada nova é, de fato, a referência viva do lugar. Mas ignorar as unidades dela é omissão, transferi-las é chute e redesenhar é usurpar a definição do recorte. A atualização do instrumento nasce do registro fiel da divergência, não da correção solitária em campo.',
  },

  // ---------------- CT6 — Lista prévia e atualização de endereços ----------------
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Ao percorrer um ramal, o recenseador é abordado por um morador que indica, atrás de uma faixa de mata, uma unidade de cultivo que não consta da lista prévia do DMC e que ele ainda não tinha avistado do caminho. O morador garante que ali se planta para venda há dois anos e se oferece para conduzir a equipe até a porteira, que fica a poucos minutos dali.\n\nNesse caso, o recenseador deve:',
    correct: 'Visitar a unidade indicada, confirmar em campo a atividade e incluí-la na atualização da lista se ela se enquadrar, sem ignorá-la por não constar da lista prévia.',
    distractors: [
      'Ignorar a indicação, porque unidade fora da lista prévia só entra na coleta se for avistada do caminho principal do setor.',
      'Registrar a unidade apenas com as informações do morador que a indicou, dispensando a visita ao local indicado.',
      'Anotar a indicação para a próxima operação censitária, já que a lista da coleta atual já foi fechada no DMC.',
      'Pedir ao morador que avise o produtor para procurar o posto censitário, onde a inclusão poderá ser avaliada.',
    ],
    explanation: 'A lista prévia reúne unidades conhecidas de censos anteriores e registros administrativos, mas <b>não é definitiva</b>: atualizar endereços em campo é confirmar os existentes, incluir os novos encontrados e tratar os não localizados conforme o protocolo. Indicação de morador é pista de cobertura, não prova — quem confirma atividade e enquadramento é a visita.\n\nA pegadinha atrai em dois sentidos: descartar o que não está na lista, gerando omissão, ou registrar pela palavra de terceiros, gerando dado sem apuração. Adiar para a próxima operação ou mandar o produtor ao posto também abandona a atualização que é o coração da cobertura censitária.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Um endereço da lista prévia, que em operações anteriores correspondia a uma unidade de criação, hoje abriga apenas uma oficina mecânica, sem nenhum cultivo ou criação no terreno. O dono da oficina confirma que comprou o imóvel há três anos e que nunca exerceu atividade agropecuária ali. O recenseador cogita aplicar o questionário mesmo assim, para não “perder” o endereço da lista e manter o número de registros do setor.\n\nNesse caso, o recenseador deve:',
    correct: 'Atualizar o endereço conforme o protocolo, registrando a situação encontrada, sem aplicar questionário agropecuário a unidade que não exerce atividade investigada.',
    distractors: [
      'Aplicar o questionário ao dono da oficina, porque endereço constante da lista prévia deve gerar registro na coleta atual.',
      'Manter o endereço como unidade de criação ativa, repetindo a situação registrada na operação censitária anterior.',
      'Excluir o endereço sem qualquer registro, já que a atividade atual do local não interessa ao Censo Agro.',
      'Procurar o antigo produtor em outro município e entrevistá-lo sobre a criação que ele mantinha naquele endereço.',
    ],
    explanation: 'Endereço na lista não é sinônimo de estabelecimento recenseável: a atualização existe justamente para confrontar a lista com o terreno. Unidade que virou oficina, sem cultivo nem criação, se trata conforme o protocolo de atualização, com a situação encontrada registrada — nem entrevista forçada, nem exclusão silenciosa.\n\nA pegadinha atrai porque “perder” endereço parece reduzir o trabalho feito, mas manter registro de criação onde há oficina contamina o retrato do setor. Repetir a situação da operação anterior ou caçar o antigo produtor em outro município também troca a realidade atual do endereço pela história que a lista contava.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6,
    statement: 'Ao conferir a lista prévia antes do percurso, o recenseador percebe que o mesmo estabelecimento aparece duas vezes, com endereços escritos de formas diferentes: um pelo nome oficial da estrada e outro pelo nome popular do ramal, mas com a mesma referência de localização e o mesmo produtor indicado. Ele cogita entrevistar o produtor uma vez e lançar dois registros iguais, para dar baixa nos dois endereços da lista.\n\nNesse caso, a conduta adequada é:',
    correct: 'Confirmar em campo que se trata de uma única unidade, entrevistá-la uma só vez e tratar a duplicidade na atualização, comunicando a supervisão.',
    distractors: [
      'Lançar dois registros iguais, porque cada endereço da lista prévia precisa de um questionário correspondente na coleta.',
      'Entrevistar o produtor duas vezes, em dias diferentes, para que os dois registros tenham entrevistas próprias.',
      'Excluir os dois endereços da lista, já que a duplicidade impede saber qual deles é o registro válido da unidade.',
      'Dividir as informações da unidade entre os dois registros, metade em cada um, para não duplicar os valores declarados.',
    ],
    explanation: 'Os dois erros centrais do censo são <b>omissão e duplicidade</b>, e a lista prévia pode conter os dois: unidade nova fora da lista e mesma unidade repetida dentro dela. Endereço escrito de dois jeitos não cria dois estabelecimentos; quem manda é a unidade apurada em campo.\n\nA pegadinha atrai porque dar baixa nos dois endereços parece organizar a lista, mas dois registros iguais dobram área, produção e pessoal daquela unidade no retrato do setor. Entrevistar duas vezes ou repartir valores entre registros são variantes do mesmo erro; excluir os dois troca duplicidade por omissão.',
  },

  // ---------------- CT7 — Navegação, legenda, escala e imagem de satélite ----------------
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'No mapa do setor, o recenseador identifica, pela legenda, símbolos de escola, capela e posto de saúde ao longo da estrada principal, além de uma linha que representa um curso d’água intermitente. Um colega novato sugere incluir escola, capela e posto de saúde na lista de unidades a entrevistar, já que todos aparecem desenhados no mapa e ficam dentro do perímetro do setor.\n\nConsiderando a leitura do mapa e da legenda, conclui-se que:',
    correct: 'Os símbolos da legenda são referências de navegação e localização; estar desenhado no mapa e dentro do setor não torna escola, capela ou posto de saúde unidade recenseável.',
    distractors: [
      'Toda edificação desenhada no mapa deve ser entrevistada, porque o desenho indica unidade prevista para a coleta do setor.',
      'A escola deve ser entrevistada se mantiver horta no terreno, ainda que o cultivo tenha finalidade apenas pedagógica.',
      'Capela e posto de saúde devem ser registrados como unidades de apoio, com questionário resumido aplicado aos responsáveis.',
      'Os símbolos só têm valor de referência nos setores urbanos, devendo ser ignorados na navegação de setores rurais.',
    ],
    explanation: 'A legenda é o dicionário dos símbolos do mapa: ela diz o que cada desenho significa para o recenseador se localizar — onde há escola, capela, curso d’água, estrada. Referência de navegação não é unidade de coleta; quem decide o que é recenseável é a atividade e a finalidade apuradas, não a presença de um símbolo.\n\nA pegadinha atrai porque tudo que está desenhado parece “previsto”, mas entrevistar escola, capela e posto de saúde como se fossem estabelecimentos agropecuários mistura referência territorial com universo investigado. Horta pedagógica em escola, então, não converte a escola em unidade produtiva.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'Na imagem de satélite carregada no DMC, um trecho do setor aparece coberto por vegetação densa, sem nenhuma construção visível, e o recenseador planeja nem passar por ali, para economizar tempo de percurso. Ao cruzar a estrada que margeia o trecho, porém, ele avista, atrás da faixa de mata, telhados novos e uma área de cultivo recente que a imagem, mais antiga, ainda não registrava.\n\nNesse caso, o recenseador deve:',
    correct: 'Percorrer o trecho e apurar as unidades encontradas, pois a imagem apoia o reconhecimento, mas não dispensa a cobertura do terreno nem decide o que existe em campo.',
    distractors: [
      'Ignorar o trecho, porque a imagem de satélite mostra vegetação sem construções e prevalece sobre a observação da estrada.',
      'Registrar as unidades apenas pela observação à distância, sem entrar no trecho que a imagem mostra como mata fechada.',
      'Anotar os telhados para a próxima operação censitária, quando a imagem atualizada confirmará as construções avistadas.',
      'Transferir o trecho ao recenseador do setor vizinho, já que as construções novas não constam dos seus instrumentos.',
    ],
    explanation: 'Imagem orbital ajuda a reconhecer estradas, cursos d’água e construções e a planejar o percurso, mas é uma foto de outro momento: construção nova pode ainda não aparecer nela, assim como estrutura demolida pode continuar visível. Por isso a navegação em campo compara mapa, imagem e realidade o tempo todo.\n\nA pegadinha atrai porque a imagem parece prova objetiva da ausência de unidades, mas usá-la para pular trecho do setor gera omissão justamente onde a ocupação é recente. Registrar à distância, adiar para a próxima operação ou transferir o trecho são formas de deixar a imagem antiga decidir a cobertura.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7,
    statement: 'Num mapa de setor com escala 1:50.000, o recenseador mede com a régua 6 centímetros entre o ponto inicial do descritivo e a entrada de um ramal onde ficam várias unidades. Ele precisa estimar o deslocamento para planejar o dia e sabe que o caminho real pelo ramal, cheio de curvas, é bem mais longo que a linha reta medida no papel. Um colega sugere considerar que 6 centímetros no mapa equivalem a 6 quilômetros no terreno, pela correspondência direta dos números.\n\nNesse caso, a distância em linha reta entre os dois pontos é de, aproximadamente:',
    correct: '3 quilômetros, pois cada centímetro do mapa representa 500 metros no terreno, e o percurso real pelas curvas será maior que essa linha reta.',
    distractors: [
      '6 quilômetros, pois na escala 1:50.000 cada centímetro do mapa corresponde a 1 quilômetro no terreno.',
      '30 quilômetros, pois basta multiplicar os 6 centímetros medidos pelos 50.000 da escala indicada no mapa.',
      '300 metros, pois a escala reduz as distâncias do terreno na proporção de 1 para 50.000 centímetros.',
      '1,2 quilômetro, pois a distância real deve ser dividida pelas curvas do ramal antes de ser estimada.',
    ],
    explanation: 'Na escala 1:50.000, 1 centímetro do mapa vale 50.000 centímetros reais, ou seja, 500 metros. Logo:\n\n— <b>Linha reta:</b> 6 × 500 m = 3.000 m = 3 quilômetros.\n— <b>Percurso real:</b> maior que a linha reta, porque o ramal faz curvas que a régua não acompanha.\n\nA pegadinha atrai pela correspondência direta dos números — 6 centímetros virando 6 quilômetros — e por multiplicações sem conversão de unidade, que geram 30 quilômetros ou 300 metros. Escala converte distância do mapa em distância real, mas não transforma linha reta em comprimento de caminho.',
  },

  // ---------------- CT8 — Descritivo do setor e cobertura territorial ----------------
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'O descritivo de um setor indica que, dentro do perímetro desenhado, existe uma área correspondente a outro setor, expressamente excluída da coleta daquele recorte, onde ficam algumas unidades produtivas visíveis da estrada. O recenseador, já na área e conhecendo os produtores, cogita entrevistar também essas unidades para “aproveitar a viagem”, entregando depois os registros ao colega responsável.\n\nConsiderando o descritivo e a cobertura territorial, conclui-se que:',
    correct: 'O setor excluído não deve ser coletado por ele, ainda que fique dentro do perímetro desenhado e as unidades estejam visíveis e acessíveis.',
    distractors: [
      'As unidades do setor excluído podem ser entrevistadas por ele, desde que os registros sejam entregues ao colega responsável.',
      'As unidades podem ser entrevistadas se o colega responsável estiver atrasado, para não comprometer o prazo da área.',
      'A exclusão vale apenas para o desenho do mapa, devendo a coleta abranger tudo o que estiver dentro do perímetro.',
      'As unidades devem ser registradas no seu setor, pois foram encontradas durante o percurso de cobertura territorial.',
    ],
    explanation: 'O descritivo traz ponto inicial e final, perímetro, <b>setores excluídos</b>, áreas não setorizadas e observações de acessibilidade. Setor excluído dentro do desenho é recorte de outro responsável inserido naquele perímetro: coletá-lo por aproveitamento de viagem gera duplicidade quando o colega chegar e quebra a atribuição de cobertura.\n\nA pegadinha atrai porque as unidades estão ali, visíveis, e a intenção é ajudar. Mas cobertura territorial é percorrer o perímetro e o interior <b>do seu setor</b>, respeitando o que o descritivo exclui. Atraso do colega se comunica à supervisão; não se resolve invadindo o recorte dele.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'Ao iniciar o trabalho, o recenseador descobre que o ponto inicial indicado no descritivo do setor, uma ponte sobre um córrego, foi destruído por uma enxurrada e o acesso por ali está interrompido. Ele cogita começar a coleta pelo meio do setor, onde a estrada está boa, e deixar o trecho próximo ao ponto inicial para o fim, se sobrar tempo, já que as unidades dali são poucas e ficam longe das demais.\n\nNesse caso, a conduta adequada é:',
    correct: 'Comunicar a impossibilidade ao ACS e reorganizar o percurso garantindo a cobertura de todo o setor, inclusive do trecho do ponto inicial, sem deixar área por coletar.',
    distractors: [
      'Começar pelo meio do setor e coletar o trecho do ponto inicial apenas se sobrar tempo ao fim do trabalho.',
      'Excluir do percurso as unidades próximas ao ponto inicial, registrando o setor como concluído com a área acessível.',
      'Redefinir por conta própria um novo ponto inicial no trecho de estrada boa e anotar a mudança no descritivo.',
      'Pedir aos moradores do trecho isolado que se desloquem até a estrada principal para serem entrevistados.',
    ],
    explanation: 'Ponto inicial e final organizam o percurso, mas a obrigação do recenseador é a <b>cobertura territorial completa</b> do setor: perímetro e interior, sem faixa abandonada porque o acesso piorou. Ponte destruída é inconsistência de campo que se relata à supervisão para reorganizar rota e prazo.\n\nA pegadinha atrai porque começar pelo trecho fácil parece pragmatismo, mas “se sobrar tempo” costuma virar omissão definitiva justamente nas unidades mais isoladas. Redefinir ponto inicial por conta própria ou convocar moradores à estrada também troca o procedimento previsto por improviso de quem coleta.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'Num trecho do perímetro, o descritivo indica como limite uma estrada de terra que, anos depois, foi retificada: o traçado novo passa algumas centenas de metros ao lado do antigo, e entre os dois traçados ficaram três unidades produtivas. Os moradores consideram que essas unidades “mudaram de lado” e um deles afirma que, agora, elas pertenceriam ao setor vizinho, cujo recenseador já passou pela estrada nova.\n\nNesse caso, o recenseador deve:',
    correct: 'Seguir o limite definido nos instrumentos vigentes e levar a divergência à supervisão, sem transferir as unidades de setor pela mudança do traçado da estrada.',
    distractors: [
      'Transferir as três unidades ao setor vizinho, porque o limite por estrada acompanha automaticamente o traçado novo.',
      'Coletar as três unidades e também deixar que o vizinho as colete, para garantir que nenhuma fique sem entrevista.',
      'Dividir as unidades entre os dois setores conforme a proximidade de cada uma em relação aos dois traçados.',
      'Ignorar as três unidades até que os instrumentos sejam reemitidos com o traçado atual da estrada de terra.',
    ],
    explanation: 'Elementos de limite podem ser rios, estradas, caminhos ou linhas secas, mas o limite que vale é o definido por mapa e descritivo vigentes, não o que a obra viária ou o costume dos moradores sugerem depois. Estrada retificada é divergência entre instrumento e terreno: registra-se e comunica-se ao ACS.\n\nA pegadinha atrai porque a lógica física parece transferir as unidades de lado, mas limite censitário não se move sozinho com a estrada. Coletar em dobro gera duplicidade, dividir por proximidade inventa critério e ignorar as unidades gera omissão — três formas de a faixa entre traçados virar erro de cobertura.',
  },

  // ---------------- CT9 — Divisão político-administrativa e geocódigo ----------------
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Ao registrar a localidade de uma unidade situada num distrito rural afastado da sede, o recenseador cogita lançar o nome do município como se fosse o distrito, argumentando que o distrito não tem prefeitura própria, que os moradores se apresentam pelo nome do município e que, no resultado final, tudo será agregado por município de qualquer forma.\n\nConsiderando a divisão político-administrativa, conclui-se que:',
    correct: 'Município, distrito e setor são níveis distintos da hierarquia territorial; o registro deve respeitar o distrito em que a unidade se encontra, conforme os instrumentos.',
    distractors: [
      'O nome do município pode substituir o do distrito, porque distrito sem prefeitura própria não é divisão territorial válida.',
      'A localidade pode ser registrada pelo nome que os moradores usam para se apresentar, ainda que difira do distrito oficial.',
      'O distrito só precisa ser registrado nos municípios grandes, onde há mais de um distrito além do distrito-sede.',
      'O registro por município dispensa distrito e setor, desde que a unidade seja entrevistada uma única vez.',
    ],
    explanation: 'A hierarquia territorial organiza o país em UF, município, distrito, subdistrito e setor. Distrito é subdivisão político-administrativa do município — não precisa de prefeitura própria para existir como recorte — e é dentro dele que os setores de coleta se situam.\n\nA pegadinha atrai porque a agregação final por município parece tornar o distrito dispensável e porque os moradores usam o nome do município no dia a dia. Mas apagar o nível distrital do registro quebra a localização da unidade na base territorial e impede conferir cobertura por recorte menor que o município.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Ao conferir os instrumentos antes do percurso, o recenseador percebe que mapa, descritivo e DMC trazem o mesmo geocódigo para o setor, mas o nome do distrito impresso no descritivo é diferente do nome exibido no aparelho, embora os dois distritos existam no município e sejam vizinhos. Um colega sugere seguir pelo nome que ele conhece melhor, já que o código, afinal, coincide nos três instrumentos.\n\nNesse caso, a conduta adequada é:',
    correct: 'Conferir a divergência com a supervisão antes de coletar, pois nome de distrito divergente pode indicar instrumento de outro recorte, ainda que o geocódigo coincida.',
    distractors: [
      'Seguir pelo nome de distrito mais conhecido, porque o geocódigo coincidente garante que o setor é o mesmo.',
      'Corrigir o nome no descritivo à mão, igualando-o ao do aparelho, e iniciar o percurso sem comunicar a divergência.',
      'Coletar metade do setor por cada nome de distrito, cobrindo as duas possibilidades de localização das unidades.',
      'Ignorar os nomes e coletar apenas pelo desenho do mapa, que dispensa qualquer conferência de distrito ou código.',
    ],
    explanation: 'O <b>geocódigo</b> identifica unicamente o setor e reúne os códigos territoriais da hierarquia, mas a conferência dos instrumentos é cruzada: código, nome de município e distrito, mapa e descritivo precisam contar a mesma história. Nome de distrito divergente, com dois distritos vizinhos existentes, é sinal de possível troca de instrumento ou de recorte.\n\nA pegadinha atrai porque o código coincidente parece encerrar a dúvida. Na prática, divergência entre instrumentos se resolve antes da coleta, com a supervisão — não pela familiaridade do recenseador com um dos nomes, nem por correção manuscrita que apaga o rastro do problema.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Um povoado próximo à divisa municipal passou, por lei recente, a pertencer ao município vizinho, mas os instrumentos de coleta ainda o situam no município de origem, e os moradores já se apresentam como moradores do novo município. O recenseador cogita registrar as unidades do povoado já no município novo, argumentando que a divisão político-administrativa atual é a que vale para o retrato do censo.\n\nNesse caso, o recenseador deve:',
    correct: 'Coletar conforme os instrumentos e a base territorial vigentes na operação, registrando a mudança percebida e comunicando-a à supervisão.',
    distractors: [
      'Registrar as unidades no município novo, porque a lei recente alterou a divisão político-administrativa da área.',
      'Deixar o povoado sem coleta até que os instrumentos sejam reemitidos com a nova divisão municipal.',
      'Registrar as unidades nos dois municípios, para que o retrato contemple a situação anterior e a atual do povoado.',
      'Perguntar aos moradores em qual município preferem ser contados e registrar conforme a preferência de cada um.',
    ],
    explanation: 'A divisão territorial muda ao longo do tempo, e o registro censitário precisa acompanhar essas mudanças — mas pela base territorial oficial da operação, atualizada pelos canais próprios, e não pela decisão solitária de quem encontra a divergência em campo. Mapa, descritivo e geocódigo vigentes definem onde cada unidade entra nesta coleta.\n\nA pegadinha atrai porque a lei nova é fato real e os moradores já se reconhecem no novo município. Ainda assim, migrar registros por conta própria quebra a comparabilidade com os setores vizinhos e pode duplicar ou omitir o povoado. O procedimento é coletar pelo instrumento vigente e reportar a mudança para atualização da base.',
  },

  // ---------------- CT10 — Situação e tipo dos setores censitários ----------------
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Num setor de situação rural, às margens de uma estrada asfaltada, surgiu um condomínio de chácaras de lazer, com gramados, piscinas e casas de fim de semana, ao lado de propriedades que mantêm cultivo e criação regulares. O recenseador cogita entrevistar todas as chácaras do condomínio, argumentando que, estando em setor rural e tendo área verde ampla, elas fariam parte do universo do Censo Agro.\n\nConsiderando a situação e o tipo dos setores, conclui-se que:',
    correct: 'Estar em setor rural não torna a chácara de lazer recenseável; cada unidade se apura pela atividade e pela finalidade, e lazer isolado não configura exploração.',
    distractors: [
      'Todas as chácaras devem ser entrevistadas, porque unidade em setor rural pertence ao universo do Censo Agro.',
      'As chácaras com gramado e árvores devem ser registradas como exploração florestal de pequeno porte.',
      'O condomínio deve ser registrado como um único estabelecimento, somando as áreas verdes de todas as chácaras.',
      'As propriedades vizinhas com cultivo devem ser excluídas, por estarem em área já urbanizada pelo condomínio.',
    ],
    explanation: 'Situação distingue recortes urbanos e rurais; tipo indica características específicas e possíveis procedimentos. Nenhuma das duas classificações decide sozinha se uma unidade é recenseável: aparência rural não basta para entrar, assim como endereço urbano não basta para ficar de fora.\n\n— <b>Setor rural com lazer:</b> chácara de fim de semana, sem produção, não é exploração.\n— <b>Setor rural com produção:</b> cultivo e criação regulares se apuram pelos critérios.\n\nA pegadinha atrai porque o verde do condomínio imita paisagem produtiva, mas gramado e piscina não são cultivo, e somar as chácaras num registro só inventaria um estabelecimento que não existe.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Uma equipe recebe um setor classificado como de tipo especial, com procedimento de abordagem próprio em razão das características daquele recorte. Um recenseador novato entende que o tipo especial dispensaria parte da cobertura: bastaria entrevistar as unidades mais acessíveis e registrar as demais como não localizadas, já que o setor seria “diferente dos outros”.\n\nNesse caso, a conduta adequada é:',
    correct: 'Seguir o procedimento próprio do tipo de setor sem reduzir a cobertura: tipo especial muda a forma de abordar, não dispensa unidades do universo investigado.',
    distractors: [
      'Entrevistar apenas as unidades acessíveis, registrando as demais como não localizadas em razão do tipo especial do setor.',
      'Aplicar o procedimento comum dos setores vizinhos, ignorando a classificação de tipo especial indicada nos instrumentos.',
      'Transferir o setor especial à equipe do posto vizinho, que já trabalhou com recortes de características semelhantes.',
      'Coletar o setor especial por amostragem de unidades, estimando as demais a partir das entrevistas realizadas.',
    ],
    explanation: 'Tipo do setor sinaliza características específicas e possíveis procedimentos de abordagem — como chegar, com quem articular, em que ordem percorrer. Ele não rebaixa a meta censitária de cobrir o universo definido pelos critérios, nem autoriza transformar unidade difícil em “não localizada” sem o tratamento previsto.\n\nA pegadinha atrai porque “especial” soa como exceção geral, mas a exceção é de procedimento, não de cobertura. Ignorar a classificação e usar o procedimento comum erra pelo lado oposto; amostrar o setor, então, abandona a natureza censitária da investigação.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Num aglomerado rural, as casas se concentram ao redor de uma capela e de um campo de futebol, e quase todas as famílias mantêm pequenos cultivos e criações nos fundos dos lotes. O recenseador, vendo a concentração de moradias, cogita tratar o aglomerado como área apenas residencial e entrevistar somente as propriedades maiores, situadas fora do núcleo de casas.\n\nConsiderando a situação e o tipo dos setores, conclui-se que:',
    correct: 'A concentração de moradias do aglomerado rural não elimina a produção dos lotes; cada unidade deve ser apurada pela atividade e pela finalidade, inclusive as pequenas.',
    distractors: [
      'O aglomerado deve ser tratado como área residencial, entrevistando-se apenas as propriedades fora do núcleo de casas.',
      'Somente os cultivos dos fundos dos lotes devem ser entrevistados, ficando as criações para levantamento específico.',
      'As famílias do aglomerado devem ser entrevistadas em conjunto, num único registro coletivo do núcleo de moradias.',
      'Os pequenos cultivos devem ser somados num registro único do aglomerado, para não fragmentar a produção local.',
    ],
    explanation: 'Aglomerado rural é forma de ocupação em que moradias se concentram, mas concentração de casas não apaga a produção que acontece nos lotes e ao redor deles. Como em qualquer setor, quem decide é a apuração de atividade e finalidade de cada unidade, sem corte por tamanho ou por posição dentro do núcleo.\n\nA pegadinha atrai porque o visual de “vilarejo residencial” sugere ausência de produção, e somar tudo num registro coletivo parece simplificar. Na prática, isso omite unidades pequenas — justamente as que o censo precisa enxergar — e mistura produtores distintos num registro só.',
  },

  // ---------------- CT11 — Povos e Comunidades Tradicionais e AIO ----------------
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Numa comunidade tradicional, a liderança local recebe bem a equipe, mas propõe que sejam entrevistadas apenas as famílias que ela indicar, argumentando que conhece quem realmente pertence à comunidade e quem produz de verdade. As demais famílias, segundo ela, poderiam ser representadas pelas indicadas, sem necessidade de visita a cada moradia do território.\n\nNesse caso, a conduta adequada é:',
    correct: 'Agradecer a articulação e manter a cobertura de todas as unidades do recorte, pois a liderança apoia o acesso, mas não seleciona quem entra no censo.',
    distractors: [
      'Entrevistar apenas as famílias indicadas pela liderança, que conhece a comunidade melhor que a equipe de coleta.',
      'Entrevistar as indicadas e registrar as demais a partir das informações fornecidas pela liderança local.',
      'Adiar a coleta na comunidade até que a liderança apresente uma lista completa e assinada das famílias residentes.',
      'Entrevistar as famílias não indicadas fora do território, para não contrariar a liderança durante a permanência da equipe.',
    ],
    explanation: 'Povos e Comunidades Tradicionais têm organização e relação próprias com o território, e o acesso deve ser articulado com lideranças e instituições — respeito, consulta e planejamento fazem parte da operação. Articulação de acesso, porém, não é seleção de informantes: a cobertura censitária alcança todas as unidades do recorte que se enquadrarem.\n\nA pegadinha atrai porque recusar a proposta parece desrespeitar quem acolheu a equipe. Mas entrevistar só indicados, ou registrar os demais pela palavra da liderança, troca cobertura por conveniência e apaga justamente as famílias menos visíveis da comunidade.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Uma Área de Interesse Operacional reúne trechos de dois setores censitários vizinhos, porque a comunidade tradicional que ela abrange ocupa território contínuo dos dois lados do limite entre os setores. Um recenseador de um dos setores cogita entrevistar também as famílias do trecho vizinho, argumentando que, sendo a mesma AIO e a mesma comunidade, a divisão por setores perderia o sentido naquele território.\n\nConsiderando a AIO e a organização da coleta, conclui-se que:',
    correct: 'A AIO é recorte operacional que pode cruzar setores para organizar o acesso, mas cada família continua sendo coletada no setor em que se encontra, pelo recenseador responsável.',
    distractors: [
      'A AIO substitui os setores que ela cruza, cabendo a um único recenseador entrevistar toda a comunidade abrangida.',
      'As famílias do trecho vizinho devem ser registradas nos dois setores, para que a comunidade apareça completa em ambos.',
      'O limite entre os setores deve ser ignorado dentro da AIO, redistribuindo-se as famílias conforme a proximidade das moradias.',
      'A coleta na AIO deve aguardar a redefinição dos setores, de modo que a comunidade passe a caber num único recorte.',
    ],
    explanation: 'A <b>AIO</b> é recorte operacional desenhado para viabilizar o trabalho em territórios com organização própria, e pode cruzar setores justamente porque a comunidade não se divide pelo limite censitário. Cruzar setores, porém, não os apaga: a atribuição de cobertura continua sendo por setor, com coordenação entre os recenseadores envolvidos.\n\nA pegadinha atrai porque a unidade social da comunidade parece pedir um único coletor, mas entrevistar o trecho do vizinho ou registrar em dobro quebra o controle de cobertura. O que a AIO muda é a articulação e o planejamento do acesso, não a responsabilidade por cada recorte.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Uma família mora dentro do território abrangido por uma Área de Interesse Operacional de uma comunidade tradicional e mantém cultivo regular no lote, mas, ao ser entrevistada, declara não pertencer à comunidade, afirmando que chegou de outra região e não se reconhece como parte dela. O recenseador cogita registrar o pertencimento como afirmativo, já que a família vive no território e participa das festas locais.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar a autodeclaração de não pertencimento sem corrigi-la, mantendo a apuração da unidade produtiva pelos critérios de recenseabilidade.',
    distractors: [
      'Registrar o pertencimento como afirmativo, porque morar no território da comunidade define quem dela faz parte.',
      'Excluir a família da coleta, porque unidade de quem não pertence à comunidade não entra no recorte da AIO.',
      'Consultar a liderança local e registrar o pertencimento conforme o entendimento dela sobre a família.',
      'Omitir o item de pertencimento, evitando divergência entre a declaração da família e a realidade do território.',
    ],
    explanation: 'Pertencimento a Povos e Comunidades Tradicionais é <b>autodeclaratório</b> nos dois sentidos: registra-se a declaração do informante sem corrigir nem julgar sua identidade, seja ela afirmativa ou negativa. Morar no território, participar de festas ou ser reconhecido pelos vizinhos não autoriza o recenseador a reescrever a autodeclaração.\n\nA pegadinha atrai porque a vida prática da família parece pertencer à comunidade, mas identidade não se infere de endereço. E a recusa do pertencimento também não exclui a unidade produtiva da coleta: quem decide a apuração do cultivo são os critérios de recenseabilidade, não o vínculo declarado.',
  },

  // ---------------- CT12 — Endereço segundo o CNEFE ----------------
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Num mesmo lote, funcionam duas unidades produtivas distintas: uma na frente, com acesso pela estrada, e outra nos fundos, conduzida por outra família, com entrada por um caminho lateral. As duas compartilham o mesmo número predial, e o recenseador cogita registrar o endereço das duas de forma idêntica, argumentando que o número é o mesmo e que a coordenada geográfica já diferenciaria os registros no sistema.\n\nConsiderando o endereço segundo o CNEFE, conclui-se que:',
    correct: 'Os endereços devem individualizar cada unidade, usando modificador e complemento que distingam frente e fundos, pois endereço, coordenada e estabelecimento são registros diferentes.',
    distractors: [
      'Os endereços podem ser idênticos, porque a coordenada geográfica de cada unidade já garante a diferenciação dos registros.',
      'A unidade dos fundos deve ser registrada com o endereço da unidade da frente, acrescido apenas do nome da família responsável.',
      'As duas unidades devem compartilhar um único registro de endereço, por ocuparem o mesmo lote e o mesmo número predial.',
      'A unidade dos fundos só deve receber endereço próprio se obtiver número predial distinto junto à prefeitura do município.',
    ],
    explanation: 'O endereço no CNEFE — logradouro, localidade, CEP, número, modificador, complemento e ponto de referência — precisa <b>individualizar</b> a unidade, distinguindo vizinhos que compartilham lote e número. Modificador e complemento existem exatamente para casos como frente e fundos.\n\n— <b>Endereço:</b> localiza e distingue a unidade para retorno e conferência.\n— <b>Coordenada:</b> marca o ponto de acesso; não substitui o endereço.\n\nA pegadinha atrai porque a coordenada parece resolver a diferenciação, mas endereço idêntico para duas unidades convida à duplicidade e à confusão em qualquer revisita. Usar nome de pessoa como complemento, então, viola a regra de não identificar pessoas nos componentes do endereço.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Para registrar o endereço de uma unidade em ramal sem numeração, o recenseador escolhe como ponto de referência a expressão “perto de uma árvore grande”, por ser o elemento que ele avistou ao chegar à porteira. Ao longo do ramal, porém, há várias árvores grandes semelhantes, e nenhum outro elemento do registro distingue aquela unidade das vizinhas situadas no mesmo trecho.\n\nNesse caso, a conduta adequada é:',
    correct: 'Substituir a referência por elemento fixo, visível e distintivo que individualize a unidade, pois referência vaga ou repetida não cumpre a função de localizar.',
    distractors: [
      'Manter a referência à árvore grande, porque qualquer elemento natural visível serve como ponto de referência.',
      'Acrescentar o nome do produtor à referência, para distinguir a unidade das vizinhas do mesmo ramal.',
      'Suprimir o ponto de referência, já que ramal sem numeração dispensa esse componente do endereço.',
      'Usar a mesma referência para todas as unidades do trecho, padronizando o registro dos endereços do ramal.',
    ],
    explanation: 'Ponto de referência deve ser <b>fixo, visível, útil e não redundante</b>: ele existe para individualizar a unidade e permitir retorno e conferência. “Perto de uma árvore grande”, num ramal cheio de árvores grandes, não distingue nada — é referência que não refere.\n\nA pegadinha atrai porque o elemento é real e foi avistado na chegada, mas utilidade de cadastro se mede por quem volta depois, sem o recenseador ao lado. Completar com nome de pessoa viola a regra de não identificar pessoas no endereço, e padronizar a mesma referência para o trecho inteiro apaga justamente a distinção que o componente deveria criar.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Duas estradas de localidades diferentes do mesmo município são conhecidas pelos moradores pelo mesmo nome popular, ligado a uma antiga fazenda da região. Ao registrar o endereço de uma unidade situada numa delas, o recenseador cogita lançar apenas o nome popular da estrada e o número do lote, argumentando que, dentro da localidade, todo mundo sabe de qual estrada se trata e que o restante dos componentes seria burocracia do cadastro.\n\nConsiderando o endereço segundo o CNEFE, conclui-se que:',
    correct: 'O endereço deve trazer os componentes que individualizam a unidade, incluindo a localidade, pois nome popular repetido em localidades distintas não localiza sozinho.',
    distractors: [
      'O nome popular da estrada e o número do lote bastam, porque dentro da localidade a referência é conhecida por todos.',
      'Deve-se registrar a unidade nas duas localidades, para que o endereço seja encontrado em qualquer uma das estradas.',
      'A localidade pode ser omitida sempre que o logradouro tiver denominação popular consolidada entre os moradores.',
      'O endereço deve ser substituído pela coordenada geográfica, que dispensa logradouro, localidade e número.',
    ],
    explanation: 'O endereço no CNEFE combina logradouro, <b>localidade</b>, CEP, número, modificador, complemento e ponto de referência justamente para individualizar a unidade num cadastro que cobre o país inteiro. Nome popular repetido em duas localidades só localiza para quem já está lá; para o cadastro, sem a localidade, os dois endereços se confundem.\n\nA pegadinha atrai porque, no uso cotidiano, a referência funciona. Mas endereço censitário precisa funcionar também para quem retorna anos depois, vindo de fora. Registrar nas duas localidades duplicaria a unidade, e trocar endereço por coordenada mistura registros que têm funções diferentes.',
  },

  // ---------------- CT13 — Coordenadas geográficas e ponto de acesso ----------------
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Ao retornar ao posto no fim do dia, o recenseador percebe que esqueceu de capturar a coordenada de uma unidade entrevistada pela manhã, num ramal a quarenta minutos dali. Para não voltar ao local, ele cogita capturar o ponto ali mesmo, na porta do posto, argumentando que o registro ficaria completo e que, numa próxima operação, a equipe localizaria a unidade pelo endereço e pela referência anotados.\n\nConsiderando o ponto de acesso da unidade, conclui-se que:',
    correct: 'A coordenada deve representar o acesso da unidade e ser capturada manualmente no local; ponto capturado no posto não substitui o ponto de acesso do estabelecimento.',
    distractors: [
      'A coordenada pode ser capturada na porta do posto, porque o endereço e a referência já localizam a unidade.',
      'A coordenada pode ser estimada no mapa do setor, marcando o ponto aproximado onde a unidade foi entrevistada.',
      'O campo da coordenada pode ficar vazio, já que a entrevista foi concluída e o endereço está completo.',
      'A coordenada de outra unidade do mesmo ramal pode ser copiada, pois os acessos do trecho são semelhantes.',
    ],
    explanation: 'A coordenada geográfica marca o <b>ponto de acesso</b> da unidade: captura-se manualmente, preferencialmente na entrada da sede, conferindo mapa e terreno. Ponto capturado no posto localiza o posto, não o estabelecimento, e contamina a conferência cruzada entre coordenada, endereço e setor.\n\nA pegadinha atrai porque voltar ao ramal custa tempo e o endereço parece bastar, mas coordenada falsa é pior que pendência registrada: ela aponta com precisão para o lugar errado. Estimar no mapa, deixar vazio sem tratamento ou copiar a do vizinho são formas de esconder o esquecimento em vez de corrigi-lo pelo procedimento, com retorno ao acesso e comunicação à supervisão.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Uma unidade tem dois acessos: a entrada principal da sede, por uma estrada vicinal, e um acesso de serviço ao galpão de máquinas, por um caminho que sai de outro ramal e é usado apenas em época de colheita. O recenseador chegou pelo caminho do galpão, porque era o trajeto mais curto a partir do ponto onde estava, e cogita capturar a coordenada ali, onde o aparelho já se encontra.\n\nNesse caso, a conduta adequada é:',
    correct: 'Capturar a coordenada no acesso da unidade, preferencialmente na entrada da sede, ainda que a chegada tenha sido pelo acesso de serviço do galpão.',
    distractors: [
      'Capturar a coordenada no acesso do galpão, porque foi por ele que o recenseador efetivamente chegou à unidade.',
      'Capturar duas coordenadas, uma para cada acesso, e lançar as duas no registro do estabelecimento.',
      'Capturar a coordenada no ponto médio entre a sede e o galpão, representando o conjunto da unidade.',
      'Aceitar o ponto automático do aparelho no local da entrevista, sem deslocamento até a entrada da sede.',
    ],
    explanation: 'O ponto de acesso deve representar por onde se chega à unidade, preferencialmente a <b>entrada da sede</b> — é esse o ponto que uma equipe futura usará para localizar e retornar ao estabelecimento. Acesso de serviço sazonal, usado só na colheita, pode nem estar transitável em outra época.\n\nA pegadinha atrai porque capturar onde já se está economiza deslocamento, mas coordenada de conveniência desloca o registro do acesso principal. Duas coordenadas ou ponto médio inventam registros que o procedimento não prevê, e aceitar o ponto automático sem verificar abdica da conferência entre mapa e terreno.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Durante um treinamento de navegação, o instrutor apresenta a coordenada de uma unidade localizada ao sul do Equador e a oeste do meridiano de Greenwich, e pede que os recenseadores interpretem os sinais dos valores de latitude e longitude exibidos na tela do aparelho. Um participante afirma que sinal negativo indicaria erro de captura e que os valores deveriam ser registrados sempre em módulo, sem sinal.\n\nDe acordo com as coordenadas geográficas, conclui-se que:',
    correct: 'Latitude negativa indica posição ao sul do Equador e longitude negativa, a oeste de Greenwich; os sinais fazem parte da coordenada e não devem ser removidos.',
    distractors: [
      'Os sinais negativos indicam erro de captura e devem ser removidos antes de salvar o registro da unidade.',
      'Latitude negativa indica posição a oeste de Greenwich, e longitude negativa, ao sul do Equador.',
      'Os sinais só importam fora do Brasil, podendo ser ignorados nas coordenadas capturadas em território nacional.',
      'A latitude mede a posição a leste ou oeste de Greenwich, e a longitude, ao norte ou sul do Equador.',
    ],
    explanation: 'Latitude e longitude são os dois eixos da posição:\n\n— <b>Latitude:</b> posição ao norte ou ao sul do Equador; ao sul, o valor é negativo.\n— <b>Longitude:</b> posição a leste ou a oeste de Greenwich; a oeste, o valor é negativo.\n\nComo o Brasil está ao sul do Equador e a oeste de Greenwich, coordenadas negativas são o esperado, não erro. A pegadinha atrai porque sinal negativo soa como falha, mas removê-lo espelharia a unidade para o hemisfério errado. Trocar os eixos entre si é a outra confusão clássica que a questão cobra.',
  },

  // ---------------- CT14 — Estabelecimento recenseável e produção de subsistência ----------------
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Nos fundos de uma casa de vila, uma família mantém canteiros de hortaliças, algumas bananeiras e um pequeno galinheiro, de onde sai a maior parte dos alimentos consumidos em casa ao longo do ano. Um vizinho comenta com o recenseador que aquilo seria apenas um quintal bem cuidado, pequeno demais para ser contado como unidade produtiva num censo agropecuário.\n\nConsiderando o conceito de estabelecimento recenseável, conclui-se que:',
    correct: 'A unidade deve ser apurada se a produção sustenta em maior parte a alimentação familiar, pois tamanho pequeno e localização em quintal não definem sozinhos o enquadramento.',
    distractors: [
      'A unidade deve ser excluída, porque quintal de casa de vila não configura estabelecimento agropecuário.',
      'A unidade só deve ser apurada se houver venda regular do excedente para fora da vila onde a família mora.',
      'A unidade deve ser registrada apenas pelas bananeiras, que são cultura permanente, ficando hortaliças e galinhas de fora.',
      'A unidade deve ser somada à do vizinho, para que juntas alcancem tamanho compatível com um estabelecimento.',
    ],
    explanation: 'Estabelecimento recenseável é unidade de produção ou exploração agropecuária, florestal ou aquícola, <b>para venda ou subsistência</b>. Horta que sustenta em maior parte a alimentação familiar pode caracterizar exploração; horta de lazer, não — e quem distingue uma da outra é a apuração da atividade e da finalidade, não o tamanho do quintal.\n\n— <b>Não definem sozinhos:</b> tamanho, localização, forma jurídica e valor.\n— <b>Define:</b> produção conduzida com finalidade de venda ou de sustento da família.\n\nA pegadinha atrai porque o quintal parece doméstico demais para um censo, mas excluir pelo tamanho apaga justamente a produção de subsistência que só o censo enxerga. Somar à unidade do vizinho, então, funde explorações distintas num registro inventado.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Um produtor trabalha em regime de parceria: ele conduz o cultivo numa área de terceiros, decide o plantio, organiza o trabalho da família e entrega ao dono da terra uma parte combinada da colheita. O proprietário mora na cidade e não participa das decisões. Ao chegar, o recenseador é recebido pelo parceiro, mas cogita procurar o proprietário para aplicar o questionário, por entender que o estabelecimento pertenceria a quem detém a terra.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar a unidade com quem a explora, pois produtor, proprietário e estabelecimento não são sinônimos, e é a exploração conduzida que o censo investiga.',
    distractors: [
      'Aplicar o questionário ao proprietário da terra, porque o estabelecimento se confunde com a propriedade explorada em parceria.',
      'Aplicar dois questionários, um ao proprietário e outro ao parceiro, dividindo a produção declarada entre eles.',
      'Registrar apenas a parte da colheita entregue ao dono da terra, já que o restante pertence a quem trabalha a área.',
      'Excluir a unidade, porque área explorada em parceria, sem arrendamento formal, não configura estabelecimento do parceiro.',
    ],
    explanation: 'Produtor, proprietário e estabelecimento são três coisas distintas: a terra pode ser de um, a exploração conduzida por outro, e é a <b>unidade de produção</b> — com quem decide, trabalha e responde pela atividade — que o questionário investiga. Parceria, arrendamento e cessão são formas de acesso à terra, não impeditivos de enquadramento.\n\nA pegadinha atrai porque a intuição jurídica aponta o dono da terra como responsável pela área. Mas entrevistar o proprietário ausente geraria respostas de quem não conhece a produção; duplicar questionários dobraria a unidade; e registrar só a parte entregue ao dono apagaria a maior parte da exploração conduzida pelo parceiro.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Uma família ribeirinha mantém tanques de criação de peixes ao lado da moradia: parte do pescado alimenta a casa ao longo do ano e o excedente é vendido na feira do povoado, gerando renda complementar importante. Na entrevista, o produtor pergunta se deve declarar só a parte vendida, já que a parte consumida em casa não passou pelo mercado e não gerou nota nem recibo.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar a produção da unidade como um todo, pois venda e subsistência podem coexistir no mesmo estabelecimento aquícola e ambas fazem parte da exploração investigada.',
    distractors: [
      'Apurar apenas a parte vendida na feira, porque só a produção que passa pelo mercado interessa ao Censo Agro.',
      'Apurar apenas a parte consumida pela família, porque a venda do excedente é atividade comercial, não aquícola.',
      'Dividir a unidade em dois registros, um de subsistência e outro de venda, para separar as finalidades da produção.',
      'Excluir a unidade, porque a mistura de consumo e venda impede classificar a finalidade predominante da criação.',
    ],
    explanation: 'Venda e subsistência <b>coexistem</b> na mesma unidade com frequência: a família consome parte, vende o excedente, e continua sendo um único estabelecimento — aqui, aquícola — com uma única exploração a apurar. O destino de cada parcela da produção não fragmenta a unidade nem retira dela o caráter censitário.\n\nA pegadinha atrai porque a ausência de nota para o autoconsumo sugere invisibilidade estatística, mas é justamente a produção que não passa pelo mercado que só o censo consegue enxergar. Recortar só a venda, só o consumo ou rachar a unidade em dois registros distorce o retrato dessa exploração.',
  },

  // ---------------- CT15 — Atividades e unidades não recenseáveis ----------------
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Num mesmo endereço funcionam um abatedouro que compra animais de produtores da região para abate e venda de carne, e, nos fundos do terreno, um curral onde o mesmo responsável mantém criação própria de bovinos, conduzida por ele ao longo de todo o ano de referência. O responsável argumenta que, sendo um único negócio, ou entra tudo no censo ou não entra nada.\n\nConsiderando as atividades investigadas e as não recenseáveis, conclui-se que:',
    correct: 'O abate de animais comprados de terceiros não é produção da unidade, mas a criação própria conduzida nos fundos deve ser apurada; atividades que coexistem se avaliam separadamente.',
    distractors: [
      'Nada deve ser apurado, porque a presença do abatedouro descaracteriza qualquer criação no mesmo endereço.',
      'Tudo deve ser apurado como um único estabelecimento, incluindo os animais comprados para abate e venda de carne.',
      'O abatedouro deve ser apurado e a criação própria excluída, porque a venda de carne é a atividade principal do local.',
      'A criação própria só deve ser apurada se os animais forem vendidos a compradores de outros municípios.',
    ],
    explanation: 'A fronteira mais cobrada do tópico é <b>produzir × revender ou transformar produto alheio</b>: comprar animal pronto para abater é indústria e comércio sobre produção de terceiros; manter criação própria, conduzida pelo responsável, é exploração pecuária investigada. Coexistindo no mesmo endereço, cada atividade se avalia pelo que é.\n\nA pegadinha atrai pelo argumento do negócio único, mas endereço e dono comuns não fundem naturezas diferentes. Incluir os animais comprados como produção da unidade duplicaria o que os produtores de origem declararão, e condicionar a criação à venda externa inventa critério de destino que não define recenseabilidade.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Uma escola rural mantém, no pátio, canteiros cultivados pelos alunos nas aulas de ciências e algumas fruteiras plantadas para sombra e merenda ocasional. A direção procura a equipe e pede para ser recenseada como estabelecimento agropecuário, argumentando que há cultivo no terreno, que os alunos aprendem a plantar e que o registro ajudaria a escola a conseguir apoio para ampliar a horta.\n\nConsiderando as atividades e unidades não recenseáveis, conclui-se que:',
    correct: 'A escola não configura unidade recenseável pelo cultivo pedagógico do pátio, pois horta de ensino e lazer não é exploração agropecuária conduzida como produção.',
    distractors: [
      'A escola deve ser recenseada, porque qualquer cultivo mantido num terreno caracteriza estabelecimento agropecuário.',
      'A escola deve ser recenseada apenas pelos canteiros dos alunos, ficando as fruteiras de sombra fora do registro.',
      'O registro deve ser feito em nome da direção, para que a escola possa pleitear apoio à ampliação da horta.',
      'A escola só deve ser excluída se a merenda for comprada de produtores da região, e não colhida no pátio.',
    ],
    explanation: 'Lojas, escolas e lazer isolado não configuram unidade de exploração: canteiro de aula de ciências é instrumento pedagógico, e fruteira de sombra com merenda ocasional não é produção conduzida com finalidade de venda ou de sustento de uma família produtora.\n\nA pegadinha atrai porque há plantas de verdade no terreno e um pedido simpático da direção, mas o censo não é cadastro para pleitear apoio, e classificar pela aparência — “tem cultivo, logo é estabelecimento” — dispensa a apuração de atividade e finalidade. Se uma família conduzisse exploração de verdade naquele terreno, seria outra unidade, apurada pelos critérios; a escola, como escola, não entra.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Um hotel-fazenda recebe hóspedes nos fins de semana com passeios a cavalo, piscina e restaurante que compra todos os alimentos de fornecedores da cidade. Os cavalos são mantidos apenas para os passeios dos hóspedes, sem criação ou reprodução conduzida pelo estabelecimento, e não há cultivo nem criação de animais para consumo ou venda no local.\n\nNesse caso, o recenseador deve:',
    correct: 'Não enquadrar o hotel-fazenda como unidade recenseável, pois lazer e hospedagem com animais de passeio, sem produção conduzida, não configuram exploração agropecuária.',
    distractors: [
      'Enquadrar o local como unidade de criação de equinos, porque há cavalos mantidos no estabelecimento ao longo do ano.',
      'Enquadrar o restaurante como unidade produtiva, porque ele transforma alimentos comprados de fornecedores.',
      'Registrar os cavalos de passeio como plantel da unidade, já que permanecem no local durante todo o ano de referência.',
      'Enquadrar o local se a hospedagem for a principal fonte de renda da família proprietária do hotel-fazenda.',
    ],
    explanation: 'Lazer isolado não configura exploração: cavalo mantido para passeio de hóspede é equipamento de serviço turístico, não criação; restaurante que compra alimento pronto transforma produto alheio, não produz. Sem cultivo, criação ou exploração conduzida com finalidade de venda ou subsistência, não há unidade a apurar, ainda que o cenário seja uma fazenda.\n\nA pegadinha atrai porque o nome “hotel-fazenda” e a presença de animais imitam uma unidade pecuária. Mas quem decide é a atividade apurada: se o local mantivesse criação própria ou cultivo para abastecer o restaurante, essa produção seria avaliada pelos critérios; do jeito descrito, é hospedagem e lazer.',
  },

  // ---------------- CT16 — Produtor sem área ----------------
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Durante a safra de 2026, uma coletora trabalhou em várzeas de terceiros e em áreas de uso comum colhendo açaí, que vendia em fruto a atravessadores do porto, sem manter área própria ou ocupada em nenhum momento do ano. Ao ser procurada, ela afirma que, por não ter terra nem açaizal plantado, não seria “produtora” para o censo.\n\nConsiderando o produtor sem área, conclui-se que:',
    correct: 'A coletora pode ser investigada como produtora sem área, pois desenvolve atividade produtiva extrativa sem manter área própria ou ocupada na data de referência.',
    distractors: [
      'A coletora não deve ser investigada, porque sem área própria ou ocupada não há estabelecimento a recensear.',
      'A atividade deve ser registrada nos questionários dos donos das várzeas onde a coleta foi realizada na safra.',
      'A coletora só deve ser investigada se plantar um açaizal próprio antes do fim da coleta no município.',
      'A venda do fruto a atravessadores é atividade comercial, devendo ser excluída do universo do Censo Agro.',
    ],
    explanation: 'Produtor sem área desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência — o extrativista que coletou no período é o exemplo clássico. Ausência de propriedade não significa ausência de produção censitária; o questionário registra a atividade conforme o caso.\n\nA pegadinha atrai porque a intuição associa produtor a terra plantada, e a própria coletora se desqualifica. Mas registrar sua produção nos questionários dos donos das várzeas atribuiria a exploração a quem não a conduziu, e tratá-la como comerciante confunde coleta extrativa com revenda: ela não compra açaí para revender, ela o produz pela coleta.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Um atravessador passa o ano comprando a produção de dezenas de pequenos produtores da região e revendendo-a, com margem, a mercados da cidade, sem manter área, cultivo ou criação próprios. Ele procura a equipe afirmando que, por lidar diariamente com a produção agrícola e não possuir terra, deveria ser recenseado como produtor sem área.\n\nNesse caso, o recenseador deve:',
    correct: 'Não enquadrar o atravessador como produtor sem área, porque comprar e revender produção alheia é comércio, e não atividade produtiva conduzida por ele.',
    distractors: [
      'Enquadrar o atravessador como produtor sem área, pois ele atua na cadeia agrícola sem manter área própria.',
      'Registrar o volume revendido como produção do atravessador, somando o que comprou dos pequenos produtores.',
      'Enquadrar o atravessador apenas se ele também transportar a produção comprada até os mercados da cidade.',
      'Registrar o atravessador nos questionários dos produtores, como unidade vinculada a cada um deles.',
    ],
    explanation: 'Sem área não é sem critério: a atividade precisa ser <b>produção</b>. Coletar produto extrativo é produzir sem manter área; comprar a colheita alheia e revendê-la com margem é comércio sobre produção de terceiros, ainda que o atravessador seja peça central da cadeia local.\n\nA pegadinha atrai porque ele está todos os dias no meio da produção e também não tem terra, combinando os dois traços superficiais do conceito. Mas somar o volume revendido como produção dele duplicaria o que os produtores declararão, e acrescentar o transporte só somaria serviço à revenda, sem criar produção.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Um extrativista coleta castanha em vários pontos de mata ao longo do rio, em áreas de terceiros e de uso comum, conduzindo sozinho a coleta, o transporte até o porto e a venda da produção, sem manter área própria ou ocupada. Ao ser abordado num dos pontos, ele sugere que cada ponto de coleta seja registrado separadamente, para mostrar a extensão do seu trabalho ao longo do rio.\n\nConsiderando o produtor sem área, conclui-se que:',
    correct: 'A coleta é uma só exploração conduzida pelo extrativista sem área, e não deve ser multiplicada em registros separados por ponto de coleta.',
    distractors: [
      'Cada ponto de coleta deve gerar um registro próprio, pois são locais distintos de produção ao longo do rio.',
      'Os donos das áreas de cada ponto devem responder pela castanha coletada em suas matas durante a safra.',
      'A atividade deve ser excluída, porque coleta em área de terceiros, sem documento, não configura exploração.',
      'A produção deve ser dividida entre os pontos de coleta, proporcionalmente ao tempo gasto em cada um deles.',
    ],
    explanation: 'Atuar em vários locais sem manter área não multiplica a unidade: a exploração é uma, conduzida por quem coleta e responde pela produção, ainda que os pontos de trabalho se espalhem por matas de terceiros e áreas de uso comum ao longo do rio.\n\nA pegadinha atrai porque cada ponto é um lugar físico distinto, sugerindo vários registros. Mas multiplicar o extrativista por ponto infla o número de unidades e fragmenta uma exploração só; atribuir a castanha aos donos das matas, então, entrega a produção a quem apenas cedeu o espaço. Falta de documento da área, por sua vez, não descaracteriza a atividade extrativa conduzida.',
  },

  // ---------------- CT17 — Situações especiais e formas de exploração ----------------
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Um estabelecimento tem a sede, com moradia da família e galpões, num setor de um município, e a maior parte das terras de cultivo num setor vizinho, já em outro município, onde não há construção alguma. O recenseador do setor das terras cogita entrevistar a unidade ali mesmo, argumentando que é onde está a produção e que o colega do setor da sede ficaria apenas com a moradia.\n\nConsiderando as situações especiais e formas de exploração, conclui-se que:',
    correct: 'Área em mais de um setor ou município é recenseada no setor da sede; sem sede, na maior parte das terras, e não onde cada recenseador encontrar a produção.',
    distractors: [
      'A unidade deve ser entrevistada no setor das terras, porque é onde a produção efetivamente acontece.',
      'A unidade deve ser dividida em dois registros, um para a sede e outro para as terras de cultivo.',
      'Cabe ao produtor escolher em qual dos dois setores prefere ser recenseado, conforme sua conveniência.',
      'As terras devem ser registradas nos dois municípios, para que nenhum deles fique sem a produção declarada.',
    ],
    explanation: 'Áreas em setores ou municípios diferentes são situação especial com regra própria: o estabelecimento é recenseado <b>no setor da sede</b>; não havendo sede, no setor onde está a maior parte das terras. A regra existe para a unidade entrar uma única vez, inteira, num recorte só.\n\nA pegadinha atrai porque a produção está visivelmente do lado das terras, mas entrevistar ali, dividir em dois registros ou registrar nos dois municípios quebra a unicidade da unidade e gera duplicidade ou fragmentação. Também não cabe ao produtor escolher o setor: quem decide é o critério previsto, aplicado aos fatos apurados.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Dois irmãos herdaram uma propriedade e, embora a terra continue registrada como um único imóvel, cada um conduz sua própria exploração em metades separadas por cerca: plantios diferentes, trabalhadores diferentes, decisões e vendas independentes. Um deles pede um único questionário para a propriedade inteira, argumentando que o imóvel é um só e que a família sempre trabalhou junta.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar as explorações conforme a condução encontrada, pois propriedade, produtor e estabelecimento podem se separar, e imóvel único não funde explorações independentes.',
    distractors: [
      'Aplicar um único questionário à propriedade inteira, porque o imóvel registrado como um só define um único estabelecimento.',
      'Registrar a produção dos dois irmãos em nome do mais velho, que representa a família perante o censo.',
      'Excluir uma das metades, porque duas explorações no mesmo imóvel configurariam duplicidade de registro.',
      'Somar as produções num registro só e dividir o total igualmente entre os irmãos ao fim da entrevista.',
    ],
    explanation: 'Propriedade, produtor e estabelecimento podem se separar: um imóvel só pode abrigar explorações distintas, conduzidas por produtores diferentes, assim como um produtor pode conduzir exploração em terras de vários donos. Quem define a unidade é a <b>condução da exploração</b> — decisões, trabalho e produção sob uma mesma administração.\n\nA pegadinha atrai porque o registro do imóvel e a história familiar sugerem unidade única, mas fundir as duas explorações num questionário só apaga um produtor e mistura produções independentes. Excluir uma metade, então, trocaria a fusão indevida por omissão.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Uma área de cultivo foi objeto de partilha entre herdeiros durante o ano de referência, e parte dela está em litígio judicial, com dois familiares reivindicando a mesma parcela e ambos mantendo plantio em trechos dela. Ao chegar, o recenseador é pressionado por um dos lados a registrar a área inteira em seu nome, como prova de posse para o processo em andamento.\n\nConsiderando as situações especiais, a conduta adequada é:',
    correct: 'Apurar a exploração conforme a situação encontrada e os critérios do manual, sem decidir a disputa de posse nem registrar a área como prova para uma das partes.',
    distractors: [
      'Registrar a área inteira em nome de quem a reivindica com mais documentos, para ajudar a resolver o litígio.',
      'Excluir a área do censo enquanto durar o litígio, porque unidade em disputa não pode ser recenseada.',
      'Registrar a parcela litigiosa nos dois nomes, para que nenhum dos lados seja prejudicado pelo censo.',
      'Aguardar a decisão judicial final antes de coletar o setor, suspendendo o percurso naquela área.',
    ],
    explanation: 'Partilha, litígio, unidade nova e sem produção são situações especiais com tratamento previsto: o censo apura a <b>exploração</b> — quem conduz a atividade, em que área, com que produção — sem se tornar juiz da posse nem produzir prova para processo alheio.\n\nA pegadinha atrai porque um dos lados apresenta documentos e pede “justiça” ao recenseador, mas registrar a área como prova desvia o censo de sua finalidade estatística. Excluir a área em litígio ou registrá-la em dobro também erra: a produção que existe no período de referência precisa entrar uma única vez, conforme a situação apurada.',
  },

  // ---------------- CT18 — Sigilo estatístico e proteção de dados ----------------
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Um órgão municipal de fiscalização ambiental procura o posto censitário e pede a relação dos produtores que declararam cultivo próximo a cursos d’água, para programar vistorias nas propriedades. O fiscal argumenta que a finalidade é proteger o meio ambiente, que o dado já foi coletado e que a prefeitura cedeu a sala onde o posto funciona durante a operação.\n\nConsiderando o sigilo estatístico, conclui-se que:',
    correct: 'A relação individualizada não deve ser fornecida, pois as informações coletadas têm finalidade estatística e são protegidas pelo sigilo, ainda que o pedido tenha finalidade pública.',
    distractors: [
      'A relação pode ser fornecida ao órgão municipal, porque a proteção ambiental é finalidade compatível com o censo.',
      'A relação pode ser fornecida apenas com nomes e localidades, omitindo os valores de área e produção declarados.',
      'A relação pode ser fornecida ao fim da coleta, quando os questionários já tiverem sido transmitidos e conferidos.',
      'Os produtores citados podem ser avisados e, não havendo oposição deles, a relação pode ser entregue ao órgão.',
    ],
    explanation: 'Sigilo estatístico protege a confidencialidade das informações individualizadas e veda seu uso para fins estranhos à estatística — inclusive fiscalização, ainda que ambiental e bem-intencionada. É essa garantia que sustenta a franqueza de quem declara.\n\nA pegadinha atrai porque a finalidade parece nobre e a prefeitura ajuda a operação, mas sigilo não depende da boa intenção de quem pede nem do momento da coleta. Omitir valores, esperar o fim da operação ou colher não-oposição dos citados não convertem dado censitário em cadastro de fiscalização; o que o município pode usar é o resultado agregado divulgado.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Para agilizar a conferência dos registros do dia, um recenseador fotografa com o celular pessoal as telas de vários questionários preenchidos e envia as imagens ao grupo de mensagens da equipe, pedindo que os colegas apontem inconsistências. Ele argumenta que o grupo é fechado, que todos são da mesma equipe e que assim a revisão anda mais rápido que no aparelho de coleta.\n\nNesse caso, a conduta adequada é:',
    correct: 'Não fotografar nem enviar telas de questionários por canais pessoais; a conferência se faz no DMC e pelos canais da operação, protegendo os dados individualizados.',
    distractors: [
      'Enviar as imagens apenas ao grupo fechado da equipe, porque todos os participantes são recenseadores da operação.',
      'Enviar as imagens apagando o nome do produtor, mantendo visíveis os demais dados do questionário fotografado.',
      'Fotografar as telas sem enviar a ninguém, guardando as imagens no celular pessoal para conferência posterior.',
      'Enviar as imagens ao supervisor pelo celular pessoal, já que ele é o responsável direto pela conferência dos registros.',
    ],
    explanation: 'Sigilo também é conduta operacional: não se expõe questionário com dados individualizados em canal pessoal, ainda que o grupo seja da própria equipe. Foto de tela escapa do controle da operação — fica salva em aparelhos pessoais, pode ser reenviada e vincula respostas identificáveis fora do ambiente protegido do DMC.\n\nA pegadinha atrai porque a revisão coletiva parece eficiente e o grupo, confiável. Mas apagar só o nome não anonimiza um registro de setor pequeno, guardar no celular pessoal já é exposição, e nem o supervisor deve receber dado individualizado por canal pessoal: a conferência tem caminho próprio, dentro dos instrumentos da operação.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Em casa, durante um almoço de família, um recenseador comenta com parentes a produção surpreendentemente alta declarada por um conhecido da região, entrevistado naquela semana, e a situação financeira delicada que outro produtor relatou durante a entrevista. Ele argumenta que está fora do horário de trabalho, entre pessoas de confiança, e que não mostrou documento algum a ninguém.\n\nConsiderando o sigilo estatístico e a ética da coleta, conclui-se que:',
    correct: 'O sigilo acompanha o recenseador fora do campo: comentar respostas individualizadas, ainda que em família e sem mostrar documentos, viola a confidencialidade garantida ao informante.',
    distractors: [
      'O comentário é permitido fora do horário de trabalho, desde que nenhum documento seja mostrado aos parentes.',
      'O comentário é permitido se os parentes prometerem não repetir as informações ouvidas durante o almoço.',
      'Apenas a situação financeira deve ser preservada, podendo a produção declarada ser comentada entre pessoas de confiança.',
      'O sigilo vale apenas para os registros do aparelho, não alcançando o que o recenseador ouviu durante a entrevista.',
    ],
    explanation: 'Manter sigilo das informações individualizadas é dever de quem coleta, dentro e fora do campo: o informante confiou suas respostas ao censo sob garantia de confidencialidade, e essa garantia não expira no fim do expediente nem se afrouxa entre parentes.\n\nA pegadinha atrai porque não houve documento exibido nem intenção de prejudicar, mas divulgar de viva voz produção e situação financeira identificáveis é divulgação do mesmo jeito. Promessa de não repetir e distinção entre tipos de dado são atenuantes inventados; o comportamento esperado é não comentar respostas de informantes em nenhum ambiente.',
  },

  // ---------------- CT19 — Crítica e consistência do questionário ----------------
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Durante a entrevista, o DMC aponta crítica porque o detalhamento informado não combina com a atividade declarada no início do questionário. Ao ser questionado, o produtor reconhece que descreveu mal a atividade principal e corrige a informação, o que muda o fluxo dos itens seguintes. O recenseador cogita manter a atividade original e ajustar o detalhamento, para não refazer a parte já preenchida da entrevista.\n\nConsiderando a crítica e a consistência do questionário, conclui-se que:',
    correct: 'A correção confirmada pelo informante deve ser registrada e o fluxo, seguido a partir dela, sem manter declaração sabidamente errada para economizar retrabalho.',
    distractors: [
      'A atividade original deve ser mantida, ajustando-se o detalhamento para que a crítica desapareça do registro.',
      'O detalhamento corrigido deve ser lançado no lugar da atividade, sem alterar o item inicial do questionário.',
      'A entrevista deve ser encerrada e reiniciada outro dia, porque correção de atividade invalida o registro inteiro.',
      'As duas versões devem ser registradas em campos de observação, deixando a escolha para a apuração dos dados.',
    ],
    explanation: 'Diante da inconsistência, o procedimento é <b>confirmar com o informante</b> — e, confirmada a correção, registrá-la fielmente, seguindo o fluxo que dela decorre. Crítica que revela erro de declaração cumpriu exatamente o seu papel.\n\nA pegadinha atrai porque refazer parte da entrevista custa tempo e a atividade original já estava lançada, mas manter declaração que o próprio produtor reconheceu errada, maquiando o detalhamento para silenciar a crítica, fabrica consistência falsa. Registrar as duas versões para a apuração decidir também abdica da confirmação que só pode ser feita ali, com o informante presente.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Um produtor não sabe informar a quantidade colhida numa cultura secundária da unidade e, constrangido, pede que o recenseador “coloque um número aproximado”, sugerindo usar a colheita do vizinho, que plantou área semelhante, como referência. O vizinho, presente na conversa, confirma o valor dele e autoriza o uso na entrevista do outro.\n\nNesse caso, o recenseador deve:',
    correct: 'Não estimar nem importar valor de terceiro: deve conduzir a apuração com o informante e, persistindo o desconhecimento, tratar o item pelo procedimento e registrar a pendência.',
    distractors: [
      'Lançar a quantidade do vizinho, porque ele autorizou o uso e as áreas plantadas são semelhantes.',
      'Lançar uma estimativa própria, calculada pela área plantada e pela produtividade média da região.',
      'Deixar o item em branco sem qualquer registro, para não travar o fluxo do questionário no aparelho.',
      'Lançar zero na quantidade colhida, já que o produtor não soube informar o valor da cultura secundária.',
    ],
    explanation: 'Consistência não se fabrica: diante de resposta desconhecida ou divergente, confirma-se com o informante, segue-se a orientação do sistema e da supervisão e registra-se a pendência com precisão — sem estimar, sem tirar média e sem importar informação de terceiros, ainda que autorizada.\n\nA pegadinha atrai porque o vizinho está presente, autoriza e plantou área parecida, mas a colheita dele é dado de outra unidade; lançá-la aqui duplicaria produção e apagaria o desconhecimento real do informante. Zero lançado por desconhecimento também é dado falso: afirma que nada foi colhido, o que ninguém declarou.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Na revisão dos registros, o DMC aponta pendência num questionário concluído pela manhã: um item de detalhamento ficou sem resposta e só pode ser esclarecido com o produtor, que mora no trecho mais afastado do setor. O prazo de entrega do setor é no dia seguinte, e o recenseador cogita fechar o registro como está, sem mencionar a pendência, para não atrasar a equipe.\n\nConsiderando a crítica e a consistência do questionário, conclui-se que:',
    correct: 'A pendência deve ser registrada com precisão e comunicada à supervisão para saneamento pelo procedimento, ainda que o retorno ao produtor custe tempo e aperte o prazo.',
    distractors: [
      'O registro pode ser fechado sem mencionar a pendência, porque um item de detalhamento não compromete o questionário.',
      'O item pendente pode ser preenchido com o valor mais comum entre as unidades semelhantes já entrevistadas no setor.',
      'O registro inteiro deve ser excluído, para o setor ser entregue apenas com questionários sem pendência alguma.',
      'A pendência pode ser apagada se o produtor for de difícil acesso, registrando-se o setor como concluído.',
    ],
    explanation: 'Pendência se registra com precisão e se sana pelo procedimento, com orientação do sistema e da supervisão. Esconder pendência é pior do que registrá-la, porque entrega dado incompleto como se estivesse conferido — e o prazo apertado é justamente a pressão que o procedimento foi desenhado para resistir.\n\nA pegadinha atrai porque o item parece pequeno e o retorno, caro. Mas preencher com o valor mais comum do setor é estimativa disfarçada, excluir o registro apaga uma entrevista inteira e apagar a pendência por dificuldade de acesso transforma o trecho mais isolado do setor no menos conferido.',
  },
];

const counters = new Map<string, number>();

export const IBGE_CES3_TECNICOS: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces3-ct${topicNumber}-${String(next).padStart(2, '0')}`,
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
