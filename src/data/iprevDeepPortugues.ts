import type { IbgeDeepContentMap } from './ibgeDeepTypes';
import type { StudyActivity } from '../types';

/**
 * Conteúdo aprofundado de Língua Portuguesa — IPREV-MA, Técnico
 * Previdenciário (Edital Unificado MA 01/2026, banca FCC).
 * 21 tópicos (G1.1–G1.21): os 11 da base comum (iprev-pt-base-01…11)
 * mais os 10 específicos do edital (denotação, discurso, intertextualidade,
 * figuras, formação de palavras, flexão, correlação verbal, conectivos,
 * reescrita e redação oficial). Cada tópico tem regras específicas,
 * exemplo resolvido no estilo FCC, pegadinha típica da banca e quatro
 * atividades de fixação próprias, com gabarito comentado.
 */

type Section = IbgeDeepContentMap[string]['sections'][number];

const sec = (
  heading: string,
  body: string,
  keyPoints: string[],
  codeBlock?: string,
): Section =>
  codeBlock ? { heading, body, keyPoints, codeBlock } : { heading, body, keyPoints };

const q = (
  id: string,
  prompt: string,
  options: [string, string, string, string],
  correctIndex: number,
  feedback: string,
): StudyActivity => ({ id, type: 'quiz', prompt, options, correctIndex, feedback });

