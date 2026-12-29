import { StudyArticle } from '../types';

/**
 * MÓDULO I — CONHECIMENTOS GERAIS (19 Capítulos Completos — 100% dos itens e subitens do Edital BCB 2026)
 * Contempla legislação (incluindo alterações), doutrina, súmulas e jurisprudência dominante dos Tribunais Superiores.
 * Cada capítulo possui 3–4 seções aprofundadas com keyPoints, quadro esquemático (codeBlock),
 * glossário completo (4–6 termos), exemplo concreto, pegadinha de banca e 2 atividades comentadas.
 */
export const GENERAL_DETAILED_GUIDES: StudyArticle[] = [
  // ===================== LÍNGUA PORTUGUESA (5 BLOCOS — ITENS 1 A 6.4) =====================
  {
    id: 'guide-pt-1',
    subjectId: 'portugues',
    topicId: 'pt-1',
    editalCode: 'PT 1–2',
    title: 'Compreensão, Interpretação e Reconhecimento de Tipos e Gêneros Textuais',
    subtitle: 'Itens 1 e 2: leitura literal vs. inferência, pressupostos, subentendidos, funções da linguagem, intertextualidade, 5 tipos e gêneros variados',
    readTimeMin: 14,
    tags: ['Compreensão', 'Interpretação', 'Tipologia', 'Gêneros', 'FGV'],
    sections: [
      {
        heading: '1. Compreensão vs. Interpretação, Pressupostos e Subentendidos',
        body: 'Na FGV, compreender significa localizar informação que está explicitamente registrada no texto (mesmo parafraseada por sinônimos). Interpretar significa extrair uma inferência logicamente autorizada pelo texto, sem acrescentar fatos externos ou generalizações indevidas.',
        keyPoints: [
          'Extrapolação (erro clássico): trazer conhecimento verdadeiro do mundo real que não está sustentado pelo texto.',
          'Redução/Generalização (erro clássico): converter parte em todo ("alguns servidores" → "todos os servidores") ou ignorar restrições.',
          'Contradição: afirmar o oposto da ideia central ou inverter relação de causa e consequência apresentada pelo autor.',
          'Pressuposto: ideia implícita garantida por marcadores linguísticos (ex.: "voltou a", "ainda", "deixou de", "já", "até"). O autor não pode negá-la sem se contradizer.',
          'Subentendido: insinuação dependente do contexto e da intenção pragmática — não está presa à gramática e permite recuo ("eu não quis dizer isso").',
        ],
      },
      {
        heading: '2. Intertextualidade, Coerência e Funções da Linguagem',
        body: 'Textos dialogam com outros textos e atendem a intenções comunicativas específicas (modelo de Roman Jakobson), frequentemente cobradas na FGV para identificar a finalidade predominante de trechos jornalísticos, técnicos ou literários.',
        keyPoints: [
          'Função Referencial (Denotativa): foco no referente/informação objetiva (notícias, relatórios do BCB, leis, manuais).',
          'Função Emotiva (Expressiva): foco no emissor, subjetividade e 1ª pessoa (crônicas, memórias, cartas pessoais).',
          'Função Conativa (Apelativa): foco no receptor, busca convencer ou instruir (editais, campanhas educativas, peças publicitárias).',
          'Função Metalinguística: o código explica o próprio código (dicionário, gramática, poema sobre fazer poesia).',
          'Função Fática (testa o canal: "Alô?", "Certo?") e Função Poética (foco na forma e elaboração estética da mensagem).',
          'Intertextualidade explícita (citação, epígrafe, referência direta) vs. implícita (paródia, paráfrase, alusão).',
        ],
      },
      {
        heading: '3. Tipos Textuais (5 Fixos) vs. Gêneros Textuais (Múltiplos e Sociais)',
        body: 'Tipo textual define a sequência estrutural/linguística predominante (são 5 clássicos). Gênero textual é a realização social concreta usada em determinada esfera (ofício, parecer, editorial, reportagem, lei, ata, crônica, infográfico). Um mesmo gênero pode mesclar vários tipos (sequências tipológicas).',
        keyPoints: [
          'Narrativo: sucessão de eventos no tempo com narrador, personagens, espaço e enredo (verbos de ação no pretérito perfeito/imperfeito).',
          'Descritivo: caracterização estática de seres, objetos ou cenários (adjetivos, locuções adjetivas, verbos de estado no presente/imperfeito).',
          'Dissertativo-Expositivo: informa ou explica um assunto de forma neutra e impessoal (verbete, relatório técnico, nota informativa).',
          'Dissertativo-Argumentativo: defende ponto de vista/tese com argumentos e contra-argumentos (editorial, artigo de opinião, redação FGV).',
          'Injuntivo (Instrucional/Prescritivo): orienta, regula ou comanda ações (imperativo, infinitivo ou futuro normativo: leis, editais, manuais).',
        ],
        codeBlock: `MAPA RÁPIDO — TIPOS × GÊNEROS × MARCAS LINGUÍSTICAS:
+--------------------------+----------------------------------+-------------------------------+
| Tipo Textual             | Marca Gramatical Predominante    | Gêneros Comuns em Prova       |
+--------------------------+----------------------------------+-------------------------------+
| Narrativo                | Ações no passado + progressão    | Conto, crônica, notícia       |
| Descritivo               | Adjetivos + verbos de estado     | Retrato, laudo, anúncio       |
| Dissertativo-Expositivo  | 3ª pessoa + conceitos objetivos  | Verbete, relatório, ata       |
| Dissertativo-Argumentat. | Tese + conectivos lógicos        | Editorial, ensaio, parecer    |
| Injuntivo / Instrucional | Imperativo / infinitivo / dever  | Edital, lei, manual, receita  |
+--------------------------+----------------------------------+-------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Paráfrase', definition: 'Reescrita de ideia alheia ou própria com outras palavras preservando o sentido original.', example: '"É vedado estacionar" = "Não se permite estacionar".' },
      { term: 'Pressuposto', definition: 'Sentido implícito obrigatório ativado por palavra-gatilho linguística.', example: '"O órgão deixou de exigir cópia autenticada" pressupõe que exigia antes.' },
      { term: 'Subentendido', definition: 'Sugestão implícita derivada do contexto comunicativo, passível de negação pelo falante.' },
      { term: 'Polifonia', definition: 'Presença de múltiplas vozes ou pontos de vista dentro de um mesmo texto (discurso direto, indireto, citações).' },
      { term: 'Sequência Tipológica', definition: 'Trecho narrativo, descritivo ou argumentativo inserido dentro de um gênero predominante diferente.' },
    ],
    concreteExample: {
      title: 'Exemplo Concreto FGV — Compreensão × Extrapolação',
      scenario: 'Texto: "A adoção de inteligência artificial tende a reduzir o tempo de triagem administrativa, mas não dispensa supervisão humana qualificada." Alternativa A: "A IA elimina integralmente o trabalho humano." Alternativa B: "A IA pode acelerar a triagem, mantendo necessária a supervisão humana."',
      resolution: 'A alternativa B preserva o grau de modalidade ("tende a reduzir" → "pode acelerar") e a ressalva final ("não dispensa" → "mantendo necessária"). A alternativa A comete contradição e exagero absoluto.',
    },
    fgvTrap: 'Desconfie de alternativas com termos absolutos ("sempre", "nunca", "exclusivamente", "totalmente", "elimina") quando o texto-base emprega modalizadores cautelosos ("tende a", "costuma", "pode", "parte de").',
    activities: [
      {
        id: 'act-pt1-1',
        type: 'quiz',
        prompt: 'A frase "O Banco Central voltou a publicar o relatório mensal em formato aberto" traz qual pressuposto obrigatório?',
        options: [
          'O órgão nunca havia publicado o relatório anteriormente.',
          'O relatório já foi publicado em formato aberto antes, houve interrupção e agora foi retomado.',
          'Todos os órgãos públicos adotam formato aberto obrigatoriamente.',
          'O relatório só existe em versão impressa.',
        ],
        correctIndex: 1,
        feedback: 'O verbo "voltar a" é marcador linguístico clássico de pressuposto: indica retomada de uma ação anterior interrompida.',
      },
      {
        id: 'act-pt1-2',
        type: 'caso_pratico',
        prompt: 'Um manual interno que dispõe "1. Bloqueie a estação ao sair; 2. Utilize autenticação multifator; 3. Comunique incidentes à equipe de SI" apresenta predominância de qual tipo textual?',
        options: ['Narrativo', 'Descritivo', 'Injuntivo (instrucional)', 'Emotivo-poético'],
        correctIndex: 2,
        feedback: 'O emprego de verbos no imperativo voltados a orientar procedimentos caracteriza claramente a tipologia injuntiva/instrucional.',
      },
    ],
  },
  {
    id: 'guide-pt-2',
    subjectId: 'portugues',
    topicId: 'pt-2',
    editalCode: 'PT 3–4.2',
    title: 'Ortografia Oficial, Coesão Textual e Emprego de Tempos e Modos Verbais',
    subtitle: 'Itens 3, 4.1 e 4.2: Novo Acordo Ortográfico, hífen, porquês, referenciação/substituição/repetição/conectores e correlação verbal',
    readTimeMin: 15,
    tags: ['Ortografia', 'Hífen', 'Coesão 4.1', 'Tempos Verbais 4.2'],
    sections: [
      {
        heading: '1. Item 3 — Ortografia Oficial (Novo Acordo, Hífen e Porquês)',
        body: 'O Acordo Ortográfico vigente simplificou trema, acentos diferenciais e regras do hífen, mantendo cobrança intensa sobre acentuação gráfica, emprego de letras (S/Z/X/CH/G/J) e os 4 porquês.',
        keyPoints: [
          'Acentuação: ditongos abertos éi/ói perderam acento em paroxítonas (ideia, assembleia, heroico), mas mantêm em oxítonas/monossílabas (papéis, herói, constrói). Hiatos oo/ee perderam acento (voo, enjoo, creem, leem).',
          'Acentos diferenciais mantidos: pôde (passado) × pode (presente); pôr (verbo) × por (preposição); têm/vêm (plural) × tem/vem (singular); derivados de ter/vir (mantém/mantêm, intervém/intervêm).',
          'Hífen (regra geral dos prefixos): letras IGUAIS separam (micro-ondas, anti-inflamatório, inter-regional); letras DIFERENTES juntam (autoescola, infraestrutura, semianalfabeto); prefixo terminado em vogal + R ou S dobra a consoante (minissaia, autorretrato, contrarregra). Prefixo + H sempre tem hífen (anti-higiênico, super-homem).',
          'Os 4 porquês: por que (pergunta ou "pelo qual"); por quê (antes de pontuação/final de frase); porque (resposta/explicação/causa); porquê (substantivo = "o motivo", precedido de determinante).',
        ],
      },
      {
        heading: '2. Item 4.1 — Coesão Referencial, Substituição, Repetição e Sequenciação',
        body: 'Coesão textual é a articulação gramatical entre palavras, orações e parágrafos. A referenciação pode ser endofórica (dentro do texto: anáfora/catáfora) ou exofórica/dêitica (fora do texto: tempo/espaço do momento da fala).',
        keyPoints: [
          'Anáfora: retoma termo já citado ("O parecer saiu ontem; ele será anexado"). Catáfora: anuncia termo futuro ("A norma exige isto: transparência").',
          'Uso rigoroso de Este × Esse na FGV: "esse/isso" retoma termo anterior (anáfora); "este/isto" antecipa o que vem depois (catáfora) ou retoma o ÚLTIMO elemento citado em dupla ("esta" = mais próximo; "aquela" = mais distante).',
          'Substituição lexical e elipse/zeugma: uso de sinônimos, hiperônimos ("Banco Central" → "autarquia"), nominalizações e omissão de termo já mencionado ("Analisamos o contrato e [nós] aprovamos a cláusula").',
          'Repetição enfática vs. viciosa: repetir termo-chave pode criar progressão ou ênfase estilística; repetir sem propósito empobrece o texto.',
          'Sequenciação por conectores: operadores argumentativos que sinalizam adição, oposição, causa, consequência, concessão, condição, tempo ou conclusão.',
        ],
      },
      {
        heading: '3. Item 4.2 — Emprego e Correlação de Tempos e Modos Verbais',
        body: 'O modo Indicativo expressa certeza/fato; o Subjuntivo expressa hipótese, dúvida, desejo ou concessão; o Imperativo expressa ordem, orientação ou pedido. A FGV testa sobretudo o valor semântico e a correlação temporal entre oração principal e subordinada.',
        keyPoints: [
          'Pretérito Perfeito (ação concluída pontual: "aprovou") × Imperfeito (ação contínua/habitual no passado ou polidez: "aprovava", "queria pedir").',
          'Pretérito Mais-que-Perfeito (passado anterior a outro passado: "Quando o edital saiu, Ana já estudara / tinha estudado").',
          'Futuro do Pretérito ("faria", "seria"): hipótese, incerteza jornalística ("o índice cairia") ou consequência de condição irreal.',
          'Correlação obrigatória: Se + Pretérito Imperfeito do Subjuntivo ("estudasse") → Futuro do Pretérito ("passaria"). Se + Futuro do Subjuntivo ("estudar") → Futuro do Presente ("passará").',
          'Atenção aos verbos irregulares em prova: "quando eu VIR" (ver), "quando ele VIER" (vir), "se eu PUSER" (pôr), "se ele MANTIVER" (manter), "quando ele REQUERER" (requerer).',
        ],
        codeBlock: `TABELA DE CORRELAÇÃO VERBAL E DÊIXIS TEXTUAL:
+----------------------------------------+--------------------------------------+
| Oração Condicional / Temporal          | Oração Principal Correspondente      |
+----------------------------------------+--------------------------------------+
| Se o órgão APROVAR a medida... (fut.)  | ...o sistema OPERARÁ melhor (fut.pr) |
| Se o órgão APROVASSE a medida... (imp) | ...o sistema OPERARIA melhor (f.pt.) |
| Se o órgão TIVESSE aprovado... (m.q.p) | ...o sistema TERIA operado melhor    |
+----------------------------------------+--------------------------------------+
| Referenciação: "A LRF e a 14.133..."   | ESTA = 14.133 | AQUELA = LRF         |
|                "...exige ISTO: ética"  | Catáfora (anuncia o que segue)       |
+----------------------------------------+--------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Anáfora', definition: 'Mecanismo coesivo que retoma um referente já mencionado anteriormente no texto.', example: '"A lei foi publicada; ela já está em vigor."' },
      { term: 'Catáfora', definition: 'Mecanismo coesivo que projeta ou antecipa um referente que aparecerá logo adiante.', example: '"Recomendo isto: revise a Lei 8.112."' },
      { term: 'Zeugma', definition: 'Tipo específico de elipse em que se omite um termo (geralmente verbo) já expresso em oração anterior.', example: '"Uns estudam direito; outros [estudam], AFO."' },
      { term: 'Dêixis', definition: 'Referência que depende da situação de enunciação (aqui, agora, ontem, eu, você).' },
      { term: 'Hiperônimo', definition: 'Palavra de sentido mais amplo usada para retomar outra mais específica (hipônimo), ex.: "norma" retomando "decreto".' },
    ],
    concreteExample: {
      title: 'Coesão e Correlação na Prática FGV',
      scenario: '"Se a equipe mantiver o cronograma, entregará o relatório. Quanto à LRF e à Lei 14.133, esta disciplina licitações; aquela, gestão fiscal."',
      resolution: '"Mantiver" (futuro do subjuntivo de manter) correlaciona perfeitamente com "entregará" (futuro do presente). "Esta" retoma o termo mais próximo (Lei 14.133); "aquela", o mais distante (LRF). A vírgula após "aquela" marca o zeugma do verbo "disciplina".',
    },
    fgvTrap: 'Nunca use "se ele manter" ou "quando eu ver"! As formas corretas exigem o radical do pretérito perfeito: "se ele MANTIVER", "quando ele INTERVIER", "quando eu VIR".',
    activities: [
      {
        id: 'act-pt2-1',
        type: 'quiz',
        prompt: 'Em "O parecer analisou duas leis: a 8.112 e a 14.133. Esta regula licitações; aquela, o regime dos servidores", o pronome "aquela" retoma:',
        options: ['A Lei 14.133', 'A Lei 8.112', 'O parecer', 'Licitações'],
        correctIndex: 1,
        feedback: 'Em enumeração de dois termos, "esta" retoma o mais próximo (Lei 14.133) e "aquela" retoma o mais distante (Lei 8.112).',
      },
      {
        id: 'act-pt2-2',
        type: 'quiz',
        prompt: 'Assinale a alternativa inteiramente correta quanto à ortografia oficial e ao emprego de verbo:',
        options: [
          'A microempresa fará uma auto-escola de antiinflamatórios.',
          'Se o servidor manter a calma, ele saberá o porquê da recusa.',
          'Caso a comissão intervenha no caso, haverá um contrarregulamento claro.',
          'Quando o fiscal ver a falha, não saberá por que houve erro.',
        ],
        correctIndex: 2,
        feedback: '"Intervenha" (presente do subjuntivo) e "contrarregulamento" (vogal + r → dobra o r) estão corretos. As demais erram autoescola, anti-inflamatório, mantiver e vir.',
      },
    ],
  },
  {
    id: 'guide-pt-3',
    subjectId: 'portugues',
    topicId: 'pt-3',
    editalCode: 'PT 5.1–5.4',
    title: 'Morfossintaxe do Período: Classes, Coordenação, Subordinação e Pontuação',
    subtitle: 'Itens 5.1 a 5.4: valor contextual das 10 classes, relações coordenadas, orações substantivas/adjetivas/adverbiais e sinais de pontuação',
    readTimeMin: 15,
    tags: ['Classes 5.1', 'Coordenação 5.2', 'Subordinação 5.3', 'Pontuação 5.4'],
    sections: [
      {
        heading: '1. Item 5.1 — Emprego e Transposição Contextual das Classes de Palavras',
        body: 'A FGV raramente pede classificação isolada: ela cobra como a mesma palavra muda de classe e de sentido conforme o contexto sintático (derivação imprópria e valores morfossintáticos).',
        keyPoints: [
          'Teste do QUE: trocou por "o qual / a qual" = Pronome Relativo (oração adjetiva); trocou toda a oração por "ISSO" = Conjunção Integrante (oração substantiva).',
          'Bastante / Meio / Muito / Caro: quando determinam substantivo, são variáveis (adjetivo/pronome: "bastantes recursos", "meia página"); quando modificam verbo, adjetivo ou advérbio, são invariáveis (advérbio: "estão meio cansados", "trabalham bastante").',
          'Partícula SE: apassivadora (VTD), índice de indeterminação (VTI/VI/VL), pronome reflexivo, parte integrante do verbo, conjunção integrante ("não sei se virá") ou condicional ("se estudar, passará").',
          'Pronome demonstrativo "O" (= "aquele", antes de "que/de": "o que disse foi claro") × artigo × pronome oblíquo átono.',
        ],
      },
      {
        heading: '2. Itens 5.2 e 5.3 — Relações de Coordenação e Subordinação',
        body: 'Na coordenação, as orações são sintaticamente independentes; na subordinação, uma oração exerce função sintática dentro de outra (sujeito, objeto, complemento nominal, aposto, adjunto adnominal ou adjunto adverbial).',
        keyPoints: [
          'Coordenadas Sindéticas (5 tipos): Aditivas (e, nem, não só... mas também), Adversativas (mas, porém, contudo, todavia, entretanto, no entanto), Alternativas (ou... ou, ora... ora, quer... quer), Conclusivas (logo, portanto, por conseguinte, pois posposto ao verbo) e Explicativas (pois anteposto ao verbo, porque, que).',
          'Atenção ao valor do "E": pode ter valor ADVERSATIVO ("Estudou pouco e passou" = mas) ou CONCLUSIVO ("Cumpriu todas as regras e foi homologado" = portanto).',
          'Subordinadas Substantivas (6 — valem "ISSO"): Subjetiva, Objetiva Direta, Objetiva Indireta, Completiva Nominal, Predicativa e Apositiva (geralmente após dois-pontos).',
          'Subordinadas Adjetivas (2): Restritiva (sem vírgula — delimita um subconjunto) vs. Explicativa (com vírgula — generaliza todo o grupo). Trocar a vírgula muda o sentido!',
          'Subordinadas Adverbiais (9 — C6FPC²T): Causal, Comparativa, Concessiva, Condicional, Conformativa, Consecutiva, Final, Proporcional e Temporal.',
        ],
      },
      {
        heading: '3. Item 5.4 — Emprego Completo dos Sinais de Pontuação',
        body: 'Pontuação obedece primariamente à estrutura sintática (ordem direta: Sujeito + Verbo + Complementos + Adjunto Adverbial).',
        keyPoints: [
          'Vírgula PROIBIDA: entre sujeito e verbo (mesmo sujeito longo!), entre verbo e objeto direto/indireto, entre nome e complemento nominal.',
          'Vírgula OBRIGATÓRIA: isolar aposto explicativo, vocativo, datas/endereços, oração adjetiva explicativa, orações adverbiais antepostas e conjunções adversativas/conclusivas deslocadas ("O órgão, porém, manteve o prazo").',
          'Ponto e vírgula (;): separa itens de enumeração, orações coordenadas já pontuadas com vírgula ou conjunções adversativas/conclusivas deslocadas em períodos longos.',
          'Dois-pontos (:): anunciam enumeração, citação, esclarecimento, consequência ou oração apositiva.',
          'Travessão/Parênteses (ênfase/intercalação explicativa) e Aspas (citação direta, ironia, estrangeirismo não aportuguesado, destaque metalinguístico).',
        ],
        codeBlock: `QUADRO DECISÓRIO — ORAÇÕES SUBORDINADAS E VÍRGULA:
+--------------------------------------------------+---------------------+
| Exemplo                                          | Classificação       |
+--------------------------------------------------+---------------------+
| Os técnicos, que revisaram a norma, passaram.    | Adjetiva EXPLICATIVA|
|   → TODOS os técnicos revisaram e passaram.      | (vírgulas obrigat.) |
| Os técnicos que revisaram a norma passaram.      | Adjetiva RESTRITIVA |
|   → APENAS os que revisaram passaram.            | (sem vírgulas)      |
+--------------------------------------------------+---------------------+
| "A norma exige que todos cumpram o prazo."       | Subst. Obj. Direta  |
| "Estava certo de que haveria recurso."           | Subst. Compl. Nom.  |
| "Ainda que chova, a prova ocorrerá."             | Adv. Concessiva     |
+--------------------------------------------------+---------------------+`,
      },
    ],
    glossary: [
      { term: 'Aposto Explicativo', definition: 'Termo entre vírgulas, travessões ou parênteses que esclarece ou detalha um substantivo anterior.' },
      { term: 'Conjunção Integrante', definition: 'Conjunção "que" ou "se" que inicia oração subordinada substantiva (sempre substituível por "isso").' },
      { term: 'Pois Explicativo vs. Conclusivo', definition: 'Antes do verbo = explicativo ("porque"). Depois do verbo e entre vírgulas = conclusivo ("portanto").' },
      { term: 'Oração Adjetiva Restritiva', definition: 'Sem vírgulas, restringe a referência do antecedente a uma parte específica do conjunto.' },
    ],
    concreteExample: {
      title: 'Vírgula em Oração Adjetiva Mudando o Sentido',
      scenario: 'Frase A: "Os servidores, que cumpriram o curso, receberam certificado." Frase B: "Os servidores que cumpriram o curso receberam certificado."',
      resolution: 'Na Frase A (explicativa), entende-se que TODOS os servidores cumpriram o curso e receberam certificado. Na Frase B (restritiva), APENAS a parcela que cumpriu o curso recebeu certificado — retirar ou pôr vírgulas altera o sentido jurídico!',
    },
    fgvTrap: 'Mesmo com sujeito enorme ("A diretoria responsável pela auditoria dos processos eletrônicos e físicos da autarquia"), é ERRO GRAVE inserir vírgula imediatamente antes do verbo!',
    activities: [
      {
        id: 'act-pt3-1',
        type: 'quiz',
        prompt: 'Em "A lei não foi alterada; ela continua, pois, em pleno vigor", a conjunção "pois" tem valor:',
        options: ['Explicativo', 'Causal', 'Conclusivo (equivalente a "portanto")', 'Concessivo'],
        correctIndex: 2,
        feedback: 'Posposta ao verbo e isolada entre vírgulas, a conjunção "pois" assume valor conclusivo (= "portanto", "logo").',
      },
      {
        id: 'act-pt3-2',
        type: 'quiz',
        prompt: 'Em "A comissão confirmou que as provas serão mantidas", a oração "que as provas serão mantidas" classifica-se como:',
        options: [
          'Subordinada adjetiva restritiva',
          'Subordinada substantiva objetiva direta',
          'Coordenada sindética explicativa',
          'Subordinada adverbial consecutiva',
        ],
        correctIndex: 1,
        feedback: 'Substituindo por "isso": "A comissão confirmou ISSO". Exerce função de objeto direto de "confirmou".',
      },
    ],
  },
  {
    id: 'guide-pt-4',
    subjectId: 'portugues',
    topicId: 'pt-4',
    editalCode: 'PT 5.5–5.8',
    title: 'Concordância, Regência, Sinal Indicativo de Crase e Colocação Pronominal',
    subtitle: 'Itens 5.5 a 5.8: concordância verbal/nominal, regências críticas, crase obrigatória/proibida/facultativa e próclise/mesóclise/ênclise',
    readTimeMin: 15,
    tags: ['Concordância 5.5', 'Regência 5.6', 'Crase 5.7', 'Pronomes 5.8'],
    sections: [
      {
        heading: '1. Item 5.5 — Concordância Verbal e Nominal',
        body: 'Na concordância verbal, o verbo harmoniza com o núcleo do sujeito; na nominal, artigos, adjetivos, numerais e pronomes concordam com o substantivo.',
        keyPoints: [
          'Impessoais (sempre no singular, inclusive em locução): haver (= existir/ocorrer/tempo decorrido: "Deve haver vagas"), fazer (tempo/clima: "Faz dez anos"). Já existir/ocorrer/bastar são pessoais ("Devem existir vagas").',
          'Partícula SE: VTD + se = voz passiva sintética, concorda com o sujeito ("Homologaram-se os resultados"); VTI/VI/VL + se = índice de indeterminação, fica no singular ("Precisa-se de técnicos", "Trata-se de leis").',
          'Expressões partitivas ("a maioria de + plural") e porcentagem ("25% da equipe") admitem singular ou plural; se houver determinante plural antes da porcentagem ("Os 25% da equipe"), o verbo vai ao plural.',
          '"Mais de um" fica no singular (salvo reciprocidade ou repetição). "Haja vista" = invariável ou "hajam vista" (com plural).',
          'Nominal: anexo/incluso/obrigado/leso concordam; "em anexo" é invariável; "é proibido/necessário/bom" fica invariável sem artigo ("É proibido entrada"), mas concorda com artigo ("É proibida a entrada").',
        ],
      },
      {
        heading: '2. Itens 5.6 e 5.7 — Regência Verbal/Nominal e Crase Completa',
        body: 'Regência estuda a preposição exigida pelo verbo/nome; crase é a fusão da preposição "a" + artigo "a(s)" (ou "a" inicial de aquele/aquela/aquilo). Teste prático: troque a palavra feminina por equivalente masculina — virou "ao", há crase!',
        keyPoints: [
          'Regências verbais campeãs: assistir (ver/presenciar = A; ajudar = sem prep.; morar = EM); visar (objetivar = A; rubricar/mirar = sem prep.); implicar (acarretar = sem prep.); preferir (X A Y — nunca "do que"!); obedecer/desobedecer (sempre A); aspirar (desejar = A; inalar = sem prep.); chegar/ir (sempre A, nunca EM); esquecer-se/lembrar-se (pronominal exige DE).',
          'Crase PROIBIDA: antes de verbo, palavra masculina, palavras repetidas ("dia a dia"), pronomes pessoais/tratamento (salvo Dona/Senhora/Senhorita se determinadas), "a" singular antes de plural ("a normas") e após preposição (salvo "até").',
          '3 Casos FACULTATIVOS (mnemônico "A Minha Maria vai Até"): 1) antes de pronome possessivo feminino singular ("à/a sua chefe"); 2) antes de nome próprio feminino ("à/a Ana"); 3) após a preposição "até" ("até à/a porta").',
          'Casos especiais: horas exatas levam crase ("às 8h"); "casa" (próprio lar) e "terra" (chão firme) só levam crase se especificadas; "distância" só leva se determinada ("à distância de 10 metros").',
        ],
      },
      {
        heading: '3. Item 5.8 — Colocação dos Pronomes Átonos',
        body: 'A colocação pronominal rege o uso de me, te, se, o(s), a(s), lhe(s), nos, vos em relação ao verbo principal ou locução verbal.',
        keyPoints: [
          'Proibições absolutas: nunca iniciar período com pronome átono ("Me entregue" → "Entregue-me") e nunca usar ênclise em verbo no futuro do presente/pretérito ou particípio ("Entregará-se" → "Entregar-se-á"; "Tinha entregue-me" → "Tinha-me entregue").',
          'Próclise obrigatória (palavras atrativas): negação (não, nunca, jamais), advérbio sem vírgula ("Aqui se estuda"), pronome relativo (que, onde, cujo), indefinido (tudo, alguém, ninguém), demonstrativo (isso, aquilo) e conjunção subordinativa (quando, embora, se, porque).',
          'Mesóclise: ocorre com verbo no futuro do presente ou do pretérito em início de frase (ou sem fator de próclise): "Dir-se-á a verdade", "Conceder-se-ia o prazo".',
          'Locuções verbais: auxiliar + infinitivo/gerúndio aceita pronome depois do principal (com ou sem atrativo: "Não vou dizer-lhe") ou antes/depois do auxiliar conforme o atrativo ("Não lhe vou dizer").',
        ],
        codeBlock: `CHECKLIST RÁPIDO — REGÊNCIA, CRASE E PRÓCLISE:
+--------------------------+---------------------------------------------+
| Situação                 | Regra Obrigatória                           |
+--------------------------+---------------------------------------------+
| Preferir X a Y           | "Prefiro estudar A desistir." (sem "do que")|
| "a" sing. + fem. plural  | "Refiro-me a normas." (SEM crase!)          |
| "à" sing. + fem. plural  | Não existe! Use "às normas".                |
| "a" + aquela/aquele      | "Refiro-me àquela lei." (COM crase!)        |
| Até / Possessivo / Nome  | Crase FACULTATIVA ("A Minha Maria vai Até") |
| Futuro sem atrativo      | Mesóclise ("Far-se-á a revisão")            |
| Particípio               | Nunca ênclise ("tinha dito-lhe" = ERRADO!)  |
+--------------------------+---------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Crase', definition: 'Contração da preposição "a" com artigo "a(s)" ou "a" demonstrativo de aquele(s)/aquela(s)/aquilo.' },
      { term: 'Próclise', definition: 'Colocação do pronome oblíquo átono antes do verbo, exigida por fatores de atração.' },
      { term: 'Mesóclise', definition: 'Pronome inserido no meio do verbo no futuro do presente ou pretérito quando não há atrativo.' },
      { term: 'Ênclise', definition: 'Pronome ligado após o verbo (obrigatória no início de frase sem futuro e após pausa).' },
      { term: 'Índice de Indeterminação', definition: 'Partícula "se" ligada a VTI, VI ou VL; mantém o verbo sempre na 3ª pessoa do singular.' },
    ],
    concreteExample: {
      title: 'Trio Letal da FGV — Concordância + Regência + Crase',
      scenario: 'Avalie: "Devem haver alternativas, mas não obedeceu-se à decisões antigas."',
      resolution: 'Três erros! 1) "Haver" impessoal → "Deve haver". 2) "Não" atrai próclise + VTI "obedecer" → "não se obedeceu". 3) "a" singular antes de plural → "a decisões" (sem crase). Correção: "Deve haver alternativas, mas não se obedeceu a decisões antigas."',
    },
    fgvTrap: 'O verbo "implicar" no sentido de "acarretar, trazer consequência" é TRANSITIVO DIRETO ("A medida implica redução de custos" — sem "em"!). A preposição "em" é erro recorrente em provas da FGV.',
    activities: [
      {
        id: 'act-pt4-1',
        type: 'quiz',
        prompt: 'Assinale a alternativa que cumpre simultaneamente concordância, regência, crase e colocação pronominal:',
        options: [
          'Não aplicaram-se as normas devido à falhas técnicas.',
          'A revisão implicou alteração do edital, visando à segurança jurídica.',
          'Houveram recursos, mas os gestores preferem manter do que alterar o texto.',
          'Trata-se de decisões que, caso ocorram, aplicar-se-á imediatamente.',
        ],
        correctIndex: 1,
        feedback: '"Implicou" é VTD (sem "em"), e "visando" (almejar) rege "a" + artigo "a" de "segurança" = "à segurança jurídica".',
      },
      {
        id: 'act-pt4-2',
        type: 'quiz',
        prompt: 'Em qual alternativa o emprego do acento grave indicativo de crase é FACULTATIVO?',
        options: [
          'A reunião terá início às 14 horas.',
          'O servidor entregou o parecer à sua diretora.',
          'Encaminhamos a proposta àquela unidade.',
          'O edital vedou o acesso à pessoas não credenciadas.',
        ],
        correctIndex: 1,
        feedback: 'Antes de pronome possessivo feminino singular ("sua diretora"), a crase é facultativa (exceto se elíptica de substantivo).',
      },
    ],
  },
  {
    id: 'guide-pt-5',
    subjectId: 'portugues',
    topicId: 'pt-5',
    editalCode: 'PT 6.1–6.4',
    title: 'Reescrita de Frases e Parágrafos, Significação e Níveis de Formalidade',
    subtitle: 'Itens 6.1 a 6.4: polissemia/ambiguidade, substituição de trechos, reorganização e paralelismo sintático, gêneros e Manual de Redação',
    readTimeMin: 13,
    tags: ['Reescrita 6', 'Semântica 6.1', 'Paralelismo 6.3', 'Formalidade 6.4'],
    sections: [
      {
        heading: '1. Item 6.1 — Significação das Palavras e Ambiguidade',
        body: 'Na FGV, questões de semântica cobram sentido conotativo vs. denotativo, relações de sentido entre vocábulos e eliminação de ambiguidades em textos oficiais.',
        keyPoints: [
          'Denotação (sentido literal/dicionário) × Conotação (sentido figurado/contextual).',
          'Sinonímia (sentido próximo), Antonímia (oposição), Polissemia (1 palavra com múltiplos sentidos ligados: "cabo da vassoura / cabo eleitoral").',
          'Homonímia (mesma grafia/som, origens diferentes: "sede" vontade de beber × "sede" do órgão) × Paronímia (grafia/som parecidos: ratificar/confirmar × retificar/corrigir; eminente/ilustre × iminente/próximo; discriminar/diferenciar × descriminar/inocentar).',
          'Hiperonímia (geral: "veículo") × Hiponímia (específico: "automóvel") e ambiguidade estrutural (ex.: uso impreciso de "seu/sua" ou pronome relativo).',
        ],
      },
      {
        heading: '2. Itens 6.2 e 6.3 — Substituição de Trechos, Reorganização e Paralelismo',
        body: 'Toda reescrita válida precisa aprovar 3 testes simultâneos: (1) Correção gramatical, (2) Preservação do sentido lógico original e (3) Adequação ao registro/formalidade.',
        keyPoints: [
          'Trocas de conectivos seguras: Causa (porquanto = visto que = já que = uma vez que); Concessão (embora = conquanto = ainda que = posto que = malgrado); Adversidade (mas = porém = contudo = todavia = entretanto = no entanto); Conclusão (portanto = logo = por conseguinte = destarte).',
          'Voz ativa ↔ Voz passiva analítica: o objeto direto vira sujeito paciente e o auxiliar "ser" mantém exatamente o mesmo tempo verbal ("A banca elaborou a prova" ↔ "A prova foi elaborada pela banca").',
          'Redução/desenvolvimento de orações e nominalização: "Quando o edital foi publicado" ↔ "Por ocasião da publicação do edital".',
          'Paralelismo sintático e semântico: elementos coordenados devem manter mesma estrutura gramatical (ex.: "visando à redução de custos e à melhoria [não: e melhorar] da gestão").',
        ],
      },
      {
        heading: '3. Item 6.4 — Reescrita entre Gêneros e Níveis de Formalidade',
        body: 'Nos órgãos federais (Manual de Redação da Presidência da República — MRPR), a comunicação oficial segue o padrão culto formal, com clareza, precisão, objetividade, concisão, impessoalidade, coesão e coerência.',
        keyPoints: [
          'Formal vs. Informal: substituir coloquialismos ("a gente", "pra", "tá", "botar", "coisa") por formas cultas ("nós/esta unidade", "para", "está", "inserir/apresentar", "elemento/aspecto").',
          'Impessoalidade: evitar 1ª pessoa do singular em atos oficiais ("Decidi") e preferir 3ª pessoa ("O departamento decidiu" / "Informa-se que").',
          'Pronomes de tratamento: Vossa Excelência / Vossa Senhoria exigem verbo e possessivo na 3ª PESSOA ("Vossa Senhoria apresentará seu relatório", jamais "vosso relatório").',
          'Reescrita concisa: eliminar pleonasmos viciosos ("elo de ligação", "há anos atrás", "encaminhar anexo junto", "criar novos cargos novos").',
        ],
        codeBlock: `EQUIVALÊNCIA DE CONECTIVOS PARA REESCRITA (PT 6.2–6.3):
+-------------------+---------------------------------------------+--------------+
| Valor Lógico      | Conectivos Equivalentes                     | Modo Verbal  |
+-------------------+---------------------------------------------+--------------+
| Causal            | já que, visto que, porquanto, uma vez que   | Indicativo   |
| Concessivo        | embora, conquanto, ainda que, posto que     | Subjuntivo   |
| Adversativo       | porém, contudo, todavia, entretanto, mas    | Indicativo   |
| Consecutivo       | de modo que, de sorte que, tão... que       | Indicativo   |
| Condicional       | caso, desde que, contanto que, se           | Subjuntivo   |
| Conclusivo        | portanto, logo, por conseguinte, destarte   | Indicativo   |
+-------------------+---------------------------------------------+--------------+`,
      },
    ],
    glossary: [
      { term: 'Polissemia', definition: 'Propriedade de um mesmo vocábulo assumir sentidos diferentes conforme o contexto.' },
      { term: 'Nominalização', definition: 'Conversão de um verbo ou oração em substantivo abstrato para tornar a escrita mais formal e concisa.' },
      { term: 'Paralelismo Sintático', definition: 'Simetria gramatical entre termos ou orações coordenadas (ex.: "ou estuda ou revisa").' },
      { term: 'Registro Formal (MRPR)', definition: 'Variedade culta, clara, impessoal e concisa exigida na redação oficial do serviço público federal.' },
    ],
    concreteExample: {
      title: 'Transformação de Oração Concessiva + Voz Passiva',
      scenario: 'Original: "Posto que houvesse restrição orçamentária, o BCB aprovou o projeto."',
      resolution: '"Posto que" é concessivo (= "embora"). Reescrita fiel: "Apesar da restrição orçamentária, o projeto foi aprovado pelo BCB." (mantém sentido concessivo + voz passiva no pretérito perfeito).',
    },
    fgvTrap: 'Na norma culta adotada pela FGV, "posto que" é conjunção CONCESSIVA (= "embora"), e "conquanto" também é CONCESSIVA — jamais substitua por "porque" (causal)!',
    activities: [
      {
        id: 'act-pt5-1',
        type: 'quiz',
        prompt: 'Qual reescrita preserva exatamente o sentido de "Porquanto o parecer atrasou, a sessão foi suspensa"?',
        options: [
          'Embora o parecer tenha atrasado, a sessão foi suspensa.',
          'Visto que o parecer atrasou, a sessão foi suspensa.',
          'O parecer atrasou, contudo a sessão foi suspensa.',
          'Caso o parecer atrase, a sessão será suspensa.',
        ],
        correctIndex: 1,
        feedback: '"Porquanto" possui valor causal/explicativo, equivalendo exatamente a "visto que".',
      },
      {
        id: 'act-pt5-2',
        type: 'quiz',
        prompt: 'Qual frase apresenta redação oficial adequada ao nível culto formal e à impessoalidade?',
        options: [
          'A gente vai tá mandando pra Vossa Senhoria o vosso processo.',
          'Informo que eu já resolvi a coisa há dois anos atrás.',
          'Comunica-se a Vossa Senhoria que o seu requerimento foi deferido.',
          'O diretor pediu que os técnicos revisem o edital e na elaboração da ata.',
        ],
        correctIndex: 2,
        feedback: 'Emprega voz impessoal ("Comunica-se"), possessivo de 3ª pessoa ("seu") com "Vossa Senhoria" e ausência de coloquialismo ou pleonasmo.',
      },
    ],
  },

  // ===================== RACIOCÍNIO LÓGICO MATEMÁTICO (5 BLOCOS — ITENS 1 A 7.6) =====================
  {
    id: 'guide-rlm-1',
    subjectId: 'rlm',
    topicId: 'rlm-1',
    editalCode: 'RLM 1–2',
    title: 'Lógica Proposicional, Tabelas-Verdade, Equivalências, De Morgan e Quantificadores',
    subtitle: 'Itens 1 e 2: proposições simples/compostas, tautologia/contradição/contingência, equivalências, condicional, bicondicional e negação de quantificadores',
    readTimeMin: 14,
    tags: ['Tabela-Verdade', 'De Morgan', 'Condicional', 'Bicondicional', 'Quantificadores'],
    sections: [
      {
        heading: '1. Item 1 — Proposições, Conectivos e Tabelas-Verdade (2^n Linhas)',
        body: 'Proposição lógica é toda frase declarativa com verbo, fechada, que admite exatamente um valor lógico: Verdadeiro (V) ou Falso (F). Frases interrogativas, exclamativas, imperativas, paradoxos e sentenças abertas ("x + 2 = 5") NÃO são proposições.',
        keyPoints: [
          'Número de linhas da tabela-verdade = 2^n, onde n é a quantidade de proposições simples distintas.',
          'Conjunção (P ∧ Q — "e", "mas", "nem"): só é V quando ambas são V.',
          'Disjunção Inclusiva (P ∨ Q — "ou"): só é F quando ambas são F.',
          'Disjunção Exclusiva (P ⊻ Q — "ou... ou"): é V quando têm valores diferentes (V/F ou F/V).',
          'Condicional (P → Q — "se P, então Q"): só é F na "Vera Fischer" (V → F = F).',
          'Bicondicional (P ↔ Q — "se e somente se"): é V quando têm valores iguais (V/V ou F/F).',
          'Tautologia = coluna final toda V (ex.: P ∨ ~P); Contradição = toda F (ex.: P ∧ ~P); Contingência = mistura V e F.',
        ],
      },
      {
        heading: '2. Item 2 — Equivalências e Negações (De Morgan, Condicional e Bicondicional)',
        body: 'Duas proposições são equivalentes (≡) quando possuem exatamente a mesma tabela-verdade. Saber converter equivalências e negações resolve mais da metade das questões de lógica da FGV.',
        keyPoints: [
          'Equivalências da Condicional (P → Q): 1) Contrapositiva (~Q → ~P — inverte e nega as duas) e 2) Disjuntiva (~P ∨ Q — "NEYMAR": NEga a 1ª ou MAntém a 2ª).',
          'Negação da Condicional ~(P → Q) ≡ P ∧ ~Q ("MANÉ": MAntém a 1ª E NEga a 2ª). Jamais use "se... então" na negação de "se... então"!',
          'Leis de De Morgan: ~(P ∧ Q) ≡ ~P ∨ ~Q e ~(P ∨ Q) ≡ ~P ∧ ~Q.',
          'Negação da Bicondicional ~(P ↔ Q) ≡ P ⊻ Q ≡ (P ∧ ~Q) ∨ (Q ∧ ~P). Equivalência da Bicondicional: (P → Q) ∧ (Q → P).',
          'Negação da Disjunção Exclusiva ~(P ⊻ Q) ≡ P ↔ Q.',
        ],
      },
      {
        heading: '3. Negação de Quantificadores (Universais e Existenciais)',
        body: 'Quantificadores transformam sentenças abertas em proposições. Para negar, sempre inverta o tipo de quantificador (universal ↔ existencial) e negue o predicado (cuidado com "Nenhum"!).',
        keyPoints: [
          'Universal Afirmativo "Todo A é B" → Negação: "Algum / Pelo menos um / Existe A que NÃO é B" (PEA + NÃO).',
          'Universal Negativo "Nenhum A é B" → Negação: "Algum / Pelo menos um A É B".',
          'Existencial Afirmativo "Algum A é B" → Negação: "Nenhum A é B" (= "Todo A não é B").',
          'Existencial Negativo "Algum A não é B" → Negação: "Todo A é B".',
        ],
        codeBlock: `TABELA-VERDADE E REGRAS DE OURO (RLM 1–2):
+---+---+--------+--------+--------+--------+--------+
| P | Q | P ∧ Q  | P ∨ Q  | P ⊻ Q  | P → Q  | P ↔ Q  |
+---+---+--------+--------+--------+--------+--------+
| V | V |   V    |   V    |   F    |   V    |   V    |
| V | F |   F    |   V    |   V    |   F    |   F    |
| F | V |   F    |   V    |   V    |   V    |   F    |
| F | F |   F    |   F    |   F    |   V    |   V    |
+---+---+--------+--------+--------+--------+--------+
Equivalências: P → Q ≡ ~Q → ~P ≡ ~P ∨ Q
Negações:      ~(P → Q) ≡ P ∧ ~Q  |  ~(P ↔ Q) ≡ P ⊻ Q
De Morgan:     ~(P ∧ Q) ≡ ~P ∨ ~Q |  ~(P ∨ Q) ≡ ~P ∧ ~Q`,
      },
    ],
    glossary: [
      { term: 'Tautologia', definition: 'Proposição composta sempre Verdadeira para qualquer valoração das variáveis simples.' },
      { term: 'Contradição', definition: 'Proposição composta sempre Falsa em todas as linhas da tabela-verdade.' },
      { term: 'Contingência', definition: 'Proposição composta que apresenta tanto valores V quanto F (nem tautologia nem contradição).' },
      { term: 'Contrapositiva', definition: 'Equivalência lógica da condicional obtida invertendo e negando ambas as partes (~Q → ~P).' },
      { term: 'Quantificador Existencial', definition: 'Expressão "algum", "existe" ou "pelo menos um", indicando ocorrência de ao menos 1 elemento.' },
    ],
    concreteExample: {
      title: 'Negação Composta com De Morgan',
      scenario: 'Negue: "Se o contrato foi assinado, então o empenho existe e a despesa foi liquidada."',
      resolution: 'Estrutura: P → (Q ∧ R). Aplica-se MANÉ: P ∧ ~(Q ∧ R). Depois aplica-se De Morgan em ~(Q ∧ R): P ∧ (~Q ∨ ~R). Resultado: "O contrato foi assinado E (o empenho não existe OU a despesa não foi liquidada)."',
    },
    fgvTrap: 'A negação de "Todo servidor conhece SQL" NUNCA é "Nenhum servidor conhece SQL" — basta um único contraexemplo ("Pelo menos um servidor não conhece SQL").',
    activities: [
      {
        id: 'act-rlm1-1',
        type: 'quiz',
        prompt: 'Qual proposição é logicamente equivalente a "Não estudo ou passo no concurso"?',
        options: [
          'Se não estudo, então passo no concurso.',
          'Se estudo, então passo no concurso.',
          'Estudo e não passo no concurso.',
          'Se passo no concurso, então estudo.',
        ],
        correctIndex: 1,
        feedback: 'Pela equivalência disjuntiva (~P ∨ Q ≡ P → Q): "Não estudo ou passo" equivale exatamente a "Se estudo, então passo".',
      },
      {
        id: 'act-rlm1-2',
        type: 'quiz',
        prompt: 'A negação lógica da bicondicional "O candidato será nomeado se e somente se for aprovado" equivale a:',
        options: [
          'O candidato não será nomeado se e somente se não for aprovado.',
          'Ou o candidato será nomeado ou será aprovado (mas não ambos).',
          'Se o candidato não for nomeado, então foi aprovado.',
          'O candidato será nomeado e será aprovado.',
        ],
        correctIndex: 1,
        feedback: 'A negação da bicondicional ~(P ↔ Q) é exatamente a disjunção exclusiva (P ⊻ Q): "ou P ou Q".',
      },
    ],
  },
  {
    id: 'guide-rlm-2',
    subjectId: 'rlm',
    topicId: 'rlm-2',
    editalCode: 'RLM 3–4',
    title: 'Lógica de Argumentação, Diagramas Lógicos, Sequências, Dados e Palitos',
    subtitle: 'Itens 3 e 4: premissas e validade, regras de inferência, diagramas, padrões, orientação espacial/temporal, dados, figuras e palitos',
    readTimeMin: 13,
    tags: ['Argumentação 3', 'Diagramas', 'Sequências 4', 'Dados e Palitos'],
    sections: [
      {
        heading: '1. Item 3 — Validade de Argumentos e Regras de Inferência',
        body: 'Um argumento lógico é VÁLIDO quando é impossível ter todas as premissas verdadeiras e a conclusão falsa (a verdade das premissas força a conclusão, independentemente do sentido no mundo real).',
        keyPoints: [
          'Método da Conclusão Falsa: suponha a conclusão FALSA e teste se as premissas podem ser todas VERDADEIRAS. Se der contradição, o argumento é VÁLIDO; se funcionar sem contradição, é INVÁLIDO (falácia).',
          'Modus Ponens (válido): P → Q e P ⇒ Q. Modus Tollens (válido): P → Q e ~Q ⇒ ~P.',
          'Silogismo Disjuntivo (válido): P ∨ Q e ~P ⇒ Q. Silogismo Hipotético (válido): P → Q e Q → R ⇒ P → R.',
          'Falácias clássicas (inválidos): Afirmação do Consequente (P → Q e Q não garante P!) e Negação do Antecedente (P → Q e ~P não garante ~Q!).',
        ],
      },
      {
        heading: '2. Diagramas Lógicos e Sequências (Números, Letras, Palavras e Figuras)',
        body: 'Problemas categóricos ("Todo", "Algum", "Nenhum") resolvem-se desenhando diagramas de Euler-Venn respeitando o caso mais genérico possível; já sequências testam diferenças, razões, posições alfabéticas ou ciclos.',
        keyPoints: [
          'Diagramas: "Todo A é B" desenha A dentro de B (podendo coincidir). "Nenhum A é B" separa A e B. "Algum A é B" marca pelo menos 1 ponto na interseção (não garante que exista A fora de B!).',
          'Sequências numéricas: teste 1ª diferença (PA), 2ª diferença, razão (PG), termos alternados (duas séries misturadas) e Fibonacci (soma dos 2 anteriores).',
          'Sequências de letras/palavras: numere o alfabeto (26 letras), teste pulos constantes ou número de letras/vogais/iniciais.',
          'Ciclos temporais e calendários: divida pelo tamanho do ciclo (7 para dias da semana, 12 para meses, k para blocos repetidos) e use apenas o RESTO.',
        ],
      },
      {
        heading: '3. Item 4 — Orientação Espacial, Dados, Figuras, Palitos e Pombos',
        body: 'A FGV cobra problemas clássicos de raciocínio lógico-quantitativo que exigem visualizar padrões geométricos e propriedades fixas:',
        keyPoints: [
          'Orientação espacial: separe eixo Leste-Oeste (x = L − O) e Norte-Sul (y = N − S); distância em linha reta = √(x² + y²).',
          'Dados comuns (faces 1 a 6): a soma das FACES OPOSTAS é sempre 7 (1↔6, 2↔5, 3↔4). Soma total das 6 faces = 21. Em pilha de dados, cada junção interna esconde 2 faces cuja soma varia conforme orientação.',
          'Sequências de palitos (PA de 1ª ordem): fileira de n triângulos equiláteros = 3 + 2(n − 1) = 2n + 1 palitos; fileira de n quadrados = 4 + 3(n − 1) = 3n + 1 palitos.',
          'Princípio da Casa dos Pombos (pior caso): some a quantidade máxima que ainda NÃO satisfaz a meta e acrescente +1 (garantia absoluta).',
        ],
        codeBlock: `FÓRMULAS RÁPIDAS — CICLOS, DADOS, PALITOS E PIOR CASO:
+--------------------------------+----------------------------------------+
| Problema                       | Regra Direta                           |
+--------------------------------+----------------------------------------+
| Dia da semana após N dias      | Resto de N ÷ 7 avançado do dia inicial |
| Dado comum (6 faces)           | Opostas somam 7 (1↔6, 2↔5, 3↔4)        |
| N triângulos em linha (palito) | Total = 2N + 1 palitos                 |
| N quadrados em linha (palito)  | Total = 3N + 1 palitos                 |
| Princípio das Gavetas/Pombos   | Pior caso máximo + 1                   |
+--------------------------------+----------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Argumento Válido', definition: 'Estrutura dedutiva na qual premissas verdadeiras tornam impossível uma conclusão falsa.' },
      { term: 'Falácia Formal', definition: 'Argumento inválido que aparenta ser lógico (ex.: afirmar o consequente em P → Q).' },
      { term: 'Faces Opostas do Dado', definition: 'Em todo dado cúbico padrão, pares opostos sempre totalizam 7 (1 e 6, 2 e 5, 3 e 4).' },
      { term: 'Princípio da Casa dos Pombos', definition: 'Se distribuirmos N+1 objetos em N caixas, ao menos uma caixa conterá no mínimo 2 objetos.' },
    ],
    concreteExample: {
      title: 'Exemplo Completo — Palitos e Dados',
      scenario: 'Quantos palitos formam uma fila de 20 quadrados lado a lado? E se um dado mostra 2 no topo e 3 na frente, quais faces estão embaixo e atrás?',
      resolution: 'Quadrados: 3(20) + 1 = 61 palitos (o 1º usa 4 e cada um dos 19 seguintes acrescenta 3). Dado: oposta de 2 (baixo) = 7 − 2 = 5; oposta de 3 (trás) = 7 − 3 = 4.',
    },
    fgvTrap: 'Em diagramas lógicos, "Algum A é B" significa "PELO MENOS UM A é B" — nunca presuma automaticamente que "algum A não é B" ou que "algum B não é A".',
    activities: [
      {
        id: 'act-rlm2-1',
        type: 'quiz',
        prompt: 'Uma sequência de triângulos unidos lado a lado por um palito comum tem 3 palitos no 1º triângulo, 5 no 2º e 7 no 3º. Quantos palitos são necessários para formar 35 triângulos?',
        options: ['69', '70', '71', '105'],
        correctIndex: 2,
        feedback: 'Fórmula de PA: T(n) = 2n + 1 → T(35) = 2(35) + 1 = 71 palitos.',
      },
      {
        id: 'act-rlm2-2',
        type: 'quiz',
        prompt: 'Sabendo que "Se o sistema cair, aciona-se o PCN" e "O PCN não foi acionado", conclui-se validamente que:',
        options: [
          'O sistema caiu mesmo assim.',
          'O sistema não caiu.',
          'O PCN estava desatualizado.',
          'Não é possível concluir nada.',
        ],
        correctIndex: 1,
        feedback: 'Aplicação direta do Modus Tollens: de P → Q e ~Q conclui-se obrigatoriamente ~P ("O sistema não caiu").',
      },
    ],
  },
  {
    id: 'guide-rlm-3',
    subjectId: 'rlm',
    topicId: 'rlm-3',
    editalCode: 'RLM 5–6',
    title: 'Análise Combinatória, Probabilidade, Conjuntos e Estatística Básica',
    subtitle: 'Itens 5 e 6: contagem, permutação/arranjo/combinação, espaço amostral, Venn (2 e 3 conjuntos), gráficos, média/moda/mediana e dispersão',
    readTimeMin: 14,
    tags: ['Combinatória 5', 'Probabilidade', 'Venn 6', 'Estatística', 'Dispersão'],
    sections: [
      {
        heading: '1. Item 5 — Análise Combinatória (Ordem Importa?)',
        body: 'Antes de escolher a fórmula, verifique se trocar a posição dos elementos gera um grupo diferente (ordem importa → Arranjo/Permutação) ou o mesmo grupo (ordem não importa → Combinação).',
        keyPoints: [
          'Princípio Fundamental da Contagem: etapas sucessivas independentes ("e") → MULTIPLICA; casos excludentes ("ou") → SOMA.',
          'Permutação simples: P(n) = n!. Com repetição: n! / (a!·b!). Circular: PC(n) = (n − 1)!.',
          'Arranjo simples (ordem importa — pódio, presidente/vice, senhas): A(n,p) = n! / (n − p)!.',
          'Combinação simples (ordem NÃO importa — comissões, duplas, equipes sem cargos): C(n,p) = n! / [p!·(n − p)!].',
        ],
      },
      {
        heading: '2. Probabilidade, Espaços Amostrais e Eventos',
        body: 'A probabilidade mede a razão entre casos favoráveis e o total de casos equiprováveis no espaço amostral Ω (sempre 0 ≤ P ≤ 1).',
        keyPoints: [
          'Definição clássica: P(A) = n(A) / n(Ω). Probabilidade da união: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
          'Eventos independentes: P(A ∩ B) = P(A) × P(B).',
          'Probabilidade condicional: P(A|B) = P(A ∩ B) / P(B) — o espaço amostral reduz-se aos casos de B!',
          'Probabilidade complementar ("pelo menos um"): P(pelo menos 1) = 1 − P(nenhum).',
        ],
      },
      {
        heading: '3. Item 6 — Conjuntos (Diagrama de Venn) e Estatística Descritiva',
        body: 'Em problemas de conjuntos, comece sempre preenchendo a interseção central (3 conjuntos primeiro, depois pares, depois exclusivos). Na estatística, cuidado com o rol ordenado e com o efeito de outliers!',
        keyPoints: [
          'Inclusão-Exclusão (2 conjuntos): n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
          'Média aritmética simples (soma ÷ n) e ponderada (Σ valor·peso ÷ Σ peso).',
          'Mediana: elemento central APÓS ORDENAR os dados (se n for par, média dos 2 centrais). É pouco sensível a outliers!',
          'Moda: valor de maior frequência (pode ser amodal, unimodal, bimodal ou multimodal).',
          'Medidas de dispersão: Amplitude (máx − mín), Variância (σ² = média dos quadrados dos desvios da média), Desvio-Padrão (σ = √variância) e Coeficiente de Variação (CV = σ / média — compara grupos em escalas diferentes!).',
        ],
        codeBlock: `MAPA DE DECISÃO — COMBINATÓRIA & ESTATÍSTICA:
+----------------------------------------+----------------------------------+
| Pergunta-chave                         | Ferramenta / Fórmula             |
+----------------------------------------+----------------------------------+
| Usa todos os n itens e troca a ordem?  | Permutação: P(n) = n!            |
| Escolhe p < n e a ordem IMPORTA?       | Arranjo: A(n,p) = n!/(n-p)!      |
| Escolhe p < n e a ordem NÃO importa?   | Combinação: C(n,p) = n!/[p!(n-p)!|
| "Pelo menos 1 acerto"                  | 1 − P(0 acertos)                 |
| Comparar regularidade (menos disperso) | Menor CV = Desvio-Padrão / Média |
+----------------------------------------+----------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Espaço Amostral (Ω)', definition: 'Conjunto de todos os resultados possíveis de um experimento aleatório.' },
      { term: 'Probabilidade Condicional', definition: 'Chance de ocorrer A sabendo que B já ocorreu: P(A∩B)/P(B).' },
      { term: 'Mediana', definition: 'Valor que divide o conjunto ordenado (rol) em 50% inferiores e 50% superiores.' },
      { term: 'Desvio-Padrão (σ)', definition: 'Raiz quadrada da variância; expressa a dispersão na mesma unidade dos dados originais.' },
      { term: 'Coeficiente de Variação', definition: 'Razão CV = σ / média (em %); quanto menor, mais homogêneo é o conjunto.' },
    ],
    concreteExample: {
      title: 'Diagrama de Venn + Média/Mediana',
      scenario: 'De 100 servidores, 60 dominam SQL, 50 dominam LGPD e 20 dominam ambos. Quantos não dominam nenhum?',
      resolution: 'União = 60 + 50 − 20 = 90 servidores dominam pelo menos um tema. Logo, 100 − 90 = 10 não dominam nenhum!',
    },
    fgvTrap: 'Jamais calcule a mediana diretamente na lista embaralhada da prova! Ordene sempre em ordem crescente primeiro; e lembre: se todos os valores forem iguais, variância e desvio-padrão são ZERO.',
    activities: [
      {
        id: 'act-rlm3-1',
        type: 'quiz',
        prompt: 'Em uma turma de 7 analistas, deseja-se formar uma comissão de 3 pessoas sem cargos distintos. Quantas comissões diferentes podem ser criadas?',
        options: ['21', '35', '210', '343'],
        correctIndex: 1,
        feedback: 'Como não há hierarquia de cargos, a ordem não importa: C(7,3) = (7 × 6 × 5) / (3 × 2 × 1) = 35.',
      },
      {
        id: 'act-rlm3-2',
        type: 'quiz',
        prompt: 'Se somarmos 500 reais ao salário de cada servidor de um órgão (todos ganham +500), o que acontece com a média e com o desvio-padrão?',
        options: [
          'Ambos aumentam em 500 reais.',
          'A média aumenta em 500 reais e o desvio-padrão permanece inalterado.',
          'A média não muda e o desvio-padrão aumenta em 500 reais.',
          'Ambos ficam multiplicados por 500.',
        ],
        correctIndex: 1,
        feedback: 'Somar uma constante k desloca a média em +k, mas não altera a distância entre os valores — logo variância e desvio-padrão ficam iguais.',
      },
    ],
  },
  {
    id: 'guide-rlm-4',
    subjectId: 'rlm',
    topicId: 'rlm-4',
    editalCode: 'RLM 7.1–7.3',
    title: 'Matemática Financeira I: Capitalização, Taxas, Descontos e Séries de Pagamentos',
    subtitle: 'Itens 7.1 a 7.3: juros simples/compostos, taxas equivalentes/reais/aparentes, convenções linear e exponencial, desconto bancário e VP/VF',
    readTimeMin: 16,
    tags: ['Juros 7.1', 'Descontos 7.2', 'Séries VP/VF 7.3', 'Bancário'],
    sections: [
      {
        heading: '1. Item 7.1 — Capitalização, Taxas, Convenções e Datas Focais',
        body: 'No regime simples os juros incidem sempre sobre o capital inicial (PA); no composto incidem sobre o montante acumulado (PG). Para comparar fluxos em datas diferentes, desloque todos para uma mesma data focal.',
        keyPoints: [
          'Comparação Simples × Composto (mesma taxa e capital): se 0 < t < 1, Juros Simples > Juros Compostos! Se t = 1, são iguais. Se t > 1, Juros Compostos > Juros Simples.',
          'Taxas Proporcionais (simples: i_ano = 12 × i_mês) × Taxas Equivalentes (composto: 1 + i_ano = (1 + i_mês)^12).',
          'Taxa Nominal (ex.: 12% a.a. cap. mensalmente) → divida proporcionalmente para achar a efetiva mensal (1% a.m.) e componha para a efetiva anual ((1,01)^12 − 1 ≈ 12,68%).',
          'Convenção Linear (prazo fracionário no composto: parte inteira em composto + fração em simples) × Convenção Exponencial (expoente fracionário direto — valor ligeiramente menor!).',
          'Equivalência de capitais: no composto, a data focal pode ser escolhida em qualquer data (resultado idêntico); no simples, a escolha da data focal altera a resposta!',
        ],
      },
      {
        heading: '2. Item 7.2 — Descontos Simples e Compostos (Comercial, Racional e Bancário)',
        body: 'Todo desconto reduz o Valor Nominal (N) de um título antecipado em t períodos para obter o Valor Atual/Líquido (A).',
        keyPoints: [
          'Desconto Simples Comercial ("por fora"): D_c = N · d · t e A_c = N · (1 − d · t). Sempre maior que o racional!',
          'Desconto Simples Racional ("por dentro"): A_r = N / (1 + i · t) e D_r = A_r · i · t = N − A_r.',
          'Desconto Bancário: equivale ao Desconto Comercial acrescido de despesas administrativas/IOF (A_b = N · (1 − d · t − h)), elevando ainda mais o custo efetivo!',
          'Relação exata entre taxa de desconto comercial (d) e taxa efetiva de juros simples (i): i = d / (1 − d · t) — repare que i > d sempre!',
          'Desconto Composto Racional: A = N / (1 + i)^t. Desconto Composto Comercial: A = N · (1 − d)^t.',
        ],
      },
      {
        heading: '3. Item 7.3 — Fluxos de Caixa e Séries de Pagamentos (VP e VF)',
        body: 'Séries uniformes (anuidades/rendas certas) envolvem pagamentos iguais (PMT) periódicos; séries variáveis exigem trazer cada parcela individualmente a VP na data focal 0.',
        keyPoints: [
          'Série Postecipada (padrão — 1ª parcela em t=1): VP = PMT · [1 − (1 + i)^(−n)] / i  e  VF = PMT · [(1 + i)^n − 1] / i.',
          'Série Antecipada (entrada no ato, t=0): multiplique o VP e o VF da postecipada por (1 + i).',
          'Série Diferida (carência de c períodos antes da 1ª parcela): traga a série postecipada para t = c e depois desconte por (1 + i)^c até t = 0.',
          'Perpetuidade (n → ∞, postecipada): VP = PMT / i.',
          'Relação D_c e D_r simples: D_c = D_r · (1 + i · t).',
        ],
        codeBlock: `FORMULÁRIO MESTRE — MATEMÁTICA FINANCEIRA I (RLM 7.1–7.3):
+-------------------------------+----------------------------------------+
| Conceito                      | Fórmula Oficial                        |
+-------------------------------+----------------------------------------+
| Juros Simples / Composto      | M = C(1 + i·t)   |   M = C(1 + i)^t    |
| Taxa Real (Fisher)            | (1 + i_aparente) = (1 + i_real)(1 + π) |
| Desc. Comercial x Racional    | Ac = N(1 - d·t)  |   Ar = N/(1 + i·t)  |
| Taxa Efetiva de Desc. Simples | i = d / (1 - d·t)                      |
| Desc. Composto Comercial      | Ac = N · (1 - d)^t                     |
| VP Série Postecipada          | PMT · [1 - (1 + i)^(-n)] / i           |
| VP Antecipada / Diferida      | Postec. × (1 + i) | Postec. ÷ (1 + i)^c|
+-------------------------------+----------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Taxa Nominal', definition: 'Taxa expressa em período diferente do período de capitalização (nunca entra direta na fórmula composta!).' },
      { term: 'Convenção Linear', definition: 'Cálculo em prazo fracionário que aplica composto na parte inteira e simples na parte fracionária (sempre ≥ exponencial).' },
      { term: 'Desconto Bancário', definition: 'Desconto comercial acrescido de encargos/tarifas bancárias cobradas sobre o valor nominal.' },
      { term: 'Série Diferida', definition: 'Fluxo de pagamentos iguais com período de carência antes do vencimento da primeira parcela.' },
      { term: 'Data Focal', definition: 'Data de referência escolhida para deslocar e igualar fluxos de caixa (equivalência financeira).' },
    ],
    concreteExample: {
      title: 'Taxa Efetiva no Desconto Comercial Simples',
      scenario: 'Um título de R$ 1.000,00 é descontado comercialmente 5 meses antes do vencimento à taxa de 4% ao mês. Qual a taxa efetiva de juros simples cobrada na operação?',
      resolution: '1) D_c = 1.000 × 0,04 × 5 = R$ 200 → Valor recebido A = R$ 800. 2) Taxa efetiva no período: 200 / 800 = 25% em 5 meses = 5% a.m.! Pela fórmula direta: i = d / (1 − d·t) = 0,04 / (1 − 0,20) = 0,04 / 0,80 = 5% a.m.',
    },
    fgvTrap: 'Para prazos fracionários MENORES que 1 período (ex.: meio mês), o montante pelos juros simples / convenção linear é MAIOR do que pelos juros compostos / convenção exponencial!',
    activities: [
      {
        id: 'act-rlm4-1',
        type: 'quiz',
        prompt: 'Um título de R$ 10.000 sofre desconto comercial simples de 2% a.m. por 3 meses. O valor líquido recebido e o desconto racional equivalente seriam, respectivamente:',
        options: [
          'Líquido R$ 9.400,00; racional sempre menor que R$ 600,00.',
          'Líquido R$ 9.433,96; racional maior que R$ 600,00.',
          'Líquido R$ 9.800,00; racional igual a R$ 200,00.',
          'Líquido R$ 9.000,00; racional igual a R$ 1.000,00.',
        ],
        correctIndex: 0,
        feedback: 'D_c = 10.000 × 0,02 × 3 = R$ 600 → A_c = R$ 9.400. Para mesma taxa e prazo, o desconto racional (por dentro) é sempre menor que o comercial.',
      },
      {
        id: 'act-rlm4-2',
        type: 'quiz',
        prompt: 'Um empréstimo cobra taxa nominal de 18% ao ano com capitalização semestral. Qual é a taxa efetiva anual?',
        options: ['18,00% a.a.', '18,81% a.a.', '19,25% a.a.', '36,00% a.a.'],
        correctIndex: 1,
        feedback: 'Divide-se proporcionalmente: 18% ÷ 2 = 9% ao semestre (efetiva). Compõe-se para o ano: (1,09)² − 1 = 1,1881 − 1 = 18,81% a.a.',
      },
    ],
  },
  {
    id: 'guide-rlm-5',
    subjectId: 'rlm',
    topicId: 'rlm-5',
    editalCode: 'RLM 7.4–7.6',
    title: 'Matemática Financeira II: SAC/Price/SAM, VPL/TIR, Inflação e Modelagem',
    subtitle: 'Itens 7.4 a 7.6: sistemas de amortização, VPL, TIR, payback, projetos determinísticos/condicionais, poder de compra, indexação e CET',
    readTimeMin: 15,
    tags: ['SAC/Price/SAM 7.4', 'VPL/TIR 7.5', 'Inflação/CET 7.6'],
    sections: [
      {
        heading: '1. Item 7.4 — Sistemas de Amortização (SAC, Tabela Price e SAM)',
        body: 'Em todo sistema de amortização vale a identidade fundamental: Prestação (PMT) = Amortização (A) + Juros (J), onde os Juros incidem sempre sobre o Saldo Devedor do período anterior (J_t = SD_{t−1} · i).',
        keyPoints: [
          'SAC (Constante): Amortização fixa A = PV / n. Juros e Prestações decrescem em PA de razão r = −A · i. Saldo Devedor após k parcelas: SD_k = PV − k·A. Menor soma total de juros que a Price!',
          'Tabela Price (Francês): Prestação fixa (PMT constante). Juros caem e Amortização CRESCE em PG de razão (1 + i): A_k = A_1 · (1 + i)^(k−1).',
          'SAM (Misto): cada prestação, amortização e juros é exatamente a média aritmética simples entre os valores correspondentes do SAC e da Tabela Price.',
        ],
      },
      {
        heading: '2. Item 7.5 — Avaliação de Investimentos (VPL, TIR, Payback e Cenários)',
        body: 'Critérios financeiros comparam investimentos trazidos a valor presente usando a TMA (Taxa Mínima de Atratividade / custo de oportunidade).',
        keyPoints: [
          'VPL = Σ [FC_t / (1 + TMA)^t] − Investimento Inicial. VPL > 0 (viável/cria valor); VPL = 0 (indiferente, TIR = TMA); VPL < 0 (destrói valor/inviável).',
          'TIR (Taxa Interna de Retorno): taxa que zera o VPL. Em projetos convencionais, aceita-se se TIR > TMA. Cuidado: fluxos com múltiplas inversões de sinal podem gerar múltiplas TIRs!',
          'Projetos mutuamente excludentes: priorize o MAIOR VPL (a TIR pode divergir devido à escala e hipótese de reinvestimento; a Taxa de Fisher iguala os VPLs dos dois projetos).',
          'Payback Simples (sem juros — ignora valor do dinheiro no tempo e fluxos pós-payback) vs. Payback Descontado (traz fluxos a VP pela TMA antes de acumular).',
          'Cenários condicionais (sob risco): calcule o Valor Esperado E[VPL] = Σ p_s · VPL_s ponderando a probabilidade de cada cenário.',
        ],
      },
      {
        heading: '3. Item 7.6 — Inflação, Poder de Compra, Indexação e Custo Efetivo (CET)',
        body: 'Em aplicações econômico-financeiras, não basta olhar a taxa nominal — é preciso descontar a inflação e somar tarifas e encargos acessórios.',
        keyPoints: [
          'Equação de Fisher: (1 + i_aparente) = (1 + i_real) × (1 + π). Inflação acumulada: (1 + π_ac) = (1 + π_1)(1 + π_2)...(1 + π_k).',
          'Perda do Poder de Compra ≠ taxa de inflação! Se os preços sobem π (ex.: 25%), o poder de compra cai π / (1 + π) = 0,25 / 1,25 = 20%!',
          'Indexação: atualização monetária de contratos/títulos por índices (IPCA, INPC, IGPM) preservando o valor real.',
          'CET (Custo Efetivo Total — exigido pelo BCB/CMN): taxa anual que engloba juros + tarifas + seguros + IOF + tributos, igualando o valor efetivamente liberado ao VP de todas as parcelas pagas.',
        ],
        codeBlock: `COMPARATIVO SAC × PRICE × SAM (PV = 100.000 | n = 4 | i = 5% a.m.):
+----------+--------------------+--------------------+--------------------+
| Item     | SAC                | Tabela Price       | SAM (Média)        |
+----------+--------------------+--------------------+--------------------+
| Amortiz. | Fixa (25.000/mês)  | Cresce em PG (1+i) | Média SAC e Price  |
| Prestac. | Decresce em PA     | Fixa (constante)   | Decresce linear    |
| Juros    | Menor total        | Maior total        | Intermediário      |
| Saldo SD | Cai mais rápido    | Cai mais devagar   | Intermediário      |
+----------+--------------------+--------------------+--------------------+
Poder de compra: se inflação = 100%, poder de compra cai 50% (1 / (1 + 1))!`,
      },
    ],
    glossary: [
      { term: 'TMA', definition: 'Taxa Mínima de Atratividade — taxa de desconto que reflete o custo de oportunidade do capital.' },
      { term: 'Taxa de Fisher', definition: 'Taxa de desconto na qual dois projetos mutuamente excludentes apresentam exatamente o mesmo VPL.' },
      { term: 'CET (Custo Efetivo Total)', definition: 'Taxa percentual anual que expressa todos os encargos e despesas de uma operação de crédito.' },
      { term: 'Indexação', definition: 'Reajuste automático de contratos ou saldos por índice oficial de preços para neutralizar a inflação.' },
      { term: 'Valor Esperado', definition: 'Média ponderada dos resultados possíveis de um projeto pelas suas respectivas probabilidades.' },
    ],
    concreteExample: {
      title: 'Armadilha Clássica — Inflação × Poder de Compra',
      scenario: 'A inflação acumulada em um período foi de 25%, enquanto o salário nominal permaneceu congelado. Qual foi a perda percentual real do poder de compra?',
      resolution: 'NÃO é 25%! Poder de compra final = 1 / 1,25 = 0,80 (80%). Portanto, a perda real do poder de compra foi de 1 − 0,80 = 20%!',
    },
    fgvTrap: 'Na Tabela Price, as amortizações crescem em PROGRESSÃO GEOMÉTRICA de razão (1 + i); já no SAC, as prestações e juros decrescem em PROGRESSÃO ARITMÉTICA de razão −A·i!',
    activities: [
      {
        id: 'act-rlm5-1',
        type: 'quiz',
        prompt: 'Em um financiamento de R$ 120.000 em 12 parcelas mensais pelo SAC a 1% a.m., qual será a diferença entre a 1ª e a 2ª prestação?',
        options: ['R$ 10,00', 'R$ 100,00', 'R$ 120,00', 'R$ 1.000,00'],
        correctIndex: 1,
        feedback: 'A = 120.000 / 12 = R$ 10.000. Queda mensal fixa no SAC = A × i = 10.000 × 0,01 = R$ 100,00.',
      },
      {
        id: 'act-rlm5-2',
        type: 'quiz',
        prompt: 'Uma aplicação rendeu 21% nominal em um ano em que a inflação (IPCA) foi de 10%. Qual foi a taxa real de retorno aproximada/exata?',
        options: ['11,0%', '10,0%', '9,5%', '12,1%'],
        correctIndex: 1,
        feedback: 'Equação de Fisher: (1 + r) = 1,21 / 1,10 = 1,10 → taxa real EXATA de 10,0% (não subtraia 21% − 10%!).',
      },
    ],
  },

  // ===================== LETRAMENTO EM TECNOLOGIA (5 BLOCOS — ITENS 1.1 A 3.10) =====================
  {
    id: 'guide-tec-1',
    subjectId: 'tecnologia',
    topicId: 'tec-1',
    editalCode: 'TEC 1.1–1.4',
    title: 'Banco de Dados: SGBD, Estrutura, Modelagem ER, Cardinalidade e Chaves (PK/FK)',
    subtitle: 'Itens 1.1 a 1.4: funcionalidades do SGBD (ACID), tabelas/tuplas/atributos, MER conceitual/lógico/físico e integridade de entidade/referencial',
    readTimeMin: 14,
    tags: ['SGBD 1.1', 'Tabelas 1.2', 'MER/Cardinalidade 1.3', 'PK/FK 1.4'],
    sections: [
      {
        heading: '1. Itens 1.1 e 1.2 — Banco de Dados, SGBD e Organização Estrutural',
        body: 'Um Banco de Dados (BD) é um conjunto estruturado e persistente de dados inter-relacionados que representa um domínio real (minimundo). O SGBD (ex.: PostgreSQL, Oracle, SQL Server, MySQL) é o software responsável por armazenar, consultar, proteger e controlar o acesso concorrente a esses dados.',
        keyPoints: [
          'Funcionalidades do SGBD: definição de esquemas (catálogo/dicionário de dados), consulta/manipulação, controle de concorrência, segurança/permissões, backup/recuperação e garantia de transações ACID.',
          'Propriedades ACID: Atomicidade (tudo ou nada), Consistência (mantém restrições válidas), Isolamento (transações simultâneas não interferem entre si) e Durabilidade (após commit, persiste mesmo com queda de energia).',
          'Estrutura relacional: Tabela/Relação (= entidade), Linha/Registro/Tupla (= ocorrência concreta), Coluna/Campo/Atributo (= característica), Domínio (= valores permitidos para a coluna).',
        ],
      },
      {
        heading: '2. Item 1.3 — Modelagem de Dados (MER): Entidades, Atributos e Cardinalidade',
        body: 'A modelagem evolui em 3 níveis de abstração: Conceitual (DER, independente de SGBD), Lógico (tabelas, colunas, PKs e FKs) e Físico (tipos exatos, índices, particionamento e disco).',
        keyPoints: [
          'Entidade forte (independente) vs. Entidade fraca (depende da chave de outra entidade para existir, ex.: DEPENDENTE ligado a SERVIDOR).',
          'Tipos de atributos: Simples/atômico (CPF), Composto (Endereço = Rua + CEP), Multivalorado (Telefones), Derivado (Idade calculada da Data de Nascimento) e Identificador.',
          'Cardinalidade 1:1 (um para um — ex.: Diretor ↔ Diretoria); 1:N (um para muitos — a FK vai SEMPRE para o lado N!); N:M (muitos para muitos — exige criar 3ª tabela associativa!).',
          'Cardinalidade mínima (0 = opcional, 1 = obrigatória) e máxima (1 ou N).',
        ],
      },
      {
        heading: '3. Item 1.4 — Chaves Primárias, Estrangeiras e Consistência',
        body: 'As chaves são o alicerce da consistência e evitam registros duplicados ou órfãos no banco relacional.',
        keyPoints: [
          'Superchave → Chave Candidata (mínima) → Chave Primária (PK — escolhida para identificar unicamente cada linha).',
          'Chave Estrangeira (FK): coluna que referencia a PK (ou UNIQUE) de outra tabela (ou da própria tabela em autorrelacionamento).',
          'Integridade de Entidade: nenhum atributo da PK pode ser NULL nem duplicado (NOT NULL + UNIQUE).',
          'Integridade Referencial: toda FK não nula precisa apontar para um valor existente na tabela referenciada (impede registro órfão!).',
        ],
        codeBlock: `-- MODELAGEM LÓGICA 1:N E N:M (SQL/MER):
DEPARTAMENTOS (id_dep [PK], nome_dep)
SERVIDORES    (matricula [PK], nome, id_dep [FK -> DEPARTAMENTOS.id_dep])

-- Relacionamento N:M exige tabela associativa:
PROJETOS         (id_proj [PK], titulo)
SERVIDOR_PROJETO (matricula [PK, FK], id_proj [PK, FK], papel)
  → PK composta = (matricula, id_proj) impedindo dupla alocação!`,
      },
    ],
    glossary: [
      { term: 'SGBD', definition: 'Sistema Gerenciador de Banco de Dados que controla armazenamento, segurança, concorrência e recuperação.' },
      { term: 'Tupla', definition: 'Linha ou registro individual de uma tabela relacional.' },
      { term: 'Chave Candidata', definition: 'Atributo ou conjunto mínimo de atributos capaz de identificar unicamente uma tupla.' },
      { term: 'Tabela Associativa', definition: 'Tabela intermediária criada para implementar relacionamentos N:M usando as PKs das tabelas originais como FKs.' },
      { term: 'Integridade Referencial', definition: 'Restrição que garante que nenhuma FK aponte para registro inexistente na tabela pai.' },
    ],
    concreteExample: {
      title: 'Cardinalidade N:M no Banco Central',
      scenario: 'Um servidor pode participar de vários grupos de trabalho e cada grupo possui vários servidores.',
      resolution: 'Cardinalidade N:M! Não se coloca FK dentro de SERVIDORES nem de GRUPOS — cria-se uma tabela associativa MEMBROS_GRUPO(matricula FK, id_grupo FK) com PK composta.',
    },
    fgvTrap: 'Uma Chave Estrangeira (FK) PODE aceitar valor NULL (quando opcional) e PODE se repetir várias vezes (lado N de 1:N)! Quem jamais aceita NULL ou repetição é a Chave Primária (PK).',
    activities: [
      {
        id: 'act-tec1-1',
        type: 'quiz',
        prompt: 'Em um relacionamento 1:N obrigatório entre DEPARTAMENTO (1) e SERVIDOR (N), onde deve ficar a chave estrangeira?',
        options: [
          'Em DEPARTAMENTO apontando para SERVIDOR.',
          'Em SERVIDOR apontando para a chave primária de DEPARTAMENTO.',
          'Apenas em bancos NoSQL.',
          'Não se utiliza chave estrangeira em 1:N.',
        ],
        correctIndex: 1,
        feedback: 'Em 1:N, a FK sempre migra para a tabela do lado N ("muitos").',
      },
      {
        id: 'act-tec1-2',
        type: 'caso_pratico',
        prompt: 'Após a confirmação (COMMIT) de uma transferência bancária, ocorre queda de energia no data center, mas o saldo permanece salvo ao reiniciar. Qual propriedade ACID foi garantida?',
        options: ['Atomicidade', 'Isolamento', 'Durabilidade', 'Cardinalidade'],
        correctIndex: 2,
        feedback: 'Durabilidade garante que efeitos de transações confirmadas (COMMIT) sobrevivam a falhas de sistema ou energia.',
      },
    ],
  },
  {
    id: 'guide-tec-2',
    subjectId: 'tecnologia',
    topicId: 'tec-2',
    editalCode: 'TEC 1.5–1.8',
    title: 'SQL na Prática (CRUD), Integridade, Normalização (1FN–3FN) e NoSQL',
    subtitle: 'Itens 1.5 a 1.8: operações CRUD, SQL (DDL/DML/DCL/TCL/JOIN), anomalias e formas normais, Relacional (ACID) vs. NoSQL (BASE)',
    readTimeMin: 15,
    tags: ['CRUD 1.5', 'SQL 1.6', 'Normalização 1.7', 'NoSQL 1.8'],
    sections: [
      {
        heading: '1. Itens 1.5 e 1.6 — Operações CRUD e Comandos SQL Essenciais',
        body: 'As 4 operações básicas sobre registros (CRUD) mapeiam diretamente para comandos SQL da sublinguagem DML: Create (INSERT), Read (SELECT), Update (UPDATE) e Delete (DELETE).',
        keyPoints: [
          'DDL (estrutura): CREATE, ALTER, DROP (remove dados + estrutura), TRUNCATE (remove todas as linhas mantendo a estrutura).',
          'DML (dados): INSERT, SELECT, UPDATE, DELETE (atenção: UPDATE/DELETE sem WHERE afetam TODAS as linhas!).',
          'DCL (permissões): GRANT (concede), REVOKE (revoga). TCL (transações): COMMIT (confirma), ROLLBACK (desfaz), SAVEPOINT.',
          'Ordem lógica do SELECT: FROM/JOIN → WHERE (filtra linhas) → GROUP BY → HAVING (filtra grupos/agregações) → SELECT (DISTINCT/aliases) → ORDER BY.',
          'JOINs: INNER JOIN (somente correspondências); LEFT JOIN (todas da esquerda + correspondências ou NULL); operadores LIKE (% e _), BETWEEN, IN e IS NULL (nunca "= NULL"!).',
        ],
      },
      {
        heading: '2. Item 1.7 — Integridade Referencial, Redundância e Normalização',
        body: 'Redundância não controlada gera anomalias de inserção, atualização e exclusão. Normalizar é decompor tabelas com base em dependências funcionais.',
        keyPoints: [
          'Ações referenciais em FK: ON DELETE RESTRICT/NO ACTION (bloqueia exclusão do pai com filhos), CASCADE (apaga filhos em cascata) e SET NULL (anula a FK).',
          '1ª Forma Normal (1FN): todos os valores são atômicos/indivisíveis (proibido listas na mesma célula ou grupos repetitivos).',
          '2ª Forma Normal (2FN): está na 1FN + sem dependência funcional PARCIAL (só viola se a PK for composta e um atributo depender de apenas parte da PK).',
          '3ª Forma Normal (3FN): está na 2FN + sem dependência TRANSITIVA (atributo não-chave dependendo de outro atributo não-chave).',
          'FNBC (Boyce-Codd): versão mais rígida da 3FN em que todo determinante precisa ser superchave.',
        ],
      },
      {
        heading: '3. Item 1.8 — Bancos Relacionais (SQL) vs. Não Relacionais (NoSQL)',
        body: 'Bancos NoSQL (Not Only SQL) nasceram para lidar com grandes volumes distribuídos, esquemas flexíveis e escalabilidade horizontal (scale-out).',
        keyPoints: [
          'Relacionais (PostgreSQL, Oracle, SQL Server): esquema rígido (schema-on-write), tabelas com JOINs, forte consistência (ACID) e escalabilidade tipicamente vertical.',
          'NoSQL — 4 famílias: Chave-Valor (Redis — cache ultrarrápido), Documentos JSON/BSON (MongoDB, Firestore), Colunar/Família de Colunas (Cassandra — telemetria/big data) e Grafos (Neo4j — fraudes/redes sociais).',
          'Modelo BASE (Basically Available, Soft state, Eventual consistency) e Teorema CAP (em partição de rede P, escolhe-se entre Consistência C ou Disponibilidade A).',
        ],
        codeBlock: `-- EXEMPLO SQL COMPLETO + COMPARATIVO RELACIONAL × NoSQL:
SELECT d.nome_dep, COUNT(s.matricula) AS total
FROM departamentos d
LEFT JOIN servidores s ON s.id_dep = d.id_dep
WHERE d.ativo = 1
GROUP BY d.nome_dep
HAVING COUNT(s.matricula) >= 3
ORDER BY total DESC;

-- 3FN: ERRADO  -> PEDIDO(id_ped PK, id_cli, nome_cli) [transitiva!]
--      CORRETO -> PEDIDO(id_ped PK, id_cli FK) + CLIENTE(id_cli PK, nome_cli)`,
      },
    ],
    glossary: [
      { term: 'WHERE vs. HAVING', definition: 'WHERE filtra linhas individuais antes de agrupar; HAVING filtra grupos após GROUP BY usando funções agregadas.' },
      { term: 'Anomalia de Atualização', definition: 'Inconsistência gerada ao modificar dado redundante em uma linha e esquecer de atualizar outras cópias.' },
      { term: 'LEFT JOIN', definition: 'Retorna todas as linhas da tabela à esquerda e apenas as correspondentes da direita (ou NULL se ausentes).' },
      { term: 'NoSQL Orientado a Grafos', definition: 'Armazena nós e arestas; ideal para detectar padrões de fraude, parentesco e conexões financeiras.' },
    ],
    concreteExample: {
      title: 'Identificando Violação da 2FN e 3FN',
      scenario: 'Tabela ITEM_NOTA(num_nota PK, cod_prod PK, nome_prod, qtd).',
      resolution: '"nome_prod" depende APENAS de "cod_prod" (metade da PK composta) → violação da 2ª Forma Normal (dependência parcial). Separe PRODUTOS(cod_prod PK, nome_prod).',
    },
    fgvTrap: 'Em SQL, comparações com valores ausentes NUNCA usam "= NULL" ou "<> NULL" — o resultado é UNKNOWN! Use sempre "IS NULL" ou "IS NOT NULL".',
    activities: [
      {
        id: 'act-tec2-1',
        type: 'quiz',
        prompt: 'Qual família de banco NoSQL é mais indicada para analisar redes complexas de transações suspeitas em busca de elos ocultos de lavagem de dinheiro?',
        options: ['Chave-Valor', 'Grafos (ex.: Neo4j)', 'Arquivo CSV', 'Tabela 1FN sem índices'],
        correctIndex: 1,
        feedback: 'Bancos orientados a grafos representam entidades como nós e transações como arestas, facilitando consultas profundas de relacionamentos.',
      },
      {
        id: 'act-tec2-2',
        type: 'quiz',
        prompt: 'Qual cláusula SQL é obrigatória para filtrar apenas departamentos cuja média salarial (AVG) seja superior a R$ 8.000 após um GROUP BY?',
        options: ['WHERE AVG(salario) > 8000', 'HAVING AVG(salario) > 8000', 'ORDER BY AVG(salario) > 8000', 'ALTER HAVING salario > 8000'],
        correctIndex: 1,
        feedback: 'Funções agregadas como COUNT, SUM e AVG só podem ser filtradas com HAVING (após GROUP BY), nunca no WHERE.',
      },
    ],
  },
  {
    id: 'guide-tec-3',
    subjectId: 'tecnologia',
    topicId: 'tec-3',
    editalCode: 'TEC 2.1–2.6',
    title: 'Segurança da Informação: Tríade CID, Autenticação, Ameaças e Proteção',
    subtitle: 'Itens 2.1 a 2.6: objetivos da SI, RBAC/PAM, MFA/biometria, malware/phishing/ataques, antivírus, firewall, criptografia, backup 3-2-1 e atualizações',
    readTimeMin: 16,
    tags: ['CID 2.2', 'MFA 2.4', 'Ameaças 2.5', 'Criptografia/Backup 2.6'],
    sections: [
      {
        heading: '1. Itens 2.1 e 2.2 — Objetivos da SI e Tríade CID Expandida',
        body: 'Segurança da Informação protege ativos informacionais (digitais, físicos e humanos) contra ameaças garantindo continuidade do negócio e redução de riscos.',
        keyPoints: [
          'Confidencialidade: apenas autorizados leem/acessam (proteção: criptografia, controle de acesso).',
          'Integridade: informação exata e não alterada indevidamente (proteção: hash, assinatura digital, checksum).',
          'Disponibilidade: informação acessível quando necessária (proteção: redundância, backup, anti-DDoS, nobreak).',
          'Princípios complementares: Autenticidade (identidade legítima), Não Repúdio / Irretratabilidade (impede negar autoria — assinatura digital!) e Conformidade/Legalidade.',
        ],
      },
      {
        heading: '2. Itens 2.3 e 2.4 — Autenticação, Autorização, Controle de Acesso e MFA',
        body: 'Autenticação verifica QUEM é o usuário; Autorização define O QUE ele pode fazer; Auditoria/Accountability registra o que ele fez.',
        keyPoints: [
          'Modelos de controle de acesso: DAC (discricionário — dono define), MAC (obrigatório — rótulos de sigilo), RBAC (por papéis/funções — mais comum em órgãos!) e ABAC (por atributos: hora, IP, local).',
          'Princípio do menor privilégio + revisão periódica de acessos + gestão de contas privilegiadas (PAM).',
          '3 fatores de MFA (precisa combinar ≥ 2 categorias DISTINTAS!): 1) Algo que você SABE (senha/PIN), 2) Algo que você TEM (token/smart card/app) e 3) Algo que você É (biometria).',
          'Biometria: FAR (Falsa Aceitação — deixa impostor entrar, risco de segurança!) vs. FRR (Falsa Rejeição — barra usuário legítimo, risco de usabilidade).',
        ],
      },
      {
        heading: '3. Itens 2.5 e 2.6 — Ameaças Cibernéticas e Medidas de Proteção',
        body: 'Conheça as distinções exatas entre cada tipo de ataque e o controle técnico correspondente:',
        keyPoints: [
          'Malware: Vírus (depende de hospedeiro/execução), Worm (autônomo, propaga pela rede), Trojan (disfarçado de legítimo), Spyware/Keylogger, Rootkit (oculta presença no SO), Ransomware (criptografa e exige resgate — dupla extorsão quando também vaza dados!).',
          'Engenharia social: Phishing (e-mail falso), Spear Phishing (alvo específico), Whaling (executivos), Vishing (voz), Smishing (SMS), Baiting (isca USB).',
          'Ataques web/rede: DDoS (negação de serviço distribuída — atinge Disponibilidade!), SQL Injection, XSS, Man-in-the-Middle e exploração Zero-Day.',
          'Defesas: Antivírus/EDR (endpoint), Firewall (filtra tráfego por regras/portas), WAF (aplicações web), IDS (detecta) vs. IPS (bloqueia), Patch Management (atualizações de segurança).',
          'Criptografia: Simétrica (AES — 1 chave, rápida); Assimétrica (RSA/ECC — par Pública/Privada); Hash (SHA-256 — mão única, integridade). Assinatura digital = hash cifrado com chave PRIVADA do remetente! Sigilo = conteúdo cifrado com chave PÚBLICA do destinatário!',
          'Backups (Regra 3-2-1): Completo (tudo), Incremental (desde o último backup qualquer — grava rápido, restaura lento) e Diferencial (desde o último completo).',
        ],
        codeBlock: `ASSINATURA DIGITAL × CRIPTOGRAFIA ASSIMÉTRICA (NUNCA ERRE!):
  Objetivo: SIGILO (Confidencialidade)     → Cifrar com CHAVE PÚBLICA do DESTINATÁRIO
                                             Decifrar com CHAVE PRIVADA do DESTINATÁRIO
  Objetivo: ASSINATURA (Autent./Integr./   → Assinar Hash com CHAVE PRIVADA do REMETENTE
            Não Repúdio)                     Validar com CHAVE PÚBLICA do REMETENTE

BACKUP: Completo [FULL] -> Incr1 (só dia 1) -> Incr2 (só dia 2) -> Restore: FULL+Incr1+Incr2
        Completo [FULL] -> Dif1  (dia 1)    -> Dif2  (dias 1+2) -> Restore: FULL+Dif2`,
      },
    ],
    glossary: [
      { term: 'Não Repúdio', definition: 'Garantia técnica (obtida via assinatura digital) de que o autor não pode negar a autoria de um ato ou mensagem.' },
      { term: 'RBAC', definition: 'Controle de acesso baseado em papéis/perfis (ex.: perfil Técnico, Auditor, Administrador).' },
      { term: 'Ransomware', definition: 'Malware que sequestra dados via criptografia e exige pagamento de resgate para devolução da chave.' },
      { term: 'Função Hash (SHA-256)', definition: 'Algoritmo unidirecional que gera resumo de tamanho fixo para checar integridade (não é reversível!).' },
      { term: 'Regra de Backup 3-2-1', definition: 'Manter 3 cópias dos dados, em 2 mídias distintas, com ao menos 1 cópia fora do local físico (offsite/imutável).' },
    ],
    concreteExample: {
      title: 'DDoS × Ransomware na Tríade CID',
      scenario: 'Ataque 1 sobrecarrega o portal do Pix até tirá-lo do ar por 2h. Ataque 2 altera um registro de saldo sem autorização.',
      resolution: 'Ataque 1 viola primordialmente a DISPONIBILIDADE (DDoS). Ataque 2 viola a INTEGRIDADE (alteração indevida).',
    },
    fgvTrap: 'Senha + pergunta secreta NÃO é MFA! Ambas pertencem ao mesmo fator ("algo que você sabe"). MFA exige combinar fatores de categorias diferentes (ex.: senha + biometria).',
    activities: [
      {
        id: 'act-tec3-1',
        type: 'quiz',
        prompt: 'Para que Maria envie um parecer garantindo simultaneamente CONFIDENCIALIDADE (só João lê) e NÃO REPÚDIO (só Maria pode ter assinado), ela deve usar respectivamente:',
        options: [
          'Chave privada de João para sigilo e chave pública de Maria para assinatura.',
          'Chave pública de João para sigilo e chave privada de Maria sobre o hash para assinatura.',
          'Apenas hash SHA-256 sem chaves.',
          'Senha de Maria nos dois procedimentos.',
        ],
        correctIndex: 1,
        feedback: 'Sigilo = cifra com pública do destinatário (João). Assinatura/não repúdio = cifra o hash com privada do remetente (Maria).',
      },
      {
        id: 'act-tec3-2',
        type: 'quiz',
        prompt: 'Qual tipo de backup copia tudo o que mudou desde o último backup COMPLETO, permitindo restauração usando apenas 2 conjuntos (Completo + último Diferencial)?',
        options: ['Incremental', 'Diferencial', 'RAID 0', 'Espelhamento volátil'],
        correctIndex: 1,
        feedback: 'O backup Diferencial acumula alterações desde o último Completo, exigindo sempre apenas o Completo + o último Diferencial na restauração.',
      },
    ],
  },
  {
    id: 'guide-tec-4',
    subjectId: 'tecnologia',
    topicId: 'tec-4',
    editalCode: 'TEC 2.7–2.9',
    title: 'Armazenamento/Transmissão Segura, LGPD (Lei nº 13.709/18) e Gestão de Incidentes',
    subtitle: 'Itens 2.7 a 2.9: dados em repouso/trânsito/DLP, LGPD completa (definições, 10 princípios, bases legais, Poder Público e direitos) e resposta a incidentes',
    readTimeMin: 15,
    tags: ['Transmissão 2.7', 'LGPD 2.8', 'Incidentes 2.9', 'Lei 13.709/18'],
    sections: [
      {
        heading: '1. Item 2.7 — Segurança no Armazenamento, Compartilhamento e Transmissão',
        body: 'Dados passam por 3 estados que exigem defesas específicas: em repouso (at rest), em uso/compartilhamento (in use) e em trânsito (in transit).',
        keyPoints: [
          'Armazenamento (at rest): criptografia de disco/banco (AES-256, BitLocker, TDE), controle de acesso granular, retenção mínima e descarte seguro (wipe/destruição física).',
          'Compartilhamento: classificação da informação (pública, interna, restrita, sigilosa), DLP (Data Loss Prevention), mascaramento e links com expiração/autenticação.',
          'Transmissão (in transit): TLS 1.3 (HTTPS), VPN (túnel criptografado IPsec/WireGuard), SFTP/SSH (substituindo FTP/Telnet em texto claro!) e criptografia ponta a ponta (E2EE).',
        ],
      },
      {
        heading: '2. Item 2.8 — LGPD Completa (Lei nº 13.709/2018)',
        body: 'A LGPD protege os dados pessoais de PESSOA NATURAL (física — não alcança CNPJ isolado!), inclusive nos meios digitais, aplicando-se a pessoas físicas, empresas e órgãos públicos.',
        keyPoints: [
          'Definições (art. 5º): Dado Pessoal (identifica/identificável: nome, CPF, IP); Sensível (raça, religião, opinião política, sindicato, saúde, vida sexual, genético, biométrico); Anonimizado (irreversível — sai da LGPD!); Pseudonimizado (reversível com chave adicional — CONTINUA protegido!).',
          '10 Princípios (art. 6º): Finalidade, Adequação, Necessidade (minimização!), Livre Acesso, Qualidade, Transparência, Segurança, Prevenção, Não Discriminação e Responsabilização/Prestação de Contas.',
          'Agentes de Tratamento: Controlador (decide finalidade/meios) e Operador (executa em nome do controlador). Encarregado/DPO é o canal de comunicação (NÃO é agente de tratamento!).',
          'Bases Legais no Setor Público (arts. 7º e 23): execução de políticas públicas, cumprimento de obrigação legal/regulatória e estudos por órgão de pesquisa — frequentemente dispensam consentimento, mas exigem transparência e finalidade pública!',
          'Direitos do Titular (art. 18): confirmação, acesso, correção, anonimização/bloqueio/eliminação de excessivos, portabilidade, informação de compartilhamento e revogação de consentimento.',
        ],
      },
      {
        heading: '3. Item 2.9 — Gestão de Incidentes de Segurança e Controles',
        body: 'Incidentes exigem processo estruturado para limitar impacto e cumprir deveres legais (comunicação à ANPD e aos titulares em risco/dano relevante — art. 48 da LGPD).',
        keyPoints: [
          'Ciclo NIST / ISO 27035: 1) Preparação → 2) Detecção e Análise → 3) Contenção, Erradicação e Recuperação → 4) Atividades Pós-Incidente (Lições Aprendidas).',
          'Medidas Preventivas (antes): treinamento contra phishing, MFA, firewall, patches, menor privilégio e criptografia.',
          'Medidas Detectivas (durante/após): SIEM, logs centralizados, IDS, alertas de anomalia e auditorias.',
          'Medidas Corretivas (sanar/restaurar): isolamento de host comprometido, restauração de backup limpo, revogação de credenciais e atualização de controles.',
        ],
        codeBlock: `MAPA LGPD — DADOS, AGENTES E BASES LEGAIS:
+-------------------------+--------------------------------------------------+
| Elemento LGPD           | Regra Essencial para Prova                       |
+-------------------------+--------------------------------------------------+
| Pessoa Jurídica (CNPJ)  | NÃO protegida pela LGPD (só pessoa natural!)     |
| Dado Pseudonimizado     | CONTINUA sob a LGPD (ex.: código + tabela)       |
| Dado Anonimizado        | FORA da LGPD (salvo se reversível)               |
| Encarregado (DPO)       | Canal titular/ANPD (não é agente de tratamento)  |
| Incidente Relevante     | Comunicar ANPD e titular em prazo razoável       |
+-------------------------+--------------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'DLP (Data Loss Prevention)', definition: 'Conjunto de controles que detecta e bloqueia envio não autorizado de informações sensíveis para fora do órgão.' },
      { term: 'TLS / HTTPS', definition: 'Protocolo criptográfico que protege confidencialidade e integridade dos dados em trânsito na web.' },
      { term: 'Pseudonimização', definition: 'Ocultamento reversível da identidade mediante chave/tabela separada; permanece protegido pela LGPD.' },
      { term: 'ANPD', definition: 'Autoridade Nacional de Proteção de Dados; fiscaliza e aplica sanções administrativas (até multa/bloqueio).' },
      { term: 'CSIRT / ETIR', definition: 'Equipe de Tratamento e Resposta a Incidentes de Segurança em Redes de Computadores.' },
    ],
    concreteExample: {
      title: 'Princípio da Necessidade + Notificação de Incidente',
      scenario: 'Um formulário público para envio de dúvidas técnicas passa a exigir tipo sanguíneo, religião e renda familiar sem relação com o serviço. Em seguida, o servidor sofre vazamento desses dados.',
      resolution: 'Viola os princípios da Finalidade, Adequação e Necessidade (coleta excessiva de dados sensíveis sem base legal do art. 11). Havendo risco relevante, o Controlador deve conter o incidente e comunicar ANPD e titulares (art. 48).',
    },
    fgvTrap: 'A LGPD NÃO se aplica a tratamento realizado por pessoa natural para fins exclusivamente particulares e não econômicos, nem para fins exclusivamente jornalísticos, artísticos, acadêmicos ou de segurança pública/defesa nacional (art. 4º).',
    activities: [
      {
        id: 'act-tec4-1',
        type: 'quiz',
        prompt: 'Segundo a LGPD, a substituição do nome de clientes por códigos numéricos mantendo uma tabela separada de correspondência denomina-se:',
        options: [
          'Anonimização absoluta, retirando o dado da LGPD.',
          'Pseudonimização, permanecendo o dado sob proteção integral da LGPD.',
          'Criptografia assimétrica irreversível.',
          'Revogação de consentimento.',
        ],
        correctIndex: 1,
        feedback: 'Art. 13, § 4º da LGPD: como é possível reassociar os dados usando informação adicional mantida separadamente, trata-se de pseudonimização.',
      },
      {
        id: 'act-tec4-2',
        type: 'quiz',
        prompt: 'Qual protocolo garante segurança na TRANSMISSÃO de páginas web contra interceptação (ataques Man-in-the-Middle)?',
        options: ['HTTP em texto puro', 'Telnet', 'HTTPS com TLS', 'FTP padrão'],
        correctIndex: 2,
        feedback: 'HTTPS sobre TLS cifra o tráfego em trânsito garantindo confidencialidade, integridade e autenticação do servidor.',
      },
    ],
  },
  {
    id: 'guide-tec-5',
    subjectId: 'tecnologia',
    topicId: 'tec-5',
    editalCode: 'TEC 3.1–3.10',
    title: 'Inteligência Artificial, Machine Learning, Deep Learning, LLMs e Governança',
    subtitle: 'Itens 3.1 a 3.10: paradigmas de aprendizado, treino/validação/teste, aplicações, IA generativa/prompts/RAG, limitações, ética e supervisão humana',
    readTimeMin: 16,
    tags: ['IA 3.1–3.2', 'ML/DL 3.3–3.4', 'LLMs/Prompts 3.6–3.7', 'Ética IA 3.8–3.10'],
    sections: [
      {
        heading: '1. Itens 3.1 e 3.2 — Conceitos Fundamentais e Hierarquia IA ⊃ ML ⊃ DL ⊃ GenAI',
        body: 'A Inteligência Artificial reúne técnicas computacionais capazes de realizar tarefas cognitivas (raciocinar, classificar, perceber, gerar linguagem). Nem toda IA usa aprendizado — sistemas baseados em regras fixas ("se... então") também são IA simbólica.',
        keyPoints: [
          'IA (campo mais amplo): inclui sistemas especialistas simbólicos, busca, planejamento e aprendizado.',
          'Machine Learning (ML): subárea em que o algoritmo aprende padrões estatísticos a partir de DADOS, em vez de regras codificadas manualmente.',
          'Deep Learning (DL): subárea do ML que usa Redes Neurais Artificiais profundas (múltiplas camadas ocultas), excelentes para imagem, áudio e texto.',
          'IA Generativa: modelos profundos (ex.: arquitetura Transformer / difusão) voltados a criar conteúdo novo (texto, código, áudio, imagem).',
        ],
      },
      {
        heading: '2. Itens 3.3 e 3.4 — Paradigmas de Aprendizado e Divisão Treino/Validação/Teste',
        body: 'Escolher o paradigma certo depende da presença de rótulos (gabarito) nos dados; já a validação correta impede falsa sensação de precisão.',
        keyPoints: [
          'Supervisionado (dados ROTULADOS): Classificação (categoria discreta: fraude/normal, spam) e Regressão (valor numérico contínuo: preço, demanda). Métricas de classificação: Matriz de Confusão, Acurácia, Precisão, Recall (Sensibilidade) e F1-Score.',
          'Não Supervisionado (SEM rótulos): Clusterização/Agrupamento (K-means), redução de dimensionalidade e detecção de anomalias.',
          'Por Reforço: agente interage com um ambiente recebendo recompensas ou penalidades para maximizar retorno acumulado.',
          'Treino (ajusta os pesos/parâmetros) × Validação (ajusta hiperparâmetros e evita overfitting) × Teste (mede a generalização real em dados inéditos — nunca usar para treinar!).',
          'Overfitting (decorou o treino, erra no teste — alta variância) × Underfitting (modelo simples demais, erra em ambos — alto viés) × Data Leakage (vazamento de informação do teste no treino).',
        ],
      },
      {
        heading: '3. Itens 3.5 a 3.7 — Aplicações Organizacionais, IA Generativa, Prompts e LLMs',
        body: 'Modelos de Linguagem de Grande Escala (LLMs) predizem o próximo token com base em probabilidade contextual treinada em bilhões/trilhões de tokens.',
        keyPoints: [
          'Aplicações organizacionais (3.5): automação inteligente (triagem de documentos), classificação de processos, reconhecimento de padrões/fraudes, previsão de demanda e apoio à decisão.',
          'Prompt Engineering (3.7): instruções claras, contexto, papel, formato de saída; técnicas Zero-Shot (sem exemplos), Few-Shot (com exemplos) e Chain-of-Thought (raciocínio passo a passo).',
          'RAG (Retrieval-Augmented Generation): acopla busca em base documental confiável (leis/normativos) antes de gerar a resposta, reduzindo drasticamente alucinações!',
          'Temperatura (controla aleatoriedade/criatividade: baixa = mais determinística; alta = mais criativa) e janela de contexto (limite de tokens analisados por vez).',
        ],
      },
      {
        heading: '4. Itens 3.8 a 3.10 — Limitações, Ética, Transparência e Supervisão Humana',
        body: 'Ferramentas de IA são probabilísticas — não substituem o juízo crítico nem transferem a responsabilidade administrativa do servidor público.',
        keyPoints: [
          'Alucinações: respostas fluentes e convincentes que inventam leis, súmulas ou números inexistentes.',
          'Vieses algorítmicos: preconceitos históricos/estatísticos herdados de dados desbalanceados que geram discriminação injusta.',
          'Erros de classificação: Falsos Positivos (bloqueia legítimo) vs. Falsos Negativos (deixa fraude passar!) e "garbage in, garbage out" (dados ruins = modelos ruins).',
          'Governança ética (3.9): transparência, explicabilidade (XAI), privacidade/LGPD (nunca colar dados sigilosos em LLMs públicos!), equidade e accountability.',
          'Supervisão humana (3.10 — Human-in-the-Loop): revisão obrigatória por servidor humano antes de qualquer ato administrativo com efeito jurídico ou impacto ao cidadão.',
        ],
        codeBlock: `HIERARQUIA E MATRIZ DE ERROS EM IA (TEC 3.2–3.8):
  [ Inteligência Artificial ]
     └── [ Machine Learning ] (aprende com dados)
            └── [ Deep Learning ] (redes neurais profundas)
                   └── [ IA Generativa / LLMs ] (Transformer, tokens, prompts)

  SEPARAÇÃO DOS DADOS: [ 70% Treino ] -> [ 15% Validação ] -> [ 15% Teste Final ]
  RISCOS: Alucinação | Viés | Overfitting | Data Leakage | Vazamento LGPD`,
      },
    ],
    glossary: [
      { term: 'Token', definition: 'Unidade básica de texto (palavra inteira, pedaço ou caractere) processada por um LLM.' },
      { term: 'Alucinação', definition: 'Geração de informação falsa ou inventada apresentada pelo modelo com tom de certeza.' },
      { term: 'RAG', definition: 'Geração Aumentada por Recuperação — consulta documentos oficiais confiáveis antes de formular a resposta.' },
      { term: 'Overfitting', definition: 'Sobreajuste: o modelo memoriza ruídos do treino e perde desempenho em dados novos.' },
      { term: 'Viés Algorítmico', definition: 'Distorção sistemática e injusta nos resultados provocada por dados ou escolhas de modelagem enviesadas.' },
      { term: 'Human-in-the-Loop', definition: 'Princípio de supervisão humana efetiva sobre saídas de sistemas de IA em decisões relevantes.' },
    ],
    concreteExample: {
      title: 'Detecção de Fraude com Dados Desbalanceados',
      scenario: 'Em um sistema financeiro, 99,5% das transações são legítimas e 0,5% são fraudes. Um modelo "cego" prevê SEMPRE "legítima".',
      resolution: 'Ele teria 99,5% de ACURÁCIA, mas 0% de RECALL em fraudes! Por isso, em problemas críticos avaliam-se Precisão, Recall, F1-Score e erros de Falso Negativo — nunca apenas acurácia isolada.',
    },
    fgvTrap: 'Avaliar um modelo nos mesmos dados usados para treiná-lo mascara o overfitting! Além disso, um LLM não "sabe" direito ou leis — ele calcula probabilidades de tokens e pode alucinar citações legais.',
    activities: [
      {
        id: 'act-tec5-1',
        type: 'quiz',
        prompt: 'Qual técnica de aprendizado de máquina utiliza dados SEM rótulos prévios para descobrir grupos naturais de comportamento entre reclamações de cidadãos?',
        options: [
          'Regressão supervisionada',
          'Clusterização (Aprendizado Não Supervisionado)',
          'Aprendizado por Reforço',
          'Assinatura digital assimétrica',
        ],
        correctIndex: 1,
        feedback: 'Dados sem rótulo visando formar agrupamentos caracterizam Clusterização no Aprendizado Não Supervisionado.',
      },
      {
        id: 'act-tec5-2',
        type: 'caso_pratico',
        prompt: 'Um servidor usa um LLM público para redigir despacho copiando CPFs reais de cidadãos e não confere as jurisprudências citadas pelo modelo. Quais itens de segurança/IA foram violados?',
        options: [
          'Apenas subajuste (underfitting).',
          'Privacidade/LGPD, risco de alucinação não checada e ausência de supervisão humana.',
          'Nenhum, pois LLMs públicos nunca cometem erros em temas jurídicos.',
          'Apenas ausência de backup incremental.',
        ],
        correctIndex: 1,
        feedback: 'Expor dados pessoais em IA pública viola a LGPD, e aceitar citações sem conferência expõe o órgão a alucinações pela falta de supervisão humana (itens 3.8 a 3.10).',
      },
    ],
  },

  // ===================== CIDADANIA (4 BLOCOS — ITENS 1.1 A 2.3) =====================
  {
    id: 'guide-cid-1',
    subjectId: 'cidadania',
    topicId: 'cid-1',
    editalCode: 'CID 1.1–1.4',
    title: 'Ética no Serviço Público: Moral, Princípios, Valores, Democracia e Função Pública',
    subtitle: 'Itens 1.1 a 1.4: ética vs. moral vs. direito, correntes éticas, cidadania democrática, interesse público, conflito de interesses e SV 13',
    readTimeMin: 12,
    tags: ['Ética 1.1', 'Valores 1.2', 'Democracia 1.3', 'Função Pública 1.4'],
    sections: [
      {
        heading: '1. Item 1.1 — Ética, Moral e Direito',
        body: 'Embora ligados, os três conceitos diferem em abrangência, origem e forma de sanção — distinção recorrente nas questões conceituais da FGV.',
        keyPoints: [
          'Moral: conjunto de costumes, crenças e normas de conduta vividas por uma sociedade em determinado momento (prática, histórica, cultural, específica).',
          'Ética: reflexão filosófica, crítica e universalizável sobre a moral, buscando fundamentos racionais do agir correto (teórica, crítica, mais estável).',
          'Direito (Lei): normas positivadas pelo Estado dotadas de coerção oficial. Nem tudo que é legal é ético (ex.: cumprir horário mínimo mas tratar mal o cidadão).',
        ],
      },
      {
        heading: '2. Item 1.2 — Ética, Princípios, Valores e Correntes Clássicas',
        body: 'Valores são ideais considerados dignos (integridade, justiça, respeito); princípios são diretrizes normativas que orientam decisões concretas em conflitos éticos.',
        keyPoints: [
          'Deontologia (Kant — ética do dever): uma ação é boa pelo dever em si e pela universalidade da regra (imperativo categórico), independentemente da consequência.',
          'Utilitarismo / Consequencialismo (Bentham / Mill): julga o ato pelo resultado — maximizar o bem-estar coletivo.',
          'Ética das Virtudes (Aristóteles): foco na formação do caráter virtuoso (prudência, justiça, temperança, coragem — justo meio).',
        ],
      },
      {
        heading: '3. Itens 1.3 e 1.4 — Democracia, Cidadania, Função Pública e Conflito de Interesses',
        body: 'No Estado Democrático de Direito, o servidor é depositário da confiança pública e deve subordinar interesses privados ao bem comum.',
        keyPoints: [
          'Cidadania ativa: participação no controle social, conselhos, audiências públicas e acesso à informação (LAI).',
          'Interesse público primário (bem coletivo da sociedade) prevalece sempre sobre interesse secundário (mera conveniência financeira do Estado) e interesses pessoais.',
          'Lei nº 12.813/2013 (Conflito de Interesses no Executivo Federal): proíbe divulgar informação privilegiada, prestar serviço a entidade fiscalizada e impõe quarentena de 6 meses após deixar cargo de direção.',
          'Súmula Vinculante 13 (STF): proíbe nepotismo (nomeação de cônjuge/companheiro ou parente até o 3º grau, inclusive cruzado) para cargos em comissão/funções gratificadas.',
        ],
        codeBlock: `COMPARATIVO — MORAL × ÉTICA × DIREITO (CID 1.1–1.4):
+--------------+---------------------------+--------------------------+
| Conceito     | Natureza                  | Sanção                   |
+--------------+---------------------------+--------------------------+
| Moral        | Cultural, histórica, local| Reprovação social        |
| Ética        | Reflexiva, crítica, princ.| Censura / consciência    |
| Direito      | Estatal, coercitivo       | Pena jurídica / adm.     |
+--------------+---------------------------+--------------------------+
Súmula Vinculante 13: veda nepotismo até 3º grau (inclui nepotismo cruzado).`,
      },
    ],
    glossary: [
      { term: 'Deontologia', definition: 'Ética baseada no cumprimento de deveres e princípios morais intrínsecos.' },
      { term: 'Interesse Público Primário', definition: 'Interesse direto da coletividade (justiça, segurança, saúde, estabilidade financeira).' },
      { term: 'Conflito de Interesses', definition: 'Situação de confronto entre interesse público e interesse privado que pode comprometer a imparcialidade.' },
      { term: 'Nepotismo Cruzado', definition: 'Troca recíproca de nomeações de parentes entre autoridades distintas (vedado pela SV 13/STF).' },
    ],
    concreteExample: {
      title: 'Conflito de Interesses e Súmula Vinculante 13',
      scenario: 'Um diretor de autarquia federal nomeia a sobrinha (parente em 3º grau colateral) para cargo de assessoramento sem vínculo efetivo.',
      resolution: 'Ato nulo por violação direta à Súmula Vinculante 13 do STF (alcança cônjuge, companheiro e parentes em linha reta, colateral ou por afinidade até o 3º grau inclusive).',
    },
    fgvTrap: 'Segundo a jurisprudência do STF, a SV 13 NÃO se aplica em regra à nomeação para cargos de natureza POLÍTICA (como Ministros ou Secretários), salvo fraude, nepotismo cruzado ou manifesta ausência de qualificação técnica!',
    activities: [
      {
        id: 'act-cid1-1',
        type: 'quiz',
        prompt: 'A diferença essencial entre Moral e Ética reside no fato de que:',
        options: [
          'A moral é sempre escrita em leis penais e a ética é opcional.',
          'A moral abrange costumes e normas sociais praticados; a ética reflete criticamente sobre esses valores.',
          'A ética varia a cada bairro e a moral é universal e imutável.',
          'Não existe relação entre ambas no serviço público.',
        ],
        correctIndex: 1,
        feedback: 'Moral = costumes/práticas sociais situadas no tempo; Ética = reflexão crítica sobre princípios e valores do agir correto.',
      },
      {
        id: 'act-cid1-2',
        type: 'quiz',
        prompt: 'Conforme a Súmula Vinculante 13 do STF, até qual grau de parentesco alcança a vedação ao nepotismo na Administração Pública?',
        options: ['1º grau apenas', '2º grau apenas', '3º grau inclusive', '4º grau inclusive'],
        correctIndex: 2,
        feedback: 'SV 13/STF: veda nomeação de cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade até o 3º grau inclusive.',
      },
    ],
  },
  {
    id: 'guide-cid-2',
    subjectId: 'cidadania',
    topicId: 'cid-2',
    editalCode: 'CID 2.1',
    title: 'Código de Ética Profissional do Serviço Público (Decreto nº 1.171/1994)',
    subtitle: 'Item 2.1: regras deontológicas (I–XIII), deveres (XIV), vedações (XV), Comissões de Ética, pena exclusiva de censura e Decreto nº 6.029/2007',
    readTimeMin: 13,
    tags: ['Decreto 1.171/94', 'Deontologia', 'Censura', 'Decreto 6.029/07'],
    sections: [
      {
        heading: '1. Regras Deontológicas Fundamentais (Seção I, I a XIII)',
        body: 'Aplicável ao Poder Executivo Federal (incluindo autarquias como o BCB), o Decreto nº 1.171/1994 exige leitura quase literal:',
        keyPoints: [
          'Inciso II: o servidor não decide apenas entre legal/ilegal, justo/injusto, conveniente/inconveniente, oportuno/inoportuno, mas principalmente entre o HONESTO e o DESONESTO.',
          'Inciso III: a moralidade da Administração Pública não se limita à distinção entre bem e mal — seu fim é sempre o BEM COMUM.',
          'Inciso VI: a função pública integra-se à vida particular do servidor; atos da vida privada podem acrescer ou diminuir seu bom conceito funcional.',
          'Inciso VII: publicidade de qualquer ato administrativo é requisito de eficácia e moralidade (exceções: segurança nacional, investigações policiais ou interesse superior do Estado previamente declarado sigiloso).',
          'Inciso X: deixar qualquer cidadão à espera de solução na fila caracteriza atitude contra a ética, ato de desumanidade e GRAVE DANO MORAL.',
          'Inciso XII: toda ausência injustificada do servidor do local de trabalho é fator de desmoralização do serviço público.',
        ],
      },
      {
        heading: '2. Principais Deveres (Seção II, XIV) e Vedações (XV)',
        body: 'As bancas cobram a diferença entre o que o servidor deve fazer (XIV) e o que lhe é expressamente proibido (XV).',
        keyPoints: [
          'Deveres (XIV): desempenhar a tempo atribuições; ser cortês e respeitoso; zelar pelo direito de todos; ter respeito à hierarquia sem temor de representar contra ilegalidade/abuso; resistir a pressões; comunicar atos contrários ao interesse público; manter-se atualizado; trajar-se convenientemente.',
          'Vedações (XV): usar cargo para favorecimento; prejudicar reputação de colegas/cidadãos; ser conivente com erro; usar artifícios para procrastinar exercício regular de direito; deixar de usar avanços técnicos; retirar documento/livro/bem sem autorização; embriaguez no serviço ou habitual fora dele; dar o seu concurso a instituição contrária à moral/honestidade; desviar servidor para interesse particular; alterar ou deturpar teor de documentos.',
        ],
      },
      {
        heading: '3. Comissões de Ética (XVI–XXV) e Sistema de Gestão (Decreto nº 6.029/2007)',
        body: 'Todo órgão da Administração Federal Direta e Indireta deve instituir Comissão de Ética encarregada de orientar, aconselhar e apurar faltas éticas.',
        keyPoints: [
          'Sanção EXCLUSIVA da Comissão de Ética (Inciso XXII): CENSURA, fundamentada em parecer assinado por TODOS os seus integrantes, com ciência do faltoso.',
          'Conceito amplo de servidor (Inciso XXIV): todo aquele que presta serviço de natureza permanente, temporária ou excepcional, AINDA QUE SEM RETRIBUIÇÃO FINANCEIRA (inclui estagiários, voluntários e colaboradores!).',
          'O Decreto nº 6.029/2007 instituiu o Sistema de Gestão da Ética do Poder Executivo Federal (coordenado pela Comissão de Ética Pública — CEP) e previu a regra do rito sigiloso até decisão final.',
          'Não confunda apuração ética (Comissão de Ética → apenas censura) com PAD da Lei nº 8.112/90 (advertência, suspensão, demissão).',
        ],
        codeBlock: `QUADRO DECISÓRIO — DECRETO Nº 1.171/1994:
+------------------------------+------------------------------------------+
| Tópico                       | Regra Literal Cobrada pela FGV           |
+------------------------------+------------------------------------------+
| Critério principal (II)      | HONESTO × DESONESTO                      |
| Espera prolongada em fila (X)| GRAVE DANO MORAL aos usuários            |
| Penalidade exclusiva (XXII)  | CENSURA (parecer assinado por TODOS!)    |
| Quem é servidor? (XXIV)      | Permanente/temp./excep., c/ ou s/ salár. |
| Embriaguez vedada (XV, n)    | EM serviço ou HABITUALMENTE fora dele    |
+------------------------------+------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Censura', definition: 'Única penalidade aplicável pela Comissão de Ética do Decreto 1.171/1994; consta nos assentamentos funcionais.' },
      { term: 'Deontologia', definition: 'Conjunto de deveres morais e profissionais que guiam a conduta do servidor público.' },
      { term: 'CEP (Decreto 6.029/07)', definition: 'Comissão de Ética Pública, instância consultiva e coordenadora do Sistema de Gestão da Ética federal.' },
      { term: 'Grave Dano Moral', definition: 'Qualificação expressa dada pelo inciso X à omissão de atendimento que deixa o cidadão esperando em fila.' },
    ],
    concreteExample: {
      title: 'Estagiário e Embriaguez Fora do Serviço',
      scenario: 'Um estagiário não remunerado altera o teor de um protocolo. Em outro caso, um servidor bebe uma taça de vinho num casamento no sábado (evento isolado).',
      resolution: 'O estagiário responde integralmente perante a Comissão de Ética (inciso XXIV) e pode sofrer CENSURA. Já o servidor no evento isolado não violou o inciso XV, "n" (que veda embriaguez em serviço ou HABITUAL fora dele).',
    },
    fgvTrap: 'O parecer de CENSURA precisa ser assinado por TODOS os integrantes da Comissão de Ética — e ela nunca pode aplicar multa, suspensão ou demissão!',
    activities: [
      {
        id: 'act-cid2-1',
        type: 'quiz',
        prompt: 'De acordo com o Decreto nº 1.171/1994, a penalidade aplicável pela Comissão de Ética ao servidor infrator é exclusivamente:',
        options: ['Advertência verbal', 'Censura', 'Suspensão de até 30 dias', 'Demissão a bem do serviço público'],
        correctIndex: 1,
        feedback: 'Inciso XXII: a única pena aplicável pela Comissão de Ética é a CENSURA, com parecer assinado por todos os integrantes.',
      },
      {
        id: 'act-cid2-2',
        type: 'quiz',
        prompt: 'Segundo a Seção I (inciso X) do Decreto nº 1.171/1994, deixar qualquer pessoa à espera de solução em filas caracteriza:',
        options: [
          'Mera falha logística sem repercussão ética.',
          'Grave dano moral aos usuários dos serviços públicos.',
          'Crime de peculato culposo.',
          'Improbidade administrativa culposa.',
        ],
        correctIndex: 1,
        feedback: 'Inciso X: deixar pessoas à espera de solução em filas caracteriza atitude contra a ética, desumanidade e grave dano moral.',
      },
    ],
  },
  {
    id: 'guide-cid-3',
    subjectId: 'cidadania',
    topicId: 'cid-3',
    editalCode: 'CID 2.2',
    title: 'Regime Disciplinar da Lei nº 8.112/1990 e Jurisprudência dos Tribunais Superiores',
    subtitle: 'Item 2.2: arts. 116–142 (deveres, proibições, acumulação, responsabilidades, penalidades e prescrição) + SV 5 e Súmulas 591, 611, 635 e 650/STJ',
    readTimeMin: 15,
    tags: ['Lei 8.112/90', 'Disciplinar', 'Prescrição', 'Súmulas STJ/STF'],
    sections: [
      {
        heading: '1. Deveres (Art. 116), Proibições (Art. 117) e Acumulação (Arts. 118–120)',
        body: 'O regime disciplinar federal vincula cada proibição do art. 117 a uma penalidade específica nos arts. 129 a 132.',
        keyPoints: [
          'Advertência (por escrito — art. 129): art. 117, I–VIII e XIX (ausentar-se sem autorização, retirar documento sem anuência, recusar fé a documento público, opor resistência injustificada, manifestação de apreço/desapreço, recusar atualização cadastral) e inobservância de dever leve.',
          'Suspensão (até 90 dias — art. 130): reincidência de advertência; infrações que não tipifiquem demissão; recusa injustificada à inspeção médica (até 15 dias, cessando logo que cumprida). Pode ser convertida em multa de 50%/dia trabalhando.',
          'Demissão (art. 132): crime contra Adm. Pública, abandono (> 30 dias consecutivos), inassiduidade habitual (60 dias interpolados em 12 meses), improbidade, corrupção, revelação de segredo, lesão aos cofres, acumulação ilegal e incisos IX–XVI do art. 117 (ex.: valer-se do cargo, gerência/administração de empresa privada — permitido ser cotista/acionista!).',
          'Acumulação ilegal (art. 133 — rito sumário): notificação para optar em 10 dias (boa-fé = exoneração do outro cargo; má-fé = demissão!).',
        ],
      },
      {
        heading: '2. Responsabilidades (Arts. 121–126) e Penalidades/Prescrição (Arts. 127–142)',
        body: 'As instâncias civil, penal e administrativa são independentes e cumuláveis — salvo absolvição criminal específica.',
        keyPoints: [
          'Comunicabilidade (art. 126): absolvição criminal só afasta responsabilidade administrativa se negar a EXISTÊNCIA DO FATO ou a AUTORIA (falta de provas NÃO impede punição administrativa!).',
          'Cancelamento de registros (art. 131): Advertência após 3 anos de efetivo exercício sem nova infração; Suspensão após 5 anos (efeitos ex nunc, não retroagem).',
          'Prescrição (art. 142 — conta da data em que o fato se tornou CONHECIDO pela autoridade!): 5 anos (demissão/cassação/destituição), 2 anos (suspensão) e 180 dias (advertência). Se o fato também for crime, vale o prazo penal!',
          'Abertura de sindicância ou PAD interrompe a prescrição por até 140 dias (prazo legal do PAD: 60+60+20), voltando a correr por inteiro depois (Súmula 635/STJ).',
        ],
      },
      {
        heading: '3. Súmulas e Jurisprudência Dominante (STF e STJ) — Foco Edital!',
        body: 'O preâmbulo do edital determina expressamente o estudo das súmulas vinculantes, não vinculantes e jurisprudência dominante dos Tribunais Superiores:',
        keyPoints: [
          'Súmula Vinculante 5 (STF): a falta de defesa técnica por advogado no PAD NÃO ofende a Constituição.',
          'Súmula 591 (STJ): é permitida a "prova emprestada" no PAD, desde que autorizada pelo juízo criminal e respeitados contraditório e ampla defesa.',
          'Súmula 611 (STJ): admite-se instauração de PAD com base em denúncia anônima, desde que devidamente motivada e precedida de investigação preliminar (sindicância investigativa).',
          'Súmula 635 (STJ): os prazos prescricionais do art. 142 iniciam na data do conhecimento do fato pela autoridade competente, interrompem-se na instauração do PAD e voltam a correr por inteiro após 140 dias.',
          'Súmula 650 (STJ): a autoridade administrativa NÃO dispõe de discricionariedade para aplicar pena diversa da demissão quando caracterizadas as hipóteses do art. 132!',
          'ADI 2.975 (STF): declarou inconstitucional o parágrafo único do art. 137 que proibia retorno vitalício ao serviço público federal (vedação perpétua de novo cargo).',
        ],
        codeBlock: `RESUMO — PENALIDADES, CANCELAMENTO E PRESCRIÇÃO (LEI 8.112/90):
+---------------------------+----------------+----------------+----------------+
| Penalidade                | Teto / Efeito  | Cancelamento   | Prescrição     |
+---------------------------+----------------+----------------+----------------+
| Advertência (escrita)     | Registro       | 3 anos         | 180 dias       |
| Suspensão (ou multa 50%)  | Até 90 dias*   | 5 anos         | 2 anos         |
| Demissão / Cass. / Dest.  | Perda vínculo  | Não cancela    | 5 anos         |
+---------------------------+----------------+----------------+----------------+
*Sindicância punitiva aplica no máximo advertência ou suspensão até 30 dias!`,
      },
    ],
    glossary: [
      { term: 'Abandono de Cargo', definition: 'Ausência intencional ao serviço por mais de 30 dias consecutivos (art. 138 — exige animus abandonandi).' },
      { term: 'Inassiduidade Habitual', definition: '60 dias de falta injustificada, interpolados, durante o período de 12 meses (art. 139).' },
      { term: 'Prova Emprestada', definition: 'Prova produzida em processo judicial trasladada ao PAD com autorização judicial e contraditório (Súmula 591/STJ).' },
      { term: 'Súmula Vinculante 5', definition: 'Define que advogado no PAD é facultativo; não há nulidade na sua ausência.' },
      { term: 'Interrupção da Prescrição', definition: 'Zera o prazo prescricional na abertura do PAD/sindicância; recomeça após 140 dias (Súmula 635/STJ).' },
    ],
    concreteExample: {
      title: 'Absolvição Criminal por Falta de Provas + Ausência de Advogado',
      scenario: 'Um servidor foi absolvido no processo penal "por falta de provas" e responde a PAD sem advogado constituído.',
      resolution: '1) A absolvição por insuficiência de provas NÃO impede demissão na esfera administrativa (art. 126). 2) A ausência de advogado NÃO anula o PAD (Súmula Vinculante 5/STF).',
    },
    fgvTrap: 'Súmula 650/STJ: comprovada falta grave de demissão do art. 132 (ex.: improbidade ou corrupção), a autoridade NÃO pode "amenizar" aplicando suspensão por discricionariedade!',
    activities: [
      {
        id: 'act-cid3-1',
        type: 'quiz',
        prompt: 'Segundo a Súmula 611 do STJ, é lícita a instauração de PAD com base em denúncia anônima?',
        options: [
          'Não, denúncia anônima é vedada em qualquer hipótese.',
          'Sim, imediatamente, sem qualquer apuração prévia.',
          'Sim, desde que devidamente motivada e com amparo em investigação ou sindicância preliminar.',
          'Apenas se ratificada pelo STF.',
        ],
        correctIndex: 2,
        feedback: 'Súmula 611/STJ: admite-se instauração de PAD fundada em denúncia anônima desde que motivada e amparada em investigação preliminar.',
      },
      {
        id: 'act-cid3-2',
        type: 'quiz',
        prompt: 'A ação disciplinar para punir falta passível de suspensão (não criminosa) prescreve em:',
        options: [
          '180 dias contados da ocorrência do fato.',
          '2 anos contados da data em que o fato se tornou conhecido.',
          '5 anos contados da posse do servidor.',
          '4 anos contados da aposentadoria.',
        ],
        correctIndex: 1,
        feedback: 'Art. 142, II e § 1º: suspensão prescreve em 2 anos a contar da data em que o fato se tornou conhecido pela autoridade.',
      },
    ],
  },
  {
    id: 'guide-cid-4',
    subjectId: 'cidadania',
    topicId: 'cid-4',
    editalCode: 'CID 2.3',
    title: 'Lei de Improbidade Administrativa (Lei nº 8.429/1992 c/ Lei nº 14.230/2021 e STF)',
    subtitle: 'Item 2.3: disposições gerais, dolo específico, arts. 9º, 10 e 11, quadro de sanções, prescrição, ANPC e Temas 897 e 1.199/STF',
    readTimeMin: 14,
    tags: ['Lei 8.429/92', 'Lei 14.230/21', 'Dolo', 'Temas STF'],
    sections: [
      {
        heading: '1. Disposições Gerais Pós-Reforma de 2021 (Lei nº 14.230/2021)',
        body: 'A reforma de 2021 alterou profundamente a LIA — é tema obrigatório em provas da FGV, incluindo o entendimento firmado pelo STF:',
        keyPoints: [
          'Dolo específico obrigatório (art. 1º, §§ 1º e 2º): extinta a modalidade culposa! Exige-se vontade livre e consciente de alcançar o resultado ilícito (mera voluntariedade ou divergência interpretativa não configuram improbidade — § 8º).',
          'Sujeitos ativos: agentes públicos (mesmo transitórios/sem remuneração) e particulares que induzam ou concorram dolosamente com o agente público (art. 3º — particular sozinho não pratica improbidade!).',
          'Os sócios/cotistas/diretores não respondem apenas por integrarem a empresa, salvo comprovada participação e benefícios diretos.',
          'Natureza jurídica da ação de improbidade: ação cível sancionatória especial (independente das esferas penal e administrativa).',
        ],
      },
      {
        heading: '2. Espécies de Atos de Improbidade (Arts. 9º, 10 e 11) e Sanções (Art. 12)',
        body: 'Memorize o caráter exemplificativo/taxativo de cada artigo e as diferenças exatas das sanções após 2021:',
        keyPoints: [
          'Art. 9º — Enriquecimento Ilícito (rol EXEMPLIFICATIVO): perda dos bens/valores acrescidos, perda da função pública (em regra só do vínculo da época, salvo excepcionalidade), suspensão dos direitos políticos até 14 anos, multa = valor do acréscimo, proibição de contratar/receber benefícios até 14 anos.',
          'Art. 10 — Prejuízo ao Erário (rol EXEMPLIFICATIVO): perda dos bens + ressarcimento integral do dano efetivo, perda da função, suspensão política até 12 anos, multa = valor do dano, proibição de contratar até 12 anos.',
          'Art. 11 — Atentado contra os Princípios (rol TAXATIVO!): NÃO prevê suspensão de direitos políticos NEM perda da função pública! Multa civil até 24× a remuneração do agente e proibição de contratar até 4 anos.',
          'As multas dos arts. 9º, 10 e 11 podem ser aumentadas até o DOBRO se o juiz considerar ineficaz diante da capacidade econômica do réu.',
        ],
      },
      {
        heading: '3. Prescrição, ANPC e Jurisprudência Dominante do STF',
        body: 'Acompanhe as decisões vinculantes e de repercussão geral do STF sobre a Lei de Improbidade:',
        keyPoints: [
          'Prescrição (art. 23): prazo único de 8 anos contados da OCORRÊNCIA DO FATO (ou da cessação nas infrações permanentes). Interrompida (ex.: ajuizamento), corre pela METADE (4 anos — prescrição intercorrente!).',
          'ANPC (Acordo de Não Persecução Civil — art. 17-B): exige integral ressarcimento do dano e reversão da vantagem indevida; possível inclusive antes ou durante a ação.',
          'Tema 897 (STF): são IMPRESCRITÍVEIS as ações de ressarcimento ao erário fundadas na prática de ato DOLOSO tipificado na Lei de Improbidade Administrativa!',
          'Tema 1.199 (STF): a revogação da improbidade culposa NÃO retroage para desconstituir coisa julgada (aplica-se a processos em curso sem sentença definitiva); o novo prazo prescricional de 8 anos NÃO retroage para fatos anteriores à Lei 14.230/21.',
          'ADI 7.042/7.043 (STF): legitimidade ATIVA concorrente entre Ministério Público e Pessoa Jurídica lesada (União/Estado/Município/Autarquia) para propor ação de improbidade e celebrar ANPC.',
        ],
        codeBlock: `QUADRO COMPARATIVO COMPLETO — LIA (ART. 12 PÓS-LEI 14.230/2021):
+----------------------+------------------+--------------+--------------+--------------+
| Espécie              | Rol              | Susp. Polít. | Perda Função | Proib. Contr.|
+----------------------+------------------+--------------+--------------+--------------+
| Art. 9º (Enriq. Il.) | Exemplificativo  | Até 14 anos  | Sim          | Até 14 anos  |
| Art. 10 (Erário)     | Exemplificativo  | Até 12 anos  | Sim          | Até 12 anos  |
| Art. 11 (Princípios) | TAXATIVO!        | NÃO TEM!     | NÃO TEM!     | Até 4 anos   |
+----------------------+------------------+--------------+--------------+--------------+
Prescrição sanções: 8 anos (fato) | Intercorrente: 4 anos | Ressarc. doloso: Imprescritível!`,
      },
    ],
    glossary: [
      { term: 'Dolo Específico', definition: 'Vontade livre e consciente dirigida a produzir o resultado ilícito previsto na LIA.' },
      { term: 'ANPC', definition: 'Acordo de Não Persecução Civil que possibilita solução consensual mediante ressarcimento integral do dano.' },
      { term: 'Tema 897/STF', definition: 'Tese de repercussão geral que mantém imprescritível o ressarcimento ao erário por ato doloso de improbidade.' },
      { term: 'Tema 1.199/STF', definition: 'Define as regras de irretroatividade da Lei 14.230/21 sobre coisa julgada e sobre o novo regime prescricional.' },
      { term: 'Rol Taxativo', definition: 'Lista fechada do art. 11: só configura atentado a princípios a conduta ali expressamente tipificada.' },
    ],
    concreteExample: {
      title: 'Prescrição de Sanção vs. Ressarcimento Doloso',
      scenario: 'Um gestor desviou dolosamente R$ 500 mil em 2016 (fato descoberto em 2026 — 10 anos depois).',
      resolution: 'As sanções punitivas da LIA (multa, perda de função, suspensão política) prescrevem em 8 anos (Tema 1.199/STF mantém regime próprio para fatos anteriores). Porém, o pedido de RESSARCIMENTO AO ERÁRIO por ato doloso de improbidade é IMPRESCRITÍVEL (Tema 897/STF)!',
    },
    fgvTrap: 'No art. 11 (violação a princípios), o rol é TAXATIVO e não existe suspensão de direitos políticos nem perda da função pública! E lembre: pela ADI 7.042/STF, a pessoa jurídica lesada TAMBÉM tem legitimidade ativa (não é exclusiva do MP).',
    activities: [
      {
        id: 'act-cid4-1',
        type: 'quiz',
        prompt: 'Conforme o Tema 897 do STF e a Lei nº 8.429/1992 atualizada, sobre o ressarcimento ao erário decorrente de ato de improbidade administrativa:',
        options: [
          'Prescreve em 4 anos mesmo em casos de dolo.',
          'É imprescritível quando fundado na prática de ato doloso tipificado na LIA.',
          'É imprescritível inclusive para danos meramente culposos.',
          'Foi integralmente revogado pela Lei 14.230/2021.',
        ],
        correctIndex: 1,
        feedback: 'Tema 897/STF: apenas ações de ressarcimento ao erário fundadas em ato DOLOSO tipificado na LIA são imprescritíveis.',
      },
      {
        id: 'act-cid4-2',
        type: 'quiz',
        prompt: 'Segundo a ADI 7.042/STF e a Lei nº 8.429/1992, quem possui legitimidade ativa para propor ação de improbidade administrativa?',
        options: [
          'Exclusivamente o Ministério Público.',
          'Qualquer cidadão mediante ação popular.',
          'O Ministério Público e a pessoa jurídica interessada (concorrentemente).',
          'Apenas o Tribunal de Contas da União.',
        ],
        correctIndex: 2,
        feedback: 'Nas ADIs 7.042 e 7.043, o STF restabeleceu a legitimidade ativa concorrente e disjuntiva do MP e da pessoa jurídica lesada.',
      },
    ],
  },
];
