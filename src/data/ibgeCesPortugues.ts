import { Question } from '../types';

/**
 * Questões difíceis autorais de Língua Portuguesa, padrão Cesgranrio,
 * para o IBGE Recenseador (LP1–LP11): contextualização em texto curto
 * autoral de campo/manual/aviso, comando separado, alternativas
 * paralelas e próximas e apenas um gabarito defensável.
 * A posição do gabarito rotaciona (index % 5).
 */

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const LP1 = 'Compreensão de texto';
const LP2 = 'Significação: sinônimos, antônimos e homônimos';
const LP3 = 'Pontuação';
const LP4 = 'Estrutura e sequência lógica de frases e parágrafos';
const LP5 = 'Ortografia oficial';
const LP6 = 'Acentuação gráfica';
const LP7 = 'Classes de palavras';
const LP8 = 'Concordância nominal e verbal';
const LP9 = 'Regência nominal e verbal';
const LP10 = 'Verbos regulares e irregulares; vozes verbais';
const LP11 = 'Emprego dos pronomes';

const SEEDS: Seed[] = [
  // ---------------- LP1 Compreensão de texto ----------------
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: 'No fim do dia, a recenseadora transmitiu os questionários concluídos e conferiu o relatório do aparelho. Alguns registros, embora já transmitidos, permaneceram sinalizados com pendência de crítica, porque a área declarada para uma cultura não combinava com a área total do estabelecimento. Outros questionários nem chegaram a ser transmitidos, pois a bateria se esgotou durante o retorno ao posto. Na manhã seguinte, ela retomou primeiro os registros sinalizados, antes de sair para novas visitas.\n\nDe acordo com o texto, conclui-se que:',
    correct: 'a sinalização de pendência não decorreu da falta de transmissão, mas de uma inconsistência interna dos dados já enviados.',
    distractors: [
      'todos os questionários do dia ficaram sem transmissão por causa do esgotamento da bateria do aparelho.',
      'a inconsistência entre as áreas impediu a transmissão dos questionários sinalizados no fim do dia.',
      'a recenseadora priorizou as novas visitas e deixou os registros sinalizados para depois da coleta do dia seguinte.',
      'a bateria do aparelho se esgotou porque os registros sinalizados exigiram nova conferência no retorno ao posto.',
    ],
    explanation: 'O texto separa dois grupos: registros transmitidos, mas sinalizados por inconsistência entre a área da cultura e a área total, e registros não transmitidos por falta de bateria. Logo, pendência de crítica não é sinônimo de não transmissão. O distrator mais atraente inverte essa relação, afirmando que a inconsistência impediu o envio, quando o enunciado diz expressamente “embora já transmitidos”. O exagero “todos” também é refutado, pois só alguns registros ficaram sem transmissão, e a prioridade da manhã seguinte foi justamente retomar os sinalizados.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: 'Durante a coleta, a equipe encontrou um morador que não possuía terra própria, mas coletava babaçu em áreas de uso comum e vendia parte da produção a atravessadores da região. O recenseador hesitou em abrir o questionário, por entender que apenas proprietários rurais deveriam ser entrevistados. A supervisora orientou que a atividade fosse registrada e que as perguntas seguissem o roteiro previsto para aquela situação. Ela lembrou, ainda, que a decisão não dependia da aparência da moradia nem do tamanho da renda obtida com a coleta.\n\nSegundo o texto, a orientação da supervisora fundamenta-se na ideia de que:',
    correct: 'a ausência de terra própria não elimina, por si só, a existência de uma atividade produtiva a ser registrada.',
    distractors: [
      'somente quem vende a produção a atravessadores deve ter a atividade registrada pela equipe de coleta.',
      'a moradia simples e a renda reduzida são os critérios que definem se o morador será entrevistado.',
      'o recenseador deve abrir o questionário apenas depois de confirmar que o morador é proprietário rural.',
      'toda coleta em área de uso comum dispensa o roteiro de perguntas previsto para a situação encontrada.',
    ],
    explanation: 'A hesitação do recenseador nasceu da suposição de que só proprietários seriam entrevistados; a supervisora corrige esse pressuposto ao mandar registrar a atividade de quem coleta babaçu sem terra própria. Portanto, não ter área não apaga a produção. Os distratores tomam detalhes do texto como critério geral: vender a atravessadores é apenas a situação descrita, não uma condição universal, e moradia ou renda são explicitamente afastadas como critérios. Também não há dispensa do roteiro; ao contrário, ele deve ser seguido.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: 'Em várias casas do assentamento, os moradores saíam para a roça antes das sete horas e só retornavam no fim da tarde. Para não desperdiçar deslocamentos, a equipe passou a concentrar as visitas a essas residências no período do almoço, quando parte das famílias fazia uma pausa. Mesmo assim, em alguns dias, ninguém era encontrado, pois o trabalho no campo se prolongava conforme o tempo e a tarefa. Nesses casos, o retorno era reagendado, sem que a ausência fosse tratada como recusa.\n\nA ideia central do texto é que:',
    correct: 'o ajuste dos horários de visita à rotina dos moradores reduz deslocamentos inúteis, sem eliminar a possibilidade de ausência.',
    distractors: [
      'as visitas no horário do almoço garantem que todas as famílias do assentamento sejam encontradas em casa.',
      'a ausência dos moradores no fim da tarde deve ser registrada como recusa sempre que o trabalho se prolongar.',
      'os moradores do assentamento trabalham na roça apenas pela manhã e retornam, sem exceção, para o almoço.',
      'a equipe abandonou as visitas às residências do assentamento depois de não encontrar ninguém em alguns dias.',
    ],
    explanation: 'O texto apresenta uma estratégia — visitar no almoço para acompanhar a rotina — e seu limite: mesmo assim, às vezes ninguém era encontrado e o retorno era reagendado. A ideia central une esses dois polos, sem transformar a estratégia em garantia. O distrator mais atraente exagera com “garantem” e “todas”, contrariando o “em alguns dias, ninguém era encontrado”. Também é falsa a conversão da ausência em recusa, negada expressamente, e nada indica abandono das visitas ou retorno sem exceção para o almoço.',
  },

  // ---------------- LP2 Significação ----------------
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: 'Ao fechar o questionário, o aparelho apresentou uma crítica: a quantidade de animais declarada era incompatível com a área de pastagem informada minutos antes. O recenseador voltou à pergunta, leu os valores em voz alta e pediu ao produtor que confirmasse os números. Somente depois da confirmação, o registro foi liberado para transmissão. A supervisora explicou que aquele aviso não era uma punição, mas um mecanismo de conferência.\n\nNo trecho, a palavra “crítica” pode ser substituída, sem alteração de sentido, por:',
    correct: 'verificação de consistência.',
    distractors: [
      'repreensão ao recenseador.',
      'avaliação negativa do produtor.',
      'análise literária dos dados.',
      'censura às respostas prestadas.',
    ],
    explanation: 'No contexto, “crítica” nomeia o aviso automático que confronta valores incompatíveis — animais declarados e área de pastagem — e exige confirmação antes da transmissão; é, portanto, verificação de consistência. O distrator mais atraente, “repreensão”, importa o sentido comum de crítica como censura ou bronca, mas o próprio texto o afasta ao dizer que o aviso “não era uma punição”. Também não há juízo sobre o produtor nem análise literária: o objeto da crítica é a coerência interna dos dados registrados.',
  },
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: 'O descritivo do setor advertia que o acesso à última comunidade era precário durante todo o período chuvoso. Em alguns trechos, a estrada de terra se transformava em lamaçal, e a passagem de veículos dependia de ajuda de moradores com trator. Por isso, a equipe programou as visitas para as primeiras horas da manhã, quando o solo ainda estava mais firme. Ainda assim, o supervisor recomendou que ninguém tentasse atravessar o córrego em caso de subida rápida da água.\n\nNo contexto, o vocábulo “precário” significa:',
    correct: 'deficiente, em más condições de uso.',
    distractors: [
      'proibido, vedado à passagem de veículos.',
      'temporário, válido por poucos dias.',
      'estreito, com largura reduzida.',
      'distante, afastado do posto de coleta.',
    ],
    explanation: 'O acesso é chamado de precário porque a estrada vira lamaçal, exige ajuda de trator e impõe cuidados com o córrego: trata-se de más condições de uso. O distrator mais atraente, “temporário”, confunde precário com provisório, sentido que a palavra não tem aqui, embora a situação se agrave no período chuvoso. Também não há proibição de passagem — a equipe programa visitas — nem informação de que o problema seja a largura da via ou a distância do posto; o foco é a deficiência das condições de tráfego.',
  },

  // ---------------- LP3 Pontuação ----------------
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: 'Antes de iniciar as entrevistas no povoado, a supervisora dirigiu-se diretamente aos moradores reunidos na associação. Ela queria apresentar a equipe, explicar a finalidade da visita e pedir a colaboração de todos. O aviso foi afixado no mural logo depois da reunião. Para registrar a fala, um recenseador anotou a frase em seu caderno de campo.\n\nAssinale a alternativa em que a pontuação está inteiramente correta.',
    correct: 'Moradores, a equipe do censo visitará as casas do povoado a partir de amanhã.',
    distractors: [
      'Moradores a equipe do censo, visitará as casas do povoado a partir de amanhã.',
      'Moradores, a equipe do censo, visitará as casas do povoado a partir de amanhã.',
      'Moradores a equipe, do censo visitará as casas do povoado, a partir de amanhã.',
      'Moradores a equipe do censo visitará, as casas do povoado a partir de amanhã.',
    ],
    explanation: '“Moradores” é vocativo, isto é, o chamamento de quem é interpelado, e deve ser isolado por vírgula do restante da frase: “Moradores, a equipe... visitará...”. O distrator mais atraente acrescenta uma segunda vírgula depois de “censo”, como se houvesse um termo intercalado, mas isso separa o sujeito “a equipe do censo” do verbo “visitará”, separação vedada pela norma. As demais alternativas omitem a vírgula do vocativo ou a deslocam para dentro de expressões, rompendo a estrutura sujeito–verbo–complemento.',
  },
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: 'Um comunicado do posto informava o cronograma da semana para os estabelecimentos situados além do rio. Na primeira versão, lia-se: “Os estabelecimentos que ficam além do rio serão visitados na quinta-feira.” Na segunda, lia-se: “Os estabelecimentos, que ficam além do rio, serão visitados na quinta-feira.” A supervisora pediu que a equipe observasse a diferença de sentido entre as duas redações antes de afixar o aviso. Ninguém deveria alterar a pontuação sem compreender o efeito produzido.\n\nA diferença de sentido entre as duas versões é que, na segunda:',
    correct: 'entende-se que todos os estabelecimentos ficam além do rio, e a informação sobre a localização é apenas explicativa.',
    distractors: [
      'entende-se que apenas alguns estabelecimentos ficam além do rio, e somente esses serão visitados na quinta-feira.',
      'a visita de quinta-feira passa a valer para os estabelecimentos de aquém do rio, e não para os demais.',
      'a informação sobre a localização se torna indispensável para identificar quais estabelecimentos serão visitados.',
      'o cronograma deixa de ser uma informação e passa a ser uma ordem dirigida aos proprietários dos estabelecimentos.',
    ],
    explanation: 'Sem vírgulas, a oração “que ficam além do rio” é restritiva: ela seleciona, entre os estabelecimentos, apenas os de além do rio. Com vírgulas, a oração é explicativa: pressupõe que todos os estabelecimentos já identificados ficam além do rio e apenas acrescenta essa informação. O distrator mais atraente atribui à segunda versão justamente o sentido da primeira, invertendo a função das vírgulas. Não há mudança de destinatário nem de natureza do comunicado; o que muda é o alcance da referência a “os estabelecimentos”.',
  },

  // ---------------- LP4 Estrutura e sequência lógica ----------------
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: 'À medida que a coleta avançava pelos setores mais afastados, crescia o número de endereços que precisavam ser confirmados em campo. A lista prévia, elaborada a partir de registros antigos, nem sempre correspondia às construções encontradas. Alguns estabelecimentos haviam sido desativados, enquanto outros, recém-criados, ainda não constavam do cadastro. Por isso, a conferência no terreno se tornou parte indispensável do trabalho diário.\n\nA relação estabelecida pelo conectivo “À medida que”, no início do texto, é de:',
    correct: 'proporcionalidade, pois o aumento das confirmações acompanha o avanço da coleta.',
    distractors: [
      'causa, pois o avanço da coleta é apresentado como motivo único das divergências do cadastro.',
      'concessão, pois as confirmações aumentaram apesar de a coleta avançar pelos setores afastados.',
      'finalidade, pois a coleta avançou com o objetivo de aumentar o número de confirmações em campo.',
      'conclusão, pois o aumento das confirmações é a consequência lógica deduzida do avanço da coleta.',
    ],
    explanation: '“À medida que” introduz relação de proporcionalidade: duas grandezas variam juntas — quanto mais a coleta avança, mais endereços precisam de confirmação. O distrator mais atraente é o de causa, pela confusão frequente com “na medida em que”, que sim pode indicar causa; aqui, porém, não se afirma que avançar cause divergências, e sim que os dois processos crescem simultaneamente. Não há concessão, porque nada contraria uma expectativa, nem finalidade, porque aumentar confirmações não é objetivo da coleta, nem conclusão dedutiva.',
  },
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: 'O manual determina que o recenseador não deve estimar valores quando o informante desconhece uma resposta. A estimativa, ainda que bem-intencionada, substituiria a declaração do produtor por um palpite da equipe. ______ , o dado registrado deixaria de representar o que foi efetivamente informado no domicílio. Nesses casos, o procedimento correto é registrar a situação conforme a orientação do questionário e comunicar a ocorrência à supervisão.\n\nO conectivo que preenche a lacuna mantendo a relação lógica do parágrafo é:',
    correct: 'Consequentemente',
    distractors: [
      'Entretanto',
      'Por exemplo',
      'Em primeiro lugar',
      'Apesar disso',
    ],
    explanation: 'A frase da lacuna apresenta o efeito do que foi dito antes: se o recenseador estimar, o dado deixará de representar a declaração do produtor. Essa relação de consequência é marcada por “consequentemente”. O distrator mais atraente, “entretanto”, indicaria oposição, mas não há contraste entre a proibição de estimar e o efeito descrito — há encadeamento lógico. “Por exemplo” exigiria um caso ilustrativo, “em primeiro lugar” abriria uma enumeração inexistente e “apesar disso” introduziria concessão, incompatível com a progressão do parágrafo.',
  },
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: 'Um relatório de campo começava afirmando que a maior dificuldade do setor não era a distância entre as casas, mas a irregularidade dos acessos. Em seguida, o texto descrevia trechos em que a estrada terminava sem aviso e só uma trilha estreita ligava uma propriedade à outra. Também relatava que, depois das chuvas, alguns caminhos desapareciam sob a vegetação e precisavam ser reabertos pelos moradores. Faltava apenas a frase de fechamento do parágrafo, que retomasse a ideia inicial sem repetir as informações já dadas.\n\nA frase que conclui o parágrafo de forma coerente é:',
    correct: 'Era, portanto, a qualidade dos caminhos — e não a extensão do percurso — que definia o ritmo do trabalho no setor.',
    distractors: [
      'Era, portanto, a distância entre as casas que definia o ritmo do trabalho no setor, apesar dos bons acessos.',
      'Os moradores, portanto, deveriam ser entrevistados apenas nos dias sem chuva, para evitar atrasos no cronograma.',
      'A vegetação, portanto, crescia mais rapidamente nos setores vizinhos do que naquele descrito pelo relatório.',
      'O relatório, portanto, seria arquivado no posto assim que a equipe retornasse das visitas do dia seguinte.',
    ],
    explanation: 'A conclusão deve retomar a tese inicial — dificuldade maior é a irregularidade dos acessos, não a distância — e amarrá-la às descrições dos trechos interrompidos e das trilhas. A alternativa correta faz exatamente isso ao opor qualidade dos caminhos e extensão do percurso. O distrator mais atraente inverte a tese, atribuindo o ritmo à distância e supondo bons acessos, o contrário do relatório. As demais introduzem recomendações, comparações ou providências que não decorrem do parágrafo e quebram sua progressão temática.',
  },

  // ---------------- LP5 Ortografia oficial ----------------
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: 'Na segunda-feira, a equipe recebeu um recenseador recém-admitido, ainda pouco familiarizado com os caminhos do setor. O supervisor pediu que ele fosse acompanhado por um colega experiente durante as primeiras visitas. Também recomendou atenção ao bem-estar dos moradores, evitando entrevistas em horários de descanso. Ao fim do dia, o novo integrante relatou que a recepção nas casas havia sido cordial.\n\nAssinale a alternativa em que todas as palavras estão grafadas corretamente.',
    correct: 'segunda-feira – recém-admitido – bem-estar',
    distractors: [
      'segunda feira – recém-admitido – bem-estar',
      'segunda-feira – recém admitido – bem-estar',
      'segunda-feira – recém-admitido – bem estar',
      'segunda-feira – recem-admitido – bem-estar',
    ],
    explanation: 'Os três termos levam hífen: “segunda-feira”, nome de dia da semana composto; “recém-admitido”, porque o advérbio “recém” se liga por hífen ao particípio; e “bem-estar”, substantivo composto consagrado. Além disso, “recém” é oxítona terminada em -em e recebe acento. O distrator mais atraente retira o hífen de “bem-estar”, por analogia com “bem” advérbio solto, mas, como substantivo que nomeia uma condição, a forma oficial é hifenizada. Omitir o hífen dos demais compostos ou o acento de “recém” também fere a ortografia vigente.',
  },
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: 'A viagem até o último estabelecimento do setor levou quase duas horas por estradas de terra. O comprimento do trajeto, somado às paradas para confirmar endereços, exigiu que a equipe saísse do posto ainda de madrugada. Mesmo assim, o cumprimento do cronograma só foi possível porque as visitas haviam sido agrupadas por proximidade. No retorno, o supervisor registrou os tempos de deslocamento para ajustar a programação da semana seguinte.\n\nAs palavras destacadas no texto estão corretamente empregadas porque:',
    correct: '“viagem” é substantivo, “comprimento” indica extensão e “cumprimento” indica execução do que foi programado.',
    distractors: [
      '“viajem” seria a forma substantiva correta, e “comprimento” e “cumprimento” são grafias equivalentes.',
      '“comprimento” indica execução do cronograma, e “cumprimento”, a extensão do trajeto percorrido.',
      '“viagem” é forma do verbo viajar, e “cumprimento” indica a extensão do trajeto percorrido.',
      '“comprimento” e “cumprimento” se distinguem apenas pela pronúncia, podendo trocar de lugar sem erro.',
    ],
    explanation: 'São três pares que a ortografia distingue: “viagem”, com g, é substantivo, enquanto “viajem”, com j, é forma do verbo viajar; “comprimento”, com o, é extensão, medida do trajeto; “cumprimento”, com u, é a execução do cronograma. O distrator mais atraente inverte comprimento e cumprimento, troca favorecida pela semelhança sonora, mas cada palavra pertence a uma família distinta — comprido/comprimento, cumprir/cumprimento. Também não são grafias equivalentes nem intercambiáveis: a troca altera o sentido e constitui erro ortográfico.',
  },

  // ---------------- LP6 Acentuação gráfica ----------------
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: 'Durante a assembleia de moradores, a equipe apresentou a ideia de concentrar as visitas em dois dias da semana. Alguns produtores sugeriram que o voo de reconhecimento da área fosse substituído por imagens recentes do setor. A proposta foi anotada e encaminhada à coordenação, que avaliaria a viabilidade da mudança. Ninguém, na reunião, questionou a necessidade de manter o sigilo das informações coletadas.\n\nQuanto à acentuação gráfica, as palavras “assembleia”, “ideia” e “voo”:',
    correct: 'não recebem acento, conforme as regras vigentes para os ditongos abertos e para o hiato de vogais iguais.',
    distractors: [
      'devem ser grafadas “assembléia”, “idéia” e “vôo”, por serem paroxítonas com ditongo aberto.',
      'devem ser grafadas “assembleia”, “idéia” e “voo”, pois apenas “ideia” conserva o acento do ditongo.',
      'devem ser grafadas “assembléia”, “ideia” e “vôo”, pois apenas os ditongos em “ei” perderam o acento.',
      'não recebem acento porque são proparoxítonas, classe de palavras que dispensa acentuação.',
    ],
    explanation: 'Pelo Acordo Ortográfico vigente, os ditongos abertos “ei” e “oi” das paroxítonas perderam o acento: ideia, assembleia, heroico. Também caiu o acento circunflexo do hiato de vogais iguais: voo, enjoo, leem. O distrator mais atraente mantém as grafias antigas “assembléia”, “idéia” e “vôo”, ainda muito vistas em textos anteriores ao Acordo, mas hoje incorretas. E a justificativa não é serem proparoxítonas — são paroxítonas —, até porque toda proparoxítona é obrigatoriamente acentuada.',
  },
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: 'Na saída do posto, a supervisora lembrou à equipe que a saúde dos recenseadores também fazia parte do planejamento. Quem apresentasse febre ou mal-estar deveria comunicar o fato antes de partir para o setor. A raiz do problema, segundo ela, estava nas longas caminhadas sob o sol sem pausas para água. Por isso, os roteiros passaram a prever pontos de sombra para descanso ao meio-dia.\n\nAssinale a alternativa correta quanto à acentuação das palavras destacadas.',
    correct: '“saída” e “saúde” são acentuadas por conterem hiato com “i” e “u” tônicos, e “raiz” não recebe acento.',
    distractors: [
      '“saída”, “saúde” e “raiz” são acentuadas, devendo-se grafar também “raíz”.',
      '“saida” e “saude” não levam acento, pois o hiato só é acentuado em palavras oxítonas.',
      '“saúde” é acentuada por ser proparoxítona, e “saída” e “raiz” dispensam acento.',
      '“saída” é acentuada por ser oxítona terminada em “a”, e “saúde” e “raiz” dispensam acento.',
    ],
    explanation: 'Em “sa-í-da” e “sa-ú-de”, o i e o u tônicos formam hiato com a vogal anterior e constituem sílaba sozinhos, o que exige acento. Em “raiz”, embora também haja hiato (ra-iz), o i é seguido de z, e a regra do hiato só manda acentuar quando o i ou u vem sozinho na sílaba ou seguido de s; por isso “raiz” não é acentuada. O distrator mais atraente estende o acento às três palavras por analogia, grafando “raíz”, forma inexistente na ortografia oficial. Nenhuma das três é proparoxítona.',
  },

  // ---------------- LP7 Classes de palavras ----------------
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: 'No aviso afixado no posto, lia-se que se precisava de recenseadores para os setores mais afastados do município. O texto também informava que os interessados deveriam procurar a coordenação até sexta-feira. Quem fosse selecionado receberia treinamento antes de iniciar as visitas. A procura foi grande, e as vagas foram preenchidas em dois dias.\n\nNa frase “precisava-se de recenseadores”, o vocábulo “se” classifica-se como:',
    correct: 'índice de indeterminação do sujeito, pois o verbo é transitivo indireto e o sujeito não é identificado.',
    distractors: [
      'partícula apassivadora, pois “recenseadores” é o sujeito paciente da oração.',
      'pronome reflexivo, pois a ação de precisar recai sobre quem a pratica.',
      'pronome pessoal oblíquo, objeto direto do verbo “precisar”.',
      'conjunção condicional, pois introduz uma hipótese sobre a contratação.',
    ],
    explanation: '“Precisar”, no sentido de necessitar, é transitivo indireto (precisar de alguma coisa); com verbos transitivos indiretos, intransitivos ou de ligação, o “se” é índice de indeterminação do sujeito e o verbo fica na terceira pessoa do singular: “precisava-se de recenseadores”. O distrator mais atraente é a partícula apassivadora, mas ela só ocorre com verbo transitivo direto, caso em que o termo seguinte seria sujeito paciente e o verbo concordaria com ele — dir-se-ia “precisavam-se recenseadores”, construção impossível aqui. Não há reflexividade nem condição.',
  },
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: 'Ao revisar a lista do setor, a recenseadora percebeu que restava um único endereço sem confirmação no fim da estrada. Ela decidiu visitá-lo ainda naquela tarde, antes que a chuva tornasse o caminho intransitável. No local, encontrou o produtor e concluiu a entrevista sem dificuldade. Ao retornar, registrou no aparelho que o setor estava finalmente completo.\n\nNa expressão “um único endereço”, o vocábulo “um” classifica-se como:',
    correct: 'numeral cardinal, pois quantifica o endereço e é reforçado por “único”.',
    distractors: [
      'artigo indefinido, pois apresenta um endereço qualquer, ainda não identificado.',
      'pronome indefinido, pois substitui o substantivo “endereço” na frase.',
      'pronome demonstrativo, pois aponta para o endereço situado no fim da estrada.',
      'advérbio de intensidade, pois reforça o sentido do adjetivo “único”.',
    ],
    explanation: 'A classe de “um” depende do contexto: aqui, ele quantifica — restava exatamente um endereço, nem dois nem vários — e o reforço de “único” evidencia esse valor numeral. O distrator mais atraente é o artigo indefinido, emprego também comum de “um”, mas artigo apenas apresenta o substantivo de forma vaga, sem ênfase na quantidade; se fosse artigo, “único” perderia sua função de reforço da unicidade. “Um” também não substitui o substantivo, pois o acompanha, nem aponta para ele como faria um demonstrativo.',
  },

  // ---------------- LP8 Concordância nominal e verbal ----------------
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: 'No balanço da semana, a coordenação avaliou o ritmo da coleta nos setores rurais do município. Alguns setores já estavam concluídos, enquanto outros ainda dependiam de retornos em horários combinados com os produtores. A supervisora pediu que ninguém subestimasse o tempo de deslocamento entre as propriedades. Também lembrou que o prazo final não seria prorrogado.\n\nAssinale a alternativa em que a concordância verbal está correta.',
    correct: 'Bastam duas visitas bem programadas para concluir o setor, mas ainda faltam três endereços para confirmar.',
    distractors: [
      'Basta duas visitas bem programadas para concluir o setor, mas ainda faltam três endereços para confirmar.',
      'Bastam duas visitas bem programadas para concluir o setor, mas ainda falta três endereços para confirmar.',
      'Basta duas visitas bem programadas para concluir o setor, e ainda falta três endereços para confirmar.',
      'Bastam duas visitas bem programadas para concluir o setor, mas ainda faltam três endereço para confirmar.',
    ],
    explanation: '“Bastar” e “faltar”, nesses empregos, são verbos pessoais: concordam com seus sujeitos, “duas visitas” e “três endereços”, ambos no plural — daí “bastam” e “faltam”. O distrator mais atraente deixa um dos verbos no singular, por contaminação dos verbos impessoais como “haver” e “fazer” de tempo, que de fato não variam; mas bastar e faltar têm sujeito expresso e devem concordar com ele. Quem quiser conferir basta inverter a frase: “duas visitas bastam”, “três endereços faltam”, o que evidencia a concordância.',
  },
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: 'Depois de caminhar a manhã inteira entre as propriedades, a recenseadora chegou meio cansada ao ponto de encontro. Era meio-dia e meia quando a equipe se reuniu sob a mangueira para almoçar. A supervisora distribuiu meia garrafa de água para cada integrante e conferiu os registros da manhã. À tarde, o grupo retomaria as visitas nos endereços restantes.\n\nAs formas “meio cansada”, “meio-dia e meia” e “meia garrafa” estão corretas porque:',
    correct: '“meio” é advérbio invariável diante de adjetivo, e “meia” concorda com o substantivo feminino que acompanha ou subentende.',
    distractors: [
      '“meio” e “meia” são sempre invariáveis, qualquer que seja a palavra que acompanham na frase.',
      '“meia cansada” seria a forma correta, pois o termo deve concordar com “recenseadora”, no feminino.',
      '“meio-dia e meio” seria a forma correta, pois “meio” não varia nem mesmo diante de substantivo.',
      '“meio garrafa” seria a forma correta, pois “meio” funciona como advérbio também diante de substantivos.',
    ],
    explanation: '“Meio”, quando significa “um pouco, mais ou menos”, é advérbio e não varia: “meio cansada”, mesmo com sujeito feminino. Já “meia”, em “meia garrafa” e em “meio-dia e meia” (meia hora subentendida), é numeral fracionário/adjetivo e concorda com o substantivo feminino. O distrator mais atraente é “meia cansada”, por atração do gênero de “recenseadora”, mas advérbio não concorda com substantivo nem com adjetivo. A pergunta decisiva é: o termo modifica um adjetivo (invariável) ou quantifica um substantivo (concorda)?',
  },

  // ---------------- LP9 Regência nominal e verbal ----------------
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: 'A visita da equipe visa a confirmar os dados dos estabelecimentos e a atualizar a lista de endereços do setor. Antes de sair, o supervisor visou o relatório de deslocamento e conferiu os mapas que seriam levados. Ele explicou que nenhum registro deveria ser alterado sem contato com o informante. A equipe partiu em seguida, ainda nas primeiras horas da manhã.\n\nO emprego do verbo “visar” nas duas ocorrências está correto porque:',
    correct: 'com o sentido de ter por objetivo, “visar” exige a preposição “a”; com o sentido de pôr o visto, é transitivo direto.',
    distractors: [
      'com o sentido de ter por objetivo, “visar” é transitivo direto; com o sentido de pôr o visto, exige a preposição “a”.',
      '“visar” exige a preposição “a” nos dois sentidos, devendo-se dizer “visou ao relatório”.',
      '“visar” é transitivo direto nos dois sentidos, devendo-se dizer “visa confirmar os dados”.',
      'a preposição “a” é facultativa nos dois casos, sem qualquer diferença de sentido entre as construções.',
    ],
    explanation: 'A regência de “visar” muda com o sentido: visar a alguma coisa é tê-la por objetivo (a visita visa a confirmar os dados), construção transitiva indireta; visar alguma coisa é mirar ou pôr o visto em documento (o supervisor visou o relatório), construção transitiva direta. O distrator mais atraente uniformiza a regência, ora exigindo “a” sempre, ora dispensando-a sempre, mas a norma culta distingue os dois empregos. Também não se trata de preposição facultativa: trocá-la altera ou compromete o sentido pretendido.',
  },
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: 'Em poucos dias de trabalho conjunto, o novo supervisor simpatizou com a equipe e passou a acompanhar pessoalmente as visitas mais difíceis. Os recenseadores, por sua vez, confiavam em suas orientações e não hesitavam em procurá-lo diante de qualquer dúvida. O clima de confiança ajudou a resolver impasses que antes levavam dias. Ao fim do mês, o setor foi concluído dentro do prazo previsto.\n\nAssinale a alternativa em que a regência verbal está correta.',
    correct: 'O supervisor simpatizou com a equipe, e os recenseadores confiavam em suas orientações.',
    distractors: [
      'O supervisor simpatizou-se com a equipe, e os recenseadores confiavam em suas orientações.',
      'O supervisor simpatizou com a equipe, e os recenseadores confiavam suas orientações.',
      'O supervisor simpatizou-se pela equipe, e os recenseadores confiavam nas suas orientações.',
      'O supervisor simpatizou a equipe, e os recenseadores confiavam de suas orientações.',
    ],
    explanation: '“Simpatizar” constrói-se sem pronome e com a preposição “com”: simpatizar com alguém. A forma pronominal “simpatizar-se”, muito comum na fala por analogia com outros verbos, é condenada pela norma culta — é o distrator mais atraente. Já “confiar”, no sentido de depositar confiança, exige a preposição “em”: confiar em suas orientações. As demais alternativas suprimem a preposição exigida ou a substituem por outra inadequada, como “simpatizou a equipe” ou “confiavam de suas orientações”, construções sem respaldo na regência desses verbos.',
  },

  // ---------------- LP10 Verbos; vozes verbais ----------------
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: 'O supervisor combinou um sinal com a equipe que trabalhava do outro lado do rio. Quando os recenseadores ______ para o posto, deveriam erguer a bandeira amarela na margem, para que o barco fosse enviado. Se, ao contrário, ______ fumaça subindo da mata, deveriam aguardar no local e acionar o rádio. O combinado foi repetido duas vezes, para que ninguém confundisse os sinais.\n\nAs formas verbais que completam corretamente as lacunas são, respectivamente:',
    correct: 'vierem – virem',
    distractors: [
      'virem – vierem',
      'vierem – vierem',
      'virem – virem',
      'virão – verão',
    ],
    explanation: 'São dois verbos diferentes no futuro do subjuntivo: “quando vierem” vem de vir (deslocar-se para o posto), e “se virem fumaça” vem de ver (enxergar a fumaça). A semelhança sonora entre “vierem” e “virem” é a armadilha clássica da banca, e o distrator mais atraente inverte as formas. O teste é substituir pelo infinitivo: “quando vir para o posto” não faz sentido, pois quem se desloca vem; e “se vier fumaça” também não, pois a fumaça é vista. “Virão” e “verão” são futuro do presente, inadequados após “quando” e “se” com valor futuro.',
  },
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: 'Ao rever o roteiro do dia anterior, a supervisora comentou com a equipe o atraso na travessia do rio. Se tivessem saído do posto uma hora mais cedo, os recenseadores teriam chegado à comunidade antes da chuva. Como a partida foi adiada para conferir os aparelhos, o grupo precisou esperar a água baixar. Para o dia seguinte, ficou decidido que a conferência seria feita na véspera.\n\nNa frase “Se tivessem saído mais cedo, teriam chegado antes da chuva”, a correlação verbal expressa:',
    correct: 'uma hipótese não realizada no passado e a consequência que dela teria decorrido.',
    distractors: [
      'uma condição possível no futuro e a consequência provável que dela decorrerá.',
      'um fato habitual do passado e a consequência que sempre dele decorria.',
      'uma ordem dirigida à equipe e a finalidade pretendida com o seu cumprimento.',
      'uma certeza sobre o passado e a causa comprovada do atraso na travessia.',
    ],
    explanation: '“Se tivessem saído” é o pretérito mais-que-perfeito composto do subjuntivo, que apresenta hipótese contrária ao fato passado — a equipe não saiu mais cedo —, e “teriam chegado”, futuro do pretérito composto, indica a consequência que teria ocorrido nessa hipótese. O distrator mais atraente desloca a condição para o futuro, mas as formas compostas com “tivessem” e “teriam” ancoram a hipótese no passado e a marcam como não realizada. Não há hábito, ordem nem certeza: há justamente o lamento pelo que poderia ter sido e não foi.',
  },

  // ---------------- LP11 Emprego dos pronomes ----------------
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: 'Entre os estabelecimentos do setor, havia um cuja sede ficava no alto da serra, longe da estrada principal. O acesso, cuja manutenção dependia dos próprios moradores, tornava-se difícil depois das chuvas. A equipe programou a visita para um dia de tempo firme e avisou o produtor com antecedência. Assim, a entrevista pôde ser realizada sem imprevistos.\n\nO emprego do pronome “cuja” nas duas ocorrências está correto porque:',
    correct: '“cujo” indica posse, concorda com o substantivo seguinte e não admite artigo depois dele.',
    distractors: [
      '“cujo” indica posse, concorda com o substantivo anterior e exige artigo depois dele.',
      '“cuja a sede” e “cuja a manutenção” seriam as formas corretas, com artigo definido obrigatório.',
      '“cujo” pode ser substituído por “que a” sem alteração de sentido nem de correção gramatical.',
      '“cujo” concorda com o possuidor e, por isso, deveria variar conforme o gênero de “estabelecimento” e “acesso”.',
    ],
    explanation: '“Cujo” é pronome relativo possessivo: equivale a “do qual/da qual” e concorda em gênero e número com a coisa possuída, isto é, com o substantivo que vem depois dele — “cuja sede”, “cuja manutenção”, ambos femininos. Além disso, nunca se usa artigo entre “cujo” e o substantivo: “cuja a sede” é erro clássico, e constitui o distrator mais atraente para quem transpõe a estrutura de “a sede do qual”. Também não concorda com o possuidor (“estabelecimento”, “acesso”, masculinos), o que daria “cujo sede”, forma incorreta.',
  },
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: 'O setor onde a equipe trabalhou na semana passada ficava entre dois igarapés e só podia ser alcançado por barco. Era uma situação em que qualquer atraso no transporte comprometia o cronograma inteiro. Por isso, o supervisor perguntou aos moradores aonde o barco de linha costumava encostar nos dias de feira. Com essa informação, foi possível ajustar os horários das visitas.\n\nO emprego de “onde”, “em que” e “aonde” no texto está correto porque:',
    correct: '“onde” retoma lugar físico, “em que” retoma situação abstrata e “aonde” indica destino de movimento.',
    distractors: [
      '“onde” retoma situação abstrata, “em que” retoma lugar físico e “aonde” indica lugar de permanência.',
      '“aonde” deveria substituir “onde” na primeira ocorrência, pois o setor é um lugar distante do posto.',
      '“onde” deveria substituir “em que” na segunda ocorrência, pois situação também é um lugar figurado.',
      'os três vocábulos são intercambiáveis, e a escolha entre eles é apenas questão de estilo.',
    ],
    explanation: 'A norma culta distingue: “onde” retoma lugar físico (“o setor onde a equipe trabalhou”); para antecedente abstrato, como “situação”, usa-se “em que”; e “aonde” aparece com verbos de movimento que pedem a preposição “a”, indicando destino (“aonde o barco costumava encostar”, isto é, a que lugar se dirigia). O distrator mais atraente estende “onde” à situação abstrata, uso frequente na fala, mas reprovado em prova de norma culta. Também não são formas intercambiáveis: cada uma responde a uma relação sintática distinta.',
  },
];

const counters = new Map<string, number>();

export const IBGE_CES_PORTUGUES: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces-lp${topicNumber}-${String(next).padStart(2, '0')}`,
    subjectId: 'portugues',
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
