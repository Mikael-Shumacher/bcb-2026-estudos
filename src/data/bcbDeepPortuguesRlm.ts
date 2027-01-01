import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado de Língua Portuguesa (pt-1 a pt-5) e de Raciocínio
 * Lógico-Matemático (rlm-1 a rlm-5) — Técnico do Banco Central do Brasil,
 * Edital nº 02/2026, banca FGV. Cada tópico segue o recorte exato do edital
 * (src/data/syllabus.ts): explicação específica, exemplo resolvido em estilo
 * FGV, pegadinha típica e quatro atividades de fixação com gabarito comentado.
 */
export const BCB_DEEP_PORTUGUES_RLM: IbgeDeepContentMap = {
  // ------------------------------------------------------------------ pt-1
  'pt-1': {
    readTimeMin: 18,
    sections: [
      {
        heading: '1. O que a FGV cobra: compreender não é opinar sobre o tema',
        body: `Nos itens 1 e 2 do edital — compreensão e interpretação de textos de gêneros variados e reconhecimento de tipos e gêneros textuais — a FGV trabalha com textos curtos e densos: crônica, artigo de opinião, notícia, editorial, trecho de divulgação científica, charge descrita ou transcrita, texto institucional. A pergunta típica não pede o que você pensa sobre inflação, tecnologia ou serviço público; pede o que o texto afirma, sugere, pressupõe ou permite concluir. Quem marca a alternativa "verdadeira no mundo" sem lastro no texto erra, mesmo conhecendo o assunto.\n\nSepare três operações. Compreensão é recuperar o que está dito de forma explícita ou necessariamente implicada. Interpretação é construir o sentido global: tese, intenção, tom, efeito produzido. Extrapolação é acrescentar informação que o texto não autoriza — e é exatamente o material das alternativas erradas. A FGV monta distratores com quatro receitas: repetir palavras do texto trocando a relação entre elas; absolutizar o que o texto moderou (sempre, nunca, todos, exclusivamente); trazer uma verdade externa ausente do texto; e tomar um exemplo ou detalhe como se fosse a ideia central.\n\nGuarde o critério de eliminação: a alternativa correta é a que você consegue defender apontando um trecho. Se a defesa exige "mas é verdade que...", sem citação, provavelmente é extrapolação.`,
        keyPoints: [
          'Compreensão = dito ou necessariamente implicado; interpretação = sentido global; extrapolação = acréscimo sem lastro.',
          'Distratores da FGV: inversão de relação, absolutização, verdade externa e detalhe travestido de ideia central.',
          'Alternativa correta se defende com trecho do texto, não com conhecimento do mundo.',
        ],
      },
      {
        heading: '2. Método de leitura FGV em quatro passagens',
        body: `Primeira passagem: leia o comando antes do texto e identifique a operação pedida. "Segundo o texto" pede informação explícita; "depreende-se / infere-se / conclui-se" pede inferência autorizada; "a finalidade do texto é" pede função comunicativa; "o autor critica / defende / ironiza" pede posicionamento; "a palavra X, no contexto, significa" pede sentido contextual, não o primeiro sentido do dicionário. Cada comando tem um alvo diferente, e ler sem saber o alvo faz você grifar tudo e não reter nada.\n\nSegunda passagem: leitura global, sem parar em cada detalhe. Ao terminar, resuma em uma frase: "o texto fala de ___ para ___" (tema + finalidade). Terceira passagem: volte apenas ao trecho que responde ao comando — em geral, um ou dois parágrafos — e confronte cada alternativa palavra por palavra com esse trecho, marcando inversões, exageros e acréscimos. Quarta passagem: elimine, não escolha de imediato. Risque as alternativas com absolutizações incompatíveis, relações invertidas e informações ausentes; a sobrevivente, ainda que pareça "menos bonita", é o gabarito.\n\nNa prova são 10 questões de português em 5h30 de exame total; o método parece demorado, mas evita a releitura desorganizada, que é o que realmente consome tempo.`,
        keyPoints: [
          'Comando primeiro: explícito, inferência, finalidade, posicionamento e sentido contextual são alvos distintos.',
          'Resumo de uma frase: tema + finalidade ("fala de ___ para ___").',
          'Confronte alternativas com o trecho exato e elimine antes de escolher.',
        ],
        callout:
          'Quando duas alternativas parecem certas, a correta costuma ser a mais moderada e colada ao texto; a errada, a mais geral e "bonita".',
      },
      {
        heading: '3. Tema, tese, ideia principal e informações secundárias',
        body: `Tema é o assunto (por exemplo, o endividamento das famílias). Tese ou ideia principal é o que o autor afirma sobre o tema (por exemplo, o crédito fácil, sem educação financeira, agrava o endividamento). Informações secundárias são exemplos, dados, casos e citações que ilustram ou sustentam a tese. A FGV adora oferecer, como alternativa de "ideia central", um exemplo bem visível do texto: o artigo discute a perda de poder de compra e cita o preço do café; a alternativa diz que o texto trata do preço do café. É verdade que ele aparece — mas é ilustração removível.\n\nTeste da remoção: se retirar o trecho e o texto continuar de pé, era detalhe; se retirar a ideia e o texto desmoronar, era o centro. Outro sinal confiável é a repetição com variação: a ideia central reaparece em vários parágrafos, com palavras diferentes, enquanto o exemplo aparece uma vez. Título também não decide sozinho: pode ser chamativo, parcial ou irônico, e precisa ser confirmado no corpo do texto.\n\nAtenção à estrutura argumentativa: tese, argumentos, contra-argumento (concessão) e conclusão. Quando o autor escreve "é verdade que o crédito movimenta a economia; contudo...", a parte antes do "contudo" é concessão — ele a reconhece para depois rebatê-la. Marcar a concessão como tese do autor é um dos erros mais frequentes em questões da FGV.`,
        keyPoints: [
          'Tema = assunto; tese = afirmação sobre o assunto; exemplo/dado = sustentação removível.',
          'Ideia repetida com outras palavras em vários parágrafos = ideia central.',
          'Concessão ("é verdade que...; contudo") não é a tese: é o ponto que o autor vai rebater.',
        ],
      },
      {
        heading: '4. Inferência autorizada, pressuposto e subentendido',
        body: `Inferência autorizada não está escrita, mas decorre necessariamente do que está. Se o texto diz que "a taxa foi mantida pela terceira reunião seguida", infere-se que houve reuniões anteriores com a mesma decisão — é consequência lógica, não chute. O teste é: o texto me obriga a concluir isso, ou apenas permite imaginar? Se outra conclusão também é compatível com o texto, a sua não é obrigatória e a alternativa está errada.\n\nPressuposto é a informação que a frase toma como dada: em "o banco voltou a elevar a taxa", pressupõe-se que já a havia elevado antes; em "deixou de atender aos sábados", pressupõe-se que atendia. Subentendido é o que se sugere sem dizer, dependente de contexto e intenção — terreno da ironia e da crítica indireta. A FGV cobra pressupostos com enunciados como "a frase pressupõe que..." e cobra subentendidos em textos de tom crítico ou humorístico.\n\nPreste atenção aos modalizadores — pode, deve, tende a, em geral, provavelmente, raramente — porque eles marcam o grau de certeza do autor. Se o texto diz "a medida pode conter a inflação", a alternativa correta preserva a possibilidade; a errada troca por "conterá" ou "sempre contém". Precisão modal é leitura fina, e a banca a cobra o tempo todo.`,
        keyPoints: [
          'Inferência válida é necessária: se outra conclusão também cabe, não é inferência, é palpite.',
          'Pressuposto: "voltou a elevar" ⇒ já elevara; "deixou de atender" ⇒ atendia.',
          'Preserve modalizadores: pode ≠ vai; em geral ≠ sempre; tende a ≠ necessariamente.',
        ],
      },
      {
        heading: '5. Tipos textuais: narrar, descrever, dissertar, expor, injungir',
        body: `Tipo textual é a estrutura predominante do texto, não o seu suporte. Narrar organiza fatos no tempo, com personagens, enredo e desfecho (conto, crônica narrativa, notícia de fato). Descrever apresenta características de seres, lugares ou objetos, com muitos adjetivos e verbos de estado. Dissertar-argumentar defende um ponto de vista com tese e argumentos (artigo de opinião, editorial, ensaio). Expor-informar explica um assunto sem defender posição (verbete, texto de divulgação, relatório técnico). Injunção orienta condutas, com verbos no imperativo ou infinitivo (manual, receita, edital, norma de atendimento).\n\nQuase todo texto real mistura tipos; a questão pede o predominante. Uma crônica pode narrar uma cena e fechar com reflexão dissertativa; um editorial pode expor dados para argumentar. Identifique a intenção dominante: se o texto quer convencer, é argumentativo, mesmo com dados expositivos no meio; se quer ensinar a fazer, é injuntivo, mesmo com uma introdução explicativa.\n\nSinais formais ajudam: tempos verbais do passado e marcadores temporais (então, depois, no dia seguinte) indicam narração; presente genérico e conectores lógicos (portanto, porque, contudo) indicam dissertação; imperativo e listas de passos indicam injunção; adjetivos e verbos como ser, estar, parecer indicam descrição.`,
        keyPoints: [
          'Tipos: narração, descrição, dissertação-argumentação, exposição e injunção; vale o predominante.',
          'Texto real mistura tipos: decida pela intenção dominante (convencer, informar, instruir, contar).',
          'Sinais: passado + marcadores de tempo = narrar; imperativo + passos = injungir; tese + conectores lógicos = dissertar.',
        ],
      },
      {
        heading: '6. Gêneros textuais: forma, suporte, público e finalidade',
        body: `Gênero é a forma social reconhecível do texto: notícia, reportagem, editorial, artigo de opinião, crônica, carta do leitor, anúncio publicitário, charge, tirinha, manual, ofício, ata, requerimento, post institucional. Cada gênero combina estrutura típica, linguagem esperada, suporte (jornal, site, rede social, documento oficial), público e finalidade. Reconhecer o gênero antecipa a leitura: de uma notícia espera-se informação com fonte; de um editorial, a posição do veículo; de um anúncio, persuasão para consumo ou adesão; de uma charge, crítica com humor e imagem.\n\nA FGV cobra gênero de três modos: pedir a identificação direta; perguntar a finalidade típica daquele gênero naquele contexto; e testar se uma característica pertence ou não ao gênero (por exemplo, assinatura do autor é típica do artigo de opinião, não do editorial, que é institucional e sem assinatura). Também cobra adequação: um texto formal de órgão público não usa gíria nem primeira pessoa afetiva; uma crônica pode usar coloquialidade sem "erro".\n\nNão confunda gênero com tipo: a crônica é gênero que pode ser predominantemente narrativo ou dissertativo; o editorial é gênero argumentativo; a notícia é gênero predominantemente expositivo-narrativo. Questões bem-feitas exploram justamente essa diferença entre a forma social (gênero) e a estrutura interna (tipo).`,
        keyPoints: [
          'Gênero = forma social (notícia, editorial, crônica, anúncio, charge); tipo = estrutura interna.',
          'Editorial: posição do veículo, sem assinatura. Artigo de opinião: autor assinado defendendo tese.',
          'Reconhecer o gênero antecipa finalidade, público e linguagem esperada.',
        ],
        codeBlock:
          'Gênero          | Finalidade típica        | Marca formal\n----------------+--------------------------+------------------------------\nNotícia         | informar fato recente    | dados, fontes, 3ª pessoa\nEditorial       | posição do veículo       | argumentação, sem assinatura\nArtigo de opinião| defender tese do autor  | assinatura, 1ª/3ª pessoa\nCrônica         | refletir/divertir        | cotidiano, tom leve ou irônico\nAnúncio         | persuadir                | imperativo, apelo, slogan\nManual/edital   | instruir/regulamentar    | imperativo/infinitivo, itens',
      },
    ],
    glossary: [
      { term: 'Tese', definition: 'Posição que o autor defende sobre o tema; é o que os argumentos sustentam.', example: '“O crédito sem educação financeira agrava o endividamento.”' },
      { term: 'Pressuposto', definition: 'Informação tomada como dada pela frase, sem ser afirmada diretamente.', example: '“Voltou a subir” pressupõe subida anterior.' },
      { term: 'Modalizador', definition: 'Palavra que marca grau de certeza ou obrigação: pode, deve, provavelmente, em geral.', example: '“Pode conter a inflação” ≠ “conterá a inflação”.' },
      { term: 'Tipo textual', definition: 'Estrutura predominante: narração, descrição, dissertação, exposição ou injunção.' },
      { term: 'Gênero textual', definition: 'Forma social do texto (notícia, editorial, crônica, anúncio), com finalidade e público típicos.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: concessão não é tese',
      scenario:
        'Texto: “É verdade que o crédito consignado, por ter juros menores, pode aliviar o orçamento de quem troca uma dívida cara por outra mais barata. Contudo, quando vira hábito para cobrir gastos correntes, ele compromete a renda futura e aprofunda o endividamento das famílias.” Pergunta: a tese do autor é que o consignado... (A) sempre alivia o orçamento; (B) deve ser proibido; (C) só ajuda pontualmente e, usado como hábito, agrava o endividamento; (D) tem juros menores que outras modalidades.',
      resolution:
        'Passo 1: identifique a estrutura — “é verdade que...” é concessão; “contudo” introduz a posição do autor. Passo 2: elimine (A), que absolutiza (“sempre”) o que o texto moderou com “pode”. Passo 3: elimine (B), proibição que o texto não defende (extrapolação). Passo 4: (D) é informação verdadeira do texto, mas é detalhe da concessão, não a tese. Sobra (C), que preserva a condição (“quando vira hábito”) e o sentido do “contudo”. Gabarito: C.',
    },
    trap: 'A FGV coloca a concessão (“é verdade que...”) ou um exemplo chamativo como alternativa de “ideia central”. Quem lê só o começo do parágrafo, ou marca a frase mais familiar, escolhe exatamente o ponto que o autor reconheceu para rebater — ou o detalhe ilustrativo. Leia até o conector adversativo (contudo, mas, porém): a tese costuma estar depois dele.',
    activities: [
      {
        id: 'bcb-pt1-a1',
        type: 'quiz',
        prompt:
          'Texto: “O atendimento digital reduziu as filas nas agências, mas transferiu parte do problema para quem não tem acesso estável à internet.” Depreende-se do texto que o atendimento digital:',
        options: [
          'eliminou todos os problemas de atendimento ao público.',
          'trouxe um ganho, sem resolver o atendimento de todos os usuários.',
          'piorou o atendimento de todos os usuários das agências.',
          'deve ser suspenso até que todos tenham internet estável.',
        ],
        correctIndex: 1,
        feedback:
          'O “mas” equilibra ganho e limite: filas menores, porém exclusão de quem não tem acesso. (A) absolutiza com “todos”; (C) inverte o ganho; (D) propõe medida que o texto não defende. A alternativa correta preserva os dois lados e os modalizadores do texto.',
      },
      {
        id: 'bcb-pt1-a2',
        type: 'quiz',
        prompt: 'Em “O banco voltou a reduzir a taxa básica de juros”, a frase pressupõe que:',
        options: [
          'a taxa nunca havia sido reduzida antes.',
          'a taxa será reduzida novamente no futuro.',
          'já houve redução da taxa em momento anterior.',
          'a redução foi decidida por unanimidade.',
        ],
        correctIndex: 2,
        feedback:
          '“Voltar a + infinitivo” pressupõe repetição: já se reduziu antes e reduz-se outra vez. Não há informação sobre unanimidade nem garantia de reduções futuras; pressuposto é o que a frase toma como dado, não o que ela promete.',
      },
      {
        id: 'bcb-pt1-a3',
        type: 'caso_pratico',
        prompt:
          'Um texto institucional traz itens numerados: “1. Confira o documento; 2. Registre o protocolo; 3. Entregue o comprovante ao cidadão.” O tipo textual predominante é:',
        options: ['narrativo, pois há uma sequência de ações no tempo.', 'descritivo, pois detalha características do atendimento.', 'dissertativo, pois defende um ponto de vista.', 'injuntivo, pois orienta condutas a serem cumpridas.'],
        correctIndex: 3,
        feedback:
          'Verbos no imperativo (confira, registre, entregue) e lista de passos são marcas da injunção: o texto instrui o que fazer. Há sequência, mas sem enredo nem personagens (não é narração) e sem tese a defender (não é dissertação).',
      },
      {
        id: 'bcb-pt1-a4',
        type: 'quiz',
        prompt: 'Assinale a característica típica do editorial jornalístico, em oposição ao artigo de opinião:',
        options: [
          'expressa a posição do veículo e, em geral, não traz assinatura.',
          'é sempre assinado pelo autor, que assume a tese defendida.',
          'limita-se a relatar fatos, sem qualquer juízo de valor.',
          'usa linguagem coloquial e humor como recursos principais.',
        ],
        correctIndex: 0,
        feedback:
          'O editorial é a voz institucional do jornal ou revista: argumenta sem assinatura. O artigo de opinião é assinado e expressa a posição do autor. Relato sem juízo é notícia; coloquialidade e humor são marcas mais típicas da crônica.',
      },
    ],
  },

  // ------------------------------------------------------------------ pt-2
  'pt-2': {
    readTimeMin: 20,
    sections: [
      {
        heading: '1. Ortografia oficial: o que o Acordo mudou e o que continua cobrável',
        body: `O item 3 do edital pede domínio da ortografia oficial vigente, isto é, o Acordo Ortográfico da Língua Portuguesa. Os pontos que a FGV mais explora: fim do trema (linguiça, frequência, tranquilo, sem trema); ditongos abertos éi/ói sem acento em paroxítonas (ideia, assembleia, heroico, jiboia), mas mantidos em oxítonas e monossílabos (papéis, herói, céu, dói); hiatos oo/ee sem acento (voo, leem, veem, creem); acento diferencial mantido só em pôr/por, pôde/pode e, facultativamente, fôrma; e o i/u tônicos de hiato sem acento quando precedidos de ditongo (feiura, baiuca), mantidos nos demais casos (saúde, país, baú).\n\nNas consoantes mudas, cai a letra não pronunciada (ação, ótimo, objeto, elétrico), mas ela permanece quando pronunciada (pacto, apto, convicção). Nas letras k, w, y, elas voltaram ao alfabeto para nomes próprios, siglas e derivados (quilômetro continua com qu; show, hobby e derivados como showzinho são aceitos em estrangeirismos consagrados, mas a prova prefere a forma aportuguesada quando existe).\n\nA FGV raramente pede “assinale a palavra grafada corretamente” isolada; ela embute a ortografia em reescrita e em alternativas que trocam uma palavra do texto. Por isso, treine reconhecer a grafia dentro da frase, não em lista decorada.`,
        keyPoints: [
          'Sem trema; ideia/assembleia sem acento, mas papéis/herói/céu com acento.',
          'voo, leem, veem sem acento; pôr e pôde mantêm o diferencial.',
          'Consoante muda cai (ação, ótimo); pronunciada fica (pacto, apto).',
        ],
      },
      {
        heading: '2. Acentuação, hífen e pares que a banca adora confundir',
        body: `Regras de acentuação que sustentam as questões: oxítonas terminadas em a, e, o, em, ens levam acento (sofá, você, avô, também, parabéns); paroxítonas terminadas em ditongo, l, r, x, n, ps, i, us levam acento (história, fácil, açúcar, tórax, hífen, bíceps, júri, vírus); proparoxítonas são sempre acentuadas (médico, lâmpada, trânsito). Ditongos abertos éu, éi, ói só em oxítonas e monossílabos tônicos. Hiato com i/u tônicos sozinhos na sílaba leva acento (saída, baú), salvo após ditongo (feiura).\n\nHífen: prefixos terminados em vogal diante de palavra começada pela mesma vogal levam hífen (anti-inflamatório, micro-ondas, contra-ataque); diante de vogal diferente, junta-se (autoescola, infraestrutura, semiaberto); diante de r/s, dobra-se a consoante (antirracismo, ultrassom, contrarregra); com h, usa-se hífen (anti-higiênico, super-homem); prefixos como ex-, vice-, pré-, pós-, pró- (tônicos) levam hífen (ex-diretor, vice-presidente, pré-prova). Compostos consagrados sem hífen: paraquedas, mandachuva, pontapé.\n\nPares clássicos: mas (oposição) / mais (quantidade); mau (adjetivo) / mal (advérbio ou substantivo); a fim de (finalidade) / afim (semelhante); senão (caso contrário) / se não (condição negada); onde (lugar fixo) / aonde (movimento); há (tempo decorrido, verbo haver) / a (tempo futuro ou distância); por que / porque / por quê / o porquê; sessão (reunião) / seção (parte) / cessão (ceder); conserto (reparo) / concerto (musical).`,
        keyPoints: [
          'Proparoxítona: sempre acento. Paroxítona em ditongo/l/r/x/n: acento. Oxítona em a/e/o/em: acento.',
          'Hífen: vogais iguais (anti-inflamatório), com h (anti-higiênico), ex-/vice-/pré-; r/s dobram (ultrassom).',
          'mas/mais, mau/mal, há/a, sessão/seção/cessão são trocas clássicas de distrator.',
        ],
        codeBlock:
          'Forma correta        | Forma errada comum\n---------------------+----------------------\nideia, assembleia    | idéia, assembléia\nvoo, leem, veem      | vôo, lêem, vêem\nlinguiça, frequência | lingüiça, freqüência\nmicro-ondas          | microondas / micro ondas\nautoescola           | auto-escola\nultrassom            | ultra-som\nex-diretor           | ex diretor',
      },
      {
        heading: '3. Coesão referencial: pronomes, elipse e substituição',
        body: `O item 4 do edital — mecanismos de coesão textual — é um dos favoritos da FGV. Coesão referencial é o fio que liga um elemento a outro já mencionado (anáfora) ou ainda por mencionar (catáfora). Pronomes pessoais, demonstrativos, possessivos e relativos retomam referentes: “O relatório foi entregue. Ele apontava falhas” (ele = relatório). A questão típica pergunta a que termo o pronome se refere, e o distrator é o substantivo mais próximo, não o referente correto pelo sentido e pela concordância de gênero e número.\n\nTambém coesionam a elipse (omissão recuperável: “Uns preferem o presencial; outros, o digital” — omite-se “preferem”), a substituição lexical por sinônimo, hiperônimo ou expressão equivalente (“o Banco Central... a autarquia... a instituição”), e a repetição estratégica de palavra-chave. Na reescrita, trocar o referente por pronome exige manter gênero, número e clareza: se dois referentes masculinos competem, o pronome gera ambiguidade, e a FGV cobra exatamente isso.\n\nCuidado com demonstrativos: este/esta apontam para o que está perto de quem fala ou será dito (catáfora: “É este o problema: falta de dados”); esse/essa retomam o que já foi dito ou está perto do interlocutor; aquele/aquela retomam o mais distante ou o primeiro de dois termos citados (“crédito e poupança: esta rende menos, aquele custa mais” — esta = poupança, último citado; aquele = crédito, primeiro).`,
        keyPoints: [
          'Anáfora retoma o já dito; catáfora anuncia o que virá. Referente se decide por sentido + concordância.',
          'Elipse e substituição lexical (sinônimo, hiperônimo) também são coesão.',
          'esta = último citado / o que virá; aquela = primeiro citado / mais distante.',
        ],
      },
      {
        heading: '4. Conectores: o valor lógico de cada ligação',
        body: `Conectores sequenciam o texto e explicitam a relação entre ideias. A FGV cobra o valor semântico, não o nome gramatical: oposição (mas, porém, contudo, todavia, entretanto, no entanto); concessão (embora, ainda que, mesmo que, apesar de, conquanto — admitem um fato sem impedir o outro); causa (porque, pois — explicativo —, já que, uma vez que, visto que, porquanto); consequência (portanto, logo, por isso, de modo que, tão... que); condição (se, caso, desde que, contanto que, a menos que); finalidade (para que, a fim de que); tempo (quando, enquanto, logo que, assim que, antes que, depois que); conformidade (conforme, segundo, como); comparação (como, tal qual, mais... do que); adição (e, além disso, também, bem como, ademais); alternância (ou... ou, ora... ora, seja... seja); explicação (isto é, ou seja, por exemplo).\n\nDois pares geram erro constante. “Portanto/logo” concluem; “porque/pois” justificam — inverter os dois inverte a lógica. E “embora” (concessão, fato admitido) difere de “se” (condição, hipótese): “Embora chova, sairemos” admite a chuva; “Se chover, não sairemos” condiciona a saída. Na reescrita, trocar o conector mantendo o sentido exige ajustar também o modo verbal: embora pede subjuntivo; apesar de pede infinitivo ou substantivo.\n\nSequenciadores organizam o texto: primeiramente, em seguida, por fim; por um lado/por outro lado; em primeiro lugar/em segundo lugar. Questões de ordenação de parágrafos e de “qual conector preenche a lacuna” vivem desses marcadores.`,
        keyPoints: [
          'Oposição ≠ concessão: mas opõe; embora admite sem impedir.',
          'Portanto conclui; porque justifica. Trocar um pelo outro inverte a lógica.',
          'Trocar conector exige ajustar o verbo: embora + subjuntivo; apesar de + infinitivo.',
        ],
        codeBlock:
          'Relação       | Conectores típicos\n--------------+------------------------------------------------\nOposição      | mas, porém, contudo, todavia, entretanto\nConcessão     | embora, ainda que, mesmo que, apesar de\nCausa         | porque, já que, uma vez que, visto que\nConsequência  | portanto, logo, por isso, de modo que\nCondição      | se, caso, desde que, contanto que\nFinalidade    | para que, a fim de que\nConformidade  | conforme, segundo, de acordo com',
      },
      {
        heading: '5. Tempos e modos verbais: valor, não só conjugação',
        body: `O item 4.2 pede emprego de tempos e modos verbais — e a FGV cobra valor semântico. Indicativo apresenta fato como certo; subjuntivo, como hipótese, desejo, dúvida ou dependência; imperativo, ordem ou pedido. Dentro do indicativo: presente pode ser habitual (“o comitê se reúne a cada 45 dias”), atemporal (“a água ferve a 100 °C”) ou histórico; pretérito perfeito marca fato concluído; imperfeito marca hábito ou ação em curso no passado (“na época, a taxa subia mês a mês”); mais-que-perfeito marca anterioridade em relação a outro passado (“quando o relatório saiu, o mercado já reagira”); futuro do presente indica certeza ou probabilidade (“serão divulgados amanhã” / “ele terá uns 40 anos”); futuro do pretérito indica hipótese, cortesia ou fato posterior a um passado (“disse que viria”; “você poderia ajudar?”).\n\nCorrelação verbal é o coração das questões de reescrita: “Se eu tivesse tempo, estudaria mais” (pretérito imperfeito do subjuntivo + futuro do pretérito = hipótese irreal no presente); “Se eu tiver tempo, estudarei” (futuro do subjuntivo + futuro do presente = hipótese possível); “Quando ele chegar, avise-me” (futuro do subjuntivo após quando). Trocar um tempo sem ajustar o outro quebra a correlação — e a alternativa errada faz exatamente isso.\n\nFormas nominais também têm valor: gerúndio indica ação em curso ou simultânea (“saiu correndo”); particípio, estado resultante (“concluído o prazo, ...”), com formas duplas em vários verbos (tinha imprimido / foi impresso; tinha aceitado / foi aceito — particípio regular com ter/haver, irregular com ser/estar, na norma tradicional cobrada); infinitivo pode ser substantivado (“o dever de informar”).`,
        keyPoints: [
          'Indicativo = certeza; subjuntivo = hipótese/dúvida; imperativo = ordem/pedido.',
          'Se tivesse → estudaria (irreal); se tiver → estudarei (possível). Correlação se cobra em reescrita.',
          'Particípio duplo: tinha imprimido (ter/haver) × foi impresso (ser/estar).',
        ],
      },
      {
        heading: '6. Vozes verbais e o efeito da troca de tempo na reescrita',
        body: `Voz ativa destaca o agente (“O comitê elevou a taxa”); voz passiva analítica destaca o paciente e pode omitir o agente (“A taxa foi elevada pelo comitê” / “A taxa foi elevada”); voz passiva sintética usa o se apassivador (“Elevaram-se as taxas” — verbo concorda com o sujeito paciente “as taxas”); voz reflexiva indica ação sobre o próprio sujeito (“Ele se feriu”). Na reescrita, transformar ativa em passiva exige manter tempo e modo: “elevou” vira “foi elevada” (pretérito perfeito), não “é elevada” nem “será elevada”.\n\nNão confunda se apassivador com se índice de indeterminação do sujeito: com verbo transitivo direto, há passiva sintética e concordância (“Vendem-se casas”); com verbo intransitivo ou transitivo indireto, há indeterminação e verbo na 3ª pessoa do singular (“Precisa-se de técnicos”; “Vive-se bem aqui”). A FGV mistura os dois na mesma questão de concordância e reescrita.\n\nPor fim, o efeito de sentido da troca temporal: “O prazo termina amanhã” (presente com valor de futuro próximo, certeza) não equivale a “O prazo terminaria amanhã” (hipótese). Em questões de “mantém-se o sentido original”, confira sempre três coisas: tempo/modo do verbo, valor do conector e referente dos pronomes. Se um dos três mudou, o sentido mudou.`,
        keyPoints: [
          'Passiva analítica mantém tempo/modo: elevou → foi elevada.',
          'Vendem-se casas (passiva sintética, concorda) × Precisa-se de técnicos (indeterminação, singular).',
          'Na reescrita, confira tempo/modo, conector e referente pronominal.',
        ],
      },
    ],
    glossary: [
      { term: 'Anáfora', definition: 'Retomada de um elemento já mencionado, por pronome, sinônimo ou elipse.', example: '“O relatório saiu. Ele aponta falhas.”' },
      { term: 'Catáfora', definition: 'Elemento que anuncia algo ainda por dizer.', example: '“É este o problema: a falta de dados.”' },
      { term: 'Concessão', definition: 'Admissão de um fato que não impede o outro: embora, ainda que, apesar de.', example: '“Embora chova, a coleta continua.”' },
      { term: 'Correlação verbal', definition: 'Combinação obrigatória de tempos entre oração principal e subordinada.', example: '“Se tivesse tempo, estudaria.”' },
      { term: 'Elipse', definition: 'Omissão de termo recuperável pelo contexto, recurso de coesão.', example: '“Uns preferem o presencial; outros, o digital.”' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: conector + correlação verbal',
      scenario:
        '“Embora a inflação tenha recuado, o comitê manteve a taxa.” Assinale a reescrita que mantém o sentido: (A) “Porque a inflação recuou, o comitê manteve a taxa.” (B) “Apesar de a inflação ter recuado, o comitê manteve a taxa.” (C) “Se a inflação recuar, o comitê manterá a taxa.” (D) “A inflação recuou, portanto o comitê manteve a taxa.”',
      resolution:
        'Passo 1: “embora” é concessão — admite o recuo sem que ele impeça a manutenção da taxa. Passo 2: (A) troca concessão por causa; (D) troca por consequência; ambas invertem a lógica. Passo 3: (C) transforma fato admitido em hipótese futura (se + futuro), mudando tempo e sentido. Passo 4: (B) usa “apesar de + infinitivo composto” (ter recuado), que é a forma concessiva equivalente, preservando fato e oposição. Gabarito: B.',
    },
    trap: 'A FGV troca o conector por outro “parecido” e mantém o resto da frase igual: embora vira porque, portanto vira pois, contudo vira logo. Quem lê a frase “no geral” acha que o sentido se manteve; quem nomeia a relação lógica (concessão, causa, conclusão) percebe a inversão. Nomeie a relação antes de olhar as alternativas.',
    activities: [
      {
        id: 'bcb-pt2-a1',
        type: 'quiz',
        prompt: 'Assinale a frase grafada conforme a ortografia oficial vigente:',
        options: [
          'A assembleia aprovou a ideia de revisar o voo inaugural.',
          'A assembléia aprovou a idéia de revisar o vôo inaugural.',
          'A assembleia aprovou a idéia de revisar o voo inaugural.',
          'A assembléia aprovou a ideia de revisar o vôo inaugural.',
        ],
        correctIndex: 0,
        feedback:
          'Pelo Acordo, ditongo aberto éi em paroxítona perdeu o acento (assembleia, ideia) e o hiato oo também (voo). O acento de éi/ói permanece só em oxítonas e monossílabos tônicos, como papéis, herói e céu.',
      },
      {
        id: 'bcb-pt2-a2',
        type: 'quiz',
        prompt: 'Em “Crédito e poupança têm papéis distintos: esta remunera o poupador; aquele financia o consumo”, os pronomes “esta” e “aquele” referem-se, respectivamente, a:',
        options: [
          'crédito e poupança.',
          'poupador e consumo.',
          'papéis e crédito.',
          'poupança e crédito.',
        ],
        correctIndex: 3,
        feedback:
          'Na retomada de dois termos, esta/esse aponta o último citado (poupança) e aquele, o primeiro (crédito). A concordância confirma: esta é feminino como poupança; aquele, masculino como crédito. O sentido também fecha: poupança remunera, crédito financia.',
      },
      {
        id: 'bcb-pt2-a3',
        type: 'caso_pratico',
        prompt: 'Um servidor escreve: “Se eu teria tempo, revisaria o relatório.” A correção, mantendo a hipótese irreal no presente, é:',
        options: [
          '“Se eu tivesse tempo, revisaria o relatório.”',
          '“Se eu tiver tempo, revisaria o relatório.”',
          '“Se eu teria tempo, revisarei o relatório.”',
          '“Se eu tiver tempo, revisarei o relatório, pois é hipótese irreal.”',
        ],
        correctIndex: 0,
        feedback:
          'Hipótese irreal no presente pede pretérito imperfeito do subjuntivo na condição (se eu tivesse) e futuro do pretérito na principal (revisaria). “Se eu tiver... revisarei” é hipótese possível, outro sentido; “se eu teria” não existe na norma.',
      },
      {
        id: 'bcb-pt2-a4',
        type: 'quiz',
        prompt: 'Assinale a frase em que o “se” é índice de indeterminação do sujeito:',
        options: [
          'Vendem-se imóveis na região central.',
          'Alugam-se salas para escritórios.',
          'Precisa-se de técnicos em informática.',
          'Consertam-se computadores e impressoras.',
        ],
        correctIndex: 2,
        feedback:
          '“Precisar de” é transitivo indireto: não há sujeito paciente, o se indetermina o sujeito e o verbo fica no singular. Nas demais, o verbo é transitivo direto e há passiva sintética, com concordância com o sujeito (imóveis, salas, computadores).',
      },
    ],
  },

  // ------------------------------------------------------------------ pt-3
  'pt-3': {
    readTimeMin: 22,
    sections: [
      {
        heading: '1. Classes de palavras pelo comportamento, não pela lista decorada',
        body: `O item 5.1 pede emprego das classes de palavras. A FGV não pergunta “o que é um advérbio?”; ela coloca a mesma palavra em contextos diferentes e pede a classe ou a função em cada um. O critério é o comportamento na frase: substantivo nomeia e aceita artigo e plural; adjetivo caracteriza substantivo e concorda com ele; advérbio modifica verbo, adjetivo ou outro advérbio e é invariável; pronome substitui ou acompanha o nome; preposição liga termos; conjunção liga orações ou termos de mesma função; interjeição expressa emoção.\n\nPalavras que mudam de classe conforme o contexto são o alvo preferido: “Ele chegou cedo” (cedo = advérbio) × “o trem cedo” em uso regional não é padrão, melhor: “Ele tem um falar manso” (falar substantivado pelo artigo); “O não já foi dito” (não substantivo); “Ele é um homem bom” (bom adjetivo) × “Bom, vamos começar” (bom = interjeição/marcador). Também: que pode ser pronome relativo (“o livro que li”), conjunção integrante (“disse que viria”), conjunção consecutiva (“tão cansado que dormiu”), advérbio de intensidade (“que bonito!”) e preposição em comparações (“mais alto que o irmão”).\n\nArtigos definidos e indefinidos também têm valor: “o técnico” (identificado, genérico ou já mencionado) × “um técnico” (qualquer um, primeira menção). E o artigo pode substantivar qualquer palavra: “o porquê”, “o sim”, “o amanhã”.`,
        keyPoints: [
          'Classe se decide pelo comportamento no contexto, não pela palavra isolada.',
          '“Que” pode ser relativo, integrante, consecutivo, advérbio ou preposição comparativa.',
          'Artigo substantiva: o não, o porquê, o falar.',
        ],
      },
      {
        heading: '2. Termos da oração: sujeito, predicado, complementos e adjuntos',
        body: `Para coordenação, subordinação e pontuação fazerem sentido, é preciso enxergar a oração. Sujeito é o termo sobre o qual se declara algo e com o qual o verbo concorda; pode ser simples, composto, oculto/desinencial (“Chegamos cedo” — nós), indeterminado (“Precisa-se de técnicos”; “Dizem que...”) ou inexistente, com verbos impessoais: haver no sentido de existir (“Há vagas”), fazer indicando tempo (“Faz dois anos”), verbos de fenômeno natural (“Choveu”) e ser indicando hora/data (“São três horas”).\n\nComplementos verbais completam o sentido do verbo: objeto direto (sem preposição: “leu o relatório”), objeto indireto (com preposição exigida: “precisa de apoio”, “assistiu à reunião” no sentido de presenciar) e agente da passiva (“foi aprovado pelo comitê”). Complemento nominal completa substantivo, adjetivo ou advérbio com preposição (“necessidade de dados”, “capaz de resolver”, “longe de casa”) — não confunda com adjunto adnominal, que caracteriza o nome sem ser exigido por ele (“relatório mensal”, “relatório do comitê”).\n\nAdjunto adverbial indica circunstância (tempo, lugar, modo, causa, condição...): “ontem”, “na agência”, “com cuidado”. Predicativo atribui característica ao sujeito ou ao objeto por meio de verbo de ligação ou de ação (“Ele é técnico”; “Considero o plano viável” — predicativo do objeto). Vocativo chama o interlocutor e vem isolado por vírgula (“Colegas, atenção ao prazo”); aposto explica ou especifica um termo (“Brasília, capital do país, sediará o encontro”).`,
        keyPoints: [
          'Verbos impessoais (há vagas; faz dois anos; choveu) não têm sujeito e ficam na 3ª do singular.',
          'Objeto completa verbo; complemento nominal completa nome/adjetivo/advérbio; adjunto adnominal só caracteriza.',
          'Vocativo e aposto explicativo vêm isolados por vírgula.',
        ],
      },
      {
        heading: '3. Coordenação: orações independentes ligadas por sentido',
        body: `No período composto por coordenação, as orações são sintaticamente independentes: cada uma faria sentido sozinha, e a conjunção apenas explicita a relação de sentido — aditiva (e, nem, bem como), adversativa (mas, porém, contudo), alternativa (ou, ora... ora, seja... seja), conclusiva (logo, portanto, por isso — geralmente após vírgula) e explicativa (pois, porque, que — justificando o que foi dito, também após vírgula).\n\nDistinções que a FGV explora: “pois” explicativo vem depois do verbo e após vírgula (“Fique, pois está chovendo”); “pois” conclusivo vem entre vírgulas, após o verbo (“Ele estudou; será, pois, aprovado”). “Porque” causal/explicativo justifica; “portanto” conclui — trocar um pelo outro inverte a lógica, como visto no tópico de coesão. E o “e” nem sempre soma: pode ter valor adversativo (“Estudou muito e não passou” = mas não passou) ou consecutivo.\n\nCoordenação também ocorre entre termos da oração: “comprou livros e cadernos” (objetos coordenados), “rápido e preciso” (predicativos). Na pontuação, orações coordenadas sindéticas em geral se separam por vírgula, exceto as aditivas com “e” de mesmo sujeito, que dispensam vírgula (“Ele leu o relatório e aprovou a proposta”). Se os sujeitos forem diferentes, a vírgula antes do “e” é recomendada para evitar ambiguidade.`,
        keyPoints: [
          'Coordenadas são independentes; a conjunção marca adição, oposição, alternância, conclusão ou explicação.',
          'Pois explicativo: após vírgula, antes do verbo. Pois conclusivo: entre vírgulas, após o verbo.',
          '“E” aditivo com mesmo sujeito dispensa vírgula; sujeitos diferentes pedem vírgula.',
        ],
      },
      {
        heading: '4. Subordinação substantiva e adjetiva: a oração como termo',
        body: `Na subordinação, uma oração exerce função de termo da outra. As subordinadas substantivas equivalem a um substantivo e são introduzidas por conjunção integrante (que/se) ou pronome/advérbio interrogativo: subjetiva (“É necessário que todos participem” — sujeito), objetiva direta (“Disse que viria”), objetiva indireta (“Preciso de que você confirme”), completiva nominal (“Tenho certeza de que ele virá”), predicativa (“O problema é que falta tempo”), apositiva (“Só peço isto: que haja silêncio”). Teste prático: substitua a oração por “isso”; a função que “isso” assumir é a da oração.\n\nAs subordinadas adjetivas são introduzidas por pronome relativo (que, quem, o qual, cujo, onde, quando) e caracterizam um nome. A restritiva restringe o sentido e não vem entre vírgulas (“Os servidores que foram convocados devem comparecer” — só os convocados). A explicativa acrescenta informação sobre um referente já identificado e vem entre vírgulas (“Os servidores, que foram convocados ontem, devem comparecer” — todos). A presença ou ausência da vírgula muda o sentido — questão clássica de pontuação e interpretação combinadas.\n\nO pronome relativo “cujo” indica posse e concorda com o nome seguinte, nunca com o possuidor, e não aceita artigo depois dele: “o autor cujo livro li” (não “cujo o livro”). “Onde” só retoma lugar; para tempo usa-se “quando” ou “em que”: “no dia em que chegou”, não “no dia onde chegou”.`,
        keyPoints: [
          'Substantiva = função de substantivo; teste substituindo por “isso”.',
          'Adjetiva restritiva sem vírgulas restringe; explicativa entre vírgulas apenas acrescenta.',
          'Cujo = posse, concorda com o nome seguinte e dispensa artigo; onde só para lugar.',
        ],
        codeBlock:
          '“Os técnicos que fizeram o curso serão promovidos.”\n  → restritiva: só os que fizeram o curso.\n“Os técnicos, que fizeram o curso, serão promovidos.”\n  → explicativa: todos os técnicos (e todos fizeram o curso).',
      },
      {
        heading: '5. Subordinação adverbial e orações reduzidas',
        body: `As subordinadas adverbiais exercem função de adjunto adverbial e indicam circunstância: causal (porque, já que, uma vez que), concessiva (embora, ainda que, mesmo que), condicional (se, caso, desde que), conformativa (conforme, segundo, como), comparativa (como, tal qual, mais... do que), consecutiva (tão... que, de modo que), final (para que, a fim de que), proporcional (à medida que, quanto mais... mais), temporal (quando, enquanto, logo que, antes que). Nomeie a circunstância pelo conector e pelo sentido, não pela posição na frase.\n\nOrações reduzidas são subordinadas sem conjunção e com verbo em forma nominal: reduzida de infinitivo (“Para vencer, é preciso treinar” = para que vença), de gerúndio (“Chegando em casa, descansou” = quando chegou; “Estudando, aprende-se” = se estudar / porque estuda — o valor depende do contexto) e de particípio (“Concluído o prazo, encerrou-se a inscrição” = depois que o prazo foi concluído). A FGV cobra desenvolver a reduzida mantendo o sentido e, no caminho inverso, reduzir a desenvolvida.\n\nCuidado com o gerúndio de ação posterior ou de “gerundismo” burocrático (“vou estar enviando”): na norma culta, gerúndio indica ação simultânea ou em curso, não futura. E atenção ao sujeito da reduzida: “Ao chegar à agência, o relatório foi entregue” sugere que o relatório chegou — sujeito trocado, frase defeituosa que a banca usa como alternativa errada de reescrita.`,
        keyPoints: [
          'Adverbial indica circunstância: causa, concessão, condição, tempo, finalidade, proporção etc.',
          'Reduzida: infinitivo, gerúndio ou particípio sem conjunção; desenvolva para conferir o sentido.',
          'Sujeito da reduzida deve coincidir com o da principal, salvo construção consagrada.',
        ],
      },
      {
        heading: '6. Pontuação: vírgula, ponto e vírgula, dois-pontos e travessão',
        body: `Vírgula separa termos de mesma função em enumeração (“livros, cadernos e canetas”), isola vocativo, aposto explicativo, adjunto adverbial deslocado ou longo (“Na manhã de segunda-feira, a equipe se reuniu”), oração adjetiva explicativa e orações coordenadas (exceto aditiva com mesmo sujeito). Vírgula proibida: entre sujeito e verbo (“Os técnicos convocados, devem comparecer” é erro), entre verbo e objeto (“Ele leu, o relatório” é erro) e entre nome e adjunto restritivo. A FGV cobra tanto a vírgula que falta quanto a que sobra separando sujeito de predicado.\n\nPonto e vírgula separa orações coordenadas longas ou itens de enumeração complexa, e marca pausa maior que a vírgula sem encerrar o período. Dois-pontos introduzem explicação, enumeração, citação ou fala. Travessão marca fala no diálogo e também isola trechos enfáticos ou explicativos, substituindo parênteses ou vírgulas com efeito de destaque. Parênteses isolam informação acessória; reticências indicam interrupção ou suspensão; aspas marcam citação, ironia ou uso metalinguístico da palavra.\n\nRegra de ouro para a prova: pontuação é sintaxe visível. Antes de julgar a vírgula, identifique sujeito, verbo e complementos; depois pergunte o que está sendo isolado e por quê. Se a vírgula separa o que a sintaxe une (sujeito–verbo, verbo–objeto), está errada; se isola o que é acessório ou deslocado, tende a estar certa.`,
        keyPoints: [
          'Nunca vírgula entre sujeito e verbo nem entre verbo e objeto.',
          'Vírgula isola vocativo, aposto explicativo, adjunto deslocado e adjetiva explicativa.',
          'Dois-pontos anunciam explicação/enumeração/citação; travessão destaca ou marca fala.',
        ],
      },
    ],
    glossary: [
      { term: 'Oração coordenada', definition: 'Oração sintaticamente independente, ligada a outra por conjunção coordenativa ou justaposição.' },
      { term: 'Oração subordinada substantiva', definition: 'Oração com função de substantivo (sujeito, objeto, predicativo etc.) em relação à principal.' },
      { term: 'Restritiva × explicativa', definition: 'Adjetiva restritiva delimita o referente (sem vírgulas); explicativa acrescenta informação (entre vírgulas).' },
      { term: 'Oração reduzida', definition: 'Subordinada sem conjunção, com verbo no infinitivo, gerúndio ou particípio.' },
      { term: 'Aposto', definition: 'Termo que explica, especifica ou resume outro termo; o explicativo vem entre vírgulas.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: a vírgula que muda o sentido',
      scenario:
        '“Os candidatos que apresentaram a documentação completa foram homologados.” O que a frase afirma? (A) Todos os candidatos foram homologados. (B) Apenas os candidatos com documentação completa foram homologados. (C) Os candidatos apresentaram a documentação depois da homologação. (D) A documentação completa foi homologada.',
      resolution:
        'Passo 1: “que apresentaram a documentação completa” é oração adjetiva sem vírgulas, logo restritiva: ela delimita quais candidatos. Passo 2: se houvesse vírgulas (“Os candidatos, que apresentaram..., foram homologados”), seria explicativa e todos teriam sido homologados — alternativa (A). Passo 3: (C) inventa ordem temporal; (D) troca o sujeito. Sem vírgulas, só o subconjunto com documentação completa foi homologado. Gabarito: B.',
    },
    trap: 'A pegadinha mais rentável da FGV neste tópico é a vírgula entre sujeito longo e verbo: “Os técnicos convocados para a reunião de segunda-feira, devem apresentar o relatório.” O sujeito comprido “pede” uma pausa na leitura, mas a norma proíbe separar sujeito de predicado. Quanto mais longo o sujeito, maior a tentação — e maior a chance de ser o erro plantado.',
    activities: [
      {
        id: 'bcb-pt3-a1',
        type: 'quiz',
        prompt: 'Em “Disse que o prazo seria prorrogado”, a oração destacada (“que o prazo seria prorrogado”) é subordinada substantiva:',
        options: ['subjetiva.', 'objetiva direta.', 'predicativa.', 'apositiva.'],
        correctIndex: 1,
        feedback:
          'A oração completa o verbo “disse” sem preposição: disse isso. É, portanto, objetiva direta. Seria subjetiva se exercesse função de sujeito (“É certo que...”) e predicativa se viesse após verbo de ligação (“O fato é que...”).',
      },
      {
        id: 'bcb-pt3-a2',
        type: 'quiz',
        prompt: 'Assinale a frase pontuada corretamente:',
        options: [
          'Os servidores convocados para o curso, devem confirmar presença.',
          'Os servidores convocados para o curso devem, confirmar presença.',
          'Os servidores convocados para o curso devem confirmar presença.',
          'Os servidores, convocados para o curso devem confirmar presença.',
        ],
        correctIndex: 2,
        feedback:
          'Não se separa sujeito de verbo nem verbo de complemento com vírgula. O sujeito é “os servidores convocados para o curso” (a expressão “convocados para o curso” é restritiva, sem vírgulas) e o predicado começa em “devem confirmar”.',
      },
      {
        id: 'bcb-pt3-a3',
        type: 'caso_pratico',
        prompt: '“Embora o sistema estivesse lento, o atendimento foi concluído no prazo.” A oração subordinada adverbial é:',
        options: ['causal.', 'condicional.', 'concessiva.', 'consecutiva.'],
        correctIndex: 2,
        feedback:
          '“Embora” introduz concessão: admite-se a lentidão, mas ela não impediu a conclusão no prazo. Causa explicaria o motivo; condição colocaria hipótese; consequência mostraria resultado. O subjuntivo “estivesse” também é típico da concessiva.',
      },
      {
        id: 'bcb-pt3-a4',
        type: 'quiz',
        prompt: 'Assinale a frase com emprego correto do pronome relativo:',
        options: [
          'O relatório cujo autor é técnico foi aprovado.',
          'O relatório cujo o autor é técnico foi aprovado.',
          'O dia onde o relatório foi entregue era feriado.',
          'O relatório que o autor é técnico foi aprovado.',
        ],
        correctIndex: 0,
        feedback:
          '“Cujo” indica posse, concorda com o nome seguinte (autor) e não aceita artigo depois dele: “cujo autor”. “Onde” só retoma lugar, não tempo (“no dia em que”). E “que o autor” não expressa a posse exigida pelo sentido.',
      },
    ],
  },

  // ------------------------------------------------------------------ pt-4
  'pt-4': {
    readTimeMin: 24,
    sections: [
      {
        heading: '1. Concordância verbal: a regra geral e o sujeito que engana',
        body: `O item 5.5 abre o bloco mais cobrado da gramática FGV. Regra geral: o verbo concorda com o núcleo do sujeito em número e pessoa. O erro nasce de sujeito distante ou disfarçado: “A maioria dos candidatos aprovou” (concorda com maioria, singular, ou com candidatos, plural — ambas aceitas com expressões partitivas como a maioria de, grande parte de, metade de); “Foram entregues os relatórios” (sujeito posposto, verbo no plural); “Havia muitos candidatos na sala” (haver impessoal, singular) × “Existiam muitos candidatos” (existir concorda).\n\nCasos especiais frequentes: sujeito composto anteposto pede plural (“O diretor e o gerente assinaram”); posposto, pode concordar com o mais próximo ou ir ao plural (“Assinou o diretor e o gerente” / “Assinaram...”). Com “ou”, se há exclusão, singular (“João ou Maria será o relator”); se há equivalência ou soma, plural. Com “nem... nem”, plural em regra. Pronomes de tratamento pedem 3ª pessoa (“Vossa Excelência determinou”). “A gente” pede 3ª do singular (“a gente vai”), embora signifique nós.\n\nVerbos impessoais ficam na 3ª do singular: haver (existir/tempo), fazer (tempo), ser em horas/datas com concordância própria (“É uma hora”, “São duas horas”, “É meio-dia e meia”), e verbos de fenômeno natural. E atenção ao “se”: passiva sintética concorda com o sujeito paciente (“Vendem-se casas”); indeterminação fica no singular (“Precisa-se de técnicos”).`,
        keyPoints: [
          'Verbo concorda com o núcleo do sujeito, mesmo posposto ou distante.',
          'Havia muitos (impessoal) × existiam muitos (concorda). A maioria dos X aprovou/aprovaram: ambas aceitas.',
          'Vossa Excelência + 3ª pessoa; a gente + 3ª do singular.',
        ],
      },
      {
        heading: '2. Concordância nominal: adjetivo, particípio e expressões fixas',
        body: `Adjetivo concorda com o substantivo em gênero e número; posposto a dois substantivos, pode ir ao plural masculino (“relatório e ata aprovados”) ou concordar com o mais próximo (“relatório e ata aprovada”) quando a referência é só ao último — a FGV cobra a leitura do sentido. Anteposto, concorda com o mais próximo (“aprovado o relatório e a ata” em construção reduzida é caso à parte; no uso comum, “excelente relatório e ata” mantém o adjetivo no singular masculino concordando com relatório).\n\nExpressões que geram questão: “é proibido/é necessário/é bom” sem artigo ficam invariáveis (“É proibido entrada de animais”; “É necessário paciência”), mas com artigo concordam (“É proibida a entrada”; “É necessária a paciência”). “Anexo/incluso” concordam com o nome (“Seguem anexas as planilhas”; “anexo” como advérbio em “em anexo” é invariável). “Mesmo/próprio” concordam (“Ela mesma confirmou”); “só” pode ser adjetivo (“ela estava só” = sozinha) ou advérbio invariável (“só ela confirmou” = somente). “Bastante” é adjetivo quando acompanha substantivo (“bastantes candidatos”) e advérbio invariável quando modifica verbo/adjetivo (“estudou bastante”). “Meio” é advérbio invariável (“meio cansada”) e adjetivo variável (“meia laranja”, “meio-dia e meia”).\n\nParticípio na passiva concorda com o sujeito (“As propostas foram analisadas”). E numerais: “um milhão de reais foi liberado” (concorda com milhão) é o uso recomendado, embora a concordância com o complemento apareça; em prova, prefira a concordância com o núcleo.`,
        keyPoints: [
          'É proibido entrada (sem artigo, invariável) × é proibida a entrada (com artigo, concorda).',
          'Seguem anexas as planilhas; em anexo é invariável. Bastantes candidatos × estudou bastante.',
          'Meio cansada (advérbio) × meia laranja (adjetivo).',
        ],
      },
      {
        heading: '3. Regência verbal: o verbo manda na preposição',
        body: `Regência (item 5.6) é a relação de dependência entre verbo/nome e seu complemento, marcada ou não por preposição. A FGV cobra os verbos cuja regência muda o sentido. Assistir: presenciar é transitivo indireto (“assistiu à reunião”); ajudar é direto (“assistiu o paciente”); caber é indireto (“assiste-lhe o direito”). Aspirar: desejar é indireto (“aspira ao cargo”); respirar é direto (“aspirou o ar”). Visar: mirar/objetivar é indireto (“visa ao lucro” — na norma tradicional cobrada); pôr visto é direto (“visou o cheque”). Querer: desejar é direto (“quero o cargo”); estimar é indireto (“quero bem aos colegas”).\n\nOutros clássicos: preferir é direto + indireto com “a”, sem “mais/muito/do que” (“Prefiro café a chá”, nunca “prefiro mais café do que chá” na norma culta); obedecer/desobedecer são indiretos (“obedeceu às normas”); chegar/ir pedem “a”, não “em” (“chegou à agência”, “foi ao banco”); namorar é direto (“namora a colega”); implicar no sentido de acarretar é direto (“A medida implica redução de custos”, sem “em”); informar alguém de algo / informar algo a alguém (duas construções); pagar/perdoar: coisa é objeto direto, pessoa é indireto (“pagou a dívida”, “pagou ao credor”, “perdoou o erro”, “perdoou ao amigo”).\n\nPronomes relativos herdam a preposição do verbo: “o cargo a que aspira”, “a reunião a que assistiu”, “o documento de que preciso”. Omitir a preposição antes do relativo é erro plantado frequente em reescrita.`,
        keyPoints: [
          'Assistir à reunião (presenciar); aspirar ao cargo (desejar); visar ao lucro (objetivar).',
          'Preferir X a Y, sem mais/do que. Chegar/ir a, não em. Implicar redução, sem em.',
          'Relativo carrega a preposição: o cargo a que aspira; o documento de que preciso.',
        ],
        codeBlock:
          'Verbo      | Sentido        | Regência e exemplo\n-----------+----------------+----------------------------------\nassistir   | presenciar     | indireto: assistiu à reunião\naspirar    | desejar        | indireto: aspira ao cargo\nvisar      | objetivar      | indireto: visa ao lucro\npreferir   | dar preferência| direto + a: prefiro café a chá\nobedecer   | cumprir        | indireto: obedeceu às normas\nimplicar   | acarretar      | direto: implica redução',
      },
      {
        heading: '4. Regência nominal e crase: onde a preposição encontra o artigo',
        body: `Regência nominal: nomes e adjetivos também exigem preposição específica — apto a/para, capaz de, favorável a, contrário a, diferente de, semelhante a, próximo de/a, longe de, necessidade de, respeito a/por, acesso a, obediência a. A questão típica troca a preposição (“favorável com a proposta” é erro; o correto é “favorável à proposta”).\n\nCrase (item 5.7) é a fusão da preposição “a” com o artigo feminino “a(s)” ou com o “a” inicial de pronomes demonstrativos (àquele, àquela, àquilo). Só há crase se houver, ao mesmo tempo, preposição exigida por verbo/nome e artigo feminino determinado. Teste da troca: substitua o termo feminino por um masculino equivalente; se surgir “ao”, há crase (“Vou à agência” → “Vou ao banco”: crase; “Vou a Brasília” → “Vou a São Paulo” sem artigo: sem crase, salvo se especificada: “Vou à Brasília dos ministérios”).\n\nCasos obrigatórios: antes de palavra feminina determinada com preposição exigida (“assistiu à reunião”, “chegou às 8h” — hora determinada leva crase); locuções adverbiais, prepositivas e conjuntivas femininas (“à noite”, “às vezes”, “à medida que”, “à custa de”, “à procura de”); “à moda de” mesmo com a palavra moda oculta (“bife à milanesa”). Casos proibidos: antes de palavra masculina, verbo, pronome pessoal e de tratamento (exceto senhora/senhorita/dona), artigo indefinido e palavra feminina indeterminada ou no plural sem artigo (“Vou a reuniões”, mas “Vou às reuniões de segunda”). Facultativa: antes de nome próprio feminino (“Entreguei à/a Maria” — depende de usar ou não artigo com o nome) e depois de “até” (“até à/a agência”). “A distância” sem especificação não leva crase (“ensino a distância”); especificada, leva (“a 200 metros de distância” não; “à distância de 200 metros”, sim).`,
        keyPoints: [
          'Crase = preposição a + artigo a(s). Teste: trocou por masculino e deu “ao”? Há crase.',
          'Obrigatória: à noite, às 8h, à medida que, bife à milanesa.',
          'Proibida: antes de masculino, verbo, pronome pessoal e plural sem artigo (a reuniões).',
        ],
      },
      {
        heading: '5. Colocação pronominal: próclise, ênclise e mesóclise',
        body: `Colocação dos pronomes átonos (item 5.8): próclise é o pronome antes do verbo (“Não me disse”); ênclise, depois, ligado por hífen (“Disse-me”); mesóclise, no meio do futuro (“Dir-me-á”, “Dir-me-ia”). A norma culta brasileira prefere a ênclise no início de frase afirmativa sem atrator (“Entregou-me o relatório”), mas a FGV cobra sobretudo os atratores de próclise.\n\nAtraem o pronome para antes do verbo: palavra negativa (não, nunca, jamais, ninguém: “Nunca se soube”); advérbio (já, sempre, também, aqui: “Já me entregaram” — se não houver pausa); pronome relativo, interrogativo, demonstrativo e indefinido (que, quem, isso, tudo: “O documento que me entregaram”; “Quem te chamou?”); conjunção subordinativa (quando, se, embora, porque: “Quando se soube do resultado...”); preposição “em” com gerúndio (“Em se tratando de prazos...”). Sem atrator e com verbo no início da oração, ênclise: não se inicia frase com pronome átono na norma escrita formal (“Me entregaram” é coloquial).\n\nMesóclise só com futuro do presente ou do pretérito sem atrator: “Entregar-lhe-ei amanhã”, “Dir-se-ia que...”. Com atrator, próclise: “Não lhe entregarei”. Com locução verbal, o pronome pode ir antes do auxiliar com atrator, entre auxiliar e principal (com hífen ou não conforme a forma) ou depois do principal: “Não me tinha entregado”, “Tinha-me entregado”, “Tinha entregado-me” (esta última menos usual). Com particípio, nunca ênclise direta: não se diz “tinha entregado-me” como forma preferencial nem “entregado-me” isolado; o pronome acompanha o auxiliar.`,
        keyPoints: [
          'Atratores de próclise: negação, advérbio, relativo/interrogativo, conjunção subordinativa.',
          'Início de frase formal sem atrator: ênclise (Entregou-me...), nunca pronome solto.',
          'Mesóclise só no futuro sem atrator: entregar-lhe-ei; com negação, não lhe entregarei.',
        ],
      },
      {
        heading: '6. Como a FGV combina os quatro assuntos numa questão só',
        body: `Concordância, regência, crase e colocação raramente vêm isoladas: a questão de reescrita planta um erro de cada tipo nas alternativas, e só uma sobrevive. O procedimento seguro é uma varredura em quatro perguntas, sempre na mesma ordem: (1) o verbo concorda com o núcleo do sujeito? (2) a preposição é a exigida pelo verbo/nome — e está presente antes do relativo? (3) há crase onde preposição e artigo se encontram, e só ali? (4) o pronome átono está atraído ou repelido corretamente?\n\nExemplo de varredura: “Os técnicos que assistiram a reunião entregaram-lhe o relatório à diretora.” Erro 1: assistir presenciar pede “à reunião” (regência + crase). A concordância está certa (técnicos entregaram). A colocação “entregaram-lhe” está correta sem atrator. Corrigida: “Os técnicos que assistiram à reunião entregaram-lhe o relatório à diretora” — note o segundo “à”, de entregar algo a alguém com artigo feminino determinado.\n\nTreine com frases do seu dia a dia de estudo e de trabalho: reescreva avisos, e-mails e relatórios aplicando a varredura. A FGV usa contextos administrativos e econômicos justamente porque o candidato ao BCB convive com eles; dominar a norma nesses contextos é dominar a questão.`,
        keyPoints: [
          'Varredura fixa: concordância → regência → crase → colocação pronominal.',
          'Um erro de cada tipo por alternativa: só sobrevive quem passa nos quatro testes.',
          'Assistiram à reunião (regência+crase) e entregaram-lhe (ênclise sem atrator).',
        ],
      },
    ],
    glossary: [
      { term: 'Regência', definition: 'Dependência entre verbo/nome e seu complemento, com ou sem preposição exigida.' },
      { term: 'Crase', definition: 'Fusão da preposição “a” com o artigo feminino “a(s)”, marcada com acento grave.' },
      { term: 'Próclise / ênclise / mesóclise', definition: 'Pronome átono antes do verbo, depois dele (com hífen) ou no meio do futuro.' },
      { term: 'Atrator de próclise', definition: 'Palavra que puxa o pronome para antes do verbo: negação, advérbio, relativo, conjunção subordinativa.' },
      { term: 'Verbo impessoal', definition: 'Verbo sem sujeito, na 3ª pessoa do singular: haver (existir), fazer (tempo), chover.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: quatro testes numa frase',
      scenario:
        'Assinale a frase correta: (A) “Haviam muitos candidatos que aspiraram o cargo e assistiram a reunião.” (B) “Havia muitos candidatos que aspiraram ao cargo e assistiram à reunião.” (C) “Havia muitos candidatos que aspiraram ao cargo e assistiram a reunião.” (D) “Existia muitos candidatos que aspiraram ao cargo e assistiram à reunião.”',
      resolution:
        'Passo 1 (concordância): haver existencial é impessoal — “havia muitos”, o que elimina (A); existir concorda — “existiam muitos”, o que elimina (D). Passo 2 (regência): aspirar desejar pede “ao cargo”; assistir presenciar pede “à reunião”. Passo 3 (crase): a preposição de assistir funde-se com o artigo de “a reunião”, gerando “à”. (C) falha na crase/regência de assistir. Sobra (B). Gabarito: B.',
    },
    trap: 'A FGV esconde o erro de concordância atrás de sujeito longo ou posposto e o erro de crase atrás de verbo de regência indireta (assistir, obedecer, chegar). Quem lê “pelo som” aceita “assistiu a reunião” e “haviam vagas”; quem aplica a varredura — núcleo do sujeito, preposição exigida, artigo feminino — enxerga os dois erros em segundos.',
    activities: [
      {
        id: 'bcb-pt4-a1',
        type: 'quiz',
        prompt: 'Assinale a frase com concordância verbal correta:',
        options: [
          'Haviam dois relatórios sobre a mesa do diretor.',
          'Fazem três meses que o edital foi publicado.',
          'Havia dois relatórios sobre a mesa do diretor.',
          'Existia dois relatórios sobre a mesa do diretor.',
        ],
        correctIndex: 2,
        feedback:
          'Haver no sentido de existir é impessoal e fica na 3ª do singular: “havia dois relatórios”. Fazer indicando tempo também é impessoal (“faz três meses”), e existir concorda com o sujeito (“existiam dois relatórios”).',
      },
      {
        id: 'bcb-pt4-a2',
        type: 'quiz',
        prompt: 'Assinale a frase com regência correta segundo a norma culta:',
        options: [
          'Prefiro o atendimento presencial do que o digital.',
          'Prefiro o atendimento presencial que o digital.',
          'Prefiro mais o atendimento presencial que o digital.',
          'Prefiro o atendimento presencial ao digital.',
        ],
        correctIndex: 3,
        feedback:
          'Preferir constrói-se com objeto direto + complemento com a preposição “a”: prefiro X a Y. A norma culta rejeita “preferir... do que”, “mais... que” e a simples justaposição, porque a ideia de comparação já está no verbo.',
      },
      {
        id: 'bcb-pt4-a3',
        type: 'caso_pratico',
        prompt: 'Um aviso diz: “O atendimento será das 9h as 17h, de segunda a sexta.” Quanto à crase, a forma correta é:',
        options: [
          '“das 9h às 17h, de segunda à sexta”, com crase nos dois casos.',
          '“das 9h as 17h, de segunda à sexta”, com crase só antes de sexta.',
          '“das 9h às 17h, de segunda a sexta”, com crase só antes da hora determinada.',
          'sem crase em nenhum dos dois casos.',
        ],
        correctIndex: 2,
        feedback:
          'Hora determinada leva crase quando há preposição: “das 9h às 17h”. Já “de segunda a sexta” não tem artigo antes de sexta (é só a preposição ligando os dias), portanto não há fusão nem acento grave.',
      },
      {
        id: 'bcb-pt4-a4',
        type: 'quiz',
        prompt: 'Assinale a frase com colocação pronominal correta na norma escrita formal:',
        options: [
          'Me entregaram o relatório ontem à tarde.',
          'Não entregaram-me o relatório ontem à tarde.',
          'Entregaram-me o relatório ontem à tarde.',
          'Ontem à tarde, me entregaram o relatório, sem pausa.',
        ],
        correctIndex: 2,
        feedback:
          'Sem palavra atratora e com verbo no início da oração, usa-se ênclise: “Entregaram-me”. A negação atrai o pronome (“Não me entregaram”), e iniciar frase formal com pronome átono solto é uso coloquial, rejeitado na norma cobrada.',
      },
    ],
  },

  // ------------------------------------------------------------------ pt-5
  'pt-5': {
    readTimeMin: 20,
    sections: [
      {
        heading: '1. Reescrita: o que pode mudar e o que não pode',
        body: `O item 6 do edital — reescrita de frases e parágrafos — é o coração da prova de português da FGV. Reescrever mantendo o sentido permite mudar estrutura, voz, ordem dos termos e palavras equivalentes; não permite mudar informação, relação lógica, grau de certeza, referência nem ênfase essencial. A alternativa errada sempre altera um desses cinco elementos, de forma sutil: troca “pode” por “vai”, “embora” por “porque”, “alguns” por “todos”, o sujeito pelo objeto, ou acrescenta uma causa que o original não tinha.\n\nMétodo de conferência em cinco perguntas: (1) quem faz o quê continua o mesmo? (2) a relação lógica (causa, oposição, condição, conclusão) é a mesma? (3) o grau de certeza e os quantificadores (alguns, muitos, todos, nenhum) se mantiveram? (4) o tempo e o modo verbais preservam o valor original? (5) nada foi acrescentado nem suprimido de relevante? Se uma resposta for “não”, a alternativa está errada, por mais bem escrita que esteja.\n\nA FGV também cobra o inverso: reescrita que altera o sentido, ou que corrige um erro do original mantendo o sentido. Leia o comando com atenção redobrada: “mantém o sentido e a correção gramatical”, “altera o sentido original”, “está gramaticalmente correta, mas muda o sentido” são operações diferentes com gabaritos diferentes.`,
        keyPoints: [
          'Pode mudar forma; não pode mudar informação, lógica, certeza, referência nem quantificadores.',
          'Confira: agente/ação, relação lógica, modalizadores, tempo/modo, acréscimos/omissões.',
          'O comando decide: manter sentido, alterar sentido ou só corrigir a gramática são tarefas distintas.',
        ],
      },
      {
        heading: '2. Significação das palavras: denotação, conotação e polissemia',
        body: `O item 6.1 pede significação das palavras. Denotação é o sentido literal, de dicionário; conotação é o sentido figurado, carregado de valor (“coração de pedra”, “inflação galopante”, “mercado nervoso”). Polissemia é a multiplicidade de sentidos de uma palavra conforme o contexto: “banco” é instituição financeira, assento ou conjunto de dados; “taxa” é tributo ou índice percentual; “capital” é cidade-sede, dinheiro ou letra maiúscula. A questão típica pergunta o sentido da palavra naquele trecho — e o distrator é outro sentido legítimo da palavra, mas não o do contexto.\n\nHomônimos têm mesma forma e sentidos distintos (manga fruta/parte da roupa; são verbo/adiantado “são e salvo”); parônimos têm forma parecida e sentidos diferentes (eminente = elevado × iminente = prestes a ocorrer; ratificar = confirmar × retificar = corrigir; descrição × discrição; flagrante × fragrante; comprimento × cumprimento). Sinônimos perfeitos quase não existem: “casa”, “lar” e “residência” diferem em registro e conotação, e a substituição em reescrita precisa respeitar esse matiz. Antônimos também dependem de contexto: o oposto de “taxa alta” é “taxa baixa”, não “taxa curta”.\n\nCampos semânticos e colocações importam: diz-se “cometer um erro”, “tomar uma decisão”, “prestar um serviço”, “sofrer um prejuízo”. Trocar o verbo por sinônimo inadequado à colocação (“fazer uma decisão”, calque do inglês) é erro de significação que a FGV planta em alternativas de substituição.`,
        keyPoints: [
          'Sentido é contextual: o distrator é outro sentido real da palavra, fora daquele trecho.',
          'Parônimos clássicos: eminente/iminente, ratificar/retificar, descrição/discrição.',
          'Sinônimo não é intercambiável sem custo: registro, conotação e colocação contam.',
        ],
      },
      {
        heading: '3. Substituição de palavras e trechos sem quebrar a frase',
        body: `O item 6.2 cobra substituir palavra ou trecho mantendo sentido e correção. Ao trocar, confira três encaixes: semântico (o substituto significa o mesmo naquele contexto?), sintático (a regência e a concordância continuam válidas?) e de registro (o nível de formalidade se mantém?). Exemplo: “Ele assistiu à reunião” — substituir assistir por presenciar mantém sentido e regência indireta (“presenciou a reunião” na verdade muda a regência: presenciar é direto, logo a crase some). Quem só troca a palavra e mantém o resto cria erro gramatical.\n\nSubstituições frequentes na FGV: conectores equivalentes (contudo = todavia = entretanto; embora = ainda que = mesmo que, com ajuste de modo verbal; porque = já que = uma vez que; portanto = logo = por conseguinte); pronomes por referentes e vice-versa; voz ativa por passiva e o contrário; oração reduzida por desenvolvida; discurso direto por indireto, com ajuste de pessoa, tempo e advérbios (“Ele disse: ‘Entrego amanhã’” → “Ele disse que entregaria no dia seguinte”).\n\nNo discurso indireto, os ajustes são sistemáticos: presente vira pretérito imperfeito ou futuro do pretérito conforme o verbo de dizer; “hoje” vira “naquele dia”; “aqui” vira “ali/lá”; “este” vira “aquele”; imperativo vira subjuntivo ou infinitivo (“Ele pediu: ‘Fique’” → “Ele pediu que ficasse / para ficar”). A alternativa errada mantém um advérbio ou tempo do discurso direto.`,
        keyPoints: [
          'Trocar palavra exige conferir sentido, regência/concordância e registro.',
          'Presenciar é direto; assistir (presenciar) é indireto: a crase some na substituição.',
          'Discurso indireto ajusta pessoa, tempo e advérbios: amanhã → no dia seguinte.',
        ],
      },
      {
        heading: '4. Reorganização da estrutura: ordem, voz e ênfase',
        body: `O item 6.3 pede reorganizar orações e períodos. A ordem direta do português é sujeito–verbo–complementos–adjuntos; deslocar termos gera ênfase e exige pontuação adequada: “Ontem, o comitê manteve a taxa” (adjunto anteposto, vírgula) × “O comitê manteve a taxa ontem”. Antepor o objeto (“A taxa, o comitê a manteve”) topicaliza e pede pronome de retomada; sem ele, a frase fica defeituosa na norma culta.\n\nTransformações estruturais cobradas: ativa ↔ passiva (mantendo tempo/modo e, se o agente importa, explicitando-o); coordenação ↔ subordinação (“Ele estudou muito, mas não passou” → “Embora tenha estudado muito, não passou” — a oposição vira concessão, sentido preservado com ajuste verbal); período simples ↔ composto (“Com o aumento da taxa, o crédito encareceu” → “Como a taxa aumentou, o crédito encareceu”); oração adjetiva ↔ adjunto adnominal (“relatório que foi aprovado ontem” → “relatório aprovado ontem”).\n\nÊnfase também é sentido: “Foi o comitê que manteve a taxa” (clivada, destaca o agente) não equivale perfeitamente a “O comitê manteve a taxa” quando a questão pergunta pelo efeito de destaque. E a ordem dos adjetivos muda o valor: “grande homem” (importante) × “homem grande” (alto); “velho amigo” (de longa data) × “amigo velho” (idoso); “certa resposta” (alguma) × “resposta certa” (correta).`,
        keyPoints: [
          'Deslocar termo gera ênfase e pede pontuação; objeto anteposto pede pronome de retomada.',
          'Ativa↔passiva e coordenação↔subordinação preservam sentido com ajuste de forma.',
          'Adjetivo anteposto muda valor: grande homem ≠ homem grande; certa resposta ≠ resposta certa.',
        ],
      },
      {
        heading: '5. Formalidade: reescrever para outro gênero e outro registro',
        body: `O item 6.4 pede reescrita em diferentes gêneros e níveis de formalidade. Registro formal (documento oficial, relatório, e-mail institucional) exige norma culta, terceira pessoa ou tratamento adequado, vocabulário preciso, sem gírias, sem contrações coloquiais (“pra”, “tá”, “né”), sem primeira pessoa afetiva. Registro informal (conversa, mensagem a amigo, crônica leve) admite coloquialidade, elipses e marcas de oralidade. A questão típica apresenta um trecho coloquial e pede a versão adequada a um documento oficial — ou o contrário, pede a versão que mantém o tom informal de uma crônica.\n\nTransformar registro não é só trocar palavras difíceis: é ajustar pessoa verbal, pronomes de tratamento (você → Vossa Senhoria em ofício, conforme o destinatário), tempos verbais, conectores e estrutura. “A gente vai mandar o relatório pra vocês amanhã, tá?” vira, em ofício: “Encaminharemos o relatório a Vossa Senhoria amanhã.” Note que “a gente vai” (singular) vira “encaminharemos” (nós), e o “tá?” desaparece porque não tem função no registro formal.\n\nTambém se cobra adequação ao gênero: transformar notícia em editorial acrescenta juízo de valor; transformar relato em ata exige impessoalidade, passado e registro de decisões; transformar instrução em norma usa infinitivo ou imperativo formal. Quem só “enfeita” o texto sem mudar a função comunicativa erra a questão.`,
        keyPoints: [
          'Formal: norma culta, tratamento adequado, sem gíria nem contração coloquial.',
          'Mudar registro ajusta pessoa, tratamento, conectores e estrutura — não só vocabulário.',
          'Mudar de gênero muda a função: notícia informa, editorial opina, ata registra decisões.',
        ],
        codeBlock:
          'Coloquial: “A gente vai mandar o relatório pra vocês amanhã, tá?”\nFormal:    “Encaminharemos o relatório a Vossa Senhoria amanhã.”\nAjustes:   a gente vai → encaminharemos | pra vocês → a Vossa Senhoria\n           tá? → (eliminado: marca de oralidade sem função formal)',
      },
      {
        heading: '6. Ambiguidade, paralelismo e clareza na reescrita',
        body: `Boa reescrita elimina ambiguidade. Fontes clássicas: pronome com dois referentes possíveis (“O diretor disse ao gerente que ele seria promovido” — quem?); adjunto mal posicionado (“Vendo-se casa com quintal para crianças”); possessivo ambíguo (“Ele pegou seu relatório” — dele ou do outro?). A FGV apresenta a frase ambígua e pede a reescrita que a desfaz, ou apresenta reescritas e pede a que mantém a ambiguidade original.\n\nParalelismo é a simetria de estruturas coordenadas: “Ele gosta de ler, de escrever e de debater” (paralelo) × “Ele gosta de ler, escrever e de debates” (quebrado). Em enumerações e correlações (não só... mas também; tanto... quanto; seja... seja), os termos devem ter a mesma forma gramatical: “Não só estudou teoria, mas também resolveu questões” (verbo + verbo). Quebrar o paralelismo é erro de reescrita frequente em alternativas longas.\n\nClareza também é economia: eliminar redundâncias (“subir para cima”, “elo de ligação”, “há dois anos atrás” — há já indica passado, atrás é redundante), preferir voz ativa quando o agente importa, e manter o sujeito explícito quando a troca de referente pode confundir. Na dúvida entre duas reescritas corretas, a FGV premia a mais clara, paralela e fiel ao original.`,
        keyPoints: [
          'Ambiguidade típica: pronome com dois referentes, adjunto mal posicionado, possessivo vago.',
          'Paralelismo: termos coordenados com a mesma forma (de ler, de escrever e de debater).',
          'Redundância a eliminar: subir para cima, há dois anos atrás, elo de ligação.',
        ],
      },
    ],
    glossary: [
      { term: 'Denotação × conotação', definition: 'Sentido literal da palavra × sentido figurado, valorativo, dependente do contexto.' },
      { term: 'Polissemia', definition: 'Multiplicidade de sentidos de uma mesma palavra conforme o contexto (banco, taxa, capital).' },
      { term: 'Parônimos', definition: 'Palavras de forma parecida e sentidos diferentes: eminente/iminente, ratificar/retificar.' },
      { term: 'Paralelismo', definition: 'Simetria gramatical entre termos coordenados ou correlacionados.' },
      { term: 'Registro', definition: 'Nível de formalidade da linguagem, adequado ao gênero, ao público e à situação.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: reescrita que mantém o sentido',
      scenario:
        '“Embora tenha estudado bastante, ele não foi aprovado.” Mantém o sentido: (A) “Ele não foi aprovado porque estudou bastante.” (B) “Apesar de ter estudado bastante, ele não foi aprovado.” (C) “Se tivesse estudado bastante, ele seria aprovado.” (D) “Ele estudou bastante, portanto não foi aprovado.”',
      resolution:
        'Passo 1: “embora” é concessão — o estudo não impediu a reprovação. Passo 2: (A) transforma concessão em causa absurda; (D) transforma em consequência. Passo 3: (C) cria hipótese contrária ao fato (ele estudou, de fato) e muda o sentido. Passo 4: (B) usa “apesar de + infinitivo composto” (ter estudado), equivalente concessivo, preservando fato, lógica e tempos. Gabarito: B.',
    },
    trap: 'A FGV faz a alternativa errada ser a mais “bem escrita” e fluente, mas com um modalizador trocado (“pode” → “deve”), um quantificador ampliado (“alguns” → “os”) ou a relação lógica invertida. Fluência não é fidelidade: confira os cinco elementos (agente, lógica, certeza, tempo, acréscimos) antes de se deixar levar pela frase bonita.',
    activities: [
      {
        id: 'bcb-pt5-a1',
        type: 'quiz',
        prompt: '“O relatório foi entregue pelo técnico ontem.” Mantém o sentido e a correção:',
        options: [
          '“O técnico entregou o relatório ontem.”',
          '“O técnico entregará o relatório ontem.”',
          '“O relatório entregou o técnico ontem.”',
          '“O técnico foi entregue pelo relatório ontem.”',
        ],
        correctIndex: 0,
        feedback:
          'Passiva analítica no pretérito perfeito (foi entregue) corresponde à ativa no mesmo tempo: “entregou”, com o agente da passiva virando sujeito. Trocar o tempo (entregará) ou inverter agente e paciente altera a informação.',
      },
      {
        id: 'bcb-pt5-a2',
        type: 'quiz',
        prompt: 'Na frase “A medida terá efeito iminente sobre os preços”, a palavra “iminente” significa:',
        options: [
          'prestes a ocorrer, muito próximo.',
          'elevado, de grande importância.',
          'impossível de ser evitado.',
          'já ocorrido e consolidado.',
        ],
        correctIndex: 0,
        feedback:
          'Iminente é o que está prestes a acontecer; eminente é elevado, ilustre. São parônimos clássicos da FGV. “Inevitável” seria outro sentido, e o efeito ainda não ocorreu, logo não está consolidado.',
      },
      {
        id: 'bcb-pt5-a3',
        type: 'caso_pratico',
        prompt: 'Ele disse: “Entrego o relatório amanhã.” No discurso indireto, a forma correta é:',
        options: [
          'Ele disse que entrega o relatório amanhã.',
          'Ele disse que entregaria o relatório amanhã mesmo.',
          'Ele disse que entregou o relatório amanhã.',
          'Ele disse que entregaria o relatório no dia seguinte.',
        ],
        correctIndex: 3,
        feedback:
          'No discurso indireto com verbo de dizer no passado, o presente/futuro vira futuro do pretérito (entregaria) e o advérbio se desloca: amanhã passa a “no dia seguinte”. Manter “amanhã” ou o tempo original é o erro plantado.',
      },
      {
        id: 'bcb-pt5-a4',
        type: 'quiz',
        prompt: 'Assinale a reescrita formal adequada de “A gente precisa fechar esse negócio logo, né?” para um e-mail institucional:',
        options: [
          '“Precisamos concluir esta negociação em breve.”',
          '“A gente precisa fechar esse negócio logo, não é?”',
          '“Nós precisamos fechar esse negócio logo, né?”',
          '“Precisa-se fechar esse negócio logo, tá?”',
        ],
        correctIndex: 0,
        feedback:
          'O registro formal elimina marcas de oralidade (né, tá), troca “a gente” por “nós” com concordância plena e substitui o coloquial “fechar esse negócio” por vocabulário preciso (“concluir esta negociação”), mantendo a urgência com “em breve”.',
      },
    ],
  },

  // ----------------------------------------------------------------- rlm-1
  'rlm-1': {
    readTimeMin: 22,
    sections: [
      {
        heading: '1. Proposições: o que pode ser verdadeiro ou falso',
        body: `Proposição é uma sentença declarativa que admite um, e só um, valor lógico: verdadeiro (V) ou falso (F). “O Banco Central fica em Brasília” é proposição; “Feche a porta!”, “Que horas são?” e “x + 2 = 5” (sentença aberta, depende de x) não são proposições até que o valor de x seja fixado. Proposições simples (atômicas) não contêm conectivo: p, q, r. Proposições compostas (moleculares) ligam simples por conectivos: negação (~p ou ¬p), conjunção (p ∧ q, “e”), disjunção inclusiva (p ∨ q, “ou”), disjunção exclusiva (p ⊻ q, “ou... ou”), condicional (p → q, “se... então”) e bicondicional (p ↔ q, “se, e somente se”).\n\nTraduzir português para símbolos é metade da questão. “Nem p nem q” é ~(p ∨ q), equivalente a ~p ∧ ~q. “p, mas q” é conjunção, apesar do tom adversativo. “p somente se q” é p → q (q é condição necessária de p); “p se q” é q → p; “p se, e somente se, q” é p ↔ q. “A menos que q, p” equivale a ~q → p, ou seja, p ∨ q.\n\nCom n proposições simples distintas, a tabela-verdade tem 2^n linhas: 2 proposições, 4 linhas; 3 proposições, 8 linhas; 4 proposições, 16 linhas. Saber disso permite conferir se a tabela montada está completa antes de julgar tautologia, contradição ou contingência.`,
        keyPoints: [
          'Proposição é declarativa com valor V ou F; pergunta, ordem e sentença aberta não são.',
          '“p somente se q” = p → q; “p se q” = q → p; “nem p nem q” = ~p ∧ ~q.',
          'Tabela com n simples tem 2^n linhas.',
        ],
      },
      {
        heading: '2. Tabelas-verdade dos conectivos, sem decorar no escuro',
        body: `Conjunção p ∧ q só é verdadeira quando ambas são verdadeiras. Disjunção inclusiva p ∨ q só é falsa quando ambas são falsas — basta uma verdadeira. Disjunção exclusiva é verdadeira quando os valores diferem. Negação inverte o valor. Bicondicional p ↔ q é verdadeiro quando os valores são iguais (ambos V ou ambos F) e falso quando diferem — é a “igualdade” de valores lógicos.\n\nO condicional p → q é o conectivo que mais reprova: ele só é falso no caso V → F (antecedente verdadeiro e consequente falso). Nos demais casos é verdadeiro, inclusive F → V e F → F. A leitura correta é promessa: “se chover, levo guarda-chuva” só é quebrada se chover e eu não levar; se não chover, a promessa não foi testada, logo não foi quebrada. p é condição suficiente para q; q é condição necessária para p.\n\nMonte a tabela por colunas intermediárias: primeiro as simples, depois as negações e parênteses internos, por fim o conectivo principal. Julgar a proposição composta “de cabeça” sem colunas é a origem da maioria dos erros em questões com três proposições.`,
        keyPoints: [
          'p ∧ q: só VV dá V. p ∨ q: só FF dá F. p ↔ q: valores iguais dão V.',
          'p → q só é falso em V → F. Antecedente é condição suficiente; consequente, necessária.',
          'Monte colunas intermediárias; não julgue composto de três simples de cabeça.',
        ],
        codeBlock:
          'p | q | ~p | p∧q | p∨q | p→q | p↔q | p⊻q\n--+---+----+-----+-----+-----+-----+----\nV | V | F  |  V  |  V  |  V  |  V  |  F\nV | F | F  |  F  |  V  |  F  |  F  |  V\nF | V | V  |  F  |  V  |  V  |  F  |  V\nF | F | V  |  F  |  F  |  V  |  V  |  F',
      },
      {
        heading: '3. Tautologia, contradição e contingência',
        body: `Uma proposição composta é tautologia quando é verdadeira em todas as linhas da tabela (ex.: p ∨ ~p, “chove ou não chove”; p → p; ~(p ∧ ~p)). É contradição quando é falsa em todas as linhas (p ∧ ~p; p ↔ ~p). É contingência (ou proposição contingente/indeterminada) quando assume V em algumas linhas e F em outras — é o caso da imensa maioria das proposições compostas, como p → q ou p ∧ q.\n\nA FGV cobra de dois modos: dar a proposição e pedir a classificação, ou dar alternativas e pedir “assinale a tautologia”. O método seguro é montar a tabela completa ou procurar a linha que falsifica: para provar que não é tautologia, basta exibir uma atribuição de valores que a torne falsa. Por exemplo, (p → q) → (q → p) não é tautologia: com p = F e q = V, p → q é V, q → p é F, logo V → F é F.\n\nEquivalência lógica é a ponte: p e q são equivalentes quando p ↔ q é tautologia, isto é, têm a mesma coluna na tabela. Negação de tautologia é contradição e vice-versa. E atenção: “contingência” não significa “não sei”; significa que o valor depende dos valores das simples.`,
        keyPoints: [
          'Tautologia: sempre V. Contradição: sempre F. Contingência: mistura V e F.',
          'Para refutar tautologia, exiba uma linha falsa.',
          'Equivalentes têm a mesma coluna; p ↔ q tautológica.',
        ],
      },
      {
        heading: '4. Equivalências que resolvem a prova: contrapositiva e implicação material',
        body: `Duas equivalências do condicional valem ouro. Contrapositiva: p → q ≡ ~q → ~p (“se chove, levo guarda-chuva” ≡ “se não levo guarda-chuva, não choveu” — cuidado com os tempos verbais na tradução, o valor lógico é o mesmo). Implicação material: p → q ≡ ~p ∨ q (“se chove, levo” ≡ “não chove ou levo”). Dela decorre a negação do condicional, vista na próxima seção.\n\nNão confunda contrapositiva com recíproca (q → p) nem com contrária (~p → ~q): recíproca e contrária são equivalentes entre si, mas não ao condicional original. “Se é técnico do BCB, então é servidor público” não implica “se é servidor público, então é técnico do BCB” (recíproca falsa em geral) nem “se não é técnico do BCB, então não é servidor público” (contrária). A FGV planta recíproca e contrária como se fossem equivalentes — é a pegadinha número um do tópico.\n\nOutras equivalências úteis: dupla negação ~~p ≡ p; comutatividade p ∧ q ≡ q ∧ p e p ∨ q ≡ q ∨ p; distributividade p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r); absorção p ∧ (p ∨ q) ≡ p; bicondicional p ↔ q ≡ (p → q) ∧ (q → p). E a equivalência da disjunção exclusiva: p ⊻ q ≡ (p ∨ q) ∧ ~(p ∧ q).`,
        keyPoints: [
          'p → q ≡ ~q → ~p (contrapositiva) ≡ ~p ∨ q (implicação material).',
          'Recíproca (q → p) e contrária (~p → ~q) NÃO equivalem ao original.',
          'p ↔ q ≡ (p → q) ∧ (q → p).',
        ],
        codeBlock:
          'Original:      Se é técnico do BCB, então é servidor público.  (p → q)\nContrapositiva: Se não é servidor público, então não é técnico. (~q → ~p) ✓\nRecíproca:     Se é servidor público, então é técnico do BCB.  (q → p) ✗\nContrária:     Se não é técnico do BCB, então não é servidor. (~p → ~q) ✗',
      },
      {
        heading: '5. Negações: De Morgan, condicional, bicondicional',
        body: `Negar é trocar o valor lógico em todas as linhas. Leis de De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q (“não é verdade que estudo e trabalho” = “não estudo ou não trabalho”); ~(p ∨ q) ≡ ~p ∧ ~q (“não estudo nem trabalho” — note o “nem”). Negação do condicional: ~(p → q) ≡ p ∧ ~q (“não é verdade que, se chover, levo guarda-chuva” = “chove e não levo guarda-chuva”). É a única linha falsa do condicional virando afirmação: antecedente verdadeiro e consequente falso.\n\nNegação do bicondicional: ~(p ↔ q) ≡ p ⊻ q, ou seja, (p ∧ ~q) ∨ (q ∧ ~p) — um é verdadeiro e o outro, falso. Negação da disjunção exclusiva é o bicondicional: ~(p ⊻ q) ≡ p ↔ q. E negação de proposição simples com quantificador ou comparação exige cuidado com o complementar: a negação de “x > 5” é “x ≤ 5”, não “x < 5”; a de “todos” é “algum não”, como detalhado a seguir.\n\nErro clássico: negar “p e q” como “não p e não q” (mantendo o “e”). De Morgan troca o conectivo: “e” vira “ou”, “ou” vira “e”, e negam-se os dois lados. Quem mantém o conectivo marca a alternativa errada que a FGV sempre oferece.`,
        keyPoints: [
          '~(p ∧ q) ≡ ~p ∨ ~q; ~(p ∨ q) ≡ ~p ∧ ~q (De Morgan troca o conectivo).',
          '~(p → q) ≡ p ∧ ~q. ~(p ↔ q) ≡ p ⊻ q.',
          'Negação de x > 5 é x ≤ 5.',
        ],
      },
      {
        heading: '6. Quantificadores: todo, algum, nenhum e suas negações',
        body: `Proposições categóricas usam quantificadores: universal afirmativa “todo A é B”; universal negativa “nenhum A é B”; particular afirmativa “algum A é B” (pelo menos um); particular negativa “algum A não é B”. As negações trocam universal por particular e afirmativa por negativa: a negação de “todo A é B” é “algum A não é B” (basta um contraexemplo); a de “nenhum A é B” é “algum A é B”; a de “algum A é B” é “nenhum A é B”; a de “algum A não é B” é “todo A é B”.\n\nO erro mais comum é negar “todos” com “nenhum”: “nem todos foram aprovados” não significa “nenhum foi aprovado”, e sim “algum não foi aprovado”. Da mesma forma, “algum” em lógica significa “pelo menos um”, podendo ser todos — não significa “alguns, mas não todos” como no uso coloquial. E “nenhum A não é B” equivale a “todo A é B” (dupla negação quantificada).\n\nEquivalências com quantificadores: “todo A é B” ≡ “se é A, então é B” ≡ “não há A que não seja B”. “Nenhum A é B” ≡ “todo A não é B” ≡ “se é A, então não é B”. Com diagramas de Venn (próximo tópico), cada categórica vira desenho de conjuntos, e a negação vira o desenho complementar.`,
        keyPoints: [
          'Negação de “todo A é B” é “algum A não é B”, nunca “nenhum A é B”.',
          '“Algum” em lógica = pelo menos um, podendo ser todos.',
          '“Nenhum A não é B” ≡ “todo A é B”.',
        ],
        codeBlock:
          'Proposição          | Negação\n--------------------+---------------------------\nTodo A é B          | Algum A não é B\nNenhum A é B        | Algum A é B\nAlgum A é B         | Nenhum A é B\nAlgum A não é B     | Todo A é B',
      },
    ],
    glossary: [
      { term: 'Tautologia', definition: 'Proposição composta verdadeira em todas as linhas da tabela-verdade.' },
      { term: 'Contrapositiva', definition: 'Equivalente do condicional p → q obtida invertendo e negando: ~q → ~p.' },
      { term: 'Leis de De Morgan', definition: '~(p ∧ q) ≡ ~p ∨ ~q e ~(p ∨ q) ≡ ~p ∧ ~q: nega os lados e troca o conectivo.' },
      { term: 'Condição suficiente / necessária', definition: 'Em p → q, p é suficiente para q; q é necessária para p.' },
      { term: 'Contingência', definition: 'Proposição composta que é verdadeira em algumas linhas e falsa em outras.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: negação do condicional',
      scenario:
        '“Se a taxa de juros sobe, o crédito fica mais caro.” A negação dessa proposição é: (A) “Se a taxa não sobe, o crédito não fica mais caro.” (B) “A taxa de juros sobe e o crédito não fica mais caro.” (C) “Se o crédito fica mais caro, a taxa subiu.” (D) “A taxa não sobe ou o crédito fica mais caro.”',
      resolution:
        'Passo 1: simbolize p = a taxa sobe, q = o crédito fica mais caro; a frase é p → q. Passo 2: a negação do condicional é p ∧ ~q — antecedente verdadeiro e consequente falso, a única linha que quebra a promessa. Passo 3: (A) é a contrária (~p → ~q), (C) é a recíproca (q → p) e (D) é a própria equivalência ~p ∨ q do original, não a negação. Sobra (B). Gabarito: B.',
    },
    trap: 'A FGV oferece a recíproca e a contrária como se fossem a contrapositiva ou a negação do condicional. “Se estudo, passo” não equivale a “se passo, estudo” nem a “se não estudo, não passo”; e a negação não é outro “se... então”, é uma conjunção: “estudo e não passo”. Se a alternativa de negação começa com “se”, desconfie imediatamente.',
    activities: [
      {
        id: 'bcb-rlm1-a1',
        type: 'quiz',
        prompt: 'Considere p verdadeira e q falsa. O valor lógico de (p → q) ∨ (q → p) é:',
        options: [
          'falso, pois p → q é falso.',
          'indeterminado sem mais informações.',
          'falso, pois ambas as condicionais são falsas.',
          'verdadeiro, pois q → p é verdadeiro.',
        ],
        correctIndex: 3,
        feedback:
          'p → q é V → F, logo falso. Mas q → p é F → V, verdadeiro, porque o condicional só é falso com antecedente verdadeiro e consequente falso. Na disjunção, basta um lado verdadeiro para o resultado ser verdadeiro.',
      },
      {
        id: 'bcb-rlm1-a2',
        type: 'quiz',
        prompt: 'A negação de “Todos os técnicos foram convocados” é:',
        options: [
          '“Nenhum técnico foi convocado.”',
          '“Todos os técnicos não foram convocados.”',
          '“Algum técnico não foi convocado.”',
          '“Alguns técnicos foram convocados.”',
        ],
        correctIndex: 2,
        feedback:
          'Para negar um universal afirmativo, basta um contraexemplo: “algum técnico não foi convocado”. “Nenhum foi convocado” é muito mais forte que a negação e pode ser falso ao mesmo tempo que o original, o que uma negação nunca pode ser.',
      },
      {
        id: 'bcb-rlm1-a3',
        type: 'caso_pratico',
        prompt: '“Não é verdade que o relatório foi entregue e a ata foi assinada.” Essa frase equivale a:',
        options: [
          '“O relatório não foi entregue ou a ata não foi assinada.”',
          '“O relatório não foi entregue e a ata não foi assinada.”',
          '“Se o relatório foi entregue, a ata foi assinada.”',
          '“O relatório foi entregue ou a ata foi assinada.”',
        ],
        correctIndex: 0,
        feedback:
          'É a lei de De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q. Negam-se os dois lados e o “e” vira “ou” — basta um dos dois ter falhado para a frase original ser falsa. Manter o “e” após negar é o erro clássico.',
      },
      {
        id: 'bcb-rlm1-a4',
        type: 'quiz',
        prompt: 'Assinale a proposição que é uma tautologia:',
        options: ['p ∧ ~p', 'p → ~p', '(p → q) → (q → p)', 'p ∨ ~p'],
        correctIndex: 3,
        feedback:
          '“p ou não p” é verdadeira em qualquer linha: se p é V, o primeiro lado é V; se p é F, ~p é V. Já p ∧ ~p é contradição, e as condicionais das outras opções têm linha falsa (por exemplo, p = V em p → ~p).',
      },
    ],
  },

  // ----------------------------------------------------------------- rlm-2
  'rlm-2': {
    readTimeMin: 22,
    sections: [
      {
        heading: '1. Argumento válido: a conclusão decorre das premissas',
        body: `Argumento é um conjunto de premissas que pretende sustentar uma conclusão. Ele é válido quando é impossível as premissas serem verdadeiras e a conclusão, falsa — ou seja, quando a condicional “(premissas) → conclusão” é uma tautologia. Validade é forma, não conteúdo: um argumento válido pode ter premissas falsas no mundo real (“Todo peixe voa; o salmão é peixe; logo, o salmão voa” é válido, embora a primeira premissa seja falsa). Argumento sólido (ou correto) é o válido com premissas verdadeiras.\n\nNa prova, as premissas são dadas como verdadeiras, mesmo que absurdas, e pergunta-se o que necessariamente se conclui. Não importe conhecimento externo: se as premissas dizem que “todo A é B” e “algum C é A”, conclui-se “algum C é B”, ainda que A, B e C sejam categorias inventadas. Quem discute a verdade das premissas em vez de seguir a forma perde a questão.\n\nMétodo da tabela: atribua V a todas as premissas e tente tornar a conclusão falsa; se conseguir, o argumento é inválido (exibiu um contraexemplo); se for impossível, é válido. Esse teste de “forçar a conclusão falsa” resolve também questões de “o que necessariamente é verdade” com proposições compostas.`,
        keyPoints: [
          'Válido = premissas verdadeiras forçam conclusão verdadeira; forma, não conteúdo.',
          'Premissas da questão são tomadas como verdadeiras, mesmo absurdas.',
          'Teste: force premissas V e conclusão F; se conseguir, é inválido.',
        ],
      },
      {
        heading: '2. Formas válidas e falácias formais que a FGV planta',
        body: `Formas válidas essenciais: modus ponens (p → q; p; logo q); modus tollens (p → q; ~q; logo ~p); silogismo hipotético (p → q; q → r; logo p → r); silogismo disjuntivo (p ∨ q; ~p; logo q); adição (p; logo p ∨ q); simplificação (p ∧ q; logo p); conjunção (p; q; logo p ∧ q); dilema construtivo ((p → q) ∧ (r → s); p ∨ r; logo q ∨ s).\n\nFalácias formais gêmeas das formas válidas: afirmação do consequente (p → q; q; logo p — inválida, é a recíproca); negação do antecedente (p → q; ~p; logo ~q — inválida, é a contrária). Exemplo: “Se chove, a rua molha. A rua está molhada. Logo, choveu” é inválido (pode ser um caminhão-pipa). “Se chove, a rua molha. Não choveu. Logo, a rua não molhou” também é inválido pelo mesmo motivo.\n\nCom disjunção exclusiva, as duas negações funcionam: p ⊻ q e p permitem concluir ~q; p ⊻ q e ~p permitem concluir q. Com disjunção inclusiva, só a segunda vale: de p ∨ q e p não se conclui nada sobre q, pois ambos podem ser verdadeiros. A FGV esconde a diferença entre “ou” inclusivo e “ou... ou” exclusivo em contextos de escolha (“ou o cargo é de manhã ou é à tarde” sugere exclusividade pelo contexto, e a questão pode explorá-la).`,
        keyPoints: [
          'Válidas: modus ponens, modus tollens, silogismo hipotético e disjuntivo.',
          'Inválidas: afirmar o consequente e negar o antecedente.',
          'No “ou” inclusivo, p ∨ q com p não decide q; no exclusivo, decide ~q.',
        ],
        codeBlock:
          'Modus ponens:  p → q,  p   ⊢ q     ✓\nModus tollens: p → q, ~q   ⊢ ~p    ✓\nAfirmar o consequente: p → q, q  ⊢ p   ✗\nNegar o antecedente:   p → q, ~p ⊢ ~q  ✗',
      },
      {
        heading: '3. Diagramas lógicos: todo, nenhum, algum no desenho',
        body: `Diagramas de Venn traduzem proposições categóricas. “Todo A é B”: o círculo de A está dentro do de B. “Nenhum A é B”: círculos separados, sem interseção. “Algum A é B”: interseção com pelo menos um elemento (marca-se um x na região comum). “Algum A não é B”: x na parte de A fora de B. Para testar uma conclusão, desenhe todas as configurações compatíveis com as premissas: a conclusão só é necessária se valer em todos os desenhos possíveis.\n\nSilogismos clássicos: todo A é B e todo B é C ⇒ todo A é C (círculos encaixados). Todo A é B e algum C é A ⇒ algum C é B (o x de C∩A está dentro de B). Nenhum A é B e todo C é A ⇒ nenhum C é B. Já “todo A é B e todo C é B” não permite concluir relação entre A e C: os dois círculos estão dentro de B, mas podem se cruzar ou não — conclusão nenhuma é forçada.\n\nCuidado com o “algum” que não garante existência do outro lado: de “todo A é B” não se conclui “algum B é A” sem supor que A não é vazio; em lógica de concursos, a leitura usual das categóricas com “todo/nenhum” não afirma existência, enquanto “algum” afirma. Quando a FGV quer a conclusão particular a partir de universais, ela costuma fornecer uma premissa particular ou um indivíduo nomeado (“João é A”).`,
        keyPoints: [
          'Todo A é B: A dentro de B. Nenhum: separados. Algum: x na região indicada.',
          'Conclusão necessária vale em todos os desenhos compatíveis com as premissas.',
          'Todo A é B + todo C é B não relaciona A e C.',
        ],
      },
      {
        heading: '4. Verdade e mentira: problemas de personagens e depoimentos',
        body: `Problemas de “quem diz a verdade” seguem um roteiro: cada personagem é veraz (só afirma verdades) ou mentiroso (só afirma falsidades), e você testa hipóteses. Método: suponha um personagem veraz, derive consequências e procure contradição; se houver, ele é mentiroso. Com dois ou três personagens e a informação “apenas um diz a verdade”, teste cada um como o veraz e elimine os que geram contradição ou um segundo veraz.\n\nExemplo de raciocínio: Ana diz “Beto mente”; Beto diz “Ana e eu dizemos a verdade”. Se Ana diz a verdade, Beto mente — coerente com a fala de Beto ser falsa (pois Ana diz a verdade, mas Beto, não). Se Ana mente, Beto diz a verdade, mas então Ana diria a verdade, contradição. Logo, Ana é veraz e Beto, mentiroso. Note que a fala de Beto é uma conjunção: para ser falsa, basta um lado falso (De Morgan de novo).\n\nVariante comum: “pelo menos um mente”, “no máximo um diz a verdade”, depoimentos sobre um fato (quem quebrou o vaso) com exatamente um culpado. Traduza cada depoimento para proposição, fixe a hipótese (culpado = X, ou veraz = Y) e conte verdades e mentiras até fechar com o enunciado. Tabela de hipóteses no rascunho evita o erro de memória.`,
        keyPoints: [
          'Teste hipóteses: suponha veraz/culpado, derive e procure contradição.',
          'Fala com “e” é falsa se um lado for falso; fala com “ou” é falsa só se ambos forem.',
          'Monte tabela de hipóteses; não confie na memória de cabeça.',
        ],
      },
      {
        heading: '5. Sequências lógicas: números, letras, palavras e figuras',
        body: `Sequência lógica é um padrão a descobrir e prolongar. Nos números, procure primeiro diferenças (progressão aritmética: somar constante), razões (progressão geométrica: multiplicar constante), diferenças das diferenças, quadrados/cubos e primos, operações alternadas (+2, ×3, +2, ×3), e entrelaçamento de duas subsequências (posições ímpares e pares com regras próprias). Exemplo: 2, 6, 12, 20, 30 tem diferenças 4, 6, 8, 10, logo a próxima é 12 e o termo seguinte é 42; também é n(n+1).\n\nNas letras, converta para posições no alfabeto (A=1, ..., Z=26) e trate como números, lembrando de excluir ou não K, W, Y conforme o enunciado — a FGV costuma considerar o alfabeto completo de 26 letras quando não diz o contrário. Sequências de palavras podem esconder iniciais de meses, dias da semana, números por extenso (um, dois, três: 2, 4, 4 letras...) ou quantidades de letras/pontas. Figuras: conte lados, vértices, regiões, rotações (90° no sentido horário), reflexões e alternância de sombreamento.\n\nEstratégia: escreva os termos com índices, calcule diferenças e razões antes de chutar regra exótica, e teste a regra em todos os termos dados, não só nos dois primeiros. Se duas regras servem, prefira a mais simples que explica todos os termos — é a que a banca usou.`,
        keyPoints: [
          'Números: diferenças, razões, diferenças das diferenças, primos, quadrados, alternância.',
          'Letras viram posições (A=1...Z=26); palavras podem codificar meses, dias ou nº de letras.',
          'Teste a regra em todos os termos; prefira a explicação mais simples completa.',
        ],
        codeBlock:
          '2, 6, 12, 20, 30, ?   diferenças: 4, 6, 8, 10 → próxima 12 → 42\n3, 6, 12, 24, ?       razão ×2 → 48\n1, 4, 9, 16, 25, ?    quadrados → 36\nA, C, F, J, O, ?      +2, +3, +4, +5 → próximo +6 → U',
      },
      {
        heading: '6. Orientação espacial, temporal, dados e palitos',
        body: `Orientação espacial cobra direções e giros: norte, sul, leste, oeste e intermediários; virar à direita de quem encara o norte é o leste; encarando o sul, a direita é o oeste. Desenhe o percurso em grade e marque a posição final e a direção do olhar — questões de “quantos metros do ponto de partida” pedem Pitágoras quando há deslocamentos perpendiculares (3 km ao norte e 4 km ao leste ⇒ 5 km em linha reta). Espelho inverte esquerda-direita: a imagem de um relógio ou de uma letra deve ser pensada como reflexão, não rotação.\n\nOrientação temporal: calendários, dias da semana (some múltiplos de 7), relógios (ponteiro das horas anda 0,5° por minuto; o dos minutos, 6° por minuto; o ângulo entre eles se calcula pela diferença), fusos e prazos com dias úteis. Em problemas de “daqui a 100 dias, que dia da semana será?”, divida por 7 e use o resto.\n\nDados e palitos: num dado comum, faces opostas somam 7 (1–6, 2–5, 3–4); em planificações, faces opostas não são adjacentes no desenho. Problemas de palitos pedem mover o mínimo de palitos para formar figura ou igualdade; conte palitos por algarismo em visor digital (0=6, 1=2, 2=5, 3=5, 4=4, 5=5, 6=6, 7=3, 8=7, 9=6) e lembre que mover conserva o total. Em todos esses itens, o desenho rápido no rascunho vale mais que a imaginação.`,
        keyPoints: [
          'Desenhe percurso em grade; deslocamentos perpendiculares pedem Pitágoras.',
          'Dia da semana: resto da divisão por 7. Relógio: minutos 6°/min, horas 0,5°/min.',
          'Dado comum: faces opostas somam 7; na planificação, opostas não se tocam.',
        ],
      },
    ],
    glossary: [
      { term: 'Argumento válido', definition: 'Argumento em que é impossível premissas verdadeiras com conclusão falsa.' },
      { term: 'Modus ponens / tollens', definition: 'De p → q e p conclui-se q; de p → q e ~q conclui-se ~p.' },
      { term: 'Falácia formal', definition: 'Forma de argumento inválida, como afirmar o consequente ou negar o antecedente.' },
      { term: 'Silogismo', definition: 'Argumento com duas premissas categóricas e uma conclusão, testável por diagramas.' },
      { term: 'Contraexemplo', definition: 'Atribuição de valores ou desenho que torna premissas verdadeiras e conclusão falsa.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: silogismo com diagramas',
      scenario:
        'Premissas: “Todo técnico do BCB é servidor público. Algum economista é técnico do BCB.” Conclui-se necessariamente que: (A) todo economista é servidor público; (B) algum economista é servidor público; (C) todo servidor público é economista; (D) nenhum economista é servidor público.',
      resolution:
        'Passo 1: desenhe técnico dentro de servidor público. Passo 2: “algum economista é técnico” coloca um x na interseção economista∩técnico; como técnico está dentro de servidor, esse x também está em servidor. Passo 3: logo, algum economista é servidor público — (B). (A) exagera o particular para universal; (C) inverte a inclusão; (D) contradiz o x desenhado. Gabarito: B.',
    },
    trap: 'A FGV planta a afirmação do consequente com roupagem de contexto real: “Se a inflação cai, o juro cai. O juro caiu. Logo, a inflação caiu.” Parece raciocínio econômico sensato, mas é formalmente inválido — o juro pode cair por outro motivo. Em lógica, plausibilidade não é validade: confira a forma (ponens/tollens) antes do conteúdo.',
    activities: [
      {
        id: 'bcb-rlm2-a1',
        type: 'quiz',
        prompt: '“Se o relatório é aprovado, ele é publicado. O relatório não foi publicado.” Conclui-se necessariamente que:',
        options: [
          'o relatório foi aprovado, mas houve atraso.',
          'nada se pode concluir.',
          'o relatório será publicado amanhã.',
          'o relatório não foi aprovado.',
        ],
        correctIndex: 3,
        feedback:
          'É modus tollens: p → q com ~q força ~p. Se tivesse sido aprovado, teria sido publicado; como não foi publicado, não foi aprovado. Atraso ou publicação futura são acréscimos sem apoio nas premissas.',
      },
      {
        id: 'bcb-rlm2-a2',
        type: 'quiz',
        prompt: 'Na sequência 5, 9, 17, 33, 65, ..., o próximo termo é:',
        options: ['97', '121', '129', '130'],
        correctIndex: 2,
        feedback:
          'As diferenças são 4, 8, 16, 32 — dobram a cada passo; a próxima é 64, e 65 + 64 = 129. Equivalentemente, cada termo é o dobro do anterior menos 1: 65 × 2 − 1 = 129. Confira a regra em todos os termos antes de prolongar.',
      },
      {
        id: 'bcb-rlm2-a3',
        type: 'caso_pratico',
        prompt: 'Ana diz: “Beto mente.” Beto diz: “Ana e eu mentimos.” Sabendo que um diz a verdade e o outro mente, conclui-se que:',
        options: [
          'Ana diz a verdade e Beto mente.',
          'Ana mente e Beto diz a verdade.',
          'ambos dizem a verdade.',
          'ambos mentem.',
        ],
        correctIndex: 0,
        feedback:
          'Teste Ana veraz: Beto mente, e a fala dele (“Ana e eu mentimos”) é falsa porque Ana diz a verdade — coerente. Teste Ana mentirosa: então “Beto mente” é falso, Beto diria a verdade, mas a fala dele afirma que ele mesmo mente — contradição. Logo, Ana diz a verdade e Beto mente.',
      },
      {
        id: 'bcb-rlm2-a4',
        type: 'quiz',
        prompt: 'Um servidor caminha 6 km para o norte e depois 8 km para o leste. A distância em linha reta até o ponto de partida é:',
        options: ['14 km', '10 km', '12 km', '2 km'],
        correctIndex: 1,
        feedback:
          'Os deslocamentos são perpendiculares e formam um triângulo retângulo de catetos 6 e 8; a hipotenusa é raiz de 36 + 64 = raiz de 100 = 10 km. Somar 6 + 8 daria o caminho percorrido, não a distância em linha reta.',
      },
    ],
  },

  // ----------------------------------------------------------------- rlm-3
  'rlm-3': {
    readTimeMin: 24,
    sections: [
      {
        heading: '1. Princípios de contagem: multiplicar etapas, somar alternativas',
        body: `Análise combinatória começa com dois princípios. Princípio multiplicativo (fundamental da contagem): se uma tarefa tem etapas sucessivas com a, b, c possibilidades, o total é a × b × c. Exemplo: uma senha de 3 algarismos distintos tem 10 × 9 × 8 = 720 possibilidades; se o primeiro não pode ser zero, 9 × 9 × 8 = 648. Princípio aditivo: se as possibilidades se dividem em casos exclusivos, soma-se: escolher um livro entre 5 de matemática ou 3 de português dá 5 + 3 = 8 escolhas.\n\nA pergunta que organiza tudo: a ordem importa? Se importa, é arranjo/permutação; se não importa, é combinação. Pódio com ouro, prata e bronze entre 10 atletas: ordem importa, 10 × 9 × 8 = 720. Comissão de 3 entre 10: ordem não importa, divide-se pelas 3! = 6 ordenações de cada trio: 720/6 = 120. Repetição é permitida? Senha com repetição: 10^3 = 1.000; sem repetição: 720.\n\nRestrições se tratam começando pelo caso mais restrito: “quantos números de 3 algarismos distintos são pares?” Comece pela unidade (5 escolhas pares), depois centena (8, sem zero e sem repetir), depois dezena (8): 5 × 8 × 8 = 320. Começar pela centena geraria casos separados para unidade zero ou não zero — mais trabalho e mais erro.`,
        keyPoints: [
          'Etapas sucessivas multiplicam; casos exclusivos somam.',
          'Ordem importa = arranjo/permutação; não importa = combinação (divide pelas ordenações).',
          'Com restrição, comece pela posição mais restrita.',
        ],
      },
      {
        heading: '2. Permutações, arranjos e combinações: fórmulas com sentido',
        body: `Permutação simples de n elementos distintos: P(n) = n! (0! = 1 por definição útil). Anagramas de LIVRO: 5! = 120. Permutação com repetição: divide-se pelos fatoriais das repetições — anagramas de BANANA: 6!/(3!·2!) = 720/12 = 60 (A repete 3, N repete 2). Permutação circular de n pessoas em volta de mesa: (n−1)!, porque rotações da mesma disposição contam como uma só; 5 pessoas ao redor de mesa redonda: 4! = 24.\n\nArranjo simples A(n,p) = n!/(n−p)!: escolher e ordenar p entre n. A(10,3) = 10×9×8 = 720. Combinação simples C(n,p) = n!/(p!(n−p)!): escolher p entre n sem ordem. C(10,3) = 120; C(8,3) = 56. Propriedades úteis: C(n,p) = C(n,n−p) (escolher 8 entre 10 é deixar 2 de fora: C(10,8) = C(10,2) = 45); soma de uma linha do triângulo de Pascal: C(n,0)+...+C(n,n) = 2^n (subconjuntos de um conjunto com n elementos).\n\nProblemas de “pelo menos um” pedem complementar: comissões de 3 entre 6 homens e 4 mulheres com pelo menos uma mulher = total C(10,3) − comissões só de homens C(6,3) = 120 − 20 = 100. Contar o complementar costuma ser muito mais curto que somar os casos “1 mulher, 2 mulheres, 3 mulheres” — embora somar os casos também funcione e sirva de conferência.`,
        keyPoints: [
          'BANANA: 6!/(3!·2!) = 60. Mesa redonda com n pessoas: (n−1)!.',
          'A(n,p) ordena; C(n,p) só escolhe; C(n,p) = C(n,n−p).',
          '“Pelo menos um” = total − nenhum (complementar).',
        ],
        codeBlock:
          'P(n)    = n!\nA(n,p)  = n! / (n-p)!          ordem importa\nC(n,p)  = n! / (p! (n-p)!)     ordem não importa\nC(10,3) = 120   A(10,3) = 720   10! = 3.628.800',
      },
      {
        heading: '3. Probabilidade: casos favoráveis, espaço amostral e complementar',
        body: `Probabilidade clássica, em espaço amostral equiprovável: P = casos favoráveis / casos possíveis, sempre entre 0 e 1. Num dado honesto, P(par) = 3/6 = 1/2; P(maior que 4) = 2/6 = 1/3. Com dois dados, o espaço tem 36 pares ordenados: soma 7 ocorre em 6 pares ((1,6),(2,5),(3,4),(4,3),(5,2),(6,1)), logo P = 6/36 = 1/6; soma pelo menos 10 ocorre em 6 pares, também 1/6. Contar pares ordenados evita o erro de tratar (2,5) e (5,2) como um caso só.\n\nEvento complementar: P(não ocorrer) = 1 − P(ocorrer). “Pelo menos um” quase sempre pede complementar: lançar uma moeda 3 vezes e sair pelo menos uma cara = 1 − P(nenhuma cara) = 1 − (1/2)^3 = 7/8. União de eventos: P(A ∪ B) = P(A) + P(B) − P(A ∩ B); se mutuamente exclusivos, a interseção é zero e soma-se direto. Num baralho de 52 cartas, P(ás ou copas) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13 — o ás de copas foi contado duas vezes.\n\nProbabilidade condicional: P(A|B) = P(A ∩ B)/P(B), lida como “probabilidade de A dado que B ocorreu”, com o espaço amostral reduzido a B. Retirar duas bolas sem reposição de uma urna com 4 vermelhas e 6 azuis: P(duas vermelhas) = (4/10)·(3/9) = 12/90 = 2/15. Com reposição, seria (4/10)·(4/10) = 4/25. A diferença entre com e sem reposição é o detalhe que a FGV mais cobra neste item.`,
        keyPoints: [
          'P = favoráveis/possíveis em espaço equiprovável; dois dados têm 36 pares ordenados.',
          'Pelo menos um = 1 − nenhum. P(A∪B) = P(A)+P(B)−P(A∩B).',
          'Sem reposição muda o denominador: (4/10)·(3/9) = 2/15.',
        ],
      },
      {
        heading: '4. Independência, árvores e o teorema da probabilidade total',
        body: `Eventos independentes: a ocorrência de um não altera a probabilidade do outro, e P(A ∩ B) = P(A)·P(B). Lançamentos de moeda/dado e retiradas com reposição são independentes; sem reposição, são dependentes e pede-se condicional. Não confunda independência com exclusividade: eventos mutuamente exclusivos com probabilidade positiva são necessariamente dependentes, pois se um ocorre o outro não pode ocorrer.\n\nÁrvore de probabilidades organiza problemas em etapas com ramificações: multiplica-se ao longo de cada caminho e somam-se os caminhos que levam ao evento desejado. Exemplo: uma urna tem 3 bolas brancas e 2 pretas; retiram-se duas sem reposição. P(uma de cada cor) = P(branca depois preta) + P(preta depois branca) = (3/5)(2/4) + (2/5)(3/4) = 6/20 + 6/20 = 12/20 = 3/5.\n\nProbabilidade total e Bayes em versão de concurso: duas máquinas produzem peças; a máquina X faz 60% da produção com 2% de defeito, a Y faz 40% com 5% de defeito. P(defeituosa) = 0,60×0,02 + 0,40×0,05 = 0,012 + 0,020 = 0,032 = 3,2%. Dado que a peça é defeituosa, P(veio de Y) = 0,020/0,032 = 62,5%. A árvore com os dois ramos resolve sem decorar fórmula de Bayes.`,
        keyPoints: [
          'Independentes: P(A∩B) = P(A)·P(B). Exclusivos não são independentes.',
          'Árvore: multiplica no caminho, soma entre caminhos.',
          'Probabilidade total pondera cada origem; Bayes inverte a pergunta.',
        ],
      },
      {
        heading: '5. Conjuntos e diagrama de Venn: contar sem repetir',
        body: `Operações: união A ∪ B (elementos em pelo menos um), interseção A ∩ B (nos dois), diferença A − B (em A e não em B), complementar (fora de A, em relação ao universo). A fórmula de contagem que resolve a maioria das questões: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Se 40 pessoas falam inglês, 30 falam espanhol e 15 falam os dois, falam pelo menos um idioma 40 + 30 − 15 = 55; num grupo de 80, não falam nenhum dos dois 80 − 55 = 25.\n\nCom três conjuntos, preencha o diagrama de dentro para fora: comece pela interseção dos três, depois as interseções de dois descontando o centro, depois cada conjunto descontando o que já foi colocado, e por fim o exterior. Preencher de fora para dentro é a receita do erro de dupla contagem. Frases-chave: “apenas A” é só a região exclusiva; “A e B” pode incluir quem também está em C, salvo se disser “apenas A e B”; “pelo menos um” é a união; “nenhum” é o exterior.\n\nConjuntos numéricos e intervalos também aparecem: naturais, inteiros, racionais, irracionais e reais, com inclusões N ⊂ Z ⊂ Q ⊂ R e irracionais fora de Q. Em intervalos, colchete fechado inclui o extremo, aberto exclui; interseção de intervalos é a parte comum, união junta tudo. Diagramas lógicos do tópico anterior são, no fundo, Venn aplicado a categorias.`,
        keyPoints: [
          'n(A∪B) = n(A) + n(B) − n(A∩B). “Nenhum” = total − união.',
          'Três conjuntos: preencha do centro para fora.',
          '“Apenas A” ≠ “A”; “pelo menos um” = união.',
        ],
        codeBlock:
          'Inglês 40, espanhol 30, ambos 15, total 80:\n  só inglês   = 40 - 15 = 25\n  só espanhol = 30 - 15 = 15\n  pelo menos um = 25 + 15 + 15 = 55\n  nenhum = 80 - 55 = 25',
      },
      {
        heading: '6. Estatística básica: média, mediana, moda e dispersão',
        body: `Média aritmética é soma dividida pela quantidade; média ponderada pesa cada valor: notas 7 (peso 2), 8 (peso 3) e 9 (peso 5) dão (14 + 24 + 45)/10 = 83/10 = 8,3. Mediana é o valor central dos dados ordenados: com quantidade ímpar, o do meio; com quantidade par, a média dos dois centrais — em 3, 5, 7, 9, a mediana é (5+7)/2 = 6. Moda é o valor mais frequente; pode não existir (amodal) ou haver duas (bimodal). Amplitude é máximo menos mínimo.\n\nA média é sensível a valores extremos; a mediana, não. Salários 2, 3, 3, 4 e 38 (mil reais) têm média 10 e mediana 3: a mediana descreve melhor o “salário típico”. A FGV cobra essa leitura em gráficos e tabelas: identificar qual medida foi usada, o que ela esconde e qual seria mais adequada. Em dados agrupados em classes, usa-se o ponto médio de cada classe ponderado pela frequência — é uma média aproximada.\n\nDispersão mede o espalhamento em torno da média. Variância populacional é a média dos quadrados dos desvios; desvio-padrão é sua raiz quadrada, na mesma unidade dos dados. Para 10, 20, 30, 40: média 25, desvios −15, −5, 5, 15, quadrados 225, 25, 25, 225, variância = 500/4 = 125 e desvio-padrão = raiz de 125 ≈ 11,18. Variância amostral divide por n−1 em vez de n (500/3 ≈ 166,67) — confira o enunciado. Coeficiente de variação = desvio-padrão/média, útil para comparar dispersões de conjuntos com médias diferentes. Dois conjuntos podem ter a mesma média e dispersões muito diferentes: média sozinha não resume os dados.`,
        keyPoints: [
          'Mediana exige ordenar; com n par, média dos dois centrais.',
          'Média sofre com extremos; mediana descreve melhor o valor típico.',
          'Variância populacional divide por n; amostral, por n−1. Desvio-padrão é a raiz.',
        ],
      },
    ],
    glossary: [
      { term: 'Arranjo × combinação', definition: 'Arranjo conta escolhas ordenadas; combinação, escolhas sem ordem.' },
      { term: 'Espaço amostral', definition: 'Conjunto de todos os resultados possíveis de um experimento aleatório.' },
      { term: 'Probabilidade condicional', definition: 'P(A|B) = P(A∩B)/P(B): probabilidade de A sabendo que B ocorreu.' },
      { term: 'Mediana', definition: 'Valor central dos dados ordenados; metade abaixo, metade acima.' },
      { term: 'Desvio-padrão', definition: 'Raiz quadrada da variância; mede a dispersão na unidade dos dados.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: comissão com pelo menos uma mulher',
      scenario:
        'De um grupo de 6 homens e 4 mulheres, forma-se uma comissão de 3 pessoas. Quantas comissões têm pelo menos uma mulher? (A) 20 (B) 80 (C) 100 (D) 120.',
      resolution:
        'Passo 1: “pelo menos uma” pede complementar. Total de comissões: C(10,3) = 120. Passo 2: comissões sem nenhuma mulher são só de homens: C(6,3) = 20. Passo 3: pelo menos uma mulher = 120 − 20 = 100. Conferência somando casos: 1 mulher e 2 homens: C(4,1)·C(6,2) = 4·15 = 60; 2 mulheres e 1 homem: C(4,2)·C(6,1) = 6·6 = 36; 3 mulheres: C(4,3) = 4; total 60 + 36 + 4 = 100. Gabarito: C.',
    },
    trap: 'A FGV troca arranjo por combinação (e vice-versa) mudando uma palavra: “comissão de 3” (sem ordem) vira “presidente, relator e secretário” (com ordem), e quem usa a mesma fórmula erra por um fator de 6. Antes de calcular, pergunte: trocar duas pessoas de lugar gera um resultado novo? Se sim, arranjo; se não, combinação.',
    activities: [
      {
        id: 'bcb-rlm3-a1',
        type: 'quiz',
        prompt: 'Quantos anagramas tem a palavra BANANA?',
        options: ['720', '120', '60', '36'],
        correctIndex: 2,
        feedback:
          'São 6 letras com A repetido 3 vezes e N repetido 2: 6!/(3!·2!) = 720/(6·2) = 60. Sem descontar as repetições, 6! = 720 contaria como distintos anagramas que são idênticos ao trocar os As entre si.',
      },
      {
        id: 'bcb-rlm3-a2',
        type: 'quiz',
        prompt: 'Uma urna tem 4 bolas vermelhas e 6 azuis. Retirando duas bolas sem reposição, a probabilidade de ambas serem vermelhas é:',
        options: ['4/25', '2/15', '1/5', '8/45'],
        correctIndex: 1,
        feedback:
          'Sem reposição, a segunda retirada tem uma vermelha e uma bola a menos: (4/10)·(3/9) = 12/90 = 2/15. O valor 4/25 seria com reposição, quando a composição da urna se restaura entre as retiradas.',
      },
      {
        id: 'bcb-rlm3-a3',
        type: 'caso_pratico',
        prompt: 'Numa turma de 80 alunos, 40 estudam inglês, 30 estudam espanhol e 15 estudam os dois. Quantos não estudam nenhum dos dois idiomas?',
        options: ['10', '15', '25', '55'],
        correctIndex: 2,
        feedback:
          'Estudam pelo menos um idioma 40 + 30 − 15 = 55, descontando quem estuda os dois e foi contado duas vezes. Logo, nenhum dos dois: 80 − 55 = 25. Somar 40 + 30 direto, sem descontar a interseção, é o erro clássico de Venn.',
      },
      {
        id: 'bcb-rlm3-a4',
        type: 'quiz',
        prompt: 'Os salários (em mil reais) de cinco funcionários são 2, 3, 3, 4 e 38. A mediana e a média são, respectivamente:',
        options: ['3 e 10', '10 e 3', '3 e 8', '4 e 10'],
        correctIndex: 0,
        feedback:
          'Ordenados os dados, o valor central é 3 (mediana). A média é (2+3+3+4+38)/5 = 50/5 = 10, puxada pelo salário extremo de 38. É o exemplo clássico de por que a mediana descreve melhor o valor típico.',
      },
    ],
  },

  // ----------------------------------------------------------------- rlm-4
  'rlm-4': {
    readTimeMin: 26,
    sections: [
      {
        heading: '1. Juros simples e compostos: a base de todo o bloco financeiro',
        body: `Capital (C ou VP, valor presente) aplicado à taxa i por período, durante n períodos, gera juros (J) e montante (M ou VF, valor futuro). Nos juros simples, os juros de cada período incidem sempre sobre o capital inicial: J = C·i·n e M = C(1 + i·n). Exemplo: R$ 10.000 a 2% ao mês por 6 meses geram J = 10.000 × 0,02 × 6 = R$ 1.200 e montante de R$ 11.200. O crescimento é linear, uma progressão aritmética.\n\nNos juros compostos, os juros de cada período incidem sobre o montante acumulado (“juros sobre juros”): M = C(1 + i)^n. Exemplo: R$ 10.000 a 1% ao mês por 12 meses: M = 10.000 × 1,01^12 = 10.000 × 1,126825 = R$ 11.268,25, com juros de R$ 1.268,25. O crescimento é exponencial, uma progressão geométrica. Para n = 1, os dois regimes coincidem; para n > 1 e mesma taxa, o composto rende mais; para fração de período, o simples rende mais que o composto à mesma taxa, fato que reaparece nas convenções linear e exponencial.\n\nA taxa i e o prazo n devem estar na mesma unidade de tempo: 2% ao mês por 1 ano usa n = 12 meses (ou converte-se a taxa). Misturar taxa mensal com prazo em anos sem converter é o erro mais banal e mais frequente. E taxa em porcentagem entra na fórmula como decimal: 2% = 0,02.`,
        keyPoints: [
          'Simples: M = C(1 + i·n), crescimento linear. Composto: M = C(1 + i)^n, exponencial.',
          'R$ 10.000 a 1% a.m. por 12 meses = R$ 11.268,25 no regime composto.',
          'Taxa e prazo sempre na mesma unidade; 2% = 0,02 na fórmula.',
        ],
        codeBlock:
          'Juros simples:   J = C·i·n        M = C(1 + i·n)\nJuros compostos: M = C(1 + i)^n   J = M - C\nEx.: 10.000 a 2% a.m., 6 meses (simples):  M = 11.200,00\nEx.: 10.000 a 1% a.m., 12 meses (composto): M = 11.268,25',
      },
      {
        heading: '2. Taxas: nominal, efetiva, equivalente, real e aparente',
        body: `Taxa nominal é a anunciada com capitalização em período diferente: “12% ao ano com capitalização mensal” significa, na prática, 12%/12 = 1% ao mês. A taxa efetiva é a que realmente incide no período de capitalização e a que se usa nas fórmulas: 1% ao mês equivale a (1,01)^12 − 1 = 12,6825% ao ano efetivos. Quem usa 12% ao ano como se fosse efetiva subestima o custo — é a armadilha clássica de financiamento.\n\nTaxas equivalentes, no regime composto, produzem o mesmo montante no mesmo prazo: (1 + i_anual) = (1 + i_mensal)^12. Assim, 2% ao mês equivalem a 1,02^12 − 1 = 26,8242% ao ano, e não a 24% ao ano (isso seria proporcionalidade, válida só nos juros simples, em que taxas proporcionais são equivalentes). No sentido inverso, i_mensal = (1 + i_anual)^(1/12) − 1.\n\nTaxa aparente é a nominal do investimento; taxa real desconta a inflação do período pela relação de Fisher: (1 + i_aparente) = (1 + i_real)(1 + inflação). Com rendimento aparente de 15% e inflação de 6%, a taxa real é 1,15/1,06 − 1 = 8,4906%, e não 15% − 6% = 9% (a subtração é só aproximação). Se a inflação supera o rendimento aparente, a taxa real é negativa: houve ganho nominal e perda de poder de compra.`,
        keyPoints: [
          'Nominal 12% a.a. capitalizada mensalmente = 1% a.m. = 12,6825% a.a. efetivos.',
          'Equivalência composta: (1+i_a) = (1+i_m)^12; 2% a.m. = 26,8242% a.a., não 24%.',
          'Fisher: (1+aparente) = (1+real)(1+inflação); 15% com inflação de 6% ⇒ real de 8,4906%.',
        ],
      },
      {
        heading: '3. Convenções linear e exponencial e equivalência de capitais',
        body: `Quando o prazo tem parte inteira e parte fracionária de período, duas convenções tratam a fração. Na convenção exponencial, aplica-se o expoente fracionário direto: M = C(1+i)^(n+f). Na convenção linear, a parte inteira rende juros compostos e a fração rende juros simples: M = C(1+i)^n · (1 + i·f). Exemplo: R$ 10.000 a 2% ao mês por 2,5 meses. Exponencial: 10.000 × 1,02^2,5 = R$ 10.507,52. Linear: 10.000 × 1,02^2 × (1 + 0,02×0,5) = 10.000 × 1,0404 × 1,01 = R$ 10.508,04. A linear dá montante um pouco maior, porque juros simples na fração rendem mais que compostos na fração.\n\nEquivalência de capitais: dois fluxos são equivalentes, a uma dada taxa, se têm o mesmo valor numa mesma data focal. Deslocar um valor para o futuro é capitalizar, multiplicando por (1+i)^n; trazer para o presente é descapitalizar (descontar), dividindo por (1+i)^n. Para comparar propostas com pagamentos em datas diferentes, leve todos os valores a uma única data — em geral o presente — e compare. Comparar somas nominais de pagamentos em datas distintas, sem descontar, é o erro que a FGV planta em questões de “qual proposta é melhor”.\n\nNo regime simples, a equivalência depende da data focal escolhida (não há equivalência perfeita em todas as datas); no composto, se dois fluxos são equivalentes numa data, são em qualquer data. Por isso o mercado financeiro usa o regime composto para equivalência de capitais.`,
        keyPoints: [
          'Exponencial: expoente fracionário. Linear: composto na parte inteira + simples na fração (rende um pouco mais).',
          'Comparar fluxos exige levá-los à mesma data focal, capitalizando ou descontando.',
          'No composto, equivalência numa data vale para todas; no simples, depende da data.',
        ],
      },
      {
        heading: '4. Descontos: comercial (por fora), racional (por dentro) e bancário',
        body: `Desconto é a diferença entre o valor nominal (N, valor de face no vencimento) e o valor atual (A, valor pago hoje): D = N − A. No desconto comercial ou por fora, o desconto incide sobre o nominal. Simples: D = N·i·n e A = N(1 − i·n). Composto: A = N(1 − i)^n. No desconto racional ou por dentro, o desconto é o juro sobre o valor atual, isto é, A é o capital que, capitalizado, gera N. Simples: A = N/(1 + i·n). Composto: A = N/(1+i)^n — que é exatamente o valor presente do fluxo.\n\nExemplo com N = R$ 10.000, i = 2% ao mês, n = 3 meses. Comercial simples: A = 10.000(1 − 0,06) = R$ 9.400, D = R$ 600. Racional simples: A = 10.000/1,06 = R$ 9.433,96, D = R$ 566,04. Comercial composto: A = 10.000 × 0,98^3 = R$ 9.411,92. Racional composto: A = 10.000/1,02^3 = R$ 9.423,22. Para a mesma taxa e prazo, o desconto comercial é maior que o racional (o valor atual é menor), porque incide sobre a base maior, o nominal.\n\nDesconto bancário é o comercial simples acrescido de despesas/taxas administrativas calculadas sobre o nominal: A = N(1 − i·n) − despesas. Com taxa administrativa de 1% sobre N no exemplo: A = 9.400 − 100 = R$ 9.300. E a taxa efetiva de juros de uma operação de desconto comercial simples é maior que a taxa de desconto anunciada: quem recebe A = 9.400 e paga 10.000 em 3 meses paga juros de 600 sobre 9.400, ou seja, taxa simples mensal efetiva de 600/(9.400×3) ≈ 2,1277% ao mês, dada por i/(1 − i·n). Taxa de desconto não é taxa de juros — confundi-las é a pegadinha central do item 7.2.`,
        keyPoints: [
          'Comercial incide sobre N; racional incide sobre A (é o valor presente). Comercial desconta mais.',
          'N=10.000, 2% a.m., 3 meses: comercial simples A=9.400; racional simples A=9.433,96.',
          'Taxa efetiva do desconto comercial simples: i/(1−i·n) ≈ 2,1277% a.m. no exemplo.',
        ],
        codeBlock:
          'Comercial simples:  A = N(1 - i·n)      D = N·i·n\nRacional simples:   A = N / (1 + i·n)\nComercial composto: A = N(1 - i)^n\nRacional composto:  A = N / (1 + i)^n   (= valor presente)\nBancário:           A = N(1 - i·n) - despesas',
      },
      {
        heading: '5. Séries de pagamentos: postecipadas, antecipadas e diferidas',
        body: `Série uniforme é uma sequência de pagamentos iguais (PMT) em intervalos iguais. Na série postecipada (sem entrada, primeiro pagamento um período após o início), o valor presente é VP = PMT · [1 − (1+i)^(−n)]/i e o valor futuro, na data do último pagamento, é VF = PMT · [(1+i)^n − 1]/i. Exemplo: PMT = R$ 1.000, n = 10 meses, i = 1% ao mês. VP = 1.000 × [1 − 1,01^(−10)]/0,01 = R$ 9.471,30. VF = 1.000 × (1,01^10 − 1)/0,01 = R$ 10.462,21. Confira a coerência: VP capitalizado por 10 meses, 9.471,30 × 1,01^10 = R$ 10.462,21 = VF.\n\nNa série antecipada (com entrada, primeiro pagamento hoje, em t = 0), cada pagamento está um período mais perto do presente: VP_antecipada = VP_postecipada × (1+i) e VF_antecipada = VF_postecipada × (1+i), com VF medido um período após o último pagamento. No exemplo: VP = 9.471,30 × 1,01 = R$ 9.566,02. Na série diferida, há carência de m períodos antes do primeiro pagamento: calcula-se o VP como se a série começasse no fim da carência e desconta-se por m períodos. Com carência de 3 meses no exemplo (primeiro pagamento no mês 4), VP = 9.471,30/1,01^3 = R$ 9.192,75.\n\nInvertendo a fórmula, a prestação de um financiamento de VP conhecido é PMT = VP · i/[1 − (1+i)^(−n)]: R$ 10.000 em 12 parcelas mensais a 1% ao mês dão PMT = 10.000 × 0,01/[1 − 1,01^(−12)] = R$ 888,49. Séries variáveis (pagamentos diferentes) não têm fórmula fechada única: desconta-se pagamento a pagamento e soma-se — é o mesmo princípio do VPL do próximo tópico. Perpetuidade (série infinita postecipada) tem VP = PMT/i: R$ 500 mensais perpétuos a 1% ao mês valem R$ 50.000 hoje.`,
        keyPoints: [
          'Postecipada: VP = PMT·[1−(1+i)^(−n)]/i; VF = PMT·[(1+i)^n−1]/i.',
          'Antecipada multiplica por (1+i); diferida desconta o período de carência.',
          'PMT de R$ 10.000 em 12× a 1% a.m. = R$ 888,49. Perpetuidade: VP = PMT/i.',
        ],
        codeBlock:
          'VP = PMT · [1 - (1+i)^(-n)] / i      (postecipada)\nVF = PMT · [(1+i)^n - 1] / i         (postecipada)\nAntecipada: VP e VF multiplicados por (1+i)\nDiferida (carência m): VP dividido por (1+i)^m\nPMT = VP · i / [1 - (1+i)^(-n)]',
      },
      {
        heading: '6. Determinar taxa ou prazo e ler o enunciado financeiro',
        body: `Equivalência financeira também resolve taxa e prazo desconhecidos. Prazo: de M = C(1+i)^n, tira-se n = ln(M/C)/ln(1+i). Dobrar o capital a 10% ao ano leva n = ln 2/ln 1,10 ≈ 7,27 anos — a “regra dos 72” aproxima: 72/10 = 7,2 anos. Taxa: de um fluxo com pagamentos em datas diferentes, a taxa que iguala VP e pagamentos é a taxa interna de retorno, em geral encontrada por tentativa e interpolação, salvo casos simples de um só pagamento: C = 10.000, M = 11.268,25, n = 12 ⇒ i = (11.268,25/10.000)^(1/12) − 1 = 1% ao mês.\n\nLeitura do enunciado: identifique (1) regime, simples ou composto — se não disser, em contexto financeiro presume-se composto, salvo desconto comercial/bancário, tradicionalmente simples; (2) se há entrada (antecipada) ou carência (diferida); (3) a data focal da comparação; (4) se a taxa é nominal ou efetiva e se o período dela casa com o das parcelas. Metade dos erros em matemática financeira de concurso é de leitura, não de conta.\n\nConfira sempre a ordem de grandeza: prestação de 12× sobre R$ 10.000 a 1% ao mês tem de ser um pouco maior que 10.000/12 = 833,33 — R$ 888,49 é plausível; R$ 1.200 não seria. Valor presente de pagamentos futuros positivos é menor que a soma nominal deles; se o seu VP saiu maior que a soma, você capitalizou em vez de descontar.`,
        keyPoints: [
          'Prazo: n = ln(M/C)/ln(1+i); dobrar a 10% a.a. leva ≈ 7,27 anos.',
          'Confira regime, entrada/carência, data focal e período da taxa antes de calcular.',
          'VP de pagamentos futuros < soma nominal; prestação > VP/n. Use como teste de sanidade.',
        ],
      },
    ],
    glossary: [
      { term: 'Taxa nominal × efetiva', definition: 'Nominal é a anunciada com capitalização em outro período; efetiva é a que realmente incide e entra nas fórmulas.' },
      { term: 'Taxas equivalentes', definition: 'Taxas de períodos diferentes que geram o mesmo montante no mesmo prazo, no regime composto.' },
      { term: 'Desconto comercial × racional', definition: 'Comercial incide sobre o valor nominal; racional, sobre o valor atual (é o valor presente).' },
      { term: 'Série postecipada / antecipada / diferida', definition: 'Primeiro pagamento após um período, hoje (com entrada) ou após carência, respectivamente.' },
      { term: 'Data focal', definition: 'Data escolhida para comparar fluxos, levando todos os valores a ela por capitalização ou desconto.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: desconto racional simples',
      scenario:
        'Um título de valor nominal R$ 10.600, vencível em 3 meses, é descontado hoje pelo desconto racional simples à taxa de 2% ao mês. O valor atual recebido é: (A) R$ 9.964,00 (B) R$ 10.000,00 (C) R$ 10.200,00 (D) R$ 9.800,00.',
      resolution:
        'Passo 1: desconto racional simples usa A = N/(1 + i·n), pois o desconto incide sobre o valor atual. Passo 2: A = 10.600/(1 + 0,02×3) = 10.600/1,06 = R$ 10.000,00. Passo 3: confira capitalizando: 10.000 × 1,06 = 10.600 = N, correto. A alternativa (A), R$ 9.964, seria o desconto comercial simples: 10.600 × (1 − 0,06) = 9.964. Gabarito: B.',
    },
    trap: 'A FGV anuncia taxa nominal (“24% ao ano com capitalização mensal”) e oferece alternativas calculadas com 24% ao ano efetivos, ou anuncia taxa de desconto comercial como se fosse taxa de juros. Nos dois casos, a taxa que entra na fórmula é outra: 2% ao mês capitalizados (efetiva de 26,8242% ao ano) e i/(1−i·n) no desconto. Converta a taxa antes de qualquer conta.',
    activities: [
      {
        id: 'bcb-rlm4-a1',
        type: 'quiz',
        prompt: 'R$ 5.000 aplicados a juros compostos de 10% ao ano, por 2 anos, geram montante de:',
        options: ['R$ 6.000,00', 'R$ 6.050,00', 'R$ 5.500,00', 'R$ 6.100,00'],
        correctIndex: 1,
        feedback:
          'M = 5.000 × 1,10^2 = 5.000 × 1,21 = R$ 6.050,00. O valor de R$ 6.000 seria juros simples (5.000 × 1,20); a diferença de R$ 50 é o juro do segundo ano sobre os R$ 500 de juros do primeiro.',
      },
      {
        id: 'bcb-rlm4-a2',
        type: 'quiz',
        prompt: 'A taxa de 2% ao mês, no regime composto, equivale à taxa anual de aproximadamente:',
        options: [
          '26,82% ao ano',
          '24,00% ao ano',
          '22,00% ao ano',
          '28,00% ao ano',
        ],
        correctIndex: 0,
        feedback:
          'Equivalência composta: (1,02)^12 − 1 = 0,268242, ou seja, 26,8242% ao ano. Os 24% seriam a taxa proporcional (2% × 12), válida apenas como taxa nominal ou nos juros simples — usá-la como efetiva subestima o custo.',
      },
      {
        id: 'bcb-rlm4-a3',
        type: 'caso_pratico',
        prompt: 'Um título de R$ 10.000, vencível em 3 meses, sofre desconto comercial simples de 2% ao mês. O valor atual é:',
        options: [
          'R$ 9.433,96',
          'R$ 9.800,00',
          'R$ 9.600,00',
          'R$ 9.400,00',
        ],
        correctIndex: 3,
        feedback:
          'No desconto comercial simples, D = N·i·n = 10.000 × 0,02 × 3 = R$ 600 e A = 10.000 − 600 = R$ 9.400,00. O valor R$ 9.433,96 seria o desconto racional simples, que incide sobre o valor atual e desconta menos.',
      },
      {
        id: 'bcb-rlm4-a4',
        type: 'quiz',
        prompt: 'Um investimento rendeu 15% no ano, com inflação de 6% no período. A taxa real de rendimento foi de aproximadamente:',
        options: ['9,00%', '8,49%', '21,00%', '2,50%'],
        correctIndex: 1,
        feedback:
          'Pela relação de Fisher, (1+real) = (1+aparente)/(1+inflação) = 1,15/1,06 = 1,084906, logo a taxa real é 8,4906%. Subtrair 15% − 6% = 9% é apenas uma aproximação, e a FGV oferece esse valor como distrator.',
      },
    ],
  },

  // ----------------------------------------------------------------- rlm-5
  'rlm-5': {
    readTimeMin: 26,
    sections: [
      {
        heading: '1. Amortização: prestação = amortização + juros sobre o saldo',
        body: `Em qualquer sistema de amortização, cada prestação se decompõe em amortização (a parte que reduz o saldo devedor) mais juros do período, calculados sobre o saldo devedor no início do período: Prestação = Amortização + i × Saldo inicial. O saldo evolui por Saldo final = Saldo inicial − Amortização. Os sistemas SAC, Price e SAM diferem apenas em como a amortização (e, portanto, a prestação) se distribui ao longo do tempo; a taxa e o prazo sendo os mesmos, o valor presente das prestações é sempre o principal financiado.\n\nExemplo-base deste tópico: financiamento de R$ 12.000 em 12 meses a 1% ao mês. No primeiro mês, os juros são 1% de 12.000 = R$ 120 em qualquer sistema. O que muda é quanto se amortiza já na primeira prestação — e é isso que determina o total de juros pagos: quanto mais rápido o saldo cai, menos juros se pagam no total.\n\nCarência, seguros, taxas administrativas e correção monetária do saldo (indexação) podem se somar ao sistema puro e elevar o custo efetivo total. Na prova, primeiro resolva o sistema puro; depois some os encargos que o enunciado mandar. E atenção: “prestação menor” não significa “financiamento mais barato” se o prazo for maior — compare pelo custo efetivo e pelo total pago, não pela parcela isolada.`,
        keyPoints: [
          'Prestação = amortização + juros sobre o saldo inicial do período.',
          'SAC, Price e SAM diferem na distribuição da amortização; o VP das prestações é o principal.',
          'Amortizar mais cedo reduz o total de juros.',
        ],
      },
      {
        heading: '2. SAC: amortização constante e prestações decrescentes',
        body: `No Sistema de Amortização Constante (SAC), a amortização é a mesma em todos os períodos: Amortização = Principal/n. Como o saldo cai linearmente, os juros caem linearmente e as prestações formam uma progressão aritmética decrescente. No exemplo-base: amortização = 12.000/12 = R$ 1.000 por mês. Prestação do mês 1: 1.000 + 120 = R$ 1.120. Mês 2: saldo 11.000, juros 110, prestação R$ 1.110. Assim por diante, caindo R$ 10 por mês, até o mês 12: saldo inicial 1.000, juros 10, prestação R$ 1.010.\n\nTotal de juros no SAC: soma dos juros mensais 120 + 110 + ... + 10 = R$ 780. Fórmula geral: juros totais = i × Principal × (n+1)/2 = 0,01 × 12.000 × 13/2 = R$ 780. A prestação do período k é Principal/n + i × Principal × (1 − (k−1)/n).\n\nCaracterísticas para a prova: primeira prestação é a maior dos três sistemas (para mesmo principal, taxa e prazo), última é a menor, e o total de juros é o menor, porque o saldo cai mais rápido no início. É o sistema comum no financiamento habitacional brasileiro, justamente por amortizar forte desde o começo — ao custo de exigir renda maior no início.`,
        keyPoints: [
          'SAC: amortização = P/n constante; prestações decrescem em PA.',
          'Exemplo: prestações de R$ 1.120 caindo R$ 10/mês até R$ 1.010; juros totais R$ 780.',
          'Menor total de juros entre SAC, Price e SAM; maior primeira prestação.',
        ],
        codeBlock:
          'SAC — P = 12.000, n = 12, i = 1% a.m., amortização = 1.000\nMês | Saldo inicial | Juros | Prestação | Saldo final\n  1 |     12.000    |  120  |   1.120   |   11.000\n  2 |     11.000    |  110  |   1.110   |   10.000\n  ... (prestação cai 10 por mês)\n 12 |      1.000    |   10  |   1.010   |        0\nJuros totais = 780',
      },
      {
        heading: '3. Tabela Price: prestação constante e amortização crescente',
        body: `No Sistema Francês de Amortização (Tabela Price), a prestação é constante e calculada como a PMT da série postecipada: PMT = P · i/[1 − (1+i)^(−n)]. No exemplo-base: PMT = 12.000 × 0,01/[1 − 1,01^(−12)] = R$ 1.066,19 por mês. No mês 1, juros de R$ 120 e amortização de 1.066,19 − 120 = R$ 946,19, saldo de R$ 11.053,81. No mês 2, juros de R$ 110,54 e amortização de R$ 955,65. A amortização cresce geometricamente à taxa i (cada amortização é a anterior multiplicada por 1,01), enquanto os juros decrescem.\n\nTotal pago: 12 × 1.066,19 = R$ 12.794,23; juros totais de R$ 794,23 — mais que os R$ 780 do SAC, porque no início amortiza-se menos (946,19 contra 1.000) e o saldo permanece maior por mais tempo. A última prestação da Price (1.066,19) é maior que a última do SAC (1.010), e a primeira é menor que a primeira do SAC (1.120): as prestações se cruzam ao longo do contrato.\n\nA Price é o sistema típico de financiamento de veículos e crédito ao consumidor, pela previsibilidade da parcela. Atenção ao enunciado: “tabela Price” com capitalização mensal usa a taxa mensal efetiva; se a taxa dada for nominal anual com capitalização mensal, converta antes (divida por 12 para achar a mensal nominal e use-a como efetiva mensal, como no tópico anterior).`,
        keyPoints: [
          'Price: prestação constante PMT = P·i/[1−(1+i)^(−n)]; no exemplo, R$ 1.066,19.',
          'Amortização cresce à taxa i; juros decrescem. Juros totais R$ 794,23 > SAC.',
          'Primeira prestação menor que a do SAC; última, maior.',
        ],
        codeBlock:
          'Price — P = 12.000, n = 12, i = 1% a.m., PMT = 1.066,19\nMês | Saldo inicial | Juros  | Amortização | Saldo final\n  1 |     12.000,00 | 120,00 |    946,19   |  11.053,81\n  2 |     11.053,81 | 110,54 |    955,65   |  10.098,17\n  ... (amortização cresce 1% ao mês)\n 12 |      1.055,63 |  10,56 |  1.055,63   |       0,00\nJuros totais = 794,23',
      },
      {
        heading: '4. SAM e a comparação honesta entre os três sistemas',
        body: `O Sistema de Amortização Misto (SAM) é a média aritmética entre SAC e Price: a prestação de cada período é a média das prestações do SAC e da Price naquele período (equivalentemente, a amortização é a média das amortizações). No exemplo-base: prestação do mês 1 = (1.120 + 1.066,19)/2 = R$ 1.093,09; do mês 12 = (1.010 + 1.066,19)/2 = R$ 1.038,09. Os juros totais ficam entre os dois sistemas: (780 + 794,23)/2 = R$ 787,11, pois o saldo do SAM é, período a período, a média dos saldos.\n\nComparação para mesmo principal, taxa e prazo: primeira prestação — SAC > SAM > Price; última prestação — Price > SAM > SAC; total de juros — Price > SAM > SAC; velocidade de queda do saldo — SAC mais rápido no início. Nenhum sistema é “mais justo” em valor presente: descontadas à taxa do contrato, as três séries de prestações valem exatamente o principal. A diferença é de fluxo de caixa e de total nominal de juros.\n\nQuestões de comparação pedem exatamente essas ordenações ou um valor específico (prestação do mês k, saldo após k pagamentos, total de juros). Monte só o trecho necessário da tabela: para o saldo após k pagamentos no SAC, Saldo = P(1 − k/n); na Price, o saldo é o VP das prestações restantes, PMT · [1 − (1+i)^(−(n−k))]/i. Não construa a tabela inteira se a pergunta é pontual.`,
        keyPoints: [
          'SAM: prestação é a média entre SAC e Price em cada período; juros totais intermediários.',
          '1ª prestação: SAC > SAM > Price. Juros totais: Price > SAM > SAC.',
          'Em valor presente à taxa do contrato, os três sistemas equivalem ao principal.',
        ],
      },
      {
        heading: '5. VPL, TIR e payback: avaliar investimentos',
        body: `Valor Presente Líquido (VPL) é a soma de todos os fluxos do projeto descontados à taxa de atratividade (custo de capital), incluindo o investimento inicial negativo: VPL = Σ FC_t/(1+i)^t. Se VPL > 0, o projeto cria valor acima da taxa exigida e deve ser aceito; VPL = 0, indiferença; VPL < 0, rejeita-se. Exemplo: investir R$ 10.000 hoje para receber R$ 6.000 em 1 ano e R$ 6.000 em 2 anos, com taxa de 10% ao ano: VPL = −10.000 + 6.000/1,10 + 6.000/1,21 = −10.000 + 5.454,55 + 4.958,68 = R$ 413,22. Positivo: aceita-se.\n\nTaxa Interna de Retorno (TIR) é a taxa que zera o VPL. No exemplo, resolver −10.000 + 6.000/(1+r) + 6.000/(1+r)^2 = 0 dá r ≈ 13,07% ao ano. Como a TIR (13,07%) supera a taxa de atratividade (10%), aceita-se — mesmo veredito do VPL, como deve ser em projeto convencional (um investimento inicial seguido de recebimentos). Em projetos mutuamente excludentes, o VPL manda: pode haver conflito de ranking com a TIR quando os projetos têm escalas ou prazos diferentes, e a FGV cobra saber que o critério correto é o VPL. Fluxos com mais de uma troca de sinal podem ter múltiplas TIRs ou nenhuma.\n\nPayback simples é o tempo para recuperar o investimento somando fluxos nominais; payback descontado soma fluxos descontados. Investir R$ 10.000 e receber R$ 4.000 por ano: payback simples de 2,5 anos. A 10% ao ano, os fluxos descontados são 3.636,36 + 3.305,79 + 3.005,26 = 9.947,41 em 3 anos — ainda não recuperou; o payback descontado passa de 3 anos. Payback mede liquidez/risco, mas ignora fluxos após a recuperação e, no simples, o valor do dinheiro no tempo: é critério complementar, não substitui o VPL.`,
        keyPoints: [
          'VPL > 0 aceita; é o critério soberano entre projetos excludentes.',
          'Exemplo: VPL = R$ 413,22 a 10% a.a.; TIR ≈ 13,07% a.a. > 10%, mesmo veredito.',
          'Payback descontado ≥ payback simples; payback ignora fluxos posteriores à recuperação.',
        ],
        codeBlock:
          'Projeto: -10.000 hoje; +6.000 em 1 ano; +6.000 em 2 anos; i = 10% a.a.\nVPL = -10.000 + 6.000/1,10 + 6.000/1,21\n    = -10.000 + 5.454,55 + 4.958,68 = +413,22  → aceitar\nTIR: taxa que zera o VPL ≈ 13,07% a.a. > 10%   → aceitar',
      },
      {
        heading: '6. Inflação, indexação e custo efetivo: o contexto econômico-financeiro',
        body: `Inflação corrói poder de compra: com inflação de 25% no período, R$ 1.000 guardados sem rendimento passam a comprar o que antes custava 1.000/1,25 = R$ 800 — perda de 20% do poder de compra, não de 25%. A assimetria é a mesma da taxa real: dividir por (1+inflação), não subtrair a inflação. Para manter o poder de compra, o rendimento aparente precisa igualar a inflação; para ganhar 5% reais com inflação de 6%, o aparente deve ser 1,05 × 1,06 − 1 = 11,30%.\n\nIndexação corrige o saldo ou a prestação por um índice (IPCA, TR, IGP-M) antes de aplicar os juros do período. Saldo de R$ 10.000 corrigido por 5% e depois com juros de 1%: 10.000 × 1,05 × 1,01 = R$ 10.605, custo total de 6,05% no período — de novo, multiplica-se (1+índice)(1+juros), não se somam as taxas. Em financiamentos indexados, a prestação pode subir mesmo no SAC, se a correção do saldo superar a amortização do mês.\n\nCusto efetivo total (CET) é a taxa que iguala o valor efetivamente recebido pelo tomador ao fluxo de pagamentos, incluindo taxas, seguros e despesas. Se o tomador recebe líquidos R$ 9.500 (descontados R$ 500 de taxas de um empréstimo de R$ 10.000) e paga R$ 11.000 em um ano, o custo efetivo é 11.000/9.500 − 1 = 15,79% ao ano, bem acima dos 10% que a conta ingênua sobre R$ 10.000 sugeriria. Comparar operações pelo CET, e não pela taxa anunciada, é a aplicação prática de tudo o que este bloco ensinou: equivalência de capitais com todos os fluxos na mesa.`,
        keyPoints: [
          'Inflação de 25% reduz o poder de compra de R$ 1.000 para R$ 800 (perda de 20%).',
          'Indexação: saldo × (1+índice) × (1+juros); 5% + 1% = 6,05%, não 6%.',
          'CET inclui taxas e seguros: receber 9.500 e pagar 11.000 em 1 ano = 15,79% a.a.',
        ],
      },
    ],
    glossary: [
      { term: 'Amortização', definition: 'Parte da prestação que reduz o saldo devedor; prestação = amortização + juros do período.' },
      { term: 'SAC / Price / SAM', definition: 'Amortização constante; prestação constante; e a média dos dois, período a período.' },
      { term: 'VPL', definition: 'Soma dos fluxos do projeto descontados à taxa de atratividade; positivo indica criação de valor.' },
      { term: 'TIR', definition: 'Taxa de desconto que torna o VPL igual a zero.' },
      { term: 'Custo efetivo total (CET)', definition: 'Taxa que iguala o valor líquido recebido ao fluxo de pagamentos, com taxas e seguros incluídos.' },
    ],
    concreteExample: {
      title: 'Questão estilo FGV: primeira e última prestações no SAC',
      scenario:
        'Um financiamento de R$ 60.000 será pago pelo SAC em 10 prestações mensais, à taxa de 2% ao mês. A primeira e a última prestações são, respectivamente: (A) R$ 7.200 e R$ 6.120 (B) R$ 6.720 e R$ 6.120 (C) R$ 7.200 e R$ 6.000 (D) R$ 6.120 e R$ 7.200.',
      resolution:
        'Passo 1: amortização constante = 60.000/10 = R$ 6.000. Passo 2: primeira prestação = 6.000 + 2% de 60.000 = 6.000 + 1.200 = R$ 7.200. Passo 3: na última, o saldo inicial é a própria amortização, R$ 6.000; juros = 2% de 6.000 = R$ 120; prestação = 6.000 + 120 = R$ 6.120. As prestações caem R$ 120 por mês (2% da amortização). Gabarito: A.',
    },
    trap: 'A FGV afirma que “a Tabela Price é mais cara porque a prestação é constante” ou que “o SAC cobra juros menores porque a taxa é menor”. A taxa é a mesma; o que muda é a velocidade de amortização. E em valor presente à taxa do contrato, os dois sistemas valem o mesmo principal — a diferença está no total nominal de juros e no fluxo de caixa, não numa suposta taxa escondida.',
    activities: [
      {
        id: 'bcb-rlm5-a1',
        type: 'quiz',
        prompt: 'Para o mesmo principal, taxa e prazo, o total de juros pagos é:',
        options: [
          'maior no SAC que na Price.',
          'igual nos três sistemas.',
          'maior na Price que no SAC, com o SAM intermediário.',
          'menor no SAM que no SAC.',
        ],
        correctIndex: 2,
        feedback:
          'No SAC amortiza-se mais no início, o saldo cai mais rápido e os juros totais são menores. Na Price, a amortização inicial é menor e o saldo fica maior por mais tempo, gerando mais juros; o SAM, média dos dois, fica no meio também no total de juros.',
      },
      {
        id: 'bcb-rlm5-a2',
        type: 'quiz',
        prompt: 'Um projeto exige R$ 5.000 hoje e retorna R$ 3.000 em 1 ano e R$ 3.000 em 2 anos. Com taxa de atratividade de 10% ao ano, o VPL é aproximadamente:',
        options: [
          'R$ 206,61',
          'R$ 1.000,00',
          '−R$ 206,61',
          'R$ 454,55',
        ],
        correctIndex: 0,
        feedback:
          'VPL = −5.000 + 3.000/1,10 + 3.000/1,21 = −5.000 + 2.727,27 + 2.479,34 = R$ 206,61. Positivo, o projeto cria valor acima dos 10% exigidos. Somar os retornos sem descontar daria R$ 1.000, que ignora o valor do dinheiro no tempo.',
      },
      {
        id: 'bcb-rlm5-a3',
        type: 'caso_pratico',
        prompt: 'Investir R$ 1.000 hoje para receber R$ 1.150 em um ano corresponde a uma TIR de:',
        options: ['13,04% ao ano', '15,00% ao ano', '1,15% ao ano', '150,00% ao ano'],
        correctIndex: 1,
        feedback:
          'A TIR zera o VPL: −1.000 + 1.150/(1+r) = 0 ⇒ 1+r = 1,15 ⇒ r = 15% ao ano. Se a taxa de atratividade for menor que 15%, o VPL será positivo e o projeto deve ser aceito; se for maior, rejeita-se.',
      },
      {
        id: 'bcb-rlm5-a4',
        type: 'quiz',
        prompt: 'Com inflação de 25% no período, R$ 1.000 mantidos sem rendimento passam a ter poder de compra equivalente a:',
        options: [
          'R$ 750,00',
          'R$ 975,00',
          'R$ 1.250,00',
          'R$ 800,00',
        ],
        correctIndex: 3,
        feedback:
          'Poder de compra se corrige dividindo por (1+inflação): 1.000/1,25 = R$ 800, uma perda de 20%. Subtrair 25% de 1.000 daria R$ 750, que é o erro simétrico ao de calcular taxa real por subtração.',
      },
    ],
  },
};
