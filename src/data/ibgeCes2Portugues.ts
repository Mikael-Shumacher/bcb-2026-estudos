/**
 * Questões difíceis autorais de Língua Portuguesa, padrão Cesgranrio,
 * para o IBGE Recenseador (Censo Agro 2027), lote 2: LP1–LP11, 2 por
 * tópico = 22 questões, todas difficulty 'dificil'
 * (ids ibge-ces2-lpNN-01/02).
 *
 * Contextualização em texto curto autoral de campo/manual/comunicado,
 * comando separado apontando trecho, sentido ou gramática em contexto,
 * alternativas paralelas e próximas e apenas um gabarito defensável;
 * distratores de inferência não sustentada, exagero, inversão e sentido
 * fora do contexto. A posição do gabarito rotaciona (index % 5).
 * Anti-repetição contra ibge-hard/ibge-ces de MAT/LP por
 * similaridade de Jaccard sobre enunciados normalizados, sem pares
 * acima de 0,55. Arquivo ainda não integrado ao questionEngine.
 */

import { Question } from '../types';

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const LP1 = "Compreensão de texto";
const LP2 = "Significação: sinônimos, antônimos e homônimos";
const LP3 = "Pontuação";
const LP4 = "Estrutura e sequência lógica de frases e parágrafos";
const LP5 = "Ortografia oficial";
const LP6 = "Acentuação gráfica";
const LP7 = "Classes de palavras";
const LP8 = "Concordância nominal e verbal";
const LP9 = "Regência nominal e verbal";
const LP10 = "Verbos regulares e irregulares; vozes verbais";
const LP11 = "Emprego dos pronomes";