export const IPREV_DEEP_PORTUGUES: IbgeDeepContentMap = {
  // ---------------------------------------------------------- G1.1
  'iprev-pt-base-01': {
    readTimeMin: 15,
    sections: [
      sec(
        '1. O que a FCC cobra: texto jornalístico, tese e inferência controlada',
        `Na FCC, compreensão de texto costuma vir com textos argumentativos ou jornalísticos — editorial, artigo de opinião, trecho de reportagem, crônica — seguidos de três a cinco questões sobre o mesmo texto. As perguntas giram em torno de quatro operações: identificar a tese (a posição que o autor defende), localizar informação explícita, fazer inferência autorizada e reconhecer a função de um trecho ou de uma palavra no argumento. Quem perde ponto, quase sempre, não perdeu por desconhecer vocabulário: perdeu por escolher uma alternativa verdadeira no mundo real, mas que o texto não afirmou, ou por tomar um exemplo citado pelo autor como se fosse a tese dele.\n\nGuarde a fronteira decisiva: compreensão é o que o texto diz ou implica necessariamente; extrapolação é o que você acrescenta com sua experiência. Se o texto afirma que "a digitalização reduziu as filas nos postos de atendimento", pode-se concluir que houve redução de filas onde o sistema foi implantado — não que "o atendimento presencial será extinto", nem que "todos os segurados aprovam a mudança". A FCC adora alternativas que ampliam o alcance (sempre, todos, nenhum, exclusivamente, jamais) quando o texto foi moderado (em geral, tende a, em muitos casos).`,
        [
          'Tese ≠ exemplo: o exemplo ilustra; a tese é a afirmação que o autor quer provar.',
          'Alternativa verdadeira fora do texto, mas ausente dele, está errada.',
          'Desconfie de absolutismos (sempre/todos/nunca) quando o texto usou termos moderados.',
        ],
      ),
      sec(
        '2. Pressuposto, subentendido e inferência: três níveis diferentes',
        `A FCC distingue com frequência o que está pressuposto do que está apenas subentendido. Pressuposto é a informação que a frase carrega como pano de fundo e que continua verdadeira mesmo se negarmos a frase: em "o instituto voltou a atender aos sábados", pressupõe-se que ele já atendeu aos sábados antes — e isso permanece mesmo em "o instituto não voltou a atender aos sábados". Marcadores típicos de pressuposição: verbos como voltar a, deixar de, continuar, parar de; advérbios como ainda, já, novamente; e construções como "foi o segurado quem...".\n\nSubentendido é a sugestão que depende do contexto e pode ser cancelada sem contradição: dizer "o prazo termina amanhã" diante de um colega atrasado subentende um alerta, mas a frase, em si, só informa a data. Inferência autorizada é a conclusão que decorre logicamente das informações dadas: se o texto diz que o benefício exige 35 anos de contribuição e que Maria contribuiu por 30, infere-se que ela ainda não cumpre esse requisito. A questão de inferência correta é aquela cuja negação contradiz o texto; as erradas são apenas plausíveis.`,
        [
          'Pressuposto sobrevive à negação da frase; subentendido pode ser cancelado.',
          'Inferência correta: negar a alternativa contradiz o texto.',
          'Voltar a / deixar de / ainda / já são gatilhos clássicos de pressuposição.',
        ],
        `PRESSUPOSTO x SUBENTENDIDO
"O posto voltou a abrir aos sábados."
  → pressupõe: já abria aos sábados antes (vale mesmo negando)
"— O prazo acaba amanhã." (dito ao colega atrasado)
  → subentende: apresse-se (sugestão do contexto, cancelável)`,
      ),
      sec(
        '3. Finalidade, gênero e ponto de vista do autor',
        `Perguntas como "a finalidade principal do texto é..." exigem reconhecer o gênero e a intenção comunicativa: informar (notícia), convencer (editorial, artigo de opinião), orientar (manual, instrução normativa), emocionar ou divertir (crônica, conto), divulgar (campanha institucional). O erro típico é escolher uma finalidade secundária: um editorial pode citar dados (informar), mas sua finalidade principal é defender uma posição. Pergunte-se: se o autor pudesse ficar com uma única frase, qual seria? Essa é a tese; a finalidade é o efeito que ele busca com ela.\n\nObserve também as marcas de posicionamento: adjetivos avaliativos ("medida acertada", "burocracia sufocante"), advérbios de opinião ("felizmente", "infelizmente"), verbos de dizer com carga ("admite", "confessa", "alega" não são neutros como "afirma" e "declara"). Quando a FCC pergunta pelo ponto de vista, a resposta está nessas escolhas lexicais, não no tema. E atenção à voz citada: opinião de entrevistado não é opinião do autor, salvo se ele a endossar explicitamente.`,
        [
          'Finalidade principal ≠ função secundária: editorial informa, mas quer convencer.',
          'Adjetivos e advérbios avaliativos revelam o posicionamento do autor.',
          'Opinião de pessoa citada não é, automaticamente, a do autor do texto.',
        ],
      ),
      sec(
        '4. Como as alternativas erradas são montadas',
        `Conhecer a "fábrica" de distratores da FCC vale tanto quanto ler bem. As receitas recorrentes são cinco: (1) copiar palavras do texto invertendo a relação — "o segurado deve apresentar o documento ao instituto" vira "o instituto deve apresentar o documento ao segurado"; (2) trocar possibilidade por certeza — o texto diz "pode reduzir custos", a alternativa afirma "reduzirá custos"; (3) generalizar um caso particular — um exemplo vira regra universal; (4) atribuir ao autor a opinião de um personagem citado; (5) apresentar uma causa que o texto não estabeleceu — dois fatos mencionados lado a lado viram relação de causa e efeito na alternativa.\n\nO antídoto é mecânico: para cada alternativa, pergunte "onde o texto diz isso?" e localize o trecho. Se você não encontra a passagem que sustenta a alternativa, ela provavelmente é extrapolação. Nas questões de "infere-se do texto que", elimine primeiro as alternativas que apenas repetem um trecho literal (inferência não é cópia) e as que trazem informação externa; sobra, em geral, a conclusão que combina duas informações do texto.`,
        [
          'Cinco distratores típicos: inversão, certeza indevida, generalização, voz trocada, causa inventada.',
          'Para cada alternativa, localize no texto o trecho que a sustenta.',
          'Inferência combina informações; não é cópia literal de um trecho.',
        ],
      ),
      sec(
        '5. Método de leitura para a prova',
        `Com três a cinco questões por texto, vale investir na primeira leitura. Leia primeiro os enunciados (só os enunciados, sem alternativas) para saber o que procurar; depois leia o texto marcando: tese, conectivos de oposição (mas, porém, contudo — costumam introduzir a posição do autor depois de uma concessão), dados e exemplos (sublinhe de leve: são apoio, não tese) e o parágrafo final, onde a conclusão costuma morar. Em textos argumentativos, a estrutura clássica é: apresenta-se um fato ou opinião alheia, faz-se uma concessão ("é verdade que..."), e então vem o "mas" com a tese. Quem para na concessão escolhe a alternativa contrária à do autor.\n\nNa hora de responder, volte ao trecho exato antes de marcar. A FCC escreve alternativas longas e parecidas entre si, diferindo por uma palavra — um "apenas", um "sempre", um sujeito trocado. Comparar as duas finalistas palavra por palavra, confrontando com o trecho, é o que separa o acerto do "quase". E gerencie o relógio: questão de compreensão que exige reler o texto inteiro três vezes provavelmente está sendo lida sem método; volte ao enunciado e ao trecho localizado.`,
        [
          'Leia os enunciados antes do texto; marque tese, "mas" e conclusão.',
          'Estrutura clássica: concessão ("é verdade que...") + "mas" + tese do autor.',
          'Entre duas finalistas, compare palavra por palavra com o trecho do texto.',
        ],
      ),
      sec(
        '6. O texto e seu contexto histórico',
        `O edital pede expressamente a "relação do texto com seu contexto histórico": nenhum texto nasce no vácuo. Um manifesto, uma notícia, um discurso oficial ou uma crônica carregam marcas do momento em que foram produzidos — vocabulário da época, instituições citadas, valores pressupostos, conflitos em curso. A FCC explora isso de três formas: (1) pergunta o que um termo ou referência significava naquele contexto (uma palavra pode ter mudado de sentido: "propaganda" já foi neutra; "cidadão" já excluiu mulheres e escravizados); (2) pede a relação entre a posição do autor e o debate da época (defender o voto feminino num texto de 1930 é posição de vanguarda; repetir a mesma frase hoje é lugar-comum); (3) apresenta texto antigo e alternativas que o julgam com valores atuais — anacronismo é o distrator clássico.\n\nO método é situar antes de interpretar: quem escreve, quando, para quem, contra quem. Datas, nomes de instituições extintas, ortografia antiga e formas de tratamento são pistas do contexto. Mas atenção ao limite: o contexto explica o texto, não autoriza inventar informação que ele não traz. Se a alternativa atribui ao autor uma intenção que só o conhecimento externo sustenta, sem apoio em marca textual, ela extrapola — o contexto histórico entra pela porta do texto, não por cima dele.`,
        [
          'Situar antes de interpretar: quem escreve, quando, para quem, contra quem.',
          'Anacronismo — julgar texto antigo com valor atual — é distrator clássico.',
          'Contexto explica o texto; não autoriza informação sem apoio em marca textual.',
        ],
      ),
    ],
    glossary: [
      { term: 'Tese', definition: 'Posição central que o autor defende e procura sustentar com argumentos.', example: '“A digitalização melhora o atendimento” pode ser a tese; os dados de filas são argumentos.' },
      { term: 'Pressuposto', definition: 'Informação implícita que a frase toma como verdadeira e que se mantém mesmo sob negação.', example: '“Deixou de fumar” pressupõe que fumava antes.' },
      { term: 'Inferência', definition: 'Conclusão que decorre logicamente das informações do texto, sem acréscimo externo.', example: 'Exige 35 anos; contribuiu 30 → ainda não cumpre o requisito.' },
      { term: 'Extrapolação', definition: 'Conclusão que vai além do que o texto autoriza, ainda que pareça plausível.', example: 'Texto diz “pode reduzir filas”; concluir “eliminará as filas” extrapola.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: tese e extrapolação',
      scenario: `Texto: "É verdade que o atendimento digital afasta parte dos segurados mais idosos, pouco familiarizados com aplicativos. Mas seria um erro frear a modernização por isso: o caminho é manter canais presenciais assistidos enquanto a maioria migra, com ganho de tempo, para o meio eletrônico." Pergunta: segundo o texto, o autor defende que... (A) o atendimento digital deve ser suspenso até que todos dominem aplicativos. (B) a modernização deve prosseguir, com manutenção de canais presenciais assistidos. (C) os idosos preferem o meio eletrônico. (D) os canais presenciais serão extintos em breve.`,
      resolution: `Passo 1: identifique a concessão — "é verdade que o digital afasta parte dos idosos" é o ponto concedido, não a tese. Passo 2: localize o "mas" — "seria um erro frear a modernização" é a posição do autor. Passo 3: a proposta dele é prosseguir mantendo canais assistidos. Passo 4: elimine (A), que inverte a tese; (C), que contradiz o texto; (D), extrapolação temporal não afirmada. Gabarito: B.`,
    },
    trap: 'A FCC coloca a concessão ("é verdade que...", "embora...") no início do parágrafo e a tese depois do "mas". Quem lê rápido marca a alternativa que repete a concessão — que é exatamente a posição que o autor está refutando.',
    activities: [
      q('iprev-pt-base-01-a1', 'Texto: "O novo sistema reduziu o tempo médio de análise dos pedidos de 90 para 60 dias, embora processos com documentação incompleta continuem demorando mais." Infere-se corretamente que:', ['a redução do tempo médio não eliminou a demora dos processos incompletos.', 'todos os pedidos passaram a ser analisados em 60 dias.', 'processos incompletos são analisados em 90 dias.', 'o sistema novo é pior que o anterior para todos os segurados.'], 0, 'A média caiu para 60 dias, mas o "embora" ressalva que os incompletos seguem demorando: é a inferência autorizada. As demais generalizam a média como prazo universal ou inventam números não afirmados.'),
      q('iprev-pt-base-01-a2', 'Na frase "O instituto voltou a publicar os relatórios mensais", o pressuposto é que:', ['os relatórios serão publicados para sempre.', 'os relatórios são mensais por obrigação legal.', 'o instituto já publicava relatórios mensais anteriormente.', 'ninguém lia os relatórios publicados.'], 2, 'O verbo "voltar a" pressupõe a ocorrência anterior da ação: já havia publicação mensal, ela foi interrompida e retomada. Esse pressuposto se mantém mesmo se negarmos a frase, ao contrário das extrapolações das outras opções.'),
      q('iprev-pt-base-01-a3', 'Um editorial afirma: "Reconheça-se: a reforma gerou economia. Contudo, economizar à custa do atendimento ao segurado é trocar eficiência por exclusão." A tese do autor é que:', ['a reforma gerou economia.', 'toda economia é bem-vinda.', 'o atendimento ao segurado melhorou com a reforma.', 'a economia obtida não justifica o prejuízo ao atendimento.'], 3, 'A economia é a concessão inicial ("reconheça-se"); a tese vem depois do "contudo": o ganho financeiro não compensa a exclusão no atendimento. Marcar a concessão como tese é cair na armadilha de tomar o ponto concedido pela posição do autor.'),
      q('iprev-pt-base-01-a4', 'Texto: "Segundo o sindicato, a greve pode ser deflagrada na próxima semana. A direção do órgão, por sua vez, afirma que mantém a negociação aberta." É correto afirmar que:', ['o autor do texto apoia a greve.', 'o texto apresenta posições de duas fontes sem endossar nenhuma delas.', 'a greve já foi deflagrada.', 'a direção encerrou a negociação.'], 1, 'O texto apenas relata falas atribuídas ("segundo o sindicato", "a direção afirma"), sem marca de endosso do autor. Além disso, "pode ser deflagrada" indica possibilidade, não fato consumado, e a negociação segue aberta.'),
    ],
  },

  // ---------------------------------------------------------- G1.2
  'iprev-pt-base-02': {
    readTimeMin: 14,
    sections: [
      sec(
        '1. Sinonímia é contextual: a palavra certa para aquele trecho',
        `A FCC pergunta, com frequência, por qual palavra um termo do texto pode ser substituído "sem prejuízo do sentido". A lição central: sinonímia perfeita quase não existe. Palavras aproximam-se em um contexto e afastam-se em outro, porque carregam registros (formal/informal), conotações e combinações próprias. "O servidor foi exonerado" e "o servidor foi demitido" não dizem o mesmo no serviço público: exoneração é desligamento sem caráter punitivo; demissão é penalidade. Trocar uma pela outra altera o sentido jurídico, embora um dicionário as aproxime.\n\nO método é substituir e reler a frase inteira: a alternativa correta mantém sentido, registro e gramaticalidade. Elimine sinônimos de outro registro ("o diretor faleceu" não vira "bateu as botas" num texto oficial), sinônimos que mudam a valoração ("econômico" × "avaro": ambos falam de gastar pouco, mas o segundo é pejorativo) e palavras que só são sinônimas em outro sentido do termo — é o caso da polissemia: "banco" como instituição financeira não pode ser trocado por "assento".`,
        [
          'Sinônimo válido é o que preserva sentido, registro e valoração naquele contexto.',
          'Exonerar ≠ demitir; econômico ≠ avaro: conotação e precisão importam.',
          'Teste sempre substituindo na frase e relendo o período inteiro.',
        ],
      ),
      sec(
        '2. Antonímia: oposição também depende do contexto',
        `Antônimos expressam oposição, mas há tipos diferentes: os complementares, que excluem o meio-termo (vivo/morto, presente/ausente, legal/ilegal), e os graduáveis, que admitem graus intermediários (quente/frio — existe o morno; rápido/lento). A FCC explora o antônimo contextual: o oposto de "claro" é "escuro" falando de luz, "confuso" falando de explicação e "caro"? Não — de "claro" como cor, o oposto é "escuro"; já o oposto de "barato" é "caro". A mesma palavra muda de antônimo conforme o sentido ativado na frase.\n\nOutro cuidado: antônimo não é simplesmente "palavra com prefixo de negação". "Infeliz" é antônimo de "feliz", mas "insensível" não é exatamente o contrário de "sensível" em todos os usos, e "desfazer" não é antônimo de "fazer" no sentido de oposição de qualidade, mas de reversão de ação. Em questões de reescrita com antônimo ("reescreva negando..."), confira se a troca não exige ajustar também a estrutura: "ele é pontual" → "ele não é pontual" funciona; já trocar "sempre chega cedo" por "nunca chega tarde" muda o sentido, pois admite o meio-termo de chegar na hora.`,
        [
          'Complementares excluem meio-termo (vivo/morto); graduáveis admitem graus (quente/frio).',
          'O antônimo certo depende do sentido da palavra na frase.',
          'Prefixo de negação nem sempre cria antônimo perfeito.',
        ],
      ),
      sec(
        '3. Homônimos: mesma forma ou mesmo som, sentidos distintos',
        `Homônimos são palavras que coincidem na forma ou na pronúncia, mas têm sentidos diferentes. Subdividem-se em: homônimos perfeitos — mesma grafia e mesma pronúncia ("manga" fruta × "manga" da camisa; "canto" esquina × "canto" ação de cantar; "sede" vontade de beber × "sede" do órgão — atenção: a pronúncia muda, séde × sêde, logo são homógrafos); homógrafos — mesma grafia, pronúncia diferente ("colher" substantivo, com e aberto, × "colher" verbo, com e fechado; "jogo" substantivo × "jogo" eu jogo; "acordo" substantivo × "acordo" eu acordo); homófonos — mesmo som, grafia diferente ("conserto" reparo × "concerto" musical; "cessão" ato de ceder × "sessão" reunião × "seção" repartição; "cela" prisão × "sela" arreio).\n\nPara a prova, o trio cessão/sessão/seção e o par conserto/concerto são clássicos em contexto administrativo: "sessão do conselho", "seção de benefícios", "cessão de servidor a outro órgão". A FCC também cobra a distinção entre homonímia e polissemia: na polissemia, os sentidos de uma mesma palavra guardam relação entre si ("cabeça" do corpo, "cabeça" do prego, "cabeça" da lista — ideia de extremidade superior); na homonímia, são palavras distintas que coincidiram na forma ("manga" fruta nada tem com "manga" de roupa).`,
        [
          'Perfeitos: mesma grafia e som (manga/manga). Homógrafos: mesma grafia, som diverso (colher/colher).',
          'Homófonos: mesmo som, grafia diversa (conserto/concerto; cessão/sessão/seção).',
          'Polissemia: sentidos relacionados de uma palavra; homonímia: palavras distintas coincidentes.',
        ],
        `HOMÓFONOS DO SERVIÇO PÚBLICO
cessão = ato de ceder      → "cessão de servidor"
sessão = reunião, período  → "sessão do conselho"
seção  = repartição, parte → "seção de benefícios"
conserto = reparo | concerto = apresentação musical`,
      ),
      sec(
        '4. Parônimos: o par que a FCC mais cobra',
        `Parônimos são palavras parecidas na forma e no som, mas com sentidos diferentes — e são a matéria-prima das questões de ortografia e significação da FCC. Os pares que você precisa dominar: eminente (ilustre, elevado) × iminente (prestes a acontecer); ratificar (confirmar) × retificar (corrigir); descrição (ato de descrever) × discrição (reserva, sigilo); flagrante (evidente, no ato) × fragrante (perfumado); comprimento (extensão) × cumprimento (saudação, execução); deferir (conceder) × diferir (adiar, divergir); infringir (violar) × infligir (impor pena); mandado (ordem judicial) × mandato (período de exercício do cargo); despensa (lugar de guardar alimentos) × dispensa (isenção, liberação); estada (permanência de pessoa) × estadia (de veículo/embarcação, no uso consagrado); tráfego (trânsito) × tráfico (comércio ilícito); ascender (subir) × acender (atear fogo); emergir (vir à tona) × imergir (mergulhar).\n\nA técnica para não confundir: associe cada palavra à sua família. Ratificar liga-se a "rato"? Não: liga-se a "ratificação", confirmação — pense em "ratificar = reafirmar". Retificar liga-se a "reto", corrigir o que estava torto. Descrição vem de descrever; discrição, de discreto. Quem decora a lista sem família esquece na prova; quem ancora na raiz reconhece o sentido mesmo sob pressão.`,
        [
          'Eminente/iminente, ratificar/retificar, descrição/discrição: decore com a família da palavra.',
          'Mandado = ordem judicial; mandato = tempo de cargo. Deferir = conceder; diferir = adiar/divergir.',
          'Infringir = violar regra; infligir = impor castigo.',
        ],
      ),
      sec(
        '5. Hiperônimos, hipônimos e a precisão do termo',
        `Relações de inclusão também aparecem: hiperônimo é o termo mais geral ("documento", "veículo", "benefício"); hipônimo é o mais específico ("ofício", "ambulância", "aposentadoria"). Em questões de substituição, trocar o hipônimo pelo hiperônimo pode generalizar indevidamente o texto — dizer "o documento foi assinado" quando o texto fala do "decreto" perde informação, mas não necessariamente falseia; já o caminho inverso, trocar o geral pelo específico, acrescenta dado que o texto não deu e costuma ser o erro. A FCC usa isso em alternativas de compreensão: o texto fala de "servidores", a alternativa fala de "técnicos previdenciários" — restringiu sem autorização.\n\nO mesmo cuidado vale para campos semânticos: palavras do mesmo campo (aposentadoria, pensão, auxílio, benefício) não são sinônimas entre si. Em previdência, cada termo designa instituto próprio, e a banca de português sabe disso: a alternativa que troca "pensão por morte" por "aposentadoria" está errada por imprecisão terminológica, ainda que ambas sejam "benefícios". Precisão vocabular é conteúdo de português e, ao mesmo tempo, de conhecimento específico.`,
        [
          'Hiperônimo = geral (documento); hipônimo = específico (ofício).',
          'Trocar o geral pelo específico acrescenta informação: erro frequente.',
          'Termos do mesmo campo (pensão, aposentadoria) não são sinônimos.',
        ],
      ),
    ],
    glossary: [
      { term: 'Polissemia', definition: 'Multiplicidade de sentidos relacionados de uma mesma palavra.', example: 'Cabeça do corpo, cabeça do prego, cabeça da lista.' },
      { term: 'Homófonos', definition: 'Palavras de mesmo som e grafias diferentes.', example: 'Conserto (reparo) e concerto (música).' },
      { term: 'Parônimos', definition: 'Palavras semelhantes na forma e no som, com sentidos distintos.', example: 'Ratificar (confirmar) e retificar (corrigir).' },
      { term: 'Hiperônimo / hipônimo', definition: 'Termo geral que engloba outros / termo específico nele incluído.', example: 'Benefício (hiperônimo); pensão (hipônimo).' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: substituição sem prejuízo do sentido',
      scenario: `No trecho "Diante da iminente implantação do novo sistema, a direção ratificou o cronograma e pediu discrição aos servidores", as palavras sublinhadas podem ser substituídas, sem prejuízo do sentido, por: (A) eminente — retificou — descrição. (B) prestes a ocorrer — confirmou — reserva. (C) importante — corrigiu — sigilo absoluto. (D) próxima — alterou — descrição.`,
      resolution: `Passo 1: "iminente" = prestes a acontecer (não "eminente", ilustre). Passo 2: "ratificou" = confirmou (não "retificou", corrigiu, nem "alterou"). Passo 3: "discrição" = reserva (não "descrição"). Só a alternativa B mantém os três sentidos. Gabarito: B. Note que C acerta "sigilo", mas erra os outros dois termos — a FCC exige a alternativa inteiramente correta.`,
    },
    trap: 'A alternativa com dois sinônimos corretos e um parônimo trocado (ratificou → retificou) é a armadilha clássica: a questão só está certa se TODAS as substituições preservarem o sentido. Confira palavra por palavra.',
    activities: [
      q('iprev-pt-base-02-a1', 'Assinale a frase em que a palavra destacada está empregada corretamente:', ['A cessão do conselho foi aberta às nove horas.', 'O servidor foi cedido em sessão a outro órgão.', 'A seção solene contou com todos os conselheiros.', 'A seção de benefícios atende no térreo.'], 3, '"Seção" é a repartição ou parte de um todo: seção de benefícios. Reunião é "sessão" e o ato de ceder servidor é "cessão" — os três homófonos se distinguem pelo sentido, e só uma das frases os respeita.'),
      q('iprev-pt-base-02-a2', 'Em "O diretor, eminente jurista, alertou para o risco iminente de prescrição", os termos destacados significam, respectivamente:', ['prestes a acontecer; ilustre.', 'ilustre; prestes a acontecer.', 'urgente; evidente.', 'conhecido; imaginário.'], 1, '"Eminente" qualifica pessoa ilustre, de destaque; "iminente" indica algo prestes a ocorrer, como o risco de prescrição. Inverter os dois parônimos é o erro que a banca espera de quem lê pela semelhança gráfica.'),
      q('iprev-pt-base-02-a3', 'O antônimo contextual de "claro" em "O relatório apresentou uma explicação clara dos cálculos" é:', ['confusa.', 'escuro.', 'cara.', 'limpa.'], 0, 'Falando de explicação, "claro" significa compreensível, e seu oposto é "confusa". "Escura" seria o antônimo de "clara" no sentido de luminosidade ou cor — a antonímia depende do sentido ativado no contexto.'),
      q('iprev-pt-base-02-a4', 'Assinale o par de homógrafos (mesma grafia, pronúncia diferente):', ['conserto / concerto.', 'manga (fruta) / manga (roupa).', 'colher (utensílio) / colher (verbo).', 'cela / sela.'], 2, '"Colher" substantivo tem o "e" aberto e "colher" verbo, o "e" fechado: mesma grafia, sons diferentes, logo homógrafos. Conserto/concerto e cela/sela são homófonos; manga/manga são homônimos perfeitos.'),
    ],
  },

  // ---------------------------------------------------------- G1.3
  'iprev-pt-base-03': {
    readTimeMin: 16,
    sections: [
      sec(
        '1. Vírgula: os empregos que a FCC cobra (e o que ela proíbe)',
        `A vírgula marca, sobretudo, relações sintáticas — não é "pausa para respirar". Empregos obrigatórios ou consagrados: separar elementos de enumeração ("mapas, listas e questionários"); isolar o vocativo ("Servidores, atenção ao prazo"); isolar o aposto explicativo ("O IPREV, autarquia estadual, publicou o edital"); separar adjunto adverbial deslocado, sobretudo longo ("No próximo mês, o instituto abrirá o recadastramento" — adjunto curto no início admite vírgula facultativa: "Hoje o posto abre mais cedo" também está correto); separar orações coordenadas, em especial com conjunções adversativas e conclusivas ("O prazo venceu, mas o sistema aceitou o envio"); isolar orações adjetivas explicativas e expressões como "isto é", "ou seja", "por exemplo" quando intercaladas.\n\nProibições absolutas, que a FCC cobra em questões de correção: não se separa sujeito de verbo ("Os servidores do interior, enviaram os relatórios" está errado, por mais longo que seja o sujeito); não se separa verbo de objeto direto ("O diretor assinou, o ofício" está errado); não se separa nome de seu complemento nominal nem adjetivo restritivo do substantivo. Se a vírgula está entre sujeito e predicado, a frase está errada — esse é o teste mais rápido da prova.`,
        [
          'Vírgula separa enumeração, vocativo, aposto e adjunto deslocado.',
          'Nunca separe sujeito de verbo nem verbo de objeto por vírgula.',
          'Adjunto adverbial curto no início: vírgula facultativa.',
        ],
        `CERTO x ERRADO
✓ "Os servidores do interior enviaram os relatórios."
✗ "Os servidores do interior, enviaram os relatórios." (sujeito | verbo)
✓ "No próximo mês, haverá recadastramento."
✓ "O IPREV, autarquia estadual, publicou o edital." (aposto)`,
      ),
      sec(
        '2. Vírgula e sentido: restritiva × explicativa, e o "e" com vírgula',
        `A vírgula muda o sentido nas orações adjetivas. Sem vírgula, a oração é restritiva: seleciona parte do conjunto — "Os segurados que moram no interior receberão o aviso pelo correio" (só os do interior). Com vírgulas, é explicativa: comenta o conjunto inteiro — "Os segurados, que moram no interior, receberão o aviso pelo correio" (todos moram no interior e todos receberão). A FCC pergunta exatamente isso: "a retirada das vírgulas altera o sentido porque...". O mesmo vale para o aposto: "o diretor Carlos assinou" (restritivo, identifica qual diretor) × "o diretor, Carlos, assinou" (explicativo, pressupõe diretor único conhecido).\n\nAntes da conjunção "e", a vírgula aparece em casos definidos: quando os sujeitos das orações são diferentes ("O prazo venceu, e o sistema foi bloqueado" — facultativa, mas recomendada para clareza); quando o "e" tem valor adversativo ("Estudou muito, e não foi aprovado" = mas); quando há enumeração longa com "e" repetido (polissíndeto: "chorou, e gritou, e saiu"); e quando a oração seguinte é longa ou traz sujeito próprio que poderia gerar ambiguidade. Com mesmo sujeito e ações em sequência, não se usa vírgula: "Ele conferiu os dados e enviou o relatório".`,
        [
          'Adjetiva restritiva (sem vírgula) seleciona; explicativa (com vírgulas) comenta o todo.',
          'Vírgula antes de "e": sujeitos diferentes, valor adversativo ou polissíndeto.',
          'Mesmo sujeito + ações em sequência: sem vírgula antes do "e".',
        ],
      ),
      sec(
        '3. Ponto e vírgula, dois-pontos e ponto final',
        `O ponto e vírgula separa partes que já contêm vírgulas ou marca pausa maior entre orações coordenadas relacionadas: "Compareceram servidores de São Luís, Imperatriz e Timon; representantes dos sindicatos; e membros do conselho." Também separa itens de enumerações longas e os considerandos de textos normativos. Não é enfeite: se as partes são curtas e sem vírgula interna, a vírgula simples basta; o ponto e vírgula sem necessidade soa pedante, e a FCC pode cobrar seu emprego inadequado.\n\nOs dois-pontos introduzem: enumeração ("Confira: documento, comprovante e formulário"), explicação ou esclarecimento ("Havia um problema: o sistema estava fora do ar"), citação de fala ("O diretor afirmou: 'o prazo será cumprido'") e, em textos oficiais, o fecho de fórmulas como "Resolve:" ou "Art. 1º:". Depois de dois-pontos, em geral usa-se minúscula, salvo início de citação completa ou nome próprio. O ponto final encerra períodos; em abreviaturas (Dr., Sr., art.) ele não encerra a frase — por isso "o Dr. Silva assinou" não leva maiúscula em "Silva" por causa do ponto, e sim por ser nome próprio.`,
        [
          'Ponto e vírgula: separa blocos que já têm vírgulas internas.',
          'Dois-pontos introduzem enumeração, explicação e citação.',
          'Após dois-pontos, minúscula é a regra (exceto citação completa).',
        ],
      ),
      sec(
        '4. Travessão, aspas, parênteses e reticências',
        `O travessão tem três usos principais: marcar a fala no discurso direto ("— O prazo termina hoje — avisou a chefia."), isolar intercalações com destaque maior que o da vírgula ("O relatório — aguardado há meses — foi finalmente publicado") e indicar mudança de interlocutor em diálogos. Não confunda travessão (—) com hífen (-) nem com meia-risca (–), usada em intervalos ("páginas 10–15", "2019–2026").\n\nAs aspas marcam citação literal, títulos de obras em certos contextos, ironia ou uso de palavra em sentido especial ("o 'jeitinho' brasileiro"), e palavras estrangeiras não aportuguesadas em alguns estilos. Parênteses isolam explicação acessória, sigla após o nome por extenso ("Instituto de Previdência dos Servidores do Estado do Maranhão (IPREV)") e dados complementares; o conteúdo entre parênteses pode ser retirado sem quebrar a sintaxe — teste útil para conferir a pontuação do resto da frase. Reticências indicam interrupção, hesitação ou enumeração aberta ("trouxe documentos, formulários..."), e não devem ser combinadas com "etc." ("documentos, formulários etc." já fecha a enumeração).`,
        [
          'Travessão: fala direta e intercalação enfática; hífen é outra coisa.',
          'Aspas: citação, ironia, sentido especial. Parênteses: acessório removível.',
          'Reticências + etc. na mesma enumeração é redundância condenada.',
        ],
      ),
      sec(
        '5. Elipse, zeugma e inversão: a vírgula que substitui o verbo',
        `Quando o verbo é omitido por já ter aparecido (zeugma), a vírgula marca o lugar da omissão: "O setor de benefícios atende pela manhã; o de perícias, à tarde." A vírgula depois de "perícias" indica o verbo "atende" subentendido — retirá-la não é apenas questão de estilo, pode comprometer a leitura. O mesmo ocorre em comparações e enumerações paralelas: "Uns preferem o atendimento presencial; outros, o digital."\n\nNa inversão da ordem direta (sujeito–verbo–complemento), a pontuação acompanha o deslocamento: objeto anteposto pode vir isolado quando é longo ou enfático ("Os documentos exigidos pelo edital, o candidato deve apresentá-los na posse" — note o pronome que retoma o objeto); adjuntos deslocados para o meio da frase ficam entre vírgulas ("O instituto, a partir de março, adotará novo horário"). Em questões de reescrita, ao deslocar um termo, desloque também suas vírgulas: metade dos erros de pontuação em reescrita nasce de vírgula que ficou no lugar antigo depois que o termo mudou de posição.`,
        [
          'Zeugma: a vírgula marca o verbo omitido ("outros, o digital").',
          'Termo deslocado leva suas vírgulas junto na reescrita.',
          'Objeto anteposto longo pode ser retomado por pronome.',
        ],
      ),
    ],
    glossary: [
      { term: 'Aposto', definition: 'Termo que explica ou identifica outro termo da frase, geralmente entre vírgulas quando explicativo.', example: 'O IPREV, autarquia estadual, publicou o edital.' },
      { term: 'Vocativo', definition: 'Termo usado para chamar ou interpelar o interlocutor; sempre isolado por vírgula.', example: 'Servidores, atenção ao prazo.' },
      { term: 'Zeugma', definition: 'Omissão de termo já expresso antes, frequentemente marcada por vírgula.', example: 'Uns preferem o presencial; outros, o digital.' },
      { term: 'Oração adjetiva explicativa', definition: 'Oração que comenta o antecedente como um todo, isolada por vírgulas.', example: 'Os segurados, que moram no interior, serão avisados.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: vírgula que altera o sentido',
      scenario: `Considere: I. "Os servidores que aderiram ao plano receberão o benefício." II. "Os servidores, que aderiram ao plano, receberão o benefício." É correto afirmar que: (A) as duas frases têm o mesmo sentido. (B) em I, só parte dos servidores recebe; em II, todos aderiram e todos recebem. (C) em I, todos recebem; em II, só parte recebe. (D) a vírgula em II está incorreta.`,
      resolution: `Passo 1: em I, a oração "que aderiram ao plano" sem vírgulas é restritiva: seleciona, entre os servidores, os que aderiram — só eles recebem. Passo 2: em II, as vírgulas tornam a oração explicativa: afirma-se de todos os servidores que aderiram, e todos recebem. Passo 3: logo, os sentidos diferem e a pontuação de II está correta. Gabarito: B.`,
    },
    trap: 'A FCC adora a vírgula entre sujeito longo e verbo, disfarçada de "pausa natural": "Os servidores aposentados do interior do estado, devem atualizar o cadastro." Está errada — sujeito e verbo nunca se separam por vírgula, por mais longa que seja a frase.',
    activities: [
      q('iprev-pt-base-03-a1', 'Assinale a frase pontuada corretamente:', ['Os candidatos aprovados no concurso, serão convocados em março.', 'Os candidatos aprovados no concurso serão convocados, em março.', 'Os candidatos aprovados no concurso serão convocados em março.', 'Os candidatos, aprovados no concurso serão convocados em março.'], 2, 'Sujeito ("os candidatos aprovados no concurso") e verbo ("serão convocados") não se separam por vírgula, nem o adjunto final curto pede isolamento. Só essa frase respeita a sintaxe sem vírgulas indevidas.'),
      q('iprev-pt-base-03-a2', 'Em "O diretor assinou o ofício, e a secretaria o publicou no diário oficial", a vírgula antes do "e" justifica-se porque:', ['os sujeitos das duas orações são diferentes.', 'toda conjunção "e" exige vírgula.', 'o verbo está no passado.', 'há objeto direto nas duas orações.'], 0, 'Com sujeitos diferentes nas orações coordenadas ("o diretor" e "a secretaria"), a vírgula antes do "e" é recomendada para marcar a troca de sujeito e evitar ambiguidade. Com mesmo sujeito, ela seria indevida.'),
      q('iprev-pt-base-03-a3', 'Assinale a frase em que os dois-pontos estão empregados corretamente:', ['O edital exige: que o candidato tenha nível médio.', 'Confira os documentos: identidade, CPF e comprovante de residência.', 'O diretor afirmou que: o prazo será cumprido.', 'A reunião será: amanhã às nove horas.'], 1, 'Dois-pontos introduzem enumeração, como na frase correta. Não separam verbo de seu complemento ("exige que...", "afirmou que...", "será amanhã"), casos em que quebram a sintaxe do período.'),
      q('iprev-pt-base-03-a4', 'A retirada das vírgulas em "As aposentadorias, que foram concedidas em 2025, serão revisadas" alteraria o sentido porque a oração passaria a:', ['ser explicativa, abrangendo todas as aposentadorias.', 'virar vocativo.', 'deixar de ter sujeito.', 'ser restritiva, indicando que só as aposentadorias de 2025 serão revisadas.'], 3, 'Com vírgulas, a oração é explicativa: todas as aposentadorias (concedidas em 2025) serão revisadas. Sem vírgulas, torna-se restritiva e seleciona apenas as de 2025 — mudança clássica de sentido cobrada pela FCC.'),
    ],
  },

  // ---------------------------------------------------------- G1.4
  'iprev-pt-base-04': {
    readTimeMin: 14,
    sections: [
      sec(
        '1. O parágrafo argumentativo: tópico frasal, desenvolvimento e fecho',
        `Textos de prova seguem, em geral, a arquitetura clássica: introdução apresenta o tema e a tese; desenvolvimento traz argumentos, dados e exemplos; conclusão retoma a tese e pode propor encaminhamento. Dentro de cada parágrafo de desenvolvimento, o tópico frasal é a frase que anuncia a ideia central — costuma ser a primeira, mas pode vir no meio ou no fim, após exemplos. A FCC pergunta "a ideia central do segundo parágrafo é..." e as alternativas erradas costumam ser um exemplo citado no parágrafo (detalhe) ou a tese do texto inteiro (ampla demais). O tópico frasal é o meio-termo: resume aquele parágrafo, não o texto todo nem um detalhe.\n\nReconhecer essa arquitetura também resolve questões de ordenação: dado um conjunto de frases embaralhadas, a primeira costuma apresentar o tema sem pressupor informação anterior (sem "esse problema", sem "além disso", sem pronome sem antecedente); as do meio desenvolvem com conectivos de progressão; a última conclui ("portanto", "assim", "diante disso") ou projeta consequência. Frase que começa com "por isso" jamais abre o texto, porque pressupõe causa anterior.`,
        [
          'Tópico frasal resume o parágrafo; exemplo é detalhe, tese é do texto todo.',
          'Frase inicial não pressupõe informação anterior (sem "esse", "além disso").',
          'Conectivos de conclusão ("portanto") fecham a sequência.',
        ],
      ),
      sec(
        '2. Coesão referencial: pronomes, elipse e substituição lexical',
        `Coesão é o conjunto de recursos que costuram as frases. A coesão referencial retoma elementos já mencionados: pronomes ("o segurado apresentou o documento; ele foi protocolado" — "ele" retoma "documento", e a ambiguidade possível é justamente o que a banca explora), elipse (omissão do sujeito recuperável: "Chegou, conferiu os dados e saiu"), demonstrativos ("esse procedimento", "tal medida") e substituição lexical por sinônimo ou hiperônimo ("o instituto... o órgão... a autarquia...").\n\nEm questões de ordenação e de referência ("o pronome 'ele' refere-se a..."), o método é procurar o antecedente compatível em gênero, número e sentido — e desconfiar do substantivo mais próximo, que nem sempre é o referente. A FCC constrói frases com dois candidatos possíveis e só o sentido decide: "O diretor comunicou ao servidor que ele seria transferido" é ambígua de propósito; em textos bem escritos, a banca pergunta qual leitura o contexto impõe. Na sua própria escrita (e nas reescritas), pronome com referente duvidoso é defeito de coesão: repita o substantivo se houver risco.`,
        [
          'Coesão referencial: pronome, elipse, demonstrativo e sinônimo retomam antecedentes.',
          'O referente nem sempre é o substantivo mais próximo: confira gênero, número e sentido.',
          'Pronome ambíguo é defeito; na dúvida, repita o substantivo.',
        ],
      ),
      sec(
        '3. Coesão sequencial: conectivos que fazem o texto andar',
        `A coesão sequencial organiza a progressão das ideias por meio de conectivos e expressões de transição: adição (além disso, ademais, também), oposição (no entanto, contudo, por outro lado), causa (porque, uma vez que, já que), consequência (portanto, por isso, desse modo), exemplificação (por exemplo, é o caso de), retificação (ou melhor, isto é), ordenação (primeiramente, em seguida, por fim) e conclusão (em suma, diante do exposto). Cada conectivo anuncia a relação lógica com a frase anterior; trocá-lo muda a arquitetura do argumento.\n\nA FCC cobra isso de dois modos: perguntando a relação expressa por um conectivo no texto e pedindo a frase que pode ser inserida em uma lacuna mantendo a coesão. No segundo tipo, leia a frase anterior e a seguinte à lacuna: a frase correta precisa "fazer ponte" — retomar algo do que veio antes e preparar o que vem depois. Alternativas que introduzem tema novo, repetem o já dito ou contradizem o conectivo da frase seguinte estão fora, ainda que gramaticalmente perfeitas.`,
        [
          'Cada conectivo anuncia uma relação: adição, oposição, causa, consequência, exemplo.',
          'Frase de lacuna precisa ligar o antes e o depois.',
          'Gramaticalidade não basta: a frase inserida deve manter a progressão temática.',
        ],
        `TRANSIÇÕES FREQUENTES
adição: além disso, ademais | oposição: no entanto, por outro lado
causa: uma vez que, já que  | consequência: portanto, desse modo
exemplo: por exemplo         | conclusão: em suma, diante disso`,
      ),
      sec(
        '4. Progressão temática e ordem lógica das informações',
        `Um texto progride quando cada frase acrescenta informação nova sobre um tema que se mantém reconhecível. A progressão pode ser linear (o comentário de uma frase vira tema da seguinte: "O instituto lançou um aplicativo. O aplicativo permite agendar perícias. O agendamento..."), por tema constante (várias frases sobre o mesmo assunto) ou por derivação (um tema geral se desdobra em subtemas). Quebras de progressão — frase que muda de assunto sem transição, repetição do mesmo dado com outras palavras, informação nova sem ancoragem — são os defeitos que as questões de "frase que prejudica a coesão" pedem para identificar.\n\nEm textos instrucionais (manuais, editais, procedimentos), a ordem lógica é temporal e operacional: cada etapa pressupõe a anterior. "Após protocolar o pedido, o segurado recebe o número de acompanhamento; com esse número, consulta o andamento." Inverter as etapas gera incoerência prática, e a FCC usa esse tipo de sequência em questões de ordenação com instruções de atendimento. O mesmo princípio vale para causa e efeito: o efeito não pode ser apresentado como se antecedesse a causa sem marcação explícita ("em razão disso", "como resultado").`,
        [
          'Progressão linear: o comentário de uma frase vira tema da seguinte.',
          'Frase fora do tema ou repetida quebra a progressão.',
          'Em instruções, a ordem das etapas é parte do sentido.',
        ],
      ),
      sec(
        '5. Frase, período e parágrafo: unidades e seus limites',
        `Frase é o enunciado de sentido completo, que pode não ter verbo ("Silêncio!"); oração é a estrutura organizada em torno de um verbo; período é a frase formada por uma ou mais orações, encerrada por ponto final, interrogação ou exclamação. Período simples tem uma oração; composto, duas ou mais. Parágrafo é o bloco gráfico que desenvolve uma ideia central; sua quebra marca mudança de foco, de tempo, de interlocutor ou de etapa do argumento.\n\nEssas noções sustentam questões aparentemente simples: "o texto é formado por quantos períodos?", "a segunda oração do período expressa...". Também sustentam a correção de textos: período longo demais, com orações encaixadas sem pontuação adequada, compromete a clareza — defeito típico de redação oficial mal feita, que a FCC apresenta para reescrita. Ao reescrever, dividir um período confuso em dois, mantendo os conectivos lógicos, costuma ser a solução correta; já fundir períodos apagando o conectivo de oposição ou de causa altera o sentido e é o erro plantado nas alternativas.`,
        [
          'Frase pode não ter verbo; oração gira em torno de um verbo; período termina em ponto.',
          'Parágrafo novo = mudança de foco, tempo ou etapa do argumento.',
          'Dividir período confuso preservando conectivos é reescrita válida.',
        ],
      ),
      sec(
        '6. Morfossintaxe: os termos da oração e suas funções',
        `Morfossintaxe é o estudo da palavra na sua função dentro da oração — a mesma palavra muda de função conforme o lugar que ocupa. O esqueleto é sujeito (de quem se declara algo) e predicado (o que se declara). Dentro do predicado, o verbo pode ser intransitivo (não pede complemento: "o segurado chegou"), transitivo direto (pede objeto direto, sem preposição: "o técnico conferiu os documentos"), transitivo indireto (pede objeto indireto, com preposição: "o técnico obedeceu às normas") ou de ligação (liga o sujeito a um predicativo: "o atendimento é digital"). Completam o quadro: adjunto adnominal (caracteriza o substantivo: "os documentos antigos"), adjunto adverbial (circunstância de tempo, lugar, modo: "conferiu ontem, na agência"), complemento nominal (completa nome que pede preposição: "a análise dos pedidos" — repare: "análise" é nome, não verbo), aposto (explica ou especifica: "São Luís, capital do Maranhão, recebe...") e vocativo (chamamento: "Servidor, confira o prazo").\n\nA FCC cobra função, não etiqueta decorada: pergunta que função exerce o termo sublinhado, ou em qual frase o termo exerce a mesma função. O teste é perguntar ao verbo: quem? o quê? a quem? quando/onde/como? E desconfiar da posição: sujeito pode vir depois do verbo ("chegaram os documentos") e objeto pode abrir a frase ("os documentos, o técnico já conferiu"). Quem classifica pela ordem das palavras, e não pela relação com o verbo, cai na inversão plantada pela banca.`,
        [
          'Sujeito + predicado é o esqueleto; o verbo manda nos complementos que pede.',
          'Objeto direto sem preposição; indireto com preposição; predicativo com verbo de ligação.',
          'Classifique pela relação com o verbo, não pela posição na frase.',
        ],
      ),
      sec(
        '7. Coordenação e subordinação: o período composto',
        `No período composto, as orações se ligam de dois modos. Na coordenação, as orações são independentes sintaticamente — cada uma se sustenta sozinha — ligadas por conjunção coordenativa ou justapostas por vírgula: aditivas (e, nem), adversativas (mas, porém, contudo), alternativas (ou... ou, ora... ora), conclusivas (logo, portanto, por isso) e explicativas (pois, porque explicando). Na subordinação, uma oração depende da outra e exerce função dentro dela: substantivas (exercem função de substantivo — sujeito, objeto: "é necessário que o servidor compareça"; "informou que o prazo venceu"), adjetivas (caracterizam um nome, introduzidas por pronome relativo: restritivas, sem vírgula, limitam o sentido — "os servidores que faltaram serão chamados"; explicativas, entre vírgulas, apenas acrescentam informação sobre todos — "os servidores, que faltaram, serão chamados") e adverbiais (circunstância: causa, condição, concessão, finalidade, tempo, consequência — o terreno dos conectivos do tópico G1.19).\n\nDois testes resolvem a maioria das questões. Primeiro: a oração pode ser retirada sem quebrar a gramática da outra? Se sim, tende a ser coordenada ou adjetiva explicativa; se a frase desaba, é subordinada essencial. Segundo: há vírgula em volta da adjetiva? Com vírgula, vale para todos (explicativa); sem vírgula, só para o subconjunto (restritiva) — trocar uma pela outra muda o sentido e é a pegadinha de pontuação mais cobrada. E atenção: "que" nem sempre é pronome relativo; em "informou que o prazo venceu", ele é conjunção integrante, introduzindo oração substantiva objetiva — não retoma nome algum.`,
        [
          'Coordenadas são independentes; subordinadas exercem função dentro da outra.',
          'Adjetiva restritiva (sem vírgula) limita; explicativa (com vírgula) vale para todos.',
          '"Que" relativo retoma nome; "que" integrante só introduz oração substantiva.',
        ],
      ),
    ],
    glossary: [
      { term: 'Tópico frasal', definition: 'Frase que anuncia a ideia central de um parágrafo.', example: '“A digitalização trouxe ganhos e riscos” abre parágrafo que detalha ambos.' },
      { term: 'Coesão referencial', definition: 'Retomada de elementos do texto por pronomes, elipse ou substituição lexical.', example: 'O órgão publicou o edital; ele entra em vigor em março.' },
      { term: 'Coesão sequencial', definition: 'Ligação lógica entre ideias por conectivos e expressões de transição.', example: 'Além disso, no entanto, portanto, por exemplo.' },
      { term: 'Progressão temática', definition: 'Avanço do texto com acréscimo de informação nova sobre tema reconhecível.', example: 'Cada parágrafo desenvolve um aspecto novo do tema.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: ordenação de frases',
      scenario: `Ordene as frases para formar um parágrafo coeso: (1) "Por isso, o instituto passou a enviar lembretes por mensagem de texto." (2) "Muitos segurados perdiam o prazo do recadastramento por esquecimento." (3) "Com os lembretes, a taxa de comparecimento aumentou." (A) 2-1-3 (B) 1-2-3 (C) 3-1-2 (D) 2-3-1`,
      resolution: `Passo 1: a frase 2 apresenta o problema sem pressupor nada — abre o parágrafo. Passo 2: "por isso" (frase 1) indica consequência do problema: vem em seguida. Passo 3: a frase 3 traz o resultado da medida ("com os lembretes") e fecha. Ordem: 2-1-3. Gabarito: A. Conectivo de consequência nunca abre texto, pois pressupõe causa anterior.`,
    },
    trap: 'Na ordenação, a FCC coloca como primeira alternativa a frase mais "bonita" ou mais geral, que na verdade pressupõe informação anterior ("Esse cenário, contudo, vem mudando"). Frase com "esse", "contudo" ou "além disso" não pode abrir o parágrafo: ela depende do que veio antes.',
    activities: [
      q('iprev-pt-base-04-a1', 'Assinale a frase que pode iniciar um parágrafo sem pressupor informação anterior:', ['Além disso, o prazo foi prorrogado.', 'O recadastramento de aposentados começa em março.', 'Esse problema, contudo, tem solução.', 'Por isso, os postos abrirão mais cedo.'], 1, 'Essa frase apresenta o tema de forma autônoma. As demais trazem marcas de dependência — "além disso", "esse problema", "por isso" — que pressupõem frases anteriores e, portanto, não podem abrir o parágrafo.'),
      q('iprev-pt-base-04-a2', 'Em "O diretor informou ao servidor que o processo dele seria arquivado", o pronome "dele" pode gerar ambiguidade porque:', ['não tem antecedente no texto.', 'está no plural.', 'deveria ser substituído por "seu" obrigatoriamente.', 'pode referir-se tanto ao diretor quanto ao servidor.'], 3, 'Há dois antecedentes masculinos singulares possíveis — diretor e servidor — e o pronome possessivo não decide entre eles. É o defeito de coesão referencial que a FCC explora; a correção seria repetir o substantivo pretendido.'),
      q('iprev-pt-base-04-a3', 'A expressão que introduz ideia de oposição em relação ao que foi dito antes é:', ['ademais.', 'por conseguinte.', 'no entanto.', 'isto é.'], 2, '"No entanto" é conectivo adversativo: opõe a ideia seguinte à anterior. "Ademais" adiciona, "por conseguinte" conclui e "isto é" explica ou retifica — cada transição anuncia uma relação lógica específica.'),
      q('iprev-pt-base-04-a4', 'Um parágrafo cuja primeira frase é "A fila presencial diminuiu, mas a demanda por atendimento assistido cresceu" provavelmente desenvolverá:', ['o contraste entre a redução da fila e o aumento da demanda assistida.', 'apenas o histórico da fila presencial.', 'a biografia do diretor do instituto.', 'o passo a passo do agendamento eletrônico.'], 0, 'O tópico frasal anuncia um contraste marcado pelo "mas": o desenvolvimento deve detalhar os dois polos — fila menor e demanda assistida maior. As outras opções fogem do tema anunciado ou tomam só metade dele.'),
    ],
  },

  // ---------------------------------------------------------- G1.5
  'iprev-pt-base-05': {
    readTimeMin: 16,
    sections: [
      sec(
        '1. Grafias que a pronúncia não resolve: x/ch, g/j, s/z e afins',
        `A ortografia oficial nem sempre segue o som: o mesmo fonema pode ser grafado de vários modos, e a FCC cobra as palavras de uso administrativo e geral em que a dúvida é real. Com som de "ch": enxergar, enxame, enxada, enxugar (após "en-" inicial, usa-se x: enxoval, enxerto — exceção: encher e derivados, com ch), mexer, xícara, xerife; com ch: chave, chegada, encher, preencher, ficha. Com som de "j": antes de e/i, g ou j — viagem (substantivo) × viajem (verbo viajar no subjuntivo: "que eles viajem"), ferrugem, tigela, berinjela, jiló, jeito, hoje; palavras com -agem, -igem, -ugem escrevem-se com g (viagem, origem, ferrugem), exceto pajem e lambujem.\n\nCom som de "z": casa, mesa, defesa, análise (s entre vogais soa z), mas também zebra, azar, prazer, vazio. Com som de "s": passo, processo, necessário (ss), exceção, concessão (ç após ditongo ou em terminações -ção de verbos em -ter/-tir: reter → retenção), ascensão, discussão (ss), consciência, ciência (sc). Regra prática para -ção × -ssão: substantivos derivados de verbos em -der/-ter/-tir tendem a -ção (reter/retenção, admitir/admissão — atenção, admitir gera admissão com ss, pois o radical tem d que vira ss); derivados de verbos em -ceder/-gredir geram -ssão (ceder/cessão, agredir/agressão). Como há exceções, a família da palavra é o melhor guia: quem conhece "admissível" escreve "admissão" sem hesitar.`,
        [
          'Após en- inicial, x (enxergar); exceção: encher/preencher com ch.',
          'Viagem (nome) × viajem (verbo); terminações -agem/-igem/-ugem com g.',
          'A família da palavra decide: admissível → admissão; reter → retenção.',
        ],
        `DÚVIDAS CLÁSSICAS
enxergar, enxame, mexer  | encher, preencher, ficha
viagem (substantivo)     | viajem (que eles viajem)
cessão, admissão, discussão | retenção, exceção, concessão`,
      ),
      sec(
        '2. Porquês, mal/mau, há/a e outros pares de uso',
        `Os quatro porquês: "por que" (pergunta ou "pelo qual": "Por que o prazo mudou?"; "o motivo por que liguei"), "porque" (explicação, causa: "Liguei porque o prazo mudou"), "por quê" (fim de frase interrogativa: "O prazo mudou por quê?") e "porquê" (substantivo, com artigo: "o porquê da mudança"). Mal × mau: "mal" é advérbio (oposto de bem: "atendeu mal") ou substantivo (o mal); "mau" é adjetivo (oposto de bom: "mau atendimento"). Há × a: "há" indica tempo passado ou existência ("há dois dias", "há vagas"); "a" indica tempo futuro ou distância ("daqui a dois dias", "a dez quilômetros").\n\nMais pares cobrados: onde (lugar fixo: "o posto onde trabalho") × aonde (movimento: "aonde você vai?"); senão (caso contrário: "Estude, senão reprova") × se não (condição: "Se não estudar, reprova"); tampouco (também não: "Não veio, tampouco avisou"); a fim de (finalidade: "a fim de cumprir o prazo") × afim (semelhante: "áreas afins"); demais (muito: "trabalhou demais"; os demais = os outros) × de mais (quantidade excedente: "não há vagas de mais" — uso raro, oposto de "de menos"); em vez de (em lugar de: "em vez de papel, use o sistema") × ao invés de (ao contrário de: "ao invés de diminuir, a fila aumentou"); acerca de (sobre) × a cerca de (aproximadamente) × há cerca de (tempo decorrido aproximado).`,
        [
          'Por que pergunta; porque explica; por quê fecha pergunta; o porquê é nome.',
          'Mal = oposto de bem; mau = oposto de bom. Há = passado; a = futuro/distância.',
          'Senão = caso contrário; se não = condição. A fim de = finalidade; afim = semelhante.',
        ],
      ),
      sec(
        '3. Hífen depois do Acordo Ortográfico',
        `O Acordo Ortográfico (vigente no Brasil desde 2016) simplificou o hífen nos prefixos. Regras essenciais: usa-se hífen quando o prefixo termina em vogal e o segundo elemento começa pela mesma vogal (anti-inflamatório, micro-ondas, contra-ataque, semi-interno); quando o segundo elemento começa por h (anti-higiênico, super-homem, pré-história); com os prefixos ex- (ex-diretor), vice- (vice-presidente), além-, aquém-, recém-, sem- (sem-terra), pós-, pré- e pró- quando tônicos (pós-graduação, pré-escola, pró-reitor); e em compostos consagrados (bem-vindo, mal-estar, guarda-chuva, segunda-feira, arco-íris).\n\nNão se usa hífen quando as vogais são diferentes (autoescola, infraestrutura, semiaberto), nem quando o prefixo termina em vogal e o segundo elemento começa por consoante diferente de r/s — e, diante de r ou s, a consoante dobra (antirreligioso, ultrassom, minissaia, contrarregra). Compostos de nome + adjetivo ou adjetivo + nome formam, em geral, palavra única sem hífen quando há perda de noção de composição (girassol, passatempo, pontapé), mas mantêm hífen em muitos casos consagrados (couve-flor, erva-doce, amor-perfeito). Para a prova, domine os prefixos: é onde a FCC concentra as questões, com pares como "autoavaliação" (sem hífen) × "anti-inflamatório" (com hífen).`,
        [
          'Hífen: vogais iguais (micro-ondas), segundo elemento com h, ex-/vice-/pós-/pré- tônicos.',
          'Sem hífen: vogais diferentes (autoescola); r/s dobram (ultrassom, antirreligioso).',
          'Consagrados mantêm hífen: bem-vindo, mal-estar, segunda-feira.',
        ],
        `HÍFEN — RESUMO
✓ anti-inflamatório, micro-ondas (vogais iguais)
✓ anti-higiênico, super-homem (h)
✓ ex-diretor, vice-presidente, pós-graduação
✗ autoescola, infraestrutura (vogais diferentes)
✗ ultrassom, antirreligioso (dobra o r/s, sem hífen)`,
      ),
      sec(
        '4. Maiúsculas, minúsculas e grafia de termos oficiais',
        `Usam-se maiúsculas em nomes próprios, siglas, nomes de instituições e órgãos ("Instituto de Previdência dos Servidores do Estado do Maranhão"), cargos quando acompanhados do nome ou em tratamento formal em documentos oficiais conforme o Manual de Redação ("o Presidente da República", "o Governador do Estado" — em texto jornalístico e na norma geral, cargos comuns vão em minúscula: "o diretor assinou"), títulos de leis e documentos oficiais ("Lei de Responsabilidade Fiscal", "Diário Oficial"), e no início de períodos. Meses, dias da semana, estações do ano e pontos cardeais em sentido genérico vão em minúscula: "em março", "segunda-feira", "no verão", "o norte do estado" (mas "Região Norte" como divisão oficial).\n\nTambém vão em minúscula os gentílicos ("maranhense", "brasileiro"), nomes de disciplinas em uso comum ("português", "matemática" — mas "Língua Portuguesa" como nome da disciplina no edital pode vir com maiúsculas por convenção do documento) e formas de tratamento abreviadas seguem a norma: V. Exa., V. Sa., Sr., Sra., Dr., Dra. A FCC cobra sobretudo o excesso de maiúsculas, vício de redação oficial antiga: "o Servidor deverá comparecer ao Setor de Benefícios" está errado na norma atual — servidor e setor, genéricos, em minúscula.`,
        [
          'Instituições e leis com maiúscula; cargos genéricos, meses e dias da semana em minúscula.',
          'Gentílicos em minúscula: maranhense, brasileiro.',
          'Excesso de maiúsculas é vício condenado pela norma e pelo Manual de Redação.',
        ],
      ),
      sec(
        '5. Palavras que a FCC adora grafar errado nas alternativas',
        `Há um repertório de grafias que retorna prova após prova. Domine: exceção (não "excessão"), privilégio (não "previlégio"), beneficente (não "beneficiente"), reivindicar (não "reinvindicar"), asterisco (não "asterístico"), supérfluo, frustrado (não "frustado"), ibero-americano, distorção, ascensão, pretensão (com s, de pretender → pretenso), compreensão, extensão, suspensão (com s), tensão, atenção. Verbos em -isar × -izar: derivados de palavras com s levam s (análise → analisar, pesquisa → pesquisar, paralisia → paralisar); formados com sufixo -izar a partir de adjetivo/substantivo sem s levam z (organizar, atualizar, digitalizar, fiscalizar).\n\nOutro grupo: palavras com ditongo ou hiato que geram troca de letras — "gratuito" (não "gratuíto" na pronúncia culta, e sem acento), "fortuito", "circuito", "fluido" (substantivo/adjetivo, sem acento; "fluído" é particípio de fluir), "rubrica" (pronuncia-se ru-BRI-ca, sem acento), "recorde" (re-COR-de), "item" (Í-tem, plural "itens"), "caráter" (plural "caracteres", com mudança de acento: ca-rac-TE-res). E os estrangeirismos aportuguesados: "abajur", "sutiã", "champanhe", "guichê", "maionese", "xampu". A estratégia é montar sua lista pessoal a partir dos erros: ortografia se fixa por exposição repetida às formas corretas.`,
        [
          'Exceção, privilégio, beneficente, reivindicar, asterisco: grafias clássicas de prova.',
          '-isar vem de palavra com s (analisar); -izar é sufixo formador (organizar).',
          'Gratuito, rubrica e recorde não levam acento; caráter → caracteres.',
        ],
      ),
    ],
    glossary: [
      { term: 'Acordo Ortográfico', definition: 'Norma que unificou a ortografia dos países de língua portuguesa; no Brasil, obrigatória desde 2016.', example: 'Aboliu o trema e o acento de ditongos abertos em paroxítonas (ideia).' },
      { term: 'Parônimo', definition: 'Palavra parecida com outra na forma, mas de sentido diferente.', example: 'Descrição (descrever) e discrição (reserva).' },
      { term: 'Prefixo', definition: 'Elemento que se antepõe à raiz modificando o sentido da palavra.', example: 'Anti- em anti-inflamatório; ex- em ex-diretor.' },
      { term: 'Aportuguesamento', definition: 'Adaptação gráfica de palavra estrangeira à ortografia do português.', example: 'Champanhe, abajur, guichê, xampu.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: grafia correta',
      scenario: `Assinale a alternativa em que todas as palavras estão grafadas corretamente: (A) exceção, privilégio, anti-inflamatório, autoescola. (B) excessão, previlégio, antiinflamatório, auto-escola. (C) exceção, privilégio, anti-inflamatório, auto-escola. (D) exceção, previlégio, anti-inflamatório, autoescola.`,
      resolution: `Passo 1: "exceção" com ç e um s — elimina B. Passo 2: "privilégio" com i na primeira sílaba — elimina D (e B). Passo 3: prefixo anti- diante de vogal igual (i+i) leva hífen: anti-inflamatório. Passo 4: auto- diante de vogal diferente (o+e) não leva hífen: autoescola — elimina C. Gabarito: A.`,
    },
    trap: 'A FCC mistura na mesma alternativa três palavras certas e uma errada por um detalhe (hífen a mais, s no lugar de z). Não marque pela "impressão geral": confira cada palavra, sobretudo as com prefixo e as terminações -ção/-ssão.',
    activities: [
      q('iprev-pt-base-05-a1', 'Assinale a frase grafada corretamente:', ['O prazo foi alterado porque houve falha no sistema.', 'Não sei porquê o prazo foi alterado.', 'Porque o prazo foi alterado?', 'Ele perguntou o porque da alteração.'], 0, '"Porque" junto e sem acento introduz explicação: é o caso da frase correta. Pergunta inicial pede "por que" separado; fim de pergunta, "por quê"; e o substantivo leva artigo e acento: "o porquê".'),
      q('iprev-pt-base-05-a2', 'Assinale a palavra grafada corretamente segundo o Acordo Ortográfico:', ['microondas', 'auto-escola', 'ultrassom', 'antiinflamatório'], 2, 'Prefixo terminado em vogal diante de s dobra a consoante e dispensa hífen: ultrassom. Micro-ondas e anti-inflamatório levam hífen por vogais iguais; autoescola, por vogais diferentes, escreve-se sem hífen.'),
      q('iprev-pt-base-05-a3', 'Em "O servidor atendeu ___ os segurados, demonstrando ___ preparo", completam corretamente as lacunas:', ['mau; mal.', 'mal; mal.', 'mau; mau.', 'mal; mau.'], 3, '"Atendeu mal" é advérbio, oposto de "bem"; "mau preparo" é adjetivo, oposto de "bom preparo". Trocar os dois é erro clássico: mal modifica verbo, mau qualifica substantivo.'),
      q('iprev-pt-base-05-a4', 'Assinale a alternativa com grafia correta de todas as palavras:', ['beneficiente, reivindicar, asterístico.', 'beneficente, reivindicar, asterisco.', 'beneficente, reinvindicar, asterisco.', 'beneficiente, reivindicar, asterisco.'], 1, 'As formas oficiais são "beneficente" (sem o segundo i), "reivindicar" (sem n após o rei-) e "asterisco" (sem t). São grafias que a FCC repete porque a pronúncia cotidiana induz ao erro.'),
    ],
  },

  // ---------------------------------------------------------- G1.6
  'iprev-pt-base-06': {
    readTimeMin: 15,
    sections: [
      sec(
        '1. Primeiro passo: encontrar a sílaba tônica',
        `Toda regra de acentuação depende de saber onde está a sílaba tônica — a pronunciada com mais força. Se é a última, a palavra é oxítona (café, papel, cipó); se é a penúltima, paroxítona (mesa, relatório, fácil); se é a antepenúltima, proparoxítona (médico, previdência — atenção: pre-vi-DÊN-cia, a tônica é a antepenúltima contando "cia" como uma sílaba; já "relatório" é re-la-TÓ-rio, paroxítona). Monossílabos tônicos são os que têm força própria (pé, mês, três, já) e se opõem aos átonos (de, que, se, me).\n\nO erro mais comum é classificar pela grafia em vez de pela pronúncia: "gratuito" pronuncia-se gra-TUI-to, paroxítona com ditongo, e não leva acento; "rubrica" é ru-BRI-ca; "recorde", re-COR-de; "Nobel" é no-BEL, oxítona; "ureter", u-re-TER. A FCC explora palavras cuja tônica o uso cotidiano desloca: quem acentua "gratuíto" ou "rúbrica" erra duas vezes — na pronúncia e na grafia. Antes de aplicar qualquer regra, pronuncie a palavra em voz alta (mentalmente) e marque a sílaba forte.`,
        [
          'Oxítona: tônica na última; paroxítona: na penúltima; proparoxítona: na antepenúltima.',
          'Classifique pela pronúncia, não pela grafia: gratuito, rubrica, recorde sem acento.',
          'Monossílabos tônicos têm força própria (pé, mês); átonos, não (de, que).',
        ],
      ),
      sec(
        '2. Proparoxítonas e oxítonas: as regras mais seguras',
        `Todas as proparoxítonas são acentuadas, sem exceção: médico, lâmpada, previdência, análise, pública, ônibus, xícara, última, época. Se a tônica é a antepenúltima sílaba, há acento — é a regra mais rentável da prova, porque basta identificar a tonicidade. Cuidado com palavras que parecem proparoxítonas mas são paroxítonas por ditongo final: "história" (his-TÓ-ria), "série" (SÉ-rie), "relatório" — são paroxítonas, mas também acentuadas por outra regra (paroxítonas terminadas em ditongo).\n\nOxítonas são acentuadas quando terminam em a, e, o (seguidos ou não de s), em ou ens: café, jacaré, cipó, avô, você, também, parabéns, armazéns, contém (singular) — e têm/vêm, dos verbos ter e vir no plural, levam acento circunflexo para se distinguirem do singular (ele tem / eles têm; ele vem / eles vêm). Oxítonas terminadas em outras letras não levam acento: papel, amor, feliz, computador, maracujá? Não — maracujá termina em a, logo acentua. Já "aqui", "ali", "tatu", "caju" terminam em i/u e não levam acento. Monossílabos tônicos seguem regra parecida: acentuam-se os terminados em a, e, o (pá, pé, pó, mês, três, gás), mas não os terminados em i/u (vi, nu, tu — pronome, sem acento).`,
        [
          'Toda proparoxítona é acentuada: médico, análise, previdência.',
          'Oxítona em a/e/o/em/ens acentua: café, você, também, parabéns.',
          'Ele tem / eles têm; ele vem / eles vêm: circunflexo marca o plural.',
        ],
        `ACENTUAÇÃO — NÚCLEO
proparoxítona → sempre acento (médico, lâmpada)
oxítona em a/e/o/em/ens → acento (café, também, parabéns)
oxítona em i/u/l/r/z → sem acento (caju, papel, feliz)
monossílabo tônico em a/e/o → acento (pá, pé, mês)`,
      ),
      sec(
        '3. Paroxítonas: acentua-se a exceção, não a regra',
        `A maioria das palavras do português é paroxítona terminada em a, e, o, em, ens — e essas NÃO levam acento: mesa, livro, exame, viagem, jovens. Acentuam-se as paroxítonas terminadas em: l (fácil, nível, móvel), r (caráter, repórter), x (tórax, fênix), n (hífen, pólen), ps (bíceps, fórceps), i/is (táxi, lápis, júri), us (vírus, ônus), um/uns (álbum, fórum — atenção: "álbuns"), ã/ãs (ímã, órfã), ditongo crescente ou decrescente (história, série, água, mágoa, órgão, bênção? Não: bênção é paroxítona terminada em ditongo ão, acentua-se o e por ser fechado — bên-ção). Resumo prático: se a paroxítona termina em a/e/o/em/ens, sem acento; qualquer outra terminação, com acento.\n\nDois detalhes cobrados: paroxítonas com ditongo aberto ei/oi perderam o acento no Acordo Ortográfico — ideia, assembleia, plateia, heroico, jiboia, paranoico escrevem-se sem acento (o acento permanece nas oxítonas: papéis, herói, dói, constrói). E o trema foi abolido: linguiça, frequência, tranquilo, cinquenta sem trema — o u continua pronunciado ou não conforme a palavra, mas não se marca mais. Restam apenas em nomes próprios estrangeiros e derivados (Müller).`,
        [
          'Paroxítona em a/e/o/em/ens: sem acento (mesa, exame, viagem).',
          'Paroxítona em l/r/x/n/i/us/um/ã/ditongo: com acento (fácil, táxi, álbum, história).',
          'Ideia, assembleia, heroico sem acento (Acordo); papéis e herói mantêm.',
        ],
      ),
      sec(
        '4. Hiatos, ditongos e acentos diferenciais que restaram',
        `Hiato é o encontro de vogais em sílabas separadas. Acentua-se o i ou u tônico em hiato quando forma sílaba sozinho ou seguido de s: saída, saúde, país, baú, egoísmo, juíza. Não se acentua: quando o i/u é seguido de nh (rainha, moinho, campainha); quando vem depois de ditongo em palavra paroxítona (feiura, bocaiuva, sauipe? — "saiu" não leva acento por ser oxítona terminada em u); e nas formas verbais com i/u precedido de ditongo. Também não levam acento os hiatos oo/ee: voo, enjoo, creem, veem, leem — o circunflexo de "vôo" e "crêem" foi abolido pelo Acordo.\n\nAcentos diferenciais mantidos: pôr (verbo) × por (preposição); pôde (passado) × pode (presente); têm/vêm (plural) × tem/vem (singular). O acento de "fôrma" (molde) é facultativo para distinguir de "forma". Foram abolidos: para (verbo parar) × para (preposição) — ambas sem acento; pela/pelo; polo; pera. A FCC cobra exatamente o que restou: frase com "pôde" no passado e "pode" no presente é clássica — "Ontem ele não pôde comparecer, mas hoje pode."`,
        [
          'Hiato com i/u tônico acentua: saída, país, baú; exceção: seguido de nh (rainha).',
          'Voo, creem, veem sem acento (Acordo aboliu o circunflexo dos hiatos oo/ee).',
          'Diferenciais vivos: pôr/por, pôde/pode, têm/tem, vêm/vem.',
        ],
      ),
      sec(
        '5. Acento e classe gramatical: quando a grafia decide o sentido',
        `Alguns acentos distinguem palavras de classes ou sentidos diferentes, e a FCC os cobra dentro de frases: "secretaria" (órgão, repartição) × "secretária" (pessoa ou função); "analise" (verbo, subjuntivo/imperativo: "que ele analise") × "análise" (substantivo); "pratica" (ele pratica) × "prática" (substantivo/adjetivo); "publica" (ele publica) × "pública" (adjetivo); "duvida" (ele duvida) × "dúvida" (substantivo); "fabrica" × "fábrica"; "critica" × "crítica". O padrão: a forma proparoxítona acentuada costuma ser substantivo ou adjetivo; a paroxítona sem acento, forma verbal.\n\nTambém há pares em que o acento marca tempo verbal: "cantamos" (presente) × "cantámos" (pretérito perfeito, na norma europeia; no Brasil, a distinção gráfica não é usual e a forma é "cantamos" para ambos, com o contexto decidindo — a FCC, banca brasileira, não cobra "cantámos"). Já "pôde/pode" e "têm/tem" são cobrados. Em questões de acentuação dentro de frase, primeiro identifique a classe e o tempo da palavra; a grafia correta decorre disso.`,
        [
          'Secretaria (órgão) × secretária (pessoa); análise (nome) × analise (verbo).',
          'Proparoxítona acentuada = nome/adjetivo; paroxítona sem acento = verbo.',
          'Pôde (passado) × pode (presente): acento marca o tempo.',
        ],
      ),
    ],
    glossary: [
      { term: 'Sílaba tônica', definition: 'Sílaba pronunciada com maior intensidade numa palavra.', example: 'Em “previdência”, a tônica é “dên”.' },
      { term: 'Hiato', definition: 'Encontro de duas vogais pronunciadas em sílabas separadas.', example: 'Sa-í-da, pa-ís, sa-ú-de.' },
      { term: 'Ditongo', definition: 'Encontro de vogal e semivogal na mesma sílaba.', example: 'Pai, ideia, história (ditongo crescente).' },
      { term: 'Acento diferencial', definition: 'Acento que distingue palavras homógrafas de sentidos diferentes.', example: 'Pôr (verbo) e por (preposição); pôde e pode.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: acentuação segundo a norma vigente',
      scenario: `Assinale a alternativa em que todas as palavras estão acentuadas corretamente: (A) idéia, vôo, saúde, análise. (B) ideia, voo, saúde, análise. (C) ideia, voo, saude, analise. (D) idéia, voo, saúde, analise.`,
      resolution: `Passo 1: "ideia" é paroxítona com ditongo aberto ei — o Acordo aboliu o acento (elimina A e D). Passo 2: "voo" tem hiato oo — sem circunflexo desde o Acordo. Passo 3: "saúde" tem u tônico em hiato — acentua-se. Passo 4: "análise" é proparoxítona — sempre acentuada (elimina C). Gabarito: B.`,
    },
    trap: 'A FCC usa grafias antigas como isca para quem estudou por material desatualizado: idéia, vôo, freqüência, heróico. Desde 2016, a norma vigente é ideia, voo, frequência, heroico. Se a alternativa "parece certa" por memória antiga, desconfie.',
    activities: [
      q('iprev-pt-base-06-a1', 'Assinale a palavra que deve receber acento gráfico:', ['assembleia', 'heroico', 'voo', 'saude'], 3, '"Saúde" tem o u tônico em hiato (sa-ú-de), caso de acentuação obrigatória. Assembleia e heroico perderam o acento do ditongo aberto em paroxítonas, e voo perdeu o circunflexo do hiato oo, ambos por força do Acordo Ortográfico.'),
      q('iprev-pt-base-06-a2', 'Em "Ontem o segurado não ___ comparecer, mas hoje ele ___", completam corretamente:', ['pode; pôde.', 'pôde; pode.', 'pode; pode.', 'pôde; pôde.'], 1, '"Pôde", com circunflexo, é pretérito perfeito (ontem não pôde); "pode", sem acento, é presente (hoje pode). É um dos poucos acentos diferenciais mantidos pelo Acordo e dos mais cobrados pela FCC.'),
      q('iprev-pt-base-06-a3', 'Todas as palavras são proparoxítonas — e, portanto, acentuadas — em:', ['médico, lâmpada, ônibus.', 'relatório, história, série.', 'café, você, também.', 'fácil, táxi, álbum.'], 0, 'Médico, lâmpada e ônibus têm a tônica na antepenúltima sílaba: proparoxítonas, sempre acentuadas. Relatório, história e série são paroxítonas com ditongo; café, você e também são oxítonas; fácil, táxi e álbum são paroxítonas acentuadas pela terminação.'),
      q('iprev-pt-base-06-a4', 'Assinale a frase com acentuação correta:', ['Eles tem direito ao benefício.', 'Ele têm direito ao benefício.', 'Eles têm direito ao benefício.', 'Ele tem, e eles tem também.'], 2, 'O verbo ter na terceira pessoa do plural leva circunflexo: "eles têm", para se distinguir do singular "ele tem". O mesmo ocorre com vir: ele vem, eles vêm. Essa é a única frase que respeita a concordância e o acento.'),
    ],
  },

  // ---------------------------------------------------------- G1.7
  'iprev-pt-base-07': {
    readTimeMin: 15,
    sections: [
      sec(
        '1. As dez classes e o critério da função',
        `As classes de palavras são dez: substantivo, artigo, adjetivo, numeral, pronome, verbo, advérbio, preposição, conjunção e interjeição. O ponto que a FCC cobra não é a lista, mas o critério: classe se define pela função na frase, não pela palavra isolada. "Jantar" é verbo em "vamos jantar cedo" e substantivo em "o jantar foi servido". "Certo" é adjetivo em "o documento certo", pronome indefinido em "certos servidores" (equivale a alguns) e advérbio em "ele agiu certo" (equivale a corretamente). "Muito" é advérbio em "trabalhou muito", pronome indefinido em "muitos compareceram" e adjetivo em "muita gente" — na gramática tradicional, determinante que acompanha substantivo.\n\nO método para classificar: pergunte o que a palavra faz na frase. Nomeia um ser? Substantivo. Caracteriza o substantivo? Adjetivo. Substitui ou acompanha o nome indicando pessoa, posse, demonstração? Pronome. Indica ação, estado ou fenômeno com flexão de tempo? Verbo. Modifica verbo, adjetivo ou outro advérbio, sem flexionar? Advérbio. Liga termos subordinando um ao outro? Preposição. Liga orações ou termos de mesma função? Conjunção. Quantifica com número exato ou ordem? Numeral. Determina o substantivo (o, a, um, uma)? Artigo. Expressa emoção de forma isolada? Interjeição.`,
        [
          'Classe se define pela função na frase, não pela palavra isolada.',
          'Certo/muito/jantar mudam de classe conforme o uso.',
          'Pergunte "o que a palavra faz aqui?" antes de classificar.',
        ],
        `DEZ CLASSES — FUNÇÃO
substantivo nomeia | adjetivo caracteriza | artigo determina
pronome substitui/acompanha | numeral quantifica/ordena
verbo ação/estado com tempo | advérbio modifica (invariável)
preposição subordina | conjunção coordena/subordina orações
interjeição expressa emoção`,
      ),
      sec(
        '2. Substantivo, adjetivo e artigo: o núcleo e seus satélites',
        `O substantivo nomeia seres, coisas, lugares, sentimentos e ações nominalizadas (aposentadoria, análise, concessão). Classifica-se em comum/próprio, concreto/abstrato, simples/composto, primitivo/derivado e coletivo (cardume de peixes, arquipélago de ilhas, elenco de artistas). O adjetivo caracteriza o substantivo e concorda com ele em gênero e número; pode vir anteposto com mudança de sentido: "grande homem" (ilustre) × "homem grande" (de estatura); "certa informação" (alguma) × "informação certa" (correta); "pobre servidor" (digno de pena) × "servidor pobre" (sem recursos). A FCC adora essa troca de posição.\n\nO artigo definido (o, a, os, as) indica ser determinado, já conhecido; o indefinido (um, uma, uns, umas), ser indeterminado ou mencionado pela primeira vez. A presença do artigo substantiva qualquer palavra: "o não", "o porquê", "o olhar", "o amanhã". E a ausência também significa: "ele é servidor" (profissão genérica) × "ele é o servidor responsável" (determinado). Locuções adjetivas (de ouro, de pedra, sem fim) equivalem a adjetivos: "coração de pedra" = coração pétreo, insensível — equivalência que a FCC cobra em reescrita.`,
        [
          'Adjetivo anteposto pode mudar o sentido: grande homem × homem grande.',
          'Artigo substantiva qualquer palavra: o não, o porquê, o olhar.',
          'Locução adjetiva equivale a adjetivo: de pedra = pétreo.',
        ],
      ),
      sec(
        '3. Pronome, numeral e as palavras que determinam o nome',
        `Pronomes substituem ou acompanham o substantivo: pessoais (eu, tu, ele, me, te, se, o, a, lhe, nós, vós, eles), possessivos (meu, teu, seu, nosso, vosso), demonstrativos (este, esse, aquele, isto, isso, aquilo), relativos (que, quem, o qual, cujo, onde, quanto), interrogativos (quem?, que?, qual?, quanto?), indefinidos (alguém, ninguém, tudo, nada, algum, nenhum, cada, qualquer, certo, vários). Quando acompanha o substantivo, é pronome adjetivo ("este documento"); quando o substitui, pronome substantivo ("este é o documento").\n\nNumerais indicam quantidade exata (cardinais: um, dois, mil), ordem (ordinais: primeiro, segundo), multiplicação (dobro, triplo) ou fração (meio, terço, metade). Não confunda numeral com artigo indefinido: "um servidor compareceu" pode ser artigo (algum servidor) ou numeral (apenas um, em oposição a dois) — o contexto e a ênfase decidem, e a FCC pode explorar a ambiguidade. Também não confunda "primeiro" numeral ordinal com advérbio: em "primeiro, confira os dados", funciona como advérbio de ordem no discurso.`,
        [
          'Pronome adjetivo acompanha o nome; pronome substantivo o substitui.',
          'Numerais: cardinais, ordinais, multiplicativos e fracionários.',
          '"Um" pode ser artigo ou numeral: o contexto decide.',
        ],
      ),
      sec(
        '4. Verbo e advérbio: ação no tempo e circunstância invariável',
        `O verbo expressa ação, estado, mudança de estado ou fenômeno da natureza, flexionando-se em pessoa, número, tempo, modo e voz. Locuções verbais combinam auxiliar e forma nominal (infinitivo, gerúndio, particípio): "vai apresentar", "está apresentando", "tem apresentado", "foi apresentado". O advérbio modifica verbo, adjetivo ou outro advérbio e é invariável: advérbios de tempo (hoje, ontem, já, ainda), lugar (aqui, ali, longe), modo (bem, mal, assim, depressa), intensidade (muito, pouco, bastante, demais), afirmação (sim, certamente), negação (não, nunca, jamais), dúvida (talvez, provavelmente) e os terminados em -mente (rapidamente, oficialmente).\n\nArmadilhas clássicas: "bastante" é advérbio invariável quando modifica verbo ("trabalhou bastante") e adjetivo/pronome variável quando acompanha substantivo ("bastantes servidores"); "meio" é advérbio invariável ("meio cansada" — nunca "meia cansada" nesse sentido) e numeral fracionário em "meia hora", "meio-dia"; "só" é advérbio (somente: "só ele veio") ou adjetivo (sozinho: "ele estava só"); "mesmo" pode ser pronome demonstrativo de identidade ("o mesmo servidor"), advérbio (realmente: "ele veio mesmo") ou conjunção concessiva em "mesmo que". Classificar exige olhar a função, sempre.`,
        [
          'Verbo flexiona em pessoa, número, tempo, modo e voz; advérbio é invariável.',
          'Bastante/meio/só/mesmo mudam de classe e de flexão conforme a função.',
          '"Meio cansada" (advérbio) × "meia hora" (numeral fracionário).',
        ],
      ),
      sec(
        '5. Preposição, conjunção e interjeição: as palavras de ligação',
        `Preposições ligam termos subordinando um ao outro e estabelecem relações de sentido: a, ante, após, até, com, contra, de, desde, em, entre, para, perante, por, sem, sob, sobre, trás — e as acidentais (conforme, durante, mediante, segundo, salvo, exceto, fora). Combinam-se com artigos e pronomes: do, na, pelo, neste, daquilo. Locuções prepositivas equivalem a uma preposição: a fim de, em vez de, por meio de, de acordo com, em relação a. A escolha da preposição é regida pelo termo anterior (regência) e muda o sentido: "trabalhar para o instituto" × "trabalhar pelo instituto" × "trabalhar no instituto".\n\nConjunções ligam orações ou termos de mesma função: coordenativas (aditivas e, nem; adversativas mas, porém; alternativas ou; conclusivas logo, portanto; explicativas pois, porque) e subordinativas (integrantes que, se; causais porque, já que; concessivas embora, ainda que; condicionais se, caso; finais para que, a fim de que; temporais quando, enquanto; conformativas conforme, como; comparativas como, quanto; consecutivas tão... que; proporcionais à medida que). A palavra "que" é o camaleão: pronome relativo ("o documento que assinei"), conjunção integrante ("disse que viria"), conjunção causal/explicativa ("venha, que é tarde"), preposição em perífrases ("ter que fazer" — uso consagrado ao lado de "ter de"), partícula expletiva ("quase que caí"). Interjeições expressam emoção e equivalem a frases inteiras: ah!, oh!, puxa!, atenção!, silêncio! — em textos oficiais, não aparecem; em crônicas de prova, marcam oralidade.`,
        [
          'Preposição subordina termo a termo; conjunção liga orações ou termos equivalentes.',
          '"Que" pode ser pronome relativo, conjunção integrante, causal ou partícula expletiva.',
          'Locuções prepositivas: a fim de, em vez de, por meio de, de acordo com.',
        ],
      ),
    ],
    glossary: [
      { term: 'Locução adjetiva', definition: 'Expressão com valor de adjetivo, geralmente preposição + substantivo.', example: 'Coração de pedra (= pétreo); amor de mãe (= materno).' },
      { term: 'Locução verbal', definition: 'Conjunto de verbo auxiliar + forma nominal com valor de um só verbo.', example: 'Vai apresentar, está apresentando, foi apresentado.' },
      { term: 'Substantivação', definition: 'Uso de palavra de outra classe como substantivo, geralmente com artigo.', example: 'O não, o porquê, o olhar, o amanhã.' },
      { term: 'Palavra invariável', definition: 'Palavra que não flexiona em gênero, número, pessoa ou tempo.', example: 'Advérbios, preposições, conjunções e interjeições.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: classe conforme a função',
      scenario: `Em "Certos servidores agiram certo ao conferir o documento certo", a palavra "certo" é, respectivamente: (A) adjetivo, adjetivo, adjetivo. (B) pronome indefinido, advérbio, adjetivo. (C) advérbio, pronome indefinido, adjetivo. (D) pronome indefinido, adjetivo, advérbio.`,
      resolution: `Passo 1: "certos servidores" = alguns servidores: pronome indefinido. Passo 2: "agiram certo" = agiram corretamente, modifica o verbo: advérbio (invariável). Passo 3: "documento certo" = documento correto, caracteriza o substantivo: adjetivo. Gabarito: B. A mesma palavra, três classes — decide a função em cada ocorrência.`,
    },
    trap: 'Classificar a palavra isolada, pelo "rótulo" decorado, é o erro que a FCC induz: ela coloca "muito", "certo", "só" ou "que" em funções incomuns. Antes de responder, substitua por um equivalente (muito = bastante? muitos? muita coisa?) e veja o que a palavra está fazendo na frase.',
    activities: [
      q('iprev-pt-base-07-a1', 'Em "Ela estava meio cansada e pediu meia hora de pausa", as palavras destacadas são, respectivamente:', ['numeral e advérbio.', 'adjetivo e adjetivo.', 'advérbio e numeral fracionário.', 'pronome e numeral cardinal.'], 2, '"Meio cansada": meio modifica o adjetivo e é advérbio invariável. "Meia hora": meia indica fração da hora, numeral fracionário, e por isso flexiona no feminino. A flexão denuncia a classe em cada caso.'),
      q('iprev-pt-base-07-a2', 'Assinale a frase em que "que" é pronome relativo:', ['O documento que foi assinado está no arquivo.', 'O diretor afirmou que o prazo será cumprido.', 'Venha logo, que a reunião vai começar.', 'É preciso que todos compareçam.'], 0, 'Em "o documento que foi assinado", o "que" retoma "documento" e pode ser substituído por "o qual": pronome relativo. Nas demais, é conjunção integrante (introduz oração subordinada substantiva) ou explicativa.'),
      q('iprev-pt-base-07-a3', 'Em "Bastantes servidores trabalharam bastante no recadastramento", a palavra "bastante(s)" é:', ['advérbio nas duas ocorrências.', 'pronome indefinido na primeira e advérbio na segunda.', 'adjetivo nas duas ocorrências.', 'numeral na primeira e pronome na segunda.'], 1, 'Acompanhando o substantivo e flexionando no plural ("bastantes servidores"), é pronome indefinido; modificando o verbo e invariável ("trabalharam bastante"), é advérbio de intensidade. A concordância revela a função.'),
      q('iprev-pt-base-07-a4', 'A expressão destacada tem valor de adjetivo em:', ['Ele chegou de manhã.', 'Falou de coragem e de medo.', 'Saiu de casa cedo.', 'O servidor de plantão atendeu ao público.'], 3, '"De plantão" caracteriza o substantivo "servidor" (equivale a "plantonista"): locução adjetiva. Nas demais, as expressões indicam tempo, assunto ou origem, funcionando como adjuntos adverbiais ou complementos.'),
    ],
  },

  // ---------------------------------------------------------- G1.8
  'iprev-pt-base-08': {
    readTimeMin: 17,
    sections: [
      sec(
        '1. Concordância verbal: o verbo concorda com o núcleo do sujeito',
        `A regra geral é simples: o verbo concorda em pessoa e número com o núcleo do sujeito. O difícil é encontrar o núcleo quando há termos intercalados: "A lista de documentos exigidos pelo edital foi publicada" — o núcleo é "lista" (singular), não "documentos". "O conjunto de medidas adotadas reduziu as filas" — núcleo "conjunto". Sujeito composto anteposto leva o verbo ao plural: "O diretor e o secretário assinaram". Sujeito composto posposto admite concordância com o núcleo mais próximo ou com todos: "Assinou o diretor e o secretário" ou "Assinaram o diretor e o secretário" — ambas aceitas, a segunda mais recomendada na escrita formal.\n\nCasos especiais frequentes na FCC: expressões partitivas ("a maioria dos servidores", "grande parte dos pedidos", "metade dos candidatos") admitem singular (concordância com o núcleo) ou plural (com o especificador): "A maioria dos servidores compareceu/compareceram" — as duas são corretas, e a banca pode cobrar justamente essa dupla possibilidade. "Mais de um" pede singular ("mais de um servidor faltou"); "mais de dois", plural. Porcentagem: o verbo concorda com o número ou com o especificador — "10% dos pedidos foram deferidos"; "1% dos pedidos foi deferido/foi deferidos" conforme o foco. Pronome relativo "que": o verbo concorda com o antecedente ("fui eu que assinei", "fomos nós que assinamos"); "quem" pede terceira pessoa do singular ou concorda com o antecedente ("sou eu quem assina/assino").`,
        [
          'Encontre o núcleo do sujeito: termos intercalados não mandam no verbo.',
          'Partitivas (a maioria dos...) admitem singular ou plural.',
          '"Mais de um" + singular; "mais de dois" + plural.',
        ],
      ),
      sec(
        '2. Verbos impessoais: haver, fazer e fenômenos da natureza',
        `Verbo impessoal não tem sujeito e fica na terceira pessoa do singular. É o caso de "haver" com sentido de existir ("Há vagas no concurso", "Havia muitos pedidos pendentes", "Haverá reunião amanhã") e de "fazer" indicando tempo decorrido ou fenômeno meteorológico ("Faz dois anos que ele se aposentou", "Faz frio hoje"). Também são impessoais os verbos de fenômenos da natureza em sentido próprio: "Choveu durante a perícia", "Anoiteceu cedo". Atenção: usados figuradamente, ganham sujeito e concordam: "Choveram reclamações na ouvidoria".\n\nO erro mais cobrado: pluralizar o auxiliar de locução com haver impessoal. O correto é "Deve haver vagas", "Pode haver atrasos", "Vai haver mudanças" — nunca "devem haver", "podem haver". O mesmo vale para "fazer" temporal: "Deve fazer dois anos". Já "existir" é pessoal e concorda: "Existem vagas", "Existiam pedidos pendentes". A FCC coloca "haviam muitos segurados" como alternativa errada clássica: com sentido de existir, é "havia". Se "haver" for auxiliar de tempo composto, concorda normalmente: "Eles haviam chegado cedo".`,
        [
          'Haver = existir: impessoal, singular ("há vagas", "havia pedidos").',
          'Fazer = tempo/clima: impessoal ("faz dois anos", "faz frio").',
          'Locução com haver impessoal: "deve haver", nunca "devem haver".',
        ],
        `IMPERSSOAIS
✓ Há vagas. Havia pedidos. Haverá reunião.
✗ Hão vagas. Haviam pedidos. (haver = existir)
✓ Deve haver atrasos.  ✗ Devem haver atrasos.
✓ Existem vagas. (existir concorda)`,
      ),
      sec(
        '3. Concordância nominal: determinantes e qualificadores',
        `Artigo, adjetivo, pronome e numeral concordam em gênero e número com o substantivo a que se referem: "as novas regras publicadas". Adjetivo posposto a dois ou mais substantivos pode ir ao plural (concordância com todos) ou concordar com o mais próximo, se a referência for só a ele: "documentos e formulários assinados" (ambos) × "documentos e formulário assinado" — a posição e a flexão indicam o alcance. Adjetivo anteposto concorda com o substantivo mais próximo: "novos formulários e fichas" — "novos" concorda com "formulários", embora se refira também às fichas.\n\nPalavras que geram dúvida: "anexo" e "incluso" são adjetivos e concordam ("seguem anexas as cópias", "as planilhas inclusas"); já "em anexo" é expressão invariável ("seguem em anexo as cópias"). "Obrigado/obrigada" concorda com quem agradece. "Mesmo" concorda quando é pronome de identidade ("elas mesmas assinaram") e é invariável como advérbio ("elas vieram mesmo"). "Próprio" concorda ("elas próprias"). "Só" adjetivo concorda ("elas ficaram sós") e advérbio é invariável ("só elas vieram"). "É proibido/é necessário/é bom" ficam invariáveis sem artigo ("é proibido fumar", "é necessário paciência" — com substantivo genérico) e concordam com artigo ou substantivo determinado ("é proibida a entrada", "é necessária a apresentação do documento").`,
        [
          'Anexo/incluso concordam; "em anexo" é invariável.',
          'Obrigado concorda com quem fala; mesmo/próprio/só dependem da função.',
          '"É proibido fumar" (sem artigo) × "é proibida a entrada" (com artigo).',
        ],
      ),
      sec(
        '4. Silepse, sujeito oculto e concordância com o sentido',
        `Silepse é a concordância com a ideia, não com a forma: "Vossa Excelência determinou" (verbo na terceira pessoa, embora se fale com a pessoa); "A maioria decidiu" × "a maioria decidiram" (silepse de número); "São Paulo é uma cidade acolhedora" — o nome próprio de lugar leva artigo conforme o uso consagrado ("a Bahia", "o Maranhão", mas "São Luís" sem artigo em muitos contextos). A concordância ideológica também aparece em "os Estados Unidos são" (plural, pela ideia de vários estados; a norma admite "os Estados Unidos é" tratando como país unitário, mas a forma plural é a consagrada em textos formais brasileiros) e "Minas Gerais é" (singular, nome de estado).\n\nSujeito oculto ou desinencial é recuperado pela desinência verbal e pelo contexto: "Assinamos o termo ontem" (nós). Sujeito indeterminado ocorre com verbo na terceira pessoa do plural sem referente ("Disseram que o prazo mudou"), com "se" índice de indeterminação junto a verbo intransitivo ou transitivo indireto ("Precisa-se de servidores", "Vive-se bem aqui") e com infinitivo impessoal ("É proibido fumar"). Não confunda com a partícula apassivadora: em "Vendem-se imóveis", há sujeito paciente ("imóveis") e o verbo vai ao plural — esse contraste é o coração das questões de voz passiva sintética.`,
        [
          'Silepse: concordância com a ideia (Vossa Excelência determinou).',
          '"Precisa-se de servidores": se = indeterminação, verbo no singular.',
          '"Vendem-se imóveis": se = apassivador, verbo concorda com o sujeito paciente.',
        ],
      ),
      sec(
        '5. Concordância em textos oficiais: os erros que a FCC planta',
        `Em questões de correção de frase oficial, os erros plantados costumam ser: verbo longe do sujeito concordando com o termo mais próximo ("A relação dos beneficiários contemplados foram divulgada" — o núcleo é "relação", singular); "segue anexo" sem concordância ("seguem anexos os documentos"); "é proibido a entrada"; "devem haver"; "fazem dois meses"; particípio sem concordância na passiva ("as cópias foram enviado"); e adjetivo invariável indevido ("as informações prestadas foram insuficientes" está certo; "foi insuficientes", errado). O método é sublinhar cada verbo, perguntar "quem/o quê?" para achar o sujeito e conferir número e pessoa; depois, conferir cada adjetivo e particípio com seu substantivo.\n\nTambém aparece a concordância do verbo "ser" com o predicativo em casos como "Tudo são flores" (o verbo concorda com o predicativo plural quando o sujeito é pronome neutro: tudo, isso, o que), "O problema são os prazos" (sujeito singular, predicativo plural: admite-se "são" pela atração do predicativo, e a forma consagrada é essa), "Eram três horas" (ser indicando horas concorda com o numeral: "é uma hora", "são duas horas", "é meio-dia", "são meio-dia e meia"? Não: "é meio-dia e meia" — o verbo concorda com "meio-dia"). Datas: "Hoje são 5 de maio" ou "hoje é 5 de maio" — ambas aceitas, a primeira concordando com "dias" subentendido.`,
        [
          'Verbo longe do sujeito: ache o núcleo antes de julgar a concordância.',
          '"Tudo são flores", "o problema são os prazos": ser atraído pelo predicativo.',
          'Horas: "é uma hora", "são duas horas", "é meio-dia e meia".',
        ],
      ),
    ],
    glossary: [
      { term: 'Núcleo do sujeito', definition: 'Substantivo principal do sujeito, com o qual o verbo concorda.', example: 'A lista de documentos foi publicada (núcleo: lista).' },
      { term: 'Verbo impessoal', definition: 'Verbo sem sujeito, usado na terceira pessoa do singular.', example: 'Há vagas; faz dois anos; choveu.' },
      { term: 'Silepse', definition: 'Concordância com a ideia expressa, e não com a forma gramatical.', example: 'Vossa Excelência determinou (3ª pessoa).' },
      { term: 'Expressão partitiva', definition: 'Expressão que indica parte de um conjunto, admitindo concordância dupla.', example: 'A maioria dos servidores compareceu/compareceram.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: correção de concordância',
      scenario: `Assinale a frase correta quanto à concordância: (A) Haviam muitos pedidos aguardando análise. (B) Devem haver novas vagas no próximo concurso. (C) Fazem dois anos que o sistema foi implantado. (D) Deve haver novas vagas no próximo concurso.`,
      resolution: `Passo 1: "haver" com sentido de existir é impessoal — "havia muitos pedidos", não "haviam" (elimina A). Passo 2: na locução, o auxiliar também fica no singular: "deve haver", não "devem haver" (elimina B). Passo 3: "fazer" indicando tempo é impessoal: "faz dois anos", não "fazem" (elimina C). Gabarito: D.`,
    },
    trap: 'A FCC distancia o verbo do sujeito com uma fileira de complementos para fazer você concordar com a palavra vizinha: "A análise dos documentos apresentados pelos segurados foram concluída." O núcleo é "análise" — o correto é "foi concluída". Ache o núcleo antes de julgar.',
    activities: [
      q('iprev-pt-base-08-a1', 'Assinale a frase correta:', ['A relação de beneficiários contemplados foram divulgada.', 'A relação de beneficiários contemplados foi divulgada.', 'As relação de beneficiários foi divulgadas.', 'A relação de beneficiários contemplados foram divulgadas.'], 1, 'O núcleo do sujeito é "relação", singular feminino: o verbo e o particípio vão ao singular ("foi divulgada"). "Beneficiários contemplados" é complemento que não comanda a concordância, por mais próximo que esteja do verbo.'),
      q('iprev-pt-base-08-a2', 'Assinale a frase correta quanto à concordância nominal:', ['Seguem anexo as cópias dos documentos.', 'Segue anexas as cópias dos documentos.', 'Seguem em anexas as cópias dos documentos.', 'Seguem anexas as cópias dos documentos.'], 3, '"Anexo" é adjetivo e concorda com "cópias": "seguem anexas as cópias". A alternativa com "em anexo" também seria possível se fosse invariável ("seguem em anexo as cópias"), mas "em anexas" mistura as duas construções.'),
      q('iprev-pt-base-08-a3', 'Em "Precisa-se de técnicos previdenciários", o verbo está no singular porque:', ['o sujeito é "técnicos".', 'o "se" é partícula apassivadora.', 'o "se" é índice de indeterminação do sujeito.', '"precisar" é verbo impessoal.'], 2, 'Com verbo transitivo indireto ("precisar de"), o "se" indetermina o sujeito e o verbo fica na terceira pessoa do singular. Diferente é "contratam-se técnicos", em que o "se" apassiva e o verbo concorda com o sujeito paciente.'),
      q('iprev-pt-base-08-a4', 'Assinale a frase correta:', ['É proibida a entrada de animais.', 'É proibido a entrada de animais.', 'É proibida entrada de animais sem guia.', 'São proibido fumar no recinto.'], 0, 'Com substantivo determinado por artigo, a expressão concorda: "é proibida a entrada". Sem artigo e com sentido genérico, fica invariável: "é proibido fumar", "é proibido entrada de animais" — a presença do artigo decide a concordância.'),
    ],
  },

  // ---------------------------------------------------------- G1.9
  'iprev-pt-base-09': {
    readTimeMin: 17,
    sections: [
      sec(
        '1. Regência: a preposição que o verbo e o nome exigem',
        `Regência é a relação de dependência entre um termo regente (verbo ou nome) e seu complemento, marcada ou não por preposição. Verbo transitivo direto liga-se ao objeto sem preposição ("o instituto publicou o edital"); transitivo indireto exige preposição ("o segurado recorreu da decisão", "a medida atende às exigências"); bitransitivo pede dois objetos ("informou o segurado sobre o prazo"). Regência nominal é a preposição exigida por substantivo, adjetivo ou advérbio: "compatível com", "favorável a", "contrário a", "apto a/para", "capaz de", "ansioso por", "obediência a", "acesso a", "respeito a/por".\n\nA FCC cobra regência dentro de frases de correção e de reescrita: trocar a preposição pode ser apenas erro ("obedeceu o regulamento" em vez de "obedeceu ao regulamento") ou mudança de sentido (assistir, visar, aspirar — seção seguinte). Também cobra a regência em pronomes relativos: "o cargo a que aspiro", "a norma a que obedeço", "o documento de que preciso", "a cidade em que moro" — a preposição que o verbo exige deve aparecer antes do relativo. Omiti-la ("o cargo que aspiro") é erro clássico de prova e de redação.`,
        [
          'Transitivo direto: sem preposição; indireto: com preposição exigida.',
          'Regência nominal: compatível com, favorável a, apto a, acesso a.',
          'A preposição exigida aparece antes do pronome relativo: "o cargo a que aspiro".',
        ],
      ),
      sec(
        '2. Verbos cuja regência muda o sentido',
        `Alguns verbos mudam de significado conforme a regência, e são os preferidos da FCC. Assistir: com preposição a = presenciar ("assistiu à sessão"); sem preposição = socorrer, prestar assistência ("o médico assistiu o paciente"); com objeto indireto lhe = caber, pertencer ("assiste-lhe o direito de recorrer"). Visar: com a = objetivar ("a medida visa à redução das filas"); sem preposição = rubricar, dar visto ("visou o documento") ou mirar ("visou o alvo"). Aspirar: com a = desejar ("aspira ao cargo"); sem preposição = respirar, inalar ("aspirou o ar puro"). Implicar: no sentido de acarretar, é transitivo direto ("a falha implicou atraso", sem "em"); implicar com = implicância, antipatia. Proceder: com a = realizar ("procedeu à análise"); sem complemento ou com de = ter fundamento/origem ("o pedido não procede", "procede de São Luís").\n\nOutros verbos de regência cobrada: obedecer e desobedecer a ("obedeceu às normas" — objeto indireto, por isso "obedeceu-lhes", nunca "obedeceu-os"); preferir: prefere-se uma coisa a outra, sem "mais" nem "do que" ("prefiro o atendimento presencial ao digital" — "prefiro mais... do que" é erro condenado); informar/comunicar/avisar: informar alguém de algo ou informar algo a alguém ("informou o segurado do prazo" / "informou o prazo ao segurado"); perdoar: perdoar alguém (pessoa, direto) e perdoar a alguém a falta, ou perdoar a falta (coisa); pagar: pagar o boleto (coisa, direto) e pagar ao credor (pessoa, indireto) — "paguei o servidor" é erro de regência que a FCC adora; namorar, noivar, casar: transitivos diretos na norma culta ("namora a colega", "casou a filha" × "casou-se com"); chegar e ir: chegar a ("chegou ao posto"), ir a/para — "chegar em" é uso coloquial condenado em prova.`,
        [
          'Assistir a = presenciar; assistir = socorrer. Visar a = objetivar; visar = rubricar.',
          'Preferir X a Y, sem "mais" nem "do que". Obedecer a (obedeceu-lhes).',
          'Pagar a conta (coisa) × pagar ao credor (pessoa). Implicar atraso, sem "em".',
        ],
        `REGÊNCIAS QUE MUDAM O SENTIDO
assistir à sessão (presenciar) | assistir o paciente (socorrer)
visar à redução (objetivar)    | visar o documento (rubricar)
aspirar ao cargo (desejar)     | aspirar o ar (respirar)
implicou atraso (acarretar, sem "em")`,
      ),
      sec(
        '3. Crase: o encontro da preposição com o artigo',
        `Crase é a fusão da preposição a com o artigo feminino a/as (ou com o a inicial de demonstrativos aquele/aquela/aquilo e de "a qual"): a + a = à. Só ocorre se houver, ao mesmo tempo, preposição exigida pela regência e artigo definido feminino. Teste prático: substitua o termo feminino por um masculino equivalente; se aparecer "ao", há crase no feminino. "Refiro-me à diretora" → "refiro-me ao diretor": crase. "Refiro-me a uma diretora" → "a um diretor": sem crase, porque não há artigo definido.\n\nCasos obrigatórios: diante de palavra feminina determinada regida por preposição a ("chegou à agência", "obedeceu às normas"); nas locuções adverbiais, prepositivas e conjuntivas femininas ("à tarde", "à noite", "à medida que", "à espera de", "à disposição") — atenção: "a partir de" não leva crase, porque "partir" é verbo; diante de "aquele/aquela/aquilo" regidos por a ("refiro-me àquele processo"); em "à moda de" mesmo com o substantivo oculto ("bife à milanesa", "escreveu à Machado de Assis"). Casos proibidos: antes de palavra masculina, de verbo ("começou a trabalhar"), de pronome pessoal e de tratamento ("entreguei a ela", "a Vossa Senhoria"), de artigo indefinido, de nome de cidade sem artigo ("foi a São Luís" — mas "foi à São Luís dos azulejos" se houver especificação que exija artigo), e em expressões com palavras repetidas ("cara a cara", "gota a gota"). Facultativa: antes de nome próprio feminino de pessoa ("entreguei a/à Maria") e de pronomes possessivos femininos ("refiro-me a/à sua proposta") e depois da preposição até ("foi até a/à agência").`,
        [
          'Crase = preposição a + artigo a; teste trocando pelo masculino (ao → à).',
          'Proibida antes de verbo, masculino, pronome pessoal e "a partir de".',
          'Facultativa antes de nome próprio feminino e possessivo: a/à Maria, a/à sua proposta.',
        ],
      ),
      sec(
        '4. Regência nominal e os complementos de nomes',
        `Substantivos e adjetivos também regem preposições, e a troca gera erro: "acesso ao sistema" (não "do sistema" nesse sentido), "respeito às normas", "obediência ao regulamento", "favorável à proposta", "contrário à mudança", "compatível com o cargo", "incompatível com", "apto ao trabalho/para o trabalho", "capaz de", "impossibilitado de", "ansioso por", "sedento de", "propenso a", "tendência a/para", "aversão a/por", "simpatia por", "antipatia por", "preferência por", "necessidade de", "certeza de", "dúvida sobre/acerca de", "interesse por/em", "responsável por", "culpado de/por".\n\nEm reescritas, ao nominalizar um verbo, a regência se mantém: "obedecer às normas" → "obediência às normas"; "acessar o sistema" → "acesso ao sistema" (o objeto direto vira complemento com a); "respeitar o prazo" → "respeito ao prazo". A FCC cobra essa correspondência: alternativa que nominaliza e troca a preposição está errada. Também cobra o paralelismo: termos coordenados devem compartilhar a mesma regência ou repeti-la — "favorável e compatível com a proposta" está errado, porque favorável pede a e compatível pede com; o correto é "favorável à proposta e compatível com ela".`,
        [
          'Nominalização mantém a regência: obedecer às normas → obediência às normas.',
          'Acessar o sistema → acesso ao sistema (objeto vira complemento com a).',
          'Paralelismo: "favorável à proposta e compatível com ela", sem compartilhar preposição indevida.',
        ],
      ),
      sec(
        '5. Onde, aonde, cujo e a regência dos relativos',
        `Pronomes relativos herdam a regência do verbo da oração: "a norma a que obedeço" (obedecer a), "o documento de que necessito" (necessitar de), "o cargo a que aspiro" (aspirar a), "a cidade em que resido" (residir em), "a pessoa com quem falei" (falar com). Com "o qual/a qual", a preposição fica ainda mais visível: "a norma à qual obedeço", "o documento do qual necessito". Onde equivale a "em que" e só se usa para lugar: "o posto onde trabalho" — não "a situação onde..." nem "o dia onde...", usos condenados; para tempo, "em que" ou "quando"; para situação abstrata, "em que". Aonde indica movimento para lugar: "a cidade aonde ele foi" (ir a); donde, procedência: "a cidade donde veio".\n\nCujo indica posse e concorda com o substantivo seguinte, sem artigo depois dele: "o servidor cujo processo foi arquivado", "a servidora cujos documentos foram aceitos" — nunca "cujo o processo". A preposição pode preceder o cujo conforme a regência do termo seguinte: "o autor a cuja obra me refiro". Quem, precedido de preposição, refere-se a pessoa: "a pessoa a quem me dirigi". Erros plantados pela FCC: "o documento que necessito" (falta o de), "a cidade que moro" (falta o em), "cujo o prazo venceu". Corrigir regência de relativo é ponto quase garantido.`,
        [
          'Relativo herda a preposição do verbo: "a norma a que obedeço".',
          'Onde só para lugar; aonde, movimento; donde, procedência.',
          'Cujo concorda com o nome seguinte e dispensa artigo: "cujo processo".',
        ],
      ),
    ],
    glossary: [
      { term: 'Regência', definition: 'Relação de dependência entre termo regente e complemento, com ou sem preposição.', example: 'Obedecer às normas; publicar o edital.' },
      { term: 'Crase', definition: 'Fusão da preposição a com o artigo feminino a/as, marcada pelo acento grave.', example: 'Chegou à agência; obedeceu às normas.' },
      { term: 'Complemento nominal', definition: 'Termo que completa o sentido de substantivo, adjetivo ou advérbio, com preposição.', example: 'Acesso ao sistema; favorável à proposta.' },
      { term: 'Objeto indireto', definition: 'Complemento verbal ligado por preposição exigida pelo verbo.', example: 'Recorreu da decisão; obedeceu ao regulamento.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: regência e crase',
      scenario: `Assinale a frase correta quanto à regência e à crase: (A) O servidor obedeceu o regulamento e assistiu a sessão. (B) O servidor obedeceu ao regulamento e assistiu à sessão. (C) O servidor obedeceu ao regulamento e assistiu a sessão do conselho ontem à noite toda. (D) O servidor obedeceu o regulamento e assistiu à sessão.`,
      resolution: `Passo 1: obedecer é transitivo indireto: obedeceu ao regulamento (elimina A e D). Passo 2: assistir no sentido de presenciar exige preposição a, que se funde com o artigo de "a sessão": assistiu à sessão (elimina C). Gabarito: B. Note que a crase aqui nasce da regência do verbo somada ao artigo feminino.`,
    },
    trap: 'A FCC combina regência e crase na mesma frase para você acertar uma e errar a outra: "assistiu a sessão" parece certo porque "assistir" também é transitivo direto — mas só no sentido de socorrer. Presenciar exige o a, e com artigo feminino vira à.',
    activities: [
      q('iprev-pt-base-09-a1', 'Assinale a frase correta quanto à regência verbal:', ['Prefiro o atendimento presencial ao digital.', 'Prefiro o atendimento presencial do que o digital.', 'Prefiro mais o atendimento presencial ao digital.', 'Prefiro o atendimento presencial que o digital.'], 0, 'O verbo preferir já contém a ideia de comparação: prefere-se uma coisa a outra, sem "mais" e sem "do que". Essa é a única frase que respeita a regência consagrada do verbo na norma culta.'),
      q('iprev-pt-base-09-a2', 'Em "A medida visa à redução das filas", o verbo "visar" significa:', ['rubricar.', 'mirar.', 'objetivar, ter por fim.', 'conceder visto.'], 2, 'Com preposição a, visar significa objetivar, ter como finalidade: a medida tem por fim reduzir as filas — e a preposição se funde ao artigo, gerando a crase. Sem preposição, visar é rubricar ou mirar um alvo.'),
      q('iprev-pt-base-09-a3', 'Assinale a frase em que a crase está empregada corretamente:', ['Começou à trabalhar cedo.', 'Entreguei o documento à ela.', 'Foi à São Luís a trabalho.', 'Chegou à agência antes do horário.'], 3, 'Em "chegou à agência" há preposição exigida por chegar (a) mais artigo feminino (a agência): crase correta. Antes de verbo e de pronome pessoal não há crase, e nome de cidade sem artigo também a dispensa.'),
      q('iprev-pt-base-09-a4', 'Assinale a frase correta quanto à regência do pronome relativo:', ['O documento que necessito está no arquivo.', 'O cargo a que aspiro exige nível médio.', 'A norma que obedeço é federal.', 'A cidade que moro é São Luís.'], 1, 'Aspirar exige preposição a, que deve acompanhar o relativo: "o cargo a que aspiro". Nas demais faltam as preposições exigidas por necessitar (de), obedecer (a) e morar (em) — erro clássico de regência em orações relativas.'),
    ],
  },

  // ---------------------------------------------------------- G1.10
  'iprev-pt-base-10': {
    readTimeMin: 16,
    sections: [
      sec(
        '1. Verbos regulares, irregulares e defectivos',
        `Verbo regular segue o paradigma da conjugação sem alterar radical nem desinências: falar/falo/falei, vender/vendo/vendi, partir/parto/parti. Irregular altera o radical ou as desinências em algumas formas: fazer/faço/fiz, dizer/digo/disse, trazer/trago/trouxe, caber/caibo/coube, ver/vejo/vi, vir/venho/vim, pôr/ponho/pus, ter/tenho/tive, haver/hei/houve, querer/quero/quis, saber/sei/soube, dar/dou/dei, estar/estou/estive, ser/sou/fui, ir/vou/fui. Anômalos são os de irregularidade extrema, com radicais diferentes: ser e ir. Defectivos não têm todas as formas: falir, abolir, demolir, explodir não têm a primeira pessoa do singular do presente do indicativo (não se diz "eu falo" para falir; usa-se locução: "estou falindo" ou outra construção); reaver só se conjuga nas formas em que o verbo haver tem v (reavemos, reaveis, reaverão — não existe "eu reaveio"); precaver-se segue o modelo de ver nas formas correspondentes, mas é defectivo nas demais.\n\nA FCC cobra formas específicas dentro de frases: "se ele couber no cargo"? O futuro do subjuntivo de caber é "couber"; de trazer, "trouxer"; de ver, "vir" ("quando ele vir o documento"); de vir, "vier" ("quando ele vier"); de pôr, "puser"; de ter, "tiver"; de haver, "houver"; de querer, "quiser"; de saber, "souber"; de fazer, "fizer"; de dizer, "disser". Confundir "vir" (ver) com "vier" (vir) é armadilha permanente.`,
        [
          'Regular segue o paradigma; irregular altera radical/desinência; defectivo falta formas.',
          'Futuro do subjuntivo: couber, trouxer, vir (ver), vier (vir), puser, houver.',
          'Reaver só nas formas com v: reavemos, reaverão.',
        ],
        `FUTURO DO SUBJUNTIVO — IRREGULARES
caber→couber  trazer→trouxer  ver→vir   vir→vier
pôr→puser     ter→tiver      haver→houver  querer→quiser
saber→souber  fazer→fizer    dizer→disser  dar→der`,
      ),
      sec(
        '2. Formas nominais e particípios abundantes',
        `As formas nominais são infinitivo (falar), gerúndio (falando) e particípio (falado). Verbos abundantes têm dois particípios: um regular, usado com ter/haver, e um irregular, usado com ser/estar. Aceitar: tinha aceitado / foi aceito. Entregar: tinha entregado / foi entregue. Pagar: tinha pagado / foi pago. Ganhar: tinha ganhado / foi ganho. Gastar: tinha gastado / foi gasto. Imprimir: tinha imprimido / foi impresso. Prender: tinha prendido / foi preso. Soltar: tinha soltado / foi solto. Eleger: tinha elegido / foi eleito. Corrigir: tinha corrigido / foi correto? Não — "correto" é adjetivo; o particípio de corrigir é "corrigido" nas duas construções, embora "foi correto" apareça como predicativo. Verbos só com particípio irregular: abrir/aberto, cobrir/coberto, dizer/dito, escrever/escrito, fazer/feito, pôr/posto, ver/visto, vir/vindo.\n\nErros plantados: "tinha aceito o convite" (o correto, com ter, é aceitado — embora o uso consagre "tinha aceito" em alguns registros, a norma cobrada em prova mantém a distinção), "foi entregado" (correto: foi entregue), "havia pago" está certo? Com haver/ter, o regular é "pagado"; "tinha pago" é uso muito difundido e aceito por gramáticos para pagar/ganhar/gastar, mas a FCC tradicionalmente cobra "tinha pagado/ganhado/gastado" e "foi pago/ganho/gasto". Em prova, siga a distinção clássica.`,
        [
          'Ter/haver + particípio regular (tinha aceitado); ser/estar + irregular (foi aceito).',
          'Foi entregue, foi pago, foi impresso; tinha entregado, pagado, imprimido.',
          'Só irregulares: aberto, dito, escrito, feito, posto, visto.',
        ],
      ),
      sec(
        '3. Voz ativa, passiva analítica e passiva sintética',
        `Na voz ativa, o sujeito pratica a ação: "A equipe analisou os pedidos." Na passiva analítica, o sujeito sofre a ação e o verbo é formado por ser + particípio, com agente da passiva introduzido por por (ou de, em alguns casos): "Os pedidos foram analisados pela equipe." Na passiva sintética (ou pronominal), usa-se verbo transitivo direto na terceira pessoa + se apassivador, e o sujeito paciente comanda a concordância: "Analisaram-se os pedidos", "Vendem-se imóveis", "Alugam-se salas". Se o sujeito paciente é singular, o verbo fica no singular: "Vende-se imóvel", "Analisou-se o pedido".\n\nTransformar ativa em passiva exige: objeto direto vira sujeito paciente; verbo vai para ser + particípio concordando com o novo sujeito, mantendo tempo e modo; sujeito agente vira agente da passiva. "O diretor assinará o ofício" → "O ofício será assinado pelo diretor." Só verbos transitivos diretos (ou bitransitivos, pelo objeto direto) admitem passiva: "obedecer às normas" não vira passiva comum porque o objeto é indireto. E o "se" de indeterminação não é passiva: "Precisa-se de servidores" não tem sujeito paciente. A FCC cobra a transformação e também a identificação: frase com "se" e verbo no plural concordando com substantivo é passiva sintética.`,
        [
          'Passiva analítica: ser + particípio + agente (por). Sintética: VTD + se.',
          'Na sintética, o verbo concorda com o sujeito paciente: vendem-se imóveis.',
          'Só objeto direto vira sujeito da passiva; objeto indireto, não.',
        ],
        `VOZES
ativa:     A equipe analisou os pedidos.
passiva:   Os pedidos foram analisados pela equipe.
sintética: Analisaram-se os pedidos.
indeterm.: Precisa-se de servidores. (não é passiva)`,
      ),
      sec(
        '4. Tempos do indicativo e seus valores',
        `O indicativo expressa fatos tidos como reais ou certos: presente (fato atual, hábito, verdade geral: "o instituto atende de segunda a sexta"; presente histórico: "em 2026, o edital é publicado"), pretérito perfeito (ação concluída: "assinou"), pretérito imperfeito (ação habitual ou em curso no passado: "assinava todos os dias", "quando cheguei, ele assinava"), pretérito mais-que-perfeito (ação anterior a outra passada: "quando cheguei, ele já assinara/tinha assinado"), futuro do presente (ação posterior: "assinará"), futuro do pretérito (ação posterior a um passado ou hipótese/cortesia: "disse que assinaria", "gostaria de um café").\n\nValores especiais cobrados: presente com valor de futuro próximo em linguagem coloquial e jornalística ("amanhã o posto abre mais cedo" — aceitável, mas em texto formal prefere-se o futuro); imperfeito de cortesia ("queria uma informação" por "quero"); futuro do pretérito de hipótese e de dúvida ("seria verdade?"); mais-que-perfeito simples (assinara, fizera, dissera) reconhecível em textos formais e literários — a FCC pode pedir sua equivalência com a forma composta (tinha assinado). Também cobra a distinção entre perfeito e imperfeito em narrativas: o perfeito faz a história andar; o imperfeito descreve o cenário.`,
        [
          'Perfeito: concluído. Imperfeito: habitual/em curso. Mais-que-perfeito: anterior ao passado.',
          'Futuro do pretérito: hipótese, cortesia e posterioridade no passado.',
          'Assinara = tinha assinado (mais-que-perfeito simples × composto).',
        ],
      ),
      sec(
        '5. Verbos auxiliares e locuções: ser, estar, ter, haver, ir',
        `Locuções verbais combinam auxiliar conjugado e forma nominal do verbo principal. Ser + particípio forma a passiva; estar + gerúndio, ação em curso ("está analisando"); ter/haver + particípio, tempos compostos ("tem analisado", "havia analisado"); ir + infinitivo, futuro próximo ou intenção ("vai analisar"); acabar de + infinitivo, passado recente; começar a, voltar a, deixar de, costumar, dever, poder, querer + infinitivo expressam aspectos e modalidades. O auxiliar é quem flexiona; o principal fica na forma nominal.\n\nCuidados de prova: "há de" com valor de futuro/dever ("há de conseguir"); "tem de/tem que" — a norma culta prefere "tem de" para obrigação ("tem de comparecer"), embora "tem que" seja amplamente usado; "vem sendo" e gerundismos ("vou estar enviando") são condenados como vício de linguagem em redação oficial — a FCC pode apresentar a forma enxuta como correção. Também se cobra a concordância do particípio nas passivas e a invariabilidade do gerúndio e do infinitivo pessoal flexionado quando tem sujeito próprio: "para os servidores apresentarem os documentos" (infinitivo flexionado) × "para apresentar os documentos" (sujeito genérico ou igual ao da oração principal).`,
        [
          'Auxiliar flexiona; verbo principal fica em forma nominal.',
          'Gerundismo ("vou estar enviando") é vício condenado: prefira "enviarei".',
          'Infinitivo flexionado quando tem sujeito próprio: "para eles apresentarem".',
        ],
      ),
    ],
    glossary: [
      { term: 'Verbo defectivo', definition: 'Verbo que não possui todas as formas de conjugação.', example: 'Falir e abolir não têm a 1ª pessoa do presente do indicativo.' },
      { term: 'Particípio abundante', definition: 'Verbo com dois particípios: regular (com ter/haver) e irregular (com ser/estar).', example: 'Tinha aceitado; foi aceito.' },
      { term: 'Agente da passiva', definition: 'Termo que pratica a ação na voz passiva, introduzido por por.', example: 'Os pedidos foram analisados pela equipe.' },
      { term: 'Locução verbal', definition: 'Auxiliar conjugado + forma nominal com valor de um único verbo.', example: 'Está analisando; vai apresentar; tem cumprido.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: transformação para a voz passiva',
      scenario: `A frase "A comissão deferirá os pedidos protocolados" corresponde, na voz passiva analítica, a: (A) Os pedidos protocolados serão deferidos pela comissão. (B) Os pedidos protocolados deferirão a comissão. (C) Deferir-se-ão os pedidos protocolados pela comissão. (D) Os pedidos protocolados foram deferidos pela comissão.`,
      resolution: `Passo 1: o objeto direto "os pedidos protocolados" vira sujeito paciente. Passo 2: o verbo está no futuro do presente (deferirá), logo a passiva usa "serão" + particípio concordando no plural: "serão deferidos". Passo 3: o sujeito agente vira agente da passiva: "pela comissão". A opção C é passiva sintética com agente indevido; D muda o tempo para o passado. Gabarito: A.`,
    },
    trap: 'Na passiva sintética, a FCC coloca o verbo no singular com sujeito paciente no plural: "Vende-se imóveis", "Analisou-se os pedidos". Está errado: o "se" é apassivador e o verbo concorda com o sujeito — vendem-se imóveis, analisaram-se os pedidos.',
    activities: [
      q('iprev-pt-base-10-a1', 'Assinale a frase correta quanto ao particípio:', ['O convite foi aceitado pela direção.', 'A direção tinha aceito o convite.', 'A direção havia aceito o convite ontem.', 'O convite foi aceito pela direção.'], 3, 'Com o auxiliar ser, usa-se o particípio irregular: "foi aceito". Com ter/haver, o regular: "tinha aceitado", "havia aceitado". A distinção clássica dos particípios abundantes é o que a questão cobra.'),
      q('iprev-pt-base-10-a2', 'Assinale a frase na voz passiva sintética corretamente construída:', ['Vende-se imóveis no centro.', 'Vendem-se imóveis no centro.', 'Precisam-se de imóveis no centro.', 'Aluga-se salas comerciais.'], 1, 'Na passiva sintética, o verbo concorda com o sujeito paciente: "imóveis" pede "vendem-se". "Precisa-se de" é indeterminação do sujeito, com verbo no singular, e "aluga-se salas" erra a concordância com o plural.'),
      q('iprev-pt-base-10-a3', 'Completa corretamente a frase "Quando o diretor ___ o relatório, tomará as providências" a forma verbal:', ['ver', 'vir', 'vier', 'veja'], 0, 'O futuro do subjuntivo de ver é "vir": quando ele vir o relatório. "Vier" é futuro do subjuntivo de vir (deslocar-se), confusão clássica que a FCC explora trocando os dois verbos de radicais parecidos.'),
      q('iprev-pt-base-10-a4', 'Em "Quando cheguei ao posto, o servidor já tinha encerrado o atendimento", a forma verbal destacada indica ação:', ['futura em relação ao presente.', 'habitual no passado.', 'anterior a outra ação passada.', 'hipotética.'], 2, '"Tinha encerrado" é pretérito mais-que-perfeito composto: ação concluída antes de outra também passada ("cheguei"). Equivale à forma simples "já encerrara" e marca anterioridade dentro do passado.'),
    ],
  },

  // ---------------------------------------------------------- G1.11
  'iprev-pt-base-11': {
    readTimeMin: 16,
    sections: [
      sec(
        '1. Pronomes pessoais: retos, oblíquos e as funções de cada um',
        `Pronomes pessoais retos (eu, tu, ele/ela, nós, vós, eles/elas) funcionam como sujeito; oblíquos átonos (me, te, se, o, a, lhe, nos, vos, os, as, lhes) funcionam como objeto; oblíquos tônicos (mim, ti, si, conosco, convosco) vêm após preposição. O objeto direto de terceira pessoa é o/a/os/as ("vi o servidor" → "vi-o"; "entreguei os documentos" → "entreguei-os"); o objeto indireto é lhe/lhes ("entreguei o documento ao servidor" → "entreguei-lhe o documento"). Trocar lhe por o é erro de regência pronominal muito cobrado: "obedeceu-lhe" (obedecer a), "assistiu-lhe"? Não — assistir presenciar pede "assistiu a ele/à sessão"; "lhe" cabe quando o verbo pede objeto indireto com a/para.\n\nCombinações: me + o = mo; te + o = to; lhe + o = lho; nos + o = no-lo. Após verbos terminados em r, s ou z, o pronome o/a assume as formas lo/la e o verbo perde a consoante final: "fazer + o = fazê-lo", "vamos + o = vamo-lo"? Na prática: "quero fazê-lo", "entregá-los", "pô-lo". Após ditongo nasal (ão, õe, em), usa-se no/na: "põem-no", "dão-na", "tem-no"? O correto é "têm-no" para eles têm + o. Em textos oficiais atuais, essas combinações são raras, mas a FCC as cobra em questões de reescrita com substituição pronominal.`,
        [
          'Reto = sujeito; oblíquo átono = objeto; tônico após preposição.',
          'Objeto direto: o/a. Objeto indireto: lhe/lhes. Não troque um pelo outro.',
          'Fazê-lo, entregá-los: após r/s/z, o pronome vira lo/la.',
        ],
      ),
      sec(
        '2. Demonstrativos: este, esse, aquele no espaço, no tempo e no texto',
        `Este/esta/isto indica proximidade de quem fala, tempo presente ou o que vai ser mencionado no texto (valor catafórico: "o pedido é este: apresentar os documentos"); esse/essa/isso indica proximidade de quem ouve, tempo passado próximo ou o que já foi mencionado (valor anafórico: "apresentou os documentos; esses foram protocolados"); aquele/aquela/aquilo indica distância de ambos, tempo remoto. A FCC cobra sobretudo o uso textual: para retomar o que já foi dito, usa-se esse/isso; para anunciar o que vem a seguir, este/isto. "O diretor fez duas exigências: esta, pontualidade; aquela, sigilo" — esta refere-se à última mencionada (sigilo)? Atenção à regra clássica: em enumeração de dois elementos já citados, este retoma o último e aquele, o primeiro: "pontualidade e sigilo: aquela é dever diário; este, dever permanente" — aquela = pontualidade (primeiro), este = sigilo (último).\n\nTambém se cobra a distinção entre "este ano" (ano corrente), "esse ano" (ano referido, próximo no passado ou futuro conforme o contexto) e "aquele ano" (remoto). E o uso de "o mesmo/a mesma" como pronome de retomada é condenado pela norma culta em textos oficiais: em vez de "o servidor compareceu e o mesmo assinou o termo", escreva "e ele assinou" ou repita o substantivo. O Manual de Redação reforça: "o mesmo" não substitui pronome pessoal.`,
        [
          'Este anuncia (catáfora) e aproxima; esse retoma (anáfora); aquele afasta.',
          'Dois elementos citados: este = último; aquele = primeiro.',
          '"O mesmo" não substitui pronome pessoal em texto oficial.',
        ],
        `DEMONSTRATIVOS NO TEXTO
este/isto → anuncia o que vem: "o pedido é este: ..."
esse/isso → retoma o já dito: "documentos; esses foram..."
aquele    → distância/remoto
enumeração: este = último citado; aquele = primeiro`,
      ),
      sec(
        '3. Possessivos, relativos e indefinidos',
        `Possessivos indicam posse e concordam com a coisa possuída, não com o possuidor: "meu documento", "minhas fichas", "seus direitos" (de você, dele, dela, deles — ambiguidade que a escrita formal resolve com "dele/dela" quando necessário: "o servidor apresentou seu documento" pode ser o documento dele ou de outra pessoa; "apresentou o documento dele" desfaz). Relativos retomam antecedente e introduzem oração adjetiva: que (universal), quem (pessoa, com preposição: "a pessoa a quem me dirigi"), o qual/a qual (para clareza ou após preposições longas: "a norma segundo a qual..."), cujo (posse, concorda com o nome seguinte, sem artigo), onde (lugar), quanto (após tudo/tanto: "tudo quanto pediu"), como (após modo/maneira: "o modo como agiu").\n\nIndefinidos referem-se a seres de modo vago: alguém, ninguém, tudo, nada, outrem, cada, algum, nenhum, qualquer, certo, vários, todo. Atenção a "todo" × "todo o": "todo servidor" = qualquer servidor (generalização); "todo o servidor"? Não se usa assim; "todo o documento" = o documento inteiro; "todos os servidores" = a totalidade. "Cada" é invariável e não admite artigo antes: "cada servidor", nunca "cada um servidor" — "cada um" só como pronome substantivo ("cada um apresentou o seu"). "Qualquer" no plural é "quaisquer". A FCC cobra essas flexões e a concordância: "nenhum dos pedidos foi deferido" (singular, concordando com nenhum).`,
        [
          'Possessivo concorda com a coisa possuída; "dele/dela" desfaz ambiguidade de "seu".',
          'Cujo = posse, concorda com o nome seguinte, sem artigo depois.',
          'Todo servidor (qualquer) × todo o documento (inteiro). Cada é invariável.',
        ],
      ),
      sec(
        '4. Colocação pronominal: próclise, ênclise e mesóclise',
        `Na norma culta brasileira, a colocação do pronome átono obedece a regras claras. Próclise (pronome antes do verbo) é obrigatória com palavras atrativas: negações (não, nunca, jamais, ninguém, nada), pronomes relativos e interrogativos (que, quem, qual, quanto), conjunções subordinativas (quando, embora, se, conforme), advérbios (já, ainda, sempre, também — sem pausa), pronomes demonstrativos e indefinidos (isso, tudo, alguém) e em orações optativas ("Deus te abençoe"). Exemplos: "Não me entregaram o documento", "o servidor que se aposentou", "quando ele chegou, já o aguardávamos". Ênclise (pronome depois) é a colocação padrão sem atrativo, obrigatória no início de frase ("Entregou-me o documento ontem" — nunca "Me entregou" abrindo período na norma culta escrita), com imperativo afirmativo ("Apresente-se ao setor") e gerúndio ("saiu despedindo-se"). Com infinitivo, ambas são possíveis conforme o contexto: "para entregá-lo" ou "para o entregar" (esta, mais rara no Brasil).\n\nMesóclise (pronome no meio do verbo) ocorre no futuro do presente e do pretérito sem palavra atrativa: "entregar-lhe-ei o documento", "apresentar-se-ia ao setor". Havendo atrativo, volta a próclise: "não lhe entregarei". A FCC cobra sobretudo a próclise com negação e relativo, e o erro de iniciar frase com pronome átono. Em locuções verbais, o pronome pode ir antes do auxiliar (com atrativo), entre auxiliar e principal ou após o principal: "não o posso entregar", "posso entregá-lo", "posso-o entregar" (raro). Com particípio, o pronome não se liga diretamente a ele: "tinha-o entregue" ou "tinha entregue-o"? O correto é "tinha-o entregue" — pronome junto ao auxiliar, nunca após o particípio.`,
        [
          'Próclise com negação, relativo, conjunção subordinativa e advérbio: "não me entregaram".',
          'Ênclise no início de frase e no imperativo afirmativo: "Entregou-me", "Apresente-se".',
          'Mesóclise no futuro sem atrativo: "entregar-lhe-ei".',
        ],
        `COLOCAÇÃO PRONOMINAL
próclise:  Não me entregaram. / o servidor que se aposentou
ênclise:   Entregou-me o documento. / Apresente-se.
mesóclise: Entregar-lhe-ei o documento. (futuro, sem atrativo)
erro:      Me entregaram o documento. (início de frase)`,
      ),
      sec(
        '5. Pronomes de tratamento e concordância',
        `Pronomes de tratamento referem-se à pessoa com quem se fala (segunda pessoa), mas levam o verbo e os possessivos para a terceira: "Vossa Excelência determinou", "Vossa Senhoria apresentou seu requerimento". Usos principais: Vossa Excelência (V. Exa.) para presidentes dos Poderes, ministros, governadores, prefeitos, deputados, senadores, juízes e demais autoridades dos altos escalões; Vossa Senhoria (V. Sa.) para as demais autoridades e particulares em correspondência oficial; Vossa Magnificência para reitores; Vossa Eminência para cardeais; Vossa Santidade para o Papa. Ao falar da autoridade (terceira pessoa), usa-se Sua Excelência/Sua Senhoria: "Sua Excelência, o governador, sancionou a lei" × "Vossa Excelência sancionou" (dirigindo-se a ele).\n\nErros cobrados: concordar o verbo na segunda pessoa ("Vossa Excelência determinastes"), usar "vosso" em vez de "seu" ("Vossa Senhoria apresentou vosso requerimento" — o correto é "seu requerimento"), e confundir Vossa com Sua conforme a situação comunicativa. Também se cobra "você" como pronome de tratamento informal que leva verbo na terceira pessoa ("você apresentou"), e a mistura de tratamentos na mesma frase ("você deve apresentar teu documento" — o correto é "seu documento", mantendo a uniformidade).`,
        [
          'Tratamento: segunda pessoa no sentido, terceira na concordância.',
          'Vossa Excelência (ao falar com) × Sua Excelência (ao falar de).',
          'Uniformidade: você + seu; tu + teu. Não misture.',
        ],
      ),
    ],
    glossary: [
      { term: 'Próclise', definition: 'Colocação do pronome átono antes do verbo, atraída por negação, relativo, advérbio etc.', example: 'Não me entregaram o documento.' },
      { term: 'Ênclise', definition: 'Colocação do pronome átono depois do verbo.', example: 'Entregou-me o documento ontem.' },
      { term: 'Mesóclise', definition: 'Colocação do pronome no meio do verbo, no futuro sem palavra atrativa.', example: 'Entregar-lhe-ei o documento amanhã.' },
      { term: 'Anáfora / catáfora', definition: 'Retomada de elemento já mencionado / anúncio de elemento que virá.', example: 'Esses documentos (anáfora); o pedido é este: ... (catáfora).' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: colocação pronominal',
      scenario: `Assinale a frase correta quanto à colocação pronominal, segundo a norma culta: (A) Me entregaram o documento ontem. (B) Não entregaram-me o documento ontem. (C) Entregaram-me o documento ontem. (D) O documento que entregaram-me estava incompleto.`,
      resolution: `Passo 1: frase não se inicia com pronome átono na norma culta escrita — elimina A. Passo 2: a negação "não" atrai o pronome: "não me entregaram" — elimina B. Passo 3: o pronome relativo "que" também atrai: "que me entregaram" — elimina D. Passo 4: sem atrativo e em início de período, ênclise: "Entregaram-me". Gabarito: C.`,
    },
    trap: 'A FCC planta a ênclise depois de palavra atrativa ("não entregaram-me", "o servidor que aposentou-se") porque a fala cotidiana brasileira usa muito a próclise em outros contextos e confunde. Regra de bolso: viu não/que/quando/embora/advérbio antes do verbo, o pronome vai antes também.',
    activities: [
      q('iprev-pt-base-11-a1', 'Assinale a frase correta quanto à colocação pronominal:', ['Nunca apresentaram-se ao setor.', 'Apresentaram-se nunca ao setor.', 'Nunca se apresentaram ao setor.', 'Se apresentaram nunca ao setor.'], 2, 'O advérbio de negação "nunca" atrai o pronome para antes do verbo: próclise obrigatória. Iniciar a frase com pronome átono também fere a norma culta escrita, o que elimina as demais construções.'),
      q('iprev-pt-base-11-a2', 'Em "O diretor fez duas recomendações: pontualidade e sigilo. Esta deve ser permanente; aquela, diária", os demonstrativos referem-se, respectivamente, a:', ['sigilo e pontualidade.', 'pontualidade e sigilo.', 'recomendações e diretor.', 'sigilo e recomendações.'], 0, 'Na retomada de dois elementos citados, "esta" refere-se ao último (sigilo) e "aquela", ao primeiro (pontualidade). É o uso textual clássico dos demonstrativos que a FCC cobra em questões de referência.'),
      q('iprev-pt-base-11-a3', 'Assinale a substituição pronominal correta de "Entreguei o documento ao servidor":', ['Entreguei-o o servidor.', 'Entreguei-lhe o documento.', 'Entreguei-o-lhe.', 'Entreguei o documento-lhe.'], 1, 'O objeto indireto "ao servidor" é substituído por "lhe", mantendo-se o objeto direto: "entreguei-lhe o documento". Substituir os dois objetos daria "entreguei-lho", forma rara; as demais opções quebram a sintaxe pronominal.'),
      q('iprev-pt-base-11-a4', 'Assinale a frase correta quanto ao pronome de tratamento:', ['Vossa Excelência determinastes a publicação.', 'Vossa Senhoria apresentou vosso requerimento.', 'Você deve apresentar teu documento.', 'Sua Excelência, o governador, sancionou a lei.'], 3, 'Ao falar da autoridade em terceira pessoa, usa-se "Sua Excelência" com verbo na terceira pessoa. Dirigindo-se a ela, "Vossa Excelência determinou" e possessivo "seu"; e "você" combina com "seu", não com "teu".'),
    ],
  },

  // ---------------------------------------------------------- G1.12
  'iprev-pt-denotative': {
    readTimeMin: 13,
    sections: [
      sec(
        '1. Denotação: o sentido de dicionário em uso objetivo',
        `Denotação é o emprego da palavra em seu sentido básico, literal, referencial: "o servidor protocolou o documento", "a fila tinha vinte pessoas", "o prazo vence em março". É a linguagem dos textos informativos, normativos e oficiais, em que a palavra aponta para o referente sem camada expressiva. Quando a FCC pergunta se um trecho está em linguagem denotativa, procure objetividade: dados, fatos, instruções, definições. Um edital, uma notícia factual e um manual de procedimentos são predominantemente denotativos — o que não impede uma ou outra palavra conotativa, mas o predomínio é o que conta.\n\nConotação é o sentido acrescentado pelo contexto, pela cultura e pela intenção do emissor: valores, emoções, imagens. "Fila" denota pessoas enfileiradas; em "a fila da previdência é um calvário", conota sofrimento e demora. A mesma palavra oscila: "coração" denota o órgão em "o coração bombeia sangue" e conota sentimento em "falou de coração aberto". Não existe palavra conotativa por natureza: existe uso conotativo, decidido pelo contexto. Por isso a questão sempre apresenta a palavra dentro de uma frase ou texto — classificar palavra isolada é armadilha.`,
        [
          'Denotação: sentido literal, objetivo, referencial.',
          'Conotação: sentido expressivo acrescentado pelo contexto.',
          'Não há palavra conotativa em si; há uso conotativo.',
        ],
      ),
      sec(
        '2. Como a conotação se produz: metáfora, associação e valoração',
        `A conotação nasce de mecanismos reconhecíveis: comparação implícita (metáfora: "o atendimento é uma tartaruga"), associação por contiguidade (metonímia: "ler Machado de Assis" pelo livro), exagero (hipérbole: "esperei uma eternidade na fila"), suavização (eufemismo: "ele partiu" por morreu), ironia (dizer o contrário do que se quer: "que atendimento rápido!" diante da demora) e carga valorativa das escolhas lexicais ("burocracia" costuma conotar ineficiência, enquanto "procedimento administrativo" é neutro; "regime" pode conotar autoritarismo conforme o contexto político).\n\nA FCC cobra o efeito de sentido: "o emprego da palavra X sugere que..." — a alternativa correta nomeia a valoração (crítica, elogio, ironia, humor) que a escolha lexical produz. Repare nos adjetivos e verbos de dizer: "o diretor admitiu o erro" conota relutância; "o diretor reconheceu o erro", responsabilidade; "o diretor confessou o erro", culpa. Três verbos denotativamente próximos, três conotações distintas. Em textos jornalísticos, é nessas escolhas que mora o posicionamento do veículo, mesmo quando a notícia se apresenta como neutra.`,
        [
          'Conotação se produz por metáfora, metonímia, hipérbole, eufemismo e ironia.',
          'Escolhas lexicais carregam valoração: admitir × reconhecer × confessar.',
          'A questão pede o efeito de sentido, não só o nome do recurso.',
        ],
        `MESMA PALAVRA, DOIS USOS
denotativo: "O coração bombeia o sangue."
conotativo: "Falou de coração aberto." (sinceridade)
denotativo: "A fila tinha vinte pessoas."
conotativo: "A fila é um calvário." (sofrimento)`,
      ),
      sec(
        '3. Polissemia, ambiguidade e o sentido que o contexto fixa',
        `Palavras polissêmicas têm vários sentidos denotativos possíveis — "banco" (instituição, assento), "manga" (fruta, parte da roupa), "capital" (cidade sede, dinheiro, letra maiúscula), "planta" (vegetal, desenho técnico, sola do pé). O contexto seleciona o sentido e elimina os demais: ninguém entende "depositou o dinheiro no assento". Ambiguidade é o defeito (ou o recurso intencional) de manter dois sentidos possíveis ao mesmo tempo: "o diretor viu o servidor com o binóculo" — quem estava com o binóculo? Em textos oficiais, ambiguidade é vício a corrigir; em publicidade e humor, é recurso explorado.\n\nA FCC trabalha os dois lados: pede o sentido de uma palavra polissêmica no contexto (questão de significação) e pede a reescrita que desfaz a ambiguidade (questão de correção). Para desfazer, as ferramentas são: repetir o substantivo no lugar do pronome, deslocar o adjunto para junto do termo a que se refere ("vi o servidor que estava com o binóculo" × "com o binóculo, vi o servidor"), trocar o possessivo "seu" por "dele/dela" e pontuar com vírgulas o termo explicativo. Identificar a fonte da ambiguidade — pronome, adjunto deslocado ou polissemia — é metade da correção.`,
        [
          'Polissemia: vários sentidos; o contexto seleciona um.',
          'Ambiguidade: dois sentidos ao mesmo tempo; em texto oficial, é vício.',
          'Desfaz-se com repetição do nome, deslocamento do adjunto e "dele/dela".',
        ],
      ),
      sec(
        '4. Denotação e conotação nos gêneros textuais',
        `Cada gênero tem uma dosagem esperada: leis, editais, manuais e notícias factuais pedem denotação predominante, porque precisam ser interpretados da mesma forma por todos; crônicas, poemas, publicidade e charges vivem da conotação, porque querem emocionar, persuadir ou fazer rir. Editoriais e artigos de opinião misturam: base denotativa (dados, fatos) com conotação argumentativa (adjetivos avaliativos, metáforas que enquadram o tema). Quando a FCC apresenta um texto publicitário e pergunta pela linguagem, a resposta envolve conotação, polissemia explorada e função apelativa.\n\nNa redação oficial, a regra é denotação e precisão: nada de metáforas ("o instituto abraçou a causa"), ironias ou eufemismos que escondam o fato. O Manual de Redação da Presidência recomenda linguagem clara, objetiva e impessoal — o que, em termos deste tópico, significa trocar o conotativo pelo denotativo: em vez de "a fila virou um pesadelo", escreva "o tempo de espera aumentou para três horas". A questão de correção de frase oficial muitas vezes pede exatamente essa conversão.`,
        [
          'Textos normativos e notícias: denotação predominante.',
          'Publicidade, crônica e poesia: conotação como recurso central.',
          'Redação oficial converte conotação em dado denotativo preciso.',
        ],
      ),
      sec(
        '5. Questões típicas e como resolvê-las',
        `Três formatos retornam: (1) "a palavra X foi empregada em sentido conotativo em:" — leia cada frase e pergunte se o sentido é literal ou figurado; a figurada costuma ser impossível literalmente ("engoliu a explicação", "a notícia caiu como uma bomba"). (2) "o efeito de sentido produzido por X é:" — nomeie a valoração: crítica, humor, suavização, intensificação. (3) "reescreva em linguagem denotativa" ou o inverso — troque a imagem pelo fato, mantendo a informação. Em todos, o contexto manda: a mesma expressão pode ser denotativa num manual de culinária ("engoliu o remédio") e conotativa numa crônica ("engoliu a humilhação").\n\nCuidado com expressões cristalizadas: "pé da mesa", "braço da cadeira", "cabeça do prego", "boca do rio" nasceram como metáforas, mas hoje são sentidos denotativos secundários, registrados em dicionário — a FCC pode tratá-las como uso denotativo (catacrese incorporada à língua). Já "dar uma mão", "quebrar o gelo", "ficar de olho" são expressões idiomáticas conotativas: o sentido não resulta da soma das palavras. Se a alternativa classifica "pé da mesa" como metáfora viva, desconfie; se classifica "quebrar o gelo" como denotação, está errada.`,
        [
          'Sentido figurado costuma ser impossível ao pé da letra.',
          'Pé da mesa/cabeça do prego: metáfora cristalizada, hoje denotativa.',
          'Expressão idiomática (quebrar o gelo) é conotativa: sentido não é soma das partes.',
        ],
      ),
    ],
    glossary: [
      { term: 'Denotação', definition: 'Emprego da palavra em sentido literal, básico e referencial.', example: 'A fila tinha vinte pessoas.' },
      { term: 'Conotação', definition: 'Sentido expressivo e valorativo acrescentado pelo contexto.', example: 'A fila é um calvário.' },
      { term: 'Expressão idiomática', definition: 'Expressão cujo sentido não resulta da soma dos sentidos das palavras.', example: 'Quebrar o gelo; dar uma mão; ficar de olho.' },
      { term: 'Catacrese', definition: 'Metáfora cristalizada pelo uso, incorporada ao sentido comum da palavra.', example: 'Pé da mesa, cabeça do prego, boca do rio.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: sentido conotativo',
      scenario: `A palavra "engolir" está empregada em sentido conotativo em: (A) O paciente engoliu o comprimido com água. (B) O servidor engoliu a crítica sem responder. (C) A criança engoliu a moeda e foi ao hospital. (D) Engoliu o suco de uma só vez.`,
      resolution: `Passo 1: em A, C e D, engolir é o ato físico de fazer passar pela garganta — denotação. Passo 2: em B, ninguém engole uma crítica literalmente: o sentido é figurado, de suportar em silêncio — conotação. Gabarito: B. O teste da impossibilidade literal resolve a maioria dessas questões.`,
    },
    trap: 'A FCC inclui uma frase com metáfora cristalizada ("o pé da mesa quebrou") entre as opções de "sentido conotativo" para pescar quem marca qualquer imagem como conotação. Catacrese incorporada ao dicionário funciona como denotação; conotação viva é a que ainda produz efeito expressivo no contexto.',
    activities: [
      q('iprev-pt-denotative-a1', 'A palavra "cabeça" está em sentido denotativo em:', ['Ele é a cabeça da equipe.', 'A cabeça do prego enferrujou.', 'Perdeu a cabeça com a notícia.', 'Quebrou a cabeça para resolver o problema.'], 1, '"Cabeça do prego" é catacrese cristalizada: sentido comum registrado em dicionário, funcionando como denotação. Nas demais, cabeça conota liderança, controle emocional e esforço mental — sentidos figurados produzidos pelo contexto.'),
      q('iprev-pt-denotative-a2', 'Em "Que pontualidade exemplar!", dito diante de um atraso de duas horas, o efeito de sentido é de:', ['elogio sincero.', 'eufemismo.', 'denotação objetiva.', 'ironia crítica.'], 3, 'O enunciado afirma o contrário do que a situação mostra: é ironia, recurso conotativo de crítica. O sentido não está nas palavras isoladas, mas no choque entre o que se diz e o contexto em que se diz.'),
      q('iprev-pt-denotative-a3', 'Assinale a reescrita denotativa adequada, para um relatório oficial, de "A fila do atendimento virou um pesadelo para os segurados":', ['A fila do atendimento tornou-se um tormento para os segurados.', 'Os segurados viveram um inferno na fila do atendimento.', 'O tempo de espera no atendimento aumentou e gerou insatisfação dos segurados.', 'A fila, esse calvário, castigou os segurados.'], 2, 'A reescrita oficial troca a imagem conotativa ("pesadelo") pelo fato mensurável: aumento do tempo de espera e insatisfação. As demais mantêm metáforas (tormento, inferno, calvário), inadequadas à linguagem denotativa do relatório.'),
      q('iprev-pt-denotative-a4', 'Em "O banco fica na esquina" e "Sentou-se no banco da praça", a palavra "banco" ilustra:', ['polissemia, com sentidos denotativos selecionados pelo contexto.', 'conotação nas duas frases.', 'ambiguidade insolúvel.', 'sinonímia perfeita.'], 0, 'Banco tem dois sentidos literais registrados (instituição financeira e assento): é polissemia/homonímia, e o contexto seleciona o sentido pretendido em cada frase. Não há conotação nem ambiguidade real, pois cada contexto elimina o outro sentido.'),
    ],
  },

  // ---------------------------------------------------------- G1.13
  'iprev-pt-speech': {
    readTimeMin: 14,
    sections: [
      sec(
        '1. Discurso direto: a fala citada com as palavras do personagem',
        `No discurso direto, o narrador reproduz literalmente a fala, marcada por travessão ou aspas e por verbos de dizer (disse, perguntou, respondeu, exclamou, ordenou): "— O prazo termina amanhã — avisou a chefia." Mantêm-se pessoa, tempo verbal e marcas de oralidade de quem falou: "— Eu entrego isso hoje, pode deixar." A pontuação característica: travessão abrindo a fala, travessão ou vírgula antes do verbo de dizer quando ele vem intercalado ou posposto, e ponto final depois da fala quando o verbo de dizer fecha o período: "— Entrego hoje — disse ele." Se a fala é pergunta ou exclamação, o sinal se mantém: "— Você já protocolou? — perguntou o diretor."\n\nO direto produz efeito de vivacidade e de fidelidade: é o recurso da entrevista jornalística (aspas), do depoimento e da narrativa literária. Na prova, a FCC cobra a pontuação da fala e a identificação de quem fala quando há alternância de interlocutores sem verbos de dizer — cada travessão em novo parágrafo indica troca de voz. Também cobra verbos de dizer com carga avaliativa: "confessou", "admitiu", "alegou", "garantiu" não são neutros como "disse" e "afirmou".`,
        [
          'Direto: fala literal entre travessões ou aspas, com verbo de dizer.',
          'Mantêm-se pessoa e tempo de quem falou.',
          'Cada travessão em novo parágrafo pode indicar troca de interlocutor.',
        ],
      ),
      sec(
        '2. Discurso indireto: a fala relatada pelo narrador',
        `No discurso indireto, o narrador relata o conteúdo da fala com suas próprias palavras, subordinando-o a um verbo de dizer seguido de que/se: "A chefia avisou que o prazo terminava no dia seguinte." Desaparecem travessões, aspas e marcas de oralidade; mudam pessoa, tempo verbal e referências de espaço e tempo, porque o ponto de vista passa a ser o do narrador. Perguntas viram orações subordinadas com se (pergunta total: "perguntou se o documento fora protocolado") ou com pronome/advérbio interrogativo (pergunta parcial: "perguntou quando o documento seria protocolado"). Ordens e pedidos viram infinitivo ou subjuntivo: "pediu que todos comparecessem", "mandou entregar os documentos".\n\nO indireto é o discurso da notícia que resume declarações, do relatório e da ata: "o diretor informou que o sistema seria atualizado". A FCC cobra a transformação nos dois sentidos e, sobretudo, a manutenção do sentido: quem relata não pode acrescentar certeza que a fala original não tinha ("talvez eu vá" não vira "disse que iria"), nem trocar o sujeito da ação. Verbos de dizer também orientam a leitura: "alegou que" sugere dúvida do narrador; "comprovou que", certeza.`,
        [
          'Indireto: conteúdo relatado, subordinado a verbo de dizer + que/se.',
          'Pessoa, tempo e referências mudam para o ponto de vista do narrador.',
          'Pergunta total vira "se"; ordem vira infinitivo ou subjuntivo.',
        ],
      ),
      sec(
        '3. As transformações: tempo, pessoa e advérbios',
        `Transformar direto em indireto exige um pacote de ajustes. Pessoa: eu → ele/ela; meu → seu/dele; nós → eles (conforme quem relata). Tempo verbal, quando o verbo de dizer está no passado: presente → pretérito imperfeito ("estou cansado" → disse que estava cansado); pretérito perfeito → mais-que-perfeito ("entreguei ontem" → disse que entregara/tinha entregado); futuro do presente → futuro do pretérito ("entregarei amanhã" → disse que entregaria no dia seguinte); imperativo → infinitivo ou imperfeito do subjuntivo ("entregue hoje" → mandou entregar/pediu que entregasse). Se o verbo de dizer está no presente, os tempos se mantêm: "Ele diz que está cansado e que entregará amanhã."\n\nAdvérbios e demonstrativos acompanham a mudança de referência: hoje → naquele dia; ontem → no dia anterior/na véspera; amanhã → no dia seguinte; agora → naquele momento; aqui → ali/lá; este → aquele. A FCC planta alternativas que ajustam o verbo mas esquecem o advérbio ("disse que entregaria amanhã", relatado dias depois, está incoerente) ou que ajustam tudo mas trocam o sentido modal ("talvez" some). Confira o pacote inteiro: pessoa, tempo, lugar e tempo adverbial.`,
        [
          'Verbo de dizer no passado: presente→imperfeito; perfeito→mais-que-perfeito; futuro→futuro do pretérito.',
          'Hoje→naquele dia; amanhã→no dia seguinte; aqui→ali; este→aquele.',
          'Confira o pacote: pessoa, tempo verbal e advérbios.',
        ],
        `DIRETO → INDIRETO (verbo de dizer no passado)
"Estou cansado."        → disse que estava cansado
"Entreguei ontem."      → disse que tinha entregado na véspera
"Entregarei amanhã."    → disse que entregaria no dia seguinte
"Entregue hoje!"        → mandou entregar naquele dia`,
      ),
      sec(
        '4. Discurso indireto livre: a voz do personagem dentro da narração',
        `No discurso indireto livre, a fala ou o pensamento do personagem se mistura à narração sem travessão, sem aspas e sem verbo de dizer subordinante, mas conservando marcas da subjetividade dele: interrogações, exclamações, expressões avaliativas, tempo verbal do narrador. Exemplo: "O servidor olhou o relógio. Já passava das cinco! Se perdesse o ônibus, chegaria em casa só à noite. Que dia interminável..." As frases "já passava das cinco" e "que dia interminável" são pensamentos do personagem, mas vêm na terceira pessoa e no imperfeito da narração.\n\nÉ recurso típico da literatura (Machado de Assis, Clarice Lispector) e aparece na FCC em trechos narrativos, com pergunta sobre "a voz que se manifesta no trecho". Sinais de reconhecimento: perguntas sem resposta do narrador, exclamações em meio à narração em terceira pessoa, advérbios como "agora", "hoje", "amanhã" referidos ao tempo do personagem (não ao do narrador) e juízos de valor que o narrador não assumiria. Não confunda com o indireto comum: no livre, não há "ele pensou que"; a subjetividade irrompe direto no texto.`,
        [
          'Indireto livre: subjetividade do personagem sem aspas nem verbo de dizer.',
          'Sinais: exclamações/perguntas na narração, "agora/hoje" do personagem.',
          'Recurso literário; a FCC cobra o reconhecimento da voz.',
        ],
      ),
      sec(
        '5. Verbos de dizer e o que eles revelam',
        `O verbo que introduz a fala orienta a interpretação: dizer, afirmar, declarar e informar são relativamente neutros; admitir e confessar pressupõem resistência ou culpa; alegar sugere justificativa não comprovada; garantir reforça compromisso; prometer cria obrigação futura; ameaçar, ordenar, pedir, sugerir e recomendar graduam a força do ato de fala; perguntar, responder, retrucar, interromper organizam o diálogo. Em notícia, a escolha do verbo de dizer é marca de posicionamento: "o ministro admitiu o atraso" e "o ministro informou o atraso" relatam o mesmo fato com enquadramentos diferentes.\n\nNa transformação de discursos, o verbo de dizer deve ser compatível com o tipo de fala: pergunta pede perguntar/indagar; ordem, mandar/ordenar; pedido, pedir/solicitar; exclamação, exclamar. A FCC planta alternativas com verbo incompatível ("perguntou que entregaria amanhã") ou que mudam a força ilocucionária ("sugeriu" virando "ordenou"). Também cobra a regência desses verbos: "informar alguém de algo", "avisar alguém de algo", "pedir algo a alguém", "perguntar algo a alguém" — a transformação correta respeita sentido, força e regência.`,
        [
          'Verbo de dizer enquadra a fala: admitir ≠ informar ≠ alegar.',
          'Pergunta pede perguntar; ordem, mandar; pedido, pedir.',
          'Transformação preserva sentido, força do ato e regência.',
        ],
      ),
    ],
    glossary: [
      { term: 'Discurso direto', definition: 'Reprodução literal da fala, com travessão ou aspas e verbo de dizer.', example: '— Entrego hoje — disse ele.' },
      { term: 'Discurso indireto', definition: 'Relato do conteúdo da fala subordinado a verbo de dizer.', example: 'Ele disse que entregaria naquele dia.' },
      { term: 'Discurso indireto livre', definition: 'Mistura da voz do personagem à narração, sem marcas formais de citação.', example: 'Olhou o relógio. Já passava das cinco! Que dia interminável.' },
      { term: 'Verbo de dizer', definition: 'Verbo que introduz fala ou pensamento: dizer, afirmar, perguntar, ordenar.', example: 'Alegou, admitiu e garantiu carregam avaliação.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: do direto ao indireto',
      scenario: `A frase "— Entregarei o relatório amanhã — afirmou o servidor", transposta para o discurso indireto, fica: (A) O servidor afirmou que entregará o relatório amanhã. (B) O servidor afirmou que entregaria o relatório no dia seguinte. (C) O servidor afirmou que entrega o relatório amanhã. (D) O servidor afirmou: entregaria o relatório no dia seguinte.`,
      resolution: `Passo 1: verbo de dizer no passado ("afirmou") puxa o futuro do presente para o futuro do pretérito: entregarei → entregaria. Passo 2: o advérbio "amanhã", referido ao momento da fala, vira "no dia seguinte" no relato. Passo 3: desaparecem travessões e a oração se subordina com "que". Gabarito: B.`,
    },
    trap: 'A alternativa que ajusta só o tempo verbal e mantém "amanhã" (ou ajusta só o advérbio e mantém "entregará") é a isca clássica: a transformação exige o pacote completo — pessoa, tempo verbal e referências de tempo e lugar.',
    activities: [
      q('iprev-pt-speech-a1', 'Transposta para o discurso indireto, a frase "— Estou aguardando o documento — disse a servidora" fica:', ['A servidora disse que estava aguardando o documento.', 'A servidora disse que está aguardando o documento.', 'A servidora disse: estava aguardando o documento.', 'A servidora disse que esteve aguardando o documento.'], 0, 'Com o verbo de dizer no passado, o presente "estou" recua para o imperfeito "estava", e a pessoa muda de primeira para terceira. Manter "está" mistura os pontos de vista da fala e do relato.'),
      q('iprev-pt-speech-a2', 'Assinale a transposição correta para o discurso indireto de "— Você já protocolou o pedido? — perguntou o diretor":', ['O diretor perguntou que o pedido fora protocolado.', 'O diretor perguntou quando o pedido fora protocolado.', 'O diretor perguntou se o pedido já fora protocolado.', 'O diretor perguntou o pedido já protocolado.'], 2, 'Pergunta total (de sim/não) vira oração subordinada introduzida por "se", com recuo temporal do perfeito para o mais-que-perfeito. "Quando" transformaria a pergunta em parcial, mudando o que foi perguntado.'),
      q('iprev-pt-speech-a3', 'No trecho "Ele conferiu a lista pela terceira vez. Nada! O nome simplesmente não estava lá. Teriam esquecido de incluí-lo?", o discurso predominante é:', ['direto.', 'indireto.', 'narrativo objetivo, sem voz do personagem.', 'indireto livre.'], 3, 'As exclamações e a pergunta expressam a subjetividade do personagem, mas vêm integradas à narração em terceira pessoa, sem travessão, aspas ou verbo de dizer: é o discurso indireto livre, típico da narrativa literária.'),
      q('iprev-pt-speech-a4', 'Em "O ministro alegou que desconhecia o atraso", o verbo "alegou" sugere que o narrador:', ['comprova a verdade da declaração.', 'apresenta a declaração como justificativa ainda não comprovada.', 'ordena ao ministro que se explique.', 'transcreve literalmente a fala.'], 1, '"Alegar" enquadra a fala como justificativa apresentada pela fonte, sem endosso do narrador quanto à sua veracidade. É diferente de "comprovou" ou "informou": o verbo de dizer carrega a avaliação de quem relata.'),
    ],
  },

  // ---------------------------------------------------------- G1.14
  'iprev-pt-intertext': {
    readTimeMin: 13,
    sections: [
      sec(
        '1. O que é intertextualidade',
        `Intertextualidade é a relação de diálogo entre um texto e outro(s) que o precedem: todo texto retoma, cita, imita, contesta ou subverte textos anteriores — provérbios, obras literárias, slogans, discursos, notícias, canções. O conceito, formulado a partir de Bakhtin e Kristeva, parte da ideia de que nenhum enunciado nasce do zero: falamos com palavras já habitadas por usos anteriores. Na prova, a FCC apresenta um texto (charge, anúncio, crônica, poema) e pergunta a que outro texto ele remete e com que efeito: humor, crítica, homenagem, ironia, reforço de autoridade.\n\nReconhecer a intertextualidade exige repertório e atenção às pistas: aspas e citações explícitas, títulos que imitam obras conhecidas, provérbios alterados ("quem espera sempre alcança" virando "quem espera sempre cansa"), personagens e cenários retomados, fórmulas consagradas ("era uma vez", "no princípio"). Sem reconhecer o texto-fonte, o efeito se perde: a charge que coloca um político na cena da Última Ceia só funciona para quem conhece a referência. A banca, porém, costuma dar pistas suficientes no próprio texto ou nas alternativas.`,
        [
          'Intertextualidade: diálogo de um texto com textos anteriores.',
          'Pistas: citação, provérbio alterado, título imitado, cena conhecida.',
          'O efeito (humor, crítica, homenagem) depende de reconhecer a fonte.',
        ],
      ),
      sec(
        '2. Formas: citação, alusão, paráfrase, paródia e pastiche',
        `As formas principais: citação é a reprodução literal de trecho alheio, marcada por aspas ou recuo, com ou sem indicação de autoria — em textos acadêmicos e jornalísticos, reforça autoridade ou documenta a fala. Alusão é a referência indireta, sem transcrever: mencionar "o calcanhar de Aquiles do sistema" alude ao mito grego para dizer ponto fraco. Paráfrase é a reescrita de um texto com outras palavras, mantendo o sentido e o tom sério: resumir um artigo, "traduzir" um poema clássico para linguagem atual sem intenção cômica. Paródia é a imitação com intenção crítica ou humorística, que subverte o original: reescrever um hino ou um provérbio trocando palavras para gerar comicidade ou denúncia. Pastiche é a imitação do estilo de um autor ou época sem necessariamente zombar: escrever "à maneira de" Machado de Assis.\n\nA distinção paródia × paráfrase é a mais cobrada: ambas reescrevem um texto-fonte, mas a paráfrase mantém a seriedade e o sentido; a paródia inverte, exagera ou ridiculariza. Um anúncio que usa "devagar se vai ao longe" para vender carro rápido parodia o provérbio; um manual que explica o provérbio com outras palavras o parafraseia. Também se cobra a epígrafe: citação colocada no início de obra ou capítulo, que antecipa o tema e dialoga com o texto que se segue.`,
        [
          'Citação transcreve; alusão apenas refere; paráfrase reescreve mantendo o sentido.',
          'Paródia imita subvertendo, com humor ou crítica.',
          'Pastiche imita o estilo; epígrafe é citação de abertura que dialoga com a obra.',
        ],
        `FORMAS DE INTERTEXTUALIDADE
citação   → trecho literal entre aspas
alusão    → referência indireta (calcanhar de Aquiles)
paráfrase → reescrita fiel, tom sério
paródia   → imitação subversiva, humor/crítica
pastiche  → imitação de estilo`,
      ),
      sec(
        '3. Intertextualidade na publicidade, na charge e no jornalismo',
        `Publicidade vive de intertextualidade: slogans que subvertem provérbios ("água mole em pedra dura... até que fura" para vender furadeira), referências a filmes e músicas, personagens de contos de fadas em situações de consumo. O mecanismo é econômico: o texto-fonte já traz sentido e emoção prontos; o anúncio os transfere para o produto e ganha memorização. Charges e cartuns fazem o mesmo com obras de arte, cenas históricas e falas de políticos: a graça e a crítica nascem do contraste entre a cena conhecida e o elemento novo inserido.\n\nNo jornalismo, manchetes parodiam títulos de filmes, livros e canções ("o retorno dos que não foram" para político que volta ao cargo), e editoriais citam clássicos para dar peso ao argumento. A FCC pergunta pelo efeito: em geral, humor, ironia ou crítica a uma situação atual por meio do texto antigo. Se a alternativa diz que a referência é "mera coincidência" ou "erro do autor", está fora: intertextualidade é recurso intencional, e seu reconhecimento faz parte da leitura competente que a banca avalia.`,
        [
          'Publicidade transfere sentido e emoção do texto-fonte para o produto.',
          'Charge: contraste entre cena conhecida e elemento novo gera crítica/humor.',
          'Manchete que imita título conhecido é intertextualidade intencional.',
        ],
      ),
      sec(
        '4. Pressuposto cultural e repertório compartilhado',
        `A intertextualidade pressupõe um repertório comum entre autor e leitor: provérbios ("quem com ferro fere, com ferro será ferido"), fábulas (a cigarra e a formiga, a raposa e as uvas), mitos (caixa de Pandora, calcanhar de Aquiles, trabalho de Sísifo), textos bíblicos (o filho pródigo, o bom samaritano, a torre de Babel), literatura brasileira (o "ao vencedor, as batatas" de Machado, o "sertão" de Guimarães Rosa, o "e agora, José?" de Drummond) e cultura de massa (slogans, bordões, cenas de filmes). Expressões como "e agora, José?" funcionam como alusões prontas para situações de impasse.\n\nPara a prova, vale montar um repertório mínimo dessas referências e de seus sentidos cristalizados: calcanhar de Aquiles = ponto fraco; caixa de Pandora = fonte de males inesperados; trabalho de Sísifo = esforço inútil e repetido; torre de Babel = confusão de línguas/comunicação; filho pródigo = quem retorna arrependido; uvas verdes (raposa) = desprezar o que não se alcança. Quando a FCC usa uma dessas expressões num texto, a questão de compreensão depende de conhecer o sentido aludido — é vocabulário cultural, não decoreba gramatical.`,
        [
          'Alusões cristalizadas: calcanhar de Aquiles, caixa de Pandora, Sísifo, Babel.',
          '"E agora, José?" alude ao poema de Drummond: situação de impasse.',
          'Repertório cultural compartilhado é pressuposto do recurso.',
        ],
      ),
      sec(
        '5. Como a FCC pergunta — e os distratores típicos',
        `Formatos recorrentes: (1) "o texto dialoga com..." — identificar a fonte entre alternativas (provérbio, obra, discurso); (2) "o efeito da referência é..." — humor, crítica, ironia, homenagem, autoridade; (3) "a reescrita do provérbio produz..." — quebra de expectativa, inversão de sentido; (4) comparar dois textos e apontar a relação entre eles. Os distratores: atribuir a referência ao texto errado (trocar a fonte), dizer que há citação literal quando há apenas alusão, confundir paródia com paráfrase e afirmar que o diálogo é acidental.\n\nMétodo: primeiro identifique o elemento estranho ao contexto — a frase feita, o título conhecido, a cena deslocada. Depois pergunte de onde ele vem e o que muda no novo contexto: o sentido original é mantido (homenagem, autoridade), invertido (paródia, ironia) ou deslocado para outro domínio (publicidade)? A alternativa correta costuma nomear fonte e efeito juntos. Se duas alternativas nomeiam a mesma fonte, decide o efeito: crítica ou elogio, humor ou seriedade.`,
        [
          'Identifique o elemento deslocado, sua fonte e o que muda no novo contexto.',
          'Sentido mantido = homenagem/autoridade; invertido = paródia/ironia.',
          'Distratores trocam a fonte ou confundem paródia com paráfrase.',
        ],
      ),
    ],
    glossary: [
      { term: 'Intertextualidade', definition: 'Relação de diálogo entre um texto e outros textos anteriores.', example: 'Anúncio que subverte um provérbio conhecido.' },
      { term: 'Paródia', definition: 'Imitação de texto ou estilo com intenção humorística ou crítica, subvertendo o original.', example: '“Quem espera sempre cansa” parodia o provérbio.' },
      { term: 'Paráfrase', definition: 'Reescrita de um texto com outras palavras, mantendo sentido e tom.', example: 'Explicar um provérbio em linguagem simples.' },
      { term: 'Alusão', definition: 'Referência indireta a texto, fato ou personagem conhecido, sem transcrição.', example: '“O calcanhar de Aquiles do sistema” = seu ponto fraco.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: provérbio subvertido',
      scenario: `Um anúncio de aplicativo de entregas rápidas traz o slogan: "Quem espera sempre cansa. Peça já." O recurso utilizado e seu efeito são, respectivamente: (A) citação literal; reforço de autoridade. (B) paródia de provérbio; humor e quebra de expectativa a favor do produto. (C) paráfrase; explicação do provérbio. (D) alusão bíblica; tom solene.`,
      resolution: `Passo 1: o slogan retoma o provérbio "quem espera sempre alcança" trocando o desfecho — não é citação literal nem paráfrase fiel. Passo 2: a troca subverte o sentido original (paciência premiada vira cansaço) com intenção humorística e comercial: paródia. Passo 3: o efeito é quebrar a expectativa do leitor e associar espera a desvantagem, valorizando a rapidez do aplicativo. Gabarito: B.`,
    },
    trap: 'Confundir paródia com paráfrase é o distrator central: as duas reescrevem um texto-fonte, mas a paráfrase mantém sentido e seriedade, enquanto a paródia subverte com humor ou crítica. Se o novo texto faz rir ou inverte o original, é paródia.',
    activities: [
      q('iprev-pt-intertext-a1', 'Em um editorial, a frase "o calcanhar de Aquiles do sistema previdenciário é a informalidade" constitui:', ['citação literal de Homero.', 'paródia humorística do mito.', 'erro de referência histórica.', 'alusão ao mito grego para indicar o ponto fraco do sistema.'], 3, 'Não há transcrição de texto algum: a expressão apenas refere o mito de Aquiles, cujo único ponto vulnerável era o calcanhar, para designar a fragilidade do sistema. É alusão, recurso que pressupõe repertório compartilhado com o leitor.'),
      q('iprev-pt-intertext-a2', 'Um aluno reescreve, com suas palavras e mantendo o sentido, um trecho de um artigo científico para o trabalho escolar. O procedimento é:', ['paródia.', 'paráfrase.', 'pastiche.', 'epígrafe.'], 1, 'Reescrever mantendo sentido e tom sério é paráfrase. Paródia subverteria o original com humor ou crítica; pastiche imitaria o estilo; epígrafe é a citação colocada na abertura de uma obra.'),
      q('iprev-pt-intertext-a3', 'Uma charge mostra um político sentado à mesa da Última Ceia, cercado de assessores, com a legenda "a partilha dos cargos". O efeito intertextual principal é:', ['criticar, pelo contraste com a cena sagrada, a distribuição de cargos por interesse.', 'homenagear a pintura renascentista.', 'explicar o episódio bíblico ao leitor.', 'citar literalmente o texto bíblico.'], 0, 'A charge desloca uma cena conhecida e sagrada para o contexto político: o contraste gera ironia e crítica à partilha de cargos. Não há citação literal nem intenção de homenagem ou explicação religiosa.'),
      q('iprev-pt-intertext-a4', 'Assinale a alternativa em que há intertextualidade:', ['O relatório foi publicado no diário oficial de terça-feira.', 'O servidor protocolou o requerimento no setor de benefícios.', 'Diante do impasse, o cronista perguntou: "E agora, José?"', 'A reunião do conselho começou às nove horas.'], 2, 'A pergunta retoma o verso de Drummond de Andrade ("E agora, José?"), alusão cristalizada para situações de impasse. As demais frases são enunciados informativos sem diálogo com texto anterior identificável.'),
    ],
  },

  // ---------------------------------------------------------- G1.15
  'iprev-pt-figures': {
    readTimeMin: 15,
    sections: [
      sec(
        '1. Figuras de palavra: metáfora, comparação, metonímia e catacrese',
        `Figuras de linguagem são recursos expressivos que desviam a palavra do uso comum para produzir efeito de sentido. A metáfora aproxima dois elementos por semelhança, sem termo comparativo: "o atendimento é uma tartaruga", "a burocracia é um labirinto". A comparação (ou símile) explicita a aproximação com como, tal qual, feito, parece: "o atendimento é lento como uma tartaruga". A diferença formal é a presença do conectivo comparativo — e é exatamente isso que a FCC cobra ao colocar as duas frases lado a lado.\n\nA metonímia substitui um termo por outro com relação de contiguidade: autor pela obra ("ler Machado de Assis"), causa pelo efeito ("viver do suor do rosto"), continente pelo conteúdo ("beber um copo"), parte pelo todo ou todo pela parte (sinédoque, frequentemente tratada como tipo de metonímia: "teto" por casa, "almas" por pessoas — "a cidade tem cem mil almas"), marca pelo produto ("usar gilette"), lugar pelo produto ("tomar um porto" — vinho do Porto). A catacrese é a metáfora cristalizada por falta de termo próprio: pé da mesa, braço da cadeira, cabeça do prego, dente de alho. A perífrase (ou antonomásia) substitui o nome por uma característica consagrada: "a Cidade Maravilhosa" (Rio), "o poeta dos escravos" (Castro Alves), "a Ilha do Amor" (São Luís).`,
        [
          'Metáfora dispensa o "como"; comparação o explicita.',
          'Metonímia: substituição por contiguidade (autor pela obra, parte pelo todo).',
          'Catacrese: metáfora cristalizada (pé da mesa). Perífrase: nome por característica.',
        ],
      ),
      sec(
        '2. Figuras de pensamento: hipérbole, eufemismo, ironia, personificação',
        `A hipérbole exagera para intensificar: "esperei um século na fila", "já te falei mil vezes". O eufemismo suaviza expressão desagradável ou tabu: "ele partiu" (morreu), "funcionário afastado" pode eufemizar demissão conforme o contexto, "pessoa com deficiência" é termo respeitoso consagrado, não eufemismo. A ironia diz o contrário do que se quer fazer entender, contando com o contexto: "que atendimento rápido!" diante de horas de espera. A personificação (prosopopeia) atribui ações ou sentimentos humanos a seres inanimados ou abstratos: "o sistema se recusou a funcionar", "a cidade dorme", "o prazo não perdoa".\n\nTambém são figuras de pensamento: antítese, aproximação de ideias opostas ("a alegria e a tristeza moram na mesma casa"); paradoxo, contradição aparente que encerra uma verdade ("é ferida que dói e não se sente" — Camões, sobre o amor); gradação (clímax), enumeração em ordem crescente ou decrescente de intensidade ("chegou, viu, venceu"); apóstrofe, interpelação enfática a pessoa ou coisa ("Ó mar, quanto do teu sal..."); preterição, fingir não dizer o que se diz ("não vou mencionar os atrasos, as filas e os erros do sistema"). A FCC cobra o reconhecimento dentro de trechos, não a definição isolada: leia o efeito antes de nomear.`,
        [
          'Hipérbole exagera; eufemismo suaviza; ironia inverte; personificação humaniza.',
          'Antítese opõe ideias; paradoxo contradiz na aparência; gradação intensifica em sequência.',
          'Identifique pelo efeito no trecho, não pela palavra isolada.',
        ],
        `FIGURAS DE PENSAMENTO
hipérbole: "esperei um século na fila"
eufemismo: "ele partiu" (morreu)
ironia: "que atendimento rápido!" (após horas de espera)
personificação: "o prazo não perdoa"
antítese: alegria x tristeza | paradoxo: contradição aparente`,
      ),
      sec(
        '3. Figuras de construção: elipse, zeugma, anáfora, pleonasmo, hipérbato',
        `Figuras de construção mexem na sintaxe. Elipse omite termo recuperável pelo contexto: "Na sala, apenas o diretor e dois assessores" (omite o verbo havia/estavam). Zeugma omite termo já expresso: "Uns preferem o presencial; outros, o digital." Anáfora repete palavra no início de frases ou versos sucessivos para enfatizar: "É preciso estudar, é preciso persistir, é preciso acreditar." Polissíndeto repete a conjunção: "chorou, e gritou, e saiu, e não voltou"; assíndeto a omite: "chegou, conferiu, assinou, saiu". Pleonasmo repete ideia já contida: pode ser vicioso ("subir para cima", "entrar para dentro", "elo de ligação") ou expressivo, para reforçar ("vi com meus próprios olhos", "morrer de morte morrida" na literatura).\n\nHipérbato inverte a ordem direta dos termos com efeito estilístico: "Do instituto, os servidores antigos conheciam todos os atalhos" ou, em verso, "ouviram do Ipiranga as margens plácidas". Anacoluto quebra a construção sintática, deixando um termo solto, típico da oralidade e da literatura: "Eu, que sempre acreditei no sistema, ele me decepcionou" — o sujeito inicial fica sem função na frase que segue. Silepse, já vista na concordância, também é figura de construção: concordar com a ideia ("Vossa Excelência determinou"). Em prova, anacoluto e pleonasmo vicioso aparecem como defeitos a corrigir em frases de correção; anáfora e polissíndeto, como recursos expressivos a identificar em textos literários e publicitários.`,
        [
          'Elipse omite; zeugma omite o já dito; anáfora repete no início.',
          'Pleonasmo vicioso é defeito ("subir para cima"); expressivo reforça.',
          'Hipérbato inverte a ordem; anacoluto quebra a construção.',
        ],
      ),
      sec(
        '4. Figuras de som: aliteração, assonância, onomatopeia e paronomásia',
        `Figuras sonoras exploram a matéria fônica das palavras. Aliteração repete sons consonantais: "o rato roeu a roupa do rei de Roma" (repetição do r), "vozes veladas, veludosas vozes" (Cruz e Sousa, repetição do v). Assonância repete sons vocálicos: "sou um mulato nato no sentido lato" ou o verso com vogais abertas em sequência. Onomatopeia imita sons da realidade: "o tic-tac do relógio", "o zumbido da abelha", "bum!", "toc-toc na porta". Paronomásia aproxima palavras de sons parecidos e sentidos diferentes: "quem casa quer casa", "a pressa é inimiga da perfeição" não é paronomásia; já "tristeza não tem fim, felicidade sim" joga com rima e antítese.\n\nEssas figuras aparecem em poemas, slogans e trava-línguas, e a FCC as cobra pedindo o recurso predominante no trecho. Não confunda aliteração (consoantes) com assonância (vogais): o teste é ouvir a repetição — se o som repetido é de consoante, aliteração; se é de vogal tônica, assonância. Rima, por si só, não é figura de linguagem no sentido cobrado: é recurso de versificação. E onomatopeia exige imitação de som real, não qualquer palavra expressiva.`,
        [
          'Aliteração: repetição de consoantes. Assonância: de vogais.',
          'Onomatopeia imita som real: tic-tac, zumbido, toc-toc.',
          'Paronomásia: palavras parecidas no som, diferentes no sentido.',
        ],
      ),
      sec(
        '5. O efeito de sentido: a pergunta que realmente cai',
        `A FCC raramente pergunta só "que figura é esta?"; pergunta o que ela produz: intensificar, suavizar, ironizar, humanizar, criar humor, aproximar o leitor. Por isso, ao identificar a figura, complete mentalmente: "e o efeito é...". Hipérbole intensifica e pode gerar humor; eufemismo atenua impacto ou evita tabu; ironia critica; personificação aproxima e dramatiza; metáfora concentra uma avaliação (chamar a fila de "calvário" é julgar o atendimento); anáfora martela uma ideia; antítese e paradoxo fazem pensar pelo contraste.\n\nDistratores típicos: trocar metáfora por metonímia (semelhança × contiguidade — pergunte: os termos se parecem ou estão ligados no mundo real?); chamar comparação de metáfora esquecendo o "como"; classificar eufemismo como ironia (suavizar × inverter); e tratar pleonasmo expressivo como erro. Em textos publicitários, some a função: a figura serve para memorizar e persuadir. Em textos oficiais, figura de linguagem é, em regra, inadequação a corrigir — a reescrita denotativa é a alternativa correta.`,
        [
          'Identifique a figura e o efeito: intensificar, suavizar, ironizar, criticar.',
          'Metáfora = semelhança; metonímia = contiguidade no mundo real.',
          'Em texto oficial, figura costuma ser inadequação a corrigir.',
        ],
      ),
    ],
    glossary: [
      { term: 'Metáfora', definition: 'Aproximação de dois elementos por semelhança, sem termo comparativo.', example: 'O atendimento é uma tartaruga.' },
      { term: 'Metonímia', definition: 'Substituição de um termo por outro ligado a ele por contiguidade.', example: 'Ler Machado de Assis (a obra pelo autor).' },
      { term: 'Personificação', definition: 'Atribuição de características humanas a seres inanimados ou abstratos.', example: 'O prazo não perdoa; a cidade dorme.' },
      { term: 'Anáfora', definition: 'Repetição de palavra no início de frases ou versos sucessivos.', example: 'É preciso estudar, é preciso persistir.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: identificar a figura e o efeito',
      scenario: `Em "Depois de esperar uma eternidade na fila, o segurado finalmente foi atendido", a figura de linguagem predominante e seu efeito são: (A) eufemismo; suavizar a espera. (B) hipérbole; intensificar a sensação de demora. (C) metonímia; substituir a fila pelo tempo. (D) personificação; humanizar a fila.`,
      resolution: `Passo 1: "esperar uma eternidade" exagera o tempo real de espera — não suaviza (eufemismo), não substitui por contiguidade (metonímia) nem humaniza a fila (personificação). Passo 2: exagero expressivo é hipérbole. Passo 3: o efeito é intensificar a percepção de demora e a crítica implícita ao atendimento. Gabarito: B.`,
    },
    trap: 'Metáfora × metonímia é a troca que a FCC mais planta. Teste rápido: se os dois termos se parecem (fila = calvário, atendimento = tartaruga), é metáfora; se um está ligado ao outro no mundo real (autor/obra, parte/todo, marca/produto), é metonímia.',
    activities: [
      q('iprev-pt-figures-a1', 'Há metáfora, e não comparação, em:', ['O servidor é rápido como um raio.', 'O servidor parece um raio de tão rápido.', 'O servidor é um raio no atendimento.', 'O servidor, feito um raio, atendeu a todos.'], 2, 'Na metáfora, a aproximação se faz sem termo comparativo: "é um raio". Nas demais, "como", "parece" e "feito" explicitam a comparação — a presença do conectivo é o critério formal que distingue as duas figuras.'),
      q('iprev-pt-figures-a2', 'Em "A cidade inteira comentava a decisão do conselho", a figura predominante é:', ['metonímia.', 'metáfora.', 'hipérbole.', 'eufemismo.'], 0, '"Cidade" substitui seus habitantes: relação de contiguidade entre lugar e pessoas que nele vivem, caso clássico de metonímia. Não há semelhança entre cidade e moradores que sustente metáfora, nem exagero ou suavização.'),
      q('iprev-pt-figures-a3', 'Assinale a frase com eufemismo:', ['Ele enriqueceu por meios ilícitos, digamos assim: desviou verbas.', 'Após longa enfermidade, o servidor aposentado partiu.', 'Esperei mil anos por esse atendimento!', 'Que pontualidade exemplar a do ônibus que atrasou uma hora!'], 1, '"Partiu" suaviza a referência à morte: eufemismo. Outra frase exagera (hipérbole), outra inverte o sentido com crítica (ironia) e outra, ao contrário de suavizar, explicita o fato desagradável.'),
      q('iprev-pt-figures-a4', 'Em "O sistema, cansado de tantos acessos, resolveu descansar no meio do expediente", há:', ['antítese.', 'pleonasmo vicioso.', 'aliteração.', 'personificação.'], 3, 'Atribuem-se ao sistema cansaço e decisão de descansar, traços humanos: personificação (prosopopeia), com efeito humorístico de crítica à instabilidade. Não há oposição de ideias, repetição viciosa nem jogo sonoro predominante.'),
    ],
  },

  // ---------------------------------------------------------- G1.16
  'iprev-pt-word-formation': {
    readTimeMin: 15,
    sections: [
      sec(
        '1. Estrutura da palavra: radical, tema, afixos e desinências',
        `Toda palavra pode ser decomposta. O radical (ou raiz, em sentido amplo) carrega o significado básico e aparece na família: "previdente, previdência, prevenir, prevenção" compartilham "previd-/preven-" (do latim praevidere, ver antes). O tema é o radical acrescido da vogal temática (fala-, vende-, parti- nos verbos; casa-, livro- nos nomes). Prefixos vêm antes do radical e modificam o sentido (des-fazer, re-fazer, in-feliz, pré-escola); sufixos vêm depois e frequentemente mudam a classe (feliz → felic-idade, substantivo; organizar → organiza-ção). Desinências marcam flexões: gênero e número nos nomes (menina-s), pessoa, número, tempo e modo nos verbos (fala-va-mos). Vogal ou consoante de ligação une elementos (cafe-teira, gas-ô-metro).\n\nA FCC cobra a análise morfológica dentro de questões de significação: dado o prefixo ou sufixo, inferir o sentido de palavra desconhecida. Prefixos produtivos: des- (negação, reversão: desfazer, desleal), in-/im-/i- (negação: incapaz, impossível, ilegal), re- (repetição: refazer, reler), pré- (anterioridade: pré-requisito), pós- (posterioridade: pós-graduação), anti- (oposição: anti-inflamatório), super-/hiper- (excesso), sub- (abaixo: subestimar, subsolo), inter- (entre: intermunicipal), intra- (dentro: intramuros), extra- (fora: extraordinário), auto- (por si: autoavaliação), co- (companhia: coautor), ante- (antes: anteprojeto). Sufixos: -ção (ação/resultado: concessão), -dade (qualidade: honestidade), -mente (modo: rapidamente), -vel (possibilidade: aceitável), -oso (abundância: cuidadoso), -eiro/-ista (profissão/agente), -agem (ação/conjunto: aprendizagem, folhagem), -ismo (doutrina/sistema), -ite (inflamação), -fobia (aversão).`,
        [
          'Radical = significado básico; prefixo modifica antes; sufixo, depois (e muda a classe).',
          'Desinências marcam flexão: gênero/número nos nomes; pessoa/tempo nos verbos.',
          'Conhecer afixos permite inferir o sentido de palavras novas.',
        ],
        `ESTRUTURA DA PALAVRA
des-organiza-ção: prefixo + radical + sufixo
felic-idade: radical + sufixo (adjetivo → substantivo)
fala-va-mos: tema + desinência de tempo/modo + pessoa/número
in-capaz, re-fazer, pré-requisito, sub-estimar`,
      ),
      sec(
        '2. Derivação: prefixal, sufixal, parassintética, regressiva e imprópria',
        `Derivação forma palavra nova a partir de outra já existente. Prefixal: só prefixo (infeliz, refazer, desorganizar). Sufixal: só sufixo (felicidade, rapidamente, livreiro). Prefixal e sufixal: os dois, mas em etapas separadas — "desorganização" pode ser analisada como des- + organização (já derivada) ou desorganizar + -ção; a palavra existiria sem um dos afixos. Parassintética: prefixo e sufixo entram ao mesmo tempo, e a palavra não existe sem um deles: "entardecer" (em- + tarde + -ecer; não existe "entarde" nem "tardecer"), "desalmado" (des- + alma + -ado), "enriquecer", "anoitecer", "esfriar" (es- + frio + -ar, na análise tradicional).\n\nDerivação regressiva forma substantivo a partir de verbo, com redução: pescar → pesca, ajudar → ajuda, combater → combate, comprar → compra, fugir → fuga, perder → perda. Derivação imprópria (conversão) muda a classe sem alterar a forma: "o olhar" (verbo vira substantivo), "o jantar", "o não", "o amanhã", "um quê". A FCC distingue parassintética de prefixal+sufixal pelo teste da existência intermediária: se retirar o prefixo ou o sufixo destrói a palavra, é parassíntese. "Infelicidade": existe "felicidade" e "infeliz" — derivação prefixal e sufixal em etapas, não parassintética.`,
        [
          'Parassintética: prefixo e sufixo simultâneos (entardecer, desalmado).',
          'Regressiva: verbo vira nome com redução (pescar → pesca; fugir → fuga).',
          'Imprópria/conversão: muda a classe sem mudar a forma (o olhar).',
        ],
      ),
      sec(
        '3. Composição: justaposição, aglutinação e hibridismo',
        `Composição une dois ou mais radicais para formar palavra nova. Na justaposição, os elementos mantêm a forma e a pronúncia: passatempo, girassol, guarda-chuva, segunda-feira, beija-flor, bem-vindo, couve-flor. Na aglutinação, há alteração fonética ou gráfica de pelo menos um elemento: aguardente (água + ardente), planalto (plano + alto), embora (em + boa + hora), fidalgo (filho + de + algo), vinagre (vinho + acre), pernalta (perna + alta). O teste: se você reconhece os elementos intactos, justaposição; se houve fusão com perda ou mudança de sons, aglutinação.\n\nHibridismo é a formação com elementos de línguas diferentes: automóvel (grego auto- + latim móvel), sociologia (latim socio- + grego -logia), televisão (grego tele- + latim visão), burocracia (francês bureau + grego -cracia). Outros processos: onomatopeia (tique-taque, zumbido, reco-reco), abreviação (moto, foto, pneu, quilo), siglonimização (IPREV, INSS, FCC — siglas que viram palavras), neologismo por empréstimo (internet, site, e-mail, já incorporados) e gíria que se lexicaliza. A FCC cobra sobretudo justaposição × aglutinação e o reconhecimento de hibridismo em palavras do vocabulário administrativo.`,
        [
          'Justaposição mantém os elementos (passatempo); aglutinação os funde (aguardente).',
          'Hibridismo mistura línguas: automóvel, sociologia, televisão.',
          'Onomatopeia, abreviação e siglas também formam palavras.',
        ],
      ),
      sec(
        '4. Famílias de palavras e o sentido dos afixos em contexto',
        `Reconhecer a família ajuda na ortografia, na significação e na acentuação: "admissão" se escreve com ss porque a família tem "admissível, admitir"; "exceção" com ç porque vem de "exceto, excetuar"; "pretensão" com s porque "pretenso, pretender". O mesmo vale para prefixos gregos e latinos frequentes em textos técnicos: tele- (distância: telefone, televisão), foto- (luz: fotografia), geo- (terra: geografia), bio- (vida: biologia), crono- (tempo: cronograma), -logia (estudo), -grafia (escrita/descrição), -metria (medida), -fobia (aversão), -filia (afinidade), -cracia (poder: democracia, burocracia), -arquia (governo: monarquia), pan- (todo: pan-americano), poli- (muitos: polissemia), mono- (um: monografia), micro-/macro- (pequeno/grande), neo- (novo: neologismo), pseudo- (falso: pseudônimo).\n\nEm questões de vocabulário, a FCC apresenta palavra pouco comum e pede seu sentido: decompor é o caminho. "Intempestivo" = in- (negação) + tempestivo (oportuno, de tempo) = fora de hora, inoportuno. "Extemporâneo" = ex- (fora) + temporâneo = fora do tempo próprio. "Coetâneo" = co- + etâneo (idade) = da mesma época. Quem domina os afixos mais produtivos resolve essas questões sem dicionário — e ainda entende neologismos de textos jornalísticos, como "uberização" ou "digitalização", formados por sufixação sobre bases novas.`,
        [
          'Família da palavra orienta ortografia: admissível → admissão.',
          'Prefixos gregos: tele-, foto-, geo-, bio-, crono-, poli-, mono-, neo-, pseudo-.',
          'Decompor a palavra desconhecida revela o sentido.',
        ],
      ),
      sec(
        '5. Derivação e classe gramatical: o sufixo como pista',
        `Sufixos costumam denunciar a classe da palavra derivada: -ção, -mento, -dade, -agem, -ismo formam substantivos (concessão, pagamento, honestidade, aprendizagem, jornalismo); -vel, -oso, -ivo, -al, -ico formam adjetivos (aceitável, cuidadoso, ativo, nacional, econômico); -mente forma advérbios a partir de adjetivos femininos (rapidamente, oficialmente — atenção: o acento do adjetivo se mantém: fácil → facilmente? Não: "facilmente" perde o acento porque a sílaba tônica muda; já "só" forma "somente"); -izar, -ificar, -ecer formam verbos (organizar, simplificar, enriquecer); -inho/-inha, -zito formam diminutivos (documentozinho — em texto oficial, evite); -ão, -aço, -arra formam aumentativos (casarão, ricaço).\n\nGrau dos substantivos e adjetivos também é formação: diminutivo e aumentativo podem ser analíticos (pequeno documento, documento grande) ou sintéticos (documentozinho, documentão), com valores afetivos além do tamanho — "probleminha" minimiza, "senhorzinho" pode ser carinhoso ou irônico conforme o contexto. Em textos oficiais, diminutivos e aumentativos sintéticos são inadequados pelo tom coloquial; a FCC pode cobrar a reescrita neutra. E atenção a falsos diminutivos: "cartão", "portão", "limão", "botão" não são aumentativos de carta, porta, lima e bota — são palavras primitivas ou derivadas com outro sentido.`,
        [
          'Sufixo denuncia a classe: -ção/-dade nome; -vel/-oso adjetivo; -mente advérbio.',
          'Diminutivo/aumentativo sintéticos têm valor afetivo; evite em texto oficial.',
          'Cartão, portão e limão não são aumentativos: falsos derivados.',
        ],
      ),
    ],
    glossary: [
      { term: 'Radical', definition: 'Parte da palavra que carrega o significado básico, comum à família.', example: 'Previd- em previdência, previdente, prevenir.' },
      { term: 'Derivação parassintética', definition: 'Formação com prefixo e sufixo simultâneos; a palavra não existe sem um deles.', example: 'Entardecer, desalmado, enriquecer.' },
      { term: 'Composição por aglutinação', definition: 'União de radicais com alteração fonética ou gráfica de um deles.', example: 'Aguardente (água + ardente); planalto (plano + alto).' },
      { term: 'Hibridismo', definition: 'Palavra formada com elementos de línguas diferentes.', example: 'Automóvel (grego + latim); sociologia (latim + grego).' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: processo de formação',
      scenario: `A palavra "entardecer" é formada por: (A) derivação sufixal. (B) derivação prefixal. (C) derivação parassintética. (D) composição por justaposição.`,
      resolution: `Passo 1: decomponha: em- (prefixo) + tarde (radical) + -ecer (sufixo). Passo 2: teste a existência intermediária — não existe "entarde" nem "tardecer" como palavras autônomas. Passo 3: prefixo e sufixo entraram ao mesmo tempo e são ambos indispensáveis: derivação parassintética. Gabarito: C.`,
    },
    trap: 'Chamar de parassintética qualquer palavra com prefixo e sufixo é o erro induzido: "infelicidade" e "desorganização" têm os dois afixos, mas existem formas intermediárias (felicidade, infeliz, organização). Parassíntese exige que a palavra desabe sem um dos afixos.',
    activities: [
      q('iprev-pt-word-formation-a1', 'A palavra "aguardente" é formada por:', ['composição por justaposição.', 'composição por aglutinação.', 'derivação regressiva.', 'derivação imprópria.'], 1, 'Água + ardente fundiram-se com alteração fonética e gráfica dos elementos: composição por aglutinação. Na justaposição, como em passatempo e girassol, os radicais se mantêm intactos e reconhecíveis.'),
      q('iprev-pt-word-formation-a2', 'Em "o olhar do servidor era atento", a palavra "olhar" ilustra:', ['derivação sufixal.', 'composição.', 'parassíntese.', 'derivação imprópria (conversão).'], 3, 'O verbo "olhar", precedido de artigo, passou a funcionar como substantivo sem mudar de forma: derivação imprópria ou conversão. É o mesmo processo de "o jantar", "o não" e "o amanhã".'),
      q('iprev-pt-word-formation-a3', 'A palavra "ajuda", formada a partir do verbo "ajudar", resulta de derivação:', ['prefixal.', 'parassintética.', 'regressiva.', 'sufixal.'], 2, 'O substantivo "ajuda" deriva do verbo "ajudar" por redução da forma, sem acréscimo de afixo: derivação regressiva, como pesca (de pescar), compra (de comprar) e fuga (de fugir).'),
      q('iprev-pt-word-formation-a4', 'Pelo sentido dos elementos formadores, "intempestivo" significa:', ['inoportuno, fora de hora.', 'tempestuoso, agitado.', 'muito rápido.', 'relativo ao tempo meteorológico.'], 0, 'In- nega e "tempestivo" remete a tempo oportuno: intempestivo é o que ocorre fora de hora, inoportuno — como um recurso intempestivo. A decomposição morfológica resolve o vocabulário sem dicionário.'),
    ],
  },

  // ---------------------------------------------------------- G1.17
  'iprev-pt-flexion': {
    readTimeMin: 15,
    sections: [
      sec(
        '1. Flexão nominal de gênero: masculino, feminino e os casos especiais',
        `Flexão é a variação da forma da palavra para expressar categorias gramaticais. Nos nomes, flexiona-se gênero, número e grau. O feminino se forma, em geral, trocando -o por -a (menino/menina) ou acrescentando -a aos terminados em consoante (servidor/servidora, diretor/diretora, juiz/juíza), ou com sufixos específicos: ator/atriz, poeta/poetisa, herói/heroína, galo/galinha, boi/vaca, cavalo/égua, homem/mulher (heterônimos: radicais diferentes). Substantivos comuns de dois gêneros têm uma só forma e o artigo decide: o/a estudante, o/a cliente, o/a cônjuge, o/a intérprete. Sobrecomuns têm gênero único para os dois sexos: a testemunha, a vítima, a criança, a pessoa, o indivíduo, a criatura, o ser. Epicenos designam animais com uma forma só, especificando-se macho/fêmea: a cobra macho, o jacaré fêmea.\n\nA FCC cobra: feminina de cargos e profissões (a presidente/presidenta — ambas aceitas, com "presidenta" registrada e usada oficialmente; a juíza, a promotora, a escrivã, a tabeliã, a cidadã, a órfã, a alemã); gênero de palavras que geram dúvida (o grama — peso; a grama — planta; o cabeça — líder; a cabeça — parte do corpo; o capital — dinheiro; a capital — cidade; o rádio — aparelho/elemento; a rádio — emissora; o moral — ânimo; a moral — ética; o caixa — funcionário/livro; a caixa — recipiente). Mudança de gênero com mudança de sentido é questão clássica de significação e flexão ao mesmo tempo.`,
        [
          'Comuns de dois gêneros: o/a estudante. Sobrecomuns: a testemunha, a vítima.',
          'Epicenos: a cobra macho, o jacaré fêmea.',
          'O capital/a capital, o moral/a moral: gênero muda o sentido.',
        ],
      ),
      sec(
        '2. Flexão de número: plurais regulares e os que fogem ao padrão',
        `O plural regular acrescenta -s às palavras terminadas em vogal ou ditongo oral (casa/casas, lei/leis, grau/graus) e -es às terminadas em r, z, n, s tônico (servidor/servidores, juiz/juízes, mês/meses, país/países; hífen faz hifens ou hífenes, ambas registradas). Terminadas em -m trocam por -ns: homem/homens, viagem/viagens, item/itens, álbum/álbuns. Terminadas em -l: -al/-el/-ol/-ul viram -ais/-éis/-óis/-uis (papel/papéis, farol/faróis, azul/azuis, animal/animais); -il tônico vira -is (funil/funis, fuzil/fuzis) e -il átono vira -eis (fácil/fáceis, útil/úteis, fóssil/fósseis); mal/males, cônsul/cônsules são exceções consagradas.\n\nTerminadas em -ão têm três plurais possíveis, e é preciso conhecer cada palavra: -ões (questão/questões, concessão/concessões), -ães (alemão/alemães, capitão/capitães, pão/pães, cão/cães), -ãos (mão/mãos, irmão/irmãos, cidadão/cidadãos, órgão/órgãos, sótão/sótãos). Algumas admitem duas formas: aldeão/aldeões ou aldeães, ancião/anciões ou anciãos, verão/verões (só -ões). Palavras invariáveis: as terminadas em -x átono (tórax, fênix, ônix — os tórax), em -s átono (o lápis/os lápis, o ônibus/os ônibus, o vírus/os vírus), e os compostos com verbo ou palavra invariável (o guarda-chuva/os guarda-chuvas — só o segundo elemento flexiona quando é substantivo; os beija-flores; os segunda-feiras). Compostos de substantivo + adjetivo flexionam os dois: couves-flores, amores-perfeitos.`,
        [
          '-m → -ns (homens, itens); -l → -is/-eis conforme a tonicidade (funis/fáceis).',
          '-ão tem três plurais: questões, alemães, cidadãos — conheça cada palavra.',
          'Invariáveis: tórax, lápis, ônibus (o artigo marca o plural).',
        ],
        `PLURAIS QUE CAEM
papel→papéis  fácil→fáceis  funil→funis  mal→males
questão→questões  alemão→alemães  cidadão→cidadãos  mão→mãos
homem→homens  item→itens  álbum→álbuns
tórax→tórax  lápis→lápis  guarda-chuva→guarda-chuvas`,
      ),
      sec(
        '3. Grau dos adjetivos e substantivos',
        `O adjetivo flexiona em grau: comparativo de igualdade (tão pontual quanto), de superioridade (mais pontual que/do que) e de inferioridade (menos pontual que); superlativo absoluto sintético, com sufixo -íssimo ou formas eruditas (pontualíssimo, paupérrimo de pobre, celebérrimo de célebre, amicíssimo de amigo, nobilíssimo de nobre, facílimo de fácil, dificílimo, humílimo, antiquíssimo), e analítico, com advérbio (muito pontual, extremamente pontual); superlativo relativo (o mais pontual da equipe, o menos pontual). Comparativos irregulares: bom → melhor; mau → pior; grande → maior; pequeno → menor — não se diz "mais bom" nem "mais grande" na norma culta, salvo em construções especiais ("mais grande que pequeno" com valor de antes). "Mais melhor" e "mais pior" são erros condenados.\n\nSubstantivos flexionam em grau diminutivo e aumentativo, sintéticos (documentozinho, casarão) ou analíticos (pequeno documento, casa grande), com valores afetivos. Adjetivos também admitem diminutivo/aumentativo com valor expressivo (baixinho, grandão). A FCC cobra os superlativos eruditos e os comparativos irregulares dentro de frases, e a concordância do superlativo relativo: "ela é a servidora mais pontual" (artigo concorda com o substantivo) × "ela é mais pontual" (comparativo, sem artigo).`,
        [
          'Comparativos irregulares: bom/melhor, mau/pior, grande/maior, pequeno/menor.',
          'Superlativos eruditos: paupérrimo, celebérrimo, amicíssimo, nobilíssimo.',
          '"Mais melhor" é erro; superlativo relativo pede artigo.',
        ],
      ),
      sec(
        '4. Flexão verbal: pessoa, número, tempo, modo e voz',
        `O verbo flexiona em pessoa (primeira: eu/nós; segunda: tu/vós; terceira: ele/eles), número (singular/plural), tempo (presente, pretéritos, futuros), modo (indicativo, subjuntivo, imperativo) e voz (ativa, passiva, reflexiva). As desinências carregam essas informações: em "apresentávamos", -va marca imperfeito do indicativo e -mos, primeira pessoa do plural. Formas nominais (infinitivo, gerúndio, particípio) não flexionam em pessoa/tempo, embora o infinitivo possa flexionar em pessoa e número (infinitivo pessoal: para eu apresentar, para eles apresentarem) e o particípio flexione em gênero e número na passiva (foi apresentada, foram apresentadas).\n\nDistinguir flexão de derivação é ponto teórico cobrado: flexão produz formas da mesma palavra (falo, falas, falava, falamos são flexões de falar; servidor, servidora, servidores são flexões), enquanto derivação cria palavra nova (falar → falante, fala; servidor → serviço? Não, serviço é outra palavra da família). Também se distingue flexão de concordância: flexão é a variação da palavra em si; concordância é o ajuste entre palavras (o verbo flexiona e, ao flexionar, concorda com o sujeito). Questões de análise morfológica pedem para identificar desinências e classificar a forma verbal completa: pessoa, número, tempo, modo e voz.`,
        [
          'Verbo flexiona em pessoa, número, tempo, modo e voz.',
          'Flexão gera formas da mesma palavra; derivação cria palavra nova.',
          'Particípio flexiona em gênero/número na passiva; gerúndio é invariável.',
        ],
      ),
      sec(
        '5. Flexões que a FCC cobra em frase',
        `Em contexto, os pontos recorrentes são: plural de compostos ("guardas-civis"? Não: guarda-civil faz guardas-civis, flexionando os dois por ser substantivo + adjetivo; "guarda-chuvas", só o segundo; "abaixo-assinados", só o segundo por ser advérbio + particípio substantivado; "recém-casados", só o segundo); feminino de palavras em -ão (cidadã, órfã, alemã, escrivã, tabeliã, anfitriã) e de -eu (europeia, hebreia); plural de palavras com hífen em documentos oficiais; superlativo e comparativo corretos; e a flexão do infinitivo pessoal quando há sujeito próprio e claro ("é importante os servidores apresentarem os documentos" × "é importante apresentar os documentos").\n\nTambém aparece a flexão de pronomes e numerais: "quaisquer" (plural de qualquer), "ambos/ambas", "nenhuns/nenhumas" em contextos específicos, ordinais flexionados (primeiras colocadas), e a concordância de "mesmo/próprio" já vista. O método é o mesmo da concordância: identifique a categoria (gênero, número, grau, pessoa, tempo) e confira a forma exigida pela norma — a FCC planta a forma coloquial ("os cidadão", "mais melhor", "as escrivão") como alternativa errada ou como frase a corrigir.`,
        [
          'Compostos: guardas-civis (dois flexionam); guarda-chuvas (só o segundo).',
          'Feminino em -ã: cidadã, escrivã, tabeliã, anfitriã.',
          'Infinitivo pessoal flexiona com sujeito próprio: "para eles apresentarem".',
        ],
      ),
    ],
    glossary: [
      { term: 'Flexão', definition: 'Variação da forma da palavra para expressar gênero, número, grau, pessoa, tempo, modo ou voz.', example: 'Servidor/servidora/servidores; falo/falava/falarei.' },
      { term: 'Substantivo sobrecomum', definition: 'Substantivo de gênero único que designa pessoas de ambos os sexos.', example: 'A testemunha, a vítima, a criança.' },
      { term: 'Heterônimo', definition: 'Palavra de radical diferente para o outro gênero.', example: 'Homem/mulher, boi/vaca, cavalo/égua.' },
      { term: 'Superlativo absoluto sintético', definition: 'Grau máximo do adjetivo formado com sufixo, como -íssimo ou formas eruditas.', example: 'Pontualíssimo, paupérrimo, celebérrimo.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: plural e feminino',
      scenario: `Assinale a alternativa com as flexões corretas: (A) os cidadões, as escrivão, os papéis. (B) os cidadãos, as escrivãs, os papéis. (C) os cidadãos, as escrivãs, os papeis. (D) os cidadães, as escrivãs, os papéis.`,
      resolution: `Passo 1: cidadão faz plural em -ãos: cidadãos (elimina A e D). Passo 2: escrivão, no feminino, é escrivã; plural, escrivãs. Passo 3: papel, terminado em -el tônico, faz papéis, com acento (elimina C). Gabarito: B. Cada palavra em -ão e -l tem seu plural próprio: não há regra única.`,
    },
    trap: 'Aplicar uma regra única aos plurais em -ão é a armadilha: questão/questões, alemão/alemães e cidadão/cidadãos convivem na mesma prova. Quem generaliza "tudo vira -ões" erra cidadãos e alemães; é preciso conhecer as palavras mais frequentes uma a uma.',
    activities: [
      q('iprev-pt-flexion-a1', 'Assinale o plural correto:', ['os alemães', 'os alemões', 'os alemãos', 'os alemãs'], 0, 'Alemão faz plural em -ães: alemães, como capitães, pães e cães. As palavras em -ão se dividem entre -ões, -ães e -ãos, e alemão pertence ao grupo de -ães — não há regra única para a terminação.'),
      q('iprev-pt-flexion-a2', 'O superlativo absoluto sintético de "pobre" é:', ['pobrissimo.', 'mais pobre.', 'paupérrimo.', 'o mais pobre.'], 2, 'Pobre forma o superlativo erudito "paupérrimo", como célebre/celebérrimo e amigo/amicíssimo. "Mais pobre" é comparativo e "o mais pobre", superlativo relativo — graus diferentes do pedido.'),
      q('iprev-pt-flexion-a3', 'Assinale a frase com flexão correta:', ['Os testemunhas foram ouvidos pelo juiz.', 'As testemunha foram ouvidas pelo juiz.', 'Os testemunho foram ouvidos pelo juiz.', 'As testemunhas foram ouvidas pelo juiz.'], 3, '"Testemunha" é substantivo sobrecomum feminino: mesmo referindo-se a homens, diz-se "as testemunhas foram ouvidas". O artigo e o particípio acompanham o gênero gramatical da palavra, não o sexo da pessoa.'),
      q('iprev-pt-flexion-a4', 'O plural de "guarda-chuva" e de "guarda-civil" é, respectivamente:', ['guardas-chuvas e guardas-civis.', 'guarda-chuvas e guardas-civis.', 'guarda-chuvas e guarda-civis.', 'guardas-chuva e guardas-civil.'], 1, 'Em guarda-chuva (verbo + substantivo), só o segundo elemento flexiona: guarda-chuvas. Em guarda-civil (substantivo + adjetivo), os dois flexionam: guardas-civis. A classe dos elementos decide o plural do composto.'),
    ],
  },

  // ---------------------------------------------------------- G1.18
  'iprev-pt-tense': {
    readTimeMin: 16,
    sections: [
      sec(
        '1. Os três modos: indicativo, subjuntivo e imperativo',
        `O modo indica a atitude do falante diante do fato. Indicativo: fato tido como real, certo ou provável — é o modo das afirmações, notícias e normas ("o prazo vence amanhã", "a lei determina"). Subjuntivo: fato hipotético, desejado, duvidoso ou dependente de outro — aparece após expressões de desejo, dúvida, hipótese e em orações subordinadas ("espero que ele compareça", "talvez chova", "se eu pudesse", "embora estivesse cansado"). Imperativo: ordem, pedido, conselho, convite ("apresente os documentos", "não falte à perícia", "vamos começar").\n\nO subjuntivo tem três tempos simples: presente (que eu apresente), pretérito imperfeito (se eu apresentasse) e futuro (quando eu apresentar). O imperativo afirmativo de tu/vós vem do presente do indicativo sem o -s final (tu apresentas → apresenta; vós apresentais → apresentai); o de você/vocês e todo o imperativo negativo vêm do presente do subjuntivo (apresente você, não apresente, não apresentes tu). Essa origem explica formas como "não faças" (tu, negativo, do subjuntivo) × "faz" (tu, afirmativo). A FCC cobra a forma imperativa correta em frases de instrução, gênero comum em editais e manuais.`,
        [
          'Indicativo: fato real. Subjuntivo: hipótese/desejo/dúvida. Imperativo: ordem/pedido.',
          'Imperativo de você e negativo vêm do presente do subjuntivo.',
          'Tu afirmativo: apresenta, faz. Tu negativo: não apresentes, não faças.',
        ],
      ),
      sec(
        '2. Correlação verbal nas condicionais: se + subjuntivo',
        `A correlação verbal é a harmonia de tempos entre oração principal e subordinada. Nas condicionais com "se", três esquemas dominam a prova: (1) condição real/possível: se + futuro do subjuntivo, principal no futuro do presente ou imperativo — "Se você apresentar os documentos, o benefício será concedido" / "Se apresentar, protocole hoje mesmo". (2) condição hipotética no presente: se + imperfeito do subjuntivo, principal no futuro do pretérito — "Se eu tivesse tempo, estudaria mais". (3) condição irreal no passado: se + mais-que-perfeito do subjuntivo (tivesse + particípio), principal no futuro do pretérito composto (teria + particípio) — "Se tivesse apresentado os documentos, teria recebido o benefício".\n\nErros plantados: "se eu apresentaria" (futuro do pretérito na subordinada com se é condenado: o correto é "se eu apresentasse"); "se você apresentar, o benefício seria concedido" misturando esquemas sem justificativa; "quando ele virá" em vez de "quando ele vier" (quando com valor futuro pede futuro do subjuntivo). O mesmo vale para "logo que", "assim que", "enquanto" com referência futura: "logo que o sistema voltar, avisaremos". E para o "se" de dúvida indireta, que pede indicativo: "não sei se ele virá" — aqui o se é conjunção integrante, não condicional, e o futuro do indicativo é correto.`,
        [
          'Se + futuro do subjuntivo → futuro do presente: "se apresentar, será concedido".',
          'Se + imperfeito do subjuntivo → futuro do pretérito: "se tivesse, estudaria".',
          'Nunca "se eu apresentaria": após se condicional, subjuntivo.',
        ],
        `CORRELAÇÃO CONDICIONAL
se apresentar (fut. subj.)  → será concedido (fut. pres.)
se apresentasse (imp. subj.) → seria concedido (fut. pret.)
se tivesse apresentado       → teria sido concedido
quando/logo que ele vier     → avisaremos (futuro do subjuntivo)`,
      ),
      sec(
        '3. Subjuntivo após conjunções e expressões que o exigem',
        `Certas conjunções e expressões impõem o subjuntivo na subordinada: embora, ainda que, mesmo que (concessão: "embora estivesse cansado, compareceu"); para que, a fim de que (finalidade: "para que todos compareçam"); caso, desde que, contanto que (condição: "caso falte, avise"); antes que (tempo: "antes que o prazo vença"); sem que ("saiu sem que percebessem"); talvez (dúvida: "talvez ele compareça" — com talvez posposto, indicativo: "ele comparecerá, talvez"); é possível que, é provável que, é necessário que (impessoais de possibilidade/necessidade: "é necessário que todos apresentem"); espero que, desejo que, quero que (vontade); duvido que, não creio que (dúvida/negação de crença).\n\nContraste importante: "desde que" condicional pede subjuntivo ("desde que apresente os documentos"), mas "desde que" temporal/causal pede indicativo ("desde que assumiu o cargo, trabalha muito"). "Embora" sempre com subjuntivo; "mas" e "porém", com indicativo. "Para que" (finalidade, subjuntivo) × "porque" (causa, indicativo). A FCC cobra a troca de conectivo mantendo ou ajustando o modo verbal: reescrever "embora estivesse cansado, compareceu" como "estava cansado, mas compareceu" exige mudar subjuntivo para indicativo — alternativa que mantém "estivesse" após o "mas" está errada.`,
        [
          'Embora/para que/caso/antes que/sem que exigem subjuntivo.',
          'Talvez antes do verbo: subjuntivo. É necessário que: subjuntivo.',
          'Trocar embora por mas obriga trocar subjuntivo por indicativo.',
        ],
      ),
      sec(
        '4. Tempos compostos e valores especiais',
        `Tempos compostos combinam ter/haver + particípio: pretérito perfeito composto do indicativo (tenho apresentado — ação repetida ou que se estende até o presente: "tenho estudado todos os dias", diferente do perfeito simples "estudei ontem"); mais-que-perfeito composto (tinha apresentado — anterior a outro passado); futuro do presente composto (terei apresentado — concluído antes de um momento futuro: "amanhã a esta hora, já terei entregado"); futuro do pretérito composto (teria apresentado — hipótese no passado). No subjuntivo: perfeito composto (que eu tenha apresentado), mais-que-perfeito composto (se eu tivesse apresentado), futuro composto (quando eu tiver apresentado: "quando tiver concluído o curso, prestará concurso").\n\nValores especiais cobrados: futuro do pretérito de cortesia ("gostaria de uma informação"), de hipótese ("seria verdade?") e de posterioridade no passado ("disse que viria"); imperfeito de cortesia ("queria falar com o diretor"); presente com valor de imperativo em instruções ("você apresenta os documentos e aguarda"); infinitivo pelo imperativo em avisos ("não fumar", "favor apresentar o documento" — construção consagrada em placas e formulários). Reconhecer o valor, e não só o nome do tempo, é o que as questões de interpretação gramatical pedem.`,
        [
          'Tenho estudado (repetição até o presente) × estudei (fato pontual passado).',
          'Quando tiver concluído: futuro composto do subjuntivo, anterioridade futura.',
          'Futuro do pretérito e imperfeito também expressam cortesia.',
        ],
      ),
      sec(
        '5. Correlação em discurso indireto e em orações substantivas',
        `Quando o verbo principal está no passado, a subordinada substantiva recua no tempo: "ele diz que está cansado" → "ele disse que estava cansado"; "ele diz que entregará" → "ele disse que entregaria"; "espero que ele compareça" → "esperava que ele comparecesse" (presente do subjuntivo recua para o imperfeito). Com verbo principal no presente ou futuro, mantém-se o tempo da subordinada: "espero que compareça", "esperarei que compareça"? O usual é "espero que compareça" e, no futuro, a construção soa forçada; prefere-se o presente. Verbos de percepção e conhecimento no passado com fato ainda válido admitem presente: "ele sabia que a Terra é redonda" — verdade permanente não recua.\n\nA FCC combina correlação com transformação de discurso e com troca de conectivo: o candidato precisa ajustar o pacote inteiro. Método: identifique o tempo do verbo principal; pergunte se a subordinada é anterior, simultânea ou posterior a ele; escolha o tempo que expressa essa relação no modo exigido pela conjunção. Anterior ao passado: mais-que-perfeito. Simultânea ao passado: imperfeito. Posterior ao passado: futuro do pretérito. Essa linha do tempo resolve a maioria das questões de correlação.`,
        [
          'Principal no passado faz a subordinada recuar: diz que está → disse que estava.',
          'Anterior/simultânea/posterior ao principal decide o tempo da subordinada.',
          'Verdade permanente não recua: "sabia que a Terra é redonda".',
        ],
      ),
    ],
    glossary: [
      { term: 'Correlação verbal', definition: 'Harmonia de tempos e modos entre oração principal e subordinada.', example: 'Se apresentasse, seria concedido; se apresentar, será.' },
      { term: 'Modo subjuntivo', definition: 'Modo do fato hipotético, desejado ou dependente.', example: 'Espero que compareça; embora estivesse cansado.' },
      { term: 'Futuro do pretérito', definition: 'Tempo que indica fato posterior a um passado, hipótese ou cortesia.', example: 'Disse que viria; gostaria de uma informação.' },
      { term: 'Imperativo', definition: 'Modo da ordem, do pedido e do conselho.', example: 'Apresente os documentos; não falte à perícia.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: correlação condicional',
      scenario: `Assinale a frase correta quanto à correlação verbal: (A) Se você apresentaria os documentos, o benefício seria concedido. (B) Se você apresentar os documentos, o benefício será concedido. (C) Se você apresentasse os documentos, o benefício será concedido. (D) Quando você apresentará os documentos, o benefício será concedido.`,
      resolution: `Passo 1: após "se" condicional não cabe futuro do pretérito — elimina A (o correto seria "se apresentasse"). Passo 2: condição possível pede futuro do subjuntivo + futuro do presente: "se apresentar, será concedido" — B está correta. Passo 3: C mistura hipótese (apresentasse) com certeza futura (será). Passo 4: "quando" com valor futuro pede futuro do subjuntivo: "quando apresentar" — elimina D. Gabarito: B.`,
    },
    trap: '"Se eu faria", "se eu apresentaria", "quando ele virá": a FCC planta o futuro do pretérito e o futuro do presente onde a norma exige subjuntivo. Depois de se condicional e de quando/logo que com sentido futuro, o verbo vai para o subjuntivo — sem exceção na norma culta.',
    activities: [
      q('iprev-pt-tense-a1', 'Completa corretamente a frase "Se o segurado ___ os documentos no prazo, o benefício teria sido concedido" a forma verbal:', ['apresentasse', 'apresentar', 'apresentaria', 'tivesse apresentado'], 3, 'A principal no futuro do pretérito composto ("teria sido concedido") indica hipótese irreal no passado, que exige mais-que-perfeito do subjuntivo na subordinada: "se tivesse apresentado". As demais formas quebram a correlação temporal.'),
      q('iprev-pt-tense-a2', 'Assinale a frase correta quanto ao emprego do modo verbal:', ['Embora ele estava cansado, compareceu à perícia.', 'Embora ele estivesse cansado, compareceu à perícia.', 'Ele estava cansado, embora compareceu à perícia.', 'Embora ele esteja cansado ontem, compareceu à perícia.'], 1, '"Embora" é conjunção concessiva e exige subjuntivo: "embora estivesse cansado". O indicativo após embora e a troca de posição da concessão com verbo no indicativo são os erros plantados nas demais alternativas.'),
      q('iprev-pt-tense-a3', 'Em "Apresente os documentos e não falte à perícia", os verbos estão no:', ['imperativo afirmativo e negativo, respectivamente.', 'presente do indicativo.', 'presente do subjuntivo apenas.', 'infinitivo pessoal.'], 0, '"Apresente" é imperativo afirmativo dirigido a você e "não falte", imperativo negativo — ambos formados a partir do presente do subjuntivo, como manda a conjugação para a terceira pessoa de tratamento.'),
      q('iprev-pt-tense-a4', 'Assinale a frase em que o futuro do pretérito expressa cortesia:', ['Ele disse que entregaria o relatório.', 'Se estudasse, passaria no concurso.', 'Gostaria de uma informação sobre o benefício.', 'Seria verdade o que anunciaram?'], 2, '"Gostaria" suaviza o pedido no presente: é o futuro do pretérito de cortesia, equivalente educado de "quero". Nas demais, o mesmo tempo expressa posterioridade no passado, hipótese condicional e dúvida.'),
    ],
  },

  // ---------------------------------------------------------- G1.19
  'iprev-pt-connectives': {
    readTimeMin: 15,
    sections: [
      sec(
        '1. Conectivos coordenativos: adição, adversidade, alternativa, conclusão, explicação',
        `Conectivos ligam orações e termos explicitando a relação lógica entre eles. Entre os coordenativos: aditivos somam ideias (e, nem, não só... mas também, além disso, ademais); adversativos opõem (mas, porém, contudo, todavia, entretanto, no entanto); alternativos apresentam opções (ou... ou, ora... ora, quer... quer, seja... seja); conclusivos tiram consequência lógica (logo, portanto, por conseguinte, pois posposto ao verbo: "o prazo venceu; deve, pois, protocolar novo pedido"); explicativos justificam o que foi dito (pois anteposto, porque, que, porquanto: "venha cedo, pois a fila é grande").\n\nDetalhes cobrados: "mas" no início de frase é perfeitamente correto na norma culta, apesar do mito escolar; "porém/contudo/todavia" podem vir deslocados entre vírgulas ("o prazo, porém, foi prorrogado"); "pois" muda de valor conforme a posição — antes do verbo, explicativo/causal; depois do verbo, conclusivo. "Nem" é aditivo negativo e dispensa o "não" antes do segundo verbo em muitos casos: "não compareceu nem justificou". E o "e" pode ter valor adversativo ("estudou muito, e não foi aprovado" = mas) ou conclusivo conforme o contexto — a FCC pergunta pelo valor no trecho, não pelo rótulo decorado.`,
        [
          'Aditivos somam; adversativos opõem; conclusivos concluem; explicativos justificam.',
          '"Pois" anteposto = explicação; posposto ao verbo = conclusão.',
          '"E" pode valer por "mas" conforme o contexto.',
        ],
        `COORDENATIVOS
adição: e, nem, além disso | adversidade: mas, porém, contudo
alternativa: ou...ou, ora...ora | conclusão: logo, portanto
explicação: pois, porque, que ("venha, que é tarde")`,
      ),
      sec(
        '2. Conectivos subordinativos: causa, concessão, condição, finalidade e tempo',
        `Entre os subordinativos adverbiais: causais indicam motivo (porque, já que, uma vez que, visto que, como no início da frase: "como o sistema caiu, o atendimento foi suspenso"); concessivos admitem fato contrário sem impedir a principal (embora, ainda que, mesmo que, conquanto, apesar de que — com subjuntivo); condicionais impõem condição (se, caso, desde que, contanto que, a menos que); finais indicam objetivo (para que, a fim de que — com subjuntivo); temporais situam no tempo (quando, enquanto, logo que, assim que, antes que, depois que, desde que temporal); conformativas indicam conformidade (conforme, como, segundo: "conforme determina a lei"); comparativas comparam (como, quanto, do que); consecutivas indicam consequência de intensidade (tão/tanto... que: "estudou tanto que foi aprovado"); proporcionais indicam variação simultânea (à medida que, à proporção que, quanto mais... mais).\n\nConfusões clássicas: "à medida que" (proporção: "à medida que estudava, aprendia") × "na medida em que" (causa: "na medida em que não apresentou documentos, o pedido foi indeferido" — uso consagrado com valor causal); "ao passo que" (oposição/contraste, não proporção); "desde que" condicional (subjuntivo) × temporal/causal (indicativo); "como" causal (início de frase), comparativo, conformativo ou integrante conforme o contexto. A FCC cobra essas distinções em questões de substituição de conectivo mantendo o sentido.`,
        [
          'Causa: porque/já que. Concessão: embora (+ subjuntivo). Condição: se/caso.',
          'Finalidade: para que/a fim de que (+ subjuntivo).',
          'À medida que = proporção; na medida em que = causa; ao passo que = contraste.',
        ],
      ),
      sec(
        '3. Relações lógicas: o que cada conectivo realmente diz',
        `Mais importante que decorar listas é entender a relação: causa responde "por quê?" e antecede logicamente o efeito ("o pedido foi indeferido porque faltavam documentos"); consequência responde "com que resultado?" ("faltavam documentos, portanto o pedido foi indeferido") — a mesma realidade, com foco invertido e conectivo diferente. Concessão admite um obstáculo que não impede o fato ("embora faltassem documentos, o pedido foi analisado" — o esperado seria o indeferimento, mas não ocorreu); adversidade opõe duas ideias sem hierarquia de expectativa tão marcada ("o pedido foi analisado, mas não foi deferido"). Condição apresenta hipótese da qual depende o fato ("se apresentar os documentos, o pedido será analisado"); finalidade apresenta objetivo pretendido ("apresentou os documentos para que o pedido fosse analisado").\n\nA FCC testa essas fronteiras com pares mínimos: trocar "embora" por "porque" inverte a lógica (obstáculo vira causa); trocar "para que" por "porque" confunde objetivo com motivo; trocar "portanto" por "contudo" transforma conclusão em oposição. Em questões de reescrita, o conectivo é o primeiro elemento a conferir: frase gramatical com conectivo trocado está errada, porque o sentido mudou. Leia as duas orações e pergunte qual é a relação real entre elas antes de olhar as alternativas.`,
        [
          'Causa e consequência invertem o foco da mesma relação.',
          'Concessão: obstáculo que não impede. Adversidade: oposição simples.',
          'Conectivo trocado em reescrita = sentido alterado = alternativa errada.',
        ],
      ),
      sec(
        '4. Conectivos e modo verbal: o pacote que anda junto',
        `Muitos conectivos impõem o modo do verbo da subordinada: embora/ainda que/mesmo que, para que/a fim de que, caso/desde que condicional, antes que, sem que e a menos que pedem subjuntivo; porque/já que/uma vez que, quando (passado/habitual), conforme, à medida que e depois que pedem indicativo; se condicional pede subjuntivo (futuro ou imperfeito conforme a hipótese); quando/logo que/assim que com valor futuro pedem futuro do subjuntivo. Ao substituir um conectivo por outro de relação equivalente, confira se o modo se mantém: "embora estivesse cansado" = "apesar de estar cansado" (infinitivo) = "ainda que estivesse cansado"; já "estava cansado, mas compareceu" muda para indicativo porque a estrutura virou coordenada.\n\nTambém há conectivos que pedem infinitivo: apesar de, a fim de, antes de, depois de, sem, para (finalidade com mesmo sujeito: "apresentou os documentos para agilizar a análise" × "para que a análise fosse agilizada", com sujeitos diferentes). A escolha entre "para + infinitivo" e "para que + subjuntivo" depende de o sujeito ser o mesmo ou não — ponto de reescrita muito cobrado. E "a fim de que" é locução final; "afim" sozinho é adjetivo (semelhante): não confunda na grafia nem na função.`,
        [
          'Embora/para que/caso/antes que: subjuntivo. Porque/conforme: indicativo.',
          'Mesmo sujeito: "para agilizar". Sujeitos diferentes: "para que fosse agilizada".',
          'Apesar de + infinitivo equivale a embora + subjuntivo.',
        ],
        `CONECTIVO + MODO
embora/ainda que + subjuntivo | apesar de + infinitivo
para que/a fim de que + subjuntivo | para/a fim de + infinitivo
porque/já que/conforme + indicativo
quando/logo que (futuro) + futuro do subjuntivo`,
      ),
      sec(
        '5. Coesão e progressão: conectivos entre parágrafos',
        `Além de ligar orações, conectivos organizam o texto inteiro: "em primeiro lugar", "além disso", "por outro lado", "diante disso", "em suma" anunciam a etapa do argumento e a relação com o parágrafo anterior. Um texto bem construído sinaliza suas viradas: oposição ("no entanto"), acréscimo ("ademais"), exemplo ("é o caso de"), conclusão ("portanto"). A ausência total de conectivos gera texto telegráfico; o excesso gera redundância ("mas porém contudo"). A FCC cobra a inserção do conectivo adequado em lacunas e a identificação da relação entre parágrafos.\n\nCuidado com conectivos de uso restrito ou vicioso: "outrossim" é formal e raro; "destarte" e "por conseguinte" são conclusivos formais aceitos; "sendo que" com valor aditivo/explicativo é uso consagrado, mas em texto oficial prefere-se a construção direta; "onde" como conectivo genérico ("uma situação onde...") é condenado — onde só para lugar. "Enquanto" com valor de "na qualidade de" ("enquanto servidor, deve...") é uso aceito e frequente em textos oficiais. Dominar o repertório e suas restrições é o que separa a alternativa correta das que apenas "soam formais".`,
        [
          'Conectivos organizam também a progressão entre parágrafos.',
          '"Onde" só para lugar; "enquanto" pode valer "na qualidade de".',
          'Excesso de conectivos adversativos ("mas porém") é vício.',
        ],
      ),
    ],
    glossary: [
      { term: 'Conectivo', definition: 'Palavra ou expressão que liga orações ou termos explicitando a relação lógica entre eles.', example: 'Mas, portanto, embora, para que, à medida que.' },
      { term: 'Concessão', definition: 'Relação em que se admite um obstáculo que não impede o fato principal.', example: 'Embora faltassem documentos, o pedido foi analisado.' },
      { term: 'Locução conjuntiva', definition: 'Expressão de duas ou mais palavras com valor de conjunção.', example: 'A fim de que, desde que, à medida que, uma vez que.' },
      { term: 'Relação de finalidade', definition: 'Relação em que a subordinada indica o objetivo da ação principal.', example: 'Apresentou os documentos para que o pedido fosse analisado.' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: relação semântica do conectivo',
      scenario: `Em "Embora o sistema estivesse lento, o atendimento foi concluído no prazo", a relação expressa pelo conectivo destacado é de: (A) causa. (B) concessão. (C) condição. (D) finalidade.`,
      resolution: `Passo 1: a lentidão do sistema seria um obstáculo esperado ao cumprimento do prazo. Passo 2: mesmo com o obstáculo, o fato principal ocorreu — estrutura típica da concessão, marcada por "embora" + subjuntivo. Passo 3: não é causa (a lentidão não causou a conclusão), nem condição (não é hipótese), nem finalidade (não é objetivo). Gabarito: B.`,
    },
    trap: 'Trocar concessão por causa é a inversão favorita da FCC: "embora estivesse cansado, compareceu" (obstáculo vencido) não equivale a "porque estava cansado, compareceu" (motivo absurdo). Se a alternativa muda o conectivo, leia a relação lógica resultante antes de julgar a gramática.',
    activities: [
      q('iprev-pt-connectives-a1', 'Em "O pedido foi indeferido, pois faltavam documentos", o conectivo "pois" expressa relação de:', ['conclusão.', 'oposição.', 'explicação/causa.', 'condição.'], 2, 'Anteposto ao verbo da oração que introduz, "pois" é explicativo: justifica o indeferimento pela falta de documentos. Posposto ao verbo ("deve, pois, apresentar"), o mesmo "pois" seria conclusivo — a posição decide o valor.'),
      q('iprev-pt-connectives-a2', 'Assinale a frase em que "à medida que" está empregado corretamente:', ['À medida que o tempo passava, a fila diminuía.', 'À medida que não apresentou documentos, o pedido foi indeferido.', 'Ele faltou à medida que estava doente.', 'À medida que choveu, o atendimento foi suspenso.'], 0, '"À medida que" expressa proporção, variação simultânea: conforme o tempo passava, a fila diminuía. Com valor de causa, o correto é "na medida em que" ou "porque" — as demais frases usam a locução proporcional onde cabe relação causal.'),
      q('iprev-pt-connectives-a3', 'A reescrita que mantém o sentido de "Apesar de estar cansado, o servidor compareceu" é:', ['Porque estava cansado, o servidor compareceu.', 'Embora estivesse cansado, o servidor compareceu.', 'Se estivesse cansado, o servidor compareceria.', 'Para estar cansado, o servidor compareceu.'], 1, '"Apesar de + infinitivo" e "embora + subjuntivo" expressam a mesma concessão: obstáculo que não impediu o comparecimento. As demais trocam a relação por causa, condição e finalidade, alterando o sentido original.'),
      q('iprev-pt-connectives-a4', 'Em "Estudou tanto que foi aprovado entre os primeiros", a relação entre as orações é de:', ['finalidade.', 'concessão.', 'comparação.', 'consequência.'], 3, 'A estrutura "tanto... que" marca consequência da intensidade: o estudo foi tão intenso que resultou na aprovação. Finalidade pediria "para que" com subjuntivo e objetivo pretendido, não resultado alcançado.'),
    ],
  },

  // ---------------------------------------------------------- G1.20
  'iprev-pt-correction': {
    readTimeMin: 16,
    sections: [
      sec(
        '1. O que a FCC cobra em reescrita: correção + sentido',
        `Questões de reescrita pedem a frase que reescreve outra "mantendo a correção gramatical e o sentido original". São dois critérios simultâneos: a alternativa precisa estar gramaticalmente correta E dizer a mesma coisa. A FCC monta distratores que satisfazem só um dos critérios: frase perfeita que muda a relação lógica (concessão vira causa), frase que preserva o sentido mas quebra a concordância, frase que troca o sujeito da ação, frase que acrescenta ou retira informação (um "apenas", um "sempre", uma negação a mais). O método é conferir, item a item: quem faz o quê, relação lógica entre as ideias, tempo e modo verbais, negação e quantificadores, regência e concordância.\n\nTransformações frequentes: voz ativa ↔ passiva; discurso direto ↔ indireto; oração subordinada ↔ coordenada com conectivo equivalente; nominalização (verbo vira substantivo: "o instituto decidiu prorrogar" → "a decisão do instituto de prorrogar"); substituição de pronome relativo por "o qual"; troca de conectivo por equivalente da mesma relação (embora = apesar de + infinitivo; porque = já que; portanto = logo); deslocamento de adjunto com ajuste de pontuação. Cada transformação tem seu ponto frágil, e é nele que a alternativa errada tropeça.`,
        [
          'Reescrita válida: correção gramatical E mesmo sentido, ao mesmo tempo.',
          'Confira sujeito, relação lógica, tempo/modo, negação e quantificadores.',
          'Frase perfeita com sentido alterado está errada.',
        ],
      ),
      sec(
        '2. Equivalências seguras e equivalências falsas',
        `Equivalências que preservam o sentido: embora + subjuntivo = apesar de + infinitivo = ainda que + subjuntivo; porque = já que = uma vez que = visto que (causa); portanto = logo = por conseguinte = por isso (conclusão); mas = porém = contudo = no entanto (oposição); para que + subjuntivo = a fim de que + subjuntivo (finalidade); se + futuro do subjuntivo = caso + presente do subjuntivo ("se apresentar" = "caso apresente"); quando + futuro do subjuntivo = logo que/assim que + futuro do subjuntivo. Atenção às exigências de modo de cada conectivo: trocar o conectivo sem ajustar o verbo quebra a frase.\n\nEquivalências falsas plantadas: embora ≠ porque (concessão × causa); para que ≠ porque (finalidade × causa); apesar de ≠ por causa de; "desde que" condicional ≠ "desde que" temporal; "à medida que" (proporção) ≠ "na medida em que" (causa); "ao passo que" (contraste) ≠ "à medida que"; "senão" (caso contrário) ≠ "se não" (condição). Também são falsas as trocas de quantificador: "alguns servidores" ≠ "os servidores"; "pode ser concedido" ≠ "será concedido"; "nem todos compareceram" ≠ "nenhum compareceu" — a negação parcial e a total são sentidos diferentes, e a FCC explora essa lógica com frequência.`,
        [
          'Embora = apesar de; porque = já que; portanto = logo; mas = contudo.',
          'Embora ≠ porque; para que ≠ porque; apesar de ≠ por causa de.',
          '"Nem todos" ≠ "nenhum"; "pode" ≠ "será": quantificador e modalidade importam.',
        ],
        `EQUIVALÊNCIAS
✓ embora estivesse = apesar de estar (concessão)
✓ porque faltava = já que faltava (causa)
✓ se apresentar = caso apresente (condição)
✗ embora ≠ porque | para que ≠ porque
✗ nem todos compareceram ≠ nenhum compareceu`,
      ),
      sec(
        '3. Voz, nominalização e estrutura da frase',
        `Na troca de voz, o objeto direto vira sujeito paciente e o agente se mantém: "a comissão deferiu os pedidos" = "os pedidos foram deferidos pela comissão". Erros: omitir o agente quando ele é informação relevante, trocar o tempo verbal, concordar o particípio com o agente em vez do paciente. Na nominalização, o verbo vira substantivo e os complementos se reorganizam com preposições: "o diretor decidiu prorrogar o prazo" → "a decisão do diretor de prorrogar o prazo"; "o sistema falhou" → "a falha do sistema". A regência do nome derivado deve ser respeitada: "obedecer às normas" → "obediência às normas"; "acessar o sistema" → "acesso ao sistema".\n\nOutras reestruturações: oração adjetiva explicativa ↔ aposto ("o IPREV, que é uma autarquia estadual, publicou..." = "o IPREV, autarquia estadual, publicou..."); oração reduzida de infinitivo/gerúndio/particípio ↔ oração desenvolvida ("ao chegar, protocolou" = "quando chegou, protocolou"; "concluída a análise, o benefício foi concedido" = "depois que a análise foi concluída..."); substituição de termo por pronome e vice-versa. Em todas, confira se algum elemento mudou de função: o adjunto que vira sujeito, o agente que some, a condição que vira fato consumado são as alterações de sentido disfarçadas de reestruturação.`,
        [
          'Passiva mantém agente, tempo e concordância com o paciente.',
          'Nominalização reorganiza complementos e mantém a regência.',
          'Oração reduzida ↔ desenvolvida: confira tempo e relação lógica.',
        ],
      ),
      sec(
        '4. Correção gramatical: o repertório de erros plantados',
        `Nas questões de "assinale a frase correta" ou "a frase que apresenta erro", o repertório é estável: concordância verbal e nominal (sujeito distante, haver impessoal, "devem haver", "fazem dois anos"); regência e crase (obedecer o regulamento, assistir a sessão, preferir... do que, implicar em); colocação pronominal (não entregaram-me, me entregaram no início); pontuação (vírgula entre sujeito e verbo, adjetiva restritiva com vírgulas); ortografia e acentuação (excessão, idéia, previlégio); paralelismo ("favorável e compatível com"); ambiguidade pronominal; pleonasmo vicioso e gerundismo; uso de "onde" sem lugar; "o mesmo" como pronome; "através de" por "por meio de" em contexto formal rigoroso (uso amplamente aceito hoje, mas ainda cobrado por bancas tradicionais em certos contextos — prefira "por meio de" para instrumento e "através de" para atravessamento).\n\nMétodo de varredura: leia a frase procurando, nesta ordem, verbo e sujeito (concordância), preposições exigidas (regência/crase), pronomes (colocação e referência), vírgulas (sujeito-verbo, restritiva/explicativa) e grafias duvidosas. Em alternativas longas, o erro costuma estar num único ponto; comparar as alternativas entre si revela onde elas diferem — e é exatamente ali que está o teste. Se duas alternativas diferem só pela crase, a questão é de regência; se diferem só pelo tempo verbal, é de correlação.`,
        [
          'Repertório estável: concordância, regência/crase, colocação, pontuação, ortografia.',
          'Compare as alternativas: o ponto em que diferem é o que está sendo testado.',
          'Varredura ordenada: sujeito-verbo, preposições, pronomes, vírgulas, grafia.',
        ],
      ),
      sec(
        '5. Lógica das negações e dos quantificadores',
        `Reescritas com negação exigem lógica: "todos compareceram" nega-se com "nem todos compareceram" (pelo menos um faltou) ou "algum não compareceu" — não com "nenhum compareceu", que é o contrário extremo. "Nenhum pedido foi deferido" equivale a "todos os pedidos foram indeferidos" apenas se indeferir for o único destino possível; em geral, "não deferido" inclui pendentes. "Só os aprovados serão convocados" equivale a "se não for aprovado, não será convocado", mas não a "todos os aprovados serão convocados" — condição necessária não é garantia. A FCC, que também faz provas de raciocínio lógico, traz essa precisão para o português.\n\nTambém contam as modalidades: "pode ser concedido" (possibilidade), "deve ser concedido" (obrigação ou probabilidade, conforme o contexto), "será concedido" (certeza futura), "seria concedido" (hipótese). Trocar o modal muda o compromisso do enunciado. E os advérbios de foco: "apenas o diretor assinou" (só ele) × "o diretor apenas assinou" (só assinou, não fez mais nada) — a posição do "apenas/só" muda o alcance. Em reescrita, confira negação, quantificador, modal e advérbio de foco antes de declarar equivalência.`,
        [
          '"Todos" nega-se com "nem todos", não com "nenhum".',
          '"Só os aprovados serão convocados" ≠ "todos os aprovados serão convocados".',
          'Modal (pode/deve/será/seria) e posição do "apenas" mudam o sentido.',
        ],
      ),
    ],
    glossary: [
      { term: 'Reescrita', definition: 'Nova redação de uma frase ou trecho, mantendo correção gramatical e sentido.', example: 'Embora estivesse cansado → apesar de estar cansado.' },
      { term: 'Nominalização', definition: 'Transformação de verbo ou adjetivo em substantivo, reorganizando os complementos.', example: 'O diretor decidiu → a decisão do diretor.' },
      { term: 'Paralelismo', definition: 'Correspondência de estrutura entre termos coordenados.', example: 'Favorável à proposta e compatível com ela.' },
      { term: 'Quantificador', definition: 'Termo que indica quantidade ou extensão: todos, alguns, nenhum, nem todos.', example: 'Nem todos compareceram (pelo menos um faltou).' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: reescrita com mesmo sentido',
      scenario: `A frase "Embora o prazo fosse curto, a equipe concluiu a análise" pode ser reescrita, mantendo correção e sentido, como: (A) Porque o prazo era curto, a equipe concluiu a análise. (B) Apesar de o prazo ser curto, a equipe concluiu a análise. (C) Se o prazo fosse curto, a equipe concluiria a análise. (D) O prazo era curto, portanto a equipe concluiu a análise.`,
      resolution: `Passo 1: a relação original é de concessão: prazo curto era obstáculo, mas a análise foi concluída. Passo 2: "apesar de + infinitivo" expressa a mesma concessão — B preserva sentido e correção. Passo 3: A transforma obstáculo em causa; C, em condição hipotética; D, em conclusão lógica. Todas gramaticais, todas com sentido alterado. Gabarito: B.`,
    },
    trap: 'A alternativa gramaticalmente impecável que troca a relação lógica é a isca principal: a FCC conta com o candidato que só confere gramática. Em reescrita, pergunte primeiro "diz a mesma coisa?" e só depois "está correto?" — os dois critérios precisam passar.',
    activities: [
      q('iprev-pt-correction-a1', 'A reescrita que mantém o sentido de "Nem todos os pedidos foram analisados" é:', ['Nenhum pedido foi analisado.', 'Pelo menos um pedido não foi analisado.', 'Todos os pedidos foram analisados.', 'A maioria dos pedidos não foi analisada.'], 1, '"Nem todos" é negação parcial: garante apenas que pelo menos um ficou de fora, sem dizer quantos. "Nenhum" e "a maioria" afirmam mais do que o original; a equivalência lógica exata é a que afirma apenas isso.'),
      q('iprev-pt-correction-a2', 'Assinale a frase gramaticalmente correta:', ['Os documentos que necessito estão no arquivo.', 'Não entregaram-me os documentos solicitados.', 'Devem haver novas convocações em março.', 'A relação dos aprovados foi divulgada ontem.'], 3, 'O núcleo do sujeito é "relação", singular: "foi divulgada" está correto. As demais erram a regência do relativo (de que necessito), a colocação pronominal após negação (não me entregaram) e a impessoalidade de haver (deve haver).'),
      q('iprev-pt-correction-a3', 'A frase "Só os candidatos aprovados serão convocados" equivale a:', ['Todos os candidatos aprovados serão convocados.', 'Nenhum candidato aprovado será convocado.', 'Se o candidato não for aprovado, não será convocado.', 'Os candidatos aprovados já foram convocados.'], 2, 'A aprovação é condição necessária para a convocação: sem aprovação, sem convocação. Isso não garante que todos os aprovados sejam convocados — condição necessária não é condição suficiente, distinção lógica que a FCC cobra em reescrita.'),
      q('iprev-pt-correction-a4', 'Assinale a reescrita correta e com o mesmo sentido de "A comissão analisou os pedidos e deferiu os regulares":', ['Os pedidos foram analisados pela comissão, que deferiu os regulares.', 'Os pedidos analisaram a comissão e deferiram os regulares.', 'A comissão foi analisada pelos pedidos e deferiu os regulares.', 'Os pedidos foram analisados e deferidos regulares pela comissão.'], 0, 'A passiva coloca "os pedidos" como sujeito paciente mantendo a comissão como agente, e a oração relativa preserva a segunda ação. As demais invertem agente e paciente ou deformam a estrutura, alterando quem fez o quê.'),
    ],
  },

  // ---------------------------------------------------------- G1.21
  'iprev-pt-official-writing': {
    readTimeMin: 15,
    sections: [
      sec(
        '1. Princípios da redação oficial',
        `A redação oficial é a escrita dos órgãos públicos no exercício de suas funções, orientada pelo Manual de Redação da Presidência da República (3ª edição, 2018), referência adotada também por estados e municípios. Seus princípios: impessoalidade (o texto fala em nome do órgão, não do servidor: evita-se a primeira pessoa do singular e marcas pessoais; usa-se a terceira pessoa ou a primeira do plural institucional conforme o documento), clareza (frases diretas, ordem direta, vocabulário comum, sem ambiguidades), concisão (dizer o necessário sem rodeios, sem repetir informação), formalidade e padronização (seguir os modelos oficiais de documento), uniformidade (mesmo tratamento, mesma terminologia em todo o texto) e uso da norma culta.\n\nA esses princípios soma-se, hoje, a linguagem simples ou cidadã: escrever para que o cidadão entenda na primeira leitura, sem juridiquês nem burocratês. Isso não significa informalidade: significa trocar "outrossim, faz-se mister salientar" por "também é importante destacar", e "o requerente supra citado" por "o requerente mencionado acima". A FCC cobra os princípios em questões conceituais e a aplicação deles em reescritas de frases oficiais: a alternativa correta é a impessoal, clara e concisa; as erradas trazem primeira pessoa, gíria, rodeio ou excesso de maiúsculas.`,
        [
          'Impessoalidade, clareza, concisão, formalidade, uniformidade e norma culta.',
          'Linguagem simples: compreensível na primeira leitura, sem juridiquês.',
          'O texto fala em nome do órgão, não do servidor.',
        ],
      ),
      sec(
        '2. O padrão ofício e a estrutura do documento',
        `Desde a 3ª edição do Manual (2018), ofício, aviso e memorando foram unificados no "padrão ofício": um único modelo para comunicações oficiais internas e externas. Sua estrutura: cabeçalho com o nome do órgão e, quando houver, brasão; identificação do expediente (tipo, número, sigla do órgão e ano: "Ofício nº 45/2026/IPREV-MA"); local e data por extenso, alinhados à direita ("São Luís, 15 de março de 2026"); endereçamento com o cargo do destinatário (e o nome, quando conhecido); assunto, resumindo o tema em uma linha; vocativo; texto dividido em parágrafos numerados quando longo; fecho; assinatura com nome e cargo do signatário; e, quando houver, anexos indicados. A numeração de páginas aparece a partir da segunda.\n\nO texto do ofício costuma organizar-se em: introdução (apresenta o assunto e a finalidade: "Encaminho a Vossa Senhoria..."), desenvolvimento (detalha fatos, fundamentos e pedidos) e conclusão (reitera a solicitação ou agradece). Documentos normativos têm estrutura própria: portarias, resoluções e instruções normativas trazem ementa, preâmbulo com a fundamentação legal ("O Presidente do IPREV, no uso de suas atribuições... resolve:"), artigos numerados e cláusula de vigência. A FCC cobra a identificação das partes e a função de cada uma, mais do que a memorização de margens e fontes — embora o Manual fixe também a formatação (fonte Calibri ou Carlito, corpo 12, espaçamento simples).`,
        [
          'Padrão ofício unificou ofício, aviso e memorando (Manual, 3ª ed., 2018).',
          'Estrutura: cabeçalho, identificação, local/data, endereçamento, assunto, vocativo, texto, fecho, assinatura.',
          'Texto: introdução, desenvolvimento e conclusão.',
        ],
        `PADRÃO OFÍCIO — ESTRUTURA
cabeçalho do órgão
Ofício nº 45/2026/IPREV-MA        São Luís, 15 de março de 2026
A Sua Senhoria o Senhor [nome], [cargo]
Assunto: ...
Senhor [cargo],
[texto]  Atenciosamente,  [assinatura: nome e cargo]`,
      ),
      sec(
        '3. Vocativo, tratamento e fecho',
        `O vocativo é a invocação ao destinatário, seguida de vírgula: "Senhor Diretor,", "Senhora Secretária,". Para chefes de Poder (Presidente da República, presidentes do Congresso e do STF), o vocativo é "Excelentíssimo Senhor Presidente da República,"; para as demais autoridades tratadas por Vossa Excelência, "Senhor Ministro," etc., conforme o Manual; para destinatários tratados por Vossa Senhoria, "Senhor [cargo],". O endereçamento no envelope ou no cabeçalho usa "A Sua Excelência o Senhor..." ou "A Sua Senhoria o Senhor...", com o cargo — repare: no endereçamento, Sua (terceira pessoa); no corpo do texto, dirigindo-se ao destinatário, Vossa.\n\nOs fechos oficiais são apenas dois: "Respeitosamente," para autoridades superiores ao signatário (inclusive o Presidente da República) e "Atenciosamente," para autoridades de mesma hierarquia ou inferior e para particulares. Não se usam fechos como "Cordialmente", "Saudações", "Sem mais para o momento" (expressão condenada pelo Manual por redundante) nem "Aproveito o ensejo para renovar protestos de estima e consideração", fórmula antiga e vazia. A assinatura traz nome e cargo; em documentos eletrônicos, a assinatura digital dispensa a rubrica, mantida a identificação do signatário.`,
        [
          'Vocativo: "Senhor Diretor,"; chefes de Poder: "Excelentíssimo Senhor...".',
          'Endereçamento com Sua; corpo do texto com Vossa.',
          'Fechos: Respeitosamente (superior) e Atenciosamente (mesma/inferior hierarquia).',
        ],
      ),
      sec(
        '4. Linguagem oficial: o que evitar e o que preferir',
        `Vícios condenados pelo Manual e cobrados pela FCC: primeira pessoa do singular e marcas pessoais ("eu acho", "minha opinião"); gírias e coloquialismos; juridiquês e latinismos desnecessários; excesso de maiúsculas ("o Servidor deverá comparecer ao Setor"); frases longas com orações encaixadas; pleonasmos e rodeios ("segue em anexo junto a este", "venho por meio deste solicitar" — o "por meio deste" é dispensável: "solicito"); gerundismo ("vou estar encaminhando"); "o mesmo" como pronome; "através de" por "por meio de" quando indica instrumento; abreviações não consagradas; e tratamento inadequado ao destinatário.\n\nPreferências do padrão atual: ordem direta (sujeito-verbo-complemento), frases curtas, parágrafos numerados em textos longos, verbos na voz ativa quando o agente importa ("o instituto publicou" em vez de "foi publicado pelo instituto", salvo quando o foco é o ato), termos precisos da área (benefício, segurado, dependente, carência — sem sinônimos vagos), datas e números por extenso apenas quando o Manual recomenda (valores em documentos financeiros, por segurança), e siglas explicadas na primeira ocorrência: "Instituto de Previdência dos Servidores do Estado do Maranhão (IPREV-MA)". A reescrita oficial correta é sempre a mais simples que mantém informação, formalidade e impessoalidade.`,
        [
          'Evite primeira pessoa, gíria, juridiquês, gerundismo e excesso de maiúsculas.',
          '"Venho por meio deste solicitar" → "Solicito". Concisão é regra.',
          'Sigla se explica na primeira ocorrência: nome por extenso (SIGLA).',
        ],
      ),
      sec(
        '5. Outros documentos e a correspondência com o cidadão',
        `Além do ofício, o serviço público produz: requerimento (pedido do cidadão ou servidor à autoridade, com identificação, exposição do fato, fundamento e pedido), relatório (relato objetivo de fatos, atividades ou apuração, com introdução, desenvolvimento e conclusão), ata (registro fiel do que ocorreu em reunião: data, local, presentes, deliberações e assinaturas), certidão (atestado de fato constante de registro público), declaração (afirmação de fato sob responsabilidade do declarante), parecer (opinião técnica fundamentada sobre questão submetida a exame), despacho (decisão ou encaminhamento da autoridade no processo) e edital (ato de divulgação ampla, com objeto, condições e prazos).\n\nNa comunicação com o cidadão — cartas, e-mails institucionais, páginas de serviço — valem os mesmos princípios, com ênfase ainda maior na clareza: dizer o que a pessoa precisa fazer, em que prazo, com quais documentos e onde, em linguagem direta e respeitosa, sem tratamento íntimo nem burocratês. O e-mail oficial segue estrutura semelhante à do ofício (assunto claro, vocativo, texto objetivo, fecho e assinatura com nome, cargo e contato), dispensando cabeçalho e numeração. A FCC cobra a finalidade de cada documento e a adequação da linguagem ao destinatário: ata não opina, parecer fundamenta, certidão atesta o que consta do registro — trocar as funções é o distrator típico.`,
        [
          'Ata registra; parecer opina com fundamento; certidão atesta o que consta do registro.',
          'Requerimento pede; despacho decide/encaminha; edital divulga amplamente.',
          'E-mail oficial mantém assunto claro, vocativo, objetividade e assinatura identificada.',
        ],
      ),
    ],
    glossary: [
      { term: 'Impessoalidade', definition: 'Princípio pelo qual o texto oficial fala em nome do órgão, sem marcas pessoais do redator.', example: '“Solicita-se o envio dos documentos”, sem “eu solicito”.' },
      { term: 'Padrão ofício', definition: 'Modelo único de comunicação oficial que unificou ofício, aviso e memorando.', example: 'Manual de Redação da Presidência, 3ª edição (2018).' },
      { term: 'Vocativo', definition: 'Invocação ao destinatário no início do documento, seguida de vírgula.', example: 'Senhor Diretor, / Excelentíssimo Senhor Presidente,' },
      { term: 'Fecho', definition: 'Fórmula de encerramento da comunicação oficial, conforme a hierarquia do destinatário.', example: 'Respeitosamente (superior); Atenciosamente (mesma ou inferior).' },
    ],
    concreteExample: {
      title: 'Questão estilo FCC: reescrita oficial adequada',
      scenario: `Assinale a reescrita adequada, segundo os princípios da redação oficial, de "Eu venho por meio deste pedir pra você mandar os documentos o quanto antes, tá?": (A) Venho, por meio deste, mui respeitosamente, solicitar o envio dos documentos supra citados. (B) Solicito o envio dos documentos no prazo de cinco dias úteis. (C) Eu solicito, cordialmente, que você envie os documentos rapidinho. (D) O signatário aproveita o ensejo para renovar o pedido dos documentos.`,
      resolution: `Passo 1: impessoalidade elimina a primeira pessoa marcada e o tratamento íntimo ("você", "tá?") — fora C. Passo 2: concisão elimina rodeios como "venho por meio deste" e "aproveita o ensejo" — fora A e D. Passo 3: clareza pede prazo objetivo em vez de "o quanto antes". Resta B: direta, impessoal e precisa. Gabarito: B.`,
    },
    trap: 'A FCC oferece como "correta" a alternativa mais rebuscada ("mui respeitosamente", "supra citados", "aproveita o ensejo"), contando com a ideia de que oficial é sinônimo de difícil. O Manual diz o contrário: clareza e concisão mandam, e a fórmula vazia é vício, não formalidade.',
    activities: [
      q('iprev-pt-official-writing-a1', 'O fecho adequado de um ofício dirigido por um técnico a uma autoridade de hierarquia superior é:', ['Respeitosamente,', 'Atenciosamente,', 'Cordialmente,', 'Sem mais para o momento,'], 0, 'O Manual prevê apenas dois fechos: "Respeitosamente" para autoridades superiores ao signatário e "Atenciosamente" para mesma ou inferior hierarquia. "Cordialmente" e "sem mais para o momento" não constam do padrão oficial.'),
      q('iprev-pt-official-writing-a2', 'Assinale a frase adequada à redação oficial:', ['Eu acho que o Servidor deve comparecer ao Setor de Benefícios.', 'Vou estar solicitando o comparecimento do servidor, tá?', 'Solicita-se o comparecimento do servidor ao setor de benefícios.', 'O mesmo deverá comparecer ao setor supra citado.'], 2, 'A segunda frase é impessoal, clara e sem excesso de maiúsculas. As demais trazem primeira pessoa e opinião pessoal, gerundismo e coloquialismo, e o uso condenado de "o mesmo" como pronome com rodeio desnecessário.'),
      q('iprev-pt-official-writing-a3', 'O documento que registra fielmente o que ocorreu em uma reunião, com presentes e deliberações, é:', ['o parecer.', 'a certidão.', 'o despacho.', 'a ata.'], 3, 'A ata é o registro fiel da reunião: data, local, participantes, assuntos e deliberações, assinada pelos presentes. Parecer fundamenta opinião técnica, certidão atesta fato de registro e despacho decide ou encaminha no processo.'),
      q('iprev-pt-official-writing-a4', 'No endereçamento de um ofício a um secretário de Estado, a forma adequada é:', ['A Vossa Excelência o Senhor Secretário de Estado', 'A Sua Excelência o Senhor Secretário de Estado', 'Ao Excelentíssimo Secretário, com estima', 'Para você, Senhor Secretário'], 1, 'No endereçamento fala-se da autoridade em terceira pessoa: "A Sua Excelência o Senhor...". "Vossa Excelência" usa-se no corpo do texto, ao dirigir-se diretamente ao destinatário — a troca entre Sua e Vossa é distrator clássico.'),
    ],
  },
};
