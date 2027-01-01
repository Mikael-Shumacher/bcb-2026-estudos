import { Question } from '../types';

/**
 * Questões difíceis autorais de Língua Portuguesa, estilo Cesgranrio,
 * para o IBGE Recenseador (LP1–LP11): texto curto de campo/censo +
 * interpretação fina ou gramática em contexto, alternativas próximas
 * e apenas uma defensável. A posição do gabarito rotaciona (index % 5).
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
    statement: '“Embora o acesso ao povoado ribeirinho estivesse autorizado desde a segunda-feira, a equipe só iniciou as entrevistas na quarta, quando a ponte provisória passou a suportar o peso do veículo. Até lá, limitou-se a atualizar, no posto, a lista de endereços do setor.” Do texto, conclui-se corretamente que:',
    correct: 'o início das entrevistas foi adiado por uma limitação de transporte, e não por falta de autorização, sem que o trabalho preparatório fosse interrompido.',
    distractors: [
      'a autorização de acesso só foi concedida na quarta-feira, após a liberação da ponte provisória.',
      'a equipe permaneceu inativa entre segunda e quarta-feira, aguardando a liberação do acesso.',
      'a lista de endereços foi atualizada nas residências do povoado antes do início das entrevistas.',
      'as entrevistas começaram na segunda-feira, mas só foram concluídas na quarta, com a chegada do veículo.',
    ],
    explanation: 'O conector “embora” opõe autorização (existente desde segunda) e início tardio, cuja causa é explicitada: a ponte só suportou o veículo na quarta. Logo, o entrave foi logístico, não administrativo. A alternativa mais atraente, a da autorização tardia, inverte o texto: quem foi “liberada” na quarta foi a passagem do veículo, não o acesso, já autorizado. E “limitou-se a atualizar a lista no posto” prova que não houve inatividade nem atualização nas residências.',
  },
  {
    topicId: 'ibge-rec-pt-01', topicTitle: LP1,
    statement: '“Registrar ausência não equivale a registrar recusa: na primeira, ninguém é encontrado no domicílio; na segunda, há contato e negativa expressa do morador. Confundir os códigos distorce o acompanhamento, pois só a recusa demanda mediação da supervisão antes de uma nova tentativa.” Segundo o texto, a distinção entre os dois códigos é relevante porque:',
    correct: 'cada código descreve uma situação distinta e desencadeia uma conduta posterior diferente, cabendo a mediação da supervisão apenas no caso de recusa.',
    distractors: [
      'ambos os códigos indicam contato com o morador, diferindo apenas quanto ao horário da visita registrada.',
      'a ausência, por revelar negativa expressa, é o código que exige mediação da supervisão antes do retorno.',
      'a recusa deve ser registrada sempre que ninguém é encontrado, para que a supervisão autorize nova tentativa.',
      'os dois códigos produzem o mesmo efeito no acompanhamento, servindo a distinção apenas para fins estatísticos.',
    ],
    explanation: 'O texto define ausência como não encontrar ninguém e recusa como contato com negativa expressa, e liga a consequência prática — mediação da supervisão — somente à recusa. A alternativa mais atraente é a que atribui a mediação à ausência: ela troca os referentes, erro clássico de leitura. As demais negam o que o texto afirma: não há contato na ausência, e a confusão dos códigos “distorce o acompanhamento”, ou seja, os efeitos não são os mesmos.',
  },

  // ---------------- LP2 Significação ----------------
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: '“Ao encerrar a entrevista, a recenseadora percebeu que a informação sobre a área plantada ficara vaga: o produtor ora falava em três hectares, ora em cinco, sem indicar qual cultura ocupava cada parte.” No contexto, o vocábulo “vaga” significa:',
    correct: 'imprecisa, sem exatidão.',
    distractors: [
      'desocupada, sem moradores.',
      'disponível, ainda não preenchida.',
      'ociosa, sem atividade produtiva.',
      'livre, sem qualquer impedimento.',
    ],
    explanation: '“Vago” é homônimo: pode significar desocupado/disponível (vaga de emprego, casa vaga) ou impreciso (resposta vaga). Aqui, quem está “vaga” é a informação, e o próprio texto a explica: valores oscilantes, sem detalhamento por cultura — logo, imprecisão. A alternativa mais atraente, “disponível, ainda não preenchida”, importa o sentido de vaga (lugar livre), incompatível com uma informação já prestada, porém sem exatidão. O contexto, e não o dicionário isolado, decide o sentido.',
  },
  {
    topicId: 'ibge-rec-pt-02', topicTitle: LP2,
    statement: '“O manual recomenda que eventuais divergências entre o mapa e a realidade do terreno sejam comunicadas à supervisão, ainda que pareçam pequenas.” No trecho, “eventuais” equivale a:',
    correct: 'possíveis, que porventura ocorram.',
    distractors: [
      'frequentes, que se repetem com regularidade.',
      'certas, cuja ocorrência já foi confirmada.',
      'graves, capazes de comprometer a coleta.',
      'recentes, surgidas nas últimas visitas ao setor.',
    ],
    explanation: '“Eventual” significa possível, contingente, que pode ou não acontecer — e não “frequente”, sentido que o uso coloquial lhe atribui e que constitui a alternativa mais atraente. O manual trata de divergências hipotéticas (“sejam comunicadas”, “ainda que pareçam pequenas”), sem afirmar que ocorram sempre nem que já tenham sido confirmadas. Também nada no trecho fala de gravidade ou de recência: o adjetivo qualifica apenas a possibilidade de ocorrência.',
  },

  // ---------------- LP3 Pontuação ----------------
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: 'Na reunião de alinhamento, o supervisor registrou a decisão sobre a rota do dia seguinte. Assinale a alternativa em que a pontuação está inteiramente correta.',
    correct: 'A supervisora, após conferir o mapa do setor, autorizou a saída da equipe para a comunidade ribeirinha.',
    distractors: [
      'A supervisora, após conferir o mapa do setor autorizou a saída da equipe para a comunidade ribeirinha.',
      'A supervisora após conferir o mapa do setor, autorizou a saída da equipe para a comunidade ribeirinha.',
      'A supervisora, após conferir, o mapa do setor autorizou a saída da equipe para a comunidade ribeirinha.',
      'A supervisora após, conferir o mapa do setor, autorizou a saída da equipe para a comunidade ribeirinha.',
    ],
    explanation: 'A expressão “após conferir o mapa do setor” é um adjunto adverbial intercalado entre sujeito e verbo, e por isso deve vir isolado por duas vírgulas: uma ao abrir e outra ao fechar o intercalamento. A alternativa mais atraente é a que traz só a segunda vírgula (“...do setor, autorizou”): ela separa indevidamente o sujeito (com seu adjunto) do verbo “autorizou”, o que a norma veda. A que traz só a primeira vírgula deixa o intercalamento sem fechamento, e as demais deslocam a vírgula para dentro da expressão.',
  },
  {
    topicId: 'ibge-rec-pt-03', topicTitle: LP3,
    statement: 'Um relatório de campo destacava, com travessões, a composição da equipe deslocada ao distrito. Assinale a alternativa em que o emprego dos travessões está correto.',
    correct: 'A equipe — composta por quatro recenseadores e um supervisor — partiu ao amanhecer para o distrito vizinho.',
    distractors: [
      'A equipe — composta por quatro recenseadores e um supervisor, partiu ao amanhecer para o distrito vizinho.',
      'A equipe, composta por quatro recenseadores e um supervisor — partiu ao amanhecer para o distrito vizinho.',
      'A equipe — composta por quatro recenseadores e um supervisor partiu — ao amanhecer para o distrito vizinho.',
      'A equipe composta — por quatro recenseadores e um supervisor — partiu ao amanhecer para o distrito vizinho.',
    ],
    explanation: 'O trecho “composta por quatro recenseadores e um supervisor” é um aposto explicativo intercalado e deve ser isolado por um par de sinais da mesma natureza: dois travessões (ou duas vírgulas). Misturar travessão de abertura com vírgula de fechamento — a alternativa mais atraente, por parecer “fechar” o aposto — quebra o paralelismo da pontuação. As demais deslocam o segundo travessão, fazendo o aposto invadir o verbo “partiu” ou começar no meio da expressão, o que desorganiza a frase.',
  },

  // ---------------- LP4 Estrutura e sequência lógica ----------------
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: '“A estrada principal estava alagada no trecho da baixada; ______, a equipe manteve o cronograma do dia, pois utilizou a trilha alta indicada no descritivo do setor.” O conectivo que preenche a lacuna mantendo a relação lógica do período é:',
    correct: 'ainda assim',
    distractors: [
      'portanto',
      'por conseguinte',
      'em razão disso',
      'logo',
    ],
    explanation: 'Entre o alagamento e a manutenção do cronograma há contraste/concessão: apesar do obstáculo, o plano foi cumprido graças à trilha alternativa — relação expressa por “ainda assim”. Os demais conectivos são conclusivos e indicariam que o alagamento causou a manutenção do cronograma, o que é ilógico; “portanto” é o mais atraente por ser o conectivo conclusivo mais comum em provas, mas aqui a segunda oração não decorre da primeira: ela a contraria. A causa real do cumprimento é a trilha alta, introduzida por “pois”.',
  },
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: 'Considere os fragmentos de uma orientação de abordagem domiciliar:\nI. Aplicar o questionário, registrando as respostas sem alterá-las.\nII. Identificar-se, apresentando o crachá e o nome da instituição.\nIII. Agradecer a colaboração e informar que os dados serão transmitidos com sigilo.\nIV. Explicar a finalidade da visita e o caráter sigiloso das informações.\n\nA sequência lógica dos fragmentos é:',
    correct: 'II – IV – I – III',
    distractors: [
      'IV – II – I – III',
      'II – I – IV – III',
      'II – IV – III – I',
      'IV – I – II – III',
    ],
    explanation: 'A progressão da abordagem é: primeiro o recenseador se identifica (II), depois explica a finalidade e o sigilo (IV), só então aplica o questionário (I) e, ao final, agradece e reforça a transmissão sigilosa (III). A alternativa mais atraente começa pela explicação da finalidade (IV – II), mas ninguém explica o motivo da visita antes de dizer quem é; outra antecipa o questionário (II – I), invertendo explicação e coleta. O agradecimento com a informação sobre a transmissão só faz sentido após as respostas registradas.',
  },
  {
    topicId: 'ibge-rec-pt-04', topicTitle: LP4,
    statement: '“______ o informante estivesse ausente no horário combinado, a equipe registrou a ocorrência no aparelho e agendou o retorno para o período da tarde.” Para que o período expresse relação de concessão, a lacuna deve ser preenchida por:',
    correct: 'Embora',
    distractors: [
      'Porque',
      'Para que',
      'À medida que',
      'Visto que',
    ],
    explanation: 'Concessão é admitir um fato contrário sem que ele impeça o fato principal: a ausência não impediu o registro nem o agendamento. “Embora” é a conjunção concessiva por excelência e rege o subjuntivo, daí “estivesse”. A alternativa mais atraente, “porque”, expressaria causa e ainda exigiria o indicativo (“estava ausente”), incompatível com a forma verbal dada; “para que” indica finalidade e “visto que”, causa. “À medida que” marca proporcionalidade temporal, também estranha ao sentido do período.',
  },

  // ---------------- LP5 Ortografia oficial ----------------
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: '“Na ______ de treinamento da manhã, discutiu-se a ______ dos limites de cada setor e a ______ exigida de quem lida com informações sigilosas dos moradores.” As palavras que completam corretamente as lacunas são, respectivamente:',
    correct: 'sessão – descrição – discrição',
    distractors: [
      'seção – descrição – discrição',
      'sessão – discrição – descrição',
      'cessão – descrição – discrição',
      'sessão – descrição – descrição',
    ],
    explanation: 'São três homófonos/parônimos: “sessão” é a reunião ou período de trabalho (a de treinamento); “seção” é divisão/repartição e “cessão”, ato de ceder. “Descrição” é o ato de descrever — aqui, os limites do setor —, enquanto “discrição” é reserva, qualidade exigida diante de dados sigilosos. A alternativa mais atraente troca apenas a primeira palavra por “seção”, grafia comum em repartições, mas o contexto é o de uma reunião de treinamento, não o de um setor administrativo.',
  },
  {
    topicId: 'ibge-rec-pt-05', topicTitle: LP5,
    statement: '“O ______ estado da ponte fez a equipe agir ______ na travessia: ______ não houvesse alternativa segura, voltaria ao posto e registraria a ocorrência.” As palavras que completam corretamente as lacunas são, respectivamente:',
    correct: 'mau – mal – se não',
    distractors: [
      'mal – mau – senão',
      'mau – mal – senão',
      'mal – mal – se não',
      'mau – mau – se não',
    ],
    explanation: '“Mau” é adjetivo (oposto de bom) e qualifica “estado”; “mal” é advérbio (oposto de bem) e modifica o verbo “agir”. Na terceira lacuna, “se não” é a conjunção condicional “se” seguida da negação “não” — equivale a “caso não houvesse” —, ao passo que “senão”, junto, significa “caso contrário/do contrário” e não cabe antes de “houvesse”. A alternativa mais atraente é a que acerta mau/mal, mas escreve “senão”, erro frequente porque as duas formas soam idênticas; a análise sintática da oração condicional desfaz a dúvida.',
  },

  // ---------------- LP6 Acentuação gráfica ----------------
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: '“Ontem, a equipe não ______ concluir o setor da margem esquerda; hoje, os recenseadores ______ pelo acesso norte e ______ até o meio-dia para fechar as entrevistas pendentes.” As formas que completam corretamente as lacunas, quanto à acentuação, são, respectivamente:',
    correct: 'pôde – vêm – têm',
    distractors: [
      'pode – vem – tem',
      'pôde – vem – têm',
      'pode – vêm – tem',
      'pôde – vêm – tem',
    ],
    explanation: 'São acentos diferenciais mantidos pelo Acordo: “pôde” (pretérito, ontem) distingue-se de “pode” (presente); “vêm” e “têm”, com acento circunflexo, são as terceiras pessoas do plural de vir e ter, contra “vem” e “tem”, do singular. Como os sujeitos são “os recenseadores” (plural), exigem-se “vêm” e “têm”. A alternativa mais atraente acerta “pôde” e “vêm”, mas deixa “tem” no singular, rompendo a concordância com o sujeito plural expresso na frase.',
  },
  {
    topicId: 'ibge-rec-pt-06', topicTitle: LP6,
    statement: 'No registro de pendências do posto, apenas uma frase está inteiramente correta quanto à acentuação gráfica. Assinale-a.',
    correct: 'O recenseador anotou o item pendente, conferiu os itens restantes e seguiu para o município vizinho.',
    distractors: [
      'O recenseador anotou o ítem pendente, conferiu os itens restantes e seguiu para o município vizinho.',
      'O recenseador anotou o item pendente, conferiu os ítens restantes e seguiu para o município vizinho.',
      'O recenseador anotou o item pendente, conferiu os itens restantes e seguiu para o municipio vizinho.',
      'O ônibus da equipe aguardava junto à arvore da praça, próximo ao córrego do distrito.',
    ],
    explanation: '“Item” e “itens” são paroxítonas terminadas em -m/-ns e não recebem acento; “município”, proparoxítona, é sempre acentuado. A alternativa mais atraente é a que acentua “ítem” por analogia com a pronúncia, mas nenhuma regra manda acentuar paroxítona terminada em -em. “Municipio” sem acento viola a regra das proparoxítonas, e “arvore” também é proparoxítona (ár-vo-re), devendo ser acentuada, ao contrário do que traz a última frase.',
  },

  // ---------------- LP7 Classes de palavras ----------------
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: '“O supervisor conferiu o mapa atualizado e o entregou à equipe antes da saída para o setor.” Na frase, o vocábulo “o” destacado em “o entregou” classifica-se como:',
    correct: 'pronome pessoal oblíquo átono, objeto direto de “entregou”.',
    distractors: [
      'artigo definido, determinante do substantivo seguinte.',
      'pronome demonstrativo, equivalente a “aquele”.',
      'preposição, ligando o verbo ao seu complemento.',
      'advérbio de intensidade, reforçando a ação de entregar.',
    ],
    explanation: 'A classe depende da função: os dois primeiros “o” acompanham substantivos (“o supervisor”, “o mapa”) e são artigos; o terceiro substitui “o mapa” e funciona como objeto direto de “entregou” (entregou o quê? — o mapa), sendo pronome pessoal oblíquo átono. A alternativa mais atraente é “artigo definido”, pela identidade de forma com os anteriores, mas artigo não pode exercer função de objeto nem vir imediatamente antes do verbo sem substantivo que determine. Demonstrativo seria “o” com valor de “aquele”, o que não ocorre aqui.',
  },
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: '“O coordenador afirmou que o setor que seria visitado na sexta-feira exigia reforço de pessoal.” Na frase, os dois vocábulos “que” classificam-se, respectivamente, como:',
    correct: 'conjunção integrante e pronome relativo.',
    distractors: [
      'pronome relativo e conjunção integrante.',
      'conjunção integrante e conjunção integrante.',
      'pronome relativo e pronome relativo.',
      'conjunção explicativa e pronome relativo.',
    ],
    explanation: 'O primeiro “que” introduz a oração subordinada substantiva objetiva direta (“afirmou o quê?”) e é conjunção integrante: não exerce função sintática dentro da oração. O segundo retoma o antecedente “setor” e funciona como sujeito de “seria visitado”, sendo pronome relativo (equivale a “o qual”). A alternativa mais atraente inverte a ordem, tentação de quem classifica pela posição; o teste decisivo é a substituição: só o segundo “que” pode ser trocado por “o qual” sem prejuízo do sentido.',
  },
  {
    topicId: 'ibge-rec-pt-07', topicTitle: LP7,
    statement: '“O recenseador voltou só ao posto no fim da tarde, pois só faltava um endereço para encerrar o setor.” Os vocábulos “só”, na ordem em que aparecem, classificam-se como:',
    correct: 'adjetivo e advérbio.',
    distractors: [
      'advérbio e adjetivo.',
      'advérbio e advérbio.',
      'adjetivo e adjetivo.',
      'preposição e advérbio.',
    ],
    explanation: 'O primeiro “só” equivale a “sozinho”, qualifica o recenseador e é adjetivo (predicativo do sujeito); o segundo equivale a “somente/apenas”, restringe o sentido de “faltava um endereço” e é advérbio de exclusão. A alternativa mais atraente classifica ambos como advérbios, por ser esse o emprego mais frequente da palavra, mas advérbio não caracteriza pessoa: quem voltou “sozinho” foi o recenseador. A substituição por “sozinho” e por “somente”, respectivamente, confirma as duas classes.',
  },

  // ---------------- LP8 Concordância nominal e verbal ----------------
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: 'Ao relatar a situação do setor ribeirinho, o supervisor redigiu quatro frases. Assinale a única em que a concordância verbal está correta.',
    correct: 'Há dois dias não há registros novos no setor, e faz três semanas que a ponte provisória foi instalada.',
    distractors: [
      'Haviam dois dias que não haviam registros novos no setor, e fazem três semanas que a ponte foi instalada.',
      'Há dois dias não haviam registros novos no setor, e faz três semanas que a ponte provisória foi instalada.',
      'Fazem dois dias que não há registros novos no setor, e há três semanas que a ponte provisória foi instalada.',
      'Há dois dias não há registros novos no setor, e fazem três semanas que a ponte provisória foi instalada.',
    ],
    explanation: '“Haver” com sentido de existir ou de tempo decorrido é impessoal e fica na terceira pessoa do singular (“há registros”, “há dois dias”), assim como “fazer” indicando tempo (“faz três semanas”). A alternativa mais atraente é a que mantém “há” correto, mas flexiona “fazem três semanas”, atraída pelo plural do complemento; verbos impessoais, porém, não têm sujeito com que concordar. Quem quiser o plural deve trocar o verbo: “existem registros”, “passaram-se três semanas”.',
  },
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: '“Seguem ______ as cópias do mapa do setor, conferidas pelas ______ supervisoras, que ______ assinaram o relatório de entrega.” As palavras que completam corretamente as lacunas, quanto à concordância nominal, são, respectivamente:',
    correct: 'anexas – próprias – mesmas',
    distractors: [
      'anexo – próprias – mesmas',
      'anexas – próprio – mesmo',
      'anexas – próprias – mesmo',
      'anexo – próprio – mesmo',
    ],
    explanation: '“Anexo” é adjetivo e concorda com “as cópias” (anexas); “próprias” concorda com “supervisoras”; e “mesmas”, referindo-se às supervisoras (“elas mesmas”), também vai ao feminino plural. As formas invariáveis “anexo”, “próprio” e “mesmo” só aparecem em locuções como “em anexo” ou com valor adverbial (“mesmo assim”). A alternativa mais atraente mantém “anexas” e “próprias”, mas usa “mesmo” invariável, como se fosse advérbio; aqui, porém, ele reforça o sujeito feminino plural e deve concordar com ele.',
  },
  {
    topicId: 'ibge-rec-pt-08', topicTitle: LP8,
    statement: 'No balanço da coleta no povoado, apenas uma frase respeita a concordância verbal. Assinale-a.',
    correct: 'Mais de um informante pediu retorno no período da tarde, e um ou outro endereço ficou pendente para o dia seguinte.',
    distractors: [
      'Mais de um informante pediram retorno no período da tarde, e um ou outro endereço ficou pendente para o dia seguinte.',
      'Mais de um informante pediu retorno no período da tarde, e um ou outro endereço ficaram pendentes para o dia seguinte.',
      'Mais de um informantes pediu retorno no período da tarde, e um ou outro endereços ficou pendente para o dia seguinte.',
      'Mais de um informante pediram retorno no período da tarde, e um ou outro endereço ficaram pendentes para o dia seguinte.',
    ],
    explanation: 'Com a expressão “mais de um” seguida de substantivo no singular, o verbo fica no singular (“mais de um informante pediu”), pois o núcleo é “um”; o plural só surgiria com reciprocidade (“mais de um recenseador se cumprimentaram”). Da mesma forma, “um ou outro endereço” tem núcleo singular e pede “ficou pendente”. A alternativa mais atraente pluraliza apenas o primeiro verbo, guiada pela ideia de quantidade maior que um; a concordância, contudo, faz-se com a forma gramatical do sujeito, não com a noção.',
  },

  // ---------------- LP9 Regência nominal e verbal ----------------
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: '“A equipe assistiu ______ reunião de alinhamento, obedeceu ______ orientações do supervisor e preferiu o acesso norte ______ acesso sul, mais alagado.” As formas que completam corretamente as lacunas são, respectivamente:',
    correct: 'à – às – ao',
    distractors: [
      'a – as – ao',
      'à – as – do que ao',
      'a – às – do que o',
      'à – às – do que ao',
    ],
    explanation: '“Assistir”, no sentido de presenciar, é transitivo indireto (assistir a); “obedecer” também exige a preposição “a” (obedecer a); e “preferir” constrói-se com objeto direto e indireto — preferir uma coisa a outra —, sem o “mais” e sem “do que”. Como os complementos são femininos definidos (“a reunião”, “as orientações”), ocorre crase: à, às; e “ao acesso sul” funde preposição e artigo masculino. A alternativa mais atraente acerta as crases, mas escreve “preferiu... do que ao”, contaminação da construção comparativa, vedada com esse verbo.',
  },
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: 'No relatório de deslocamento ao distrito, apenas uma frase está correta quanto à regência verbal. Assinale-a.',
    correct: 'O atraso da balsa implicou a remarcação das visitas, e a equipe só chegou ao povoado ao entardecer.',
    distractors: [
      'O atraso da balsa implicou na remarcação das visitas, e a equipe só chegou ao povoado ao entardecer.',
      'O atraso da balsa implicou a remarcação das visitas, e a equipe só chegou no povoado ao entardecer.',
      'O atraso da balsa implicou na remarcação das visitas, e a equipe só chegou no povoado ao entardecer.',
      'O atraso da balsa implicou em remarcar as visitas, e a equipe só chegou até no povoado ao entardecer.',
    ],
    explanation: '“Implicar”, no sentido de acarretar, é transitivo direto: implica alguma coisa, sem a preposição “em” — “implicar em” só vale para o sentido de envolver-se/comprometer-se. E “chegar”, indicando destino, rege a preposição “a” (chegar ao povoado), não “em”, uso coloquial. A alternativa mais atraente é a que corrige apenas um dos dois desvios (“implicou na remarcação”, mantendo o restante certo): em prova de regência, cada verbo deve ser conferido separadamente, pois o erro pode estar em qualquer um deles.',
  },
  {
    topicId: 'ibge-rec-pt-09', topicTitle: LP9,
    statement: '“Ciente ______ riscos da travessia, o supervisor, favorável ______ adiamento da rota, declarou-se avesso ______ improvisação em campo.” As formas que completam corretamente as lacunas são, respectivamente:',
    correct: 'dos – ao – à',
    distractors: [
      'dos – ao – a',
      'de os – a o – à',
      'dos – a – à',
      'com os – ao – à',
    ],
    explanation: 'Regência nominal: “ciente” exige a preposição “de” (ciente de alguma coisa), que se funde ao artigo em “dos riscos”; “favorável” exige “a” (favorável ao adiamento); e “avesso” também rege “a”, que diante de “a improvisação” produz crase: “avesso à improvisação”. A alternativa mais atraente acerta as duas primeiras e deixa apenas “a improvisação”, sem o acento grave — mas, havendo preposição “a” exigida pelo nome e artigo definido feminino, a crase é obrigatória, não facultativa.',
  },

  // ---------------- LP10 Verbos; vozes verbais ----------------
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: '“Conferiram-se os endereços pendentes durante a manhã, antes da saída das equipes.” A reescrita que mantém o sentido e a correção, na voz passiva analítica, é:',
    correct: 'Os endereços pendentes foram conferidos durante a manhã, antes da saída das equipes.',
    distractors: [
      'Os endereços pendentes foi conferido durante a manhã, antes da saída das equipes.',
      'Conferiu-se os endereços pendentes durante a manhã, antes da saída das equipes.',
      'Os endereços pendentes conferiram durante a manhã, antes da saída das equipes.',
      'Foram conferidos os endereços pendentes pela manhã seguinte, antes da saída das equipes.',
    ],
    explanation: '“Conferiram-se os endereços” é passiva sintética: o “se” é partícula apassivadora e “os endereços pendentes” é o sujeito paciente, no plural — daí o verbo no plural. Na passiva analítica, esse sujeito passa a acompanhar “ser” + particípio concordando com ele: “foram conferidos”. A alternativa mais atraente mantém a estrutura, mas no singular (“foi conferido”), como se “se” fosse sujeito indeterminado; se fosse, o verbo ficaria no singular e “os endereços” seria objeto — construção que a frase original, com “conferiram”, já descarta.',
  },
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: '“Se o informante ______ em casa no horário combinado, a equipe ______ a entrevista de imediato; caso contrário, ______ no dia seguinte, no mesmo horário.” As formas verbais que completam corretamente as lacunas são, respectivamente:',
    correct: 'estiver – fará – voltará',
    distractors: [
      'esteja – fará – voltará',
      'estiver – faria – voltará',
      'estaria – fará – voltaria',
      'estiver – fazia – voltava',
    ],
    explanation: 'A conjunção “se” com valor condicional voltado ao futuro exige o futuro do subjuntivo do verbo estar: “se estiver” (e não “esteja”, presente do subjuntivo, nem “estaria”, futuro do pretérito). A oração principal, que enuncia fato futuro dependente da condição, vai ao futuro do presente: “fará” e “voltará”. A alternativa mais atraente mistura “se estiver” com “faria”, combinação típica da fala, mas a correlação verbal da norma culta é: se + futuro do subjuntivo, principal no futuro do presente (ou imperativo).',
  },
  {
    topicId: 'ibge-rec-pt-10', topicTitle: LP10,
    statement: '“A supervisora tinha conferido os mapas do setor antes da saída das equipes.” A transposição correta para a voz passiva, sem alteração de tempo nem de sentido, é:',
    correct: 'Os mapas do setor tinham sido conferidos pela supervisora antes da saída das equipes.',
    distractors: [
      'Os mapas do setor foram conferidos pela supervisora antes da saída das equipes.',
      'Os mapas do setor eram conferidos pela supervisora antes da saída das equipes.',
      'Os mapas do setor tinham conferido a supervisora antes da saída das equipes.',
      'Os mapas do setor seriam conferidos pela supervisora antes da saída das equipes.',
    ],
    explanation: '“Tinha conferido” é o pretérito mais-que-perfeito composto do indicativo; na passiva analítica, o auxiliar “ser” deve assumir exatamente esse tempo: “tinham sido conferidos”, com o agente da passiva “pela supervisora”. A alternativa mais atraente, “foram conferidos”, está gramaticalmente correta como passiva, mas desloca o fato para o pretérito perfeito e apaga a anterioridade em relação à saída das equipes, que é justamente o valor do mais-que-perfeito. “Eram conferidos” indica hábito, e “seriam”, hipótese futura.',
  },

  // ---------------- LP11 Emprego dos pronomes ----------------
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: 'Ao orientar um recenseador recém-admitido sobre a entrega do material, o supervisor redigiu quatro frases. Assinale a única em que a colocação pronominal está de acordo com a norma culta.',
    correct: 'Nunca lhe entregaram o mapa do setor incompleto.',
    distractors: [
      'Lhe entregaram o mapa do setor incompleto ontem à tarde.',
      'Não entregaram-lhe o mapa do setor incompleto.',
      'Entregaram-lhe nunca o mapa do setor incompleto.',
      'Jamais entregaram-lhe o mapa do setor incompleto.',
    ],
    explanation: 'Palavras de sentido negativo (“nunca”, “não”, “jamais”) atraem o pronome oblíquo para antes do verbo — próclise obrigatória: “nunca lhe entregaram”. Por isso “não entregaram-lhe” e “jamais entregaram-lhe” estão erradas, embora a ênclise pareça mais formal e constitua a alternativa mais atraente. Também é vedado iniciar frase com pronome oblíquo átono (“Lhe entregaram...”), e “entregaram-lhe nunca” desloca o advérbio para posição inaceitável. Resta apenas a primeira frase.',
  },
  {
    topicId: 'ibge-rec-pt-11', topicTitle: LP11,
    statement: '“O mapa e o descritivo do setor foram entregues à equipe na véspera da coleta: este traz o perímetro descrito em texto, passo a passo; aquele apresenta o desenho das quadras e dos acessos.” No trecho, os pronomes demonstrativos “este” e “aquele” retomam, respectivamente:',
    correct: 'o descritivo e o mapa.',
    distractors: [
      'o mapa e o descritivo.',
      'o perímetro e o desenho das quadras.',
      'o descritivo e o perímetro.',
      'a equipe e o setor.',
    ],
    explanation: 'Quando dois elementos já mencionados são retomados, “este” refere-se ao último citado e “aquele”, ao primeiro. A ordem de menção foi “o mapa e o descritivo”; logo, “este” é o descritivo — o que combina com “perímetro descrito em texto” — e “aquele” é o mapa, o do “desenho das quadras”. A alternativa mais atraente inverte a correspondência, seguindo a ordem em que os pronomes aparecem em vez da ordem dos referentes; o conteúdo de cada oração (texto × desenho) confirma a leitura correta.',
  },
];

const counters = new Map<string, number>();

export const IBGE_HARD_PORTUGUES: Question[] = SEEDS.map((seed, index) => {
  const next = (counters.get(seed.topicId) ?? 0) + 1;
  counters.set(seed.topicId, next);
  const topicNumber = seed.topicId.slice(-2);
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-hard-lp${topicNumber}-${String(next).padStart(2, '0')}`,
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