const SEEDS: Seed[] = [
  // ---------------- LP1 ----------------
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: "Os resultados da coleta serão divulgados apenas de forma agregada, por município e por tipo de atividade, sem que seja possível identificar as respostas de um produtor específico. Essa proteção, explicava o comunicado afixado no posto, não é um favor prestado ao informante, mas uma condição para que ele responda com franqueza às perguntas do questionário. Ao mesmo tempo, o comunicado advertia que o sigilo não autoriza o recenseador a deixar de registrar uma informação declarada, ainda que ela pareça desfavorável ao produtor.\n\nDe acordo com o texto, conclui-se que o sigilo das informações:",
    correct: "protege a identidade do informante na divulgação, sem dispensar o registro fiel do que foi declarado.",
    distractors: ["autoriza o recenseador a omitir respostas que possam prejudicar o produtor entrevistado.", "impede a divulgação de qualquer resultado da coleta, mesmo em forma agregada por município.", "é uma concessão opcional da equipe, que pode ser suspensa quando o informante responde com franqueza.", "garante que nenhum dado declarado será registrado no questionário aplicado em campo."],
    explanation: "O texto apresenta duas faces do sigilo que precisam ser lidas juntas: na divulgação, os resultados saem apenas de forma agregada, sem identificar o produtor; no registro, porém, nenhuma informação declarada pode ser omitida, ainda que pareça desfavorável. A pegadinha é tomar uma dessas faces como se fosse o todo: quem lê apenas a proteção conclui que respostas prejudiciais poderiam ser escondidas, e quem lê apenas a advertência imagina que nada pode ser divulgado. Também é falso tratar o sigilo como favor opcional, pois o comunicado o define como condição para a franqueza do informante, e não como concessão da equipe.",
  },
  // ---------------- LP1 ----------------
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: "Com a cheia do rio, a ponte de madeira que ligava o povoado à sede do município ficou submersa por vários dias. A equipe, que tinha visitas programadas para as comunidades da outra margem, não cancelou o roteiro: transferiu para aquela semana as entrevistas dos setores acessíveis por estrada de terra e reagendou as demais para a semana seguinte. O supervisor registrou a alteração no relatório e avisou as lideranças locais sobre as novas datas.\n\nSegundo o texto, a conduta da equipe diante da cheia do rio consistiu em:",
    correct: "reorganizar a ordem das visitas, mantendo as acessíveis e adiando as que dependiam da travessia.",
    distractors: ["cancelar definitivamente as visitas às comunidades da outra margem do rio.", "atravessar a ponte submersa para não alterar o cronograma originalmente previsto.", "suspender todas as entrevistas da semana, inclusive as dos setores acessíveis por estrada.", "transferir para as lideranças locais a responsabilidade de realizar as entrevistas adiadas."],
    explanation: "A cheia submergiu a ponte, mas o texto afirma expressamente que a equipe não cancelou o roteiro: ela transferiu para aquela semana as visitas acessíveis por estrada e reagendou as demais, avisando as lideranças. A pegadinha é exagerar o efeito do imprevisto, transformando um adiamento parcial em cancelamento definitivo ou em suspensão de todas as entrevistas, inclusive das acessíveis. Também não há travessia da ponte submersa, que seria justamente a conduta imprudente evitada pela reorganização, nem transferência da coleta às lideranças, que foram apenas avisadas das novas datas.",
  },
  // ---------------- LP2 ----------------
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: "Ao descrever o setor que lhe fora atribuído, a recenseadora anotou no relatório que os estabelecimentos eram esparsos, separados por longos trechos de estrada de terra sem nenhuma moradia. Por isso, ela planejou agrupar as visitas por ramal, de modo a não percorrer o mesmo trecho várias vezes em dias diferentes. No setor vizinho, ao contrário, as casas se concentravam ao redor da escola e da capela do povoado.\n\nNo trecho, a palavra “esparsos” pode ser substituída, sem alteração de sentido, por:",
    correct: "dispersos.",
    distractors: ["numerosos.", "abandonados.", "precários.", "distantes da sede do município."],
    explanation: "No contexto, “esparsos” descreve estabelecimentos espalhados, separados por longos trechos sem moradia, em oposição às casas concentradas do setor vizinho; o sinônimo adequado é, portanto, “dispersos”. A pegadinha é escolher um sentido vizinho, mas não equivalente: estabelecimentos esparsos não são necessariamente numerosos — ao contrário, a dispersão sugere poucos pontos em uma área ampla —, nem abandonados ou precários, qualidades que o texto não menciona. “Distantes da sede do município” também distorce o sentido, pois o que está em jogo é a distância entre os próprios estabelecimentos, e não em relação à sede.",
  },
  // ---------------- LP2 ----------------
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: "Antes de sair para o campo, a equipe examinou a planta do galpão da cooperativa, onde ficariam guardados os equipamentos durante a coleta. No mesmo dia, um produtor apresentou à recenseadora a planta de mandioca que pretendia expandir no ano seguinte e perguntou se aquela intenção deveria constar do questionário. A supervisora esclareceu que o registro se referia à situação encontrada, e não a planos futuros.\n\nNo texto, a palavra “planta” é empregada, nas duas ocorrências, com sentidos que correspondem, respectivamente, a:",
    correct: "desenho técnico de uma construção e vegetal cultivado.",
    distractors: ["vegetal cultivado e desenho técnico de uma construção.", "projeto futuro e desenho técnico de uma construção.", "desenho técnico de uma construção e projeto futuro.", "vegetal cultivado e vegetal cultivado, sem diferença de sentido."],
    explanation: "A palavra “planta” é um caso de homonímia: na primeira ocorrência, “planta do galpão” é o desenho técnico da construção onde os equipamentos ficariam guardados; na segunda, “planta de mandioca” é o vegetal que o produtor pretende cultivar. A pegadinha é inverter a ordem dos sentidos ou atribuir a uma das ocorrências o significado de projeto futuro, que aparece no texto apenas como intenção do produtor, e não como sentido da palavra “planta”. Também é falso afirmar que as duas ocorrências têm o mesmo sentido: é justamente a diferença entre elas que o comando pede para identificar.",
  },
  // ---------------- LP3 ----------------
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: "A supervisora redigiu um aviso para ser afixado na porta do posto de coleta, informando o horário de atendimento aos produtores que precisassem confirmar dados já declarados. Antes de imprimir o aviso, ela pediu a um colega que revisasse a pontuação do texto, pois uma vírgula mal colocada poderia separar indevidamente o sujeito do verbo e comprometer a clareza da comunicação oficial.\n\nAssinale a alternativa em que a pontuação está inteiramente correta:",
    correct: "“Os produtores que ainda não foram entrevistados devem procurar o posto, pela manhã, para agendar a visita.”",
    distractors: ["“Os produtores, que ainda não foram entrevistados devem procurar o posto pela manhã, para agendar a visita.”", "“Os produtores que ainda não foram entrevistados, devem procurar o posto pela manhã para, agendar a visita.”", "“Os produtores que, ainda não foram entrevistados devem procurar, o posto pela manhã para agendar a visita.”", "“Os produtores que ainda não foram, entrevistados devem procurar o posto, pela manhã para agendar, a visita.”"],
    explanation: "Na alternativa correta, o sujeito longo “Os produtores que ainda não foram entrevistados” não é separado do verbo “devem” por vírgula, e as vírgulas isolam apenas o adjunto “pela manhã”, deslocado no interior do período. A pegadinha clássica é pontuar pela respiração da leitura e colocar vírgula depois de “entrevistados”, separando sujeito e verbo, erro que aparece nas alternativas incorretas em diferentes posições. Também não se separa o verbo de seu complemento nem a preposição “para” do infinitivo “agendar”, como fazem os demais distratores, que fragmentam indevidamente os termos da oração.",
  },
  // ---------------- LP3 ----------------
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: "Ao registrar a conversa com o produtor mais antigo do povoado, o recenseador precisou reproduzir no relatório uma fala literal do entrevistado, que explicava por que a família havia deixado de plantar café. A supervisora lembrou que a transcrição deveria deixar claro onde terminava a voz do recenseador e onde começava a voz do produtor, sem misturar as duas no mesmo período.\n\nAssinale a alternativa em que a pontuação cumpre corretamente essa função:",
    correct: "“O produtor explicou: ‘Deixamos o café porque a geada destruiu o cafezal duas vezes seguidas.’”",
    distractors: ["“O produtor explicou ‘Deixamos o café, porque a geada destruiu o cafezal duas vezes seguidas’.”", "“O produtor explicou, ‘Deixamos o café porque, a geada destruiu o cafezal duas vezes seguidas.’”", "“O produtor, explicou: ‘Deixamos o café porque a geada, destruiu o cafezal duas vezes seguidas.’”", "“O produtor explicou: Deixamos o café porque a geada destruiu, o cafezal duas vezes seguidas.”"],
    explanation: "Para reproduzir a fala literal do produtor, a norma emprega dois-pontos após o verbo de dizer e aspas para delimitar a citação, deixando claro onde começa a voz do entrevistado. A pegadinha é suprimir os dois-pontos ou as aspas, misturando a fala do produtor com a narração do recenseador, ou inserir vírgulas que separam sujeito e verbo (“O produtor, explicou”) e verbo e objeto (“destruiu, o cafezal”). A alternativa correta mantém a citação íntegra, com o período do produtor pontuado internamente de forma adequada e sem interferência da voz de quem relata.",
  },
  // ---------------- LP4 ----------------
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: "A estrada de acesso ao setor estava em boas condições durante todo o período de estiagem, e as visitas transcorreram sem atrasos relevantes. ______, com a chegada das chuvas, os trechos de baixada ficaram intransitáveis, e a equipe precisou concentrar as entrevistas nos ramais mais altos, deixando os estabelecimentos da várzea para o fim do cronograma.\n\nO conectivo que preenche corretamente a lacuna, expressando a relação de sentido entre os dois períodos, é:",
    correct: "Contudo",
    distractors: ["Portanto", "Porque", "Além disso", "Por exemplo"],
    explanation: "O primeiro período descreve um cenário favorável, com estrada em boas condições e visitas sem atrasos; o segundo apresenta o cenário contrário, com a chegada das chuvas e trechos intransitáveis. A relação entre eles é de oposição, marcada pelo conectivo adversativo “Contudo”. A pegadinha é escolher “Portanto”, que indicaria conclusão, como se a intransitabilidade fosse consequência lógica das boas condições anteriores, ou “Porque”, que estabeleceria uma causa inexistente. “Além disso” apenas somaria informações no mesmo sentido, e “Por exemplo” introduziria uma exemplificação, relações que o texto não estabelece entre os dois períodos.",
  },
  // ---------------- LP4 ----------------
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: "Uma orientação de campo apresentava, em ordem embaralhada, as etapas do atendimento a um estabelecimento ainda não visitado: transmitir os dados ao fim do dia; confirmar a identidade do responsável e apresentar os objetivos da coleta; localizar o endereço com o auxílio do mapa do setor; aplicar o questionário, registrando as respostas declaradas. A supervisora pediu que a equipe reordenasse as etapas antes de sair do posto.\n\nA sequência lógica dessas etapas, do início ao fim do atendimento, é:",
    correct: "localizar o endereço; confirmar a identidade e apresentar os objetivos; aplicar o questionário; transmitir os dados.",
    distractors: ["confirmar a identidade e apresentar os objetivos; localizar o endereço; transmitir os dados; aplicar o questionário.", "aplicar o questionário; localizar o endereço; confirmar a identidade e apresentar os objetivos; transmitir os dados.", "localizar o endereço; aplicar o questionário; transmitir os dados; confirmar a identidade e apresentar os objetivos.", "transmitir os dados; localizar o endereço; confirmar a identidade e apresentar os objetivos; aplicar o questionário."],
    explanation: "A ordem lógica do atendimento segue a progressão natural do trabalho de campo: primeiro localiza-se o endereço com o mapa; depois, já diante do responsável, confirma-se sua identidade e apresentam-se os objetivos; em seguida aplica-se o questionário; por fim, ao fim do dia, transmitem-se os dados. A pegadinha é antecipar etapas que dependem das anteriores, como aplicar o questionário antes de localizar o endereço ou transmitir dados antes de coletá-los. Também não faz sentido confirmar a identidade do responsável antes de encontrar o estabelecimento, inversão presente em um dos distratores e incompatível com a sequência operacional descrita.",
  },
  // ---------------- LP5 ----------------
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: "O relatório de vistoria da ponte de madeira que dá acesso ao setor ribeirinho alertava para o risco ______ de desabamento de uma das vigas, caso o nível do rio continuasse subindo. Diante do alerta, a coordenação determinou o ______ imediato do desvio pela estrada alta, cujo ______ é quase o dobro do caminho habitual, até que a ponte fosse reparada.\n\nAs palavras que preenchem corretamente as lacunas, na ordem em que aparecem, são:",
    correct: "iminente — cumprimento — comprimento",
    distractors: ["eminente — cumprimento — comprimento", "iminente — comprimento — cumprimento", "eminente — comprimento — cumprimento", "iminente — cumprimento — cumprimento"],
    explanation: "“Iminente” significa prestes a acontecer, como o risco de desabamento anunciado no relatório; “eminente”, com e inicial, significa ilustre, elevado, e não se aplica a um risco. Na segunda lacuna, cabe “cumprimento”, ato de cumprir uma determinação, pois a coordenação ordenou que o desvio fosse seguido de imediato. Na terceira, cabe “comprimento”, medida de extensão da estrada alta, comparada à do caminho habitual. A pegadinha é trocar os parônimos pela semelhança sonora: quem confunde “cumprimento” com “comprimento” inverte as duas últimas lacunas, e quem escreve “eminente” atribui ao risco uma qualidade de distinção que o texto não sugere.",
  },
  // ---------------- LP5 ----------------
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: "Um comunicado da coordenação advertia as equipes sobre a travessia do rio em dias de chuva forte. O texto dizia que o ______ tempo não deveria ser enfrentado por pressa de cumprir o cronograma e que, ______ a ponte estivesse submersa, a equipe deveria aguardar no povoado e avisar o posto, em vez de tentar a travessia a qualquer custo.\n\nAs palavras que preenchem corretamente as lacunas, na ordem em que aparecem, são:",
    correct: "mau — se não",
    distractors: ["mal — senão", "mau — senão", "mal — se não", "mau — se-não"],
    explanation: "Na primeira lacuna, cabe o adjetivo “mau”, oposto de “bom”, pois qualifica o substantivo “tempo”: diz-se “mau tempo”, e não “mal tempo”, já que “mal” é advérbio ou substantivo. Na segunda, cabe “se não”, formado pela conjunção condicional “se” e pelo advérbio “não”, pois a frase apresenta uma condição: caso a ponte não estivesse submersa, a travessia ocorreria; na hipótese contrária, a equipe deveria aguardar. A pegadinha é usar “senão”, que significa “caso contrário” ou “exceto” e não introduz a condição formulada no comunicado, erro frequente pela identidade sonora entre as duas formas.",
  },
  // ---------------- LP6 ----------------
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: "Ao revisar o relatório semanal antes de enviá-lo à coordenação, a supervisora conferiu também a acentuação gráfica das palavras, pois o documento seria arquivado como registro oficial da operação. Ela observou que formas verbais semelhantes podem receber ou não acento conforme a pessoa e o tempo verbal empregados na frase.\n\nAssinale a alternativa em que todas as palavras estão acentuadas corretamente:",
    correct: "“Os recenseadores têm prazo até sexta-feira, mas ontem não puderam concluir o setor.”",
    distractors: ["“Os recenseadores tem prazo até sexta-feira, mas ontem não puderam concluir o setor.”", "“Os recenseadores têm prazo até sexta-feira, mas ontem não pudéram concluir o setor.”", "“Os recenseadores têm praso até sexta-feira, mas ontem não puderam concluir o setor.”", "“Os recenseadores têm prazo até sexta-feirá, mas ontem não puderam concluir o setor.”"],
    explanation: "O verbo “ter”, na terceira pessoa do plural do presente do indicativo, é acentuado para se distinguir do singular: “ele tem”, “eles têm”. Já “puderam”, pretérito perfeito de “poder” na terceira pessoa do plural, é paroxítona terminada em “am” e não recebe acento. A pegadinha é escrever “tem” para o plural, apagando o acento diferencial ainda vigente, ou acentuar “pudéram” por analogia com outras formas verbais. Os demais distratores trocam letras da palavra “prazo” ou deslocam o acento de “sexta-feira”, cuja grafia correta mantém o acento apenas em “sexta”, por ser palavra composta com elemento acentuado.",
  },
  // ---------------- LP6 ----------------
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: "Para o retorno da equipe que trabalhava em um município distante, a coordenação reservou passagens em um voo regional que decolaria ao amanhecer. Na véspera, os recenseadores conferiram os documentos e leram as orientações de embarque afixadas no posto. O supervisor lembrou que, em documentos oficiais, a grafia das palavras deve seguir o Acordo Ortográfico vigente.\n\nAssinale a alternativa em que todas as palavras estão grafadas corretamente, segundo o Acordo Ortográfico vigente:",
    correct: "“O voo decolará ao amanhecer, e os recenseadores leem as orientações antes do embarque.”",
    distractors: ["“O vôo decolará ao amanhecer, e os recenseadores lêem as orientações antes do embarque.”", "“O voo decolará ao amanhecer, e os recenseadores lêem as orientações antes do embarque.”", "“O vôo decolará ao amanhecer, e os recenseadores leem as orientações antes do embarque.”", "“O voo decolará ao amanhecer, e os recenseadores leêm as orientações antes do embarque.”"],
    explanation: "Desde o Acordo Ortográfico vigente, não se acentuam os hiatos “oo” e “ee”: escreve-se “voo”, sem acento circunflexo, e “leem”, terceira pessoa do plural de “ler”, também sem acento. A pegadinha é manter as grafias antigas “vôo” e “lêem”, ainda vistas em textos anteriores ao Acordo, ou acentuar apenas uma das duas palavras, como fazem os distratores intermediários. Também é incorreta a forma “leêm”, com acento deslocado para a última vogal. Em documentos oficiais e em prova, vale a grafia atual: hiatos formados por vogais iguais perderam o acento que os marcava.",
  },
  // ---------------- LP7 ----------------
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: "Ao fechar o relatório da sexta-feira, a recenseadora constatou que ainda faltavam bastantes visitas no ramal mais afastado do povoado, onde as famílias trabalhavam longe de casa durante a semana. Ela propôs à supervisora dedicar o sábado exclusivamente àquele ramal, quando os moradores costumavam permanecer nas propriedades pela manhã.\n\nNa frase “ainda faltavam bastantes visitas no ramal”, a palavra “bastantes” classifica-se como:",
    correct: "adjetivo, pois caracteriza o substantivo “visitas”, com o qual concorda em número.",
    distractors: ["advérbio, pois modifica o verbo “faltavam” e permanece invariável em qualquer contexto.", "pronome indefinido, pois substitui o substantivo “visitas” na frase.", "numeral, pois indica a quantidade exata de visitas que faltavam realizar.", "substantivo, pois nomeia as visitas ainda não realizadas pela equipe."],
    explanation: "Na frase, “bastantes” acompanha o substantivo “visitas”, caracterizando-o quanto à quantidade, e concorda com ele no plural; por isso, é adjetivo. A pegadinha é classificá-lo como advérbio, função que “bastante” exerce quando modifica um verbo ou um adjetivo e permanece invariável, como em “trabalharam bastante”. Aqui, a flexão em “bastantes” denuncia a função adjetiva. Também não é pronome, pois não substitui o substantivo, que está expresso na frase, nem numeral, porque não indica quantidade exata, apenas uma quantidade considerada elevada em relação ao prazo disponível.",
  },
  // ---------------- LP7 ----------------
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: "O supervisor afirmou que o setor era extenso e que a equipe precisava de reforço para concluir as visitas no prazo. Ele pediu que os recenseadores registrassem, ao fim de cada dia, os endereços não localizados, de modo que nenhum estabelecimento ficasse sem uma segunda tentativa de visita antes do encerramento da coleta no município.\n\nNa frase “O supervisor afirmou que o setor era extenso”, a palavra “que” classifica-se como:",
    correct: "conjunção integrante, pois introduz uma oração que completa o sentido do verbo “afirmou”.",
    distractors: ["pronome relativo, pois retoma o substantivo “supervisor” e exerce função de sujeito da oração seguinte.", "pronome interrogativo, pois introduz uma pergunta indireta sobre a extensão do setor.", "advérbio de intensidade, pois reforça o sentido do adjetivo “extenso” na frase.", "preposição, pois liga o verbo “afirmou” ao seu complemento nominal."],
    explanation: "Depois do verbo “afirmou”, o “que” introduz a oração “que o setor era extenso”, que funciona como objeto direto de “afirmou” — afirmou isso —; trata-se, portanto, de conjunção integrante. A pegadinha é confundi-lo com o pronome relativo “que”, que retoma um substantivo antecedente e exerce função sintática dentro da oração que introduz, como em “o setor que foi visitado”. Na frase do texto, não há antecedente nominal retomado nem pergunta indireta, e o “que” não intensifica o adjetivo “extenso” nem liga termos como preposição: sua única função é integrar a oração subordinada à principal.",
  },
  // ---------------- LP8 ----------------
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: "Na ata da reunião de sexta-feira, ficou registrado o balanço da coleta nos povoados do interior do município. Ainda ______ três povoados sem nenhuma visita concluída, e ______ duas semanas que a estrada de acesso à região mais afastada estava interditada por causa de um deslizamento de encosta.\n\nAs formas verbais que preenchem corretamente as lacunas, na ordem em que aparecem, são:",
    correct: "havia — fazia",
    distractors: ["haviam — fazia", "havia — faziam", "haviam — faziam", "houveram — fizeram"],
    explanation: "Os verbos “haver”, no sentido de existir, e “fazer”, indicando tempo decorrido, são impessoais e permanecem na terceira pessoa do singular: “havia três povoados” e “fazia duas semanas”. A pegadinha é fazê-los concordar com o substantivo que os acompanha, escrevendo “haviam povoados” e “faziam duas semanas”, concordância atraída pelo plural de “povoados” e de “semanas”, mas reprovada pela norma culta. Também é inadequado o pretérito perfeito “houveram” e “fizeram”, que, além de pluralizar indevidamente os verbos impessoais, deslocaria o registro da ata para um fato pontual e encerrado.",
  },
  // ---------------- LP8 ----------------
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: "Na entrada do posto de coleta, um aviso orientava os visitantes sobre o acesso à sala onde ficavam guardados os equipamentos. A supervisora pediu que o texto do aviso fosse revisto, pois a concordância entre o adjetivo e o substantivo a que ele se refere é um dos pontos mais cobrados em comunicações oficiais e também em provas de língua portuguesa.\n\nAssinale a alternativa em que a concordância nominal está inteiramente correta:",
    correct: "“É proibida a entrada de pessoas não autorizadas na sala de equipamentos.”",
    distractors: ["“É proibido a entrada de pessoas não autorizadas na sala de equipamentos.”", "“É proibida entrada de pessoas não autorizadas na sala de equipamentos, sem exceção alguma.”", "“São proibida a entrada de pessoas não autorizadas na sala de equipamentos.”", "“É proibidas a entrada de pessoas não autorizadas na sala de equipamentos.”"],
    explanation: "Quando o adjetivo “proibido” vem acompanhado de substantivo determinado por artigo, ele concorda com esse substantivo: “é proibida a entrada”, com “proibida” no feminino singular, concordando com “entrada”. A pegadinha é manter a forma masculina invariável, “é proibido a entrada”, construção só aceita quando o substantivo não é determinado, como em “é proibido entrada de estranhos”. Também são incorretas as formas que pluralizam o verbo ou o adjetivo sem correspondente no substantivo, como “são proibida” e “é proibidas”, que rompem a concordância nominal exigida pela norma culta em comunicações oficiais.",
  },
  // ---------------- LP9 ----------------
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: "A equipe chegou ao povoado no início da manhã e foi direto ao encontro das lideranças locais, que já aguardavam na associação de moradores. O supervisor explicou que o atraso da véspera implicaria a reorganização de todo o roteiro da semana e pediu a colaboração de todos para indicar os melhores horários de visita a cada família.\n\nO emprego dos verbos “chegar”, “ir” e “implicar” no texto está correto porque:",
    correct: "“chegar” e “ir” pedem a preposição “a” para indicar destino, e “implicar”, no sentido de acarretar, é transitivo direto.",
    distractors: ["“chegar” e “ir” pedem a preposição “em” para indicar destino, e “implicar” exige a preposição “em” antes do complemento.", "“chegar” dispensa preposição, “ir” pede a preposição “para” e “implicar” é verbo impessoal sem complemento.", "os três verbos são transitivos indiretos e exigem a mesma preposição diante de seus complementos.", "“ir ao encontro de” significa o mesmo que “ir de encontro a”, e ambos indicam oposição às lideranças."],
    explanation: "Os verbos de movimento “chegar” e “ir”, indicando destino, regem a preposição “a”: “chegou ao povoado” e “foi ao encontro das lideranças”, expressão que significa ir em direção a alguém, e não contra alguém — sentido de “ir de encontro a”. Já “implicar”, no sentido de acarretar ou trazer como consequência, é transitivo direto: “implicaria a reorganização”, sem preposição. A pegadinha é empregar “chegar em” e “implicar em”, regências frequentes na fala cotidiana, mas reprovadas em prova de norma culta, ou tratar os três verbos como se exigissem a mesma preposição diante de seus complementos.",
  },
  // ---------------- LP9 ----------------
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: "Antes de sair do posto, o recenseador lembrou-se de conferir a bateria do aparelho e informou a supervisora do atraso previsto para o retorno, por causa da distância até o último estabelecimento do setor. A supervisora registrou o aviso e recomendou que ele também se lembrasse do documento de identificação, exigido na abordagem às famílias.\n\nO emprego dos verbos “lembrar-se” e “informar” no texto está correto porque:",
    correct: "“lembrar-se” é pronominal e pede a preposição “de”, e “informar” admite informar alguém de alguma coisa.",
    distractors: ["“lembrar-se” dispensa a preposição “de”, e “informar” só admite informar alguma coisa, sem indicar a pessoa.", "“lembrar-se” pede a preposição “em”, e “informar” exige a preposição “para” antes da pessoa informada.", "os dois verbos são pronominais e devem ser empregados sempre com o pronome “se” e sem preposição.", "“informar a supervisora do atraso” deveria ser “informar à supervisora o atraso”, única construção aceita pela norma."],
    explanation: "O verbo “lembrar-se”, quando pronominal, exige a preposição “de” antes do complemento: “lembrou-se de conferir”, “lembrasse do documento”. Já “informar” admite duas construções igualmente corretas: informar alguém de alguma coisa e informar alguma coisa a alguém; no texto, emprega-se a primeira, “informou a supervisora do atraso”. A pegadinha é declarar incorreta uma dessas construções, como se só existisse “informar à supervisora o atraso”, ou suprimir a preposição de “lembrar-se”, escrevendo “lembrou-se conferir”. Também não é verdade que os dois verbos sejam pronominais: “informar” não leva pronome “se” nessa construção.",
  },
  // ---------------- LP10 ----------------
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: "A associação de produtores do povoado cedeu o salão para a apresentação dos resultados parciais da coleta, marcada para o fim da tarde. O supervisor combinou que, quando os produtores ______ ao salão, a equipe iniciaria a apresentação, sem esperar pelos retardatários. Se a chuva ______ antes do horário, porém, o encontro seria transferido para a manhã do dia seguinte.\n\nAs formas verbais que preenchem corretamente as lacunas, na ordem em que aparecem, são:",
    correct: "chegarem — apertar",
    distractors: ["chegarem — apertará", "chegariam — apertar", "chegassem — apertaria", "chegarão — apertasse"],
    explanation: "Depois da conjunção “quando”, com referência a um fato futuro ainda não realizado, emprega-se o futuro do subjuntivo: “quando os produtores chegarem ao salão”. Na segunda lacuna, a conjunção condicional “se”, também voltada ao futuro, pede a mesma forma: “se a chuva apertar”, com o infinitivo flexionado coincidente, nesse verbo regular, com o futuro do subjuntivo. A pegadinha é usar o futuro do indicativo depois de “quando” e de “se”, escrevendo “quando chegarão” ou “se apertará”, ou deslocar a hipótese para o passado com “chegassem” e “apertasse”, tempos incompatíveis com o encontro ainda por acontecer.",
  },
  // ---------------- LP10 ----------------
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: "Durante a reunião de planejamento, a coordenadora advertiu que, se algum imprevisto ______ no acesso ao setor mais afastado, a equipe deveria comunicar o posto imediatamente, em vez de tentar resolver o problema sozinha. Ela acrescentou que, na semana anterior, já ______ um atraso semelhante por causa da queda de uma árvore sobre a estrada.\n\nAs formas verbais que preenchem corretamente as lacunas, na ordem em que aparecem, são:",
    correct: "intervier — houvera",
    distractors: ["intervir — houvera", "intervier — haveria", "intervisse — houvera", "intervirá — houve-se"],
    explanation: "O verbo “intervir” conjuga-se como o verbo “vir”, do qual deriva: no futuro do subjuntivo, a forma é “intervier”, como em “se ele vier”. Por isso, a frase correta é “se algum imprevisto intervier”. Na segunda lacuna, o fato anterior a outro fato passado pede o pretérito mais-que-perfeito de “haver”: “já houvera um atraso semelhante”. A pegadinha é conjugar “intervir” como verbo regular, produzindo “intervir” como futuro do subjuntivo ou “intervisse” como imperfeito do subjuntivo, formas inexistentes. Também é inadequado o futuro do pretérito “haveria”, que expressaria hipótese, e não o fato já ocorrido na semana anterior.",
  },
  // ---------------- LP11 ----------------
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: "Na parede da sala de treinamento, um cartaz resumia as regras de sigilo que deveriam orientar todo o trabalho de campo da equipe. A coordenadora fez questão de redigir o cartaz na norma culta, inclusive quanto à colocação pronominal em frases negativas, nas quais uma palavra atrativa precede o verbo e determina a posição do pronome oblíquo.\n\nAssinale a alternativa em que a colocação pronominal está inteiramente correta:",
    correct: "“Não se divulgam, em hipótese alguma, as respostas individuais dos produtores.”",
    distractors: ["“Não divulgam-se, em hipótese alguma, as respostas individuais dos produtores.”", "“Não se divulgam-se, em hipótese alguma, as respostas individuais dos produtores.”", "“Divulgam não se, em hipótese alguma, as respostas individuais dos produtores.”", "“Não divulgam, em hipótese alguma, se as respostas individuais dos produtores.”"],
    explanation: "Em frases negativas, a palavra “não” atrai o pronome oblíquo para antes do verbo, configurando a próclise obrigatória: “Não se divulgam as respostas”. A pegadinha é empregar a ênclise, “Não divulgam-se”, como se a negação não exercesse atração sobre o pronome, erro comum de quem generaliza a posição do pronome em frases afirmativas. Também são incorretas as construções que duplicam o pronome, deslocam a negação para depois do verbo ou inserem o “se” entre o verbo e o seu sujeito, rompendo a estrutura da oração e a colocação pronominal recomendada pela norma culta.",
  },
  // ---------------- LP11 ----------------
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: "Em um relatório de campo, o recenseador descreveu duas comunidades visitadas na mesma semana. Na primeira, próxima à sede do município, as famílias cultivavam hortaliças para a feira local. Na segunda, situada às margens do rio, predominava a pesca artesanal. Ao concluir, ele comparou as duas realidades e observou que esta dependia mais do regime das águas do que aquela.\n\nNo trecho final, os pronomes demonstrativos “esta” e “aquela” referem-se, respectivamente, a:",
    correct: "à comunidade ribeirinha, mencionada por último, e à comunidade próxima à sede, mencionada primeiro.",
    distractors: ["à comunidade próxima à sede, mencionada primeiro, e à comunidade ribeirinha, mencionada por último.", "às duas comunidades ao mesmo tempo, sem distinção entre a primeira e a segunda mencionadas.", "à feira local e ao regime das águas, mencionados no fim de cada período do relatório.", "ao relatório de campo e à semana de visitas, mencionados no início do texto."],
    explanation: "Na comparação final do relatório, “esta” retoma o elemento mencionado por último, a comunidade ribeirinha, dependente do regime das águas, enquanto “aquela” retoma o elemento mencionado primeiro, a comunidade próxima à sede, voltada às hortaliças para a feira. A pegadinha é inverter as referências, atribuindo a dependência do rio à comunidade da sede, leitura que contraria a descrição feita nos períodos anteriores. Os demonstrativos não se referem à feira nem ao regime das águas, que são apenas elementos das descrições, e tampouco designam as duas comunidades indistintamente: sua função é justamente distingui-las na comparação.",
  },
];

const counters = new Map<string, number>();

export const IBGE_CES2_PORTUGUES: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-ces2-lp${topicNumber}-${String(next).padStart(2, '0')}`,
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
