import { Question } from '../types';

/**
 * Questões DIFÍCEIS autorais estilo Cesgranrio — Conhecimentos Técnicos
 * CT11–CT19 do IBGE Recenseador (12º Censo Agro 2027): 2 por tópico, com
 * 1 extra em CT14 e 1 extra em CT17 (20 no total). Enunciado em dois
 * parágrafos (contextualização de campo + comando), alternativas
 * paralelas e conteúdo fiel ao programa (ibgeRecenseadorProgram.ts) e
 * ao aprofundamento (ibgeDeepTecnicos.ts), sem números ou regras
 * oficiais além dos que constam do repositório. Cenários novos, sem
 * repetir situação+decisão das questões ibge-hard-*. examInfo.contestId
 * = 'ibge-apm-2026' impede vazamento para outros concursos.
 */

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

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
  // ---------------- CT11 — Povos e Comunidades Tradicionais e AIO ----------------
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Uma comunidade tradicional ocupa um território contínuo que o desenho censitário dividiu entre dois setores, reunidos numa mesma AIO para organizar a abordagem. A entrada principal da comunidade, com o centro comunitário e a caixa-d’água nova, fica no primeiro setor, e é por ali que a equipe foi recebida pela liderança. Para simplificar os registros, um recenseador propõe lançar todas as unidades da comunidade no geocódigo do setor da entrada, já que a AIO trata o território como um conjunto único.\n\nNesse caso, o recenseador deve:',
    correct: 'Planejar a abordagem considerando a AIO, mas registrar e cobrir cada unidade no setor e no geocódigo a que ela pertence.',
    distractors: [
      'Registrar todas as unidades no setor da entrada principal, pois a AIO substitui os setores dentro do território tradicional.',
      'Registrar cada unidade nos dois setores da AIO, garantindo que nenhuma fique fora da cobertura de algum deles.',
      'Criar um registro único para a comunidade inteira, dispensando o geocódigo dos setores que a AIO atravessa.',
      'Transferir as unidades do segundo setor para o primeiro sempre que a liderança indicar a entrada principal como referência.',
    ],
    explanation: 'Passo a passo: (1) a AIO é recorte operacional, criado para organizar a abordagem num território cuja ocupação não coincide com o desenho dos setores; (2) quem organiza cobertura e registro continua sendo o setor, com limite e geocódigo próprios. A proposta atrai porque o território é vivido como um conjunto único e a entrada principal concentra a recepção da equipe, mas fundir os registros num só geocódigo apaga a cobertura do segundo setor. Registrar nos dois lados gera duplicidade, e um registro único da comunidade dissolve as unidades. O correto é usar a AIO para planejar e manter cada unidade no seu setor.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Para viabilizar a coleta numa comunidade tradicional de acesso fluvial, uma instituição parceira cedeu uma embarcação e um técnico que conhece bem os canais do rio. No embarque, o técnico pede para acompanhar as entrevistas dentro das casas e receber, ao fim do dia, uma cópia das respostas de cada produtor, a fim de montar um cadastro próprio da instituição. O rio está baixo e a equipe depende da embarcação para cumprir o roteiro combinado com a liderança.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Aceitar o apoio logístico articulado, sem transferir a coleta nem compartilhar respostas individualizadas com a instituição parceira.',
    distractors: [
      'Permitir o acompanhamento e a cópia das respostas, pois a instituição viabilizou o acesso e merece o retorno dos dados.',
      'Permitir o acompanhamento das entrevistas, desde que o técnico prometa não divulgar o que ouvir dentro das casas.',
      'Recusar a embarcação e cancelar a coleta na comunidade, já que qualquer apoio externo compromete a operação.',
      'Entregar apenas as respostas dos produtores que a liderança indicar, mantendo sigilo sobre os demais entrevistados.',
    ],
    explanation: 'A articulação com lideranças e instituições abre o acesso e pode envolver apoio logístico, mas não transfere a coleta nem o conteúdo das respostas: quem entrevista é a equipe censitária, e o dado individualizado é sigiloso, com finalidade estatística. A pegadinha atrai pela gratidão e pela dependência prática da embarcação, que fazem a cópia parecer uma contrapartida justa; promessa de não divulgar e seleção pela liderança também não criam exceção ao sigilo. O extremo oposto — recusar o apoio e cancelar — desperdiça a articulação prevista. Aceita-se o transporte, preserva-se a entrevista e não se entrega resposta de ninguém.',
  },

  // ---------------- CT12 — Endereço segundo o CNEFE ----------------
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Uma unidade produtiva fica numa estrada com denominação oficial registrada e placa visível na esquina, mas todos os moradores chamam o trecho por um apelido antigo, ligado a uma antiga venda já demolida. O recenseador, que nasceu na região, prefere registrar só o nome local, argumentando que é assim que qualquer pessoa da comunidade encontra o lugar. A unidade não tem número, e há uma ponte de concreto a poucos metros da porteira.\n\nNesse caso, o recenseador deve:',
    correct: 'Registrar prioritariamente a forma oficial do logradouro, complementando com os demais elementos que individualizem a unidade.',
    distractors: [
      'Registrar somente o apelido local, porque o endereço deve reproduzir o nome que a comunidade efetivamente usa.',
      'Registrar o apelido local e o nome do produtor como referência, para que moradores e equipe encontrem a unidade.',
      'Atribuir um número sequencial à unidade, completando o endereço oficial que a estrada ainda não possui.',
      'Registrar apenas a ponte de concreto como endereço, dispensando o logradouro por não haver numeração no trecho.',
    ],
    explanation: 'A regra do endereço no CNEFE é priorizar a forma oficial do logradouro e recorrer à forma local que individualize a unidade quando não há forma oficial. Aqui a forma oficial existe e está até em placa, de modo que o apelido — por mais vivo na fala local — não a substitui. A pegadinha atrai porque o nome local parece mais útil para quem é da região, mas endereço censitário precisa ser estável e reconhecível também fora da comunidade. Nome de pessoa como referência é vedado, número não se inventa e a ponte é ponto de referência complementar, não substituto do logradouro.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Dois estabelecimentos distintos funcionam no mesmo lote urbano-rural, com o mesmo número predial: na frente, uma unidade de cultivo de hortaliças com entrada pela rua; nos fundos, acessível por um corredor lateral, uma criação de aves conduzida por outro produtor. Ambos constam com o mesmo logradouro e o mesmo número, e o DMC sinaliza endereços aparentemente repetidos. Um colega sugere diferenciar os registros acrescentando o nome de cada produtor ao endereço.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Individualizar cada unidade com modificador e complemento do endereço, sem usar nome de pessoa nem fundir os dois registros.',
    distractors: [
      'Acrescentar o nome de cada produtor ao endereço, pois é a forma mais rápida de distinguir as duas unidades.',
      'Manter um único registro para o lote, somando hortaliças e aves como se fossem uma só exploração.',
      'Alterar o número de uma das unidades para o número seguinte, ainda que esse número pertença ao vizinho.',
      'Excluir a unidade dos fundos da coleta, porque endereço repetido indica duplicidade de registro.',
    ],
    explanation: 'Endereço no CNEFE combina logradouro, número, modificador, complemento, localidade, CEP e ponto de referência justamente para individualizar unidades que compartilham parte dos componentes. Dois produtores distintos no mesmo número não são duplicidade: são duas explorações que o modificador e o complemento (frente/fundos, corredor lateral) distinguem. A pegadinha atrai porque o nome do produtor diferencia na hora, mas pessoa não entra como componente do endereço; fundir os registros mistura explorações diferentes, trocar o número falseia o endereço e excluir os fundos gera omissão de unidade existente.',
  },

  // ---------------- CT13 — Coordenadas geográficas e ponto de acesso ----------------
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Ao conferir o registro de uma unidade já entrevistada, o recenseador percebe que o ponto plotado no mapa caiu muito longe do setor, numa área sem estradas nem construções. Comparando os valores gravados com a posição esperada da sede, ele nota que latitude e longitude parecem ter sido lançadas trocadas uma pela outra. A entrevista foi concluída, o endereço está correto e o informante já se despediu da equipe.\n\nConsiderando a situação descrita, conclui-se que o recenseador deve:',
    correct: 'Não corrigir os valores por conta própria: registrar a inconsistência e buscar a verificação do ponto conforme o procedimento e a supervisão.',
    distractors: [
      'Inverter latitude e longitude no registro, já que a troca é evidente e o ponto passaria a cair sobre a sede.',
      'Manter o ponto como está, porque o endereço correto compensa qualquer erro na coordenada registrada.',
      'Copiar a coordenada da unidade vizinha mais próxima, que certamente está dentro do mesmo setor.',
      'Apagar a coordenada e deixar o campo em branco, pois ponto errado é pior do que nenhum ponto.',
    ],
    explanation: 'Latitude e longitude são eixos diferentes — norte/sul do Equador e leste/oeste de Greenwich — e trocá-los desloca o ponto para outro lugar do planeta, como o mapa mostrou. Ainda assim, a correção não é um gesto aritmético do recenseador: coordenada deve representar o ponto de acesso conferido no terreno, e inconsistência se registra e se verifica pelo procedimento, com a supervisão. A pegadinha atrai porque a inversão parece óbvia e resolve na tela, mas ninguém conferiu se o ponto invertido é mesmo a entrada da sede. Manter, copiar do vizinho ou apagar apenas escondem o problema e comprometem a localização da unidade.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Duas propriedades vizinhas compartilham a mesma porteira na estrada vicinal, de onde partem dois caminhos internos em direções opostas: um leva à sede da primeira unidade, a cerca de oitocentos metros; o outro, à sede da segunda, ainda mais afastada. Para economizar o deslocamento sob sol forte, o recenseador cogita capturar uma única coordenada na porteira comum e usá-la nos dois questionários, já que o acesso a ambas começa no mesmo ponto da estrada.\n\nNesse caso, o recenseador deve:',
    correct: 'Capturar a coordenada no acesso de cada unidade, preferencialmente na entrada da respectiva sede, conferindo mapa e terreno.',
    distractors: [
      'Usar a coordenada da porteira comum nos dois registros, pois é o ponto de acesso compartilhado pelas unidades.',
      'Capturar a coordenada apenas da sede mais próxima e estimar a da outra pela distância percorrida no caminho.',
      'Registrar para as duas unidades o ponto automático que o DMC capturou na estrada, sem entrar nos caminhos internos.',
      'Usar a coordenada da sede da primeira unidade também na segunda, por serem propriedades vizinhas do mesmo trecho.',
    ],
    explanation: 'A coordenada deve representar o ponto de acesso do estabelecimento, capturada manualmente e conferida, preferencialmente na entrada da sede. A porteira comum é apenas o início compartilhado dos caminhos: usá-la nos dois registros colocaria duas unidades distintas no mesmo ponto e apagaria a localização real de cada sede. A pegadinha atrai pela economia de deslocamento e pelo argumento de que o acesso “começa” ali, mas acesso da unidade não é o entroncamento da estrada. Estimar a segunda coordenada, aceitar o ponto automático ou repetir o ponto da vizinha são variações do mesmo erro: registrar posição não conferida daquela unidade.',
  },

  // ---------------- CT14 — Estabelecimento recenseável e produção de subsistência ----------------
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Uma família cultiva mandioca, feijão e hortaliças num lote cedido por um parente, sem documento de posse e sem nunca vender a colheita: tudo o que se produz sustenta a alimentação da casa durante o ano. O recenseador hesita em abordar a unidade, pois o lote não pertence à família e não há renda monetária envolvida. Ao lado, uma propriedade titulada e bem maior mantém apenas gramado e árvores ornamentais.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Abordar a família e apurar a exploração pelos critérios de recenseabilidade, sem excluir a unidade por falta de título ou de venda.',
    distractors: [
      'Excluir a unidade, porque produção sem venda e sem título de terra não configura estabelecimento recenseável.',
      'Registrar a família como empregada do parente dono do lote, atribuindo a produção ao proprietário da terra.',
      'Abordar apenas a propriedade titulada vizinha, cuja área maior e documentação regular indicam exploração.',
      'Registrar a produção da família somente se ela passar a vender parte da colheita durante a coleta.',
    ],
    explanation: 'Estabelecimento recenseável é unidade de produção ou exploração agropecuária, florestal ou aquícola, para venda ou subsistência; tamanho, localização, forma jurídica e valor não definem sozinhos o enquadramento, e a terra não precisa ser própria para haver exploração conduzida pela família. A pegadinha empilha duas ausências — sem título e sem venda — para sugerir que falta “formalidade” à unidade, enquanto a vizinha titulada e ampla atrai pelo tamanho, embora só tenha paisagismo. Atribuir a produção ao dono do lote confunde proprietário com produtor, e condicionar o registro a uma venda futura inventa um requisito que o critério não exige.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Ao chegar a uma unidade indicada na lista prévia, o recenseador encontra o talhão principal em pousio, coberto de vegetação baixa, sem nenhuma cultura visível e com o galpão fechado. Um vizinho comenta que “ali não se planta mais nada”. O produtor, porém, relata que cultivou e colheu naquela área durante o ano de referência e que o pousio faz parte do manejo da rotação. O recenseador cogita encerrar o endereço como unidade sem produção, com base no que está vendo.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar a exploração pela abordagem e pelo questionário, considerando a atividade e a finalidade no período investigado, e não pela aparência atual do talhão.',
    distractors: [
      'Encerrar o endereço como sem produção, porque a ausência de cultura visível no dia da visita comprova a inatividade.',
      'Registrar a produção do ano anterior ao período de referência, quando o talhão estava efetivamente plantado.',
      'Aceitar a palavra do vizinho como confirmação suficiente e dispensar a entrevista com o produtor.',
      'Classificar a unidade como área de lazer, já que o pousio com vegetação baixa se assemelha a um quintal sem uso.',
    ],
    explanation: 'A classificação passa pela abordagem e pelo questionário, não pela aparência do momento da visita: coleta e referência são tempos diferentes, e uma área em pousio no dia da entrevista pode ter sido cultivada e colhida no período investigado. A pegadinha atrai porque o olho do recenseador e o comentário do vizinho convergem para “não há nada aqui”, mas nenhum dos dois substitui a apuração com o produtor sobre atividade e finalidade. Registrar produção de outro ano troca a referência, e chamar de lazer o que é manejo de rotação classifica pela paisagem. Apura-se primeiro; classifica-se depois, pelos critérios.',
  },
  {
    topicId: 'ibge-rec-ct-14', topicTitle: CT14,
    statement: 'Num quintal estreito de um bairro periférico, um morador mantém algumas caixas de abelhas entre o muro e uma fileira de bananeiras. O mel colhido abastece a casa e, nos meses de maior produção, o excedente é vendido a vizinhos e numa feira do bairro. Não há área plantada além das bananeiras, nem empregados, nem registro de empresa. Um colega afirma que aquilo é “passatempo de quintal” e não merece abordagem.\n\nConsiderando a situação descrita, conclui-se que o recenseador deve:',
    correct: 'Abordar o morador e apurar a atividade pelos critérios de recenseabilidade, pois tamanho, localização e forma jurídica não excluem a unidade por si sós.',
    distractors: [
      'Descartar o endereço, porque criação em quintal urbano, sem área plantada, é necessariamente lazer.',
      'Registrar a atividade apenas nos meses em que houve venda na feira, ignorando o consumo da família.',
      'Exigir o registro de empresa do morador antes de decidir se a unidade pode ser entrevistada.',
      'Somar a produção de mel à da unidade rural mais próxima, para não abrir registro de quintal.',
    ],
    explanation: 'O enquadramento depende de haver produção ou exploração com finalidade de venda ou subsistência, apurada na abordagem — e aqui coexistem consumo familiar e venda do excedente, combinação expressamente possível na mesma unidade. A pegadinha atrai pelo cenário miúdo: quintal urbano, poucas caixas, sem empregados nem empresa, tudo sugere passatempo, mas tamanho, localização e forma jurídica não definem sozinhos a recenseabilidade. Registrar só os meses de venda apaga a subsistência, exigir empresa cria requisito inexistente e somar a produção à unidade vizinha fabrica dado de outra exploração. Aborda-se e apura-se pelos critérios.',
  },

  // ---------------- CT15 — Atividades e unidades não recenseáveis ----------------
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Num mesmo endereço funcionam uma serraria que compra toras de terceiros e apenas as desdobra para venda, e, nos fundos do terreno, um plantio de árvores conduzido pelo mesmo dono para exploração florestal, com cortes programados. O proprietário apresenta o conjunto como “indústria madeireira” e pede que tudo seja registrado como uma só atividade industrial, fora do Censo Agro. O pátio está cheio de toras empilhadas e o plantio, bem cuidado.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Separar analiticamente as atividades: apurar a exploração florestal pelos critérios, sem tratar o desdobro de toras compradas como produção florestal.',
    distractors: [
      'Excluir todo o endereço, porque a atividade predominante no local é industrial e não agropecuária.',
      'Registrar a serraria inteira como exploração florestal, já que trabalha diretamente com madeira.',
      'Somar as toras compradas à produção do plantio próprio, pois ambas passam pelo mesmo pátio.',
      'Registrar apenas a serraria, por ser a atividade que gera a maior parte da renda do endereço.',
    ],
    explanation: 'Um mesmo endereço pode reunir exploração recenseável e atividade que não o é, e a conduta é separar analiticamente: o plantio conduzido para exploração florestal é apurado pelos critérios, enquanto comprar toras e desdobrá-las é transformação e comércio de produto de terceiros, não produção florestal no local. A pegadinha atrai pelo rótulo único de “indústria madeireira” e pelo pátio cheio de toras, que fazem tudo parecer uma coisa só — ou tudo fora, ou tudo dentro. Somar toras compradas à produção própria infla o dado, e escolher pela maior renda troca critério de exploração por critério de faturamento.',
  },
  {
    topicId: 'ibge-rec-ct-15', topicTitle: CT15,
    statement: 'Um haras oferece hospedagem e treinamento para cavalos de proprietários da cidade, cobrando mensalidade por animal alojado. No mesmo terreno, o dono também cria éguas próprias e vende os potros nascidos ali. Ao ser abordado, ele afirma que “cavalo de cliente não é dele” e sugere que, por isso, nada no endereço deveria entrar no censo. As baias estão quase todas ocupadas por animais de terceiros.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar a criação própria pelos critérios de recenseabilidade, distinguindo-a do serviço de hospedagem de animais de terceiros.',
    distractors: [
      'Excluir todo o endereço, porque a maioria dos animais presentes pertence a clientes do haras.',
      'Registrar todos os cavalos alojados como criação do dono do haras, pois estão sob seus cuidados.',
      'Registrar apenas a hospedagem, por ser a atividade que ocupa a maior parte das baias do local.',
      'Atribuir os potros próprios aos clientes mais antigos, equilibrando a contagem de animais do endereço.',
    ],
    explanation: 'A fronteira decisiva é entre produzir ou explorar e prestar serviço: hospedar e treinar cavalos de terceiros é serviço sobre animais alheios, enquanto criar éguas próprias e vender os potros é criação conduzida pelo dono, a ser apurada pelos critérios. A pegadinha atrai dos dois lados — a frase do proprietário sugere excluir tudo, e as baias cheias sugerem contar tudo como criação dele. Registrar a hospedagem como produção ou distribuir potros entre clientes inventa exploração onde há serviço. Separa-se cada atividade pelo que ela é, sem que uma apague ou contamine a outra.',
  },

  // ---------------- CT16 — Produtor sem área ----------------
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Um apicultor mantém suas caixas de abelhas espalhadas por matas de vários proprietários, com permissão verbal de cada um, sem manter área própria ou ocupada na data de referência. Ele colhe e vende o mel por conta própria e decide onde instalar e quando revisar cada caixa. Um dos donos de mata sugere que o registro seja feito em nome dele, “já que as abelhas estão na terra dele”, e outro recenseador cogita omitir o apicultor por falta de endereço de produção.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Apurar o apicultor como possível produtor sem área, registrando sua atividade conforme o questionário, sem atribuí-la aos donos das matas.',
    distractors: [
      'Registrar a produção em nome de cada dono de mata, proporcionalmente ao número de caixas em sua terra.',
      'Omitir o apicultor, porque sem área própria ou ocupada não há unidade que o censo possa investigar.',
      'Atribuir ao apicultor a soma das áreas das matas onde estão as caixas, criando sua área de produção.',
      'Abrir um registro para cada mata onde há caixas, multiplicando a unidade conforme os locais de instalação.',
    ],
    explanation: 'Produtor sem área desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência, e o questionário registra a atividade conforme o caso. Aqui quem conduz a exploração — instala, revisa, colhe e vende por conta própria — é o apicultor; os donos das matas apenas cedem o espaço, e a ausência de terra dele não significa ausência de produção censitária. A pegadinha atrai porque as caixas estão fisicamente nas terras alheias, sugerindo registrar neles ou fatiar a unidade por mata, o que duplicaria o produtor. Omitir por falta de endereço de produção e inventar uma área somada são os outros dois erros clássicos do tópico.',
  },
  {
    topicId: 'ibge-rec-ct-16', topicTitle: CT16,
    statement: 'Um trabalhador possui trator e implementos próprios e passa o ano prestando serviços de preparo de solo e plantio para fazendas da região, sempre nas terras e nas lavouras dos contratantes. Ele não mantém área própria ou ocupada nem conduz produção por conta própria, mas pede para ser registrado como produtor sem área, argumentando que “trabalha na agricultura o ano inteiro e não tem terra”. A agenda de serviços dele está cheia até o fim da safra.\n\nConsiderando a situação descrita, conclui-se que o recenseador deve:',
    correct: 'Apurar a atuação e não classificá-lo automaticamente como produtor sem área, pois prestar serviço a terceiros, sem produção própria, não basta para o enquadramento.',
    distractors: [
      'Registrá-lo como produtor sem área, porque trabalha o ano todo na agricultura sem possuir terra.',
      'Somar as áreas atendidas pelos serviços e registrá-las como área explorada por ele no período.',
      'Registrar cada fazenda atendida também em nome dele, já que o plantio foi executado com seu trator.',
      'Dispensar qualquer apuração, porque quem não tem terra está fora do alcance do Censo Agro.',
    ],
    explanation: 'Produtor sem área não é sinônimo de trabalhador rural sem terra: é preciso desenvolver atividade produtiva própria, sem manter área. Quem apenas presta serviço nas lavouras dos contratantes — ainda que com equipamento próprio e agenda cheia — não conduz exploração por conta própria, e classificá-lo automaticamente é o erro simétrico ao de exigir título de propriedade. A pegadinha atrai pela intensidade do trabalho agrícola e pelo pedido do próprio trabalhador, mas serviço a terceiros exige apuração e não se converte em produção dele. Somar áreas atendidas ou duplicar registros das fazendas inventa unidade e dado; dispensar a apuração sem verificar a atividade também está errado.',
  },

  // ---------------- CT17 — Situações especiais e formas de exploração ----------------
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Um laticínio industrial processa leite comprado de dezenas de fornecedores da região. Anexa à planta, a mesma empresa mantém uma fazenda leiteira própria, com rebanho e pastagens conduzidos por sua equipe, cuja produção abastece parte da indústria. O gerente sustenta que, sendo tudo uma empresa só e predominantemente industrial, nenhum registro cabe no Censo Agro. O curral da fazenda fica a poucos metros do galpão de processamento.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Apurar a exploração agropecuária existente conforme a regra da situação especial, sem excluir a fazenda pelo rótulo industrial nem contar o processamento como produção agropecuária.',
    distractors: [
      'Excluir todo o conjunto, porque a atividade predominante da empresa é industrial e absorve a fazenda anexa.',
      'Registrar a indústria inteira como estabelecimento agropecuário, incluindo o leite comprado dos fornecedores.',
      'Atribuir a produção da fazenda aos fornecedores externos, já que o leite é misturado no processamento.',
      'Registrar a fazenda somente se ela passar a vender leite para fora do grupo empresarial.',
    ],
    explanation: 'Indústria com atividade agropecuária é situação especial prevista: apura-se a exploração existente pela regra do caso, em vez de classificar pelo rótulo do conjunto. A fazenda com rebanho e pastagens próprios é exploração conduzida pela empresa e não desaparece porque ao lado há uma planta industrial; ao mesmo tempo, processar leite comprado de terceiros não vira produção agropecuária da empresa. A pegadinha atrai pela unidade empresarial e pela proximidade física, que sugerem um registro só — ou nenhum. Misturar o leite no tanque não transfere a produção entre fazenda e fornecedores, e vender para fora do grupo não é requisito para a exploração existir.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Numa comunidade rural, várias famílias conduzem coletivamente uma roça comum, decidindo juntas o plantio e repartindo a colheita. Além disso, cada família mantém seu quintal produtivo próprio, com criação e plantio conduzidos individualmente. A liderança local propõe um registro único para tudo — roça comum e quintais — “porque aqui tudo é comunitário”, enquanto um recenseador propõe fatiar também a roça comum em um registro por família participante.\n\nNesse caso, o recenseador deve:',
    correct: 'Apurar como a exploração se organiza e aplicar os critérios da exploração comunitária e das unidades familiares, sem unir nem fatiar os registros por presunção.',
    distractors: [
      'Unir roça comum e quintais num registro único, porque a organização comunitária absorve as produções familiares.',
      'Fatiar a roça comum em um registro por família, somando a cada um o quintal produtivo correspondente.',
      'Registrar apenas a roça comum, dispensando os quintais por serem produções pequenas de cada família.',
      'Registrar apenas os quintais familiares, dispensando a roça comum por não ter um produtor individual.',
    ],
    explanation: 'Exploração comunitária tem enquadramento próprio e não une automaticamente tudo o que existe na comunidade, assim como a existência de famílias participantes não autoriza fatiar a roça conduzida coletivamente em registros individuais. O que decide é a organização real da exploração: a roça comum é conduzida em conjunto, e cada quintal é conduzido pela sua família, de modo que os critérios devem ser aplicados a cada forma de exploração apurada. A pegadinha atrai pelas duas simplificações opostas — “tudo comunitário” ou “tudo por família” — e pelas dispensas por tamanho ou por falta de produtor individual, que gerariam omissão de produção existente.',
  },
  {
    topicId: 'ibge-rec-ct-17', topicTitle: CT17,
    statement: 'Uma unidade foi implantada no fim do ano de referência: cercas, galpão e sistema de irrigação estão prontos, mas nenhum plantio ou criação havia começado até a data de referência, e a primeira produção está prevista para o ano seguinte, quando a coleta já estará em andamento. O responsável pede que o recenseador lance a produção planejada como se já tivesse ocorrido, “para a unidade não entrar zerada no censo”. A estrutura impressiona pelo investimento feito.\n\nConsiderando a situação descrita, conclui-se que o recenseador deve:',
    correct: 'Tratar a unidade nova ou sem produção conforme o procedimento próprio da situação, sem inventar produção passada nem antecipar a produção futura.',
    distractors: [
      'Lançar a produção planejada no período de referência, pois o investimento já realizado comprova a exploração.',
      'Excluir qualquer registro da unidade, porque unidade sem produção no período não deve constar da coleta.',
      'Registrar a produção média das unidades vizinhas como estimativa do que a unidade produziria.',
      'Transferir o registro para o ano seguinte, quando a produção prevista finalmente acontecer.',
    ],
    explanation: 'Unidade nova ou sem produção é situação especial com tratamento próprio: apura-se o que existe e o que de fato ocorreu, sem inventar passado nem antecipar futuro. A estrutura pronta e o investimento feito atrai para lançar a produção planejada, mas plano não é fato do período de referência, e a coleta em curso não desloca as referências da investigação. Excluir sem registro apaga uma unidade cuja situação o procedimento manda tratar; estimar pela média dos vizinhos fabrica dado; transferir para o ano seguinte troca a referência. Registra-se a situação real, conforme a regra do caso e a orientação da supervisão.',
  },

  // ---------------- CT18 — Sigilo estatístico e proteção de dados ----------------
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Uma pesquisadora de uma universidade procura a equipe no posto censitário e pede os dados individualizados dos produtores de um setor — área, produção e localização de cada unidade — para um estudo acadêmico. Ela apresenta carta da instituição, garante que publicará apenas resultados anonimizados e argumenta que a finalidade científica deveria abrir exceção. O setor solicitado é justamente o que a equipe acabou de concluir.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Não fornecer os dados individualizados, pois o sigilo estatístico protege as respostas e a divulgação ocorre de forma agregada, sem identificar o produtor.',
    distractors: [
      'Fornecer os dados, porque a finalidade científica e a carta da universidade afastam o sigilo estatístico.',
      'Fornecer os dados mediante promessa escrita de anonimização posterior pela pesquisadora.',
      'Fornecer apenas área e produção, omitindo a localização, para que as unidades não sejam identificadas.',
      'Fornecer os dados dos maiores produtores, cuja produção já é conhecida na região.',
    ],
    explanation: 'As informações individualizadas coletadas são sigilosas e de finalidade estatística; a divulgação legítima é agregada, sem identificar o produtor, e nenhuma finalidade externa — ainda que científica e bem documentada — cria exceção na mão do recenseador. A pegadinha atrai pelo prestígio da instituição e pela promessa de anonimizar depois: o problema é que o dado sairia identificado, e promessa de terceiro não substitui a proteção devida. Retirar a localização ou entregar só os maiores também expõe respostas individuais de quem declarou sob garantia de sigilo. A via correta é recusar o microdado identificado e indicar os resultados agregados.',
  },
  {
    topicId: 'ibge-rec-ct-18', topicTitle: CT18,
    statement: 'Durante uma entrevista, um produtor reluta em declarar sua produção e pede para ver quanto o vizinho, entrevistado na véspera, declarou de área e de colheita, “para não declarar nem mais nem menos que ele”. O recenseador tem as respostas do vizinho no DMC e cogita mostrar apenas a tela de resumo, sem o nome, para destravar a entrevista e ganhar tempo. O produtor insiste que, sem essa comparação, prefere não responder aos itens de produção.\n\nNesse caso, o recenseador deve:',
    correct: 'Não mostrar nem revelar as respostas do vizinho, explicando que o sigilo protege todos os informantes, inclusive o próprio produtor.',
    distractors: [
      'Mostrar o resumo sem o nome, pois sem identificação aparente não há quebra de sigilo estatístico.',
      'Informar verbalmente apenas a área declarada pelo vizinho, sem exibir a tela do questionário.',
      'Dizer se a produção do vizinho é maior ou menor que a dele, sem revelar os valores exatos.',
      'Aceitar a condição e registrar a produção do produtor igual à declarada pelo vizinho.',
    ],
    explanation: 'Sigilo estatístico vale para cada informante: a resposta do vizinho não pode ser mostrada, contada ou insinuada a outro produtor, ainda que sem nome na tela — numa comunidade pequena, área e colheita identificam a unidade tanto quanto o nome. A pegadinha atrai porque a exibição parece um atalho inofensivo para destravar a entrevista e porque as alternativas oferecem graus de revelação, do resumo à simples comparação de maior ou menor; todos expõem o que foi declarado sob garantia de sigilo. Copiar o valor do vizinho, além de violar o sigilo, fabrica a resposta. O correto é explicar que a mesma proteção vale para ele e conduzir a entrevista sem a comparação.',
  },

  // ---------------- CT19 — Crítica e consistência do questionário ----------------
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Ao final de uma entrevista, o DMC aponta crítica de consistência entre o efetivo de animais declarado e a área de pastagem informada pelo produtor, que ainda está presente e acompanhando o preenchimento. O recenseador desconfia que houve um zero a mais ao digitar o número de cabeças e cogita corrigir o valor sozinho, sem incomodar o informante, para liberar o questionário antes do almoço. A correção imaginada faria a crítica desaparecer na hora.\n\nDe acordo com os procedimentos do Censo Agro, a conduta adequada é:',
    correct: 'Confirmar a divergência com o informante e corrigir apenas o que ele confirmar, seguindo a crítica do sistema e a orientação da supervisão.',
    distractors: [
      'Corrigir o valor por conta própria, removendo o zero excedente, já que o erro de digitação é evidente.',
      'Ajustar a área de pastagem para cima, até que ela se torne compatível com o efetivo declarado.',
      'Substituir o efetivo pela média dos rebanhos das unidades vizinhas já entrevistadas no setor.',
      'Ignorar a crítica e transmitir o questionário, pois a consistência será resolvida na apuração.',
    ],
    explanation: 'Crítica de consistência é o questionário conferindo a si mesmo, e o tratamento previsto é confirmar a divergência com o informante — que, neste caso, ainda está presente — sem estimar ou alterar respostas por conta própria. A pegadinha atrai porque o suposto zero a mais parece erro óbvio de digitação e a correção destravaria o DMC na hora, mas quem declara o efetivo é o produtor: pode ser a pastagem que está subdeclarada, ou o rebanho que é maior do que o recenseador imagina. Ajustar a pastagem, usar média de vizinhos ou ignorar a crítica são três formas de resolver a pendência inventando ou escondendo dado.',
  },
  {
    topicId: 'ibge-rec-ct-19', topicTitle: CT19,
    statement: 'Na revisão noturna dos questionários, o DMC aponta pendência num registro concluído pela manhã: um item de detalhamento ficou sem resposta porque o fluxo foi interrompido, e o informante viajou para outra cidade, sem previsão de retorno durante a coleta no setor. O recenseador tem fotos do local e anotações próprias sobre a atividade, e um colega sugere preencher o item com base nesse material para não deixar pendência aberta no sistema.\n\nConsiderando a situação descrita, conclui-se que o recenseador deve:',
    correct: 'Registrar a pendência e seguir a orientação do sistema e da supervisão para saná-la pelo procedimento, sem preencher o item por observação própria.',
    distractors: [
      'Preencher o item com base nas fotos e anotações, pois a observação direta substitui a resposta do informante.',
      'Copiar a resposta de uma unidade semelhante do setor, cujo detalhamento já foi concluído sem pendência.',
      'Apagar o questionário inteiro e recadastrar a unidade como não localizada, encerrando a pendência.',
      'Marcar o item como respondido com valor zero, apenas para o sistema liberar o registro.',
    ],
    explanation: 'Pendência se registra e se sana pelo procedimento, com orientação do sistema e da supervisão — inclusive decidindo se cabe retorno, contato ou outro tratamento previsto — e nunca se resolve inventando a resposta que falta. A pegadinha atrai porque as fotos e anotações parecem conhecimento suficiente do local e porque a ausência do informante torna a espera frustrante, mas observação do recenseador não é declaração do produtor, e o item pode envolver justamente o que a foto não mostra. Copiar unidade semelhante, apagar o questionário ou lançar zero são variações do mesmo gesto: fechar a pendência com dado fabricado, gerando ainda omissão ou duplicidade no recadastro.',
  },
];

const counters = new Map<string, number>();

export const IBGE_CES_TECNICOS_B: Question[] = SEEDS.map((seed, index) => {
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
