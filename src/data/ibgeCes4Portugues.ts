import type { Question } from '../types';
import { buildIbgeCes4Questions, type IbgeCes4Seed as Seed } from './ibgeCes4Seed';
import {
  LP1, LP2, LP3, LP4, LP5, LP6, LP7, LP8, LP9, LP10, LP11,
} from './ibgeSeedShared';

/**
 * Lote 4 autoral no padrão Cesgranrio — Língua Portuguesa do IBGE
 * Recenseador: 33 questões, concentradas onde o banco é raso de
 * verdade (LP1 compreensão tinha só 30 questões no treino, contra 350
 * de LP4 e 241 de LP7, inflados pelo banco genérico mapeado).
 * Texto-base curto de campo/manual → comando apontando trecho ou
 * sentido → 5 alternativas paralelas, com armadilhas de inferência
 * não sustentada, exagero e recorte tomado como ideia principal.
 */

const SEEDS: Seed[] = [
  // ---------------- LP1 — Compreensão de texto ----------------
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1, difficulty: 'facil',
    statement: 'Leia o trecho de uma orientação de campo: “Antes de iniciar as entrevistas, confira o mapa do setor e o descritivo. Se o limite não estiver claro no terreno, não avance para o trecho duvidoso: registre a divergência e comunique a supervisão, que orientará a cobertura.”\n\nDe acordo com o trecho, diante de um limite duvidoso no terreno, o recenseador deve:',
    correct: 'registrar a divergência e comunicar a supervisão, sem avançar para o trecho duvidoso.',
    distractors: [
      'avançar para o trecho duvidoso e registrar a divergência ao fim do dia.',
      'conferir apenas o mapa do setor e dispensar a leitura do descritivo.',
      'pedir a um morador que defina o limite e seguir a indicação dele.',
      'encerrar a cobertura do setor até que o mapa seja redesenhado.',
    ],
    explanation: 'A informação está explícita no trecho: limite não claro pede registro da divergência e comunicação à supervisão, sem avanço para o trecho duvidoso.\n\nA pegadinha é inverter a ordem — avançar primeiro e registrar depois — ou trocar a supervisão pela palavra do morador. Compreensão de texto começa por localizar quem deve agir, em que situação e qual procedimento foi indicado.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1, difficulty: 'dificil',
    statement: 'Leia o texto: “A lista prévia orienta o início da cobertura, mas não a encerra. Unidades novas surgem onde o registro administrativo não chegou, e endereços antigos desaparecem onde a paisagem mudou. É o percurso do setor, e não a lista, que revela o território como ele está.”\n\nDe acordo com o texto, conclui-se que:',
    correct: 'a lista prévia é ponto de partida da cobertura, e o percurso do setor é que confirma a situação real do território.',
    distractors: [
      'a lista prévia deve ser descartada, porque o registro administrativo nunca corresponde ao território.',
      'unidades novas só existem onde o registro administrativo falhou por erro da equipe anterior.',
      'o percurso do setor dispensa a lista prévia, que não tem utilidade alguma para a cobertura.',
      'endereços antigos desaparecem apenas quando a paisagem do setor sofre mudança visível.',
    ],
    explanation: 'A ideia central opõe ponto de partida e confirmação: a lista orienta o início, mas quem revela o território é o percurso.\n\nA pegadinha é o exagero — “descartar”, “nunca”, “dispensa”, “apenas” — que transforma uma relação de complementaridade em exclusão. Alternativa que absolutiza o que o texto relativiza não é sustentada por ele.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1, difficulty: 'dificil',
    statement: 'Leia os dois parágrafos: “O sigilo das respostas é a garantia que sustenta a franqueza de quem é entrevistado. Sem ele, o produtor mediria cada palavra, temendo que a declaração virasse cobrança ou fiscalização.\n\nPor isso, o resultado divulgado é sempre o retrato agregado do território. É essa agregação que permite planejar sem expor ninguém.”\n\nA relação entre os dois parágrafos é de:',
    correct: 'consequência: o segundo apresenta o efeito prático da garantia defendida no primeiro.',
    distractors: [
      'oposição: o segundo contradiz a defesa do sigilo feita no primeiro parágrafo.',
      'exemplificação: o segundo traz um caso concreto de produtor que mediu as palavras.',
      'repetição: o segundo apenas repete, com outras palavras, o conteúdo do primeiro.',
      'causa: o segundo explica o motivo pelo qual o produtor teme a fiscalização.',
    ],
    explanation: 'O “por isso” que abre o segundo parágrafo marca consequência: porque o sigilo sustenta a franqueza, o produto divulgado é agregado.\n\nA pegadinha é confundir relação entre parágrafos com o tema de cada um. Não há contradição nem exemplo concreto; há uma garantia e o efeito operacional dela.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1, difficulty: 'medio',
    statement: 'Leia o aviso afixado no posto censitário: “Equipes de campo: o retorno das unidades pendentes deve ser feito pela manhã, quando os produtores costumam estar na sede da propriedade. À tarde, priorize os ramais de acesso mais difícil, antes que a chuva feche os caminhos de terra.”\n\nA finalidade principal do aviso é:',
    correct: 'orientar a organização do trabalho de campo ao longo do dia.',
    distractors: [
      'informar que os produtores só podem ser entrevistados pela manhã.',
      'alertar que os ramais de terra serão fechados definitivamente pela chuva.',
      'convocar as equipes para uma reunião no posto censitário à tarde.',
      'proibir o retorno às unidades pendentes no período da tarde.',
    ],
    explanation: 'O aviso distribui tarefas pelos períodos do dia: pendências pela manhã, ramais difíceis à tarde. É orientação de organização do trabalho.\n\nA pegadinha é transformar recomendação em proibição ou em informação absoluta — “só podem”, “definitivamente”, “proibir” — que o texto não afirma.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1, difficulty: 'dificil',
    statement: 'Leia o texto: “Quando o recenseador chega a uma unidade, ele não encontra apenas uma produção: encontra uma história de decisões sobre terra, água e trabalho. Registrar essa produção com fidelidade, sem corrigir o que ouviu nem completar o que faltou, é o que transforma histórias particulares em retrato do país.”\n\nDe acordo com o texto, o registro fiel da produção é importante porque:',
    correct: 'é ele que permite compor, a partir das unidades particulares, o retrato agregado do país.',
    distractors: [
      'cada história particular deve ser divulgada para o país conhecer seus produtores.',
      'o recenseador deve corrigir as decisões do produtor sobre terra, água e trabalho.',
      'completar o que faltou na entrevista torna o retrato do país mais detalhado.',
      'a história da unidade vale mais que os dados de produção registrados no questionário.',
    ],
    explanation: 'O texto liga fidelidade do registro e retrato do país: sem corrigir nem completar o que foi ouvido, as histórias particulares compõem o agregado.\n\nA pegadinha é inverter o valor do texto — divulgar a história particular, corrigir o produtor, completar a entrevista — justamente o que a passagem condena.',
  },

  // ---------------- LP2 — Significação ----------------
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2, difficulty: 'medio',
    statement: 'Numa orientação de cobertura, lê-se: “O recenseador deve percorrer o setor até a margem do rio, que funciona como limite do recorte, e retornar pelo caminho de terra.” A palavra sublinhada no trecho original era <u>margem</u>, empregada em sentido espacial.\n\nNesse contexto, o antônimo mais adequado de “margem” é:',
    correct: 'centro',
    distractors: ['beira', 'borda', 'orla', 'extremidade'],
    explanation: 'Sinônimo e antônimo dependem do contexto: “margem” como beira do rio opõe-se a “centro”, o interior afastado da borda.\n\nA pegadinha é oferecer sinônimos — beira, borda, orla, extremidade — quando o comando pede antônimo. Ler o comando até o fim decide metade da questão de significação.',
  },
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2, difficulty: 'dificil',
    statement: 'Considere as frases: “O produtor guardou o dinheiro no banco da praça, enquanto esperava o ônibus” e “O banco onde a cooperativa mantém a conta fica na sede do município”. A palavra “banco” aparece nas duas frases com sentidos diferentes.\n\nNesse caso, “banco” é exemplo de:',
    correct: 'homônimo, mesma forma com sentidos distintos conforme o contexto.',
    distractors: [
      'sinônimo, porque os dois sentidos podem substituir um ao outro na frase.',
      'antônimo, porque os sentidos da palavra se opõem um ao outro.',
      'parônimo, porque as grafias são parecidas, mas não idênticas.',
      'hiperônimo, porque um sentido abrange o outro de forma mais geral.',
    ],
    explanation: 'Homônimos têm mesma forma, ou mesmo som, com sentidos distintos: assento de praça e instituição financeira não se substituem na frase.\n\nA pegadinha é confundir as relações de significação vizinhas — sinônimo aproxima, antônimo opõe, parônimo parece na grafia. Aqui, a forma é idêntica e o sentido muda com o contexto.',
  },
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2, difficulty: 'dificil',
    statement: 'Num relatório de campo, lê-se: “A equipe encontrou a estrada interrompida e precisou contornar o trecho alagado pelo caminho do alto.” A palavra <u>contornar</u> foi empregada no sentido de desviar de um obstáculo.\n\nNesse contexto, “contornar” pode ser substituída, sem alteração de sentido, por:',
    correct: 'rodear',
    distractors: ['atravessar', 'interromper', 'alagar', 'encurtar'],
    explanation: 'Sinônimo depende do contexto: contornar um trecho alagado é rodeá-lo, passar ao redor do obstáculo.\n\nA pegadinha é oferecer palavras do mesmo campo da cena — atravessar, interromper, alagar — que mudam o sentido da frase. Substituir e reler a frase inteira é o teste do sinônimo contextual.',
  },

  // ---------------- LP3 — Pontuação ----------------
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3, difficulty: 'medio',
    statement: 'Um recenseador redigiu o relatório do dia e ficou em dúvida sobre a pontuação de uma frase longa, cujo sujeito é extenso. Ele quer saber qual versão está pontuada conforme a norma culta.\n\nAssinale a frase pontuada corretamente:',
    correct: 'Os produtores do povoado mais distante do setor foram visitados pela manhã.',
    distractors: [
      'Os produtores do povoado mais distante do setor, foram visitados pela manhã.',
      'Os produtores, do povoado mais distante do setor foram visitados, pela manhã.',
      'Os produtores do povoado, mais distante do setor, foram visitados pela manhã.',
      'Os produtores do povoado mais distante, do setor foram visitados pela manhã.',
    ],
    explanation: 'Não se separa sujeito e verbo por vírgula, mesmo quando o sujeito é longo: “Os produtores do povoado mais distante do setor” é o sujeito inteiro de “foram visitados”.\n\nA pegadinha é a pausa da respiração virar vírgula. Pontuação marca estrutura sintática, não fôlego de leitura.',
  },
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3, difficulty: 'dificil',
    statement: 'Ao preparar o material da manhã, a recenseadora anotou no quadro a conferência que faria antes de sair do posto, usando dois-pontos para introduzir a enumeração dos itens.\n\nAssinale a frase em que os dois-pontos foram empregados corretamente:',
    correct: 'No DMC, confira: mapa do setor, lista de endereços e questionário.',
    distractors: [
      'No DMC confira mapa do setor: lista de endereços e questionário.',
      'No: DMC, confira mapa do setor, lista de endereços e questionário.',
      'No DMC, confira mapa: do setor, lista de endereços e questionário.',
      'No DMC, confira mapa do setor, lista de endereços: e questionário.',
    ],
    explanation: 'Dois-pontos introduzem enumeração, explicação ou citação, depois de uma estrutura completa que os anuncia: “confira: mapa, lista e questionário”.\n\nA pegadinha é deslocar os dois-pontos para dentro da enumeração ou antes do verbo, quebrando a relação entre o anúncio e a lista anunciada.',
  },
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3, difficulty: 'dificil',
    statement: 'Numa crônica sobre a coleta, o autor reproduz a conversa entre o recenseador e a produtora, marcando a fala de cada um no início da linha, como é próprio do diálogo em texto narrativo.\n\nAssinale a alternativa que pontua o diálogo corretamente:',
    correct: '— A senhora planta mandioca neste talhão? — perguntou o recenseador.',
    distractors: [
      'A senhora planta mandioca neste talhão? perguntou, o recenseador.',
      '— A senhora planta mandioca neste talhão — perguntou o recenseador?',
      'A senhora, planta mandioca neste talhão? — perguntou o recenseador.',
      '— A senhora planta mandioca, neste talhão? perguntou o recenseador —.',
    ],
    explanation: 'O travessão marca a fala no diálogo e também separa a fala da intervenção do narrador: “— ...? — perguntou o recenseador.”\n\nA pegadinha é deslocar o ponto de interrogação para o fim da frase inteira ou separar sujeito e verbo por vírgula dentro da fala.',
  },
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3, difficulty: 'dificil',
    statement: 'Um relatório de supervisão traz duas informações completas, mas relacionadas, sobre o mesmo setor, e o redator quer ligá-las num único período, com pausa maior que a da vírgula e menor que a do ponto final.\n\nAssinale a frase que emprega o ponto e vírgula corretamente:',
    correct: 'O setor norte foi concluído na segunda-feira; o setor sul, porém, aguarda o retorno das pendências.',
    distractors: [
      'O setor norte foi concluído; na segunda-feira o setor sul aguarda o retorno das pendências.',
      'O setor norte; foi concluído na segunda-feira o setor sul aguarda o retorno das pendências.',
      'O setor norte foi concluído na segunda-feira o setor sul; porém aguarda o retorno das pendências.',
      'O setor norte foi concluído na segunda-feira; e o setor sul porém aguarda; o retorno das pendências.',
    ],
    explanation: 'Ponto e vírgula separa orações completas e relacionadas dentro do mesmo período, com pausa intermediária entre vírgula e ponto final.\n\nA pegadinha é colocar o sinal no meio de uma oração, separando sujeito de verbo ou verbo de complemento, em vez de separar as duas informações completas.',
  },

  // ---------------- LP4 — Estrutura e sequência lógica ----------------
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4, difficulty: 'medio',
    statement: 'Um relatório de cobertura foi montado com frases fora de ordem, e a supervisão pediu que o texto fosse reorganizado antes do arquivamento:\nI. Por fim, a equipe retornou ao posto e transmitiu os questionários conferidos.\nII. Logo cedo, o grupo conferiu mapa, descritivo e lista de endereços do setor.\nIII. Em seguida, percorreu os ramais, entrevistando as unidades encontradas.\nIV. Antes de sair, porém, separou o material e carregou os aparelhos de coleta.\n\nA ordem lógica das frases no relatório é:',
    correct: 'IV, II, III e I',
    distractors: ['II, IV, III e I', 'IV, III, II e I', 'II, III, IV e I', 'I, IV, II e III'],
    explanation: 'Marcadores temporais e etapas do trabalho ordenam o relatório: separar material e carregar aparelhos, conferir os instrumentos, percorrer os ramais e, por fim, retornar e transmitir.\n\n— <b>Sequência:</b> IV (preparação) → II (conferência) → III (percurso) → I (retorno).\n\nA pegadinha é ignorar os conectivos “antes”, “logo cedo”, “em seguida” e “por fim”, que são as pistas de progressão do texto.',
  },

  // ---------------- LP5 — Ortografia oficial ----------------
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5, difficulty: 'facil',
    statement: 'Ao redigir o relatório, um recenseador ficou em dúvida entre duas palavras parecidas: uma significa o ato de descrever o setor, e a outra, a reserva e o cuidado ao tratar das informações dos produtores.\n\nAssinale a frase grafada corretamente:',
    correct: 'A descrição do setor foi feita com discrição pela equipe de campo.',
    distractors: [
      'A discrição do setor foi feita com descrição pela equipe de campo.',
      'A descrição do setor foi feita com descrição pela equipe de campo.',
      'A discrição do setor foi feita com discrição pela equipe de campo.',
      'A descrissão do setor foi feita com discressão pela equipe de campo.',
    ],
    explanation: '“Descrição” é o ato de descrever; “discrição” é reserva, cuidado no trato. A pronúncia parecida não decide a grafia: observe a família da palavra — descrever/descrição, discreto/discrição.\n\nA pegadinha é trocar as duas palavras de lugar, como se fossem variantes livres da mesma grafia.',
  },
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5, difficulty: 'dificil',
    statement: 'Numa ata do posto censitário, foram registradas três situações diferentes: a reunião da equipe, o trecho do mapa entregue a cada recenseador e a entrega de uma área a outro produtor.\n\nAssinale a frase que grafa corretamente as três palavras:',
    correct: 'Na sessão da manhã, cada equipe recebeu sua seção do mapa, sem cessão de área a terceiros.',
    distractors: [
      'Na seção da manhã, cada equipe recebeu sua sessão do mapa, sem cessão de área a terceiros.',
      'Na sessão da manhã, cada equipe recebeu sua seção do mapa, sem seção de área a terceiros.',
      'Na cessão da manhã, cada equipe recebeu sua seção do mapa, sem sessão de área a terceiros.',
      'Na sessão da manhã, cada equipe recebeu sua cessão do mapa, sem seção de área a terceiros.',
    ],
    explanation: 'Três palavras de som igual e grafias distintas:\n\n— <b>Sessão:</b> reunião, período de trabalho.\n— <b>Seção:</b> parte, trecho, repartição.\n— <b>Cessão:</b> ato de ceder, entregar.\n\nA pegadinha é tratar as três como uma só palavra com grafia variável. Em ortografia oficial, cada sentido tem sua forma.',
  },
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5, difficulty: 'dificil',
    statement: 'Um cartaz de boas-vindas aos novos recenseadores foi preparado para a parede do posto, e a equipe conferiu a grafia das palavras compostas e das formas com hífen antes de imprimir o material.\n\nAssinale a frase grafada conforme a ortografia oficial vigente:',
    correct: 'Sejam bem-vindos os recenseadores que farão o trabalho de campo neste município.',
    distractors: [
      'Sejam bem vindos os recenseadores que farão o trabalho de campo neste município.',
      'Sejam bemvindo os recenseadores que farão o trabalho de campo neste município.',
      'Sejam bem-vindo os recenseadores que farão o trabalho de campo neste município.',
      'Sejam benvindos os recenseadores que farão o trabalho de campo neste município.',
    ],
    explanation: '“Bem-vindo” grafa-se com hífen e concorda com o substantivo a que se refere: “bem-vindos os recenseadores”.\n\nA pegadinha junta ortografia e concordância: tirar o hífen, juntar as palavras ou manter o singular diante de sujeito plural são três erros diferentes disfarçados de um.',
  },

  // ---------------- LP6 — Acentuação gráfica ----------------
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6, difficulty: 'facil',
    statement: 'Num relatório sobre a base territorial, a palavra “geográfica” aparece várias vezes, sempre com acento agudo na sílaba “grá”. Um recenseador novo pergunta por que essa palavra é acentuada.\n\nA explicação correta é que “geográfica” é:',
    correct: 'proparoxítona, e todas as proparoxítonas são acentuadas.',
    distractors: [
      'oxítona terminada em “a”, como as palavras acentuadas dessa terminação.',
      'paroxítona terminada em ditongo, como as palavras acentuadas dessa terminação.',
      'palavra com hiato, acentuada para separar as vogais em sílabas diferentes.',
      'monossílabo tônico, acentuado para se distinguir da forma átona correspondente.',
    ],
    explanation: 'Classifique a sílaba tônica antes de escolher a regra: ge-o-<b>grá</b>-fi-ca tem a tônica na antepenúltima sílaba, é proparoxítona, e toda proparoxítona recebe acento.\n\nA pegadinha é decorar o acento sem classificar a palavra. Em acentuação, a posição da tônica decide a regra aplicável.',
  },
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6, difficulty: 'dificil',
    statement: 'Numa orientação sobre cuidados em campo, aparecem as palavras “saúde”, “saída” e “país”, todas acentuadas. Um recenseador observa que, nas três, a vogal acentuada forma sílaba sozinha, separada da vogal anterior.\n\nO acento nessas palavras se justifica porque há:',
    correct: 'hiato com “i” ou “u” tônicos, formando sílaba própria.',
    distractors: [
      'ditongo aberto, acentuado nas palavras oxítonas e monossílabas.',
      'proparoxítona, acentuada em todas as palavras dessa classificação.',
      'oxítona terminada em “a”, “e” ou “o”, acentuada nessas terminações.',
      'acento diferencial, usado para distinguir palavras de mesma grafia.',
    ],
    explanation: 'Em sa-<b>ú</b>-de, sa-<b>í</b>-da e pa-<b>ís</b>, o “u” e o “i” tônicos formam hiato, sílaba própria separada da vogal anterior, e por isso são acentuados.\n\nA pegadinha é confundir hiato com ditongo: no ditongo as vogais ficam na mesma sílaba; no hiato, separam-se — e é essa separação que o acento marca.',
  },
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6, difficulty: 'dificil',
    statement: 'Ao revisar um texto de divulgação, a equipe encontrou as palavras “ideia”, “assembleia” e “heroico” grafadas sem acento, e um colega cogitou acentuar as três, por lembrarem grafias antigas que ele aprendeu na escola.\n\nDe acordo com a ortografia oficial vigente, conclui-se que:',
    correct: 'as três palavras não recebem acento, pois o ditongo aberto “ei” e “oi” em paroxítonas perdeu o acento.',
    distractors: [
      'as três palavras devem ser acentuadas, porque ditongo aberto sempre recebe acento.',
      'apenas “ideia” deve ser acentuada, por ser a palavra mais frequente do texto.',
      'apenas “heroico” deve ser acentuada, por terminar em ditongo seguido de vogal.',
      'as três palavras admitem as duas grafias, com ou sem acento, na norma vigente.',
    ],
    explanation: 'Pelo acordo ortográfico vigente, paroxítonas com ditongo aberto “ei” e “oi” não são mais acentuadas: ideia, assembleia, heroico.\n\nA pegadinha é a memória da grafia antiga. Em prova de ortografia e acentuação, vale a norma vigente, não a que o candidato aprendeu anos atrás.',
  },
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6, difficulty: 'dificil',
    statement: 'Num relatório, lê-se: “Ontem, a equipe pôde concluir o setor norte; hoje, pode iniciar o setor sul.” As duas formas do verbo “poder” aparecem grafadas de maneiras diferentes, uma com acento circunflexo e outra sem acento.\n\nNesse caso, o acento em “pôde” serve para:',
    correct: 'distinguir o pretérito “pôde” do presente “pode”, como acento diferencial ainda vigente.',
    distractors: [
      'marcar a palavra como proparoxítona, acentuada em todos os casos.',
      'indicar hiato com vogal tônica formando sílaba própria na palavra.',
      'assinalar oxítona terminada em “e”, acentuada nessa terminação.',
      'enfatizar a palavra no relatório, por ser a informação mais importante.',
    ],
    explanation: '“Pôde”, com circunflexo, é pretérito; “pode”, sem acento, é presente. É um dos acentos diferenciais que a ortografia vigente manteve.\n\nA pegadinha é tratar o acento como enfeite ou ênfase. Aqui ele carrega informação gramatical: sem ele, o tempo do verbo muda.',
  },
  // ---------------- LP7 — Classes de palavras ----------------
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7, difficulty: 'dificil',
    statement: 'Considere a frase: “O recenseador conferiu cuidadosamente o mapa antes de sair do posto.” A palavra <u>cuidadosamente</u> modifica o verbo “conferiu”, indicando o modo como a conferência foi feita.\n\nNesse caso, “cuidadosamente” funciona como:',
    correct: 'advérbio de modo',
    distractors: [
      'adjetivo, porque caracteriza o recenseador da frase.',
      'substantivo, porque nomeia uma qualidade do trabalho.',
      'preposição, porque liga o verbo ao complemento da frase.',
      'conjunção, porque conecta duas orações do período.',
    ],
    explanation: 'Classe de palavra se reconhece pela função no enunciado: “cuidadosamente” modifica o verbo e indica modo, logo é advérbio de modo.\n\nA pegadinha é classificar pela aparência ou pelo sentido isolado. Se modificasse um substantivo, seria adjetivo; modificando o verbo, é advérbio — a função decide, não a palavra sozinha.',
  },

  // ---------------- LP8 — Concordância ----------------
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8, difficulty: 'medio',
    statement: 'Ao descrever um setor, um recenseador escreveu no relatório uma frase sobre os endereços pendentes e o tempo decorrido desde a última visita ao ramal mais distante.\n\nAssinale a frase em que a concordância verbal está correta:',
    correct: 'Há endereços pendentes no setor e faz dois dias que a equipe não volta ao ramal.',
    distractors: [
      'Hão endereços pendentes no setor e fazem dois dias que a equipe não volta ao ramal.',
      'Há endereços pendentes no setor e fazem dois dias que a equipe não volta ao ramal.',
      'Hão endereços pendentes no setor e faz dois dias que a equipe não volta ao ramal.',
      'Há endereços pendente no setor e faz dois dia que a equipe não volta ao ramal.',
    ],
    explanation: '“Haver” com sentido de existir e “fazer” indicando tempo são impessoais e ficam na terceira pessoa do singular: há endereços, faz dois dias.\n\nA pegadinha é concordar o verbo com o substantivo que vem depois, como se “endereços” e “dias” fossem sujeitos. Em verbo impessoal, não há sujeito com quem concordar.',
  },
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8, difficulty: 'dificil',
    statement: 'Numa reunião no posto, foi registrada a decisão sobre o trabalho do dia seguinte, com dois responsáveis pela conferência dos registros antes da transmissão dos questionários.\n\nAssinale a frase em que a concordância verbal está correta:',
    correct: 'O supervisor e o recenseador conferiram os registros antes da transmissão.',
    distractors: [
      'O supervisor e o recenseador conferiu os registros antes da transmissão.',
      'O supervisor e o recenseador conferia os registros antes da transmissão.',
      'O supervisor e o recenseador conferiu os registro antes da transmissão.',
      'O supervisor e o recenseador conferiram os registro antes da transmissão.',
    ],
    explanation: 'Sujeito composto anteposto ao verbo leva o verbo ao plural: “o supervisor e o recenseador conferiram”. E o objeto também concorda: “os registros”.\n\nA pegadinha é concordar o verbo apenas com o núcleo mais próximo ou esquecer a concordância nominal do objeto. Concordância se confere na frase inteira.',
  },
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8, difficulty: 'dificil',
    statement: 'Num levantamento interno, constatou-se a posição dos produtores de um povoado diante da proposta de reunir as entrevistas num único dia de mutirão no salão comunitário.\n\nAssinale a frase em que a concordância está correta:',
    correct: 'A maioria dos produtores aceitou a proposta do mutirão.',
    distractors: [
      'A maioria dos produtores aceitaram a proposta do mutirão.',
      'A maioria dos produtor aceitou a proposta do mutirão.',
      'As maioria dos produtores aceitou a proposta do mutirão.',
      'A maioria dos produtores aceitaste a proposta do mutirão.',
    ],
    explanation: 'Em expressão partitiva como “a maioria dos produtores”, o verbo concorda preferencialmente com o núcleo no singular, “a maioria”: aceitou.\n\nA pegadinha é atrair o verbo para o plural de “produtores”, que é adjunto do núcleo, não o núcleo do sujeito. Identificar o núcleo decide a concordância.',
  },

  // ---------------- LP9 — Regência ----------------
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9, difficulty: 'medio',
    statement: 'Ao registrar a conduta da equipe diante das orientações recebidas no treinamento, um supervisor redigiu a frase do relatório escolhendo a regência formal do verbo “obedecer”.\n\nAssinale a frase em que a regência verbal está correta:',
    correct: 'O recenseador obedeceu às orientações do manual durante a coleta.',
    distractors: [
      'O recenseador obedeceu as orientações do manual durante a coleta.',
      'O recenseador obedeceu nas orientações do manual durante a coleta.',
      'O recenseador obedeceu com as orientações do manual durante a coleta.',
      'O recenseador obedeceu para as orientações do manual durante a coleta.',
    ],
    explanation: '“Obedecer” é verbo transitivo indireto e pede a preposição “a”: obedecer às orientações, com crase pela junção de “a” + “as”.\n\nA pegadinha é tratar o verbo como transitivo direto, sem preposição, por analogia com “seguir as orientações”. Regência é propriedade de cada verbo e ainda decide a ocorrência da crase.',
  },
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9, difficulty: 'dificil',
    statement: 'O verbo “assistir” muda de regência conforme o sentido: presenciar um acontecimento ou prestar ajuda a alguém. Um relatório de campo usou o verbo nos dois sentidos na mesma frase.\n\nAssinale a frase em que a regência de “assistir” está correta nos dois usos:',
    correct: 'A equipe assistiu à reunião da manhã e assistiu os produtores que chegaram ao posto.',
    distractors: [
      'A equipe assistiu a reunião da manhã e assistiu aos produtores que chegaram ao posto.',
      'A equipe assistiu na reunião da manhã e assistiu com os produtores que chegaram ao posto.',
      'A equipe assistiu à reunião da manhã e assistiu aos produtores que chegaram ao posto.',
      'A equipe assistiu a reunião da manhã e assistiu os produtores que chegaram ao posto.',
    ],
    explanation: 'Assistir no sentido de presenciar é transitivo indireto: assistir à reunião. No sentido de ajudar, é transitivo direto: assistir os produtores.\n\nA pegadinha é aplicar a mesma regência aos dois sentidos. Regência pode alterar o sentido do verbo — e é o sentido que escolhe a preposição.',
  },
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9, difficulty: 'dificil',
    statement: 'Ao comparar duas rotas possíveis para o dia seguinte, o supervisor registrou a preferência da equipe pela estrada principal, usando a construção formal do verbo “preferir”.\n\nAssinale a frase em que a regência verbal está correta:',
    correct: 'A equipe preferiu a estrada principal ao ramal de terra.',
    distractors: [
      'A equipe preferiu a estrada principal do que o ramal de terra.',
      'A equipe preferiu mais a estrada principal que o ramal de terra.',
      'A equipe preferiu a estrada principal sobre o ramal de terra.',
      'A equipe preferiu pela estrada principal em vez do ramal de terra.',
    ],
    explanation: '“Preferir” constrói-se com objeto direto e objeto indireto com “a”: preferir uma coisa a outra, sem “mais” nem “do que”, porque a ideia de comparação já está no verbo.\n\nA pegadinha é reforçar a comparação com “mais... do que”, construção comum na fala, mas fora da regência formal cobrada em prova.',
  },

  // ---------------- LP10 — Verbos e vozes verbais ----------------
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10, difficulty: 'facil',
    statement: 'Num relatório de atualização, lê-se a frase: “A equipe atualizou a lista de endereços do setor durante a semana de cobertura.” Nela, o sujeito pratica a ação expressa pelo verbo, e a lista de endereços recebe essa ação.\n\nA frase correspondente na voz passiva analítica, mantidos os mesmos termos, é:',
    correct: 'A lista de endereços do setor foi atualizada pela equipe.',
    distractors: [
      'A lista de endereços do setor atualizou a equipe.',
      'Atualizou-se a lista de endereços do setor pela equipe.',
      'A equipe foi atualizada pela lista de endereços do setor.',
      'A lista de endereços do setor atualizava a equipe.',
    ],
    explanation: 'Na passiva analítica, o objeto da ativa vira sujeito paciente e o verbo vai para a forma “ser + particípio”: “a lista foi atualizada pela equipe”.\n\nA pegadinha é inverter agente e paciente ou trocar a passiva analítica pela sintética, com “se”. Na passiva, o sujeito recebe a ação; não confunda sujeito paciente com objeto.',
  },
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10, difficulty: 'dificil',
    statement: 'Considere a frase afixada no quadro do posto: “Confiram o mapa e o descritivo antes de sair para o setor.” O verbo está empregado para dar uma ordem ou orientação direta às equipes.\n\nNesse caso, o verbo “confiram” está no modo:',
    correct: 'imperativo, usado para ordem, pedido ou orientação.',
    distractors: [
      'indicativo, usado para afirmar um fato como certo e real.',
      'subjuntivo, usado para hipótese, dúvida ou desejo.',
      'infinitivo, forma nominal que nomeia a ação sem flexioná-la.',
      'gerúndio, forma nominal que indica ação em andamento.',
    ],
    explanation: 'Ordem, pedido e orientação direta caracterizam o modo imperativo: “confiram o mapa antes de sair”.\n\nA pegadinha é confundir modo com tempo ou com forma nominal. Indicativo afirma, subjuntivo supõe, imperativo manda — a intenção da frase decide o modo.',
  },
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10, difficulty: 'dificil',
    statement: 'Ao relatar o transporte do material, um recenseador usou o verbo “caber” no pretérito perfeito, para dizer que todo o equipamento entrou no veículo da equipe sem precisar de uma segunda viagem.\n\nAssinale a frase em que a forma verbal está correta:',
    correct: 'Todo o equipamento coube no veículo da equipe.',
    distractors: [
      'Todo o equipamento cabeu no veículo da equipe.',
      'Todo o equipamento cabia ontem no veículo da equipe, numa única viagem.',
      'Todo o equipamento caberá ontem no veículo da equipe.',
      'Todo o equipamento cabendo no veículo da equipe.',
    ],
    explanation: '“Caber” é verbo irregular: no pretérito perfeito, a forma é “coube”, e não “cabeu”, que seguiria o modelo regular.\n\nA pegadinha é regularizar o irregular por analogia. Verbos como caber, saber e trazer mudam o radical no pretérito, e a prova cobra exatamente essas formas.',
  },

  // ---------------- LP11 — Emprego dos pronomes ----------------
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11, difficulty: 'medio',
    statement: 'Considere a frase: “O recenseador entregou o comprovante ao produtor e explicou-lhe como os dados seriam divulgados.” O pronome “lhe” retoma um dos termos mencionados na primeira parte da frase.\n\nNesse caso, o pronome “lhe” refere-se:',
    correct: 'ao produtor, como objeto indireto de “explicou”.',
    distractors: [
      'ao comprovante, como objeto direto de “entregou”.',
      'ao recenseador, como sujeito da oração em que aparece.',
      'aos dados divulgados, como objeto direto no plural.',
      'ao comprovante e ao produtor, como objeto composto da frase.',
    ],
    explanation: '“Explicar” constrói-se com objeto direto — explicar alguma coisa — e objeto indireto — explicar a alguém. Em “explicou-lhe”, o “lhe” retoma “ao produtor”, a pessoa a quem a explicação foi dada.\n\nA pegadinha é confundir o referente do pronome com o objeto direto da oração anterior. Conferir o referente do pronome oblíquo desfaz a ambiguidade e garante a coesão.',
  },
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11, difficulty: 'dificil',
    statement: 'Um relatório descreve assim uma unidade: “Visitamos um estabelecimento cujas instalações ficam à margem da estrada.” O pronome relativo empregado estabelece relação de posse entre o estabelecimento e as instalações.\n\nNesse caso, a forma “cujas” está correta porque:',
    correct: 'concorda com “instalações”, o substantivo possuído que vem depois dela.',
    distractors: [
      'concorda com “estabelecimento”, o substantivo possuidor que vem antes dela.',
      'é invariável e pode ser substituída por “que as” sem prejuízo da frase.',
      'retoma o verbo “visitamos”, indicando a circunstância da visita realizada.',
      'funciona como artigo definido diante do substantivo “instalações”.',
    ],
    explanation: 'O relativo “cujo” indica posse e concorda com o substantivo possuído, o que vem depois: “cujas instalações”, feminino plural como “instalações”.\n\nA pegadinha é fazê-lo concordar com o possuidor, “estabelecimento”, ou substituí-lo por “que as”, construção fora da norma. Pronome relativo é elemento de coesão: confira sempre o referente.',
  },
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11, difficulty: 'dificil',
    statement: 'Ao encerrar a entrevista, a recenseadora disse ao produtor: “Agradecemos a colaboração e entregamos-lhe o comprovante da visita.” A colocação do pronome oblíquo depois do verbo segue a norma formal da língua.\n\nNesse caso, a colocação pronominal empregada é a:',
    correct: 'ênclise, com o pronome depois do verbo, ligado por hífen.',
    distractors: [
      'próclise, com o pronome antes do verbo, atraído por palavra negativa.',
      'mesóclise, com o pronome no meio do verbo, entre radical e desinência.',
      'ênclise, com o pronome antes do verbo, separado por vírgula.',
      'próclise, com o pronome depois do verbo, ligado por hífen.',
    ],
    explanation: 'Pronome depois do verbo, ligado por hífen, é ênclise: “entregamos-lhe”. Próclise coloca o pronome antes; mesóclise, no meio de forma verbal do futuro.\n\nA pegadinha é trocar os nomes das colocações vizinhas. Posição do pronome em relação ao verbo é o critério: antes, próclise; depois, ênclise; no meio, mesóclise.',
  },
];

export const IBGE_CES4_PORTUGUES: Question[] = buildIbgeCes4Questions(SEEDS, {
  idPrefix: 'ibge-ces4-lp',
  subjectId: 'portugues',
  correctOffset: 4,
});
