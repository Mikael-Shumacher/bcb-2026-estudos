import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado de Língua Portuguesa — IBGE Recenseador
 * (Censo Agro 2027, Edital 03/2026, banca Cesgranrio, nível médio).
 * Cada tópico (LP1–LP11) foi escrito de forma específica: regras completas
 * do recorte do edital, exemplos de campo e gerais, pegadinha da banca e
 * quatro atividades de fixação com gabarito comentado.
 */
export const IBGE_DEEP_PORTUGUES: IbgeDeepContentMap = {
  // ---------------------------------------------------------------- LP1
  'ibge-rec-pt-01': {
    readTimeMin: 16,
    sections: [
      {
        heading: '1. O que a Cesgranrio realmente cobra em compreensão de texto',
        body: `Na prova do Recenseador, compreensão de texto não é "ler e achar bonito": é uma habilidade de precisão. A banca apresenta um texto curto (notícia, trecho de manual, campanha institucional, crônica, dados sobre agricultura) e pergunta pelo tema central, pela finalidade, por uma informação explícita ou por uma conclusão que o texto autoriza. Quem erra, em geral, não erra por não saber português — erra porque escolheu uma alternativa que parece verdade no mundo real, mas que o texto não afirmou.\n\nGuarde esta distinção, que decide metade das questões: compreensão é o que está dito (ou necessariamente implicado) no texto; interpretação extrapolada é o que você acrescenta com base na sua experiência. Se o texto diz "a coleta nas áreas rurais começa em março", você pode afirmar o início em março, mas não pode concluir que "a coleta será concluída em junho" nem que "março foi escolhido por ser época de seca" — o texto não disse isso, por mais plausível que pareça.\n\nA Cesgranrio monta as alternativas erradas com três receitas recorrentes: (a) repetir palavras do texto, mas trocar a relação entre elas ("o recenseador visita o produtor" vira "o produtor visita o recenseador"); (b) exagerar com palavras absolutas — sempre, nunca, todos, nenhum, exclusivamente — quando o texto foi moderado ("em geral", "na maioria dos casos"); (c) trazer uma informação verdadeira sobre o assunto, mas ausente do texto. Aprender a reconhecer essas três receitas é o coração deste tópico.`,
        keyPoints: [
          'Compreensão = o que o texto afirma ou implica necessariamente; o resto é suposição sua.',
          'Alternativa com palavras do texto pode estar errada se a relação entre elas foi invertida.',
          'Desconfie de sempre/nunca/todos/exclusivamente quando o texto usou termos moderados.',
        ],
        callout:
          'Pegadinha clássica: a alternativa "copia" um trecho do texto, mas troca quem faz a ação ou transforma uma possibilidade ("pode") em certeza ("vai"). Leia a alternativa inteira, não só as palavras familiares.',
      },
      {
        heading: '2. Método de leitura em quatro passagens',
        body: `Primeira passagem — o enunciado antes do texto. Leia a pergunta e sublinhe o comando: o texto afirma que...? Segundo o texto, é correto dizer que...? A finalidade do texto é...? Cada comando pede uma operação diferente. Se a pergunta é sobre finalidade, você procura para que o texto foi escrito (informar, convencer, orientar, divertir), e não um detalhe isolado.\n\nSegunda passagem — leitura global sem parar nos detalhes. Ao terminar, responda em uma frase: "este texto fala de ___ para ___". Se você não consegue completar, releia o primeiro e o último parágrafo, onde costumam estar a apresentação do tema e a conclusão. Terceira passagem — leitura dirigida: volte ao trecho que responde à pergunta e confronte cada alternativa com ele, palavra por palavra. Quarta passagem — eliminação: risque as alternativas que exageram, invertem ou acrescentam informação; a que sobrar, mesmo que não seja "perfeita", é a resposta.\n\nEsse método parece lento, mas é o contrário: ele evita a releitura desorganizada. Na prova, você terá cerca de 15 questões de português; gastar 40 segundos lendo o comando e o texto com atenção economiza os minutos que você perderia relendo tudo a cada alternativa.`,
        keyPoints: [
          '1) Leia o comando da questão; 2) leia o texto buscando tema e finalidade; 3) volte ao trecho exato; 4) elimine exageros, inversões e acréscimos.',
          'Tema se resume em uma frase: "fala de ___ para ___".',
          'Primeiro e último parágrafos concentram tema e conclusão.',
        ],
      },
      {
        heading: '3. Tema, ideia principal e informações secundárias',
        body: `Tema é o assunto geral (ex.: a importância do Censo Agro para conhecer o campo brasileiro). Ideia principal é o que o autor afirma sobre esse tema (ex.: sem dados atualizados, as políticas para o campo ficam defasadas). Informação secundária é o exemplo, o número, o caso concreto que ilustra a ideia — importante para a argumentação, mas não é a resposta quando a pergunta pede a ideia central.\n\nTeste prático: se você retirar um exemplo do texto, o texto continua fazendo sentido? Se sim, era informação secundária. Se retirar a ideia principal, o texto desmorona. A Cesgranrio adora colocar, como alternativa, um exemplo do texto travestido de ideia principal: o texto fala da modernização da agricultura e cita tratores com GPS; a alternativa diz que "o texto trata dos tratores com GPS". É verdade que eles aparecem — mas são ilustração, não tema.\n\nOutro cuidado: título não é tema automaticamente. Um título pode ser chamativo, irônico ou parcial. Confirme sempre no corpo do texto, especialmente nas frases que se repetem com outras palavras ao longo dos parágrafos — a repetição de uma ideia é o sinal mais confiável de que ela é central.`,
        keyPoints: [
          'Tema = assunto; ideia principal = o que se afirma sobre o assunto; exemplo = ilustração removível.',
          'Se tirar o trecho e o texto sobrevive, era detalhe secundário.',
          'Ideia repetida em vários parágrafos = ideia central.',
        ],
      },
      {
        heading: '4. Informação explícita, inferência autorizada e extrapolação',
        body: `Informação explícita está escrita com todas as letras: "o questionário tem 40 perguntas". Inferência autorizada não está escrita, mas decorre necessariamente do que está: se o texto diz que "a entrevista dura, em média, 20 minutos e o recenseador visita 8 estabelecimentos por dia", pode-se inferir que ele passa cerca de 2h40 entrevistando por dia — é conta, não chute. Extrapolação é o salto sem apoio: concluir que "o trabalho é cansativo" ou que "os produtores gostam de responder".\n\nA fronteira entre inferência e extrapolação se testa com a pergunta: "o texto me obriga a concluir isso, ou apenas permite imaginar?" Se outra conclusão também é compatível com o texto, a sua não é obrigatória — e a alternativa está errada. Expressões como "depreende-se", "conclui-se", "infere-se" no enunciado indicam que a resposta é uma inferência, mas ela continua precisando de apoio textual firme.\n\nPreste atenção especial aos modalizadores: pode, deve, tende a, em geral, provavelmente. Eles marcam o grau de certeza do autor. Se o texto diz "a estiagem pode reduzir a safra", a alternativa correta preserva o "pode"; a errada troca por "reduzirá" ou "sempre reduz". A banca cobra essa precisão de leitura o tempo todo.`,
        keyPoints: [
          'Explícito: está escrito. Inferência: decorre necessariamente. Extrapolação: você imaginou.',
          'Teste: "o texto me obriga a concluir isso?" Se não obriga, elimine.',
          'Preserve os modalizadores: pode ≠ vai; em geral ≠ sempre.',
        ],
        callout:
          'Quando duas alternativas parecem certas, a correta costuma ser a mais moderada e a mais colada ao texto; a errada costuma ser a mais "bonita" e geral.',
      },
      {
        heading: '5. Finalidade, público e tom do texto',
        body: `Todo texto foi escrito para alguém e para algum fim. Um manual de campo orienta procedimentos (verbos no imperativo: confira, registre, transmita). Uma campanha institucional convence e mobiliza ("receba bem o recenseador"). Uma notícia informa fatos recentes com dados e fontes. Um artigo de opinião defende um ponto de vista com argumentos. Identificar o gênero e a finalidade resolve questões inteiras sem precisar caçar detalhes.\n\nSinais de finalidade: verbos no imperativo e listas de passos indicam instrução; adjetivos valorativos ("fundamental", "lamentável") e primeira pessoa indicam opinião; datas, números e citações de fontes indicam informação jornalística; perguntas retóricas e apelo ao leitor indicam persuasão. O tom também conta: um texto irônico afirma o contrário do que pensa — se o autor escreve "que maravilha, mais uma estrada esburacada", a compreensão correta é de crítica, não de elogio.\n\nNas questões de finalidade, as alternativas erradas costumam descrever um efeito possível, mas não o objetivo central: um texto que orienta o recenseador sobre sigilo também "informa sobre a lei", mas sua finalidade é orientar a conduta. Pergunte-se: se este texto cumprisse perfeitamente seu papel, o que o leitor faria ou pensaria depois de lê-lo?`,
        keyPoints: [
          'Imperativo + passos = instruir; adjetivos valorativos = opinar; dados e fontes = informar; apelo = persuadir.',
          'Ironia inverte o sentido literal: leia o tom, não só as palavras.',
          'Finalidade é o efeito central pretendido, não um efeito colateral.',
        ],
      },
      {
        heading: '6. Relações entre partes do texto: causa, oposição, conclusão',
        body: `Compreender é também entender como as ideias se ligam. Os conectivos são as placas dessa ligação: porque, já que, pois indicam causa; por isso, portanto, logo indicam consequência/conclusão; mas, porém, embora, apesar de indicam oposição ou concessão; além disso, também indicam acréscimo; ou seja, isto é indicam explicação/reformulação. Muitas questões perguntam exatamente isso: "a relação entre o segundo e o primeiro parágrafo é de...".\n\nExemplo de campo: "A estrada estava intransitável após a chuva. Por isso, a equipe adiou a visita aos sítios do fundo do vale." A relação é de consequência: a chuva é a causa, o adiamento é o efeito. Se a alternativa disser que o segundo período "apresenta uma causa", ela inverteu a direção — erro típico. Treine perguntar: qual parte é a causa e qual é o efeito? Quem concede e quem contraria?\n\nA concessão merece atenção: em "embora o acesso fosse difícil, todos os estabelecimentos foram visitados", o autor reconhece um obstáculo (concessão) e afirma que, apesar dele, o fato ocorreu. Alternativas erradas costumam transformar concessão em causa ("foram visitados porque o acesso era difícil"), o que muda completamente o sentido.`,
        keyPoints: [
          'porque/pois = causa; por isso/portanto = consequência; mas/embora = oposição/concessão.',
          'Identifique a direção: o que é causa e o que é efeito.',
          'Concessão reconhece obstáculo sem impedir o fato principal.',
        ],
        codeBlock: `CAUSA: porque, já que, pois, uma vez que
CONSEQUÊNCIA: por isso, portanto, logo, assim
OPOSIÇÃO: mas, porém, contudo, entretanto
CONCESSÃO: embora, apesar de, ainda que, mesmo que
ACRÉSCIMO: além disso, também, ademais
EXPLICAÇÃO: ou seja, isto é, a saber`,
      },
    ],
    glossary: [
      { term: 'Tema', definition: 'Assunto geral de que o texto trata.', example: 'Tema: a coleta do Censo Agro nas áreas rurais.' },
      { term: 'Inferência', definition: 'Conclusão que decorre necessariamente das informações do texto, embora não esteja escrita com todas as letras.', example: 'Se cada entrevista dura 20 min e são 8 por dia, infere-se 2h40 de entrevistas diárias.' },
      { term: 'Extrapolação', definition: 'Conclusão sem apoio no texto, baseada em suposição do leitor.', example: 'Concluir que os produtores "adoram" o censo quando o texto só diz que eles responderam.' },
      { term: 'Modalizador', definition: 'Palavra que marca o grau de certeza ou a atitude do autor (pode, deve, provavelmente, em geral).', example: '"A seca pode reduzir a safra" é menos categórico que "reduzirá".' },
      { term: 'Finalidade', definition: 'Objetivo comunicativo do texto: informar, orientar, convencer, divertir etc.', example: 'Um manual de campo tem a finalidade de orientar procedimentos.' },
    ],
    concreteExample: {
      title: 'Questão resolvida: inferência ou extrapolação?',
      scenario:
        'Texto: "Para reduzir as recusas, o IBGE passou a divulgar, nas rádios locais, os dias em que as equipes estariam em cada comunidade rural. Nos municípios onde a divulgação ocorreu, o número de estabelecimentos que precisaram de uma segunda visita caiu pela metade." Pergunta: de acordo com o texto, é correto afirmar que: (A) a divulgação no rádio eliminou as recusas; (B) a divulgação contribuiu para diminuir as revisitas; (C) as rádios locais são o meio mais eficaz de comunicação no campo; (D) todos os municípios divulgaram os dias de visita.',
      resolution:
        'Passo 1 — comando: "de acordo com o texto", ou seja, só vale o que o texto sustenta. Passo 2 — o que o texto afirma: houve divulgação em rádios locais e, onde ela ocorreu, as segundas visitas caíram pela metade. Passo 3 — teste cada alternativa: (A) "eliminou as recusas" exagera: caiu pela metade ≠ eliminou, e o texto fala de revisitas, não de recusas zeradas. (C) "meio mais eficaz" é comparação que o texto não faz — extrapolação. (D) "todos os municípios" contradiz o "nos municípios onde a divulgação ocorreu", que implica que nem todos divulgaram. (B) reproduz fielmente a relação afirmada, com verbo moderado ("contribuiu para diminuir"). Gabarito: B. Repare: a correta é a alternativa mais colada ao texto e sem palavras absolutas.',
    },
    trap:
      'A Cesgranrio coloca uma alternativa que copia palavras do texto, mas inverte a relação (causa vira efeito, quem age vira quem sofre) ou troca um modalizador ("pode", "em geral") por certeza absoluta ("sempre", "todos"). Quem lê só as palavras familiares marca a errada; quem confere a relação inteira acerta.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-01-1',
        type: 'quiz',
        prompt:
          'Texto: "O recenseador deve retornar ao estabelecimento quando o produtor não for encontrado na primeira visita. Em áreas de difícil acesso, esse retorno pode levar dias, pois depende das condições das estradas." De acordo com o texto, é correto afirmar que:',
        options: [
          'o retorno ao estabelecimento é dispensável em áreas de difícil acesso.',
          'o recenseador deve aguardar o produtor procurá-lo no posto censitário.',
          'o produtor nunca é encontrado na primeira visita em áreas rurais.',
          'as condições das estradas podem atrasar a nova visita ao produtor.',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — o texto diz que o retorno "pode levar dias, pois depende das condições das estradas", ou seja, a estrada pode atrasar a revisita. A erra porque o retorno continua obrigatório ("deve retornar"); o texto não dispensa ninguém. C exagera com "nunca", quando o texto trata de uma possibilidade. B inventa um procedimento que o texto não menciona (extrapolação).',
      },
      {
        id: 'fix-ibge-rec-pt-01-2',
        type: 'quiz',
        prompt:
          'Texto: "Embora a propriedade fosse pequena, a família cultivava mandioca, feijão e hortaliças, garantindo a maior parte da alimentação da casa." A relação expressa por "embora" é de:',
        options: [
          'causa: a família cultivava porque a propriedade era pequena.',
          'conclusão: portanto, a propriedade era pequena.',
          'concessão: apesar de pequena, a propriedade produzia alimentos variados.',
          'condição: a família só cultivaria se a propriedade fosse pequena.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — "embora" introduz concessão: reconhece-se um obstáculo (propriedade pequena) que não impede o fato principal (produção variada). A inverte a lógica, transformando concessão em causa. B trata como conclusão, mas nada é concluído a partir do tamanho. D lê como condição ("se"), sentido que "embora" não tem.',
      },
      {
        id: 'fix-ibge-rec-pt-01-3',
        type: 'quiz',
        prompt:
          'Um texto de campanha diz: "Receba bem o recenseador! Ele percorre estradas de terra, enfrenta sol e chuva para que o Brasil conheça o seu campo. Abra a porteira para o Censo Agro." A finalidade predominante desse texto é:',
        options: [
          'persuadir os produtores a colaborar com a coleta.',
          'instruir o recenseador sobre os procedimentos de campo.',
          'informar os resultados já obtidos pelo Censo Agro.',
          'criticar as condições das estradas rurais brasileiras.',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — imperativos dirigidos ao produtor ("receba bem", "abra a porteira") e apelo emocional indicam persuasão/mobilização. B erra no destinatário: quem recebe ordens é o produtor, não o recenseador. C não se sustenta: não há nenhum resultado ou dado no texto. D confunde um elemento de apelo (estradas de terra) com o objetivo central.',
      },
      {
        id: 'fix-ibge-rec-pt-01-4',
        type: 'quiz',
        prompt:
          'Texto: "Nos últimos anos, muitos jovens deixaram as comunidades rurais em busca de emprego nas cidades. Com isso, a mão de obra para a colheita ficou mais escassa e os produtores passaram a contratar trabalhadores de municípios vizinhos." Infere-se do texto que:',
        options: [
          'a contratação de trabalhadores de fora foi uma consequência da escassez local de mão de obra.',
          'os jovens preferem a vida urbana à vida no campo em todos os aspectos.',
          'os municípios vizinhos têm excesso de trabalhadores rurais.',
          'a colheita deixou de ser realizada nas comunidades citadas.',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — a cadeia do texto é: saída dos jovens → escassez de mão de obra → contratação de fora; logo, a contratação decorre da escassez. B extrapola: o texto fala de busca de emprego, não de preferência "em todos os aspectos". C supõe excesso nos vizinhos, algo não afirmado. D contradiz o texto: a colheita continuou, com trabalhadores contratados.',
      },
    ],
  },

  // ---------------------------------------------------------------- LP2
  'ibge-rec-pt-02': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. O sentido mora no contexto, não no dicionário isolado',
        body: `A Cesgranrio raramente pergunta "o que significa a palavra X?" no vazio. Ela coloca a palavra numa frase e pergunta pelo sentido que ela tem ali — e pelas palavras que poderiam substituí-la sem alterar o sentido. Isso muda tudo: "banco" pode ser assento, instituição financeira ou banco de dados; "manga" pode ser fruta ou parte da camisa; "capital" pode ser cidade-sede, dinheiro ou letra maiúscula. Quem decora um único significado tropeça.\n\nO procedimento é simples e poderoso: releia a frase substituindo a palavra destacada por cada alternativa e verifique qual mantém o sentido e a correção da frase. Se a frase é "o acesso à área era restrito aos moradores", testar "limitado" funciona; testar "pequeno" ou "proibido" distorce. A substituição é o teste definitivo de sinonímia contextual.\n\nAtenção também ao registro e à carga valorativa: "magro", "esbelto" e "esquelético" apontam para a mesma característica, mas com avaliações diferentes (neutra, positiva, negativa). Em texto de opinião, trocar um pelo outro muda a posição do autor — e a banca cobra exatamente essa nuance.`,
        keyPoints: [
          'Sinônimo válido é o que substitui a palavra na frase sem mudar sentido nem correção.',
          'Teste cada alternativa dentro da frase original.',
          'Palavras "parecidas" podem diferir na carga valorativa (positiva/negativa).',
        ],
      },
      {
        heading: '2. Sinônimos: semelhança aproximada, nunca identidade total',
        body: `Sinônimos são palavras de sentidos iguais ou muito próximos: iniciar/começar, concluir/terminar, residência/moradia, auxílio/ajuda. Mas sinônimo perfeito, intercambiável em qualquer contexto, praticamente não existe. "Ele morreu" e "ele faleceu" dizem o mesmo fato, mas "faleceu" é formal e respeitoso; "o motor morreu" não vira "o motor faleceu". O contexto seleciona qual sinônimo cabe.\n\nA banca explora três armadilhas: o sinônimo de outro sentido da palavra (para "manga" fruta, oferece "camisa"); o sinônimo parcial que muda a intensidade ("cansado" por "exausto" nem sempre equivale); e a palavra do mesmo campo semântico, mas não sinônima ("rio", "lago" e "represa" são do mesmo campo, não sinônimos). Campo semântico é o conjunto de palavras de um mesmo tema — não confunda com sinonímia.\n\nExemplos úteis do universo do censo: recensear = levantar dados/entrevistar para o censo (não é "visitar" em geral); estabelecimento agropecuário ≈ unidade de produção rural; sigilo = confidencialidade/reserva; divulgar = tornar público (antônimo de sigilo, não sinônimo); abranger = incluir/compreender; estimar = calcular aproximadamente/avaliar.`,
        keyPoints: [
          'Não existe sinônimo perfeito para todos os contextos; a frase decide.',
          'Mesmo campo semântico (rio/lago/represa) não é sinonímia.',
          'Intensidade importa: cansado ≠ exausto em qualquer frase.',
        ],
        callout:
          'Se duas alternativas parecem sinônimas, procure a que preserva também a intensidade e o tom da palavra original — é aí que a banca esconde a diferença.',
      },
      {
        heading: '3. Antônimos: oposição também depende do contexto',
        body: `Antônimos expressam sentidos opostos: amplo/restrito, incluir/excluir, público/privado, anterior/posterior, escasso/abundante. Assim como os sinônimos, dependem do contexto: o antônimo de "claro" pode ser "escuro" (luz), "confuso" (explicação) ou "turvo" (água). O antônimo de "alto" pode ser "baixo" (altura), "fraco" (som) ou "pequeno" (preço, em "preço alto/baixo" — repare que preço "baixo" é o oposto contextual).\n\nHá tipos de oposição que ajudam a não errar: opostos graduáveis admitem meio-termo (quente/frio — existe o morno; grande/pequeno); opostos complementares não admitem meio-termo (vivo/morto, presente/ausente, par/ímpar); opostos recíprocos se definem um pelo outro (comprar/vender, pai/filho, dar/receber). A banca pode oferecer um "quase antônimo": para "abundante", oferece "pouco" (que é quantidade, não qualidade oposta direta — o antônimo é "escasso").\n\nCuidado com a negação disfarçada: o antônimo de "permitido" é "proibido", não "não permitido" em questão de vocabulário — e "incomum" é antônimo de "comum", formado por prefixo. Prefixos de negação (in-, im-, des-, a-) criam muitos antônimos: capaz/incapaz, possível/impossível, fazer/desfazer, típico/atípico.`,
        keyPoints: [
          'O antônimo certo depende do sentido usado na frase: claro × escuro/confuso/turvo.',
          'Graduáveis têm meio-termo; complementares, não; recíprocos se definem mutuamente.',
          'Prefixos in-/im-/des-/a- formam antônimos frequentes em prova.',
        ],
      },
      {
        heading: '4. Homônimos: mesma forma ou mesmo som, sentidos diferentes',
        body: `Homônimos são palavras que têm a mesma grafia e/ou a mesma pronúncia, mas sentidos diferentes. Dividem-se em três grupos. Homônimos perfeitos: mesma grafia e mesma pronúncia — manga (fruta/parte da camisa), banco (assento/instituição), capital (cidade/dinheiro), pena (pluma/punição/dó), são (verbo ser/sadio/santo). Homófonos: mesma pronúncia, grafia diferente — sessão (reunião), seção (parte/divisão) e cessão (ato de ceder); conserto (reparo) e concerto (apresentação musical); cela (quarto de prisão/convento) e sela (arreio do cavalo); acento (sinal gráfico) e assento (lugar de sentar). Homógrafos: mesma grafia, pronúncia diferente — colher (verbo, "colhêr") e colher (talher, "colhér"); sede (vontade de beber, "sêde") e sede (local principal, "séde"); jogo (substantivo, "jôgo") e jogo (verbo jogar, "jógo").\n\nNão confunda homonímia com polissemia. Na polissemia, uma mesma palavra tem vários sentidos ligados entre si por uma ideia comum: "cabeça" (do corpo, do prego, do grupo — ideia de extremidade/comando); "pé" (do corpo, da mesa, da montanha). Na homonímia, são palavras distintas que coincidem na forma, sem ligação de sentido (manga fruta não tem relação com manga da camisa). A distinção aparece em questões conceituais.\n\nPara a prova, o que mais cai é o uso correto dos homófonos em frase: escolher entre sessão/seção/cessão, conserto/concerto, cela/sela, acento/assento, cumprimento (saudação/ato de cumprir) e comprimento (extensão), descrição (ato de descrever) e discrição (reserva), ratificar (confirmar) e retificar (corrigir) — estes últimos são parônimos, tema da próxima seção.`,
        keyPoints: [
          'Perfeitos: mesma grafia e pronúncia (manga, banco, pena).',
          'Homófonos: mesmo som, grafia diferente (sessão/seção/cessão).',
          'Homógrafos: mesma grafia, pronúncia diferente (sede/sede, colher/colher).',
          'Polissemia = sentidos ligados; homonímia = palavras distintas com a mesma forma.',
        ],
        codeBlock: `HOMÓFONOS QUE CAEM SEMPRE:
sessão = reunião | seção = parte, divisão | cessão = ato de ceder
conserto = reparo | concerto = apresentação musical
cela = prisão/quarto | sela = arreio do cavalo
acento = sinal gráfico | assento = lugar de sentar
cumprimento = saudação | comprimento = extensão
descrição = ato de descrever | discrição = reserva, sigilo`,
      },
      {
        heading: '5. Parônimos: parecidas na forma, diferentes no sentido',
        body: `Parônimos são palavras parecidas na grafia e na pronúncia, mas com sentidos diferentes — e são a matéria-prima das pegadinhas de vocabulário. A lista que você precisa dominar: ratificar (confirmar) × retificar (corrigir); eminente (ilustre, elevado) × iminente (prestes a acontecer); flagrante (evidente, no ato) × fragrante (perfumado); comprimento (extensão) × cumprimento (saudação); descrição (descrever) × discrição (reserva); tráfego (trânsito) × tráfico (comércio ilegal); infligir (aplicar pena) × infringir (violar regra); emergir (vir à tona) × imergir (mergulhar); descriminar (inocentar) × discriminar (distinguir/preconceito); mandado (ordem judicial) × mandato (período de cargo); cavaleiro (quem monta) × cavalheiro (homem cortês).\n\nA técnica para não confundir é amarrar cada palavra a uma imagem ou a uma palavra da mesma família: retificar lembra "reto" (endireitar, corrigir); ratificar lembra "rato"? Não — lembra "confirmar com assinatura". Eminente lembra "eminência" (altura, destaque); iminente lembra "imediatamente" (vai acontecer já). Infringir lembra "infração" (violar); infligir é aplicar castigo.\n\nEm frase de campo: "O supervisor retificou o endereço lançado no DMC" (corrigiu) é diferente de "ratificou a orientação" (confirmou). "O acesso estava iminente"? Não: iminente é o que está prestes a ocorrer — "a chuva era iminente". Trocar os parônimos gera frases absurdas que a banca apresenta como se fossem corretas.`,
        keyPoints: [
          'ratificar = confirmar; retificar = corrigir.',
          'eminente = ilustre; iminente = prestes a acontecer.',
          'infringir = violar regra; infligir = aplicar pena.',
          'Amarre cada parônimo a uma palavra da família: retificar→reto; infringir→infração.',
        ],
        callout:
          'Pegadinha típica: a frase está gramaticalmente perfeita, mas o parônimo trocado muda o sentido ("o réu foi pego em fragrante" — fragrante é perfumado; o certo é flagrante).',
      },
      {
        heading: '6. Como resolver questão de significação em 30 segundos',
        body: `Passo 1: leia a frase inteira e diga, com suas palavras, o que a palavra destacada significa ali. Passo 2: substitua a palavra por cada alternativa, relendo a frase completa — elimine as que quebrarem o sentido ou a gramática. Passo 3: se restarem duas, compare intensidade, tom e contexto: a correta é a que não acrescenta nem retira nada.\n\nExemplo: "A equipe fez uma estimativa da área plantada." Estimativa aqui é cálculo aproximado. Alternativas: medição exata (contradiz a ideia de aproximação), avaliação aproximada (correta), adivinhação (pejorativo e impreciso), contagem oficial (acrescenta oficialidade que não há). Repare como cada errada falha por um motivo diferente: exagero, tom, acréscimo.\n\nE quando a questão pede o antônimo "no contexto"? Volte à frase: "água turva" pede "límpida/cristalina"; "explicação turva" pediria "clara". O contexto manda — sempre. Quem responde pelo dicionário mental, sem reler a frase, cai na alternativa feita para ele.`,
        keyPoints: [
          'Diga o sentido com suas palavras antes de olhar as alternativas.',
          'Substitua e releia a frase inteira com cada opção.',
          'Entre duas plausíveis, vence a que preserva intensidade e tom.',
        ],
      },
    ],
    glossary: [
      { term: 'Sinônimo', definition: 'Palavra de sentido igual ou muito próximo ao de outra, naquele contexto.', example: 'Restrito ≈ limitado, em "acesso restrito".' },
      { term: 'Antônimo', definition: 'Palavra de sentido oposto ao de outra, naquele contexto.', example: 'Escasso é antônimo de abundante.' },
      { term: 'Homônimo', definition: 'Palavra com mesma grafia e/ou pronúncia de outra, mas sentido diferente.', example: 'Banco: assento ou instituição financeira.' },
      { term: 'Parônimo', definition: 'Palavra parecida na forma com outra, mas de sentido diferente.', example: 'Ratificar (confirmar) e retificar (corrigir).' },
      { term: 'Polissemia', definition: 'Vários sentidos de uma mesma palavra, ligados por uma ideia comum.', example: 'Cabeça: do corpo, do prego, do grupo.' },
    ],
    concreteExample: {
      title: 'Questão resolvida: sessão, seção ou cessão?',
      scenario:
        'Frase: "Após a _____ de treinamento, cada recenseador recebeu a lista de endereços da sua _____ de trabalho." As palavras que completam corretamente as lacunas são: (A) cessão / sessão; (B) sessão / seção; (C) seção / cessão; (D) sessão / cessão.',
      resolution:
        'Passo 1 — primeira lacuna: treinamento é uma reunião/encontro → sessão (com ss). Cessão é ato de ceder (cessão de direitos); seção é parte/divisão. Passo 2 — segunda lacuna: área de trabalho é uma parte do território, uma divisão → seção (com ç). Passo 3 — confira a frase montada: "Após a sessão de treinamento, cada recenseador recebeu a lista de endereços da sua seção de trabalho." Sentido perfeito. Gabarito: B. As demais alternativas trocam os homófonos: quem escreve pelo som ("sessão" soa igual nas três) erra; quem pensa no sentido de cada lacuna acerta.',
    },
    trap:
      'A banca oferece como "sinônimo" uma palavra do mesmo campo semântico ou sinônima de outro sentido da palavra destacada (ex.: para "capital" = dinheiro, oferece "cidade"). E nos homófonos, a frase soa perfeita ao ouvido — só o sentido de cada lacuna revela a grafia certa.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-02-1',
        type: 'quiz',
        prompt: 'Na frase "O acesso à área de preservação era restrito aos pesquisadores autorizados", a palavra "restrito" pode ser substituída, sem alteração de sentido, por:',
        options: [
          'proibido',
          'perigoso',
          'distante',
          'limitado',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — restrito = limitado a um grupo (os pesquisadores). A erra porque proibido seria vedado a todos, mas os pesquisadores podiam entrar. C (distante) e B (perigoso) são características possíveis de uma área, mas não são o sentido de "restrito" na frase.',
      },
      {
        id: 'fix-ibge-rec-pt-02-2',
        type: 'quiz',
        prompt: 'Assinale a frase em que a palavra destacada está empregada corretamente:',
        options: [
          'O réu foi preso em fragrante delito.',
          'A chuva iminente obrigou a equipe a interromper a coleta.',
          'O supervisor ratificou o erro de digitação no endereço.',
          'Ele agiu com descrição ao guardar sigilo das respostas.',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — iminente = prestes a acontecer; a chuva estava para cair. A erra: fragrante é perfumado; o certo é flagrante (no ato, evidente). C erra: ratificar é confirmar; corrigir erro é retificar. D erra: guardar sigilo é discrição (reserva); descrição é o ato de descrever.',
      },
      {
        id: 'fix-ibge-rec-pt-02-3',
        type: 'quiz',
        prompt: 'Na frase "Com a estiagem prolongada, a água do açude ficou escassa", o antônimo contextual de "escassa" é:',
        options: [
          'abundante',
          'turva',
          'profunda',
          'corrente',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — escassa (pouca, insuficiente) opõe-se a abundante (muita, farta). Turva (B) opõe-se a límpida; profunda (C), a rasa; corrente (D), a parada — são palavras do campo semântico da água, mas nenhuma é o oposto de escassa.',
      },
      {
        id: 'fix-ibge-rec-pt-02-4',
        type: 'quiz',
        prompt: 'As palavras "manga" (fruta) e "manga" (parte da camisa) são um exemplo de:',
        options: [
          'sinônimos, pois têm a mesma grafia.',
          'antônimos, pois têm sentidos opostos.',
          'parônimos, pois são parecidas na forma.',
          'homônimos perfeitos, pois têm mesma grafia e pronúncia, mas sentidos diferentes.',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — mesma grafia e mesma pronúncia, sentidos sem relação: homônimos perfeitos. A erra: sinônimos têm sentidos próximos, não apenas grafia igual. B erra: sentidos diferentes não são necessariamente opostos. C erra: parônimos são apenas parecidos (ratificar/retificar), não idênticos na forma.',
      },
    ],
  },

  // ---------------------------------------------------------------- LP3
  'ibge-rec-pt-03': {
    readTimeMin: 17,
    sections: [
      {
        heading: '1. Pontuação é sintaxe, não respiração',
        body: `O erro mais comum de quem está fraco em pontuação é pontuar "onde respira". A norma-padrão pontua onde a estrutura da frase pede: a vírgula separa elementos de mesma função, isola termos deslocados ou explicativos e marca fronteiras entre orações — não marca pausa para tomar fôlego. Uma frase longa pode não ter vírgula nenhuma; uma frase curta pode ter duas.\n\nA prova da Cesgranrio cobra principalmente a vírgula: onde ela é obrigatória, onde é proibida e onde sua presença muda o sentido. Também aparecem dois-pontos (enumeração, explicação, citação), travessão (diálogo e intercalação), aspas (citação e ironia), ponto e vírgula (separação de itens complexos) e reticências (interrupção, hesitação, ironia).\n\nEstratégia geral: antes de julgar a vírgula, identifique sujeito, verbo e complementos. A maioria das vírgulas proibidas nasce de separar o que a sintaxe mantém junto; a maioria das obrigatórias nasce de isolar o que foi deslocado ou inserido.`,
        keyPoints: [
          'Vírgula obedece à estrutura da frase, não à respiração.',
          'Identifique sujeito, verbo e complemento antes de julgar qualquer vírgula.',
          'A banca cobra: vírgula obrigatória, proibida e que muda o sentido.',
        ],
      },
      {
        heading: '2. As duas proibições absolutas da vírgula',
        body: `Primeira proibição: não se separa sujeito de verbo com vírgula, mesmo que o sujeito seja longo. Errado: "Os recenseadores responsáveis pelos setores rurais do município, concluíram a coleta." O sujeito é "Os recenseadores responsáveis pelos setores rurais do município" e o verbo é "concluíram" — entre eles, nada de vírgula. A frase longa "pede" uma pausa na leitura, mas a gramática proíbe.\n\nSegunda proibição: não se separa verbo de seu complemento (objeto) com vírgula. Errado: "A equipe conferiu, os endereços da lista prévia." O verbo "conferiu" pede objeto direto ("os endereços..."); a vírgula quebra a ligação. O mesmo vale para objeto indireto: "Obedeceu, às orientações do supervisor" está errado.\n\nHá uma exceção aparente: se entre sujeito e verbo (ou verbo e complemento) houver um termo intercalado, ele vem entre vírgulas — mas as vírgulas são do termo intercalado, não da separação proibida: "Os recenseadores, após o treinamento, iniciaram a coleta." Tire o termo intercalado e a frase continua correta sem vírgula alguma: esse é o teste.`,
        keyPoints: [
          'Nunca vírgula entre sujeito e verbo, por mais longo que seja o sujeito.',
          'Nunca vírgula entre verbo e complemento.',
          'Termo intercalado vem entre duas vírgulas; retire-o e a frase deve continuar correta.',
        ],
        callout:
          'Pegadinha nº 1 da Cesgranrio em pontuação: sujeito longo seguido de vírgula antes do verbo. Se você identificar o sujeito inteiro, a vírgula salta aos olhos como erro.',
      },
      {
        heading: '3. Vírgula obrigatória: enumeração, vocativo, aposto e adjunto deslocado',
        body: `Enumeração: separam-se por vírgula os itens de uma lista, exceto o último, ligado por "e": "Confira mapa, descritivo, lista de endereços e questionário." Se cada item já tiver vírgulas internas, usa-se ponto e vírgula para separar os itens maiores.\n\nVocativo (chamamento) vem sempre isolado por vírgula: "Produtor, o senhor poderia responder a algumas perguntas?" / "Atenção, equipe, a reunião começa às sete." Aposto explicativo também: "O DMC, dispositivo móvel de coleta, registra as respostas." Repare que aposto especificativo não leva vírgula: "o rio São Francisco", "a cidade de Petrolina" — ele restringe, não explica.\n\nAdjunto adverbial deslocado (de tempo, lugar, modo) no início ou no meio da frase é isolado por vírgula, sobretudo se for longo: "Na manhã de segunda-feira, as equipes partiram para os setores." / "As equipes, na manhã de segunda-feira, partiram." No fim da frase, em ordem direta, geralmente não se usa: "As equipes partiram na manhã de segunda-feira." Adjunto curto no início ("Hoje, partiremos" / "Hoje partiremos") admite as duas formas — a banca evita cobrar esse caso facultativo como erro.`,
        keyPoints: [
          'Enumeração: vírgulas entre itens, "e" antes do último.',
          'Vocativo e aposto explicativo: sempre isolados por vírgula.',
          'Adjunto adverbial deslocado e longo: vírgula; em ordem direta no fim: sem vírgula.',
        ],
      },
      {
        heading: '4. Vírgula nas orações: adjetivas explicativas × restritivas',
        body: `Aqui a vírgula muda o sentido — e é onde a banca mais gosta de cobrar. Oração adjetiva restritiva (sem vírgula) restringe o substantivo, selecionando uma parte do conjunto: "Os produtores que usam irrigação colheram mais." (Só os que irrigam.) Oração adjetiva explicativa (entre vírgulas) acrescenta uma informação sobre todo o conjunto: "Os produtores, que usam irrigação, colheram mais." (Todos usam irrigação e todos colheram mais.)\n\nO mesmo contraste aparece com advérbios e expressões: "Não responda às perguntas" × "Não, responda às perguntas" — a vírgula transforma negação em resposta seguida de ordem. E no clássico: "Vamos comer, crianças" (chamando as crianças) × "Vamos comer crianças" (canibalismo gramatical). A lição: vírgula não é enfeite; ela delimita o que se refere a quê.\n\nTambém se usa vírgula antes de conjunções adversativas (mas, porém, contudo): "A estrada era longa, mas a equipe chegou cedo." Antes de "e" com sujeitos diferentes ou valores adversativos, a vírgula é admitida e muitas vezes recomendada: "O produtor respondeu ao questionário, e o recenseador transmitiu os dados." Com mesmo sujeito e valor aditivo simples, sem vírgula: "Ele chegou e começou a entrevista."`,
        keyPoints: [
          'Adjetiva sem vírgula = restringe (parte do conjunto); com vírgulas = explica (conjunto inteiro).',
          'Vírgula antes de mas/porém/contudo é a regra.',
          'Antes de "e": vírgula quando muda o sujeito ou há oposição; sem vírgula no acréscimo simples.',
        ],
        codeBlock: `RESTRITIVA (sem vírgula): Os produtores que irrigam colheram mais.
  -> só uma parte dos produtores
EXPLICATIVA (com vírgulas): Os produtores, que irrigam, colheram mais.
  -> todos os produtores`,
      },
      {
        heading: '5. Dois-pontos, ponto e vírgula, travessão, aspas e reticências',
        body: `Dois-pontos anunciam o que vem depois: enumeração ("Leve três itens: mapa, DMC e crachá"), explicação ("Havia um problema: a ponte estava interditada") e citação/fala ("O supervisor orientou: confiram os limites do setor"). Não se usa dois-pontos separando verbo de complemento sem essa função de anúncio — "Ele comprou: pão e leite" é construção condenada pela norma culta quando não há enumeração anunciada por termo como "o seguinte".\n\nPonto e vírgula separa partes maiores que a vírgula e menores que o ponto: itens de enumeração complexa (com vírgulas internas) e orações coordenadas longas, sobretudo com conjunção deslocada: "A coleta avançou nos setores urbanos; nos rurais, porém, as chuvas atrasaram o trabalho." Travessão marca fala no diálogo e também isola intercalações com mais destaque que a vírgula: "O setor — o maior do município — exigia dois dias de percurso." Aspas marcam citação, termo estrangeiro, título ou ironia: chamar de "estrada" um caminho intransitável é ironia. Reticências indicam interrupção, hesitação ou sentido suspenso: "Se a chuva continuar..." — e não devem ser usadas como enfeite no fim de qualquer frase.`,
        keyPoints: [
          'Dois-pontos anunciam enumeração, explicação ou citação.',
          'Ponto e vírgula separa itens complexos e orações longas coordenadas.',
          'Travessão: diálogo e intercalação destacada. Aspas: citação/ironia. Reticências: interrupção.',
        ],
      },
      {
        heading: '6. Ponto final, interrogação, exclamação e parênteses',
        body: `O ponto final encerra período declarativo e também aparece em abreviaturas (Dr., Sr., pág.). Depois de ponto final, letra maiúscula. Não se usa ponto final em título nem em item de lista curta sem verbo, em geral.\n\nPonto de interrogação encerra pergunta direta: "O senhor cultiva alguma lavoura?" Na pergunta indireta, não há interrogação: "Perguntei se ele cultivava alguma lavoura." Ponto de exclamação marca espanto, ordem enfática, saudação: "Que safra bonita!" / "Cuidado!" — em texto formal e em manual, o uso é raro; em diálogo e campanha, é comum.\n\nParênteses isolam explicação acessória, dado ou referência: "O setor 012 (área rural do distrito) será coletado na próxima semana." A informação entre parênteses pode ser retirada sem prejuízo gramatical — mesmo teste do aposto e do termo intercalado. Se a informação é essencial ao sentido, parênteses (e vírgulas de explicação) são inadequados.`,
        keyPoints: [
          'Pergunta indireta não leva ponto de interrogação.',
          'Parênteses isolam o acessório: retire e a frase continua correta.',
          'Exclamação é rara em texto formal; comum em diálogo e campanha.',
        ],
      },
    ],
    glossary: [
      { term: 'Vocativo', definition: 'Termo que chama ou interpela o interlocutor; vem isolado por vírgula.', example: '"Produtor, posso fazer algumas perguntas?"' },
      { term: 'Aposto explicativo', definition: 'Termo que explica outro, isolado por vírgulas; pode ser retirado sem quebrar a frase.', example: '"O DMC, dispositivo móvel de coleta, registra as respostas."' },
      { term: 'Oração adjetiva restritiva', definition: 'Oração que restringe o substantivo a uma parte do conjunto; sem vírgula.', example: '"Os produtores que irrigam colheram mais."' },
      { term: 'Oração adjetiva explicativa', definition: 'Oração que acrescenta informação sobre todo o conjunto; entre vírgulas.', example: '"Os produtores, que irrigam, colheram mais."' },
      { term: 'Adjunto adverbial deslocado', definition: 'Circunstância (tempo, lugar, modo) fora da ordem direta, isolada por vírgula.', example: '"Na manhã de segunda-feira, as equipes partiram."' },
    ],
    concreteExample: {
      title: 'Questão resolvida: onde está o erro de pontuação?',
      scenario:
        'Assinale a frase pontuada corretamente: (A) "Os recenseadores responsáveis pelos setores mais distantes do município, concluíram a coleta na sexta-feira." (B) "Na sexta-feira, os recenseadores concluíram a coleta dos setores mais distantes." (C) "Os recenseadores concluíram, a coleta dos setores mais distantes na sexta-feira." (D) "Os recenseadores, concluíram a coleta dos setores mais distantes, na sexta-feira."',
      resolution:
        'Passo 1 — identifique sujeito e verbo: sujeito "os recenseadores (responsáveis...)", verbo "concluíram", objeto "a coleta...". Passo 2 — teste cada alternativa: (A) vírgula entre sujeito longo e verbo: proibida. (C) vírgula entre verbo e objeto: proibida. (D) vírgula logo após o sujeito, separando-o do verbo, e outra antes do adjunto final em ordem direta: errada. (B) adjunto adverbial de tempo deslocado para o início, isolado por vírgula; sujeito, verbo e objeto juntos: correta. Gabarito: B. Repare que três alternativas erram pela mesma família de erro — separar o que deve ficar junto.',
    },
    trap:
      'Sujeito longo seguido de vírgula antes do verbo é o erro que a Cesgranrio mais planta como se fosse correto, porque a frase "pede respiro". Não caia: identifique o sujeito inteiro e a vírgula indevida aparece. O segundo erro plantado é a adjetiva explicativa/restritiva: a vírgula muda quem está incluído na afirmação.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-03-1',
        type: 'quiz',
        prompt: 'Assinale a frase pontuada de acordo com a norma-padrão:',
        options: [
          'A lista prévia de endereços do setor, foi atualizada pela equipe.',
          'A equipe atualizou, a lista prévia de endereços do setor.',
          'A equipe, após conferir o mapa, atualizou a lista prévia de endereços.',
          'A equipe atualizou a lista prévia, de endereços do setor.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — "após conferir o mapa" é termo intercalado entre sujeito e verbo, isolado por duas vírgulas; retirando-o, a frase fica correta. A separa sujeito e verbo. B separa verbo e objeto. D separa o substantivo "lista" de seu complemento "de endereços", quebrando o sintagma.',
      },
      {
        id: 'fix-ibge-rec-pt-03-2',
        type: 'quiz',
        prompt:
          'Na frase "Os estabelecimentos que produzem para venda serão visitados primeiro", a ausência de vírgulas antes de "que" indica que:',
        options: [
          'todos os estabelecimentos produzem para venda.',
          'há erro de pontuação, pois "que" sempre exige vírgula antes.',
          'a oração introduzida por "que" é uma explicação acessória.',
          'apenas os estabelecimentos que produzem para venda serão visitados primeiro.',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — sem vírgula, a oração adjetiva é restritiva: seleciona só os estabelecimentos que produzem para venda. A seria o sentido da versão com vírgulas (explicativa). C descreve a explicativa, não a restritiva. B é falso: "que" restritivo não leva vírgula.',
      },
      {
        id: 'fix-ibge-rec-pt-03-3',
        type: 'quiz',
        prompt: 'Assinale a alternativa em que os dois-pontos estão empregados corretamente:',
        options: [
          'O recenseador conferiu: o mapa e o descritivo do setor.',
          'Antes de sair, confira três itens: mapa, DMC e crachá.',
          'A equipe partiu: para os setores rurais do município.',
          'O produtor afirmou que: cultiva mandioca e feijão.',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — os dois-pontos anunciam a enumeração dos "três itens". A e C separam verbo de complemento sem função de anúncio. D quebra a ligação entre "que" e a oração que ele introduz. Dois-pontos só entram para anunciar enumeração, explicação ou citação.',
      },
      {
        id: 'fix-ibge-rec-pt-03-4',
        type: 'quiz',
        prompt: 'Em qual frase a vírgula está empregada corretamente?',
        options: [
          'Produtor o senhor poderia, responder a algumas perguntas?',
          'Produtor, o senhor poderia responder a algumas perguntas?',
          'O senhor, produtor poderia responder, a algumas perguntas?',
          'O senhor poderia responder, a algumas perguntas, produtor?',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — "produtor" é vocativo (chamamento) no início, isolado por vírgula, e o restante da frase não tem quebras indevidas. A não isola o vocativo e ainda separa "poderia" de "responder". C coloca vírgulas que quebram a ligação entre sujeito e verbo. D separa o verbo "responder" de seu complemento "a algumas perguntas", o que a norma proíbe — mesmo isolando o vocativo no fim.',
      },
    ],
  },

  // ---------------------------------------------------------------- LP4
  'ibge-rec-pt-04': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. O parágrafo como unidade de ideia',
        body: `Um parágrafo bem construído gira em torno de uma ideia central, geralmente anunciada no tópico frasal — a frase que resume o que o parágrafo vai desenvolver. As frases seguintes explicam, exemplificam, detalham ou comprovam essa ideia. Quando a ideia muda, muda o parágrafo. Questões de estrutura perguntam coisas como "a frase que resume o parágrafo é..." ou "o segundo parágrafo tem a função de...".\n\nReconheça as funções mais comuns de cada parte: introdução apresenta o tema e, muitas vezes, a tese; desenvolvimento traz argumentos, dados, exemplos e explicações; conclusão retoma a tese e fecha com síntese, proposta ou consequência. Em textos instrucionais (manuais, orientações de campo), a estrutura é outra: objetivo, materiais, passos em ordem, cuidados finais. Identificar o tipo de texto ajuda a prever a função de cada parte.\n\nTeste do tópico frasal: sublinhe a frase que, se fosse retirada, deixaria o parágrafo sem rumo. Normalmente é a primeira ou a última. As demais frases "penduram" nela por meio de conectivos e pronomes — é essa rede que a próxima seção detalha.`,
        keyPoints: [
          'Cada parágrafo desenvolve uma ideia central, resumida no tópico frasal.',
          'Introdução apresenta; desenvolvimento argumenta/exemplifica; conclusão retoma e fecha.',
          'Texto instrucional: objetivo → passos em ordem → cuidados.',
        ],
      },
      {
        heading: '2. Coesão referencial: pronomes e expressões que retomam',
        body: `Coesão é o conjunto de mecanismos que ligam as partes do texto. O mais cobrado é a referência: um pronome ou expressão retoma um termo já mencionado (anáfora) ou anuncia um que virá (catáfora). "O produtor recebeu a equipe e lhe mostrou a área plantada" — "lhe" retoma "o produtor". "Ele" no início de um parágrafo retoma o personagem do parágrafo anterior. Errar o referente é errar a questão: a banca pergunta "o pronome 'ele', no segundo parágrafo, refere-se a..." e oferece outros substantivos próximos como distração.\n\nAlém dos pronomes, retomam-se ideias por sinônimos e hiperônimos: "o recenseador... o agente de coleta... o profissional"; "mandioca, feijão e milho... essas culturas". Também há a elipse (omissão recuperável): "A equipe visitou três sítios e (a equipe) transmitiu os dados" — o sujeito omitido na segunda oração é o mesmo da primeira.\n\nPara acertar questões de referência, substitua o pronome pelo candidato a referente e releia: se a frase ficar coerente e o gênero/número concordarem, é ele. "As coordenadas foram conferidas e elas foram transmitidas" — "elas" só pode ser "as coordenadas" (feminino plural). A concordância do pronome é uma pista objetiva que a banca não pode esconder.`,
        keyPoints: [
          'Anáfora retoma o que já foi dito; catáfora anuncia o que virá.',
          'Gênero e número do pronome denunciam o referente.',
          'Sinônimos, hiperônimos e elipse também fazem a retomada.',
        ],
        callout:
          'Em questão de referência pronominal, não escolha o substantivo mais próximo: escolha o que concorda em gênero/número e mantém o sentido ao substituir o pronome.',
      },
      {
        heading: '3. Conectivos: o mapa das relações lógicas',
        body: `Conectivos (conjunções, advérbios e expressões de ligação) explicitam a relação entre ideias. Dominar o valor de cada grupo é dominar metade das questões de estrutura: adição (e, além disso, também, ademais); oposição (mas, porém, contudo, entretanto, todavia); concessão (embora, ainda que, apesar de, mesmo que); causa (porque, pois, já que, uma vez que, visto que); consequência (por isso, portanto, logo, consequentemente); conclusão (portanto, assim, em suma); explicação (ou seja, isto é, a saber); condição (se, caso, desde que); finalidade (para que, a fim de que); tempo (quando, enquanto, assim que, depois que); comparação (como, assim como, mais... do que); conformidade (conforme, segundo, como). \n\nDois conectivos merecem atenção especial. "Pois" pode ser explicativo ("Não saia agora, pois está chovendo" = porque) ou conclusivo, quando deslocado ("Está chovendo; não saia, pois." = portanto). "Logo" pode ser consequência ("Choveu muito; logo, a estrada alagou") ou tempo ("Logo que chegou, começou a entrevista" = assim que). A posição e o contexto decidem.\n\nQuestões típicas: substituir um conectivo por outro de mesmo valor ("embora" → "ainda que"; "porém" → "contudo"; "porque" → "já que") ou identificar a relação expressa. Ao substituir, confira se a construção continua gramatical: "embora" pede subjuntivo ("embora chova"); "apesar de" pede infinitivo ou substantivo ("apesar da chuva", "apesar de chover"). Trocar o conectivo sem ajustar o verbo é erro que a banca planta nas alternativas.`,
        keyPoints: [
          'Cada conectivo tem um valor lógico: oposição, causa, concessão, consequência etc.',
          '"Pois" deslocado = portanto; "logo que" = tempo; "logo," = consequência.',
          'Ao trocar conectivo, ajuste o modo verbal: embora + subjuntivo; apesar de + infinitivo.',
        ],
        codeBlock: `ADIÇÃO: e, além disso, também
OPOSIÇÃO: mas, porém, contudo, entretanto
CONCESSÃO: embora, ainda que, apesar de
CAUSA: porque, já que, visto que
CONSEQUÊNCIA: por isso, portanto, logo
CONDIÇÃO: se, caso, desde que
FINALIDADE: para que, a fim de que
EXPLICAÇÃO: ou seja, isto é`,
      },
      {
        heading: '4. Progressão temática e ordem das informações',
        body: `Um texto progride quando cada frase acrescenta informação nova apoiada na anterior: parte-se do conhecido (tema) para o novo (rema). "O Censo Agro coleta dados sobre a produção rural. Esses dados orientam políticas para o campo." A segunda frase pega o "novo" da primeira (dados) e o transforma em ponto de partida. Quando essa cadeia quebra, o texto parece "pular" de assunto.\n\nQuestões de ordenação apresentam frases ou parágrafos embaralhados e pedem a sequência lógica. As pistas são: conectivos (uma frase começando com "por isso" nunca abre o texto; "em primeiro lugar" vem antes de "por fim"); pronomes (frase com "ele/esse/isso" precisa de antecedente antes); marcadores de tempo (primeiro, depois, em seguida, finalmente); e a lógica do procedimento (localizar o endereço → confirmar → entrevistar → transmitir).\n\nEm instruções de campo, a ordem é operacional e não pode ser invertida sem prejuízo: conferir o mapa antes de sair; identificar-se antes de perguntar; registrar antes de transmitir. A banca embaralha passos e pergunta qual sequência é a adequada — quem conhece a lógica da tarefa (e lê os conectivos) resolve sem decorar nada.`,
        keyPoints: [
          'Progressão: cada frase parte do conhecido e acrescenta o novo.',
          'Frase com "por isso/ele/isso" nunca abre o texto: precisa de antecedente.',
          'Marcadores (primeiro, depois, por fim) e lógica do procedimento ordenam as frases.',
        ],
      },
      {
        heading: '5. Coerência: o sentido global que não pode quebrar',
        body: `Coesão é a ligação visível (conectivos, pronomes); coerência é a lógica invisível: as ideias não podem se contradizer, e cada parte deve ser pertinente ao tema. Um texto pode ser coeso e incoerente: "O produtor plantou milho. Portanto, o rio secou. Além disso, o céu é azul." Há conectivos, mas nenhuma lógica.\n\nA banca cobra coerência ao pedir a frase que "não se encaixa" no parágrafo, ou a continuação adequada de um trecho. O método: identifique o tema e a direção do parágrafo (ele está argumentando a favor? descrevendo um processo? narrando?) e elimine a frase que muda de assunto, contradiz o anterior ou usa conectivo de valor errado (um "portanto" sem conclusão, um "mas" sem oposição).\n\nTambém é incoerência interna trocar o referente sem aviso ("O recenseador chegou ao sítio. Ele [o produtor?] estava na roça."), mudar o tempo verbal sem motivo ou afirmar no fim o contrário do início. Em prova, quando duas continuações parecem boas, escolha a que mantém tema, referente e relação lógica — não a mais "bonita".`,
        keyPoints: [
          'Coesão = ligação formal; coerência = lógica do sentido global.',
          'Frase intrusa muda de tema, contradiz ou usa conectivo inadequado.',
          'Mantenha tema, referente e direção argumentativa ao continuar um texto.',
        ],
      },
      {
        heading: '6. Reescrita e paráfrase sem mudar o sentido',
        body: `Muitas questões pedem a reescrita que preserva o sentido original, mudando a estrutura: voz ativa ↔ passiva, conectivo por sinônimo, ordem dos termos. O erro das alternativas é sempre um destes: trocar a relação lógica (causa vira concessão), inverter agente e paciente, mudar o grau de certeza (pode → deve) ou acrescentar/retirar informação.\n\nExemplo: "Embora a estrada estivesse ruim, a equipe chegou ao povoado." Reescritas corretas: "Apesar da estrada ruim, a equipe chegou ao povoado" / "A equipe chegou ao povoado, ainda que a estrada estivesse ruim." Erradas: "A equipe chegou ao povoado porque a estrada estava ruim" (concessão virou causa); "Se a estrada estivesse ruim, a equipe chegaria ao povoado" (concessão virou condição e fato virou hipótese).\n\nMétodo: antes de olhar as opções, anote mentalmente três coisas da frase original — relação lógica, quem faz o quê, grau de certeza. A reescrita correta preserva as três; cada errada quebra pelo menos uma.`,
        keyPoints: [
          'Reescrita correta preserva relação lógica, agente/paciente e grau de certeza.',
          'Embora = ainda que = apesar de (concessão); não confundir com porque (causa) nem se (condição).',
          'Confira as três preservações em cada alternativa.',
        ],
      },
    ],
    glossary: [
      { term: 'Tópico frasal', definition: 'Frase que resume a ideia central do parágrafo.', example: '"A coleta rural exige planejamento de rotas" abre um parágrafo sobre rotas.' },
      { term: 'Coesão', definition: 'Ligação formal entre partes do texto por conectivos, pronomes e retomadas.', example: '"Por isso" liga causa e consequência.' },
      { term: 'Coerência', definition: 'Lógica global do texto: ideias compatíveis e pertinentes ao tema.', example: 'Não afirmar no fim o contrário do início.' },
      { term: 'Anáfora', definition: 'Retomada de um termo já mencionado, geralmente por pronome.', example: '"O produtor chegou. Ele trazia os documentos."' },
      { term: 'Conectivo', definition: 'Palavra ou expressão que liga ideias indicando a relação entre elas.', example: 'Mas (oposição), porque (causa), portanto (conclusão).' },
    ],
    concreteExample: {
      title: 'Questão resolvida: ordenar as frases',
      scenario:
        'Ordene as frases para formar um parágrafo coerente: (1) "Por isso, a equipe decidiu adiar a visita aos sítios mais distantes." (2) "A chuva da madrugada alagou a estrada de acesso ao povoado." (3) "As visitas aos sítios próximos à sede foram mantidas." (4) "O supervisor registrou a alteração no planejamento do dia." Opções: (A) 2-1-3-4; (B) 1-2-3-4; (C) 3-2-1-4; (D) 2-3-1-4.',
      resolution:
        'Passo 1 — ache a frase de abertura: a que apresenta o fato inicial sem depender de outra. A (2) apresenta a chuva e o alagamento; a (1) começa com "por isso", que exige causa anterior — não pode abrir. Passo 2 — a (1) é consequência direta da (2): alagou → adiou as visitas distantes. Passo 3 — a (3) contrasta/complementa: as próximas foram mantidas; vem depois do adiamento. Passo 4 — a (4) fecha com o registro da decisão. Sequência: 2-1-3-4. Gabarito: A. As pistas foram o conectivo "por isso" e a lógica causa → decisão → exceção → registro.',
    },
    trap:
      'A Cesgranrio troca o conectivo por outro de valor diferente mantendo a frase "bonita": embora (concessão) vira porque (causa) na reescrita, ou portanto aparece sem conclusão. Quem lê pelo ritmo escolhe a frase fluente; quem confere a relação lógica percebe a troca.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-04-1',
        type: 'quiz',
        prompt:
          'Na frase "O recenseador localizou o estabelecimento, mas o produtor não estava em casa", o conectivo "mas" expressa relação de:',
        options: [
          'causa',
          'finalidade',
          'conclusão',
          'oposição',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — "mas" opõe uma expectativa (localizar → entrevistar) a um fato contrário (produtor ausente): oposição. Não é causa (não explica por quê), nem conclusão (não decorre do anterior), nem finalidade (não indica objetivo).',
      },
      {
        id: 'fix-ibge-rec-pt-04-2',
        type: 'quiz',
        prompt:
          'Texto: "As coordenadas do estabelecimento foram capturadas no ponto de acesso. Elas serão conferidas pelo supervisor antes da transmissão." O pronome "Elas" refere-se a:',
        options: ['ao estabelecimento', 'ao ponto de acesso', 'às coordenadas', 'ao supervisor'],
        correctIndex: 2,
        feedback:
          'Correta: C — "elas" é feminino plural e só concorda com "as coordenadas"; substituindo, a frase fica perfeita: "As coordenadas serão conferidas...". Estabelecimento, ponto e supervisor são masculinos singulares — a concordância elimina os três distratores.',
      },
      {
        id: 'fix-ibge-rec-pt-04-3',
        type: 'quiz',
        prompt:
          'A frase "Apesar de o acesso ser difícil, todos os sítios foram visitados" pode ser reescrita, sem mudança de sentido, como:',
        options: [
          'Todos os sítios foram visitados porque o acesso era difícil.',
          'Embora o acesso fosse difícil, todos os sítios foram visitados.',
          'Se o acesso fosse difícil, todos os sítios seriam visitados.',
          'Todos os sítios foram visitados para que o acesso fosse difícil.',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — "apesar de" e "embora" expressam concessão; a troca exige ajustar o verbo para o subjuntivo ("fosse"), o que foi feito. A transforma concessão em causa. C transforma em condição/hipótese. D transforma em finalidade, gerando absurdo.',
      },
      {
        id: 'fix-ibge-rec-pt-04-4',
        type: 'quiz',
        prompt:
          'Qual sequência apresenta a ordem lógica adequada das etapas de uma visita de coleta?',
        options: [
          'Transmitir os dados, entrevistar o produtor, localizar o endereço, identificar-se.',
          'Entrevistar o produtor, identificar-se, transmitir os dados, localizar o endereço.',
          'Localizar o endereço, identificar-se, entrevistar o produtor, transmitir os dados.',
          'Identificar-se, transmitir os dados, localizar o endereço, entrevistar o produtor.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — a ordem operacional é: chegar ao local (localizar), apresentar-se (identificar-se), coletar (entrevistar) e só então enviar (transmitir). As demais invertem etapas: não se transmite antes de entrevistar, nem se entrevista antes de localizar e se identificar.',
      },
    ],
  },

  // ---------------------------------------------------------------- LP5
  'ibge-rec-pt-05': {
    readTimeMin: 18,
    sections: [
      {
        heading: '1. Ortografia oficial e o Acordo Ortográfico: o que mudou de fato',
        body: `A ortografia cobrada é a oficial vigente, após o Acordo Ortográfico da Língua Portuguesa. As mudanças que mais aparecem em prova são poucas e decoráveis. O trema foi abolido: linguiça, frequência, tranquilo, cinquenta — sem trema (só permanece em nomes próprios estrangeiros e derivados, como Müller). Os ditongos abertos ei e oi em palavras paroxítonas perderam o acento: ideia, assembleia, estreia, jiboia, heroico (mas o acento permanece nas oxítonas: papéis, herói, céu — isso é acentuação, LP6).\n\nTambém caíram: o acento das vogais dobradas ee e oo (voo, enjoo, leem, veem, creem — sem acento circunflexo); o acento diferencial de para (verbo parar), pelo, polo, pera — hoje para, pelo, polo, pera sem acento em todos os sentidos, exceto pôde/pode e pôr/por, que mantêm o diferencial (ver LP6); e o h inicial de algumas palavras? Não: o h inicial permanece onde a etimologia manda (hoje, homem, hora). Cuidado com boatos: "exceção", "excesso" e "exceto" continuam com xc.\n\nA estratégia para ortografia é dupla: regras para os casos sistemáticos (hífen, s/z, g/j) e memória visual para as palavras frequentes cuja grafia não segue regra simples (exceção, privilégio, beneficência × beneficiência?). A banca mistura os dois: metade regra, metade palavra conhecida escrita errada de propósito.`,
        keyPoints: [
          'Trema abolido: linguiça, frequência, tranquilo.',
          'Ideia, assembleia, jiboia sem acento; voo, leem, veem sem circunflexo.',
          'Para/pelo/polo sem acento diferencial; pôde e pôr mantêm.',
        ],
      },
      {
        heading: '2. Hífen: as regras que decidem a questão',
        body: `Com prefixos, a regra geral é: usa-se hífen quando o prefixo termina em vogal e a palavra seguinte começa com a mesma vogal (anti-inflamatório, micro-ondas, contra-ataque, semi-interno) ou com h (anti-higiênico, super-homem, pré-história). Não se usa hífen quando as vogais são diferentes (autoescola, infraestrutura, semiaberto) — e, se o segundo elemento começa com r ou s, dobra-se a consoante e junta-se tudo: antirrábico, ultrassom, minissaia, contrarregra.\n\nExceções e casos especiais frequentes: os prefixos ex- (ex-diretor, ex-aluno), vice- (vice-presidente), pós-, pré- e pró- tônicos (pós-graduação, pré-vestibular, pró-reitor) sempre levam hífen. Bem- leva hífen antes de vogal ou h (bem-estar, bem-humorado) e em formas consagradas (bem-vindo, bem-criado), mas junta-se em benfeito, benquerer. Mal- leva hífen antes de vogal, h ou l (mal-estar, mal-humorado, mal-limpo... na prática: malcriado e malfeito se escrevem juntos, consagrados pelo uso — atenção a esses dois).\n\nEm palavras compostas, usa-se hífen quando os elementos formam uma unidade de sentido e perdem a noção individual: guarda-chuva, segunda-feira, arco-íris, couve-flor, bem-te-vi. Não se usa quando há preposição no meio (pé de moleque, dia a dia, fim de semana, mão de obra) — exceto formas consagradas como água-de-colônia, cor-de-rosa, pé-de-meia. E nunca se usa hífen para separar sujeito de verbo ou em locuções adverbiais comuns: "a fim de", "em vez de", "de repente" — tudo separado, sem hífen.`,
        keyPoints: [
          'Prefixo + mesma vogal ou h = hífen: anti-inflamatório, anti-higiênico.',
          'Vogais diferentes = junto: autoescola. Começando com r/s: dobra e junta (ultrassom).',
          'ex-, vice-, pós-, pré-, pró- tônicos sempre com hífen.',
          'Composta com preposição no meio: sem hífen (dia a dia, pé de moleque).',
        ],
        codeBlock: `COM HÍFEN: micro-ondas, contra-ataque, super-homem,
  ex-aluno, vice-presidente, pós-graduação, bem-estar,
  guarda-chuva, segunda-feira, couve-flor
SEM HÍFEN: autoescola, infraestrutura, ultrassom,
  antirrábico, benfeito, malcriado, dia a dia, fim de semana`,
      },
      {
        heading: '3. Letras que trocam: x/ch, g/j, s/ss/ç/sc/xc, z',
        body: `X e CH têm o mesmo som em muitas palavras, e a escolha é etimológica — decora-se pelas famílias: com x: enxada, enxame, enxergar, enxugar, mexer, mexerica, xícara, xale, roxo, frouxo, peixe, caixa, deixar, baixo. Com ch: chave, chuva, chamar, chegar, chácara, enchente, preencher, flecha, trecho, salsicha. Regra parcial útil: depois de ditongo, usa-se x (caixa, peixe, frouxo); depois de en- inicial, geralmente x (enxada, enxame) — exceção: encher, enchente (com ch). Palavras de origem indígena/africana tendem a x: xerém, xingamento? (xingar com x), abacaxi, xará.\n\nG e J antes de e/i: usa-se g nas palavras terminadas em -agem, -igem, -ugem (viagem, garagem, origem, ferrugem) e nas famílias de palavras com g (agir → agente; proteger → protegido). Usa-se j nas famílias com j (viajar → viagem? atenção: viagem é substantivo com g; viajem é verbo com j — par que a banca adora), e em palavras como jeito, hoje, sujeito, projeto, injeção, objetivo, majestade. Verbos terminados em -jar mantêm o j em toda a conjugação: viajo, viajem; arranjo, arranjem. Verbos em -ger/-gir mantêm o g: protejo? Não — proteger faz "protejo" com j por questão fonética antes de o/a, mas "protegem" com g antes de e. O som manda na troca g/j diante de a/o/u.\n\nS, SS, Ç, SC, XC: o som de /s/ tem muitas grafias. SS entre vogais quando a palavra-mãe tem s ou por formação: passar, possível, necessário, interesse. Ç nunca inicia palavra e aparece em terminações -ção (atenção, produção), -ança (esperança, cobrança? cobrança com ç), -iço/-iça. SC antes de e/i: nascer, crescer, descer, consciência, disciplina. XC: exceção, excesso, excelente, exceto. E o S com som de /z/ entre vogais: casa, mesa, pesquisa, análise, defesa — escrever "caza" ou "pequisa" é erro clássico plantado. Z aparece em terminações -ez/-eza de substantivos abstratos (rapidez, beleza, pobreza, firmeza) e em verbos derivados de palavras com z (organizar, de organização? na verdade organizar com z; analisar com s, porque vem de análise). A família da palavra resolve: análise → analisar (s); organização → organizar (z).`,
        keyPoints: [
          'Depois de ditongo, x: caixa, peixe, frouxo. Encher/enchente são exceção com ch.',
          'Viagem (substantivo, g) × viajem (verbo, j).',
          'Análise → analisar (s); organização → organizar (z): siga a família.',
          'Exceção, excesso, excelente, exceto: com xc.',
        ],
        callout:
          'A pronúncia não decide a grafia. Quando hesitar entre s/z, g/j, x/ch, pense na palavra da mesma família que você conhece: "pesquisa" lembra "pesquisar" (s); "beleza" lembra "belo" + -eza (z).',
      },
      {
        heading: '4. Maiúsculas, minúsculas e formas consagradas',
        body: `Letra maiúscula inicial: início de frase, nomes próprios de pessoas, lugares e instituições (Maria, Petrolina, IBGE, Ministério da Agricultura), siglas, títulos de obras e cargos em contextos oficiais podem variar. Minúscula: nomes comuns, dias da semana (segunda-feira), meses (janeiro), estações (verão), gentílicos (brasileiro, pernambucano), pontos cardeais em uso comum (norte do país — mas "Região Norte" como nome oficial da região leva maiúscula).\n\nFormas que a banca escreve errado de propósito: beneficente (não "beneficiente"), privilégio (não "previlégio"), exceção (não "excessão"), empecilho (não "impecilho"), reivindicar (não "reenvindicar"), supérfluo, espontâneo, ascensão (com sc), pretensioso (com s), hesitar, exaurir, fluidez. Também: "a nível de" é expressão condenada (o correto é "em nível de" ou reformular); "fazem dois anos" para tempo decorrido é erro de concordância (faz dois anos), mas aparece disfarçado em questão de ortografia/gramática.\n\nPalavras com grafia dupla aceita ou frequentemente confundidas: cotidiano/quotidiano (ambas aceitas, cotidiano é a usual), percentagem/porcentagem (ambas), catorze/quatorze (ambas). E os pares que mudam de sentido: descrição/discrição, cumprimento/comprimento (LP2), sessão/seção/cessão, conserto/concerto, cela/sela, acento/assento, caçar/cassar (caçar animais; cassar mandato/direitos), coser/cozer (coser = costurar; cozer = cozinhar).`,
        keyPoints: [
          'Dias da semana, meses e gentílicos: minúscula.',
          'Beneficente, privilégio, empecilho, reivindicar, ascensão: grafias cobradas.',
          'Caçar × cassar; coser (costurar) × cozer (cozinhar).',
        ],
      },
      {
        heading: '5. Palavras que se escrevem juntas ou separadas',
        body: `Este é um filão de questões. Por que (pergunta ou causa, separado: "Por que você faltou?" / "Não fui porque estava doente" — porque junto é resposta/causa); por quê (no fim da frase: "Você faltou por quê?"); o porquê (substantivo, o motivo: "Não sei o porquê da falta"). A fim de (finalidade: "Estudou a fim de passar") × afim (semelhante: "ideias afins"). Acerca de (sobre: "Falou acerca do censo") × a cerca de (distância aproximada: "Fica a cerca de dez quilômetros"). Ao encontro de (a favor, em direção a) × de encontro a (contra, colidindo: "O carro foi de encontro ao muro").\n\nSenão (caso contrário, exceto: "Estude, senão reprova" / "Ninguém, senão ele, sabia") × se não (condição: "Se não estudar, reprova"). Mal (advérbio, contrário de bem: "Ele dormiu mal"; também substantivo) × mau (adjetivo, contrário de bom: "mau tempo", "mau aluno"). Há (verbo haver, tempo decorrido: "Há dois dias") × a (preposição, tempo futuro/distância: "Daqui a dois dias", "a dez quilômetros"). Aonde (com ideia de movimento: "Aonde você vai?") × onde (lugar fixo: "Onde você mora?").\n\nTambém: tampouco (também não: "Não veio, tampouco avisou") × tão pouco (quantidade: "Comeu tão pouco que..."); demais (muito, em excesso: "Falou demais") × de mais (oposto de de menos: "Veio gente de mais"); em vez de (no lugar de) × ao invés de (ao contrário de — uso restrito a oposição real). Dominar esses pares resolve questões inteiras de uma só vez.`,
        keyPoints: [
          'Por que (pergunta) / porque (causa) / por quê (fim de frase) / o porquê (motivo).',
          'Há = tempo passado; a = tempo futuro ou distância.',
          'Mal × bem; mau × bom. Senão = caso contrário; se não = condição.',
          'Acerca de = sobre; a cerca de = aproximadamente (distância).',
        ],
        codeBlock: `por que?  -> pergunta          porque -> causa/resposta
por quê?  -> fim de frase      o porquê -> o motivo
a fim de  -> finalidade        afim -> semelhante
há dois dias (passado)         daqui a dois dias (futuro)
mal (≠ bem)                    mau (≠ bom)`,
      },
      {
        heading: '6. Método para questão de ortografia',
        body: `Questões de ortografia vêm em dois formatos: "assinale a palavra grafada corretamente/incorretamente" e "complete as lacunas". No primeiro, leia cada palavra devagar, sílaba por sílaba — o erro plantado costuma estar numa única letra (excessão, previlégio, beneficiente, impecilho). Se a palavra "soa" certa mas você nunca a viu escrita, desconfie: a banca planta grafias fonéticas ("caza", "geito", "excessão").\n\nNo formato de lacunas, o contexto decide entre homófonos e pares (sessão/seção, mal/mau, há/a): traduza o sentido da lacuna antes de escolher a grafia. E quando a dúvida for hífen, aplique a regra do prefixo: mesma vogal ou h → hífen; vogais diferentes → junto; r/s → dobra.\n\nTreino eficiente: monte sua lista pessoal de palavras que você erra e revise-a semanalmente. Ortografia é o tópico em que a memória visual mais rende — dez minutos de revisão das palavras cobradas valem mais que reler regras genéricas.`,
        keyPoints: [
          'Leia cada alternativa sílaba por sílaba; o erro é de uma letra só.',
          'Grafia "pelo som" (caza, geito) é quase sempre a errada.',
          'Nas lacunas, decida primeiro o sentido, depois a grafia.',
        ],
      },
    ],
    glossary: [
      { term: 'Homófono', definition: 'Palavra com a mesma pronúncia de outra, mas grafia e sentido diferentes.', example: 'Sessão (reunião) e seção (parte).' },
      { term: 'Prefixo', definition: 'Elemento que se junta antes da palavra e modifica seu sentido; sua terminação decide o hífen.', example: 'Anti- em anti-inflamatório; auto- em autoescola.' },
      { term: 'Etimologia', definition: 'Origem histórica da palavra, que explica muitas grafias (x/ch, h inicial).', example: 'Hoje, homem e hora mantêm o h de origem.' },
      { term: 'Parônimo', definition: 'Palavra parecida na forma com outra, de sentido diferente.', example: 'Caçar (animais) e cassar (mandato).' },
    ],
    concreteExample: {
      title: 'Questão resolvida: qual palavra está grafada corretamente?',
      scenario:
        'Assinale a alternativa em que todas as palavras estão grafadas corretamente: (A) excessão, previlégio, beneficente; (B) exceção, privilégio, beneficente; (C) exceção, privilégio, beneficiente; (D) excessão, privilégio, beneficiente.',
      resolution:
        'Passo 1 — teste palavra por palavra. Exceção escreve-se com xc (família de exceto, excelente); "excessão" é grafia pelo som — elimina A e D. Privilégio começa com pri- (não "pre-"); "previlégio" elimina A de novo. Beneficente termina em -cente (família de beneficência); "beneficiente" elimina C e D. Passo 2 — sobra a B, com as três corretas. Gabarito: B. Repare no desenho da questão: cada alternativa errada contém pelo menos um erro plantado, e as três palavras são clássicas de prova — vale colocá-las na sua lista pessoal.',
    },
    trap:
      'A Cesgranrio planta grafias fonéticas que "soam" certas (excessão, previlégio, beneficiente, impecilho) e hífen onde a regra manda juntar (auto-escola, infra-estrutura) ou o contrário (microondas sem hífen). Quem escreve pelo ouvido cai; quem aplica a regra do prefixo e conhece as palavras clássicas acerta.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-05-1',
        type: 'quiz',
        prompt: 'Assinale a alternativa em que todas as palavras estão grafadas corretamente:',
        options: [
          'linguiça, ideia, voo, frequência',
          'lingüiça, idéia, vôo, freqüência',
          'linguiça, ideia, vôo, frequencia',
          'linguissa, ideia, voo, frequência',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — pelo Acordo Ortográfico: sem trema (linguiça, frequência), ditongo aberto em paroxítona sem acento (ideia) e vogal dobrada sem circunflexo (voo). B usa a grafia antiga. C mistura: mantém "vôo" e tira o acento de frequência (paroxítona terminada em ditongo, acentuada). D escreve "linguissa" com ss indevido.',
      },
      {
        id: 'fix-ibge-rec-pt-05-2',
        type: 'quiz',
        prompt: 'Assinale a alternativa com emprego correto do hífen:',
        options: [
          'auto-escola, infra-estrutura, microondas',
          'auto-escola, infraestrutura, microondas',
          'autoescola, infra-estrutura, micro-ondas',
          'autoescola, infraestrutura, micro-ondas',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — prefixo terminado em vogal + vogal diferente = junto (autoescola, infraestrutura); prefixo + mesma vogal = hífen (micro-ondas: micro + ondas, o + o). As demais alternativas invertem a regra em pelo menos uma palavra.',
      },
      {
        id: 'fix-ibge-rec-pt-05-3',
        type: 'quiz',
        prompt:
          'Complete corretamente: "Ele faltou ao treinamento _____ estava doente. _____ você também faltou?"',
        options: [
          'porque / Por que',
          'por que / Porque',
          'porquê / Por quê',
          'porque / Porquê',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — na primeira lacuna há causa/resposta: porque (junto). Na segunda, pergunta no início da frase: por que (separado). Por quê (com acento) só aparece no fim da frase, e o porquê (junto com acento) é substantivo, "o motivo" — nenhum dos dois cabe aqui.',
      },
      {
        id: 'fix-ibge-rec-pt-05-4',
        type: 'quiz',
        prompt:
          'Complete corretamente: "A coleta começou _____ dois dias e terminará daqui _____ uma semana, se o tempo não ficar _____."',
        options: [
          'a / há / mal',
          'há / a / mau',
          'há / a / mal',
          'a / há / mau',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — tempo decorrido pede há (verbo haver: "há dois dias"); tempo futuro pede a ("daqui a uma semana"); e "tempo mau" é adjetivo, contrário de bom: mau. Mal é advérbio, contrário de bem ("dormiu mal"). As outras alternativas trocam pelo menos um dos três pares.',
      },
    ],
  },

  // ---------------------------------------------------------------- LP6
  'ibge-rec-pt-06': {
    readTimeMin: 17,
    sections: [
      {
        heading: '1. Primeiro passo sempre: achar a sílaba tônica',
        body: `Toda regra de acentuação depende de saber qual sílaba é a mais forte (tônica). Classifique a palavra: oxítona, tônica na última sílaba (ca-fé, ja-ca-ré, a-ma-nhã); paroxítona, tônica na penúltima (ca-sa, es-tra-da, fá-cil); proparoxítona, tônica na antepenúltima (médico, árvore, geográfica). Palavras de uma sílaba são monossílabas: tônicas (pá, pé, mês, três) ou átonas (a, o, de, que, me).\n\nComo achar a tônica: pronuncie a palavra chamando alguém de longe — a sílaba que você "grita" é a tônica. Em "recenseador", grita-se "DOR": oxítona. Em "questionário", grita-se "NÁ": paroxítona. Em "geográfica", grita-se "GRÁ": proparoxítona. Sem esse passo, qualquer regra vira chute — e a banca sabe disso: ela mistura palavras cuja tônica é fácil de confundir, como "rubrica" (ru-BRI-ca, paroxítona, sem acento) e "pudico" (pu-DI-co, sem acento), que muita gente pronuncia errado.\n\nDetalhe decisivo: a terminação que conta para a regra é a da palavra inteira, incluindo o s de plural quando houver (papéis, armazéns). E ditongos e hiatos mudam a contagem de sílabas: "sa-í-da" tem três sílabas porque o i forma hiato; "cai-xa" tem duas porque ai é ditongo. Separar as sílabas corretamente é metade da questão.`,
        keyPoints: [
          'Oxítona: tônica na última. Paroxítona: na penúltima. Proparoxítona: na antepenúltima.',
          'Ache a tônica "gritando" a palavra antes de aplicar qualquer regra.',
          'Rubrica e pudico são paroxítonas sem acento — pronúncia traiçoeira.',
        ],
      },
      {
        heading: '2. Oxítonas: acentuam-se as terminadas em a, e, o, em, ens',
        body: `Regra: oxítonas são acentuadas quando terminam em a, e, o (seguidos ou não de s) e em em/ens. Exemplos: sofá, jacaré, cipó, você, avô, avó, também, ninguém, armazém, armazéns, parabéns. O acento é agudo nas vogais abertas (á, é, ó: café, cipó) e circunflexo nas fechadas (ê, ô: você, avô, também).\n\nOxítonas terminadas em outras letras não levam acento: aqui, ali, urubu, caju, papel, animal, recenseador, setor, feliz, nariz, raiz (ra-iz, hiato sem acento porque o i não está sozinho na sílaba? Na verdade raiz: o i forma hiato, mas não leva acento por estar seguido de z — ver seção de hiatos). Também não levam acento as terminadas em i/u: abacaxi, tatu, jaú? Jaú leva acento por hiato (ja-ú), não por ser oxítona. Guarde a lista curta: a, e, o, em, ens — fora dela, oxítona sem acento.\n\nMonossílabas tônicas seguem regra parecida: acentuam-se as terminadas em a, e, o (pá, pé, pó, mês? mês termina em s mas é monossílabo tônico em e + s: mês, três, português? português é oxítona terminada em s... atenção: português, francês, inglês levam acento porque são oxítonas terminadas em e + s). Monossílabas átonas nunca levam acento: a, o, e, de, em, que, me, te, se, lhe (lhe é átono? em "deu-lhe", sim).`,
        keyPoints: [
          'Oxítona acentuada só se terminar em a, e, o (+s) ou em/ens: sofá, você, também.',
          'Oxítona em i, u, l, r, z: sem acento (abacaxi, papel, feliz).',
          'Monossílabo tônico em a/e/o (+s): pá, pé, mês, três.',
        ],
      },
      {
        heading: '3. Paroxítonas: acentuam-se as que NÃO terminam nas terminações comuns',
        body: `A maioria das palavras do português é paroxítona terminada em a, e, o, em, ens — e essas NÃO levam acento: casa, estrada, livro, viagem, jovens, ontem, nuvem. A regra se inverte em relação às oxítonas: paroxítona só leva acento quando termina em outra coisa: l (fácil, nível, móvel), n (hífen, pólen), r (caráter, açúcar), x (tórax, ônix), ps (bíceps, fórceps), i/is (táxi, júri, lápis, tênis), us (vírus, bônus), um/uns (álbum, fórum), ã/ãs (órfã, ímã), ditongo (história, série, farmácia, água, mágoa).\n\nMnemônico clássico das terminações acentuadas: L, N, R, X, PS, I, US, UM, Ã, ditongo — muita gente decora pela frase "Li Na Rua Xis... " ou simplesmente pela lista. O que importa é o raciocínio inverso: se a paroxítona termina em a/e/o/em/ens, não acentua; qualquer outra terminação, acentua.\n\nArmadilhas frequentes: "item" e "itens" (paroxítonas em em/ens, sem acento — não escreva "ítem"); "hifen"? Não: hífen termina em n, leva acento. "Caráter" (singular com acento) × "caracteres" (plural, a tônica muda: ca-rac-TE-res, paroxítona em es, sem acento). "Júri", "táxi", "lápis" levam acento por terminarem em i/is. E as paroxítonas com ditongo crescente final: história, farmácia, série, família, água — todas acentuadas; é uma das terminações mais cobradas.`,
        keyPoints: [
          'Paroxítona em a/e/o/em/ens: sem acento (casa, viagem, item).',
          'Paroxítona em l, n, r, x, ps, i, us, um, ã, ditongo: com acento (fácil, hífen, história).',
          'Caráter × caracteres: a tônica muda e o acento some no plural.',
        ],
        codeBlock: `PAROXÍTONA SEM ACENTO: casa, estrada, livro, viagem, item, jovens
PAROXÍTONA COM ACENTO: fácil, nível, hífen, caráter, tórax,
  bíceps, táxi, lápis, vírus, álbum, órfã, história, água`,
      },
      {
        heading: '4. Proparoxítonas: todas acentuadas, sem exceção',
        body: `É a regra mais simples e mais cobrada: toda proparoxítona leva acento. Médico, árvore, lâmpada, geográfica, estatística, município, número, prática, último, próximo, época, ônibus, pêssego, xícara, abóbora, quilômetro. Se a tônica é a antepenúltima sílaba, acentue — não importa a terminação.\n\nO erro aqui não é a regra, é identificar a proparoxítona. Palavras que parecem proparoxítonas mas não são: "rubrica" (ru-BRI-ca), "pudico" (pu-DI-co), "fluido" (FLUI-do, ditongo ui, paroxítona sem acento), "gratuito" (gra-TUI-to), "circuito" (cir-CUI-to). E proparoxítonas que parecem paroxítonas: "íntimo", "ótimo", "péssimo", "máximo", "mínimo" — todas com acento. Também as formas verbais: "falávamos", "comêssemos", "partíssemos" são proparoxítonas acentuadas.\n\nAtenção às proparoxítonas eventuais: palavras que só viram proparoxítonas com pronomes ou terminações verbais: "diga-me"? Não (DI-ga-me, a tônica continua sendo a antepenúltima? diga-me: dí-ga-me — é proparoxítona eventual, mas a regra manda acentuar só se a forma verbal já era acentuada: "dá-me", "põe-se"? Na prática de prova de nível médio, cobram-se as proparoxítonas "normais" e as formas verbais como falávamos. Não complique.`,
        keyPoints: [
          'Toda proparoxítona é acentuada: médico, geográfica, estatística, município.',
          'Rubrica, pudico, fluido, gratuito não são proparoxítonas: sem acento.',
          'Falávamos, comêssemos: proparoxítonas verbais acentuadas.',
        ],
      },
      {
        heading: '5. Hiatos e ditongos: onde o acento aparece e some',
        body: `Hiato é o encontro de duas vogais em sílabas separadas (sa-í-da, ba-ú, pa-ís). Regra: acentua-se o i ou u tônico em hiato com a vogal anterior, quando ele forma sílaba sozinho ou seguido de s: saída, saúde, país, baú, caí, açaí, juízes, raízes? Raízes: ra-Í-zes — o i é tônico em hiato, mas seguido de z? A regra do hiato acentua i/u sozinho ou com s; em "raízes", o i está sozinho na sílaba (ra-í-zes) e leva acento. Já "raiz" (ra-iz) não leva, porque o i está acompanhado do z na mesma sílaba. Compare: ju-iz (sem acento, i + z juntos) × ju-í-zes (com acento, i sozinho). Essa é uma pegadinha fina e clássica.\n\nExceções do hiato: não se acentua i/u tônico precedido de ditongo decrescente (baiuca, feiura, boiuna) nem quando seguido de nh (rainha, moinho, campainha — o i é tônico mas sem acento). Também não se acentuam hiatos com vogais diferentes de i/u: "voo", "leem", "veem", "cooperar", "saara"? Saara sem acento. E "enjoo", "abençoo" sem circunflexo desde o Acordo.\n\nDitongos abertos éu, éi, ói: acentuados apenas nas oxítonas e monossílabas tônicas: céu, chapéu, troféu, papéis, anéis, herói, dói, constrói. Nas paroxítonas, sem acento: ideia, assembleia, estreia, jiboia, heroico, plateia. Essa é a mudança do Acordo que mais cai: quem aprendeu "idéia" precisa desaprender. Ditongos fechados (ei, ou, eu sem abertura) não levam acento por si: caixa, noite, outro, europeu (oxítona terminada em u, sem acento).`,
        keyPoints: [
          'Hiato: i/u tônico sozinho ou com s leva acento (saída, país, baú, juízes).',
          'Juiz/raiz sem acento (i + z na mesma sílaba); rainha/moinho sem acento (antes de nh).',
          'Ditongo aberto acentuado só em oxítona/monossílabo: céu, herói; ideia/jiboia sem acento.',
        ],
        callout:
          'Juiz × juízes e ideia × papéis são os dois pares que a Cesgranrio mais usa para testar hiato e ditongo. Decore os dois pares e você resolve a família inteira.',
      },
      {
        heading: '6. Acentos diferenciais que restaram e o til',
        body: `O Acordo aboliu quase todos os acentos diferenciais (para, pelo, polo, pera, forma). Restaram dois obrigatórios: pôde (passado: "ontem ele pôde vir") × pode (presente: "hoje ele pode vir"); e pôr (verbo: "vou pôr o mapa na mesa") × por (preposição: "passou por aqui"). Também se mantém o acento em têm/vêm (plural: "eles têm", "eles vêm") × tem/vem (singular), e nos derivados de ter/vir com mais de uma sílaba: mantém/mantêm, convém/convêm, detém/detêm, intervém/intervêm.\n\nO til não é acento: marca nasalização (mão, irmão, manhã, órgão). Órgão leva acento agudo no o (proparoxítona: ÓR-gão) e til no ã — os dois sinais coexistem. Ímã, órfã levam acento por serem paroxítonas terminadas em ã. E "amanhã" é oxítona terminada em ã, sem acento gráfico além do til — não escreva "amanhá".\n\nPor fim, o acento grave (crase) não é acentuação de sílaba tônica: marca a fusão da preposição a com o artigo a (à, às). Ele pertence à regência (LP9), mas aparece nas questões de acentuação como distrator: "à" não é "a acentuado por ser oxítona", é crase.`,
        keyPoints: [
          'Diferenciais vivos: pôde/pode e pôr/por. Os outros caíram.',
          'Eles têm/vêm (plural com acento) × ele tem/vem (singular sem).',
          'Til é nasalização, não acento: mão, manhã, órgão.',
        ],
      },
    ],
    glossary: [
      { term: 'Sílaba tônica', definition: 'Sílaba pronunciada com maior intensidade; sua posição classifica a palavra.', example: 'Em "geográfica", a tônica é "grá".' },
      { term: 'Oxítona', definition: 'Palavra com tônica na última sílaba.', example: 'Café, recenseador, também.' },
      { term: 'Paroxítona', definition: 'Palavra com tônica na penúltima sílaba.', example: 'Estrada, fácil, história.' },
      { term: 'Proparoxítona', definition: 'Palavra com tônica na antepenúltima sílaba; sempre acentuada.', example: 'Médico, município, estatística.' },
      { term: 'Hiato', definition: 'Encontro de vogais em sílabas separadas.', example: 'Sa-í-da, ba-ú, pa-ís.' },
    ],
    concreteExample: {
      title: 'Questão resolvida: qual palavra deveria ser acentuada?',
      scenario:
        'Assinale a alternativa em que a palavra está acentuada corretamente: (A) idéia; (B) juíz; (C) papéis; (D) ítem.',
      resolution:
        'Passo 1 — classifique cada palavra. (A) ideia: i-DEI-a, paroxítona com ditongo aberto ei — pelo Acordo, paroxítona não acentua ditongo aberto: ideia, sem acento. Errada. (B) juiz: ju-IZ, oxítona; o i está junto do z na mesma sílaba, logo não há acento de hiato: juiz. Errada. (C) papéis: pa-PÉIS, oxítona com ditongo aberto éi — acentua-se: papéis. Correta. (D) item: I-tem, paroxítona terminada em em — paroxítona em em não leva acento: item. Errada. Gabarito: C. Repare que cada errada testa uma regra diferente: ditongo em paroxítona, hiato com z, paroxítona em em.',
    },
    trap:
      'A Cesgranrio mistura grafia antiga (idéia, vôo, lingüiça) com palavras de tônica traiçoeira (rubrica, item, juiz) para que o candidato acentue pelo costume. O antídoto é mecânico: separe as sílabas, ache a tônica, aplique a regra da classe — nunca acentue "porque sempre vi assim".',
    activities: [
      {
        id: 'fix-ibge-rec-pt-06-1',
        type: 'quiz',
        prompt: 'Assinale a alternativa em que todas as palavras estão acentuadas corretamente:',
        options: [
          'médico, geográfica, estatística',
          'medico, geografica, estatistica',
          'médico, geográfíca, estatística',
          'médico, geográfica, estatístíca',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — as três são proparoxítonas (MÉ-di-co, ge-o-GRÁ-fi-ca, es-ta-TÍS-ti-ca) e toda proparoxítona é acentuada na antepenúltima sílaba. B omite os acentos obrigatórios. C e D deslocam o acento para sílaba errada ("geográfíca", "estatístíca"), o que nem corresponde à pronúncia.',
      },
      {
        id: 'fix-ibge-rec-pt-06-2',
        type: 'quiz',
        prompt: 'A palavra "fácil" é acentuada porque é:',
        options: [
          'oxítona terminada em l.',
          'paroxítona terminada em l.',
          'proparoxítona terminada em l.',
          'monossílaba tônica terminada em l.',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — FÁ-cil: tônica na penúltima sílaba (paroxítona) e terminação em l, que está na lista das terminações acentuadas das paroxítonas (fácil, nível, móvel). Não é oxítona (a tônica não é "cil") nem proparoxítona (só tem duas sílabas).',
      },
      {
        id: 'fix-ibge-rec-pt-06-3',
        type: 'quiz',
        prompt: 'Assinale a frase com acentuação correta:',
        options: [
          'A idéia da assembleia foi aprovada pelos juizes.',
          'A ideia da assembléia foi aprovada pelos juízes.',
          'A ideia da assembleia foi aprovada pelos juízes.',
          'A idéia da assembléia foi aprovada pelos juizes.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — ideia e assembleia são paroxítonas com ditongo aberto: sem acento pelo Acordo. Juízes leva acento porque o i tônico forma hiato e está sozinho na sílaba (ju-Í-zes). A e D usam a grafia antiga de ideia/assembleia e omitem o acento de juízes; B acentua assembleia indevidamente.',
      },
      {
        id: 'fix-ibge-rec-pt-06-4',
        type: 'quiz',
        prompt: 'Assinale a alternativa em que a palavra NÃO deve receber acento gráfico:',
        options: ['sofá', 'também', 'item', 'táxi'],
        correctIndex: 2,
        feedback:
          'Correta: C — item é paroxítona terminada em em, terminação que não se acentua (como viagem, ontem). Sofá é oxítona terminada em a (acentua); também é oxítona terminada em em (acentua); táxi é paroxítona terminada em i (acentua).',
      },
    ],
  },

  // ---------------------------------------------------------------- LP7
  'ibge-rec-pt-07': {
    readTimeMin: 17,
    sections: [
      {
        heading: '1. As dez classes e a pergunta que classifica cada palavra',
        body: `As classes de palavras são dez: substantivo, artigo, adjetivo, numeral, pronome, verbo, advérbio, preposição, conjunção e interjeição. A Cesgranrio não pede a lista decorada; ela destaca uma palavra numa frase e pergunta sua classe ali. A mesma palavra muda de classe conforme a função: "o jantar estava ótimo" (jantar = substantivo) × "vamos jantar cedo" (jantar = verbo). Classificar palavra isolada, fora da frase, é o erro de partida.\n\nA pergunta que classifica é: o que esta palavra faz nesta frase? Nomeia um ser/coisa? Substantivo. Caracteriza o substantivo? Adjetivo. Acompanha o substantivo indicando definição? Artigo. Indica quantidade/ordem? Numeral. Substitui ou acompanha o substantivo referindo-se às pessoas do discurso? Pronome. Expressa ação, estado ou fenômeno? Verbo. Modifica verbo, adjetivo ou outro advérbio (circunstância)? Advérbio. Liga termos com relação de dependência? Preposição. Liga orações ou termos equivalentes? Conjunção. Expressa emoção súbita? Interjeição.\n\nSeis classes são variáveis (flexionam em gênero, número, pessoa, tempo): substantivo, artigo, adjetivo, numeral, pronome e verbo. Quatro são invariáveis: advérbio, preposição, conjunção e interjeição. Saber isso ajuda a eliminar alternativas: se a palavra flexionou para concordar com um substantivo, não é advérbio nem preposição.`,
        keyPoints: [
          'Classe se define pela função na frase, não pela palavra isolada.',
          'Variáveis: substantivo, artigo, adjetivo, numeral, pronome, verbo.',
          'Invariáveis: advérbio, preposição, conjunção, interjeição.',
        ],
      },
      {
        heading: '2. Substantivo, artigo, adjetivo e numeral: o grupo nominal',
        body: `Substantivo nomeia seres, coisas, lugares, sentimentos e ações substantivadas: produtor, estrada, coragem, coleta. Pode ser comum/próprio (cidade/Petrolina), concreto/abstrato (mesa/coragem), simples/composto (guarda-chuva), primitivo/derivado (pedra/pedreiro), coletivo (enxame, rebanho, equipe? equipe é coletivo de pessoas). O teste do substantivo: ele pode ser precedido de artigo e funcionar como núcleo do sujeito ou do objeto.\n\nArtigo acompanha o substantivo: definido (o, a, os, as) indica ser conhecido/determinado; indefinido (um, uma, uns, umas) indica ser qualquer/novo no texto. "Um recenseador chegou ao sítio. O recenseador trazia o mapa." — o primeiro é indefinido (apresentação), o segundo definido (já conhecido). Adjetivo caracteriza o substantivo: estrada longa, produtor experiente, água turva. Locução adjetiva é preposição + substantivo com valor de adjetivo: "água de chuva" (= pluvial), "casa de campo" (= campestre), "amor de mãe" (= materno).\n\nNumeral indica quantidade ou ordem: cardinal (um, dois, três — quantidade exata), ordinal (primeiro, segundo — ordem), multiplicativo (dobro, triplo), fracionário (metade, terço). Cuidado: "um" pode ser artigo indefinido ("um produtor chegou" = algum produtor) ou numeral ("só um produtor chegou" = exatamente um, em oposição a dois). O contexto e a ênfase decidem — e a banca adora esse par.`,
        keyPoints: [
          'Artigo definido = ser conhecido; indefinido = ser novo/qualquer no texto.',
          'Locução adjetiva: de chuva, de campo, de mãe (valor de adjetivo).',
          '"Um" artigo (algum) × "um" numeral (exatamente um).',
        ],
        callout:
          'Substantivação: qualquer palavra vira substantivo se precedida de artigo — "o não", "o porquê", "o jantar", "o amanhã". Se tem artigo antes e funciona como nome, é substantivo naquela frase.',
      },
      {
        heading: '3. Pronome e verbo: referência e ação',
        body: `Pronome substitui ou acompanha o substantivo, referindo-se às pessoas do discurso (eu, tu, ele) ou a outros elementos do texto. Tipos: pessoais (eu, me, mim, comigo; ele, o, lhe, se), possessivos (meu, teu, seu, nosso), demonstrativos (este, esse, aquele, isto, isso, aquilo), relativos (que, quem, cujo, onde, o qual), indefinidos (alguém, ninguém, tudo, nada, algum, nenhum, cada, outro), interrogativos (quem?, qual?, quanto?). O pronome é o principal instrumento de coesão (LP4 e LP11 detalham o emprego).\n\nVerbo expressa ação (coletar, visitar), estado (estar, ficar, permanecer), fenômeno (chover, amanhecer) e se flexiona em pessoa, número, tempo e modo. É o núcleo do predicado: sem verbo não há oração. Verbos de ligação (ser, estar, ficar, parecer, permanecer, continuar) ligam sujeito a uma característica (predicativo): "A estrada estava intransitável" — "intransitável" é predicativo do sujeito, não objeto. Confundir predicativo com objeto é erro que contamina concordância e vozes verbais (LP10).\n\nLocução verbal é verbo auxiliar + verbo principal (gerúndio, particípio ou infinitivo): "está coletando", "foi transmitido", "vai visitar", "deve retornar". O auxiliar carrega pessoa/tempo; o principal carrega o sentido. Identificar a locução evita classificar "está" como verbo principal quando ele é só auxiliar.`,
        keyPoints: [
          'Pronome substitui ou acompanha o substantivo; é a cola da coesão.',
          'Verbo de ligação + predicativo: "a estrada estava intransitável".',
          'Locução verbal: auxiliar (tempo/pessoa) + principal (sentido).',
        ],
      },
      {
        heading: '4. Advérbio, preposição, conjunção e interjeição: os invariáveis',
        body: `Advérbio modifica verbo, adjetivo ou outro advérbio, indicando circunstância: tempo (hoje, ontem, logo, sempre, nunca, já, ainda), lugar (aqui, ali, longe, perto, dentro, fora), modo (bem, mal, depressa, assim, como), intensidade (muito, pouco, bastante, demais, tão), negação (não, nunca, jamais), afirmação (sim, certamente), dúvida (talvez, provavelmente). Locução adverbial: "de repente", "às vezes", "em breve", "a pé", "de manhã". Palavras terminadas em -mente são quase sempre advérbios de modo (rapidamente, certamente) — mas "mente" substantivo existe ("a mente humana").\n\nPreposição liga termos estabelecendo relação de dependência: a, ante, após, até, com, contra, de, desde, em, entre, para, perante, por, sem, sob, sobre, trás. Locuções prepositivas: "apesar de", "a fim de", "em vez de", "por causa de", "ao lado de". Contrações: do (de+o), no (em+o), pelo (por+o), à (a+a), neste (em+este). A preposição é exigida pela regência (LP9): quem manda nela é o verbo ou nome anterior.\n\nConjunção liga orações ou termos de mesma função: coordenativas (e, mas, ou, pois, logo) e subordinativas (que, se, porque, embora, quando, como, para que). Interjeição expressa emoção súbita: ah!, oh!, nossa!, cuidado!, oba!, psiu! — geralmente acompanhada de exclamação. Locução interjetiva: "meu Deus!", "ora bolas!".`,
        keyPoints: [
          'Advérbio modifica verbo/adjetivo/advérbio: circunstância de tempo, lugar, modo, intensidade.',
          'Preposição liga termos dependentes; conjunção liga orações ou termos equivalentes.',
          '-mente indica advérbio de modo (rapidamente), salvo "mente" substantivo.',
        ],
        codeBlock: `SUBSTANTIVO nomeia        ARTIGO acompanha/determina
ADJETIVO caracteriza      NUMERAL quantifica/ordena
PRONOME substitui/acompanha   VERBO ação/estado
ADVÉRBIO circunstância    PREPOSIÇÃO liga dependentes
CONJUNÇÃO liga orações    INTERJEIÇÃO emoção súbita`,
      },
      {
        heading: '5. Palavras que mudam de classe: os pares que a banca explora',
        body: `Além de "um" (artigo/numeral) e da substantivação, há pares clássicos. "Que" pode ser pronome relativo ("o mapa que recebi"), conjunção integrante ("disse que viria"), conjunção comparativa ("mais alto que o irmão"), advérbio de intensidade ("que bonito!"), pronome interrogativo ("que horas são?") e preposição em locuções ("tenho que sair" = de). "Se" pode ser conjunção condicional ("se chover, adiamos"), pronome reflexivo ("ele se machucou"), partícula apassivadora ("vendem-se sítios") e índice de indeterminação ("precisa-se de recenseadores").\n\n"Muito" pode ser advérbio de intensidade, invariável ("trabalhou muito", "muito cansado"), ou pronome indefinido, variável ("muitos produtores", "muita chuva"). O teste: se concorda com substantivo, é pronome; se modifica verbo/adjetivo e não flexiona, é advérbio. O mesmo vale para "pouco", "bastante" ("bastantes sítios" pronome; "trabalhou bastante" advérbio), "meio" ("meio-dia" substantivo; "meio cansado" advérbio = um pouco, invariável — não diga "meia cansada").\n\n"Como" pode ser conjunção comparativa ("forte como um touro"), causal ("como chovia, adiamos" = porque), conformativa ("como manda o manual" = conforme) e advérbio interrogativo de modo ("como você chegou?"). "Onde" é advérbio de lugar ou pronome relativo ("a cidade onde nasci"). Em todos os casos, a função na frase decide — nunca a palavra isolada.`,
        keyPoints: [
          'Muito/pouco/bastante: se flexiona com substantivo, pronome; se não flexiona, advérbio.',
          '"Meio cansado/meio cansada": meio advérbio é invariável.',
          '"Que", "se", "como", "onde" mudam de classe conforme a função.',
        ],
        callout:
          'Teste rápido do advérbio: retire a palavra da frase. Se a frase continua gramatical (só perde a circunstância), era advérbio. Se quebra, era outra classe essencial.',
      },
      {
        heading: '6. Como resolver questão de classes de palavras',
        body: `Passo 1: leia a frase inteira e localize a palavra destacada. Passo 2: pergunte o que ela faz ali — nomeia, caracteriza, quantifica, substitui, liga, modifica? Passo 3: aplique o teste da classe suspeita: tem artigo antes e é núcleo? Substantivo. Concorda com substantivo caracterizando-o? Adjetivo. Não flexiona e indica circunstância? Advérbio. Liga duas orações? Conjunção.\n\nExemplo: "Os novos mapas do setor foram entregues ontem." Novos: caracteriza "mapas", concorda com ele (masculino plural) → adjetivo. Ontem: indica tempo do verbo, invariável → advérbio. Do: contração de preposição de + artigo o. Foram entregues: locução verbal na voz passiva. Cada palavra tem uma função; a questão destaca uma e as alternativas oferecem as classes vizinhas — o teste funcional elimina as erradas.\n\nCuidado final: adjetivo × advérbio é a confusão mais cobrada. "Ele fala alto" (alto = advérbio de modo, invariável: "ela fala alto") × "prédio alto" (adjetivo, flexiona: "casa alta"). "Trabalho duro" pode ser adjetivo (trabalho difícil) ou advérbio ("ele trabalha duro" = muito). A concordância é o juiz: flexionou, é adjetivo/pronome; não flexionou modificando verbo, é advérbio.`,
        keyPoints: [
          'Pergunte a função na frase e aplique o teste da classe.',
          'Adjetivo flexiona com o substantivo; advérbio é invariável.',
          '"Fala alto" (advérbio) × "casa alta" (adjetivo).',
        ],
      },
    ],
    glossary: [
      { term: 'Substantivo', definition: 'Palavra que nomeia seres, coisas, lugares, sentimentos e ações substantivadas.', example: 'Produtor, estrada, coragem, coleta.' },
      { term: 'Adjetivo', definition: 'Palavra que caracteriza o substantivo, concordando com ele.', example: 'Estrada longa, produtor experiente.' },
      { term: 'Advérbio', definition: 'Palavra invariável que modifica verbo, adjetivo ou advérbio, indicando circunstância.', example: 'Chegou ontem; trabalha muito; mora longe.' },
      { term: 'Locução adjetiva', definition: 'Preposição + substantivo com valor de adjetivo.', example: 'Água de chuva, casa de campo.' },
      { term: 'Substantivação', definition: 'Uso de palavra de outra classe como substantivo, geralmente com artigo.', example: 'O não, o porquê, o jantar.' },
    ],
    concreteExample: {
      title: 'Questão resolvida: adjetivo ou advérbio?',
      scenario:
        'Na frase "A equipe trabalhou muito durante a coleta, mas visitou poucos estabelecimentos no primeiro dia", as palavras "muito" e "poucos" são, respectivamente: (A) advérbio e pronome indefinido; (B) pronome indefinido e advérbio; (C) adjetivo e adjetivo; (D) advérbio e advérbio.',
      resolution:
        'Passo 1 — "muito": modifica o verbo "trabalhou" (trabalhou quanto? muito), indica intensidade e é invariável (a equipe trabalhou muito / as equipes trabalharam muito). Logo, advérbio. Passo 2 — "poucos": acompanha e quantifica o substantivo "estabelecimentos", concordando com ele (masculino plural; seria "poucas casas"). Logo, pronome indefinido. Passo 3 — confira as alternativas: A traz advérbio e pronome, nessa ordem. Gabarito: A. O teste decisivo foi a flexão: o que concorda com substantivo não é advérbio.',
    },
    trap:
      'A Cesgranrio destaca palavras "camaleão" — muito, pouco, um, que, se, como, meio — e oferece a classe que a palavra tem em outro contexto. Quem classifica pela memória ("muito é advérbio") erra quando ele está flexionado como pronome; quem testa a função na frase acerta.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-07-1',
        type: 'quiz',
        prompt: 'Na frase "Os novos mapas do setor foram entregues ontem", a palavra "novos" é:',
        options: [
          'substantivo',
          'pronome',
          'advérbio',
          'adjetivo',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — "novos" caracteriza o substantivo "mapas" e concorda com ele em gênero e número: adjetivo. Não nomeia (substantivo), não indica circunstância invariável (advérbio) nem substitui substantivo (pronome).',
      },
      {
        id: 'fix-ibge-rec-pt-07-2',
        type: 'quiz',
        prompt: 'Na frase "Só um produtor foi encontrado na comunidade naquele dia", a palavra "um" é:',
        options: [
          'artigo indefinido, pois apresenta um ser qualquer.',
          'pronome indefinido, pois substitui o substantivo.',
          'numeral cardinal, pois indica quantidade exata em oposição a dois ou mais.',
          'advérbio, pois modifica o verbo "foi encontrado".',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — o "só" reforça a quantidade exata: exatamente um, não dois. É numeral cardinal. Seria artigo indefinido em "um produtor chegou" (algum produtor, sem ideia de contagem). Não substitui substantivo (acompanha) nem modifica verbo.',
      },
      {
        id: 'fix-ibge-rec-pt-07-3',
        type: 'quiz',
        prompt:
          'Assinale a alternativa em que a palavra em maiúsculas é um advérbio: (A) A estrada LONGA atrasou a equipe. (B) A equipe chegou CEDO ao povoado. (C) O produtor EXPERIENTE respondeu às perguntas. (D) As respostas RÁPIDAS facilitaram o registro.',
        options: [
          'A estrada LONGA atrasou a equipe.',
          'A equipe chegou CEDO ao povoado.',
          'O produtor EXPERIENTE respondeu às perguntas.',
          'As respostas RÁPIDAS facilitaram o registro.',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — "cedo" indica circunstância de tempo do verbo "chegou" e é invariável: advérbio. Em A, "longa" caracteriza "estrada" (adjetivo). Em C, "experiente" caracteriza "produtor" (adjetivo). Em D, "rápidas" caracteriza "respostas" e está flexionado no feminino plural (adjetivo) — advérbio nunca flexiona.',
      },
      {
        id: 'fix-ibge-rec-pt-07-4',
        type: 'quiz',
        prompt: 'Na frase "O jantar foi servido depois da reunião", a palavra "jantar" é:',
        options: ['verbo no infinitivo', 'substantivo', 'advérbio de tempo', 'adjetivo'],
        correctIndex: 1,
        feedback:
          'Correta: B — precedido do artigo "o" e funcionando como núcleo do sujeito ("o jantar foi servido"), "jantar" está substantivado: nomeia a refeição. Seria verbo em "vamos jantar depois da reunião". Não indica circunstância (advérbio) nem caracteriza substantivo (adjetivo).',
      },
    ],
  },

  // ---------------------------------------------------------------- LP8
  'ibge-rec-pt-08': {
    readTimeMin: 19,
    sections: [
      {
        heading: '1. A regra-mãe: o verbo concorda com o núcleo do sujeito',
        body: `Concordância verbal é o ajuste do verbo ao sujeito em número e pessoa: eu coleto, nós coletamos, eles coletam. O erro nasce quando há palavras entre o sujeito e o verbo e o candidato faz o verbo concordar com a palavra mais próxima, não com o núcleo. "A lista de endereços dos setores rurais foi atualizada" — o núcleo é "lista" (singular), não "endereços" nem "setores". Ache o núcleo perguntando "quem/o que + verbo?": o que foi atualizada? A lista. Pronto: singular.\n\nO sujeito pode vir depois do verbo, e aí o erro se multiplica: "Chegaram os recenseadores" (sujeito plural depois) × "Chegou o recenseador". "Faltam dois estabelecimentos" × "Falta um estabelecimento". Verbos como chegar, faltar, restar, sobrar, existir concordam normalmente com o sujeito posposto — não os confunda com o haver impessoal, que é a grande exceção da seção 4.\n\nSujeito composto antes do verbo: verbo no plural — "O mapa e o descritivo foram conferidos". Sujeito composto depois do verbo: o verbo pode concordar com o conjunto (plural) ou com o núcleo mais próximo: "Foram conferidos o mapa e o descritivo" / "Foi conferido o mapa e o descritivo" (esta segunda é aceita, embora a primeira seja preferível). Em prova, a forma com plural é sempre segura.`,
        keyPoints: [
          'Verbo concorda com o núcleo do sujeito, não com a palavra mais próxima.',
          'Sujeito depois do verbo continua mandando: "chegaram os recenseadores".',
          'Sujeito composto antes do verbo: plural obrigatório.',
        ],
        callout:
          'Pergunte "quem/o que faz a ação?" para achar o núcleo. Se a resposta é singular, o verbo é singular — mesmo com uma fila de plurais no meio do caminho.',
      },
      {
        heading: '2. Casos especiais de sujeito: partitivas, porcentagem, coletivo e "um dos que"',
        body: `Expressões partitivas (a maioria de, grande parte de, metade de, um grupo de + substantivo plural): o verbo pode concordar com a expressão (singular) ou com o substantivo plural — as duas são aceitas, com leve diferença de ênfase: "A maioria dos produtores respondeu" / "A maioria dos produtores responderam". Em prova, se as duas aparecerem como alternativas, procure outro erro; a banca séria não cobra esse caso como único critério. Com porcentagem, concorda-se com o número ou com o substantivo: "30% dos estabelecimentos foram visitados" / "30% da área foi visitada" — o substantivo depois do "de" orienta. Porcentagem sozinha: "30% foi o índice" (singular, pelo número 30? na verdade concorda com o valor: 1% foi, 30% foram — quando não há substantivo, o verbo segue o numeral).\n\nSubstantivo coletivo no singular pede verbo no singular: "A equipe chegou", "O rebanho pastava", "A multidão gritava". Se o coletivo vier especificado com plural, admite-se a concordância com o especificador: "Um grupo de recenseadores chegaram" (aceito) — mas "a equipe de recenseadores chegou" é a forma preferível e segura.\n\n"Um dos que" + verbo no plural, porque o "que" retoma o conjunto: "Ele foi um dos recenseadores que chegaram cedo" (os que chegaram = os recenseadores). Já "o único dos que" pede singular: "Ele foi o único dos recenseadores que chegou cedo". E com "cada um de" + plural, verbo no singular: "Cada um dos setores foi visitado".`,
        keyPoints: [
          'A maioria dos produtores respondeu/responderam: ambas aceitas.',
          'Porcentagem concorda com o substantivo que a acompanha.',
          'Um dos que chegaram (plural); o único dos que chegou (singular); cada um foi (singular).',
        ],
      },
      {
        heading: '3. Sujeito composto com pessoas diferentes e núcleos ligados por "ou/nem/com"',
        body: `Sujeito composto com pessoas gramaticais diferentes: prevalece a pessoa de menor número (eu > tu > ele): "Eu e você partiremos cedo" (nós); "Você e ele partirão" (vocês/eles, 3ª pessoa do plural); "Eu, você e ele partiremos". Com "com" em vez de "e", o verbo pode ir para o plural (concordância com o conjunto) ou ficar no singular concordando só com o primeiro núcleo, conforme a ênfase: "O supervisor com a equipe chegou" / "chegaram". Em prova, ambas costumam ser aceitas; desconfie se for o único critério.\n\nNúcleos ligados por "ou": se há exclusão (só um pode ser), verbo no singular: "O produtor ou o filho responderá ao questionário" (um dos dois). Se não há exclusão (equivalência/adição), plural: "A seca ou a enchente prejudicam a safra" (ambas prejudicam, em geral). Com "nem... nem", o verbo vai ao plural em geral: "Nem o mapa nem o descritivo foram encontrados"; singular é aceito quando se enfatiza cada um separadamente, mas o plural é a forma segura em prova.\n\nNúcleos sinônimos ou em gradação crescente: verbo pode concordar com o último ou ir ao plural: "A dedicação, o esforço, a persistência venceu/venceram". Núcleos resumidos por tudo/nada/ninguém: verbo no singular concordando com o resumidor: "Mapa, DMC, crachá: tudo foi conferido".`,
        keyPoints: [
          'Eu e você partiremos; você e ele partirão: prevalece a pessoa de menor número.',
          '"Ou" com exclusão: singular. Sem exclusão: plural.',
          'Resumidor (tudo, nada, ninguém): verbo no singular.',
        ],
      },
      {
        heading: '4. Verbos impessoais: haver, fazer, ser (tempo) e fenômenos da natureza',
        body: `Esta é a seção que mais rende ponto. Haver com sentido de existir é impessoal: fica sempre na 3ª pessoa do singular, e o que vem depois é objeto, não sujeito. "Há endereços pendentes" (não "hão"), "Havia muitos produtores na reunião" (não "haviam"), "Houve problemas na estrada". O mesmo vale para haver indicando tempo decorrido: "Há dois dias a coleta começou". Mas atenção: haver como auxiliar de outro verbo concorda com o sujeito: "Eles haviam chegado cedo" (haviam = tinham). E existir, ao contrário de haver, concorda: "Existem endereços pendentes", "Existiam muitos produtores". Trocar haver por existir muda a concordância — a banca testa exatamente isso.\n\nFazer indicando tempo decorrido ou fenômeno climático é impessoal: "Faz dois dias que partimos" (não "fazem"), "Fazia muito calor no sertão", "Faz anos que não chove assim". Ser indicando horas, datas e distâncias concorda com a expressão numérica: "São duas horas", "É uma hora", "São dez quilômetros daqui até o povoado", "Hoje são 15 de março" (aceita-se também "é 15 de março" quando se pensa no dia). Verbos de fenômeno da natureza são impessoais: chove, troveja, amanhece, anoitece, neva — sem sujeito. No sentido figurado, ganham sujeito e concordam: "Choveram reclamações na reunião".`,
        keyPoints: [
          'Haver = existir: sempre singular (há, havia, houve). Existir concorda (existem).',
          'Fazer = tempo/clima: singular (faz dois dias, fazia calor).',
          'São duas horas / é uma hora: ser concorda com a expressão.',
          'Chove, troveja, amanhece: impessoais; no figurado, concordam.',
        ],
        codeBlock: `CERTO: Há endereços pendentes.   Existem endereços pendentes.
CERTO: Havia muitos produtores.  Existiam muitos produtores.
CERTO: Faz dois dias.            São duas horas. É uma hora.
ERRADO: Haviam endereços. Fazem dois dias.`,
      },
      {
        heading: '5. Concordância nominal: adjetivo, particípio e expressões fixas',
        body: `Concordância nominal é o ajuste de artigos, adjetivos, pronomes e numerais ao substantivo em gênero e número: "as novas coordenadas foram conferidas". Quando o adjetivo se refere a dois ou mais substantivos, vai ao plural (e ao masculino se houver gêneros diferentes): "mapa e lista atualizados"; se vem antes dos substantivos, concorda com o mais próximo: "atualizados o mapa e a lista" / "atualizada a lista e o mapa" (aceita-se também o plural geral). Particípio na voz passiva concorda com o sujeito paciente: "A lista foi atualizada", "Os dados foram transmitidos".\n\nExpressões que geram dúvida: "é proibido/é necessário/é bom" + substantivo: sem artigo, invariável — "É proibido entrada de estranhos"; com artigo, concorda — "É proibida a entrada de estranhos". "Meio" advérbio é invariável: "meio cansada", "meio-dia e meia" (meia concorda com hora, subentendida). "Bastante" advérbio é invariável ("trabalhou bastante"), pronome flexiona ("bastantes sítios"). "Menos" é invariável: "menos gente", nunca "menas". "Obrigado/obrigada" concorda com quem fala: homem diz obrigado, mulher diz obrigada; "muito obrigada" (mulher), e o "muito" não flexiona.\n\nTambém: "anexo/anexa" concorda com o substantivo ("segue anexa a lista", "seguem anexos os mapas"); "incluso/inclusa" idem ("inclusa a cópia"); "mesmo" concorda quando é pronome/adjetivo ("ela mesma conferiu"), mas é invariável como advérbio ("mesmo assim", "agora mesmo"). "Só" pode ser adjetivo variável ("eles ficaram sós" = sozinhos) ou advérbio invariável ("só eles ficaram" = somente). E "quite/quites": "estou quite", "estamos quites".`,
        keyPoints: [
          'É proibido entrada (sem artigo, invariável) × é proibida a entrada (com artigo, concorda).',
          'Meio cansada, menos gente, trabalhou bastante: invariáveis.',
          'Anexa a lista / anexos os mapas: anexo concorda.',
          'Obrigado (homem) / obrigada (mulher): concorda com quem agradece.',
        ],
        callout:
          '"Menas" não existe e "meia cansada" está errado — são os dois erros de concordância nominal que a banca mais planta em frases de diálogo.',
      },
      {
        heading: '6. Pronomes de tratamento e outras concordâncias de pessoa',
        body: `Pronomes de tratamento (Vossa Senhoria, Vossa Excelência, você) levam o verbo para a 3ª pessoa, embora se refiram ao interlocutor: "Vossa Senhoria poderia assinar?" / "Você já transmitiu os dados?" O possessivo correspondente é "seu/sua": "Vossa Senhoria e sua equipe". Erro clássico: misturar "você" com "teu/te" na mesma frase formal — "Você trouxe teu mapa?" é mistura de tratamentos; na norma culta escrita, mantém-se a coerência: "Você trouxe seu mapa?" ou "Tu trouxeste teu mapa?".\n\nCom "a gente", o verbo fica na 3ª pessoa do singular: "A gente chegou cedo" (não "chegamos", na norma culta escrita). O adjetivo/particípio com "a gente" tende ao singular masculino genérico ou concorda com o grupo real: "A gente ficou cansada" é uso comum e aceito quando o grupo é feminino. Em prova formal, "a gente chegou" é a forma esperada.\n\nPor fim, o verbo "ser" em construções de identificação pode concordar com o predicativo plural: "O problema são as estradas" / "As estradas são o problema" — com sujeito singular e predicativo plural, o verbo pode ir ao plural atraído pelo predicativo, sobretudo quando este é mais "concreto". E em "quem" como sujeito, o verbo concorda com o antecedente ou fica na 3ª singular: "Fui eu quem fiz/fez o registro" — ambas aceitas; "fomos nós quem fizemos/fizeram" idem.`,
        keyPoints: [
          'Você/Vossa Senhoria + verbo na 3ª pessoa; possessivo seu/sua.',
          'Não misture você com teu/te na escrita formal.',
          'A gente chegou (singular), não "a gente chegamos".',
        ],
      },
    ],
    glossary: [
      { term: 'Núcleo do sujeito', definition: 'Substantivo principal do sujeito, com o qual o verbo concorda.', example: 'Em "a lista de endereços foi atualizada", o núcleo é "lista".' },
      { term: 'Verbo impessoal', definition: 'Verbo sem sujeito, conjugado só na 3ª pessoa do singular.', example: 'Há endereços; faz dois dias; chove.' },
      { term: 'Expressão partitiva', definition: 'Expressão que indica parte de um conjunto (a maioria de, metade de).', example: 'A maioria dos produtores respondeu/responderam.' },
      { term: 'Concordância nominal', definition: 'Ajuste de artigos, adjetivos e pronomes ao substantivo em gênero e número.', example: 'As novas coordenadas foram conferidas.' },
      { term: 'Predicativo', definition: 'Característica atribuída ao sujeito por verbo de ligação.', example: 'A estrada estava intransitável.' },
    ],
    concreteExample: {
      title: 'Questão resolvida: haver × existir × fazer',
      scenario:
        'Assinale a frase correta quanto à concordância: (A) "Haviam muitos estabelecimentos sem visita no setor." (B) "Existia muitos estabelecimentos sem visita no setor." (C) "Fazem três dias que a coleta começou." (D) "Há muitos estabelecimentos sem visita no setor."',
      resolution:
        'Passo 1 — teste cada verbo. (A) haver = existir é impessoal, sempre singular: o correto é "havia". Errada. (B) existir concorda com o sujeito "muitos estabelecimentos" (plural): o correto é "existiam". Errada — repare que A e B são erros espelhados. (C) fazer indicando tempo é impessoal: "faz três dias". Errada. (D) "há" singular com sentido de existir: correta. Gabarito: D. A questão inteira se resolve com uma única regra: haver-existir e fazer-tempo ficam no singular; existir concorda.',
    },
    trap:
      'A Cesgranrio coloca o núcleo do sujeito longe do verbo, com plurais no meio ("a lista de endereços dos setores foram..."), e troca haver por existir mantendo a concordância errada. Quem concorda com a palavra vizinha erra; quem acha o núcleo e lembra que haver-existir é impessoal acerta.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-08-1',
        type: 'quiz',
        prompt: 'Assinale a frase com concordância verbal correta:',
        options: [
          'A lista de endereços dos setores rurais foram atualizadas.',
          'A lista de endereços dos setores rurais foram atualizada.',
          'As lista de endereços dos setores rurais foi atualizada.',
          'A lista de endereços dos setores rurais foi atualizada.',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — o núcleo do sujeito é "lista" (singular), logo "foi atualizada". "Endereços" e "setores" são complementos no plural que tentam atrair o verbo. A e B fazem o verbo concordar com os complementos; C quebra a concordância nominal ("as lista").',
      },
      {
        id: 'fix-ibge-rec-pt-08-2',
        type: 'quiz',
        prompt: 'Assinale a alternativa correta:',
        options: [
          'Haviam duas equipes trabalhando no município.',
          'Fazem dois anos que o último censo foi realizado.',
          'Existem duas equipes trabalhando no município.',
          'Existia duas equipes trabalhando no município.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — existir concorda com o sujeito plural "duas equipes": existem. A erra porque haver-existir é impessoal ("havia duas equipes"). B erra porque fazer-tempo é impessoal ("faz dois anos"). D erra ao deixar existir no singular com sujeito plural.',
      },
      {
        id: 'fix-ibge-rec-pt-08-3',
        type: 'quiz',
        prompt: 'Assinale a frase correta quanto à concordância nominal:',
        options: [
          'É proibida entrada de pessoas estranhas ao setor.',
          'É proibido a entrada de pessoas estranhas ao setor.',
          'É proibida a entrada de pessoas estranhas ao setor.',
          'São proibido entradas de pessoas estranhas ao setor.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — com artigo definido ("a entrada"), a expressão concorda com o substantivo feminino: "é proibida a entrada". Sem artigo, seria invariável: "é proibido entrada". A mistura as duas construções (proibida sem artigo); B mantém invariável com artigo; D quebra número e gênero.',
      },
      {
        id: 'fix-ibge-rec-pt-08-4',
        type: 'quiz',
        prompt: 'Assinale a alternativa em que a concordância está correta:',
        options: [
          'Chegou os recenseadores ao posto censitário.',
          'Faltam apenas dois estabelecimentos para concluir o setor.',
          'A equipe de recenseadores chegaram cedo ao povoado.',
          'Um dos recenseadores que chegou cedo foi o supervisor.',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — "faltam" concorda com o sujeito posposto plural "dois estabelecimentos". A erra: sujeito plural depois do verbo pede "chegaram". C erra: o núcleo é "equipe" (singular), logo "chegou". D erra: "um dos que" pede plural ("que chegaram"), pois o relativo retoma o conjunto dos recenseadores.',
      },
    ],
  },

  // ---------------------------------------------------------------- LP9
  'ibge-rec-pt-09': {
    readTimeMin: 18,
    sections: [
      {
        heading: '1. Regência: quem exige a preposição é o verbo (ou o nome)',
        body: `Regência é a relação de dependência entre um verbo (ou nome) e seu complemento, marcada ou não por preposição. Verbo transitivo direto pede complemento sem preposição (objeto direto): "conferiu o mapa", "visitou o estabelecimento". Verbo transitivo indireto pede complemento com preposição (objeto indireto): "obedeceu às orientações", "precisa de ajuda", "gosta de café". Verbo bitransitivo pede os dois: "entregou o mapa ao supervisor" (entregou o quê? o mapa; a quem? ao supervisor). Verbo intransitivo não pede complemento: "a equipe chegou", "o produtor nasceu aqui".\n\nA preposição não é enfeite nem escolha do falante: ela é exigida pelo verbo. Trocar a preposição pode gerar erro ("obedeceu as orientações", sem crase, está errado na norma culta) ou mudar o sentido ("assistir ao filme" = presenciar; "assistir o doente" = socorrer). A Cesgranrio cobra os verbos cuja regência difere do uso coloquial — é aí que o candidato que escreve "como fala" erra.\n\nRegência nominal é o mesmo fenômeno com substantivos, adjetivos e advérbios: "compatível com o manual", "ansioso por notícias", "favorável a mudanças", "capaz de resolver", "longe de casa", "perto do povoado". A preposição exigida pelo nome precisa ser respeitada, e é ela que muitas vezes gera a crase: "favorável à coleta" (a + a).`,
        keyPoints: [
          'Transitivo direto: sem preposição. Indireto: com preposição exigida pelo verbo.',
          'A preposição é exigência do verbo/nome, não escolha livre.',
          'Trocar a preposição pode mudar o sentido do verbo.',
        ],
      },
      {
        heading: '2. Verbos que mudam de sentido conforme a regência',
        body: `Assistir: com a, presenciar ("assistiu à reunião", "assistir ao jogo"); sem preposição, socorrer/ajudar ("o médico assistiu o paciente"); com a + pessoa, caber/direito ("assiste ao produtor o direito de recusar"? na verdade: "assiste-lhe o direito"). Aspirar: com a, desejar ("aspira ao cargo"); sem preposição, respirar/sugar ("aspirou o ar puro"). Visar: com a, objetivar ("visa à melhoria dos dados" — na norma culta, visar = ter por objetivo é transitivo indireto); sem preposição, mirar/pôr visto ("visou o alvo", "visou o cheque"). Querer: sem preposição, desejar ("quero água"); com a, estimar/amar ("quer bem aos filhos" — querer a alguém). Chamar: sem preposição, convocar ("chamou o recenseador"); com de, apelidar/atribuir qualidade ("chamou-o de incompetente" / "chamou-lhe incompetente" também aceito).\n\nImplicar: sem preposição, acarretar ("a chuva implicou atraso" — não "implicou em atraso", erro comum); com com, implicar = ter implicância ("implica com o colega"). Informar: informa-se alguém de alguma coisa, ou informa-se alguma coisa a alguém — as duas construções são corretas: "informou o produtor da visita" / "informou a visita ao produtor". Avisar e certificar seguem o mesmo padrão duplo. Preferir: prefere-se uma coisa a outra, nunca "do que": "prefiro o campo à cidade" (não "prefiro o campo do que a cidade"). Chegar e ir: com a, nunca em — "chegou ao povoado", "foi à feira" (não "chegou no povoado", uso coloquial). Morar/residir: em — "mora no sítio", "reside em Petrolina".\n\nObedecer e desobedecer: sempre com a — "obedeceu às orientações", "desobedeceu ao supervisor" (e por isso admitem "foi obedecido"? Na voz passiva, obedecer admite: "as orientações foram obedecidas" é construção aceita pela gramática normativa). Pagar e perdoar: paga-se alguma coisa a alguém — "pagou a dívida ao banco", "perdoou a falta ao aluno"; com pessoa como objeto, preposição: "perdoou ao aluno". Responder: com a para pergunta/processo ("respondeu à pergunta", "responde ao processo"); sem preposição para a resposta em si ("respondeu que sim").`,
        keyPoints: [
          'Assistir a = presenciar; assistir (sem prep.) = socorrer. Aspirar a = desejar.',
          'Implicar atraso (sem em); preferir X a Y (nunca "do que"); chegar a (nunca em).',
          'Obedecer a; informar alguém de algo / algo a alguém: as duas valem.',
        ],
        codeBlock: `assistir AO filme (presenciar) | assistir O doente (socorrer)
aspirar AO cargo (desejar)     | aspirar O ar (respirar)
visar À melhoria (objetivar)   | visar O alvo (mirar)
implicou atraso (acarretar)    | implica COM o colega
prefiro campo À cidade         | chegou AO povoado`,
      },
      {
        heading: '3. Verbos de regência fixa que a banca repete',
        body: `Lista de alta frequência em prova de nível médio. Com a: obedecer, desobedecer, assistir (presenciar), aspirar (desejar), visar (objetivar), responder (à pergunta), chegar, ir, comparecer ("compareceu à reunião"), faltar ("faltou à reunião" — faltar a compromisso), aludir ("aludiu ao fato"), referir-se ("referiu-se ao mapa"), aderir ("aderiu ao programa"), proceder ("procedeu à conferência" = realizou), recorrer ("recorreu ao supervisor"). Com de: precisar, necessitar, gostar, cuidar ("cuida do sítio" / "cuida o doente" também existe com sentido de tratar), lembrar-se/esquecer-se ("lembrou-se do endereço" — com pronome, exige de; sem pronome, direto: "lembrou o endereço"), duvidar, desconfiar, depender, consistir ("consiste em"? consistir pede em: "o trabalho consiste em coletar dados" — atenção, é em, não de), participar ("participou da reunião" / "participou a notícia" = comunicou).\n\nCom em: confiar ("confia no supervisor"), acreditar ("acredita no resultado"), pensar ("pensou no problema" / "pensou sobre o problema"), consistir, morar, residir, implicar? Não — implicar acarretar é direto. Com com: simpatizar ("simpatizou com a equipe" — não "simpatizou-se"), antipatizar, concordar ("concordo com você" / "concordo com a proposta"), contar ("conto com sua ajuda" = espero; "contou a história" = narrou, direto). Com por: optar ("optou pelo setor rural"), torcer, ansiar ("anseia por notícias" também com a: "anseia a liberdade"? ansiar admite a e por).\n\nVerbos pronominais que exigem preposição e são escritos sem ela no coloquial: lembrar-se de, esquecer-se de, referir-se a, dirigir-se a, queixar-se de, arrepender-se de. E o erro inverso: acrescentar preposição onde o verbo é direto — "implicou em atraso", "visou em melhorar", "assistiu o filme" (presenciar sem a). A banca planta os dois sentidos do erro.`,
        keyPoints: [
          'Obedecer a, comparecer a, faltar a, aludir a, aderir a.',
          'Precisar de, gostar de, lembrar-se de (com pronome exige de).',
          'Confiar em, consistir em, morar em; simpatizar com (sem pronome).',
        ],
      },
      {
        heading: '4. Regência nominal: adjetivos e substantivos que pedem preposição',
        body: `Adjetivos com regência cobrada: compatível com, incompatível com; favorável a, contrário a; ansioso por/para; capaz de, incapaz de; apto a/para; acostumado a/com; habituado a; sensível a; indiferente a; obediente a; fiel a; leal a; propenso a; tendente a; referente a; relativo a; semelhante a; diferente de; próximo a/de; distante de; longe de; perto de; cheio de; vazio de; livre de; isento de; carente de; ávido por; sedento de; contente com; satisfeito com; preocupado com; responsável por; culpado de/por.\n\nSubstantivos: amor a/por ("amor à terra"), respeito a/por, medo de, receio de, aversão a, repulsa a/por, preferência por, dúvida sobre/a respeito de, certeza de, necessidade de, capacidade de, direito a, acesso a ("acesso ao estabelecimento"), visita a ("visita ao sítio"), ida a, volta de, saída de, chegada a. Repare no padrão: substantivos derivados de verbos herdam a regência do verbo — quem visita (direto) faz "visita a"? Nem sempre: "visitar o sítio" é direto, mas "visita ao sítio" pede a. O nome pede preposição mesmo quando o verbo não pede.\n\nÉ a regência nominal que gera muita crase em prova: "favorável à coleta" (favorável a + a coleta), "obediente às regras", "acesso à área restrita", "respeito às orientações". Antes de decidir a crase, pergunte: o nome/verbo anterior exige a preposição a? Se exige e o termo seguinte admite artigo a, há crase. Sem exigência de preposição, não há crase — por mais que "soe" bem.`,
        keyPoints: [
          'Compatível com, favorável a, capaz de, ansioso por, responsável por.',
          'Visita ao sítio, acesso à área: o substantivo pede a preposição.',
          'Crase nasce da regência: só há crase se algo exige a preposição a.',
        ],
        callout:
          'Método da crase em dois testes: 1) o termo anterior exige preposição a? 2) o termo seguinte aceita artigo a (troque por palavra masculina: se virar "ao", há crase)? Só com dois "sim" escreve-se à.',
      },
      {
        heading: '5. Crase: os casos obrigatórios, proibidos e facultativos',
        body: `Crase é a fusão da preposição a com o artigo a/as (ou com o a de aquele/aquela/aquilo): à = a + a; às = a + as; àquele = a + aquele. Casos obrigatórios: verbo/nome que exige a + substantivo feminino determinado — "obedeceu às orientações", "foi à feira", "chegou à sede", "referiu-se à coleta". Locuções adverbiais femininas de tempo/modo/lugar: à tarde, à noite, às vezes, à esquerda, à direita, à vista, à toa? (à toa com crase), à medida que. Locuções prepositivas: à frente de, à beira de, à procura de, à espera de. Expressões "à moda de/à maneira de" mesmo com o termo oculto: "bife à milanesa", "frango à passarinho".\n\nCasos proibidos: antes de palavra masculina ("foi a pé", "chegou a cavalo" — sem artigo feminino, sem crase); antes de verbo ("começou a coletar", "passou a responder"); antes de pronome pessoal e de tratamento em geral ("entregou a ela", "referiu-se a você" — exceção: senhora/senhorita admitem artigo); antes de substantivo feminino indeterminado/genérico ("não vou a festa alguma" — sem artigo definido); entre substantivos repetidos ("cara a cara", "dia a dia", "gota a gota"); antes de nomes de cidade que não admitem artigo ("foi a Petrolina" — teste: "voltei de Petrolina", sem artigo, logo sem crase; "foi à Bahia" — "voltei da Bahia", com artigo, logo com crase).\n\nCasos facultativos: antes de nome próprio feminino de pessoa ("entregou a/à Maria" — com artigo, crase; sem, não), antes de pronome possessivo feminino ("referiu-se a/à sua equipe") e depois da preposição até ("foi até a/à porteira"). Em prova, caso facultativo não deve ser o único critério de erro — se a banca for séria, as duas formas são aceitas. Desconfie de alternativa que condena crase facultativa.`,
        keyPoints: [
          'Obrigatória: regência com a + feminino determinado; à tarde, às vezes, à esquerda.',
          'Proibida: antes de masculino, verbo, pronome pessoal, palavra repetida (dia a dia).',
          'Cidade: voltei de Petrolina → fui a Petrolina; voltei da Bahia → fui à Bahia.',
          'Facultativa: nome próprio feminino, possessivo, depois de até.',
        ],
        codeBlock: `TESTE DA CRASE (troca por masculino):
Obedeceu às orientações -> obedeceu AOS avisos = crase
Foi à feira -> foi AO mercado = crase
Chegou a pé -> chegou... (masculino, sem artigo) = sem crase
Começou a coletar -> verbo depois = sem crase`,
      },
      {
        heading: '6. Como resolver questão de regência',
        body: `Passo 1: identifique o verbo (ou nome) e pergunte o que ele pede: quem obedece, obedece a quê? Quem precisa, precisa de quê? A pergunta com preposição revela a regência: se a pergunta natural é "obedece a quê?", o complemento vem com a. Passo 2: confira o sentido pretendido — assistir presenciando ou socorrendo? Passo 3: se houver crase em jogo, aplique o teste da troca por masculino.\n\nExemplo completo: "O recenseador obedeceu ___ orientações e chegou ___ sede do posto ___ tarde." Obedecer exige a + as orientações = às. Chegar exige a + a sede = à. À tarde é locução adverbial feminina de tempo = à. Resultado: "obedeceu às orientações e chegou à sede do posto à tarde". Três crases, três motivos diferentes — é assim que a banca monta a questão.\n\nArmadilha final: verbos com dois complementos e preposições diferentes: "informou o produtor da visita" (alguém + de algo) × "informou a visita ao produtor" (algo + a alguém). Misturar as construções ("informou o produtor a visita") é erro. O mesmo com avisar, certificar, ensinar ("ensinou o aluno a ler" / "ensinou leitura ao aluno").`,
        keyPoints: [
          'Pergunte "verbo + preposição + quê/quem?" para revelar a regência.',
          'Confira o sentido: assistir a (presenciar) × assistir (socorrer).',
          'Informar alguém de algo / algo a alguém: não misture as construções.',
        ],
      },
    ],
    glossary: [
      { term: 'Regência verbal', definition: 'Relação entre o verbo e seu complemento, com ou sem preposição exigida.', example: 'Obedecer a; precisar de; conferir (direto).' },
      { term: 'Regência nominal', definition: 'Relação entre substantivo/adjetivo/advérbio e seu complemento preposicionado.', example: 'Compatível com; favorável a; capaz de.' },
      { term: 'Objeto direto', definition: 'Complemento verbal sem preposição exigida.', example: 'Conferiu o mapa.' },
      { term: 'Objeto indireto', definition: 'Complemento verbal com preposição exigida pelo verbo.', example: 'Obedeceu às orientações.' },
      { term: 'Crase', definition: 'Fusão da preposição a com o artigo a/as, marcada pelo acento grave.', example: 'Foi à feira (a + a feira).' },
    ],
    concreteExample: {
      title: 'Questão resolvida: regência e crase juntas',
      scenario:
        'Assinale a frase correta quanto à regência e à crase: (A) "O recenseador obedeceu as orientações e chegou na sede do posto." (B) "O recenseador obedeceu às orientações e chegou à sede do posto." (C) "O recenseador obedeceu às orientações e chegou a sede do posto." (D) "O recenseador obedeceu as orientações e chegou à sede do posto."',
      resolution:
        'Passo 1 — obedecer exige preposição a: "obedeceu a + as orientações" = "obedeceu às orientações" (crase obrigatória). Isso elimina A e D. Passo 2 — chegar exige preposição a (não em): "chegou a + a sede" = "chegou à sede". A forma "chegou na sede" (A) é coloquial; "chegou a sede" (C) omite a crase obrigatória. Passo 3 — sobra B, com as duas regências e as duas crases corretas. Gabarito: B. Repare no desenho: cada alternativa errada falha em um dos dois verbos.',
    },
    trap:
      'A Cesgranrio escreve a regência do jeito que se fala ("chegou no posto", "obedeceu as orientações", "prefiro isso do que aquilo", "implicou em atraso") e oferece como se fosse norma culta. Na prova, vale a regência do manual de gramática, não a da conversa.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-09-1',
        type: 'quiz',
        prompt: 'Assinale a frase com regência verbal correta:',
        options: [
          'Ele prefere o trabalho no campo do que na cidade.',
          'Ele prefere o trabalho no campo que na cidade.',
          'Ele prefere mais o trabalho no campo do que na cidade.',
          'Ele prefere o trabalho no campo ao trabalho na cidade.',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — preferir constrói-se com a: prefere-se uma coisa a outra ("prefere o campo ao trabalho na cidade", com crase de a + o). A e C usam "do que", regência condenada com preferir (e C ainda acrescenta "mais", redundante). B omite a preposição exigida.',
      },
      {
        id: 'fix-ibge-rec-pt-09-2',
        type: 'quiz',
        prompt: 'Na frase "O médico assistiu o paciente durante a noite", o verbo "assistir" significa:',
        options: [
          'presenciar, estar presente a um espetáculo.',
          'socorrer, prestar assistência.',
          'caber como direito.',
          'desejar, almejar.',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — assistir sem preposição, com objeto direto de pessoa, significa socorrer/prestar assistência. Presenciar (A) exigiria preposição: "assistiu ao espetáculo". Caber como direito (C) constrói-se com a + pessoa ("assiste-lhe o direito"). Desejar (D) é sentido de aspirar a, não de assistir.',
      },
      {
        id: 'fix-ibge-rec-pt-09-3',
        type: 'quiz',
        prompt: 'Assinale a alternativa com emprego correto da crase:',
        options: [
          'A equipe chegou a sede do posto à tarde.',
          'A equipe chegou à sede do posto a tarde.',
          'A equipe chegou à sede do posto à tarde.',
          'A equipe chegou a sede do posto a tarde.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — chegar exige a + a sede = à sede; e "à tarde" é locução adverbial feminina de tempo, sempre com crase. A omite a primeira crase, B omite a segunda, D omite as duas. Teste do masculino: "chegou ao posto" confirma a crase em "à sede".',
      },
      {
        id: 'fix-ibge-rec-pt-09-4',
        type: 'quiz',
        prompt: 'Assinale a frase correta quanto à regência nominal:',
        options: [
          'O procedimento é compatível com o manual de coleta.',
          'O procedimento é compatível ao manual de coleta.',
          'O procedimento é compatível de o manual de coleta.',
          'O procedimento é compatível para o manual de coleta.',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — compatível exige a preposição com: "compatível com o manual". As demais trocam a preposição exigida pelo adjetivo (a, de, para), gerando erro de regência nominal. O mesmo padrão vale para incompatível com, contente com, satisfeito com.',
      },
    ],
  },

  // ---------------------------------------------------------------- LP10
  'ibge-rec-pt-10': {
    readTimeMin: 18,
    sections: [
      {
        heading: '1. Tempo, modo, pessoa: as três coordenadas do verbo',
        body: `Todo verbo conjugado carrega três informações: pessoa (quem: eu, tu, ele, nós, vós, eles), tempo (quando: presente, pretérito, futuro) e modo (como o fato é apresentado: certeza, hipótese ou ordem). Os modos são três: indicativo (fato certo/real: "ele coleta", "ele coletou", "ele coletará"), subjuntivo (hipótese, dúvida, desejo, condição: "se ele coletar", "talvez ele colete", "espero que ele colete") e imperativo (ordem, pedido, conselho: "colete!", "não colete!").\n\nTempos do indicativo que caem em prova: presente (coleta), pretérito perfeito (coletou — fato concluído), pretérito imperfeito (coletava — fato habitual ou em curso no passado), pretérito mais-que-perfeito (coletara / tinha coletado — passado anterior a outro passado), futuro do presente (coletará), futuro do pretérito (coletaria — hipótese/condição: "se chovesse, adiaríamos"). Tempos do subjuntivo: presente (que ele colete), pretérito imperfeito (se ele coletasse), futuro (quando ele coletar — atenção: o futuro do subjuntivo de verbos irregulares é traiçoeiro: quando eu puser, se ele vier, quando nós formos).\n\nFormas nominais são as que não indicam pessoa/tempo sozinhas: infinitivo (coletar), gerúndio (coletando) e particípio (coletado). Elas formam locuções verbais e aparecem em orações reduzidas. O particípio é a peça central da voz passiva analítica — guarde isso para a seção 4.`,
        keyPoints: [
          'Indicativo = certeza; subjuntivo = hipótese/dúvida; imperativo = ordem.',
          'Pretérito perfeito: fato concluído (coletou). Imperfeito: habitual/em curso (coletava).',
          'Formas nominais: infinitivo, gerúndio, particípio.',
        ],
      },
      {
        heading: '2. Regulares, irregulares, anômalos, defectivos e abundantes',
        body: `Verbo regular segue o modelo da conjugação sem alterar radical nem terminações: coletar, visitar, responder, partir. Verbo irregular altera o radical ou as terminações em algumas formas: pedir (peço), ouvir (ouço), caber (caibo), trazer (trouxe, trago), fazer (faço, fiz, feito), dizer (digo, disse, dito), ver (vejo, vi, visto), vir (venho, vim, vindo), pôr (ponho, pus, posto), ter (tenho, tive), estar (estou, estive), dar (dou, dei), saber (sei, soube), querer (quero, quis), poder (posso, pude). A banca cobra a forma correta desses verbos em frase: "se eu puser", "quando ele vier", "ele trouxe", "nós pusemos"? (pusemos está certo: pretérito perfeito de pôr, 1ª pessoa do plural).\n\nVerbo anômalo é o irregular ao extremo, com radicais completamente diferentes: ser (sou, era, fui, seja, sido) e ir (vou, ia, fui, vá, ido) — repare que ser e ir compartilham o pretérito "fui/foi/foram". Verbo defectivo não tem todas as formas: abolir, colorir, falir, precaver-se (não se conjuga "eu abolo" na norma culta; usa-se "eu abolirei" ou reformula-se), reaver (só formas com v: reavemos, reaveu). Verbo abundante tem duas formas equivalentes, sobretudo dois particípios: aceitado/aceito, entregado/entregue, pagado/pago, ganhado/ganho, gastado/gasto, elegido/eleito, imprimido/impresso, prendido/preso, soltado/solto, acendido/aceso.\n\nUso dos particípios duplos: com ter/haver (voz ativa composta), usa-se a forma regular em -ado/-ido: "tinha aceitado", "havia entregado", "tinha pago"? Atenção: pago, ganho e gasto são exceções consagradas também com ter: "tinha pago", "tinha ganho", "tinha gasto" são as formas usuais e aceitas. Com ser/estar (voz passiva), usa-se a forma irregular curta: "foi aceito", "foi entregue", "está pago", "foi eleito", "está impresso". Trocar os auxiliares é o erro plantado: "tinha aceito" e "foi aceitado" são condenados pela norma culta tradicional.`,
        keyPoints: [
          'Irregulares cobrados: peço, ouço, caibo, trouxe, fiz/feito, pus/posto, soube, quis, pude.',
          'Ser e ir são anômalos e compartilham "fui/foi/foram".',
          'Particípio duplo: tinha aceitado (ter) × foi aceito (ser); pago/ganho/gasto valem com os dois.',
        ],
        codeBlock: `COM TER/HAVER: tinha aceitado, havia entregado, tinha imprimido
COM SER/ESTAR: foi aceito, foi entregue, está impresso, foi eleito
EXCEÇÕES: tinha pago / foi pago; tinha ganho; tinha gasto`,
      },
      {
        heading: '3. Imperativo e as formas que o coloquial troca',
        body: `O imperativo afirmativo de tu e vós vem do presente do indicativo sem o s final: tu coletas → coleta tu; vós coletai. As demais pessoas (você, nós, vocês) e todo o imperativo negativo vêm do presente do subjuntivo: colete você, coletemos nós, não colete, não coletem. É por isso que "não faz isso" (coloquial) vira, na norma culta, "não faça isso" para você e "não faças isso" para tu.\n\nFormas de imperativo cobradas: sê (tu) / seja (você) — verbo ser; vem (tu) / venha (você) — vir; vai (tu) / vá (você) — ir; põe (tu) / ponha (você) — pôr; traz (tu) / traga (você) — trazer; diz (tu) / diga (você) — dizer; faz (tu) / faça (você) — fazer. Misturar tratamento (você com forma de tu) é erro de coerência que a banca planta em diálogo: "Você, traz o mapa" está errado; o certo é "você, traga o mapa" ou "tu, traz o mapa".\n\nTambém caem as formas do futuro do subjuntivo, usadas depois de se/quando: se eu for, se ele vier, quando nós pusermos, se couber, quando trouxer, se disser, quando fizer, se quiser, quando puder, se souber. Quem conjuga pelo infinitivo ("se eu pôr", "quando ele vir" no sentido de vir) erra: vir (chegar) faz "se ele vier"; ver (enxergar) faz "se ele vir". Esse par — vier (vir) × vir (ver) — é clássico de prova.`,
        keyPoints: [
          'Imperativo de tu/vós: presente sem s (coleta tu). Você/nós e negativo: subjuntivo (colete, não colete).',
          'Não misture você com forma de tu: "você, traga" / "tu, traz".',
          'Se ele vier (vir) × se ele vir (ver); se eu puser, se couber, quando trouxer.',
        ],
        callout:
          'Par que decide questão: "quando ele vier" (verbo vir) e "quando ele vir" (verbo ver). Leia o sentido da frase antes de escolher a forma.',
      },
      {
        heading: '4. Vozes verbais: ativa, passiva analítica e passiva sintética',
        body: `Voz ativa: o sujeito pratica a ação — "A equipe atualizou a lista" (sujeito agente: equipe; objeto: lista). Voz passiva analítica: o sujeito recebe a ação, com verbo ser + particípio, e o agente pode aparecer com por/pelo: "A lista foi atualizada pela equipe" (sujeito paciente: lista; agente da passiva: pela equipe). Voz passiva sintética (ou pronominal): verbo na 3ª pessoa + se apassivador, com sujeito paciente: "Atualizou-se a lista" / "Atualizaram-se as listas" — repare que o verbo concorda com o sujeito paciente: "vendem-se sítios", "alugam-se casas", "conferiram-se os endereços".\n\nSó verbo transitivo direto (ou bitransitivo) admite passiva, porque só ele tem objeto direto para virar sujeito paciente. "Obedeceu às orientações" não vira passiva comum (obedecer é indireto) — embora a gramática normativa aceite "as orientações foram obedecidas" como caso consagrado de obedecer/desobedecer. Verbos intransitivos e de ligação não têm passiva: não existe "foi chegado" nem "foi sido".\n\nNão confunda o se apassivador com outros ses: reflexivo ("ele se machucou" — sujeito pratica e recebe), índice de indeterminação do sujeito com verbo indireto/intransitivo ("precisa-se de recenseadores", "vive-se bem no campo" — verbo sempre no singular) e parte integrante do verbo pronominal ("arrependeu-se", "queixou-se"). O teste da passiva sintética: dá para transformar em passiva analítica? "Vendem-se sítios" = "Sítios são vendidos" — sim, é apassivador. "Precisa-se de recenseadores" não vira passiva — é indeterminação, e o verbo fica no singular.`,
        keyPoints: [
          'Ativa: sujeito agente. Passiva analítica: ser + particípio (+ agente com por).',
          'Passiva sintética: verbo + se, concordando com o sujeito paciente (vendem-se sítios).',
          'Só transitivo direto tem passiva. Precisa-se de... é indeterminação: singular.',
        ],
        codeBlock: `ATIVA: A equipe atualizou a lista.
PASSIVA ANALÍTICA: A lista foi atualizada pela equipe.
PASSIVA SINTÉTICA: Atualizou-se a lista. / Atualizaram-se as listas.
INDETERMINAÇÃO: Precisa-se de recenseadores. (singular, sem passiva)`,
      },
      {
        heading: '5. Transposição de voz sem mudar tempo, modo e sentido',
        body: `Transformar ativa em passiva (e vice-versa) exige três cuidados: o objeto direto vira sujeito paciente; o verbo vai para ser + particípio no mesmo tempo e modo; o sujeito agente vira agente da passiva com por/pelo (ou some, se for indeterminado). Exemplo: "O supervisor conferiu os endereços" (pretérito perfeito) → "Os endereços foram conferidos pelo supervisor" (foram = ser no pretérito perfeito + particípio conferidos, concordando com endereços). Se a ativa está no futuro ("conferirá"), a passiva é "serão conferidos"; se está no presente ("confere"), "são conferidos"; no imperfeito ("conferia"), "eram conferidos".\n\nErros plantados na transposição: mudar o tempo ("conferiu" → "são conferidos"), esquecer a concordância do particípio ("os endereços foram conferido"), trocar agente e paciente ("o supervisor foi conferido pelos endereços") e manter preposição indevida. Com verbos bitransitivos, só o objeto direto vira sujeito: "Entregou o mapa ao supervisor" → "O mapa foi entregue ao supervisor" (o objeto indireto permanece).\n\nNa passiva sintética, o cuidado é a concordância: "Conferiu-se o endereço" (singular) × "Conferiram-se os endereços" (plural). A banca oferece "conferiu-se os endereços" como se o se fosse indeterminação — mas, havendo objeto direto que vira sujeito paciente, o verbo concorda. Compare com "precisa-se de recenseadores": precisar é indireto (precisa de), logo não há sujeito paciente e o verbo fica no singular. A regência do verbo decide a concordância do se.`,
        keyPoints: [
          'Transposição mantém tempo/modo: conferiu → foram conferidos; conferirá → serão conferidos.',
          'Particípio concorda com o sujeito paciente: foram conferidos os endereços.',
          'Conferiram-se os endereços (passiva) × precisa-se de recenseadores (indeterminação).',
        ],
      },
      {
        heading: '6. Correlação verbal: os tempos conversam entre si',
        body: `Em frases com duas orações, os tempos precisam combinar. Correlações clássicas: "Se eu tivesse tempo, visitaria o povoado" (imperfeito do subjuntivo + futuro do pretérito: hipótese no presente/passado); "Se eu tiver tempo, visitarei o povoado" (futuro do subjuntivo + futuro do presente: possibilidade futura); "Quando ele chegar, começaremos" (futuro do subjuntivo + futuro). Misturar "se eu tivesse tempo, visitarei" quebra a correlação.\n\nTambém: "Espero que ele chegue cedo" (presente + presente do subjuntivo); "Esperava que ele chegasse cedo" (imperfeito + imperfeito do subjuntivo); "Era preciso que todos respondessem" (passado pede imperfeito do subjuntivo). A banca planta a mistura de tempos em frases de manual e de diálogo.\n\nE o gerúndio: expressa ação em curso ou simultânea ("está coletando", "saiu correndo"). O "gerundismo" condenado é o futuro com gerúndio sem necessidade ("vou estar transmitindo os dados" em vez de "transmitirei/vou transmitir"). Em prova de norma culta, a forma simples é a correta. Já o infinitivo pessoal flexiona quando tem sujeito próprio: "É importante os recenseadores chegarem cedo" / "para eles coletarem os dados" — flexionar o infinitivo com sujeito expresso é uso culto cobrado.`,
        keyPoints: [
          'Se tivesse, visitaria. Se tiver, visitarei. Quando chegar, começaremos.',
          'Espero que chegue; esperava que chegasse.',
          'Evite gerundismo: "vou transmitir", não "vou estar transmitindo".',
        ],
      },
    ],
    glossary: [
      { term: 'Modo indicativo', definition: 'Modo do fato certo ou real.', example: 'Ele coleta, coletou, coletará.' },
      { term: 'Modo subjuntivo', definition: 'Modo da hipótese, dúvida, desejo ou condição.', example: 'Se ele coletar; espero que colete.' },
      { term: 'Voz passiva analítica', definition: 'Sujeito paciente + verbo ser + particípio, com agente opcional introduzido por por.', example: 'A lista foi atualizada pela equipe.' },
      { term: 'Voz passiva sintética', definition: 'Verbo na 3ª pessoa + se apassivador, concordando com o sujeito paciente.', example: 'Vendem-se sítios.' },
      { term: 'Verbo abundante', definition: 'Verbo com duas formas equivalentes, geralmente dois particípios.', example: 'Aceitado/aceito; entregado/entregue.' },
    ],
    concreteExample: {
      title: 'Questão resolvida: transposição para a passiva',
      scenario:
        'A frase "O supervisor conferirá os endereços do setor" transposta para a voz passiva analítica, sem mudança de tempo, fica: (A) "Os endereços do setor são conferidos pelo supervisor." (B) "Os endereços do setor foram conferidos pelo supervisor." (C) "Os endereços do setor serão conferidos pelo supervisor." (D) "O supervisor será conferido pelos endereços do setor."',
      resolution:
        'Passo 1 — identifique as peças: sujeito agente "o supervisor", verbo "conferirá" (futuro do presente), objeto direto "os endereços do setor". Passo 2 — na passiva, o objeto vira sujeito paciente ("os endereços"), o verbo vai para ser no mesmo tempo (futuro: "serão") + particípio concordando ("conferidos"), e o agente vem com pelo ("pelo supervisor"). Resultado: "Os endereços do setor serão conferidos pelo supervisor." Passo 3 — elimine: A está no presente (são), B no passado (foram), D inverte agente e paciente. Gabarito: C.',
    },
    trap:
      'A Cesgranrio troca o tempo na transposição de voz (futuro vira presente na passiva) e planta "conferiu-se os endereços" sem concordância, fingindo que todo se é indeterminação. Quem confere tempo, particípio e regência do verbo desmonta as duas armadilhas.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-10-1',
        type: 'quiz',
        prompt:
          'A frase "A equipe transmitiu os dados ao posto" na voz passiva analítica fica:',
        options: [
          'Os dados foram transmitidos ao posto pela equipe.',
          'Os dados são transmitidos ao posto pela equipe.',
          'O posto foi transmitido os dados pela equipe.',
          'Transmitiu-se os dados ao posto pela equipe.',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — objeto direto "os dados" vira sujeito paciente; ser no pretérito perfeito ("foram", mesmo tempo de "transmitiu") + particípio concordando ("transmitidos"); agente "pela equipe"; objeto indireto "ao posto" permanece. B muda o tempo para o presente. C tenta transformar o objeto indireto em sujeito. D erra a concordância da passiva sintética ("transmitiram-se os dados") e mistura agente da passiva.',
      },
      {
        id: 'fix-ibge-rec-pt-10-2',
        type: 'quiz',
        prompt: 'Assinale a frase com a forma verbal correta:',
        options: [
          'Quando ele vir à comunidade, começaremos a coleta. (verbo vir)',
          'Se eu pôr o mapa na mesa, você confere os limites.',
          'Quando ele vier à comunidade, começaremos a coleta.',
          'Se caber no DMC, transmita os dados hoje.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — futuro do subjuntivo de vir é "vier": "quando ele vier". A usa "vir", que é futuro do subjuntivo de ver (enxergar), não de vir (chegar). B usa o infinitivo "pôr" onde cabe o futuro do subjuntivo "puser" ("se eu puser"). D usa o infinitivo "caber" onde cabe "couber" ("se couber"). Depois de se/quando com ideia de futuro, usa-se o futuro do subjuntivo, que nos irregulares difere do infinitivo.',
      },
      {
        id: 'fix-ibge-rec-pt-10-3',
        type: 'quiz',
        prompt: 'Assinale a alternativa em que o particípio está empregado corretamente:',
        options: [
          'O relatório tinha aceito pelo supervisor.',
          'O relatório foi aceitado pelo supervisor.',
          'O supervisor tinha aceitado o relatório.',
          'O supervisor foi aceito o relatório.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — aceitar tem particípio duplo: com ter/haver usa-se a forma regular "aceitado" ("tinha aceitado"); com ser/estar (passiva), a forma curta "aceito" ("foi aceito"). A mistura ter com a forma curta e ainda acrescenta agente da passiva. B usa ser com a forma regular ("foi aceitado"), condenado pela norma culta tradicional. D é construção impossível, pois mistura sujeito agente com estrutura passiva.',
      },
      {
        id: 'fix-ibge-rec-pt-10-4',
        type: 'quiz',
        prompt: 'Assinale a frase correta quanto à voz passiva sintética:',
        options: [
          'Conferiu-se os endereços do setor.',
          'Vende-se sítios na região.',
          'Precisam-se de recenseadores para o setor.',
          'Conferiram-se os endereços do setor.',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — na passiva sintética, o verbo concorda com o sujeito paciente plural "os endereços": conferiram-se. A e B deixam o verbo no singular com sujeito paciente plural. C erra ao contrário: precisar é transitivo indireto (precisa de), logo o se é índice de indeterminação e o verbo fica no singular: "precisa-se de recenseadores".',
      },
    ],
  },

  // ---------------------------------------------------------------- LP11
  'ibge-rec-pt-11': {
    readTimeMin: 18,
    sections: [
      {
        heading: '1. Pronomes pessoais: retos, oblíquos e a função de cada um',
        body: `Pronomes pessoais retos funcionam como sujeito: eu, tu, ele/ela, nós, vós, eles/elas. Pronomes oblíquos funcionam como complemento: átonos (me, te, se, o, a, lhe, nos, vos, os, as, lhes) e tônicos, precedidos de preposição (mim, ti, si, comigo, contigo, consigo, nós, vós). O erro clássico é usar reto como complemento ou oblíquo como sujeito: "para eu fazer" está correto (eu é sujeito do infinitivo fazer); "para mim fazer" está errado, porque mim não é sujeito. Já "trouxe o mapa para mim" está correto: mim é complemento da preposição para, sem verbo depois.\n\nRegra prática: se depois do pronome vem um verbo do qual ele é sujeito, use o reto (eu, tu, ele): "É para eu conferir", "Deixa eu ver", "Mandou eu sair"? Na norma culta, "mandou-me sair" ou "mandou que eu saísse" — mas "para eu + infinitivo" é a construção cobrada. Se não há verbo depois, use o oblíquo tônico: "para mim", "entre mim e você" (não "entre eu e você"), "comigo", "contigo".\n\nOs oblíquos átonos o/a/os/as substituem objeto direto: "Conferi o mapa" → "Conferi-o"; "Visitei a propriedade" → "Visitei-a". O pronome lhe substitui objeto indireto (a ele/a ela): "Entreguei o mapa ao supervisor" → "Entreguei-lhe o mapa". Trocar lhe por o quando o verbo é indireto é erro: "obedeceu-lhe" está certo (obedecer a alguém); "viu-lhe" está errado (ver alguém é direto: "viu-o"). A regência do verbo (LP9) decide o pronome.`,
        keyPoints: [
          'Para eu fazer (eu = sujeito do infinitivo); para mim (sem verbo depois).',
          'Entre mim e você, comigo, contigo: oblíquos tônicos após preposição.',
          'O/a = objeto direto; lhe = objeto indireto (a ele/a ela).',
        ],
        callout:
          'Teste do lhe: substitua por "a ele/a ela". Se a frase aceita "a ele", cabe lhe. "Entreguei a ele o mapa" → entreguei-lhe. "Vi a ele" não funciona → viu-o.',
      },
      {
        heading: '2. Demonstrativos: este, esse, aquele e a distância no texto',
        body: `Pronomes demonstrativos situam no espaço, no tempo e no texto. No espaço: este/esta/isto (perto de quem fala), esse/essa/isso (perto de quem ouve ou em posição intermediária), aquele/aquela/aquilo (longe de ambos). "Este mapa aqui na minha mão; esse aí com você; aquele lá na parede." No tempo: este indica tempo presente ou próximo ("nesta semana", "este ano"); esse, passado ou futuro próximo em relação ao momento da fala ("nessa época" já mencionada); aquele, passado distante ("naquele tempo", "naquela época" remota).\n\nNo texto, a regra mais cobrada: este/isto anuncia o que ainda vai ser dito (catáfora); esse/isso retoma o que já foi dito (anáfora). "O recenseador deve observar isto: o sigilo das respostas." (isto anuncia) × "O sigilo das respostas é obrigatório; isso deve ser observado por todos." (isso retoma). Trocar os dois é o erro plantado. Quando há dois elementos mencionados e se quer retomá-los, este retoma o último (mais próximo no texto) e aquele, o primeiro (mais distante): "Mapa e descritivo são essenciais; este detalha os limites por escrito, aquele os mostra graficamente." Repare: este = descritivo (último citado), aquele = mapa (primeiro).\n\nFormas neutras isto/isso/aquilo são invariáveis e referem-se a ideias, situações ou coisas não nomeadas: "Isso é importante", "Aquilo que ele disse". Não confundir com os variáveis este/esse/aquele, que acompanham ou substituem substantivos com gênero e número: "este setor", "essas coordenadas", "aqueles sítios". Contrações com preposições: deste, desse, daquele, neste, nesse, naquele, disto, disso, daquilo, nisto, nisso, naquilo.`,
        keyPoints: [
          'Este = perto de quem fala/anuncia; esse = perto de quem ouve/retoma; aquele = longe.',
          'Isto anuncia o que virá; isso retoma o que já foi dito.',
          'Dois elementos: este = último citado; aquele = primeiro citado.',
        ],
        codeBlock: `ANUNCIA (catáfora): Observe isto: o sigilo é obrigatório.
RETOMA (anáfora): O sigilo é obrigatório; isso deve ser observado.
DOIS ELEMENTOS: Mapa e descritivo; este (descritivo) detalha,
  aquele (mapa) mostra graficamente.`,
      },
      {
        heading: '3. Possessivos, indefinidos e interrogativos',
        body: `Pronomes possessivos indicam posse e concordam com a coisa possuída, não com o possuidor: meu/minha/meus/minhas, teu/tua, seu/sua, nosso/nossa, vosso/vossa. "A minha lista", "as minhas listas" — o possessivo flexiona com "lista". Ambiguidade clássica do seu/sua: "O supervisor entregou seu mapa" — mapa de quem? Do supervisor ou do interlocutor? A norma culta resolve com dele/dela: "entregou o mapa dele" (do supervisor) ou "o seu mapa" (do interlocutor, com você). Em questão de clareza, a forma com dele/dela é a desambiguadora.\n\nPronomes indefinidos referem-se a pessoas/coisas de modo vago: alguém, ninguém, tudo, nada, outrem, cada, algum, nenhum, qualquer, outro, certo, vários, poucos, muitos, todo. Atenção a todo/todo o: "todo o setor" = o setor inteiro; "todo setor" = qualquer setor. "Toda a equipe" (inteira) × "toda equipe" (qualquer equipe). E a algum posposto com valor negativo: "não vi produtor algum" = nenhum produtor. Ninguém/alguém são invariáveis; algum/nenhum flexionam.\n\nPronomes interrogativos perguntam: quem (pessoa), qual/quais (escolha entre opções: "qual é o seu setor?"), quanto/quanta (quantidade), que (geral: "que horas são?", "que mapa é esse?"). Qual × que: qual pede seleção entre alternativas conhecidas; que pede identificação geral. "Qual dos setores é o maior?" × "Que setor é esse?" — nuance cobrada em questões de emprego pronominal.`,
        keyPoints: [
          'Possessivo concorda com a coisa possuída: minha lista, minhas listas.',
          'Seu/sua ambíguo se resolve com dele/dela.',
          'Todo o setor = inteiro; todo setor = qualquer. Qual = escolha; que = identificação.',
        ],
      },
      {
        heading: '4. Pronomes relativos: que, quem, cujo, onde e o qual',
        body: `Pronome relativo retoma um termo anterior (antecedente) e introduz oração adjetiva: "o endereço que foi confirmado" (que = o endereço); "o produtor com quem conversei" (quem = o produtor, só para pessoas e sempre com preposição quando exigida); "a casa cuja porta estava aberta" (cujo = da casa, indica posse); "a comunidade onde moro" (onde = na comunidade, lugar); "o setor no qual trabalho" (o qual = o setor, formal, com preposição).\n\nRegras que decidem questão. Cujo indica posse e concorda com a coisa possuída, nunca leva artigo depois e não admite preposição depois dele no sentido de posse: "o produtor cujo filho estuda" (filho do produtor); errado: "cujo o filho", "cujo filho dele". Onde só para lugar (real ou figurado consolidado): "a cidade onde nasci"; errado usar onde para tempo ou situação: "no dia onde choveu" (certo: "no dia em que choveu"). Quem só para pessoas e, sem antecedente, equivale a "aquele que": "Quem trabalha no campo conhece a seca". O qual/a qual/os quais são usados após preposições longas ou para evitar ambiguidade: "o mapa do setor, o qual foi atualizado" — e concordam com o antecedente.\n\nA preposição antes do relativo é exigida pelo verbo da oração adjetiva: "o assunto de que falamos" (falar de), "a orientação a que obedecemos" (obedecer a), "o produtor com quem falei" (falar com), "a estrada por onde passamos" (passar por — onde já embute em; por onde é aceito). Omitir a preposição exigida é erro clássico: "o assunto que falamos" está errado na norma culta. E o relativo que é o mais versátil: pode ser sujeito ("o mapa que chegou"), objeto direto ("o mapa que recebi") e, com preposição, objeto indireto ("o mapa de que preciso" — precisar de).`,
        keyPoints: [
          'Cujo = posse, concorda com o possuído, sem artigo depois: cuja porta, cujo filho.',
          'Onde só para lugar; para tempo, "em que". Quem só para pessoas.',
          'A preposição antes do relativo vem do verbo: assunto de que falamos; orientação a que obedecemos.',
        ],
        callout:
          'Erro plantado nº 1 dos relativos: omitir a preposição exigida pelo verbo da oração adjetiva — "o tema que falamos" em vez de "o tema de que falamos". Pergunte sempre: o verbo pede preposição?',
      },
      {
        heading: '5. Colocação pronominal: próclise, ênclise e mesóclise',
        body: `Colocação é a posição do pronome oblíquo átono em relação ao verbo. Próclise: antes do verbo ("não me disse", "ele se levantou", "quem me chamou?"). Ênclise: depois do verbo, com hífen ("disse-me", "levantou-se", "entregue-lhe"). Mesóclise: no meio do verbo, só no futuro do presente e do pretérito, quando não há palavra que atraia o pronome para antes ("entregar-lhe-ei", "dir-me-ia", "conferir-se-á"). No uso brasileiro culto escrito, a mesóclise aparece em textos formais; em prova, ela é cobrada como forma correta nesses futuros sem atrativo.\n\nPalavras que atraem o pronome para antes do verbo (próclise obrigatória): negação (não, nunca, jamais, ninguém, nada: "não se esqueça"); advérbios (já, ainda, sempre, talvez, aqui, bem: "já me disseram", "talvez se atrase" — atenção: advérbio + pausa/vírgula pode permitir ênclise: "ontem, disse-me ele"); pronomes relativos, demonstrativos, indefinidos e interrogativos (que, quem, isso, alguém, tudo: "o mapa que me entregaram", "quem te chamou?", "tudo se resolve"); conjunções subordinativas (quando, se, embora, porque, conforme: "quando se levantar", "se me chamarem"); preposição em + gerúndio ("em se tratando de coleta").\n\nÊnclise é a regra quando o verbo abre a frase (não se inicia frase com pronome oblíquo na norma culta: "Disseram-me que..." e não "Me disseram que..." — esta é coloquial) e após pausa marcada por vírgula, ponto e vírgula ou dois-pontos. Em locuções verbais, o pronome pode ir antes do auxiliar (com atrativo), entre auxiliar e principal ou depois do principal: "não lhe posso entregar" / "posso entregar-lhe" / "posso lhe entregar" (esta última, comum no Brasil, é aceita). Com particípio, nunca se usa ênclise ao particípio: "tinha-me dito" ou "tinha dito a mim", nunca "tinha dito-me".`,
        keyPoints: [
          'Próclise obrigatória com negação, advérbio, relativo, interrogativo, conjunção subordinativa.',
          'Não se começa frase com pronome oblíquo na norma culta: "Disseram-me...", não "Me disseram...".',
          'Mesóclise só no futuro sem atrativo: entregar-lhe-ei, dir-me-ia.',
          'Nunca ênclise ao particípio: tinha-me dito (não "tinha dito-me").',
        ],
        codeBlock: `PRÓCLISE (antes): não me disse | quem te chamou? | já se levantou
ÊNCLISE (depois): disse-me | levantou-se | entregue-lhe o mapa
MESÓCLISE (meio, futuro): entregar-lhe-ei | conferir-se-á
ERRADO (norma culta): Me disseram que a coleta começa hoje.`,
      },
      {
        heading: '6. Clareza referencial: o pronome não pode gerar ambiguidade',
        body: `A função maior do pronome é retomar sem confundir. Ambiguidade clássica: "O supervisor disse ao recenseador que ele deveria transmitir os dados" — ele é o supervisor ou o recenseador? A reescrita clara repete o substantivo ou usa discurso direto. Em questão de reescrita, a alternativa correta é a que elimina a ambiguidade sem mudar o sentido.\n\nOutros cuidados de clareza: o pronome deve ter antecedente identificável e concordar com ele ("as coordenadas foram conferidas e elas transmitidas" — elas = coordenadas); pronomes demonstrativos devem respeitar a distância textual (este/esse/aquele); possessivo seu/sua ambíguo pede dele/dela; relativo cujo precisa de antecedente possuidor claro. Quando o antecedente está longe ou há dois candidatos do mesmo gênero/número, a norma culta manda repetir o substantivo em vez de pronominalizar.\n\nMétodo para questão de referência: substitua o pronome por cada candidato a referente e releia a frase. O correto é o que mantém concordância (gênero/número), sentido e lógica da ação (quem pode fazer o quê). Se dois candidatos funcionam, a frase é ambígua — e, se a questão pede a reescrita clara, escolha a que nomeia o referente.`,
        keyPoints: [
          'Pronome ambíguo se resolve repetindo o substantivo ou usando dele/dela.',
          'Substitua o pronome pelo candidato e confira concordância e lógica.',
          'Antecedente longe ou duplicado: repita o nome, não pronominalize.',
        ],
      },
    ],
    glossary: [
      { term: 'Pronome reto', definition: 'Pronome pessoal que funciona como sujeito (eu, tu, ele, nós, vós, eles).', example: 'Para eu conferir o mapa.' },
      { term: 'Pronome oblíquo', definition: 'Pronome pessoal que funciona como complemento (me, te, o, a, lhe, mim, ti, si).', example: 'Entreguei-lhe o mapa; trouxe para mim.' },
      { term: 'Próclise', definition: 'Colocação do pronome oblíquo antes do verbo.', example: 'Não me disse; quem te chamou?' },
      { term: 'Ênclise', definition: 'Colocação do pronome oblíquo depois do verbo, com hífen.', example: 'Disse-me; levantou-se.' },
      { term: 'Mesóclise', definition: 'Colocação do pronome no meio do verbo, no futuro sem palavra atrativa.', example: 'Entregar-lhe-ei o relatório.' },
      { term: 'Pronome relativo', definition: 'Pronome que retoma um antecedente e introduz oração adjetiva (que, quem, cujo, onde).', example: 'O endereço que foi confirmado.' },
    ],
    concreteExample: {
      title: 'Questão resolvida: colocação pronominal',
      scenario:
        'Assinale a frase com colocação pronominal correta segundo a norma culta: (A) "Me disseram que a coleta começa amanhã." (B) "Não disseram-me que a coleta começa amanhã." (C) "Disseram-me que a coleta começa amanhã." (D) "Que a coleta começa amanhã, disseram me."',
      resolution:
        'Passo 1 — A inicia a frase com pronome oblíquo ("Me disseram"), construção coloquial condenada na escrita culta. Passo 2 — B tem negação ("não"), palavra atrativa que exige próclise: o correto seria "Não me disseram"; a ênclise depois de negação está errada. Passo 3 — D separa o pronome do verbo sem hífen e sem função ("disseram me"), forma inexistente. Passo 4 — C abre com o verbo e usa ênclise com hífen ("Disseram-me"), colocação padrão de início de frase. Gabarito: C. A questão testa duas regras: não iniciar frase com oblíquo e próclise obrigatória após negação.',
    },
    trap:
      'A Cesgranrio escreve a colocação do português falado ("me disseram", "não esqueça-se", "para mim fazer") e a oferece como norma culta, além de trocar isto/isso (anunciar × retomar) e omitir a preposição antes do relativo ("o tema que falamos"). Quem aplica as regras de atrativo, de sujeito do infinitivo e de regência do relativo desmonta as três.',
    activities: [
      {
        id: 'fix-ibge-rec-pt-11-1',
        type: 'quiz',
        prompt: 'Assinale a frase correta quanto ao emprego dos pronomes pessoais:',
        options: [
          'Trouxe o mapa para eu conferir os limites do setor.',
          'Trouxe o mapa para mim conferir os limites do setor.',
          'Entre eu e você, não há segredos sobre a coleta.',
          'Ele entregou o questionário para mim responder.',
        ],
        correctIndex: 0,
        feedback:
          'Correta: A — depois de "para" vem o infinitivo "conferir", cujo sujeito é "eu": pronome reto. B e D erram ao usar "mim" como sujeito do infinitivo ("para mim conferir/responder" — o certo é "para eu conferir/responder"; "para mim" só cabe sem verbo depois: "trouxe para mim"). C erra: após a preposição "entre", usa-se o oblíquo tônico: "entre mim e você".',
      },
      {
        id: 'fix-ibge-rec-pt-11-2',
        type: 'quiz',
        prompt:
          'Complete corretamente: "O supervisor fez um alerta: ___ não deve ser esquecido por ninguém. O sigilo das respostas é obrigatório; ___ protege o produtor."',
        options: [
          'isso / isto',
          'isso / isso',
          'isto / isto',
          'isto / isso',
        ],
        correctIndex: 3,
        feedback:
          'Correta: D — na primeira lacuna, o pronome anuncia o que será dito em seguida ("o sigilo..."): isto (catáfora). Na segunda, retoma o que já foi afirmado (a obrigatoriedade do sigilo): isso (anáfora). A inverte os dois usos; C e B repetem a mesma forma, errando uma das lacunas.',
      },
      {
        id: 'fix-ibge-rec-pt-11-3',
        type: 'quiz',
        prompt: 'Assinale a frase com emprego correto do pronome relativo:',
        options: [
          'O assunto que falamos ontem é o sigilo dos dados.',
          'O assunto de que falamos ontem é o sigilo dos dados.',
          'O produtor cujo a casa fica longe foi visitado hoje.',
          'O dia onde choveu muito atrasou a coleta.',
        ],
        correctIndex: 1,
        feedback:
          'Correta: B — falar exige a preposição de (falar de algo), que deve aparecer antes do relativo: "assunto de que falamos". A omite a preposição exigida. C erra: cujo não admite artigo depois ("cuja casa", sem "a"). D erra: onde só indica lugar; para tempo, usa-se "em que" ("o dia em que choveu").',
      },
      {
        id: 'fix-ibge-rec-pt-11-4',
        type: 'quiz',
        prompt: 'Assinale a alternativa com colocação pronominal correta:',
        options: [
          'Nunca esqueça-se de conferir o mapa.',
          'Quem chamou-te para a reunião?',
          'Entregar-lhe-ei o relatório amanhã.',
          'Me entregaram o relatório ontem.',
        ],
        correctIndex: 2,
        feedback:
          'Correta: C — no futuro do presente, sem palavra atrativa, usa-se a mesóclise: "entregar-lhe-ei". A erra: "nunca" é negação e atrai o pronome para antes do verbo ("nunca se esqueça"). B erra: "quem" (interrogativo) exige próclise ("quem te chamou?"). D inicia a frase com pronome oblíquo, construção coloquial; na norma culta: "Entregaram-me o relatório ontem".',
      },
    ],
  },
};
