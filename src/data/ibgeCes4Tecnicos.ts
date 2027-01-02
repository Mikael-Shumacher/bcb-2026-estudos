import type { Question } from '../types';
import { buildIbgeCes4Questions, type IbgeCes4Seed as Seed } from './ibgeCes4Seed';
import {
  CT1, CT2, CT3, CT4, CT5, CT6, CT7, CT8, CT9, CT10,
  CT11, CT12, CT13, CT14, CT15, CT16, CT17, CT18, CT19,
} from './ibgeSeedShared';

/**
 * Lote 4 autoral no padrão Cesgranrio — Conhecimentos Técnicos do IBGE
 * Recenseador (12º Censo Agro 2027): 91 questões (5 por tópico nos
 * tópicos mais rasos do banco, 4 em CT2/CT6/CT14/CT17, que já tinham
 * 17–20 questões), dificuldade mista com peso difícil. Contextualização
 * de campo → comando em parágrafo próprio → 5 alternativas paralelas;
 * incisos, quando há, em linhas próprias. Conteúdo fiel ao programa
 * (ibgeRecenseadorProgram.ts), sem regra oficial inventada e sem
 * copiar enunciado de prova real.
 */

const SEEDS: Seed[] = [
  // ---------------- CT1 — O IBGE e a produção de informações ----------------
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1, difficulty: 'facil',
    statement: 'Numa audiência pública, um morador cita resultados divulgados do Censo Agro de operações anteriores para mostrar que a produção de leite do município diminuiu ao longo dos anos, enquanto a de grãos cresceu. Ele usa apenas tabelas agregadas por município, sem citar nenhum produtor pelo nome.\n\nEsse uso das informações produzidas pelo IBGE é:',
    correct: 'legítimo, porque os resultados agregados retratam a realidade e apoiam a cidadania e o planejamento.',
    distractors: [
      'indevido, porque resultado de censo só pode ser usado por órgãos do governo federal.',
      'legítimo apenas se o morador tiver sido entrevistado na operação citada na audiência.',
      'indevido, porque comparar operações diferentes mistura censos com pesquisas amostrais.',
      'legítimo apenas para o ano da coleta, sem comparações com operações anteriores.',
    ],
    explanation: 'O IBGE produz informações estatísticas e geográficas para retratar a realidade brasileira e apoiar cidadania e planejamento. Tabelas agregadas por município são justamente o produto público do censo.\n\n— <b>Uso legítimo:</b> acompanhar mudanças produtivas ao longo do tempo com dados agregados.\n— <b>Uso vedado:</b> expor respostas individualizadas de quem foi entrevistado.\n\nA pegadinha é tratar todo dado censitário como sigiloso: o sigilo protege a informação individual, não o retrato agregado divulgado.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1, difficulty: 'medio',
    statement: 'Dois municípios vizinhos apresentam produção total de mandioca parecida nos resultados agregados, mas num deles a produção está concentrada perto da sede e, no outro, espalhada por povoados distantes. Um técnico afirma que, se os totais são iguais, a localização das unidades não acrescenta nada ao retrato.\n\nDe acordo com a produção de informações do IBGE, conclui-se que:',
    correct: 'a dimensão geográfica importa: saber onde a produção está muda a leitura do território, mesmo com totais parecidos.',
    distractors: [
      'o técnico tem razão, porque o censo produz apenas tabelas de totais por município.',
      'a localização só importa nos setores urbanos, onde os endereços são mais próximos.',
      'a concentração perto da sede indica erro de coleta e deve ser corrigida na apuração.',
      'os totais iguais obrigam a tratar os dois municípios como um único recorte territorial.',
    ],
    explanation: 'Estatística e geografia caminham juntas na produção do IBGE: contar quanto se produz sem saber onde não retrata o território. A base territorial permite agregar por município, distrito e setor e enxergar a distribuição espacial.\n\nA pegadinha é reduzir o censo a uma tabela de totais. Totais iguais podem esconder estruturas territoriais muito diferentes, e é essa diferença que orienta estradas, assistência técnica e políticas locais.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1, difficulty: 'dificil',
    statement: 'Num povoado, os moradores chamam de “produtor” apenas quem vende a produção na feira da sede. Ao chegar a uma família que planta para o consumo próprio e vende só um excedente ocasional, o recenseador cogita excluí-la, argumentando que respeitar o costume local tornaria o resultado mais fiel à realidade daquela comunidade.\n\nNesse caso, o recenseador deve:',
    correct: 'aplicar o conceito padronizado do manual, pois é a uniformidade de critério que torna os resultados comparáveis entre lugares.',
    distractors: [
      'seguir o costume do povoado, porque cada comunidade define quem é produtor no seu território.',
      'incluir a família apenas se o excedente vendido superar o consumo próprio da casa.',
      'registrar a família como observação, sem questionário, para não distorcer o total do povoado.',
      'consultar os vizinhos sobre o enquadramento e adotar a opinião da maioria dos moradores.',
    ],
    explanation: 'Conceitos operacionais comuns entre equipes e lugares são condição de comparabilidade: se cada povoado usasse o próprio costume, os totais municipais somariam coisas diferentes.\n\n— <b>Critério local:</b> pode ajudar a encontrar unidades, mas não define o enquadramento.\n— <b>Critério do manual:</b> decide igual em todo o país quem entra no universo investigado.\n\nA pegadinha atrai pela ideia de “respeitar a realidade local”, mas trocar o conceito pelo costume destrói justamente a comparação que o censo existe para permitir.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1, difficulty: 'medio',
    statement: 'Uma pesquisa por amostra estimou, com margem de erro, a área plantada de uma cultura no estado. Meses depois, o Censo Agro apurou as unidades do universo definido pelos critérios e chegou a um total diferente da estimativa. Um comentarista conclui que um dos dois trabalhos está errado e deve ser descartado.\n\nA conclusão adequada é que:',
    correct: 'os desenhos são distintos: a amostra estima a partir de uma parcela, e o censo busca recensear o universo definido.',
    distractors: [
      'o censo deve ser descartado, porque a estimativa amostral é sempre mais atualizada.',
      'a amostra deve ser refeita com as respostas individuais do censo, produtor por produtor.',
      'o total do censo deve ser ajustado até coincidir com a estimativa da pesquisa amostral.',
      'a diferença prova que o censo entrevistou também unidades fora do universo investigado.',
    ],
    explanation: 'Censo e pesquisa amostral têm desenhos diferentes: a amostra observa uma parcela selecionada e estima o todo com margem de erro; o censo busca todas as unidades do universo definido pelos critérios.\n\nA pegadinha é tratar estimativa e apuração censitária como se fossem o mesmo produto. Divergir dentro do esperado não invalida nenhum dos dois; confundir os desenhos, sim, invalida a leitura.',
  },
  {
    topicId: 'ibge-rec-ct-01', topicTitle: CT1, difficulty: 'dificil',
    statement: 'Durante a coleta, um produtor condiciona a entrevista: só responde se o recenseador garantir que suas respostas serão usadas para incluí-lo num cadastro de benefício rural e, ao mesmo tempo, que nenhum órgão saberá o que ele declarou. O recenseador percebe que as duas exigências apontam em sentidos opostos.\n\nNesse caso, o recenseador deve:',
    correct: 'esclarecer que o censo não é cadastro de benefícios e que as respostas individualizadas são sigilosas, sem prometer inclusão em programa algum.',
    distractors: [
      'prometer a inclusão no benefício e manter o sigilo, para não perder a entrevista da unidade.',
      'aceitar a condição do sigilo e registrar o pedido de benefício no questionário como observação.',
      'explicar que o cadastro é possível, desde que o produtor autorize o repasse das respostas.',
      'encerrar a visita sem entrevistar, porque condicionar a resposta exclui a unidade do universo.',
    ],
    explanation: 'O censo retrata a realidade com finalidade estatística: não é fiscalização nem cadastro de benefícios, e as respostas individualizadas são protegidas por sigilo.\n\n— <b>Promessa vedada:</b> garantir benefício em troca de resposta desvia a finalidade da coleta.\n— <b>Sigilo devido:</b> proteger o que foi declarado, sem transformar isso em moeda de troca.\n\nA pegadinha junta um pedido indevido e um direito legítimo na mesma frase; separar os dois é o que mantém a entrevista e a confiança na operação.',
  },

  // ---------------- CT2 — Objetivo, abrangência e referência ----------------
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2, difficulty: 'facil',
    statement: 'No treinamento, a instrutora escreve no quadro três marcos do 12º Censo Agro e pede que a turma associe cada um ao seu papel na operação:\nI. Coleta das informações em campo.\nII. Período em que os eventos investigados ocorreram.\nIII. Dia que fixa a condição existente para os itens de “foto”.\n\nA associação correta dos marcos é:',
    correct: 'I ocorre em 2027; II vai de 01/01 a 31/12/2026; III é 31/12/2026.',
    distractors: [
      'I ocorre em 2026; II vai de 01/01 a 31/12/2027; III é 31/12/2027.',
      'I ocorre em 2027; II é apenas o mês da visita; III é 01/01/2026.',
      'I ocorre em 2027; II vai de 01/01 a 31/12/2026; III é o dia da entrevista.',
      'I ocorre em 2026; II vai de 01/01 a 31/12/2026; III é 31/12/2027.',
    ],
    explanation: 'Os três tempos do 12º Censo Agro não se confundem:\n\n— <b>Coleta:</b> em 2027, quando a equipe visita o campo.\n— <b>Período de referência:</b> de 01/01 a 31/12/2026, quando os eventos investigados aconteceram.\n— <b>Data de referência:</b> 31/12/2026, a foto da condição existente naquele dia.\n\nA pegadinha é trocar o ano da coleta pelo ano investigado ou transformar o dia da entrevista em referência, o que deslocaria todas as respostas.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2, difficulty: 'dificil',
    statement: 'Um estabelecimento funcionou com um único produtor durante todo o ano de 2026. Em março de 2027, já com a coleta em andamento, a área foi partilhada entre três herdeiros, que passaram a explorar cada parte separadamente. Na visita, um dos herdeiros afirma que agora são três unidades e que a entrevista deve refletir apenas a situação atual.\n\nNesse caso, o recenseador deve:',
    correct: 'apurar a unidade conforme a referência de 2026 e seguir o procedimento do manual para a situação encontrada, sem apagar o ano investigado.',
    distractors: [
      'criar três questionários referentes a 2027 e descartar a situação existente em 2026.',
      'entrevistar apenas o herdeiro mais velho, como representante da situação atual da área.',
      'excluir a unidade, porque a partilha posterior à referência inviabiliza a apuração.',
      'registrar a partilha como se tivesse ocorrido em 31/12/2026, para simplificar o registro.',
    ],
    explanation: 'A coleta de 2027 investiga o período e a data de referência de 2026; mudanças posteriores são tratadas pelo procedimento do manual para situações especiais, sem reescrever o ano investigado.\n\nA pegadinha é deixar a situação do dia da visita substituir a referência. Partilha em 2027 não apaga a unidade que existiu e produziu em 2026, nem autoriza antecipar a divisão para dezembro daquele ano.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2, difficulty: 'dificil',
    statement: 'Na franja urbana de um município, uma família mantém criação de aves e uma horta comercial num terreno cercado entre casas e uma oficina. Um colega sugere pular o endereço, argumentando que o Censo Agro investiga apenas a zona rural e que ali o recorte é urbano.\n\nNesse caso, a conduta adequada é:',
    correct: 'verificar a unidade pelos critérios de recenseabilidade, pois a abrangência do censo não se limita ao endereço rural.',
    distractors: [
      'pular o endereço, porque unidade em recorte urbano está fora da abrangência do censo.',
      'registrar a unidade apenas se a família também tiver área na zona rural do município.',
      'transferir o endereço para o setor rural mais próximo, onde a coleta é permitida.',
      'anotar a atividade como observação do setor, sem aplicar o questionário à família.',
    ],
    explanation: 'A abrangência do Censo Agro é definida pela atividade e pelos critérios de recenseabilidade, não pelo rótulo urbano ou rural do endereço. Unidade produtiva em recorte urbano deve ser verificada, não excluída de antemão.\n\nA pegadinha é confundir situação do setor com universo investigado: aparência e localização não decidem sozinhas; quem decide é a abordagem pelos critérios.',
  },
  {
    topicId: 'ibge-rec-ct-02', topicTitle: CT2, difficulty: 'dificil',
    statement: 'Um produtor comprou adubo e sementes em novembro de 2026, guardou tudo no galpão e só plantou em fevereiro de 2027. Na entrevista, ele quer declarar o plantio como atividade de 2026, pois o gasto foi feito naquele ano, e sugere lançar a área plantada no período de referência.\n\nNesse caso, o recenseador deve:',
    correct: 'registrar cada fato conforme a referência do item, sem transformar a compra de insumos de 2026 em plantio daquele ano.',
    distractors: [
      'lançar a área plantada em 2026, porque a decisão e o gasto ocorreram no período de referência.',
      'omitir a compra e o plantio, porque nenhum dos dois fatos pertence integralmente a 2026.',
      'registrar o plantio em dezembro de 2026, mês intermediário entre a compra e o uso dos insumos.',
      'condicionar o registro à colheita de 2027, confirmando se o plantio realmente vingou.',
    ],
    explanation: 'Cada item do questionário tem sua referência: fato ocorrido no período de 2026 entra como fato daquele período; plantio realizado em 2027 não é antecipado porque o insumo foi comprado antes.\n\nA pegadinha é fundir gasto, decisão e plantio num único evento. O censo registra o que aconteceu em cada referência, sem deslocar datas para “fechar” a história da unidade.',
  },

  // ---------------- CT3 — Estrutura censitária e funções de campo ----------------
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3, difficulty: 'facil',
    statement: 'Num posto censitário, chegam ao mesmo tempo três demandas: organizar documentos administrativos da base, resolver uma falha do aplicativo no DMC e orientar um recenseador sobre um limite de setor duvidoso. A equipe precisa encaminhar cada demanda à função correspondente.\n\nO encaminhamento adequado é:',
    correct: 'administração com o ACA, tecnologia com o ACI e dúvida de limite com o ACS, supervisor direto do recenseador.',
    distractors: [
      'administração com o ACI, tecnologia com o ACS e dúvida de limite com o ACA.',
      'as três demandas com o AOR, porque ele gere o posto e concentra todas as decisões.',
      'administração com o ACS, tecnologia com o ACA e dúvida de limite com o ACI.',
      'as três demandas com o monitoramento de qualidade, que acompanha a coleta inteira.',
    ],
    explanation: 'As funções de campo têm âmbitos próprios:\n\n— <b>ACA:</b> apoia a administração do posto.\n— <b>ACI:</b> apoia a tecnologia, como o DMC.\n— <b>ACS:</b> supervisiona diretamente o recenseador e orienta o trabalho de campo.\n\nA pegadinha é concentrar tudo em quem gere o posto ou no monitoramento: gestão, apoio e supervisão direta são papéis diferentes na estrutura.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3, difficulty: 'medio',
    statement: 'Um recenseador argumenta que, como a estrutura da operação é temporária e o posto fechará ao fim da coleta, os procedimentos podem ser simplificados na reta final: afinal, ninguém conferirá os registros depois que a equipe for desfeita. Um colega discorda e lembra que há monitoramento de qualidade durante a operação.\n\nDe acordo com a estrutura censitária, conclui-se que:',
    correct: 'a temporariedade da estrutura não suspende conceitos nem procedimentos, e a qualidade é acompanhada durante a coleta.',
    distractors: [
      'o recenseador tem razão, porque estrutura temporária não responde pelos registros produzidos.',
      'os procedimentos valem só até o monitoramento de qualidade visitar o posto pela última vez.',
      'a simplificação é permitida se o ACS autorizar verbalmente no fim da operação.',
      'o colega exagera, porque monitoramento de qualidade só confere registros após o fechamento.',
    ],
    explanation: 'A operação integra estruturas permanentes e temporárias, mas conceito e procedimento valem durante toda a coleta; CNQ/CEQ monitoram a qualidade enquanto o trabalho acontece, não apenas no fim.\n\nA pegadinha é transformar o caráter temporário do posto em licença para afrouxar o método justamente quando a pressa aumenta.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3, difficulty: 'dificil',
    statement: 'O acompanhamento de produtividade mostra um posto atrasado em relação aos demais da área. Para recuperar o ritmo, sugere-se ao recenseador que encurte as entrevistas das unidades pequenas, pulando perguntas que ele julgar óbvias, já que o acompanhamento cobra números, não detalhes.\n\nNesse caso, o recenseador deve:',
    correct: 'manter a coleta completa conforme o manual e comunicar o conflito de prazo pela cadeia de supervisão.',
    distractors: [
      'encurtar as entrevistas das unidades pequenas, porque o acompanhamento de produtividade prevalece.',
      'pular as perguntas óbvias apenas nas unidades que ele já conhece de visitas anteriores.',
      'preencher as perguntas puladas com as respostas mais comuns do setor, ao fim do dia.',
      'transferir as unidades pequenas para o colega do setor vizinho, sem comunicar a supervisão.',
    ],
    explanation: 'Acompanhamento de postos e produtividade (ACR) e supervisão direta (ACS) não autorizam mutilar o questionário: cada unidade é apurada pelos mesmos conceitos e fluxos.\n\nA pegadinha é opor prazo e qualidade como se um anulasse o outro. Conflito de ritmo se resolve pela cadeia de supervisão, com reorganização do trabalho, nunca com entrevista encurtada por conta própria.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3, difficulty: 'medio',
    statement: 'Durante a coleta, profissionais de monitoramento de qualidade acompanham uma entrevista, conferem o registro e apontam uma inconsistência entre a área declarada e a atividade descrita. O recenseador entende que, como o monitoramento já viu o problema, ele não precisa fazer nada a respeito.\n\nNesse caso, a conduta adequada é:',
    correct: 'tratar a inconsistência pelo procedimento, confirmando a informação, pois o monitoramento aponta, mas não substitui a coleta cuidadosa.',
    distractors: [
      'aguardar o monitoramento corrigir o registro, porque apontar e corrigir são tarefas dele.',
      'apagar a entrevista apontada, para o setor ser entregue sem nenhuma inconsistência.',
      'alterar a área declarada para o valor que o monitoramento considerar mais plausível.',
      'repetir a entrevista apenas se o produtor voltar ao posto para reclamar do registro.',
    ],
    explanation: 'CNQ/CEQ monitoram a qualidade e apontam problemas; quem coleta continua responsável por confirmar divergências com o informante e seguir o procedimento, sem estimar nem alterar respostas por conta própria.\n\nA pegadinha é delegar a correção a quem apontou o erro. Monitoramento fortalece a qualidade, mas não transfere a responsabilidade pelo registro.',
  },
  {
    topicId: 'ibge-rec-ct-03', topicTitle: CT3, difficulty: 'dificil',
    statement: 'O AOR reorganiza a escala de veículos e o horário de abertura do posto para atender melhor os ramais distantes. Na mesma semana, um recenseador interpreta a reorganização como sinal de que também pode reorganizar, por conta própria, a ordem dos setores que lhe foram atribuídos e trocar trechos com um colega.\n\nNesse caso, conclui-se que:',
    correct: 'a gestão do posto organiza a rotina de apoio, mas reorganização de setores e troca de trechos seguem a supervisão, não decisão individual.',
    distractors: [
      'quem pode reorganizar veículos pode também reorganizar setores, pois tudo é gestão do posto.',
      'a troca de trechos entre colegas é válida se os dois setores ficarem concluídos no prazo.',
      'o recenseador deve pedir autorização ao ACA, que apoia a administração e decide a coleta.',
      'a reorganização da rotina suspende temporariamente a atribuição oficial dos setores.',
    ],
    explanation: 'AOR gere o posto e sua rotina de apoio; a coleta de cada recenseador segue o setor atribuído, e qualquer reorganização de setores ou trechos passa pela supervisão (ACS) e pelo acompanhamento da operação.\n\nA pegadinha é estender uma decisão legítima de rotina para o território de coleta. Apoio bem organizado não redesenha atribuição de setor.',
  },

  // ---------------- CT4 — Setor, área de trabalho e posto censitário ----------------
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4, difficulty: 'facil',
    statement: 'No primeiro dia de treinamento, a instrutora apresenta três recortes da operação e pede que a turma identifique o papel de cada um:\nI. Recorte territorial de coleta atribuído a um recenseador.\nII. Conjunto de um ou mais municípios onde a equipe atua.\nIII. Base operacional temporária de apoio e gerenciamento.\n\nA identificação correta é:',
    correct: 'I é o setor censitário; II é a área de trabalho; III é o posto censitário.',
    distractors: [
      'I é a área de trabalho; II é o setor censitário; III é o posto censitário.',
      'I é o posto censitário; II é a área de trabalho; III é o setor censitário.',
      'I é o setor censitário; II é o posto censitário; III é a área de trabalho.',
      'I é a área de trabalho; II é o posto censitário; III é o setor censitário.',
    ],
    explanation: 'Os três conceitos se encaixam sem se confundir:\n\n— <b>Setor censitário:</b> recorte territorial de coleta atribuído a um recenseador.\n— <b>Área de trabalho:</b> reúne um ou mais municípios.\n— <b>Posto censitário:</b> base temporária de apoio e gerenciamento.\n\nA pegadinha clássica é trocar setor por área ou tratar o posto como território de coleta; mapa e descritivo definem a área do recenseador, e o posto dá apoio à equipe.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4, difficulty: 'medio',
    statement: 'Uma área de trabalho reúne um único município, dividido em doze setores. Um recenseador que mora na sede e conhece bem as estradas conclui que, por a área coincidir com o município, ele pode coletar em qualquer setor onde estiver passando, desde que avise o colega depois.\n\nNesse caso, conclui-se que:',
    correct: 'a responsabilidade de cada recenseador é o setor que lhe foi atribuído, ainda que a área de trabalho coincida com o município.',
    distractors: [
      'o recenseador pode coletar em qualquer setor do município, pois a área de trabalho é única.',
      'o aviso posterior ao colega valida a coleta feita fora do setor atribuído.',
      'morar na sede amplia a responsabilidade para os setores das estradas que ele conhece.',
      'a divisão em setores é apenas referência de mapa, sem efeito sobre a coleta em campo.',
    ],
    explanation: 'Área de trabalho pode coincidir com um município, mas a coleta se organiza por setor atribuído a cada recenseador. Coletar “onde estiver passando” gera duplicidade num setor e omissão em outro.\n\nA pegadinha é fundir área de trabalho e setor porque, nesse caso, os limites externos coincidem. Por dentro, a divisão em setores continua valendo.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4, difficulty: 'dificil',
    statement: 'O posto censitário foi instalado numa escola cedida pela prefeitura, bem no limite entre dois setores. Ao fim do expediente, um recenseador percebe que ainda faltam unidades do seu setor num ramal distante, mas há unidades do setor vizinho a poucos metros da escola, ainda não visitadas pelo colega.\n\nNesse caso, o recenseador deve:',
    correct: 'concluir o próprio setor e comunicar qualquer dificuldade à supervisão, sem entrevistar unidades do setor vizinho por proximidade do posto.',
    distractors: [
      'entrevistar as unidades vizinhas ao posto, porque a proximidade compensa a distância do ramal.',
      'trocar de setor com o colega a partir daquele dia, registrando a troca no relatório.',
      'considerar o setor concluído, porque as unidades restantes estão longe do posto censitário.',
      'pedir ao ACA que redefina os limites dos dois setores em torno da escola cedida.',
    ],
    explanation: 'O posto é base de apoio e gerenciamento; sua localização não altera limites de setor nem transfere unidades entre recenseadores. Cobertura se faz no setor atribuído, e dificuldade de percurso vai à supervisão.\n\nA pegadinha é deixar a proximidade física vencer o recorte oficial: unidade perto do posto, mas em outro setor, continua sendo responsabilidade de outro recenseador.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4, difficulty: 'medio',
    statement: 'Um setor extenso é atravessado por uma rodovia federal. A maior parte das unidades fica do lado do posto censitário, mas um trecho menor, do outro lado da pista, exige um desvio longo até o retorno mais próximo. O recenseador cogita deixar esse trecho para o colega cujo setor fica daquele lado.\n\nNesse caso, a conduta adequada é:',
    correct: 'manter a responsabilidade pelo setor inteiro atribuído, planejando o percurso e levando a dificuldade à supervisão se necessário.',
    distractors: [
      'ceder o trecho do outro lado da rodovia ao colega, porque a pista funciona como limite natural.',
      'registrar as unidades do trecho como não localizadas, por estarem separadas pela rodovia.',
      'coletar o trecho apenas se sobrar tempo depois de concluir o lado do posto censitário.',
      'redesenhar o setor no mapa, usando a rodovia como novo limite entre os dois recortes.',
    ],
    explanation: 'O setor atribuído é um só recorte de coleta, ainda que uma rodovia o atravesse e o percurso exija desvio. Elemento de paisagem dentro do setor não vira limite por decisão do recenseador.\n\nA pegadinha é tratar obstáculo de percurso como fronteira oficial. Dificuldade de acesso se planeja e se comunica; não se resolve cedendo trecho nem marcando unidade existente como não localizada.',
  },
  {
    topicId: 'ibge-rec-ct-04', topicTitle: CT4, difficulty: 'dificil',
    statement: 'Dois postos censitários de áreas de trabalho distintas passam a funcionar no mesmo prédio, compartilhando sala de reunião e quadro de avisos. Um recenseador vê, no quadro, a lista de setores da outra área e conclui que as duas áreas foram fundidas e que ele pode ajudar coletando num setor vizinho da outra equipe.\n\nNesse caso, conclui-se que:',
    correct: 'compartilhar o posto de apoio não funde áreas de trabalho nem setores; cada recenseador coleta nos setores que lhe foram atribuídos.',
    distractors: [
      'o compartilhamento do prédio funde as áreas, e a ajuda entre equipes passa a ser livre.',
      'o quadro de avisos comum autoriza a coleta em setores da outra área de trabalho.',
      'a fusão vale apenas para setores vizinhos, mantidos os setores distantes de cada área.',
      'o recenseador deve pedir ao AOR da outra área que lhe atribua formalmente o setor vizinho.',
    ],
    explanation: 'Posto censitário é base temporária de apoio; duas equipes podem dividir o prédio sem que áreas de trabalho e setores se fundam. A atribuição de coleta continua sendo o setor de cada recenseador.\n\nA pegadinha é inferir fusão territorial de uma conveniência logística. Sala e quadro compartilhados organizam o apoio, não redesenham o recorte de coleta.',
  },

  // ---------------- CT5 — Instrumentos ----------------
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5, difficulty: 'facil',
    statement: 'Antes de sair para um ramal desconhecido, uma recenseadora separa o material sobre a mesa e confere a função de cada instrumento:\nI. Mostra os setores e os acessos do município como um todo.\nII. Registra questionário, mapas e endereços no aparelho de coleta.\nIII. Traz os conceitos e os procedimentos oficiais da operação.\n\nA correspondência correta é:',
    correct: 'I é o Mapa Municipal Estatístico; II é o DMC; III é o manual.',
    distractors: [
      'I é o descritivo do setor; II é o manual; III é o DMC.',
      'I é o DMC; II é o Mapa Municipal Estatístico; III é o descritivo.',
      'I é o manual; II é o descritivo do setor; III é o Mapa Municipal Estatístico.',
      'I é o mapa do setor; II é o manual; III é o DMC.',
    ],
    explanation: 'Cada instrumento responde a uma pergunta:\n\n— <b>MME:</b> visão do município, com setores e acessos.\n— <b>DMC:</b> aparelho que registra questionário, mapas e endereços.\n— <b>Manual:</b> onde moram conceito e procedimento oficiais.\n\nA pegadinha é trocar as funções: nenhum instrumento substitui o outro, e mapa e descritivo do setor continuam sendo a dupla que orienta limites e percurso.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5, difficulty: 'dificil',
    statement: 'Ao planejar a rota da semana, um recenseador usa apenas o Mapa Municipal Estatístico, que mostra os setores e as principais estradas, e traça o caminho mais curto até as unidades da lista. Ele deixa o descritivo no posto, por considerar que o MME já mostra tudo o que importa.\n\nNesse caso, a conduta adequada é:',
    correct: 'refazer o planejamento cruzando MME, mapa do setor, descritivo e lista de endereços, pois cada instrumento responde a uma parte do trabalho.',
    distractors: [
      'manter o planejamento só com o MME, porque ele é o instrumento mais completo do município.',
      'trocar o MME pelo descritivo e descartar o mapa do setor, que repete as mesmas informações.',
      'usar apenas a lista de endereços do DMC, que já traz as unidades na ordem de visita.',
      'seguir a rota mais curta e conferir os limites apenas se algum produtor reclamar da visita.',
    ],
    explanation: 'O MME dá a visão municipal de setores e acessos, mas quem define limite e percurso do setor são mapa e descritivo, e a lista indica as unidades conhecidas. Planejamento de rota cruza os instrumentos.\n\nA pegadinha é eleger um instrumento “completo” e dispensar os demais. Cada um enxerga uma escala do problema; usar só um é como navegar com metade do mapa.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5, difficulty: 'dificil',
    statement: 'Ao encerrar uma visita, a recenseadora nota que o sistema deixou fechar o formulário sem perguntar o destino da produção da família, embora essa informação seja exigida para distinguir subsistência de lazer. Nenhum alerta apareceu na tela do aparelho.\n\nNesse caso, o recenseador deve:',
    correct: 'confrontar o registro com o manual e completar a apuração conforme o procedimento, pois o DMC registra e apoia, mas não define o conceito.',
    distractors: [
      'transmitir o questionário, porque a ausência de crítica do DMC valida o registro feito.',
      'anotar o destino da produção numa folha separada e entregá-la à família como comprovante.',
      'excluir a entrevista e refazê-la apenas se o monitoramento de qualidade apontar o caso.',
      'aguardar a próxima atualização do aplicativo para decidir se o destino deve ser perguntado.',
    ],
    explanation: 'O DMC é ferramenta de registro, não autoridade conceitual: quem manda investigar a atividade é o manual. Crítica automática que não dispara não transforma omissão em registro correto.\n\nA pegadinha é terceirizar o julgamento para o aparelho. O instrumento ajuda a coletar; a conferência humana contra o conceito continua sendo do recenseador.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5, difficulty: 'medio',
    statement: 'Diante de uma forma de exploração que nunca viu — animais criados em galpões fechados, sem pastagem, com ração comprada de terceiros —, um recenseador decide classificá-la pelo bom senso, já que conhece a região e “sabe como as coisas funcionam por ali”.\n\nNesse caso, a conduta adequada é:',
    correct: 'consultar o manual para o conceito e o procedimento aplicáveis e, persistindo a dúvida, levá-la ao ACS.',
    distractors: [
      'classificar pelo bom senso regional, porque a experiência local substitui o conceito oficial.',
      'excluir a unidade, porque forma de exploração desconhecida não entra no universo investigado.',
      'registrar a unidade como observação e deixar a classificação para a próxima operação.',
      'perguntar ao produtor como ele classifica a própria atividade e adotar a resposta dele.',
    ],
    explanation: 'Conceito e procedimento moram no manual e valem igualmente para todas as equipes; experiência local ajuda a encontrar e abordar unidades, mas não redefine o enquadramento.\n\nA pegadinha é a confiança de quem conhece a região. Justamente nos casos novos, decidir “pelo bom senso” produz classificação diferente da do setor vizinho e quebra a comparabilidade.',
  },
  {
    topicId: 'ibge-rec-ct-05', topicTitle: CT5, difficulty: 'dificil',
    statement: 'Perto de uma ponte de madeira, os instrumentos divergem: o desenho do setor põe o limite na estrada antiga, o texto descritivo cita o leito do igarapé e os registros do aparelho incluem moradias das duas margens. Um barqueiro assegura que ali nunca houve divisão alguma.\n\nNesse caso, o recenseador deve:',
    correct: 'confrontar mapa, descritivo e lista, registrar a divergência e buscar orientação da supervisão antes de alterar a cobertura.',
    distractors: [
      'seguir a garantia do barqueiro, porque quem navega no local conhece o limite melhor que os instrumentos.',
      'coletar nas duas margens do igarapé, para garantir que nenhuma unidade fique de fora.',
      'coletar apenas os endereços da lista do DMC e ignorar mapa e descritivo nesse trecho.',
      'escolher o igarapé como limite, por ser o elemento mais visível da paisagem no local.',
    ],
    explanation: 'Divergência entre instrumentos se trata confrontando as fontes, registrando o que foi encontrado e buscando orientação da supervisão antes de mudar a cobertura do setor.\n\nA pegadinha oferece três atalhos — a palavra do barqueiro, coletar tudo e eleger o elemento mais visível — e os três produzem omissão ou duplicidade. Instrumento divergente não se resolve no improviso.',
  },

  // ---------------- CT6 — Lista prévia e atualização de endereços ----------------
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6, difficulty: 'facil',
    statement: 'Ao abrir o DMC no primeiro dia, um recenseador encontra uma lista de endereços já carregada para o seu setor, embora ele ainda não tenha visitado nenhuma unidade. Ele pergunta ao supervisor de onde vieram aqueles registros.\n\nA explicação correta é que a lista prévia reúne:',
    correct: 'unidades conhecidas por censos anteriores e registros administrativos, a serem confirmadas e atualizadas em campo.',
    distractors: [
      'apenas as unidades que a prefeitura indicou como prioritárias para a coleta daquele ano.',
      'os endereços sorteados para a pesquisa amostral que acompanha o censo no município.',
      'todas as unidades que serão entrevistadas, já com a classificação definitiva de cada uma.',
      'os produtores que se inscreveram voluntariamente para participar do Censo Agro.',
    ],
    explanation: 'A lista prévia do DMC reúne unidades conhecidas por censos anteriores e registros administrativos. Ela é ponto de partida da cobertura, não resultado dela.\n\nEm campo, o trabalho é confirmar os existentes, incluir os novos encontrados e tratar os não localizados conforme o protocolo. A pegadinha é tratar a lista como cadastro fechado e definitivo.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6, difficulty: 'medio',
    statement: 'Durante o percurso, uma recenseadora encontra um galpão novo com criação de aves, que não consta da lista prévia do setor. O responsável confirma que a atividade já existia em 2026. Como o endereço não está na lista, ela cogita apenas anotar o local para a próxima operação.\n\nNesse caso, a conduta adequada é:',
    correct: 'visitar e registrar a unidade conforme o procedimento, pois a lista prévia não é definitiva e unidade nova encontrada entra na atualização.',
    distractors: [
      'anotar o local para a próxima operação, porque unidade fora da lista não pode ser incluída.',
      'incluir a unidade apenas se o responsável apresentar registro administrativo da atividade.',
      'transferir o endereço para o setor vizinho, cuja lista talvez já contenha o galpão.',
      'registrar a unidade como observação do setor, sem aplicar o questionário ao responsável.',
    ],
    explanation: 'Atualização de endereços é o coração da cobertura: confirmar existentes, incluir novos encontrados em campo e tratar não localizados pelo protocolo. Lista prévia desatualizada não prova inexistência.\n\nA pegadinha é transformar a lista em fronteira do universo. Unidade produtiva encontrada no percurso, dentro do setor, deve ser visitada e registrada.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6, difficulty: 'dificil',
    statement: 'Um endereço da lista prévia corresponde hoje a uma loja de materiais de construção, sem nenhuma atividade agropecuária, florestal ou aquícola. O recenseador cogita manter o endereço como estabelecimento recenseável, porque “se está na lista, alguma produção deve ter havido”.\n\nNesse caso, conclui-se que:',
    correct: 'endereço na lista não é sinônimo de estabelecimento recenseável; a situação encontrada deve ser registrada conforme o procedimento de atualização.',
    distractors: [
      'o endereço deve ser mantido como recenseável, porque a lista prévia tem fé pública.',
      'a loja deve responder ao questionário como se fosse a antiga unidade de produção.',
      'o endereço deve ser transferido para o setor comercial do município, onde será apurado.',
      'o recenseador deve procurar o antigo produtor e entrevistá-lo onde ele estiver morando.',
    ],
    explanation: 'A lista prévia traz endereços a verificar; o enquadramento como estabelecimento recenseável depende da atividade e dos critérios apurados na abordagem. Loja sem produção investigada não vira unidade censitária por estar na lista.\n\nA pegadinha é dar à lista um poder que ela não tem: ela orienta a cobertura, mas quem classifica é a verificação em campo.',
  },
  {
    topicId: 'ibge-rec-ct-06', topicTitle: CT6, difficulty: 'dificil',
    statement: 'Ao conferir a lista, um recenseador percebe dois registros com o mesmo endereço e nomes de responsáveis parecidos, um deles com um sobrenome a mais. No local, há uma única unidade de produção, explorada pela mesma família. Ele cogita aplicar dois questionários para “não perder nenhum registro da lista”.\n\nNesse caso, o recenseador deve:',
    correct: 'verificar a situação em campo e tratar a duplicidade conforme o procedimento, sem duplicar a apuração da mesma unidade.',
    distractors: [
      'aplicar dois questionários, porque cada registro da lista corresponde a uma unidade distinta.',
      'excluir os dois registros, porque endereço duplicado indica erro que anula a unidade.',
      'entrevistar a família duas vezes, uma para cada nome que consta da lista prévia.',
      'manter os dois registros e deixar a apuração decidir qual deles será aproveitado.',
    ],
    explanation: 'Atualização de endereços também trata duplicidades: confirmar o que existe em campo e registrar a situação real, sem multiplicar a mesma unidade porque a lista a trouxe duas vezes.\n\nA pegadinha é o zelo invertido — aplicar dois questionários “para não perder registro” conta a mesma produção em dobro e distorce o total do setor.',
  },

  // ---------------- CT7 — Navegação, legenda, escala e imagem ----------------
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7, difficulty: 'facil',
    statement: 'Num mapa de setor, aparecem símbolos para estrada pavimentada, caminho de terra, curso d’água e construção. Um recenseador novo confunde o símbolo do caminho com o do córrego e planeja atravessar o setor por onde, na verdade, passa a água.\n\nO instrumento que resolve essa confusão antes da saída a campo é:',
    correct: 'a legenda do mapa, que funciona como dicionário dos símbolos usados na representação.',
    distractors: [
      'a escala do mapa, que converte distância do papel em distância real no terreno.',
      'o geocódigo do setor, que identifica unicamente o recorte territorial de coleta.',
      'a lista prévia de endereços, que indica as unidades conhecidas do setor.',
      'o ponto de acesso da unidade, capturado na entrada do estabelecimento.',
    ],
    explanation: 'Legenda é o dicionário dos símbolos do mapa: sem consultá-la, caminho vira córrego e o planejamento nasce errado.\n\nA pegadinha é confundir as ferramentas cartográficas — escala converte distância, geocódigo identifica o setor, lista indica endereços. Interpretar símbolo é trabalho da legenda.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7, difficulty: 'medio',
    statement: 'Num mapa na escala 1:50.000, a distância em linha reta entre o posto censitário e a entrada de um povoado mede 6 centímetros com a régua sobre o papel. Um colega afirma que, no terreno, são 6 quilômetros, porque “cada centímetro vale um quilômetro”.\n\nNesse caso, a distância real em linha reta é de:',
    correct: '3 quilômetros, pois cada centímetro no mapa corresponde a 500 metros no terreno.',
    distractors: [
      '6 quilômetros, pois cada centímetro no mapa corresponde a 1 quilômetro no terreno.',
      '30 quilômetros, pois cada centímetro no mapa corresponde a 5 quilômetros no terreno.',
      '300 metros, pois cada centímetro no mapa corresponde a 50 metros no terreno.',
      '12 quilômetros, pois a distância do papel deve ser multiplicada pela escala e dobrada.',
    ],
    explanation: 'Na escala 1:50.000, 1 centímetro no mapa corresponde a 50.000 centímetros reais, ou seja, 500 metros.\n\n— <b>Conversão:</b> 6 × 500 m = 3.000 m = 3 km em linha reta.\n\nA pegadinha é o atalho “1 cm = 1 km”, válido para outra escala. E atenção: 3 km é a distância em linha reta; o percurso real pela estrada pode ser bem maior.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7, difficulty: 'dificil',
    statement: 'A imagem de satélite carregada no DMC mostra uma construção recente e um caminho novo que, aparentemente, ligam duas unidades do setor vizinho ao ramal do setor do recenseador. Ele cogita redesenhar o limite no aparelho, seguindo o caminho que a imagem revela.\n\nNesse caso, o recenseador deve:',
    correct: 'usar a imagem como apoio para reconhecer estradas e construções, sem alterar o limite oficial com base apenas nela.',
    distractors: [
      'redesenhar o limite seguindo o caminho novo, porque a imagem é mais atual que o mapa.',
      'coletar as duas unidades do setor vizinho, já que o acesso agora é pelo seu ramal.',
      'descartar mapa e descritivo, porque a imagem de satélite substitui os dois instrumentos.',
      'registrar o novo limite no DMC e avisar o colega depois, para ele ajustar o setor dele.',
    ],
    explanation: 'Imagem orbital ajuda a reconhecer estradas, cursos d’água e construções e a comparar mapa e realidade, mas não redefine limite de setor. Divergência encontrada se registra e se comunica à supervisão.\n\nA pegadinha é a atualidade da imagem: ela mostra o terreno de hoje, mas quem define o recorte de coleta continua sendo mapa e descritivo vigentes.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7, difficulty: 'medio',
    statement: 'Entre dois povoados do setor, o mapa indica 2 quilômetros em linha reta. O único caminho transitável, porém, contorna uma serra e soma quase 7 quilômetros de estrada de terra. Ao planejar o dia, um recenseador reserva tempo como se fosse percorrer apenas os 2 quilômetros do mapa.\n\nNesse caso, o erro do planejamento está em:',
    correct: 'confundir distância em linha reta com distância do percurso real, que é a que consome tempo e combustível.',
    distractors: [
      'usar a escala do mapa, que não serve para estimar nenhuma distância no terreno.',
      'confiar no mapa do setor, que deveria ser substituído pela imagem de satélite.',
      'reservar tempo para o percurso, quando o correto é contar apenas o tempo de entrevista.',
      'medir a distância entre povoados, quando o planejamento deve usar só o geocódigo.',
    ],
    explanation: 'Escala converte a distância do papel em distância real em linha reta; o percurso pela estrada, com desvios e contornos, é outra medida — e é ele que define tempo, combustível e ordem das visitas.\n\nA pegadinha é planejar o dia pela régua e não pelo caminho. Navegação em campo compara mapa e realidade o tempo todo, inclusive na hora de estimar deslocamento.',
  },
  {
    topicId: 'ibge-rec-ct-07', topicTitle: CT7, difficulty: 'dificil',
    statement: 'Seguindo o GPS do DMC, um recenseador chega a um ponto que o aparelho indica como centro do setor, mas o terreno ali é uma área de mata sem nenhum acesso, e o descritivo aponta o ponto inicial do setor numa ponte sobre o rio, a quilômetros dali. Ele cogita começar a cobertura pelo ponto do GPS.\n\nNesse caso, a conduta adequada é:',
    correct: 'confrontar mapa, descritivo e terreno, registrar a divergência e buscar orientação, sem substituir os instrumentos pela posição do aparelho.',
    distractors: [
      'começar pelo ponto do GPS, porque a posição do aparelho é sempre mais precisa que o descritivo.',
      'abandonar o setor, porque a divergência entre GPS e descritivo inviabiliza a cobertura.',
      'mover o ponto inicial do setor para o local indicado pelo GPS e registrar a mudança.',
      'coletar apenas as unidades próximas ao ponto do GPS e dar o setor como concluído.',
    ],
    explanation: 'GPS e imagem apoiam a navegação, mas limite, ponto inicial e cobertura se definem por mapa e descritivo conferidos no terreno. Divergência se registra e se leva à supervisão.\n\nA pegadinha é a autoridade aparente do aparelho: posição precisa no lugar errado continua sendo o lugar errado para começar a cobertura.',
  },
  // ---------------- CT8 — Descritivo do setor e cobertura territorial ----------------
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8, difficulty: 'facil',
    statement: 'Antes de iniciar a cobertura, uma recenseadora lê o descritivo do setor e encontra, entre outras informações, o ponto inicial e o final do perímetro, os setores excluídos e observações sobre acessibilidade dos ramais.\n\nDe acordo com o descritivo do setor, conclui-se que ele serve para:',
    correct: 'orientar o perímetro e a cobertura do setor, indicando inclusive o que ficou fora do recorte.',
    distractors: [
      'substituir o questionário, registrando as respostas das unidades do setor.',
      'listar os produtores que serão entrevistados, na ordem obrigatória de visita.',
      'definir os conceitos de enquadramento das unidades encontradas em campo.',
      'identificar o setor pelo geocódigo, dispensando mapa e percurso do perímetro.',
    ],
    explanation: 'O descritivo traz ponto inicial e final, perímetro, setores excluídos, áreas não setorizadas e observações de acessibilidade: é a descrição escrita do recorte que o mapa desenha.\n\nA pegadinha é atribuir ao descritivo funções de outros instrumentos — questionário, lista, manual e geocódigo têm papéis próprios. Descritivo orienta onde coletar, não o que perguntar.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8, difficulty: 'dificil',
    statement: 'O perímetro de um setor segue um rio, depois uma estrada de terra, depois uma linha seca entre propriedades e, por fim, um caminho antigo. Um recenseador afirma que só rio e estrada podem ser limite, e que a linha seca deve ser ignorada por não aparecer na paisagem.\n\nNesse caso, conclui-se que:',
    correct: 'elementos de limite podem ser rios, estradas, caminhos ou linhas secas, conforme o descritivo do setor.',
    distractors: [
      'o recenseador tem razão, porque limite válido precisa ser visível na paisagem.',
      'a linha seca deve ser substituída pela cerca mais próxima encontrada em campo.',
      'o trecho da linha seca deve ser coletado pelo colega do setor vizinho.',
      'o perímetro inteiro deve ser refeito usando apenas elementos naturais do terreno.',
    ],
    explanation: 'Elementos de limite variam: rios, estradas, caminhos e linhas secas podem compor o perímetro descrito. Linha seca não se vê na paisagem, mas consta do descritivo e do mapa e vale como limite.\n\nA pegadinha é exigir visibilidade do limite. Quem define o perímetro é o descritivo; dificuldade de identificar um trecho se relata à supervisão, não se resolve ignorando o trecho.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8, difficulty: 'dificil',
    statement: 'Dentro do desenho geral da área, o descritivo indica um setor excluído, correspondente a um trecho que não faz parte do recorte do recenseador. Ao passar pelo local, ele encontra unidades produtivas e cogita entrevistá-las, para “não deixar ninguém de fora do censo”.\n\nNesse caso, o recenseador deve:',
    correct: 'não coletar no setor excluído e manter a cobertura do próprio recorte, comunicando qualquer dúvida à supervisão.',
    distractors: [
      'entrevistar as unidades do setor excluído, porque o censo deve alcançar todas as unidades.',
      'entrevistar apenas as unidades maiores do setor excluído, que mais pesam no total.',
      'anotar as respostas em folha separada e entregá-las ao posto ao fim do dia.',
      'incluir o setor excluído no seu perímetro e registrar a ampliação no relatório.',
    ],
    explanation: 'Setor excluído indicado no descritivo não faz parte do recorte daquele recenseador; coletar ali gera duplicidade com quem é responsável pelo trecho ou invade área fora da cobertura definida.\n\nA pegadinha é o zelo de “não deixar ninguém de fora”: cobertura completa é percorrer o próprio setor inteiro, não avançar sobre o recorte alheio ou excluído.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8, difficulty: 'medio',
    statement: 'Um recenseador percorreu todas as estradas principais do setor e visitou as unidades da lista prévia, mas não entrou nos ramais secundários nem conferiu o trecho final do perímetro. Ele considera a cobertura concluída, porque “já viu o setor inteiro da estrada”.\n\nNesse caso, conclui-se que:',
    correct: 'cobertura territorial exige percorrer o perímetro e o interior do setor, incluindo ramais onde podem existir unidades fora da lista.',
    distractors: [
      'a cobertura está concluída, porque as unidades da lista prévia foram todas visitadas.',
      'os ramais secundários só precisam ser percorridos se houver denúncia de unidade nova.',
      'o perímetro é apenas referência de mapa e não precisa ser conferido em campo.',
      'ver o setor da estrada principal equivale a percorrer o interior do recorte.',
    ],
    explanation: 'Cobertura é percorrer perímetro e interior do setor, confirmando endereços da lista e encontrando unidades novas nos ramais. Lista visitada não é sinônimo de território coberto.\n\nA pegadinha é confundir lista com território: unidade fora da lista mora justamente no ramal que ninguém entrou.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8, difficulty: 'dificil',
    statement: 'A ponte indicada no descritivo como referência do ponto final do setor foi destruída por uma enchente, e o rio mudou levemente de curso naquele trecho. Um recenseador propõe redesenhar o perímetro pelo novo curso e registrar a alteração como definitiva no mapa do DMC.\n\nNesse caso, a conduta adequada é:',
    correct: 'relatar a inconsistência à supervisão e aguardar orientação, sem redesenhar o perímetro por conta própria.',
    distractors: [
      'redesenhar o perímetro pelo novo curso do rio, porque a paisagem atual prevalece.',
      'encerrar o setor no ponto da ponte destruída e dar a cobertura como concluída.',
      'transferir o trecho afetado para o colega do outro lado do rio, sem comunicar ninguém.',
      'ignorar o trecho final do descritivo e coletar apenas até onde a estrada permite chegar.',
    ],
    explanation: 'Ao não identificar o limite ou encontrar o terreno diferente do descrito, o recenseador relata a inconsistência à supervisão e aguarda orientação. Ele não redesenha o perímetro nem coleta fora do recorte.\n\nA pegadinha é a solução “prática” de ajustar o mapa à paisagem: se cada recenseador redesenhar seu trecho, os setores deixam de se encaixar e surgem omissões e duplicidades nas bordas.',
  },

  // ---------------- CT9 — Divisão político-administrativa e geocódigo ----------------
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9, difficulty: 'facil',
    statement: 'Numa ficha de treinamento, aparecem os recortes territoriais que organizam o trabalho de campo, do maior para o menor: unidade da federação, município, distrito, subdistrito e, por fim, a unidade estatística de coleta atribuída ao recenseador.\n\nEssa última unidade é:',
    correct: 'o setor censitário, recorte estatístico de coleta identificado pelo geocódigo.',
    distractors: [
      'o distrito, subdivisão municipal onde o posto censitário é instalado.',
      'a área de trabalho, que reúne um ou mais municípios da operação.',
      'o povoado, conjunto de moradias onde vivem os produtores do setor.',
      'a localidade, nome pelo qual os moradores conhecem o trecho do setor.',
    ],
    explanation: 'A hierarquia territorial vai de UF e município a distrito e subdistrito, e o setor censitário é a unidade estatística de coleta dentro dessa estrutura, identificada unicamente pelo geocódigo.\n\nA pegadinha é confundir distrito, que é subdivisão municipal, com setor, que é recorte estatístico de coleta. São naturezas diferentes dentro do mesmo território.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9, difficulty: 'medio',
    statement: 'Dois setores vizinhos têm nomes de povoado parecidos e ficam no mesmo distrito. Para não trocar os registros, uma recenseadora confere, no mapa e no descritivo, o código que identifica unicamente o seu setor antes de iniciar a cobertura.\n\nEsse código é:',
    correct: 'o geocódigo, que reúne os códigos territoriais e identifica unicamente o setor.',
    distractors: [
      'o CEP da sede do município, que identifica a área de entrega dos correios.',
      'o número do DMC, que identifica o aparelho usado na coleta daquele dia.',
      'o código do posto censitário, que identifica a base de apoio da equipe.',
      'o nome do povoado, que identifica o setor pelo uso consagrado dos moradores.',
    ],
    explanation: 'O geocódigo identifica unicamente o setor e reúne os códigos territoriais da hierarquia — UF, município, distrito, subdistrito e setor. Conferi-lo no mapa e no descritivo evita trocar recortes vizinhos de nome parecido.\n\nA pegadinha é usar identificadores de outra natureza — CEP, aparelho, posto ou nome local — como se identificassem o recorte de coleta.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9, difficulty: 'dificil',
    statement: 'Ao abrir o DMC, um recenseador percebe que o município e o distrito exibidos estão corretos, mas o setor carregado no aparelho é o vizinho, de outro colega. Como o distrito é o mesmo, ele cogita começar a coleta assim mesmo e corrigir o registro depois.\n\nNesse caso, o recenseador deve:',
    correct: 'não iniciar a coleta no setor errado e buscar a correção pela supervisão, pois distrito certo não compensa setor trocado.',
    distractors: [
      'começar a coleta, porque estando o distrito correto, o setor é detalhe de registro.',
      'coletar as unidades e transferir os questionários ao colega ao fim do dia.',
      'trocar de setor com o colega em definitivo, já que o aparelho já veio carregado assim.',
      'registrar as entrevistas com o geocódigo do setor vizinho e corrigir na apuração.',
    ],
    explanation: 'Geocódigo identifica unicamente o setor; coletar no recorte do colega gera duplicidade ali e omissão no próprio setor, ainda que município e distrito estejam certos.\n\nA pegadinha é a hierarquia invertida: acertar os recortes maiores não autoriza errar o menor, que é justamente a unidade de coleta do recenseador.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9, difficulty: 'medio',
    statement: 'Um produtor mora num distrito, mas a sede da sua unidade de produção fica em outro distrito do mesmo município, onde também estão as instalações e a maior parte das terras. Na abordagem, ele pede que o registro seja feito pelo distrito da residência, “onde ele vota e recebe correspondência”.\n\nNesse caso, o registro deve seguir:',
    correct: 'a localização da unidade no recorte territorial, conferida em mapa e descritivo, e não o endereço de residência do produtor.',
    distractors: [
      'o distrito de residência do produtor, porque é onde ele é conhecido pela comunidade.',
      'o distrito onde o produtor vota, porque o vínculo eleitoral define o registro censitário.',
      'o distrito mais próximo do posto censitário, para facilitar a conferência da equipe.',
      'o distrito que o produtor indicar, porque a escolha do informante prevalece no registro.',
    ],
    explanation: 'O registro censitário segue a localização da unidade no território — setor, distrito e município onde ela está —, e não a residência, o voto ou a preferência do produtor.\n\nA pegadinha é misturar vínculo pessoal com recorte territorial. O censo retrata onde a produção está; deslocar o registro para a residência distorce o mapa produtivo.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9, difficulty: 'dificil',
    statement: 'Moradores de um povoado afirmam que o lugar “sempre pertenceu” ao município vizinho e que a placa da divisa está errada. O mapa e o descritivo do setor, porém, tratam o trecho como parte do município da área de trabalho da equipe. Um recenseador cogita transferir as unidades para a equipe do município vizinho.\n\nNesse caso, a conduta adequada é:',
    correct: 'manter a cobertura conforme mapa e descritivo vigentes e relatar a divergência à supervisão, sem transferir unidades por conta própria.',
    distractors: [
      'transferir as unidades à equipe vizinha, porque o sentimento de pertencimento define o município.',
      'coletar as unidades duas vezes, uma para cada município, e deixar a apuração decidir.',
      'excluir o povoado da cobertura até que a divisa municipal seja oficialmente revista.',
      'seguir a placa da estrada, que é a referência mais visível da divisa no terreno.',
    ],
    explanation: 'Divisão político-administrativa e recorte de coleta seguem os instrumentos oficiais vigentes; divergência percebida em campo se relata à supervisão. Sentimento de pertencimento e placa de estrada não redesenham município nem setor.\n\nA pegadinha é deixar a identidade local vencer o recorte oficial: o resultado seria unidade contada no município errado ou em nenhum.',
  },

  // ---------------- CT10 — Situação e tipo dos setores ----------------
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10, difficulty: 'facil',
    statement: 'Na descrição de um setor, constam duas classificações distintas: uma indica se o recorte é urbano ou rural; a outra indica características específicas do recorte, que podem exigir procedimentos próprios de coleta.\n\nEssas classificações são, respectivamente:',
    correct: 'a situação do setor e o tipo do setor.',
    distractors: [
      'o tipo do setor e a situação do setor.',
      'o geocódigo do setor e a situação do setor.',
      'a área de trabalho e o tipo do setor.',
      'a situação do setor e o geocódigo do setor.',
    ],
    explanation: 'Situação distingue recortes urbanos e rurais; tipo indica características específicas do setor e possíveis procedimentos associados.\n\nA pegadinha é trocar os dois conceitos vizinhos ou misturar com geocódigo, que identifica o setor, mas não o classifica. Situação responde “urbano ou rural?”; tipo responde “que característica especial este recorte tem?”.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10, difficulty: 'dificil',
    statement: 'Num setor de situação urbana, entre quadras de casas, uma família mantém cultivo comercial de hortaliças e criação de aves para venda na feira. Um colega afirma que, sendo o setor urbano, nenhuma unidade ali pode ser estabelecimento recenseável.\n\nNesse caso, conclui-se que:',
    correct: 'unidade em setor urbano só entra se houver produção investigada e critérios de recenseabilidade, o que deve ser verificado na abordagem.',
    distractors: [
      'o colega tem razão, porque setor urbano exclui qualquer unidade de produção.',
      'a família deve ser registrada apenas se transferir a produção para a zona rural.',
      'o cultivo deve ser anotado como observação do setor, sem questionário próprio.',
      'a unidade deve ser transferida para o setor rural mais próximo do município.',
    ],
    explanation: 'Situação urbana do setor não exclui, por si só, unidade produtiva: o que decide é haver produção investigada e atender aos critérios de recenseabilidade, verificados na abordagem.\n\nA pegadinha é transformar classificação do recorte em critério de enquadramento da unidade. Setor descreve o território; estabelecimento se define pela atividade.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10, difficulty: 'dificil',
    statement: 'Num setor rural de ocupação dispersa, um recenseador encontra, lado a lado, uma escola, um pequeno comércio e uma família que planta para o consumo e vende o excedente. Ele cogita aplicar o questionário nas três, porque “tudo ali tem aparência rural e fica no mesmo setor”.\n\nNesse caso, o recenseador deve:',
    correct: 'verificar cada endereço pelos critérios: escola e comércio sem produção investigada não configuram unidade, e a família produtora deve ser apurada.',
    distractors: [
      'aplicar o questionário nas três, porque o setor rural torna todas as unidades recenseáveis.',
      'aplicar o questionário apenas na escola e no comércio, que têm registro formal de funcionamento.',
      'excluir as três, porque a mistura de usos no mesmo trecho descaracteriza o setor rural.',
      'registrar as três como uma única unidade, por estarem lado a lado no mesmo setor.',
    ],
    explanation: 'Ser rural ou ter aparência de fazenda não basta para ser unidade recenseável: atividade e finalidade decidem. Escola e loja sem produção investigada não configuram estabelecimento; família que produz para consumo e vende excedente deve ser apurada.\n\nA pegadinha é deixar a situação do setor classificar os endereços. Cada unidade passa pela abordagem e pelos critérios, uma a uma.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10, difficulty: 'medio',
    statement: 'Um aglomerado rural concentra moradias próximas umas das outras, com ruas de terra e uma capela, mas os moradores trabalham em roças ao redor do povoado. Um recenseador conclui que, havendo ruas e casas juntas, o recorte deve ser tratado como urbano e as roças, excluídas.\n\nNesse caso, conclui-se que:',
    correct: 'aglomerado rural é forma de ocupação do território e não exclui a apuração das unidades produtivas do setor.',
    distractors: [
      'o recenseador tem razão, porque ruas e casas juntas caracterizam recorte urbano.',
      'as roças ao redor devem ser transferidas para o setor rural vizinho mais extenso.',
      'apenas as moradias do aglomerado devem ser visitadas, sem apurar produção alguma.',
      'o aglomerado deve ser excluído da cobertura até ser reclassificado pela supervisão.',
    ],
    explanation: 'Situação e tipo descrevem o recorte — ocupação dispersa, aglomerado rural, setor urbano e tipos especiais — e orientam procedimentos, mas não excluem unidades produtivas da apuração.\n\nA pegadinha é ler a paisagem do povoado como se fosse critério de exclusão. Casas juntas não apagam as roças ao redor nem a produção de quem mora ali.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10, difficulty: 'dificil',
    statement: 'Um setor de tipo especial exige procedimento próprio de acesso, combinado previamente com a comunidade local. Para ganhar tempo, um recenseador propõe tratar o setor como comum, entrando sem o combinado, já que “o questionário é o mesmo em qualquer setor”.\n\nNesse caso, a conduta adequada é:',
    correct: 'seguir o procedimento próprio do tipo de setor, pois tipo indica características específicas que podem exigir cuidados de coleta.',
    distractors: [
      'entrar sem o combinado, porque o questionário igual torna o procedimento dispensável.',
      'pular o setor especial e registrar as unidades como não localizadas por falta de acesso.',
      'pedir a um morador que aplique os questionários, já que o acesso da equipe é restrito.',
      'transferir o setor para o colega mais experiente, sem comunicar a supervisão da troca.',
    ],
    explanation: 'Tipo do setor indica características específicas e possíveis procedimentos próprios; ignorá-los para ganhar tempo compromete acesso, confiança e qualidade da coleta naquele recorte.\n\nA pegadinha é reduzir a operação ao questionário: onde e como se coleta também é método, e o tipo do setor existe justamente para sinalizar esse cuidado.',
  },

  // ---------------- CT11 — Povos e Comunidades Tradicionais e AIO ----------------
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11, difficulty: 'facil',
    statement: 'Uma comunidade tradicional ocupa um território que atravessa o limite de dois setores censitários vizinhos. Para organizar a coleta nesse território, a operação usa um recorte operacional próprio, que pode cruzar setores.\n\nEsse recorte é:',
    correct: 'a AIO, recorte operacional que pode cruzar setores no atendimento a Povos e Comunidades Tradicionais.',
    distractors: [
      'o setor excluído, trecho retirado da cobertura dos dois setores vizinhos.',
      'a área de trabalho, que reúne um ou mais municípios da operação censitária.',
      'o posto censitário, base temporária instalada dentro do território da comunidade.',
      'o distrito, subdivisão municipal que contém os dois setores atravessados.',
    ],
    explanation: 'Povos e Comunidades Tradicionais têm organização e relação próprias com o território, e a AIO é o recorte operacional que pode cruzar setores para organizar a coleta nesse território.\n\nA pegadinha é confundir AIO com área de trabalho, posto ou distrito. AIO não é divisão político-administrativa: é desenho operacional da coleta.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11, difficulty: 'dificil',
    statement: 'Antes de iniciar a coleta numa comunidade tradicional, a equipe articula o acesso com as lideranças locais e com as instituições envolvidas, combinando dias, horários e a forma de abordagem das famílias. Um recenseador considera esse cuidado perda de tempo, pois o censo é obrigatório para todos.\n\nNesse caso, conclui-se que:',
    correct: 'respeito, consulta e planejamento de acesso fazem parte da operação junto a Povos e Comunidades Tradicionais.',
    distractors: [
      'o recenseador tem razão, porque a obrigatoriedade do censo dispensa qualquer articulação prévia.',
      'a articulação só é necessária se a comunidade recusar a entrada da equipe no primeiro dia.',
      'o combinado com lideranças substitui a entrevista com cada família da comunidade.',
      'o acesso deve ser feito sem aviso, para as respostas não serem combinadas previamente.',
    ],
    explanation: 'Acesso a Povos e Comunidades Tradicionais deve ser articulado com lideranças e instituições; respeito, consulta e planejamento fazem parte da operação, não são favor nem atraso.\n\nA pegadinha é opor obrigatoriedade e respeito como se um anulasse o outro. É justamente a articulação prévia que viabiliza a coleta completa e confiável naquele território.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11, difficulty: 'dificil',
    statement: 'Durante a entrevista, uma moradora declara pertencer a uma comunidade tradicional. O recenseador, que conhece a família há anos e sabe que ela chegou à região recentemente, cogita corrigir a declaração no registro, por considerá-la equivocada.\n\nNesse caso, o recenseador deve:',
    correct: 'registrar a declaração da informante sem corrigir ou julgar sua identidade, pois o pertencimento é autodeclaratório.',
    distractors: [
      'corrigir a declaração, porque o conhecimento local do recenseador prevalece sobre a informante.',
      'registrar o pertencimento apenas se a liderança da comunidade confirmar a declaração.',
      'omitir a informação, para não registrar dado que ele considera incorreto no questionário.',
      'anotar a declaração como observação duvidosa, para a apuração decidir o pertencimento.',
    ],
    explanation: 'Pertencimento a Povos e Comunidades Tradicionais é autodeclaratório: registra-se a declaração do informante sem corrigir nem julgar sua identidade.\n\nA pegadinha é o conhecimento prévio do recenseador virar tribunal de identidade. O censo registra o que a pessoa declara sobre si; conferir “quem é de verdade” não é tarefa da coleta.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11, difficulty: 'medio',
    statement: 'Numa comunidade tradicional, parte da produção é organizada coletivamente, com roças e criação manejadas em conjunto pelas famílias, ao lado de pequenas produções individuais. Um recenseador cogita registrar apenas as produções individuais, por serem mais fáceis de atribuir a um responsável.\n\nNesse caso, a conduta adequada é:',
    correct: 'apurar a produção conforme os conceitos e procedimentos do manual, incluindo as formas coletivas de exploração encontradas.',
    distractors: [
      'registrar apenas as produções individuais, porque produção coletiva não tem responsável definido.',
      'dividir a produção coletiva igualmente entre as famílias, sem perguntar como ela se organiza.',
      'excluir a comunidade da coleta, porque a organização coletiva foge ao padrão do questionário.',
      'registrar a produção coletiva como se fosse de uma única família, a da liderança local.',
    ],
    explanation: 'Comunidades tradicionais têm organização própria, e formas coletivas de exploração são situação prevista nos procedimentos: apura-se conforme o manual, sem apagar o que é coletivo nem inventar rateio.\n\nA pegadinha é a facilidade de atribuição virar critério de registro. Produção difícil de atribuir continua sendo produção investigada.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11, difficulty: 'dificil',
    statement: 'A AIO de uma comunidade tradicional abrange trechos de três setores, cada um com seu recenseador. Um deles conclui que, por a AIO ser um recorte único, ele pode coletar em todo o território da comunidade, dispensando os colegas dos outros trechos.\n\nNesse caso, conclui-se que:',
    correct: 'a AIO organiza operacionalmente a coleta no território e pode cruzar setores, sem abolir a atribuição de cada recenseador ao seu recorte.',
    distractors: [
      'o recenseador tem razão, porque recorte operacional único concentra a coleta numa só pessoa.',
      'os três setores devem ser fundidos num só, com um único geocódigo para a comunidade.',
      'a coleta na AIO deve ser feita apenas pela liderança, que conhece todas as famílias.',
      'os trechos da AIO devem ser excluídos dos setores e coletados numa operação separada.',
    ],
    explanation: 'AIO é recorte operacional que pode cruzar setores para organizar o acesso e a coleta junto à comunidade; ela não funde setores nem transfere a responsabilidade de cada recenseador.\n\nA pegadinha é ler “recorte único” como “coletor único”. Organização operacional do território e atribuição de coleta são camadas diferentes da operação.',
  },
  // ---------------- CT12 — Endereço segundo o CNEFE ----------------
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12, difficulty: 'medio',
    statement: 'Ao registrar o endereço de uma unidade, a recenseadora confere os componentes previstos para o endereço segundo o CNEFE: logradouro, localidade, CEP, número, modificador, complemento e ponto de referência.\n\nDe acordo com esse padrão, conclui-se que o endereço deve:',
    correct: 'individualizar a unidade, permitindo localizá-la e distingui-la das vizinhas.',
    distractors: [
      'identificar o produtor pelo nome, para a equipe saber quem procurar no retorno.',
      'substituir a coordenada geográfica, que passa a ser dispensável no registro.',
      'resumir a atividade da unidade, indicando o que ela produz naquele local.',
      'repetir o geocódigo do setor, que já localiza a unidade no território.',
    ],
    explanation: 'Endereço segundo o CNEFE reúne logradouro, localidade, CEP, número, modificador, complemento e ponto de referência para individualizar a unidade e permitir seu retorno e conferência.\n\nA pegadinha é misturar registros diferentes: endereço localiza, coordenada posiciona no globo, geocódigo identifica o setor e questionário descreve a produção. Um não substitui o outro.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12, difficulty: 'medio',
    statement: 'Uma estrada rural tem nome oficial registrado, mas os moradores a chamam por outro nome, ligado a uma antiga fazenda da região. Ao registrar o endereço de uma unidade dessa estrada, o recenseador fica em dúvida entre a forma oficial e a forma usada no dia a dia.\n\nNesse caso, a conduta adequada é:',
    correct: 'priorizar a forma oficial do logradouro e, sem ela, usar a forma local que individualize a unidade.',
    distractors: [
      'usar sempre a forma local, porque é a que os moradores reconhecem na estrada.',
      'registrar os dois nomes misturados no mesmo campo, para não perder nenhuma referência.',
      'omitir o logradouro, já que a divergência de nomes inviabiliza o endereço.',
      'usar o nome da antiga fazenda como logradouro, por ser a referência mais antiga.',
    ],
    explanation: 'No endereço segundo o CNEFE, prioriza-se a forma oficial; sem forma oficial, usa-se a forma local que individualize a unidade.\n\nA pegadinha é a familiaridade do nome local. Ele ajuda a encontrar o lugar na conversa, mas o registro padronizado precisa da forma oficial para ser comparável e reutilizável.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12, difficulty: 'dificil',
    statement: 'Sem número e sem placa, uma unidade fica numa estrada de terra com três casas azuis parecidas. Para individualizar o endereço, o recenseador cogita escrever no ponto de referência: “casa do seu Raimundo, pai da professora”, por ser a indicação que todos no povoado entendem.\n\nNesse caso, o recenseador deve:',
    correct: 'usar referência fixa, visível e útil, sem identificar pessoa, que permita distinguir a unidade das vizinhas.',
    distractors: [
      'usar o nome do morador, porque é a referência mais conhecida de quem vive no povoado.',
      'registrar apenas “casa azul”, já que a cor é o elemento visível do endereço.',
      'omitir o ponto de referência, porque endereço sem número não pode ser individualizado.',
      'usar o nome da professora, por ser pessoa pública e conhecida na comunidade.',
    ],
    explanation: 'Ponto de referência deve ser fixo, visível e útil para localizar a unidade — e não pode identificar pessoa. Nome de morador, ainda que conhecido, viola o sigilo e envelhece quando a família muda.\n\nA pegadinha junta duas armadilhas: referência com pessoa e referência genérica (“casa azul”, havendo três). Individualizar é distinguir dos vizinhos sem expor quem mora ali.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12, difficulty: 'medio',
    statement: 'Duas unidades vizinhas compartilham o mesmo logradouro e o mesmo número, diferenciando-se por um modificador e pelo complemento que indica a posição de cada construção no terreno. Um recenseador cogita registrar as duas com endereço idêntico, para simplificar a lista.\n\nNesse caso, conclui-se que:',
    correct: 'modificador e complemento fazem parte do endereço justamente para individualizar unidades que compartilham logradouro e número.',
    distractors: [
      'endereços idênticos são aceitáveis quando as unidades são vizinhas no mesmo terreno.',
      'o modificador deve ser omitido, porque ele confunde a ordenação da lista de endereços.',
      'as duas unidades devem ser fundidas num único registro, por terem o mesmo número.',
      'o complemento substitui o logradouro quando há mais de uma construção no terreno.',
    ],
    explanation: 'Logradouro, número, modificador e complemento compõem o endereço para individualizar cada unidade. Apagar o que diferencia vizinhos cria duplicidade aparente e impede retorno e conferência.\n\nA pegadinha é a simplificação da lista: endereço igual para unidades diferentes é erro de registro, não economia de trabalho.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12, difficulty: 'dificil',
    statement: 'Ao conferir um registro, a supervisão nota que o endereço está completo e correto, mas a coordenada capturada cai no meio da estrada, longe da entrada da unidade. O recenseador argumenta que, estando o endereço certo, a coordenada é detalhe dispensável.\n\nNesse caso, conclui-se que:',
    correct: 'endereço, coordenada e estabelecimento são registros diferentes e complementares; a coordenada deve representar o acesso da unidade.',
    distractors: [
      'o recenseador tem razão, porque endereço completo dispensa a captura da coordenada.',
      'a coordenada deve ser apagada, para não contradizer o endereço já registrado.',
      'o endereço deve ser refeito a partir da coordenada, que é o registro mais preciso.',
      'a unidade deve ser transferida para o setor onde a coordenada caiu no mapa.',
    ],
    explanation: 'Endereço individualiza, coordenada posiciona o ponto de acesso e estabelecimento é a unidade de produção: três registros diferentes que se conferem mutuamente.\n\nA pegadinha é eleger um registro “principal” e descartar o outro. Divergência entre endereço e coordenada é pendência a sanar, não detalhe a ignorar.',
  },

  // ---------------- CT13 — Coordenadas geográficas e ponto de acesso ----------------
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13, difficulty: 'facil',
    statement: 'No treinamento, a instrutora explica os dois eixos que posicionam um ponto na superfície da Terra e pede que a turma identifique o papel de cada um:\nI. Mede a posição ao norte ou ao sul do Equador.\nII. Mede a posição a leste ou a oeste de Greenwich.\n\nA identificação correta é:',
    correct: 'I é a latitude; II é a longitude.',
    distractors: [
      'I é a longitude; II é a latitude.',
      'I é a altitude; II é a latitude.',
      'I é a latitude; II é a altitude.',
      'I é o geocódigo; II é a longitude.',
    ],
    explanation: 'Latitude mede a posição ao norte ou ao sul do Equador; longitude, a leste ou a oeste de Greenwich. Juntas, posicionam o ponto de acesso da unidade.\n\nA pegadinha é trocar os eixos vizinhos ou misturar com altitude, que mede altura, e geocódigo, que identifica o setor. Coordenada é par ordenado: trocar a ordem muda o lugar.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13, difficulty: 'dificil',
    statement: 'A coordenada capturada para uma unidade apresenta latitude negativa. Um recenseador novo estranha o sinal e cogita registrar o valor sem o sinal negativo, para “não parecer erro” na conferência do posto.\n\nNesse caso, conclui-se que:',
    correct: 'latitude negativa indica posição ao sul do Equador e deve ser registrada como capturada e conferida.',
    distractors: [
      'o sinal negativo indica falha do aparelho e o valor deve ser registrado sem sinal.',
      'latitude negativa indica posição a oeste de Greenwich e deve ser invertida.',
      'o valor deve ser zerado, porque coordenada de unidade rural não admite sinal.',
      'a captura deve ser refeita até o aparelho apresentar latitude positiva.',
    ],
    explanation: 'Sinal em coordenada carrega informação de hemisfério: latitude negativa é posição ao sul do Equador, situação comum para unidades brasileiras.\n\nA pegadinha é “corrigir” o sinal por estética. Apagar o negativo desloca o ponto para o outro hemisfério e destrói a conferência cruzada com mapa e endereço.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13, difficulty: 'dificil',
    statement: 'O DMC sugere automaticamente um ponto no centro geométrico do terreno de uma grande unidade, longe da porteira por onde a equipe entra. O recenseador cogita aceitar o ponto automático, porque ele fica “no meio da propriedade” e parece representar melhor a área total.\n\nNesse caso, o recenseador deve:',
    correct: 'capturar a coordenada manualmente no acesso da unidade, preferencialmente na entrada da sede, conferindo mapa e terreno.',
    distractors: [
      'aceitar o ponto automático no centro do terreno, que representa a área inteira da unidade.',
      'capturar a coordenada na divisa mais distante, para abranger toda a extensão da propriedade.',
      'registrar a coordenada do posto censitário, de onde a equipe partiu para a visita.',
      'omitir a coordenada, porque unidade grande demais não tem ponto único de acesso.',
    ],
    explanation: 'A coordenada deve representar o ponto de acesso da unidade, capturada manualmente preferencialmente na entrada da sede e conferida com mapa e terreno. Ponto automático não se aceita sem verificar se representa o acesso.\n\nA pegadinha é a ideia de “centro da propriedade”: coordenada censitária não é centroide da área, é referência de chegada à unidade.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13, difficulty: 'medio',
    statement: 'Ao conferir os registros do dia, uma recenseadora percebe que a coordenada de uma unidade cai dentro do setor vizinho, embora o endereço e o percurso indiquem que a unidade fica no seu setor, perto do limite. Ela cogita transferir a unidade para o colega com base apenas no ponto capturado.\n\nNesse caso, a conduta adequada é:',
    correct: 'confrontar coordenada, endereço, mapa e descritivo e buscar orientação, sem decidir o setor apenas pelo ponto capturado.',
    distractors: [
      'transferir a unidade ao colega, porque a coordenada define sozinha o setor da unidade.',
      'apagar a coordenada e manter a unidade, porque o endereço dispensa conferência espacial.',
      'mover o ponto capturado para dentro do próprio setor, ajustando o registro no aparelho.',
      'excluir a unidade dos dois setores até que a coordenada seja capturada novamente.',
    ],
    explanation: 'Coordenada, endereço e setor se conferem mutuamente: ponto perto do limite pode refletir erro de captura, e quem define o recorte é mapa e descritivo, com orientação da supervisão na divergência.\n\nA pegadinha é dar à coordenada poder de transferir unidade entre setores. Ela é um dos registros a confrontar, não o juiz único da cobertura.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13, difficulty: 'dificil',
    statement: 'Duas unidades vizinhas, com entradas separadas por poucos metros na mesma estrada, foram registradas com a mesma coordenada, capturada uma única vez na porteira da primeira. O recenseador argumenta que, estando tão próximas, um ponto só representa bem as duas.\n\nNesse caso, conclui-se que:',
    correct: 'cada unidade deve ter seu ponto de acesso capturado e conferido, ainda que as entradas sejam próximas.',
    distractors: [
      'um ponto só basta quando as entradas ficam na mesma estrada e a poucos metros.',
      'a segunda unidade deve usar a coordenada do posto, para não repetir o mesmo ponto.',
      'as duas unidades devem ser fundidas num registro único, por compartilharem o acesso.',
      'a coordenada repetida deve ser mantida e o endereço da segunda unidade, apagado.',
    ],
    explanation: 'Ponto de acesso individualiza a chegada a cada unidade, como o endereço individualiza o registro. Reaproveitar a captura do vizinho cria duplicidade espacial e atrapalha retorno, conferência e crítica de consistência.\n\nA pegadinha é a proximidade virar justificativa para registro compartilhado. Perto não é igual: cada unidade, seu acesso.',
  },

  // ---------------- CT14 — Estabelecimento recenseável e subsistência ----------------
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14, difficulty: 'medio',
    statement: 'Uma família mantém uma horta e criação de galinhas que fornecem a maior parte da alimentação da casa, vendendo apenas um excedente ocasional na vizinhança. Um recenseador cogita excluir a unidade, porque quase nada é vendido.\n\nNesse caso, conclui-se que:',
    correct: 'produção para subsistência também é produção censitária e a unidade deve ser verificada pelos critérios de recenseabilidade.',
    distractors: [
      'a unidade deve ser excluída, porque só entra no censo quem vende a maior parte da produção.',
      'a unidade só entra se o excedente vendido superar a metade do que é produzido.',
      'a horta deve ser registrada como lazer, porque alimenta apenas a própria família.',
      'a família deve ser entrevistada apenas se tiver registro formal de produtor rural.',
    ],
    explanation: 'Estabelecimento recenseável é unidade de produção ou exploração agropecuária, florestal ou aquícola, para venda ou para subsistência. Venda e subsistência podem coexistir na mesma unidade.\n\nA pegadinha é exigir venda majoritária. Horta que sustenta em maior parte a alimentação familiar pode caracterizar exploração; horta de lazer, não — e quem distingue é a abordagem pelos critérios.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14, difficulty: 'medio',
    statement: 'Um pequeno terreno de poucos metros quadrados, no fundo de um lote urbano, é explorado comercialmente com cultivo sem solo e venda regular para restaurantes. Um colega afirma que tamanho tão pequeno e localização urbana impedem o enquadramento como estabelecimento.\n\nNesse caso, conclui-se que:',
    correct: 'tamanho, localização, forma jurídica e valor não definem sozinhos o enquadramento; decide a atividade apurada pelos critérios.',
    distractors: [
      'o colega tem razão, porque estabelecimento recenseável exige área mínima rural.',
      'a unidade só entra se o responsável também explorar área na zona rural do município.',
      'o cultivo deve ser registrado como comércio, porque vende para restaurantes da cidade.',
      'a localização urbana transfere a unidade para o cadastro municipal de feirantes.',
    ],
    explanation: 'O enquadramento passa pela atividade de produção ou exploração e pelos critérios do manual; tamanho, localização, forma jurídica e valor da produção não decidem sozinhos.\n\nA pegadinha é empilhar características “improváveis” — pequeno, urbano, sem solo — como se somassem uma exclusão. Nenhuma delas, isolada ou somada, substitui a verificação da atividade.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14, difficulty: 'dificil',
    statement: 'O proprietário de uma área mora na capital e arrendou as terras a um produtor local, que decide o plantio, contrata a mão de obra e vende a colheita. Na visita, o arrendatário afirma que quem deve responder é o dono da terra, “porque a propriedade é dele”.\n\nNesse caso, conclui-se que:',
    correct: 'produtor, proprietário e estabelecimento não são sinônimos; apura-se a unidade de exploração com quem a conduz, conforme o procedimento.',
    distractors: [
      'o proprietário deve responder, porque a titularidade da terra define o estabelecimento.',
      'a unidade deve ser excluída, porque produtor e proprietário são pessoas diferentes.',
      'o arrendatário deve responder apenas pela parte da colheita que ficar com ele.',
      'o registro deve ser feito em nome do proprietário, com as respostas do arrendatário.',
    ],
    explanation: 'Propriedade é o bem; produtor é quem conduz a exploração; estabelecimento é a unidade de produção apurada. Confundir os três desloca a entrevista para quem não conhece a atividade do período.\n\nA pegadinha é a titularidade da terra vencer a condução da produção. O censo investiga a exploração e quem a realiza, não o registro do imóvel.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14, difficulty: 'medio',
    statement: 'Da estrada, um recenseador vê um quintal com algumas fruteiras e um pequeno galinheiro e conclui, sem abordar a família, que se trata de lazer e que não vale a pena parar. No setor vizinho, uma unidade parecida foi apurada como subsistência após a entrevista.\n\nNesse caso, a conduta adequada é:',
    correct: 'abordar e verificar a finalidade da produção, pois a classificação passa pela abordagem, não pela aparência vista da estrada.',
    distractors: [
      'seguir sem parar, porque a aparência do quintal já indica atividade de lazer.',
      'registrar a unidade como subsistência, copiando o enquadramento do setor vizinho.',
      'anotar o endereço como observação e deixar a verificação para a próxima operação.',
      'perguntar aos vizinhos se a família vende alguma coisa e decidir pela resposta deles.',
    ],
    explanation: 'A classificação entre lazer e exploração de subsistência passa pela abordagem e pelo questionário: finalidade e destino da produção não se enxergam da estrada.\n\nA pegadinha é decidir de fora, pela aparência — ou copiar o vizinho. Unidades parecidas podem ter finalidades opostas, e só a entrevista distingue.',
  },

  // ---------------- CT15 — Atividades e unidades não recenseáveis ----------------
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15, difficulty: 'medio',
    statement: 'Num mesmo ramal, o recenseador encontra lavoura temporária, plantio permanente de fruteiras, horticultura, criação de animais e uma área de exploração florestal manejada por uma família.\n\nDe acordo com o campo das atividades investigadas, conclui-se que:',
    correct: 'todas essas atividades estão no campo investigado e as unidades devem ser verificadas pelos critérios.',
    distractors: [
      'apenas a lavoura temporária e a criação entram, por serem as atividades clássicas do campo.',
      'a exploração florestal fica fora, porque o censo investiga apenas agropecuária.',
      'a horticultura fica fora, porque é atividade típica de quintal e de feira livre.',
      'o plantio permanente só entra depois que as fruteiras começarem a produzir.',
    ],
    explanation: 'O campo investigado abrange lavouras temporárias e permanentes, horticultura, cultivo sem solo, criação, aquicultura e exploração florestal.\n\nA pegadinha é reduzir o Censo Agro a “lavoura e gado”. Floresta manejada, horta comercial e tanque de peixes também são produção investigada, cada um verificado pelos critérios.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15, difficulty: 'dificil',
    statement: 'Um pesque-pague compra peixes adultos de um fornecedor, solta nos tanques para os clientes pescarem e vende o pescado por quilo, sem realizar engorda nem criação própria. O dono afirma que, havendo peixe e tanque, a unidade é aquícola.\n\nNesse caso, conclui-se que:',
    correct: 'compra e revenda sem criação não configuram produção aquícola; pesque-pague com engorda ou criação é situação diferente.',
    distractors: [
      'a unidade é aquícola, porque tanque com peixe caracteriza criação em qualquer caso.',
      'a unidade entra como estabelecimento de lazer, que também é investigado pelo censo.',
      'o dono deve responder pelo fornecedor, que é quem cria os peixes vendidos ali.',
      'a unidade só entra se os clientes também forem entrevistados sobre a pesca realizada.',
    ],
    explanation: 'Produzir e revender são fronteiras distintas: engorda e criação são produção aquícola; comprar peixe pronto para revender, ainda que em tanque de pesque-pague, é comércio e lazer.\n\nA pegadinha é o cenário — tanque, peixe, balança — imitar uma unidade de criação. Quem decide é a atividade realizada ali, não a paisagem.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15, difficulty: 'dificil',
    statement: 'No mesmo endereço funcionam uma loja de ração e, nos fundos, um viveiro onde a família cria mudas e engorda peixes para venda. O responsável afirma que, sendo o endereço comercial, nada ali deve ser apurado pelo Censo Agro.\n\nNesse caso, o recenseador deve:',
    correct: 'verificar as atividades que coexistem no endereço: a loja não configura unidade, mas a criação nos fundos deve ser apurada pelos critérios.',
    distractors: [
      'excluir o endereço inteiro, porque a presença da loja descaracteriza qualquer produção.',
      'apurar a loja como estabelecimento, porque ela vende insumos para produtores da região.',
      'fundir loja e viveiro num único registro comercial, com a produção como complemento.',
      'transferir o viveiro para o endereço residencial da família, onde a coleta é permitida.',
    ],
    explanation: 'Atividades podem coexistir no mesmo endereço e devem ser distinguidas: loja, escola e lazer isolado não configuram unidade; criação e cultivo que atendem aos critérios são apurados.\n\nA pegadinha é o endereço único virar classificação única. O censo classifica atividades e unidades, não fachadas.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15, difficulty: 'medio',
    statement: 'Uma família mantém, no quintal, um pequeno pomar e algumas galinhas apenas para o prazer de cuidar das plantas e dos animais, sem que a produção pese na alimentação da casa nem seja vendida. Um colega sugere registrar a unidade “por precaução”, para não omitir ninguém.\n\nNesse caso, conclui-se que:',
    correct: 'lazer isolado não configura exploração recenseável, e registrar por precaução distorce o universo investigado.',
    distractors: [
      'o registro por precaução é correto, porque omitir é sempre pior que incluir a mais.',
      'a família deve ser registrada como subsistência, porque consome parte do que produz.',
      'o pomar deve entrar como plantio permanente, ainda que a finalidade seja lazer.',
      'a unidade só fica fora se a família assinar declaração de que não é produtora.',
    ],
    explanation: 'Finalidade decide: produção que sustenta a alimentação pode ser subsistência; pomar e criação mantidos como lazer isolado não configuram exploração.\n\nA pegadinha é o zelo de incluir “por precaução”. Incluir quem está fora do universo distorce o total tanto quanto omitir quem está dentro — precisão é acertar os dois lados.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15, difficulty: 'dificil',
    statement: 'Uma agroindústria familiar compra toda a mandioca de vizinhos, processa e vende farinha, sem plantar nada. Na mesma propriedade, porém, a família mantém criação de porcos com engorda própria para venda. O responsável quer um único registro cobrindo “tudo o que a família faz”.\n\nNesse caso, o recenseador deve:',
    correct: 'distinguir as atividades: o processamento de matéria-prima comprada não é produção agropecuária da unidade, e a criação própria deve ser verificada pelos critérios.',
    distractors: [
      'registrar tudo como uma unidade só, porque as atividades pertencem à mesma família.',
      'excluir a propriedade inteira, porque a agroindústria descaracteriza a criação de porcos.',
      'registrar a farinha como produção da unidade, porque o processamento agrega valor local.',
      'atribuir a mandioca comprada à unidade da família, somando a produção dos vizinhos.',
    ],
    explanation: 'Produzir é diferente de processar ou revender o que outros produziram: a fronteira mais cobrada é entre produção própria e atividade sobre matéria-prima alheia. A criação com engorda própria, essa sim, é verificada como unidade.\n\nA pegadinha é a família única fundir atividades distintas — e ainda somar a produção dos vizinhos, contando a mesma mandioca duas vezes.',
  },
  // ---------------- CT16 — Produtor sem área ----------------
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16, difficulty: 'medio',
    statement: 'Uma extrativista coletou babaçu ao longo de 2026 em áreas de terceiros, sem manter área própria ou ocupada na data de referência. Um recenseador cogita excluí-la, porque “sem terra não há estabelecimento para recensear”.\n\nNesse caso, conclui-se que:',
    correct: 'produtor sem área pode ser investigado, pois a ausência de propriedade não significa ausência de produção censitária.',
    distractors: [
      'a exclusão é correta, porque todo estabelecimento recenseável exige área própria.',
      'a extrativista só entra se os donos das áreas autorizarem o registro da coleta.',
      'a coleta deve ser atribuída aos proprietários das áreas onde o babaçu foi colhido.',
      'o registro deve aguardar a extrativista adquirir área própria para a próxima operação.',
    ],
    explanation: 'Produtor sem área desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência, e o questionário registra a atividade conforme o caso.\n\nA pegadinha é exigir terra como passaporte do censo. Extrativismo em área de terceiros é produção investigada, ainda que não haja propriedade envolvida.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16, difficulty: 'medio',
    statement: 'Um apicultor mantém colmeias instaladas em terrenos de vários vizinhos, sem área própria, e colheu mel durante todo o ano de 2026. Ele pergunta se cada terreno com colmeias deve virar um registro separado no censo.\n\nNesse caso, a conduta adequada é:',
    correct: 'apurar o produtor sem área conforme o procedimento, sem multiplicar a unidade a cada local onde a atividade é exercida.',
    distractors: [
      'criar um registro para cada terreno com colmeias, atribuindo a produção aos vizinhos.',
      'excluir o apicultor, porque colmeia em terreno alheio não configura produção própria.',
      'registrar apenas o terreno com mais colmeias e ignorar os demais locais de coleta.',
      'condicionar o registro à compra de uma área própria para concentrar as colmeias.',
    ],
    explanation: 'Atuação em vários locais não multiplica a unidade do produtor sem área: apura-se a atividade conforme o procedimento, sem transformar cada ponto de coleta num estabelecimento dos donos dos terrenos.\n\nA pegadinha é o mapa de colmeias virar mapa de registros. Unidade é a exploração conduzida pelo produtor, não cada lugar onde ela encosta.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16, difficulty: 'dificil',
    statement: 'Um pescador artesanal que atua sem área própria vendeu pescado ao longo de 2026, mas, em 31/12/2026, estava sem redes nem embarcação, que havia vendido em novembro. Na entrevista em 2027, ele afirma que, sem equipamento na data de referência, nada deve ser registrado.\n\nNesse caso, o recenseador deve:',
    correct: 'registrar a atividade ocorrida no período de referência e a condição na data de referência, cada informação conforme a referência do item.',
    distractors: [
      'excluir o pescador, porque sem equipamento em 31/12/2026 não há unidade a apurar.',
      'registrar o equipamento como existente em 31/12/2026, para não perder a atividade do ano.',
      'registrar apenas a venda do equipamento, que foi o último fato ocorrido em 2026.',
      'aguardar o pescador recomprar redes e embarcação para então aplicar o questionário.',
    ],
    explanation: 'Também para o produtor sem área valem período e data de referência: eventos ao longo de 2026 e condição existente em 31/12/2026 são informações diferentes, cada uma na sua referência.\n\nA pegadinha é a foto de dezembro apagar o filme do ano. Vender o equipamento em novembro não apaga a pesca realizada durante o período.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16, difficulty: 'medio',
    statement: 'Um trabalhador rural diarista presta serviços em fazendas da região, sem conduzir exploração própria nem decidir o que plantar ou criar. Ele pede para ser registrado como produtor sem área, porque “trabalha na produção o ano inteiro”.\n\nNesse caso, conclui-se que:',
    correct: 'produtor sem área conduz atividade produtiva própria; prestar serviço na exploração alheia, sem conduzi-la, não configura essa condição.',
    distractors: [
      'o diarista deve ser registrado, porque todo trabalho rural é produção censitária própria.',
      'o registro deve ser feito em nome das fazendas onde ele trabalhou durante o ano.',
      'o diarista só fica fora se não tiver trabalhado em nenhum mês do período de referência.',
      'a condição de produtor sem área depende apenas de não possuir terra em seu nome.',
    ],
    explanation: 'Sem área não é sem critério: a atividade precisa ser produção conduzida pelo produtor. Mão de obra que executa tarefas na exploração de terceiros não se confunde com quem conduz a exploração.\n\nA pegadinha é trocar “trabalhar na produção” por “ser o produtor”. O censo apura a unidade e quem a conduz; o diarista entra na história como trabalho, não como unidade própria.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16, difficulty: 'dificil',
    statement: 'Uma coletora de frutos do cerrado atuou em áreas de terceiros durante 2026 e, no início de 2027, comprou um pequeno lote onde pretende plantar. Na entrevista, ela quer que o lote novo seja registrado como área da produção de 2026, “para o registro ficar completo”.\n\nNesse caso, o recenseador deve:',
    correct: 'registrar a atividade de 2026 como produtor sem área e não antecipar para a referência o lote adquirido em 2027.',
    distractors: [
      'registrar o lote como área de 2026, porque a compra apenas formalizou a situação dela.',
      'excluir a coletora, porque a compra do lote descaracteriza o produtor sem área.',
      'registrar apenas o lote novo, ignorando a coleta realizada ao longo de 2026.',
      'aguardar o primeiro plantio no lote para decidir o enquadramento da unidade.',
    ],
    explanation: 'A condição na data de referência é a que vale para o item: em 31/12/2026 ela não mantinha área, e a atividade do período foi de produtor sem área. Compra em 2027 não reescreve 2026.\n\nA pegadinha é “completar” o registro com o presente. Completude censitária é fidelidade à referência, não atualização da biografia do produtor.',
  },

  // ---------------- CT17 — Situações especiais e formas de exploração ----------------
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17, difficulty: 'dificil',
    statement: 'Um estabelecimento tem parcelas em três setores diferentes, mas a sede, com instalações e administração da produção, fica num deles. Cada recenseador dos três setores cogita aplicar o questionário da parte que está no seu recorte.\n\nNesse caso, a regra aplicável é:',
    correct: 'a área em mais de um setor é recenseada no setor da sede, sem multiplicar o questionário por parcela.',
    distractors: [
      'cada parcela deve ser recenseada no seu setor, com um questionário por recorte.',
      'a unidade deve ser recenseada no setor da maior parcela, ainda havendo sede definida.',
      'a unidade deve ficar fora dos três setores até que a sede seja transferida.',
      'o questionário deve ser dividido entre os três recenseadores, cada um com suas perguntas.',
    ],
    explanation: 'Área em mais de um setor ou município é recenseada no setor da sede; sem sede, na maior parte das terras. A unidade de exploração é uma só, ainda que o território dela cruze recortes.\n\nA pegadinha é fatiar o estabelecimento pelo mapa dos setores: três questionários contariam a mesma exploração três vezes.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17, difficulty: 'dificil',
    statement: 'Um produtor explora duas áreas não contínuas, separadas por terras de terceiros, com administração e mão de obra compartilhadas. Um colega afirma que, havendo administração comum, as duas áreas formam automaticamente um único estabelecimento.\n\nNesse caso, conclui-se que:',
    correct: 'áreas não contínuas só formam um estabelecimento se cumprirem simultaneamente os critérios do manual, e não por um fator isolado.',
    distractors: [
      'o colega tem razão, porque administração comum basta para fundir áreas não contínuas.',
      'áreas não contínuas nunca formam um estabelecimento, ainda que cumpram os critérios.',
      'a decisão cabe ao produtor, que escolhe se quer um ou dois registros no censo.',
      'a distância entre as áreas é o único critério para decidir se há um ou dois registros.',
    ],
    explanation: 'Situações especiais têm regras próprias: áreas não contínuas só formam um estabelecimento se cumprirem simultaneamente os critérios do manual. Um fator favorável isolado não decide.\n\nA pegadinha é eleger um critério simpático — administração comum, distância curta, vontade do produtor — e tratá-lo como suficiente. O “simultaneamente” é o coração da regra.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17, difficulty: 'dificil',
    statement: 'Uma área está em litígio entre dois herdeiros, mas a produção de 2026 foi conduzida de fato por um deles, com plantio e colheita regulares. O outro herdeiro procura a equipe e pede que nada seja registrado até a Justiça decidir a quem a terra pertence.\n\nNesse caso, o recenseador deve:',
    correct: 'apurar a exploração conforme os procedimentos para situações especiais, registrando a produção conduzida no período, sem aguardar o desfecho do litígio.',
    distractors: [
      'suspender o registro até a decisão judicial, porque litígio impede qualquer apuração.',
      'registrar a produção em nome dos dois herdeiros, dividindo a colheita em partes iguais.',
      'excluir a unidade, porque área em disputa não pode ser estabelecimento recenseável.',
      'registrar apenas a existência do litígio, sem perguntar sobre a produção de 2026.',
    ],
    explanation: 'Partilha e litígio são situações especiais previstas: apura-se a exploração de fato no período de referência conforme o procedimento, sem transformar o censo em árbitro da disputa pela terra.\n\nA pegadinha é condicionar o registro ao desfecho judicial. O censo retrata a produção que houve; quem é dono de direito é questão de outro balcão.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17, difficulty: 'medio',
    statement: 'Uma indústria de ração mantém, no mesmo complexo, um confinamento de animais com criação própria para venda. O gerente afirma que, sendo o endereço industrial, nenhuma parte do complexo pode ser apurada pelo Censo Agro.\n\nNesse caso, conclui-se que:',
    correct: 'indústria com atividade agropecuária e confinamento são situações previstas: a criação própria deve ser verificada pelos critérios, distinguindo-a da atividade industrial.',
    distractors: [
      'o gerente tem razão, porque endereço industrial exclui qualquer apuração agropecuária.',
      'todo o complexo deve ser registrado como estabelecimento, incluindo a fábrica de ração.',
      'o confinamento deve ser atribuído aos clientes que compram a ração da indústria.',
      'a criação só entra se for transferida para uma área rural separada do complexo.',
    ],
    explanation: 'Situações especiais incluem indústria com atividade agro e confinamento: distingue-se a produção agropecuária própria da atividade industrial que coexiste no mesmo complexo.\n\nA pegadinha é a fachada industrial apagar a criação — ou, no sentido oposto, a criação arrastar a fábrica inteira para dentro do registro. Cada atividade, seu enquadramento.',
  },

  // ---------------- CT18 — Sigilo estatístico e proteção de dados ----------------
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18, difficulty: 'medio',
    statement: 'Ao terminar a entrevista, um produtor pergunta se pode deixar de responder a algumas perguntas “por sigilo”, já que as informações são protegidas. Ele entende que sigilo significa poder omitir o que não quer declarar.\n\nNesse caso, o esclarecimento correto é que:',
    correct: 'sigilo protege as informações individualizadas contra divulgação, mas não autoriza omitir o que o questionário investiga.',
    distractors: [
      'o produtor tem razão, porque sigilo é o direito de não declarar informações pessoais.',
      'as perguntas omitidas serão preenchidas com a média dos produtores do setor.',
      'a omissão é permitida apenas nas perguntas sobre produção destinada à venda.',
      'o sigilo vale somente depois que o questionário é transmitido pelo DMC.',
    ],
    explanation: 'Sigilo estatístico é registrar fielmente e proteger contra divulgação individualizada; não é licença para omitir. Informação necessária ao censo deve ser coletada e guardada com confidencialidade.\n\nA pegadinha é inverter o instituto: sigilo protege quem responde do uso indevido do dado, não protege o dado de ser coletado.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18, difficulty: 'medio',
    statement: 'No almoço num restaurante da sede, um recenseador comenta com colegas de outra equipe, em voz alta, a produção declarada pelo maior produtor do seu setor, citando nome e valores. Ele argumenta que ali só há gente da operação, então não houve divulgação.\n\nNesse caso, conclui-se que:',
    correct: 'comentar respostas individualizadas fora do procedimento viola o sigilo, ainda que os ouvintes sejam da própria operação.',
    distractors: [
      'não houve violação, porque colegas da operação podem conhecer qualquer resposta coletada.',
      'a violação só ocorreria se algum produtor estivesse presente no restaurante.',
      'o comentário é permitido se os valores forem arredondados antes de serem citados.',
      'o sigilo protege apenas o endereço, e não os valores de produção declarados.',
    ],
    explanation: 'Sigilo alcança as informações individualizadas em qualquer ambiente: conversa de restaurante com nome e valores é divulgação indevida, ainda que entre colegas.\n\nA pegadinha é o círculo de confiança imaginário — “só gente da operação”. Confidencialidade se cumpre no procedimento de trabalho, não na plateia do comentário.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18, difficulty: 'dificil',
    statement: 'Um produtor autoriza verbalmente o recenseador a repassar suas respostas à cooperativa local, para agilizar um cadastro de fornecedores. Ele assina até um bilhete autorizando o repasse e diz que, sendo os dados dele, pode dispor deles como quiser.\n\nNesse caso, o recenseador deve:',
    correct: 'não repassar as respostas, pois consentimento verbal não converte dado censitário individualizado em cadastro de terceiros.',
    distractors: [
      'repassar as respostas, porque a autorização assinada do produtor afasta o sigilo.',
      'repassar apenas os dados de produção, omitindo endereço e identificação da unidade.',
      'entregar cópia do questionário ao produtor para ele mesmo levar à cooperativa.',
      'registrar a autorização no questionário e deixar a apuração decidir o repasse.',
    ],
    explanation: 'Informações individualizadas coletadas para fins estatísticos são protegidas por sigilo; autorização verbal ou bilhete não transforma o questionário em cadastro administrativo de cooperativa.\n\nA pegadinha é a autonomia aparente do dono do dado. O compromisso de sigilo é da operação com todos os informantes: abrir exceção para um quebra a garantia dada aos demais.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18, difficulty: 'medio',
    statement: 'Para facilitar o retorno a uma unidade, um recenseador anota no ponto de referência do endereço o apelido pelo qual o produtor é conhecido no povoado. Ele argumenta que, sem o apelido, ninguém encontra o lugar e o registro perde utilidade.\n\nNesse caso, conclui-se que:',
    correct: 'o ponto de referência deve ser fixo e útil sem identificar pessoa, ainda que o apelido seja a referência mais conhecida.',
    distractors: [
      'o apelido é permitido, porque referência conhecida é mais útil que referência oficial.',
      'a identificação de pessoa no endereço só é vedada quando inclui nome completo.',
      'o apelido deve ir para o complemento do endereço, onde a vedação não alcança.',
      'a utilidade do retorno prevalece sobre o sigilo quando o setor é de difícil acesso.',
    ],
    explanation: 'Sigilo e endereço se encontram no ponto de referência: ele deve localizar sem identificar pessoas. Apelido conhecido no povoado identifica tanto quanto o nome.\n\nA pegadinha é trocar o campo do endereço como se a vedação fosse de formulário. O problema é identificar a pessoa, em qualquer componente do registro.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18, difficulty: 'dificil',
    statement: 'Encerrada a coleta de um setor com apenas três grandes unidades, um técnico municipal pede a tabela de produção do setor, argumentando que dado agregado sempre pode ser divulgado. Com três unidades, porém, cada produtor reconheceria os valores dos vizinhos na tabela.\n\nNesse caso, a conduta adequada é:',
    correct: 'não fornecer recorte que permita identificar respostas individualizadas, orientando o uso dos resultados agregados divulgados oficialmente.',
    distractors: [
      'fornecer a tabela, porque dado agregado nunca viola o sigilo estatístico.',
      'fornecer a tabela sem os nomes, ainda que os valores permitam reconhecer cada unidade.',
      'fornecer a tabela apenas ao maior produtor, que já conhece a própria produção.',
      'fornecer os valores arredondados, o que elimina qualquer risco de identificação.',
    ],
    explanation: 'Agregação protege o sigilo quando o recorte não permite identificar quem respondeu o quê. Em recorte pequeno demais, a tabela “agregada” expõe respostas individualizadas por eliminação.\n\nA pegadinha é a palavra “agregado” funcionar como salvo-conduto. O que importa é o efeito: se dá para reconhecer a unidade, o sigilo foi quebrado.',
  },

  // ---------------- CT19 — Crítica e consistência do questionário ----------------
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19, difficulty: 'medio',
    statement: 'Ao registrar uma entrevista, o DMC apresenta uma crítica de consistência: a área declarada para uma cultura é maior que a área total informada para a unidade. O recenseador percebe a divergência ainda na presença do produtor.\n\nNesse caso, a conduta adequada é:',
    correct: 'confirmar a divergência com o informante e corrigir o registro conforme o procedimento, sem estimar valores por conta própria.',
    distractors: [
      'ajustar a área da cultura para caber no total, escolhendo um valor plausível.',
      'apagar a entrevista inteira, porque questionário com crítica não pode ser aproveitado.',
      'ignorar a crítica e transmitir, porque o sistema aceitou o registro mesmo assim.',
      'pedir ao vizinho que confirme a área, já que o produtor pode estar enganado.',
    ],
    explanation: 'Crítica e consistência existem para confrontar o registro consigo mesmo: diante da divergência, confirma-se com o informante e segue-se o procedimento, sem estimar nem alterar respostas por conta própria.\n\nA pegadinha é “fazer caber” o número. Valor plausível inventado passa na crítica e falha na realidade — o pior tipo de erro, porque ninguém mais o enxerga.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19, difficulty: 'medio',
    statement: 'Um recenseador experiente decide inverter a ordem de alguns blocos do questionário, porque, na prática, os produtores contam a produção antes de falar da área. Ele afirma que o fluxo é apenas sugestão de leitura e que o resultado final é o mesmo.\n\nNesse caso, conclui-se que:',
    correct: 'fluxos do questionário fazem parte das regras de consistência e devem ser seguidos, pois a ordem das perguntas também é método.',
    distractors: [
      'o fluxo é sugestão e pode ser invertido sempre que o produtor preferir outra ordem.',
      'a inversão é permitida apenas para recenseadores com experiência em operações anteriores.',
      'a ordem só importa nos blocos que geram crítica automática no DMC.',
      'o produtor pode escolher a ordem das perguntas, porque é ele quem conhece a unidade.',
    ],
    explanation: 'Conceitos, fluxos e regras de consistência formam o instrumento: a ordem das perguntas prepara respostas, aciona desvios e sustenta as críticas. Inverter blocos por conta própria quebra essa engrenagem.\n\nA pegadinha é tratar fluxo como estética de formulário. No questionário censitário, sequência é parte da regra, não enfeite.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19, difficulty: 'dificil',
    statement: 'No fim do dia, restou uma pendência num questionário: um item de produção ficou sem confirmação porque o produtor precisou sair para o curral. O retorno custará uma hora de estrada, e um colega sugere preencher o item com o valor mais comum das unidades do setor e encerrar o registro.\n\nNesse caso, o recenseador deve:',
    correct: 'registrar a pendência com precisão e saná-la pelo procedimento, com orientação do sistema e da supervisão.',
    distractors: [
      'preencher com o valor mais comum do setor, que é a melhor estimativa disponível.',
      'excluir o registro inteiro, para entregar o setor só com questionários sem pendência.',
      'apagar a pendência, porque o produtor é de difícil acesso e o prazo está apertado.',
      'pedir a um vizinho que estime a produção, por conhecer bem a unidade do produtor.',
    ],
    explanation: 'Pendência se registra com precisão e se sana pelo procedimento. Preencher com valor comum do setor, média ou estimativa de vizinho é inventar resposta — e esconder pendência entrega dado incompleto como se estivesse conferido.\n\nA pegadinha é o custo do retorno. Justamente o trecho mais isolado do setor não pode virar o menos conferido.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19, difficulty: 'medio',
    statement: 'Uma crítica automática aponta que o endereço registrado e a coordenada capturada divergem: o ponto cai num ramal diferente do logradouro informado. O recenseador cogita apagar a coordenada para a crítica desaparecer e o questionário ser transmitido.\n\nNesse caso, a conduta adequada é:',
    correct: 'confrontar endereço, coordenada, mapa e descritivo, registrar a pendência e buscar orientação antes de concluir.',
    distractors: [
      'apagar a coordenada, porque crítica que some é pendência resolvida.',
      'alterar o endereço para o ramal onde a coordenada caiu, sem voltar ao local.',
      'transmitir o questionário com a crítica ativa e deixar a apuração decidir depois.',
      'capturar nova coordenada no posto censitário, onde o sinal do aparelho é melhor.',
    ],
    explanation: 'Divergência entre endereço e coordenada é inconsistência a confrontar com mapa e descritivo, registrando a pendência e buscando orientação — não a apagar para silenciar o sistema.\n\nA pegadinha é tratar a crítica como obstáculo burocrático. Ela é o alarme; desligar o alarme não apaga o incêndio no registro.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19, difficulty: 'dificil',
    statement: 'Um questionário passou por todas as críticas automáticas sem nenhuma pendência, mas o recenseador percebe que classificou a atividade principal da unidade com o conceito errado desde a primeira pergunta, o que orientou as respostas seguintes. Ele cogita transmitir assim mesmo, porque “o sistema aprovou”.\n\nNesse caso, conclui-se que:',
    correct: 'consistência começa antes da crítica: conceito errado na origem contamina o registro, ainda que nenhuma crítica automática dispare.',
    distractors: [
      'o registro deve ser transmitido, porque ausência de crítica comprova a correção do conceito.',
      'a correção deve aguardar o monitoramento de qualidade apontar o erro de classificação.',
      'apenas as respostas seguintes devem ser refeitas, mantido o conceito inicial errado.',
      'o questionário deve ser excluído e a unidade, retirada do universo investigado.',
    ],
    explanation: 'Críticas automáticas conferem coerência interna, mas não substituem o conceito certo na pergunta: classificação errada na origem produz registro internamente consistente e externamente falso.\n\nA pegadinha é a aprovação do sistema virar certificado de verdade. Quem percebe o erro de conceito corrige pelo procedimento, com orientação da supervisão, antes de transmitir.',
  },
];

export const IBGE_CES4_TECNICOS: Question[] = buildIbgeCes4Questions(SEEDS, {
  idPrefix: 'ibge-ces4-ct',
  subjectId: 'ibge_tecnicos',
});
