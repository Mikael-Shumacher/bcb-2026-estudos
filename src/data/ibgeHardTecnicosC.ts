import { Question } from '../types';

/**
 * Questões difíceis autorais estilo Cesgranrio — IBGE Recenseador,
 * Conhecimentos Técnicos CT14–CT19 (20 questões: 3 por tópico, com
 * 1 extra em CT14 e 1 extra em CT17). Cenários de campo com decisão,
 * fiéis ao conteúdo de ibgeDeepTecnicos.ts, sem inventar limiares,
 * prazos ou critérios detalhados não previstos no material.
 */

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const CT14 = 'Estabelecimento recenseável e produção de subsistência';
const CT15 = 'Atividades e unidades não recenseáveis';
const CT16 = 'Produtor sem área';
const CT17 = 'Situações especiais e formas de exploração';
const CT18 = 'Sigilo estatístico e proteção de dados';
const CT19 = 'Crítica e consistência do questionário';

const SEEDS: Seed[] = [
  // ---------------- CT14 (4) ----------------
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Num quintal em bairro urbano, uma moradora cultiva mandioca e feijão que suprem a maior parte da alimentação da casa; o pouco que sobra ela troca com vizinhos por sementes, sem nunca receber dinheiro. Um colega sugere descartar o endereço por ser urbano e não gerar venda. A decisão tecnicamente correta é:',
    correct: 'Abordar a moradora e apurar atividade e finalidade: produção que sustenta a família pode caracterizar exploração de subsistência, e nem a localização urbana nem a ausência de venda em dinheiro excluem a unidade por si sós.',
    distractors: [
      'Descartar o endereço, pois estabelecimento recenseável pressupõe localização rural e venda regular da produção, ainda que pequena.',
      'Registrar a unidade apenas pela parte trocada por sementes, tratando a troca como venda e ignorando o consumo da família.',
      'Dividir o quintal em duas unidades, uma de subsistência pelo consumo e outra comercial pela troca com os vizinhos.',
      'Incluir a unidade somente se o valor estimado da colheita superar o de uma horta doméstica comum do bairro.',
    ],
    explanation: 'Passo a passo: primeiro, o conceito exige unidade de produção/exploração agropecuária, florestal ou aquícola destinada à venda ou à subsistência; segundo, subsistência é finalidade válida mesmo sem venda, e a troca do excedente não muda esse enquadramento nem fraciona a unidade; terceiro, tamanho, localização, forma jurídica e valor não decidem sozinhos. Logo, apura-se na abordagem e aplica-se o critério do manual. Pegadinha: os dois atalhos espelhados — "não vende e é urbano, logo não entra" e "trocou, logo virou comércio" — substituem a apuração da finalidade por um indício isolado.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Uma chácara ampla, com pomar ornamental e gramado de lazer, é apresentada pelo proprietário como "produção de frutas", embora a colheita seja ocasional, sem organização produtiva e sem destino de venda ou de sustento de quem ali vive; ele argumenta que a área é maior que a de muitos sítios vizinhos recenseados. Diante disso, o recenseador deve:',
    correct: 'Não incluir a unidade pela aparência ou pelo tamanho: apurar atividade, organização e finalidade e, confirmado o uso apenas recreativo/ornamental, não caracterizar exploração recenseável.',
    distractors: [
      'Incluir a unidade, pois área extensa com árvores frutíferas configura exploração parcial, independentemente da finalidade declarada.',
      'Incluir a unidade como subsistência, já que qualquer fruta eventualmente consumida por alguém equivale a sustento familiar.',
      'Excluir a unidade sem abordagem, porque a ausência de registro formal da atividade impede qualquer enquadramento censitário.',
      'Registrar somente a fração do pomar proporcional às frutas colhidas no ano, estimando essa área a partir da colheita ocasional.',
    ],
    explanation: 'Passo a passo: primeiro, estabelecimento recenseável é unidade de produção/exploração com finalidade de venda ou subsistência; segundo, lazer isolado e cultivo ornamental/recreativo não configuram exploração, ainda que haja plantas e colheita eventual; terceiro, tamanho e aparência não substituem os critérios, assim como forma jurídica isolada também não decide. A conduta é abordar, apurar os fatos e classificar pelo manual, sem estimar frações. Pegadinha: comparar a área com a dos vizinhos recenseados induz inclusão automática pelo porte, quando o que falta é justamente exploração com finalidade censitária.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Uma gleba de matrícula única pertence a um proprietário que mora na capital, mas quem conduz toda a exploração — decide o plantio, contrata diaristas e vende a colheita — é um arrendatário residente no local. O proprietário telefona exigindo ser registrado como produtor e que o arrendatário seja apenas citado. O tratamento correto é:',
    correct: 'Reconhecer o arrendatário como produtor, pois produtor é quem conduz a exploração, podendo não ser o dono da terra; a unidade é a exploração apurada, não a matrícula nem a pessoa do proprietário.',
    distractors: [
      'Registrar o proprietário como produtor, porque a titularidade da matrícula prevalece sobre quem executa e decide a exploração.',
      'Criar dois registros, um para o proprietário da gleba e outro para o arrendatário, já que há duas pessoas ligadas à mesma área.',
      'Excluir a unidade até que proprietário e arrendatário apresentem documento que defina formalmente quem responde pela exploração.',
      'Registrar o arrendatário como produtor somente da parte da colheita que ele vende, atribuindo o restante ao proprietário.',
    ],
    explanation: 'Passo a passo: primeiro, distinguir os três papéis — estabelecimento é a unidade de exploração, produtor é quem a conduz e proprietário é o dono da terra ou do bem; segundo, esses papéis podem recair em pessoas diferentes, como no arrendamento; terceiro, não se contam unidades por matrícula nem por dono. Portanto, entrevista-se e registra-se quem conduz a exploração, sem duplicar o registro nem fatiar a produção entre as pessoas. Pegadinha: a exigência do proprietário e a matrícula única empurram para registrar o dono, mas o censo investiga a exploração e seu condutor, não o título de propriedade.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Uma família consome em casa a maior parte do leite de suas vacas e, de forma irregular, transforma o excedente em queijo vendido na feira apenas em alguns meses. Ao perceber a irregularidade e o predomínio do consumo, o recenseador cogita excluir a unidade ou registrar só os meses de venda. A avaliação consistente é:',
    correct: 'Tratar consumo familiar e venda do excedente como finalidades que coexistem numa mesma unidade, apurando a exploração e registrando-a conforme os itens do questionário, sem excluir pela irregularidade.',
    distractors: [
      'Excluir a unidade, porque a venda irregular e minoritária não basta para caracterizar exploração destinada ao mercado.',
      'Registrar apenas os meses em que houve venda de queijo, desconsiderando o leite consumido pela família no restante do tempo.',
      'Separar duas unidades no mesmo local, uma de subsistência pelo leite e outra comercial pelo queijo vendido na feira.',
      'Classificar a unidade pelo valor médio mensal do queijo, incluindo-a somente se esse valor for considerado expressivo.',
    ],
    explanation: 'Passo a passo: primeiro, venda e subsistência são finalidades aceitas e podem coexistir na mesma exploração; segundo, produção pequena ou irregular destinada principalmente ao consumo não está automaticamente excluída — irregularidade é característica a registrar, não sentença de exclusão; terceiro, valor estimado não decide o enquadramento. Assim, mantém-se uma única unidade e registra-se o que foi apurado. Pegadinha: transformar o predomínio do consumo em exclusão, ou a venda eventual em recorte temporal da unidade, quebra a ideia de exploração única com finalidades coexistentes.',
  },

  // ---------------- CT15 (3) ----------------
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Um pesque-pague compra alevinos e os engorda em tanques próprios até o tamanho de pesca, mas nos fins de semana de maior movimento também compra peixes adultos de terceiros para revender aos clientes. Como o recenseador deve analisar esse endereço?',
    correct: 'Apurar a criação/engorda realizada no local pelos critérios de recenseabilidade, distinguindo-a da simples compra e revenda de peixes adultos, sem classificar toda a movimentação como produção nem excluir o endereço por haver comércio.',
    distractors: [
      'Classificar todo o peixe movimentado como aquicultura do estabelecimento, pois tanque com peixe caracteriza produção aquícola integral.',
      'Excluir o endereço por completo, porque a existência de revenda contamina a atividade e impede reconhecer qualquer criação no local.',
      'Registrar duas unidades aquícolas no mesmo endereço, uma para os peixes engordados e outra para os peixes comprados adultos.',
      'Incluir o endereço apenas como comércio de lazer, já que a finalidade recreativa dos clientes define a natureza da atividade.',
    ],
    explanation: 'Passo a passo: primeiro, aquicultura investigada é criação/engorda de organismos aquáticos como atividade produtiva; segundo, compra e revenda sem produção não configuram essa exploração; terceiro, atividades distintas no mesmo endereço se analisam pelo que cada uma é — o comércio não exclui a produção existente, e a produção não transforma revenda em produção. Por isso apura-se a engorda pelos critérios e distingue-se a revenda. Pegadinha: classificar pelo nome do negócio ou pelo produto presente ("tem tanque e peixe, logo tudo é aquicultura") apaga a fronteira produzir × revender, a mais cobrada do tópico.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Numa escola rural há uma horta usada nas aulas de ciências e algumas galinhas mantidas como animais de estimação das turmas; ocasionalmente, os alunos provam o que colheram na própria aula. A direção pede o registro como estabelecimento de subsistência dos estudantes. O recenseador deve:',
    correct: 'Apurar e registrar a situação conforme o procedimento, sem transformar escola, horta pedagógica e animais de estimação em unidade recenseável, pois não há exploração produtiva com finalidade de venda ou subsistência.',
    distractors: [
      'Registrar a escola como unidade de subsistência, porque os alunos consomem parte do que a horta produz nas aulas.',
      'Registrar somente as galinhas como criação, excluindo a horta por ser atividade de ensino e não de produção.',
      'Excluir o endereço sem qualquer apuração ou registro, já que escolas nunca devem ser abordadas durante o percurso do setor.',
      'Registrar a horta como produção parcial e estimar a colheita anual a partir do consumo ocasional dos alunos.',
    ],
    explanation: 'Passo a passo: primeiro, o campo investigado abrange atividades como horticultura e criação, mas amplitude temática não dispensa exploração produtiva e finalidade de venda ou subsistência; segundo, lazer isolado, loja e escola não configuram unidade recenseável, e animal de estimação ou horta recreativa/pedagógica não criam estabelecimento; terceiro, a situação se apura e se registra sem inventar produção. Pegadinha: o consumo ocasional pelos alunos simula "subsistência", mas finalidade de sustento não se confunde com prova em aula, e a aparência rural do endereço não decide o enquadramento.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'No mesmo endereço funcionam um viveiro que produz mudas para plantio, bancadas de alface cultivada sem solo para venda e uma loja que revende ferramentas e insumos comprados de distribuidores. Um colega propõe excluir tudo por ser "ponto comercial"; outro, registrar tudo como produção. A análise correta é:',
    correct: 'Investigar a exploração produtiva — produção de mudas e cultivo sem solo — pelos critérios do censo, distinguindo-a da revenda de ferramentas e insumos, sem excluir a produção por causa da loja nem contar a revenda como produção.',
    distractors: [
      'Excluir o endereço inteiro, porque a presença de loja caracteriza o local como comércio e afasta qualquer enquadramento produtivo.',
      'Registrar todas as vendas do endereço como produção, incluindo ferramentas e insumos, pois ocorrem dentro da mesma unidade.',
      'Considerar apenas o viveiro de mudas, pois cultivo sem solo não integra as atividades investigadas pelo Censo Agro.',
      'Criar uma unidade para cada produto vendido no endereço, separando mudas, alface, ferramentas e insumos em registros próprios.',
    ],
    explanation: 'Passo a passo: primeiro, o campo das atividades inclui horticultura, cultivo sem solo e produção de mudas, sempre com critério de exploração e finalidade; segundo, revenda de produto de terceiros não é produção no local, ainda que ocorra no mesmo endereço; terceiro, atividades coexistentes se analisam separadamente pelo que são, sem contaminar o endereço inteiro nem multiplicar unidades por produto. Pegadinha: os dois extremos — "é comércio, exclui tudo" e "vende no local, produz tudo" — classificam pelo rótulo do endereço, quando a pergunta certa é se há produção/exploração e qual é a sua finalidade.',
  },

  // ---------------- CT16 (3) ----------------
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Durante 2026, uma coletora de açaí trabalhou em várzeas de vários proprietários e em área pública, vendendo parte do fruto colhido, sem manter área própria ou ocupada em 31/12/2026. Ela não tem documento de terra para apresentar. O tratamento adequado é:',
    correct: 'Apurar a atividade extrativista realizada no período de referência e, atendidos os critérios, registrá-la uma única vez com o tratamento de produtor sem área, sem exigir título de terra nem atribuir-lhe as áreas onde coletou.',
    distractors: [
      'Não entrevistá-la, porque sem documento de propriedade ou de ocupação não há produtor a ser investigado pelo censo.',
      'Registrá-la uma vez em cada várzea onde coletou, atribuindo a cada registro a área do respectivo proprietário.',
      'Estimar uma área equivalente ao volume de açaí colhido e lançá-la como área ocupada pela coletora.',
      'Registrar a atividade em nome dos proprietários das várzeas, já que a produção ocorreu dentro das terras deles.',
    ],
    explanation: 'Passo a passo: primeiro, produtor sem área desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência, e extrativismo por coleta pode ocorrer exatamente assim; segundo, a atividade se apura no período de referência e a condição sem área se refere a 31/12/2026; terceiro, vários locais de atuação não multiplicam a unidade nem transferem áreas de terceiros ao produtor. Pegadinha: exigir título de terra exclui quem o conceito foi feito para alcançar, enquanto registrar por local ou inventar área equivalente cria duplicidade e dado fictício.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Um trabalhador passa parte do ano como diarista na colheita de fazendas vizinhas e, por conta própria, coleta frutos nativos em áreas de terceiros para vender na feira, sem manter área própria ou ocupada. Como separar essas duas atuações no censo?',
    correct: 'Apurar a natureza de cada atuação: o serviço de colheita prestado a terceiros não é, por si, produção própria, enquanto a coleta conduzida por conta própria pode enquadrar-se, pelos critérios, como atividade de produtor sem área.',
    distractors: [
      'Classificá-lo integralmente como produtor sem área, somando a colheita das fazendas onde trabalhou à sua coleta de frutos.',
      'Excluí-lo de qualquer investigação, porque quem trabalha como diarista não pode ser produtor em nenhuma atividade.',
      'Registrá-lo como produtor das fazendas onde foi diarista, proporcionalmente aos dias trabalhados em cada uma.',
      'Considerar apenas o trabalho de diarista, pois a coleta sem área própria não constitui atividade produtiva investigável.',
    ],
    explanation: 'Passo a passo: primeiro, produtor se define pela exploração que conduz por conta própria, não pela terra que possui nem pelo trabalho que executa para outros; segundo, serviço prestado a terceiros não se confunde com produção própria sem apuração; terceiro, a coleta extrativista por conta própria, sem área mantida, é justamente o tipo de atividade que pode receber o tratamento de produtor sem área, se atendidos os critérios. Pegadinha: os dois automatismos — classificar todo trabalhador sem terra como produtor sem área e excluir quem é diarista de qualquer apuração — ignoram que decide a natureza da atividade.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Um produtor cultivou uma roça arrendada até meados de 2026, devolveu a área ao dono e, em 31/12/2026, não mantinha área própria ou ocupada, embora tivesse coletado produtos extrativistas no restante do ano; na entrevista, em 2027, ele já ocupa um novo lote. A leitura correta das referências é:',
    correct: 'Apurar as atividades de 2026 no período de referência e a condição de área na data de referência de 31/12/2026, aplicando o tratamento do instrumento, sem classificar pela situação do dia da entrevista nem reatribuir a área devolvida.',
    distractors: [
      'Classificá-lo pela situação de 2027, pois é o lote atual que o recenseador consegue verificar presencialmente.',
      'Atribuir-lhe a roça arrendada como área ocupada em 31/12/2026, porque foi nela que ele produziu durante o ano.',
      'Excluir toda a atividade de 2026, já que ao fim do ano ele não mantinha área e a roça havia sido devolvida.',
      'Criar dois registros para 2026, um com área pela roça arrendada e outro sem área pelo extrativismo posterior.',
    ],
    explanation: 'Passo a passo: primeiro, separar os marcos — a atividade é apurada no período de referência de 2026 e a condição de produtor sem área se refere a não manter área própria ou ocupada em 31/12/2026; segundo, o dia da entrevista, em 2027, não é referência para classificar 2026; terceiro, área devolvida não volta a ser atribuída, e a trajetória no ano não se fraciona em registros duplicados sem previsão do instrumento. Pegadinha: usar o lote atual ou a roça antiga como "área verificável" troca a referência temporal e apaga justamente a condição que define o produtor sem área.',
  },

  // ---------------- CT17 (4) ----------------
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Um estabelecimento tem parcelas em dois setores: a sede, onde ficam a administração e o galpão principal, está no setor A, mas a maior parte das terras plantadas está no setor B. O produtor pede o registro no setor B, "onde está a produção de verdade". A referência territorial correta é:',
    correct: 'O setor A, da sede, com registro único da unidade e comunicação pela supervisão para que o setor B não duplique o levantamento.',
    distractors: [
      'O setor B, da maior parte das terras, porque é nele que se concentra a área plantada do estabelecimento.',
      'Ambos os setores, registrando em cada um a parcela nele localizada como se fosse um estabelecimento distinto.',
      'O setor que o produtor escolher, pois é ele quem conhece a organização interna da exploração.',
      'O setor do posto censitário da equipe, por ser a base operacional mais próxima da administração.',
    ],
    explanation: 'Passo a passo: primeiro, identificar a situação especial — áreas em mais de um setor com sede identificável; segundo, aplicar a regra da sede: havendo sede, a referência territorial é o setor da sede, e a maior parte das terras só define a referência quando não há sede; terceiro, o registro é único, com comunicação pela supervisão para evitar duplicidade no outro setor. Pegadinha: trocar sede por maior parcela, fatiar a unidade por setor ou deixar o informante escolher parecem soluções práticas, mas cada uma gera duplicidade, omissão ou quebra da padronização territorial.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Uma exploração sem sede identificável ocupa terras em dois municípios e em setores distintos, com a maior parte das terras no município vizinho ao do posto censitário; o informante prefere ser recenseado pela equipe do posto, por já conhecer os recenseadores. Para evitar dupla contagem, a equipe deve:',
    correct: 'Usar como referência territorial a maior parte das terras, por não haver sede, mantendo registro único da unidade e articulando a informação pela supervisão entre os setores envolvidos.',
    distractors: [
      'Registrar a unidade no setor do posto censitário, já que a base operacional define a localização das unidades sem sede.',
      'Atender à preferência do informante, pois a escolha do setor por quem conduz a exploração não afeta a cobertura.',
      'Registrar a unidade integralmente nos dois municípios, cabendo à apuração posterior eliminar a duplicidade.',
      'Dividir a exploração em duas unidades municipais, uma para cada município onde há terras da exploração.',
    ],
    explanation: 'Passo a passo: primeiro, constatar a ausência de sede, que é o fato que muda a regra aplicável; segundo, sem sede, a referência territorial passa a ser a maior parte das terras; terceiro, posto censitário é base de apoio e não define localização, e o informante não escolhe o setor. O registro permanece único, com articulação pela supervisão. Pegadinha: confundir a regra subsidiária — maior parte das terras só vale sem sede — e tratar proximidade do posto ou preferência do informante como critério territorial produz duplicidade ou deslocamento indevido da unidade.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Duas áreas não contínuas estão no nome do mesmo produtor: numa, ele conduz diretamente a lavoura; na outra, separada por vários quilômetros, um arrendatário conduz exploração própria e independente. O produtor declara que "é tudo um estabelecimento só, porque é tudo meu". A conduta correta é:',
    correct: 'Não decidir pela titularidade nem pela declaração isoladas: apurar quem conduz cada exploração e como se organiza, verificando se os critérios do manual para áreas não contínuas são atendidos simultaneamente, com apoio da supervisão em caso de dúvida.',
    distractors: [
      'Unir as duas áreas num único estabelecimento, porque mesmo proprietário e declaração expressa bastam para definir a unidade.',
      'Separar as áreas automaticamente, porque parcelas não contínuas jamais podem compor um mesmo estabelecimento.',
      'Registrar as duas áreas em nome do produtor, citando o arrendatário apenas como informante da segunda parcela.',
      'Unir as áreas se a soma das parcelas for considerada grande, pois o tamanho conjunto indica unidade de exploração.',
    ],
    explanation: 'Passo a passo: primeiro, áreas não contínuas só formam um estabelecimento se cumprirem simultaneamente os critérios do manual — nenhum indício isolado decide; segundo, mesmo produtor, contiguidade, matrícula e declaração do informante não definem a unidade sozinhos; terceiro, os fatos-chave são quem conduz a exploração e como ela se organiza, o que exige apuração e, persistindo dúvida, manual e supervisão. Pegadinha: os dois automatismos opostos — "mesmo dono, logo um só" e "separadas, logo vários" — transformam um indício em regra e ignoram a condução independente pelo arrendatário.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Após uma partilha contestada, dois irmãos disputam judicialmente uma propriedade rural; enquanto o litígio não se resolve, apenas um deles conduz a exploração, decide o plantio e vende a produção, e o outro exige que o recenseador suspenda o registro até a decisão da Justiça. O recenseador deve:',
    correct: 'Apurar a exploração efetivamente conduzida e registrar a unidade conforme os critérios e o tratamento do manual para a situação, sem decidir a propriedade nem suspender o levantamento por causa do litígio, escalando dúvidas à supervisão.',
    distractors: [
      'Suspender o registro até o fim do litígio, pois sem proprietário definido não há estabelecimento a recensear.',
      'Registrar a unidade em nome dos dois irmãos como produtores conjuntos, dividindo a produção igualmente entre eles.',
      'Decidir provisoriamente quem é o proprietário com base nos documentos apresentados e registrar a unidade em seu nome.',
      'Excluir a unidade do censo, porque área em disputa judicial não pode ser objeto de levantamento estatístico.',
    ],
    explanation: 'Passo a passo: primeiro, partilha e litígio são situações especiais previstas, e nelas o recenseador não decide propriedade — essa é matéria da Justiça; segundo, o que o censo apura é a exploração: quem a conduz, como se organiza e onde se localiza; terceiro, dúvida sobre o tratamento se resolve no manual e com a supervisão, sem improviso nem suspensão por conta própria. Pegadinha: condicionar o registro ao desfecho judicial, ou fatiar a produção entre os litigantes, confunde titularidade disputada com unidade de exploração efetivamente existente.',
  },

  // ---------------- CT18 (3) ----------------
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Um agente de crédito procura o recenseador e pede apenas a confirmação da área e da produção declaradas por um produtor, alegando que ele autorizou verbalmente a consulta para liberar um financiamento. Qual conduta preserva o sigilo estatístico?',
    correct: 'Recusar a divulgação de qualquer informação individualizada, sem confirmar nem negar o conteúdo declarado, pois os dados do censo são sigilosos e destinam-se exclusivamente a fins estatísticos.',
    distractors: [
      'Confirmar somente a área declarada, sem revelar a produção, por ser dado menos sensível para o financiamento.',
      'Atender ao pedido, já que a autorização verbal do produtor afasta o sigilo das suas próprias respostas.',
      'Fornecer um resumo sem o nome do produtor, ainda que o agente saiba exatamente de quem se trata.',
      'Omitir a área e a produção do questionário já registrado, para que não exista dado a ser consultado.',
    ],
    explanation: 'Passo a passo: primeiro, a Lei nº 5.534/1968 garante que as informações prestadas ao IBGE são sigilosas e só servem a fins estatísticos, não como certidão ou prova para terceiros; segundo, sigilo não admite exceções negociadas — nem "só um dado", nem resumo identificável, nem confirmação parcial; terceiro, omitir o registro também viola o dever de registrar fielmente. A resposta é recusar sem confirmar nem negar conteúdo e, havendo pressão, comunicar a supervisão. Pegadinha: a alegada autorização verbal e a utilidade do dado para o crédito tentam transformar divulgação em favor, mas a confidencialidade protege o informante justamente contra esse tipo de circulação.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Temendo fiscalização, um produtor pede que o recenseador deixe em branco os itens de produção do questionário "para preservar o sigilo" e sugere lançar, no lugar, uma média dos vizinhos. A resposta tecnicamente correta é:',
    correct: 'Explicar que o sigilo protege contra a divulgação individualizada e garante finalidade exclusivamente estatística, mas não autoriza omitir nem substituir respostas: os dados devem ser registrados fielmente e guardados sob confidencialidade.',
    distractors: [
      'Aceitar deixar os itens em branco, porque sigilo estatístico significa não registrar informações sensíveis do produtor.',
      'Lançar a média dos vizinhos, pois assim o produtor não é identificado e o questionário fica completo.',
      'Registrar apenas metade da produção declarada, equilibrando a proteção do produtor com a completude do censo.',
      'Registrar os dados, mas mostrar o questionário a uma autoridade local para comprovar que a visita foi realizada.',
    ],
    explanation: 'Passo a passo: primeiro, distinguir registrar de divulgar — sigilo é registrar fielmente tudo o que o instrumento pede e proteger contra divulgação individualizada; segundo, omitir, reduzir ou trocar a resposta por média não é proteção, é dado ausente ou falso; terceiro, a garantia a explicar ao produtor é a da Lei nº 5.534/1968: finalidade exclusivamente estatística, sem uso fiscal, administrativo ou judicial contra ele. Pegadinha: apresentar omissão como forma de sigilo inverte o conceito — quem apaga o dado destrói a estatística sem aumentar a proteção, que já está na confidencialidade do registro.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Para facilitar a localização futura de uma unidade sem número, o recenseador cogita registrar como ponto de referência o nome do produtor e enviar, pelo seu celular pessoal, uma foto da tela do questionário ao supervisor para comprovar a visita. O procedimento correto é:',
    correct: 'Usar referência fixa, útil e impessoal, sem identificar pessoa nos componentes do endereço, e não circular respostas individualizadas por canal pessoal, mantendo a confidencialidade dos dados coletados.',
    distractors: [
      'Registrar o nome do produtor como referência, pois é a forma mais precisa de localizar a unidade no retorno.',
      'Enviar a foto pelo celular pessoal desde que o nome do produtor não apareça na tela fotografada.',
      'Compartilhar suas credenciais com um colega para que ele confira o questionário e comprove a visita.',
      'Apagar o endereço e a referência do registro, eliminando qualquer possibilidade de identificação da unidade.',
    ],
    explanation: 'Passo a passo: primeiro, componentes do endereço não devem identificar pessoas — a referência precisa ser fixa, visível, útil e impessoal; segundo, sigilo vale para registro, conversa e circulação: não se divulga resposta individualizada nem para comprovar visita, nem por canal pessoal, nem compartilhando credenciais; terceiro, apagar o endereço destrói a localização e a cobertura, sem ser exigência do sigilo. Pegadinha: a praticidade — nome conhecido na localidade e foto rápida no celular — normaliza duas violações distintas, exposição no endereço e circulação indevida do dado confiado.',
  },

  // ---------------- CT19 (3) ----------------
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Ao revisar o questionário, o DMC aponta crítica de consistência entre a área total declarada e a soma das áreas das parcelas informadas pelo produtor, que ainda está presente. O recenseador percebe que ajustar proporcionalmente as parcelas fecharia a conta na hora. A conduta correta é:',
    correct: 'Confirmar a divergência com o informante, verificando qual informação está correta, e registrar o que for confirmado seguindo o sistema e a supervisão, sem ajustar valores por conta própria.',
    distractors: [
      'Ajustar proporcionalmente as parcelas para fechar a soma, pois a divergência é apenas aritmética e não altera o total.',
      'Substituir a área total pela média das áreas dos estabelecimentos vizinhos de tamanho semelhante.',
      'Ignorar a crítica e concluir o questionário, deixando a inconsistência para a apuração central resolver.',
      'Apagar as parcelas informadas e manter somente a área total, eliminando a origem da divergência.',
    ],
    explanation: 'Passo a passo: primeiro, crítica automática sinaliza inconsistência para tratamento em campo, não para correção inventada; segundo, divergência se confirma com o informante, que é a fonte da declaração, seguindo a orientação do sistema e da supervisão; terceiro, ajuste proporcional, média de vizinhos, ignorar a crítica ou apagar itens são formas de fabricar ou esconder dado. Pegadinha: o ajuste "só aritmético" parece inofensivo porque preserva o total, mas altera parcelas declaradas sem verificação — consistência se obtém confirmando, não redistribuindo números.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Durante a entrevista, uma resposta do informante faz o fluxo do DMC pular o detalhamento de uma atividade que o recenseador viu no local e considera relevante; ele cogita forçar as perguntas puladas e preencher os itens com base na própria observação. O procedimento adequado é:',
    correct: 'Seguir o fluxo previsto do questionário e, se a resposta que gerou o salto parecer divergir do observado, confirmá-la com o informante, sem forçar itens fora do fluxo nem preencher detalhamento por observação própria.',
    distractors: [
      'Forçar as perguntas puladas, porque mais informação coletada é sempre melhor para a qualidade do censo.',
      'Preencher os itens pulados com valores estimados a partir do que foi observado no local da unidade.',
      'Encerrar a entrevista e registrar pendência de erro do sistema, pois o salto indica falha do DMC.',
      'Alterar a resposta anterior do informante para reabrir o detalhamento, sem consultá-lo sobre a mudança.',
    ],
    explanation: 'Passo a passo: primeiro, o fluxo do questionário é regra do instrumento — define o que perguntar, pular e detalhar conforme as respostas e os conceitos; segundo, se a resposta-base parece inconsistente com o observado, o caminho é confirmá-la com o informante, não substituí-la; terceiro, forçar itens, estimar valores ou alterar resposta sem consulta quebra a padronização e inventa dado. Pegadinha: a boa intenção de "aproveitar o que viu" transforma observação do recenseador em declaração do produtor, quando a consistência exige confirmar a fonte, não contornar o instrumento.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'No fim do dia, após a despedida do informante, o DMC aponta que a coordenada registrada cai dentro de um rio, longe do endereço informado e fora do setor esperado; um colega sugere copiar a coordenada da unidade vizinha já concluída para liberar o questionário. A conduta correta é:',
    correct: 'Registrar a pendência com precisão, confrontar endereço, mapa e descritivo e sanar a divergência pelo procedimento — confirmando com o informante e recapturando o ponto de acesso se necessário — com orientação da supervisão antes de concluir.',
    distractors: [
      'Copiar a coordenada da unidade vizinha, pois pontos próximos não comprometem a localização geral do setor.',
      'Substituir a coordenada pela média das coordenadas das unidades já concluídas no mesmo setor.',
      'Alterar o endereço registrado para combiná-lo com a coordenada, sem consultar o informante.',
      'Ignorar a crítica e concluir o questionário, já que a entrevista em si foi realizada corretamente.',
    ],
    explanation: 'Passo a passo: primeiro, crítica entre endereço e coordenada indica inconsistência a tratar, não obstáculo a contornar; segundo, pendência se registra com precisão e se sana confrontando mapa, descritivo e terreno, confirmando com o informante e recapturando o ponto de acesso quando preciso, sob orientação da supervisão; terceiro, cópia de vizinho, média de coordenadas, alteração de endereço sem consulta e ignorar a crítica são formas de inventar ou esconder o dado. Pegadinha: o cansaço do fim do dia torna a cópia tentadora, mas coordenada emprestada localiza outra unidade e contamina a cobertura do setor.',
  },
];

const counters = new Map<string, number>();

export const IBGE_HARD_TECNICOS_C: Question[] = SEEDS.map((seed, index) => {
  const seq = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, seq);
  const nn = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-hard-ct${nn}-${String(seq).padStart(2, '0')}`,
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
