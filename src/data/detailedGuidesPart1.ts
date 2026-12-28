import { StudyArticle } from '../types';

/**
 * MÓDULO I — CONHECIMENTOS GERAIS (19 Capítulos Completos — 100% dos tópicos do Edital nº 02/2026)
 * Linguagem descomplicada, glossário de cada termo, exemplos concretos (especialmente Informática e Legislação)
 * e atividades interativas pós-leitura.
 */
export const GENERAL_DETAILED_GUIDES: StudyArticle[] = [
  // ===================== LÍNGUA PORTUGUESA (5 BLOCOS) =====================
  {
    id: 'guide-pt-1',
    subjectId: 'portugues',
    topicId: 'pt-1',
    editalCode: 'PT 1–2',
    title: 'Compreensão, Interpretação e Tipos/Gêneros Textuais',
    subtitle: 'Como ler exatamente o que a FGV pede sem cair em extrapolação ou redução',
    readTimeMin: 10,
    tags: ['Compreensão', 'Interpretação', 'Tipologia', 'FGV'],
    sections: [
      {
        heading: '1. Compreensão vs. Interpretação em português claro',
        body: 'Na FGV, compreender significa localizar informação que está ESCRITA no texto (ainda que com sinônimos). Interpretar significa deduzir uma conclusão logicamente autorizada pelo texto (ler nas entrelinhas sem inventar fatos).',
        keyPoints: [
          'Extrapolação (erro fatal): trazer conhecimento externo verdadeiro no mundo real, mas ausente ou contradito pelo texto.',
          'Redução (erro fatal): transformar uma parte em todo ("alguns servidores" → "todos os servidores").',
          'Pressuposto: informação implícita marcada por palavras-gatilho ("O BCB voltou a reduzir os juros" pressupõe que já havia reduzido antes).',
          'Subentendido: sugestão contextual não garantida gramaticalmente — o emissor pode até negar depois.',
        ],
      },
      {
        heading: '2. Tipos Textuais (5 fixos) vs. Gêneros Textuais (infinitos)',
        body: 'Tipo textual refere-se à estrutura predominante (são apenas 5). Gênero textual refere-se à função social concreta (ofício, notícia, editorial, relatório, parecer, edital).',
        keyPoints: [
          'Narrativo: sucessão de fatos no tempo com personagens e enredo (verbos de ação no pretérito).',
          'Descritivo: retrato estático de objetos, pessoas ou cenários (adjetivos, verbos de estado).',
          'Dissertativo-Expositivo: explica ou informa um tema com neutralidade (ex.: verbete, manual técnico).',
          'Dissertativo-Argumentativo: defende uma tese com argumentos para persuadir (ex.: editorial, redação do BCB).',
          'Injuntivo (Instrucional): orienta ações com verbos no imperativo/infinitivo (ex.: manual, edital, receita).',
        ],
      },
    ],
    glossary: [
      { term: 'Paráfrase', definition: 'Reescrita de um trecho com outras palavras mantendo exatamente o sentido original.', example: '"É proibido fumar" = "Não se permite fumar".' },
      { term: 'Pressuposto', definition: 'Ideia implícita inevitável indicada por marcadores linguísticos (ainda, já, deixar de, voltar a).', example: '"Ele parou de atrasar" pressupõe que antes ele atrasava.' },
      { term: 'Inferência', definition: 'Dedução lógica extraída da combinação de pistas presentes no texto.' },
      { term: 'Tipo Injuntivo', definition: 'Estrutura textual voltada a instruir, ordenar ou orientar procedimentos passo a passo.' },
    ],
    concreteExample: {
      title: 'Exemplo Concreto FGV',
      scenario: 'Texto: "A adoção de inteligência artificial tende a reduzir o tempo de análise em setores administrativos, mas não dispensa a revisão humana." Alternativa A: "A IA elimina a revisão humana." Alternativa B: "A IA pode agilizar tarefas mantendo a necessidade de supervisão humana."',
      resolution: 'A alternativa B é paráfrase fiel ("tende a reduzir" = "pode agilizar"; "não dispensa" = "mantém a necessidade"). A alternativa A comete contradição direta.',
    },
    fgvTrap: 'Desconfie sempre de palavras absolutas nas alternativas da FGV ("sempre", "nunca", "exclusivamente", "todos") quando o texto usou termos moderados ("geralmente", "tende a", "parte").',
    activities: [
      {
        id: 'act-pt1-1',
        type: 'quiz',
        prompt: 'A frase "O departamento voltou a publicar relatórios mensais de transparência" traz qual pressuposto obrigatório?',
        options: [
          'O departamento nunca havia publicado relatórios antes.',
          'O departamento já publicou relatórios anteriormente, interrompeu e retomou agora.',
          'Os relatórios são obrigatórios por lei estadual.',
          'Todos os órgãos federais publicam relatórios diários.',
        ],
        correctIndex: 1,
        feedback: 'O verbo "voltar a" é marcador clássico de pressuposto: implica que a ação acontecia antes, cessou por um período e foi retomada.',
      },
      {
        id: 'act-pt1-2',
        type: 'caso_pratico',
        prompt: 'Um manual interno do BCB contendo "1. Bloqueie a tela ao sair; 2. Não compartilhe senhas; 3. Reporte e-mails suspeitos" pertence predominantemente ao tipo textual:',
        options: ['Narrativo', 'Descritivo', 'Injuntivo', 'Poético'],
        correctIndex: 2,
        feedback: 'O texto orienta comportamentos com verbos no imperativo ("Bloqueie", "Não compartilhe", "Reporte"), caracterizando o tipo injuntivo/instrucional.',
      },
    ],
  },
  {
    id: 'guide-pt-2',
    subjectId: 'portugues',
    topicId: 'pt-2',
    editalCode: 'PT 3–4',
    title: 'Ortografia Oficial, Coesão Textual e Tempos Verbais',
    subtitle: 'Referenciação anafórica/catafórica, conectores, tempos verbais e parônimos',
    readTimeMin: 10,
    tags: ['Coesão', 'Anáfora', 'Ortografia', 'Verbos'],
    sections: [
      {
        heading: '1. Mecanismos de Coesão Textual',
        body: 'Coesão é a "costura" gramatical que liga frases e parágrafos sem repetições cansativas. Pode ser referencial (pronomes/sinônimos retomando termos) ou sequencial (conectores fazendo o texto avançar).',
        keyPoints: [
          'Anáfora: retoma termo JÁ citado ("O relatório ficou pronto; ele será publicado hoje" — "ele" é anafórico).',
          'Catáfora: anuncia termo que AINDA vai aparecer ("A norma exige isto: transparência e ética").',
          'Elipse: omissão de termo facilmente subentendido pelo contexto ("Analisamos o contrato e [nós] aprovamos a cláusula").',
          'Uso de Este x Esse: na norma culta rigorosa da FGV, "esse/isso" retoma o que já foi dito (anáfora) e "este/isto" anuncia o que será dito (catáfora) ou retoma o último elemento de uma dupla.',
        ],
      },
      {
        heading: '2. Tempos e Modos Verbais + Ortografia Essencial',
        body: 'O modo Indicativo expressa certeza; o Subjuntivo expressa hipótese/dúvida/concessão; o Imperativo expressa ordem ou pedido.',
        keyPoints: [
          'Pretérito Perfeito (fato pontual concluído: "aprovou") vs. Pretérito Imperfeito (fato contínuo/habitual no passado: "aprovava").',
          'Pretérito Mais-que-Perfeito (passado anterior a outro passado: "Quando o edital saiu, Ana já estudara / tinha estudado").',
          'Futuro do Pretérito ("faria", "seria"): expressa condição, hipótese ou polidez.',
          'Parônimos campeões: retificar (corrigir) x ratificar (confirmar); iminente (próximo) x eminente (ilustre); mandado (ordem judicial) x mandato (período); cessão (ceder) x sessão (reunião) x seção (setor).',
        ],
      },
    ],
    glossary: [
      { term: 'Anáfora', definition: 'Retomada de um elemento já mencionado anteriormente no texto.', example: '"O servidor chegou; ele trouxe os autos."' },
      { term: 'Catáfora', definition: 'Antecipação de um termo que aparecerá logo adiante.', example: '"Só quero isto: sua aprovação."' },
      { term: 'Hiperônimo / Hipônimo', definition: 'Termo mais abrangente (veículo) usado para retomar termo específico (automóvel) evitando repetição.' },
    ],
    concreteExample: {
      title: 'Coesão na Prática',
      scenario: '"A LRF e a Lei 14.133 são centrais na prova: esta trata de licitações; aquela, de responsabilidade fiscal."',
      resolution: '"Esta" retoma o termo mais próximo (Lei 14.133); "aquela" retoma o termo mais distante (LRF). A vírgula após "aquela" marca a elipse (zeugma) do verbo "trata".',
    },
    fgvTrap: 'A FGV adora perguntar "a que termo o pronome relativo QUE ou O QUAL se refere". Sempre substitua o pronome pelo antecedente para testar se faz sentido gramatical e lógico.',
    activities: [
      {
        id: 'act-pt2-1',
        type: 'quiz',
        prompt: 'Na frase "Os auditores analisaram duas leis: a 8.112 e a 14.133. Esta regula licitações; aquela, os servidores", o pronome "aquela" refere-se a:',
        options: ['Lei 14.133', 'Lei 8.112', 'Os auditores', 'Licitações'],
        correctIndex: 1,
        feedback: '"Esta" retoma o elemento mais próximo (14.133) e "aquela" retoma o elemento mais distante (8.112).',
      },
      {
        id: 'act-pt2-2',
        type: 'quiz',
        prompt: 'Qual frase emprega corretamente os parônimos oficiais?',
        options: [
          'O setor pediu a sessão definitiva do imóvel.',
          'Foi necessário retificar o edital para corrigir a data equivocada.',
          'O perigo eminente levou à evacuação do prédio.',
          'O juiz concedeu mandato de segurança.',
        ],
        correctIndex: 1,
        feedback: 'Retificar = corrigir/emendar. As demais confundem cessão/sessão, iminente/eminente e mandado/mandato.',
      },
    ],
  },
  {
    id: 'guide-pt-3',
    subjectId: 'portugues',
    topicId: 'pt-3',
    editalCode: 'PT 5.1–5.4',
    title: 'Morfossintaxe: Classes de Palavras, Orações e Pontuação',
    subtitle: 'Como distinguir funções das palavras, coordenação, subordinação e o uso exato da vírgula',
    readTimeMin: 11,
    tags: ['Morfossintaxe', 'Vírgula', 'Subordinação', 'Classes'],
    sections: [
      {
        heading: '1. Classes de Palavras e Valores Contextuais',
        body: 'A FGV raramente pede classificação decorada isolada; ela testa como a MESMA palavra muda de classe conforme a frase (ex.: "bastante" advérbio invariável vs. "bastantes" pronome indefinido variável; "que" conjunção integrante vs. pronome relativo).',
        keyPoints: [
          'Truque do QUE: se der para trocar por "o qual / a qual" = Pronome Relativo (introduz oração adjetiva). Se der para trocar toda a oração por "ISSO" = Conjunção Integrante (introduz oração substantiva).',
          'Advérbio modifica verbo, adjetivo ou outro advérbio e é INVARIÁVEL ("Elas estão meio cansadas").',
          'Adjetivo caracteriza substantivo e varia em gênero/número ("Comprei meia dúzia").',
        ],
      },
      {
        heading: '2. Pontuação (As 3 Regras de Ouro da Vírgula)',
        body: 'A ordem direta da frase em português é: Sujeito + Verbo + Complementos + Adjunto Adverbial. Na ordem direta, NÃO se usa vírgula separando sujeito do verbo nem verbo do objeto!',
        keyPoints: [
          'PROIBIDO: separar sujeito do verbo ("O servidor aprovado, tomou posse" → ERRADO!) ou verbo do complemento.',
          'OBRIGATÓRIO: isolar aposto explicativo, vocativo, adjunto adverbial deslocado longo (≥ 3 palavras) e orações subordinadas adverbiais antepostas ("Quando o edital saiu, todos começaram a revisar").',
          'MUDANÇA DE SENTIDO: oração adjetiva COM vírgula (explicativa = todos) vs. SEM vírgula (restritiva = apenas uma parte).',
        ],
      },
    ],
    glossary: [
      { term: 'Aposto Explicativo', definition: 'Termo entre vírgulas que explica ou esclarece um substantivo anterior.', example: '"O BCB, autarquia especial federal, publicou o edital."' },
      { term: 'Conjunção Integrante', definition: '"Que" ou "se" que introduz oração substantiva (substituível por "isso").', example: '"Espero [que você passe]" = "Espero isso".' },
      { term: 'Adjunto Adverbial Deslocado', definition: 'Expressão de tempo/lugar/modo movida para o início ou meio da frase; exige vírgula se longa.' },
    ],
    concreteExample: {
      title: 'Teste do QUE na FGV',
      scenario: 'Frase 1: "O edital [que foi publicado] tem 50 vagas." Frase 2: "O órgão informou [que o edital saiu]."',
      resolution: 'Na Frase 1, "que" = "o qual" (Pronome Relativo → oração adjetiva restritiva). Na Frase 2, "[que o edital saiu]" = "ISSO" (Conjunção Integrante → oração substantiva objetiva direta).',
    },
    fgvTrap: 'Cuidado com sujeitos muito longos! Mesmo que o sujeito tenha 12 palavras ("Todos os candidatos inscritos para o cargo de Técnico do Banco Central"), JAMAIS coloque vírgula antes do verbo.',
    activities: [
      {
        id: 'act-pt3-1',
        type: 'quiz',
        prompt: 'Em "A comissão garantiu que o resultado será divulgado amanhã", a palavra "que" classifica-se como:',
        options: ['Pronome relativo', 'Conjunção integrante', 'Preposição acidental', 'Advérbio de intensidade'],
        correctIndex: 1,
        feedback: 'Substituindo a oração por "isso": "A comissão garantiu ISSO". Logo, trata-se de Conjunção Integrante.',
      },
      {
        id: 'act-pt3-2',
        type: 'quiz',
        prompt: 'Qual frase apresenta pontuação inteiramente correta?',
        options: [
          'Os candidatos aprovados na prova objetiva, farão a sindicância.',
          'Em razão do novo edital, o departamento atualizou os procedimentos.',
          'A banca divulgou, o gabarito preliminar ontem.',
          'O técnico entregou ao chefe, o relatório anual.',
        ],
        correctIndex: 1,
        feedback: 'Em B, a vírgula isola corretamente o adjunto adverbial causal deslocado no início do período. As demais separam indevidamente sujeito/verbo ou verbo/objeto.',
      },
    ],
  },
  {
    id: 'guide-pt-4',
    subjectId: 'portugues',
    topicId: 'pt-4',
    editalCode: 'PT 5.5–5.8',
    title: 'Concordância, Regência, Crase e Colocação Pronominal',
    subtitle: 'O quarteto gramatical que decide questões de nível difícil na FGV',
    readTimeMin: 12,
    tags: ['Crase', 'Regência', 'Concordância', 'Próclise'],
    sections: [
      {
        heading: '1. Concordância Verbal e Nominal Sem Mistério',
        body: 'O verbo concorda com o núcleo do sujeito. Os 4 casos que mais caem na FGV são verbos impessoais, partícula "se", porcentagens e expressões partitivas.',
        keyPoints: [
          'Haver (existir/tempo) e Fazer (tempo/clima): IMPESSOAIS → sempre 3ª pessoa do singular ("Houve recursos", "Deve haver vagas", "Faz dois anos").',
          'Existir/Ocorrer/Acontecer: PESSOAIS → concordam normalmente ("Devem existir vagas").',
          'Partícula SE + VTD = Voz Passiva Sintética → verbo concorda com o sujeito ("Publicaram-se os editais"). SE + VTI/VI = Índice de Indeterminação → 3ª p. singular ("Precisa-se de técnicos", "Trata-se de normas").',
          'Porcentagem: concorda com o número ou com o especificador ("25% da turma passou/passaram"; com artigo antes, concorda com o número: "Os 25% da turma passaram").',
        ],
      },
      {
        heading: '2. Regência, Crase e Colocação Pronominal',
        body: 'Crase é a fusão da preposição "a" (pedida pelo termo anterior) + artigo "a(s)" (ou "a" de aquele/aquela/aquilo). Truque infalível: troque a palavra feminina por uma masculina equivalente — se virar "ao", há crase!',
        keyPoints: [
          'Regências clássicas: assistir (ver = a; ajudar = sem prep.); visar (objetivar = a; rubricar = sem prep.); implicar (acarretar = sem prep.); preferir (algo A outra coisa — nunca "do que"); obedecer/desobedecer (sempre A); esquecer-se/lembrar-se (com pronome = DE; sem pronome = sem DE).',
          'Crase PROIBIDA: antes de verbo, palavra masculina, palavras repetidas ("face a face"), pronomes pessoais/indefinidos e "a" singular antes de plural ("a pessoas").',
          'Próclise obrigatória com atrativos: negação (não, nunca), advérbio sem vírgula, relativo (que, onde), indefinido (tudo, ninguém) e subordinativa (embora, quando, se). Jamais inicie frase com pronome átono ("Me dê" → "Dê-me").',
        ],
      },
    ],
    glossary: [
      { term: 'Crase', definition: 'Contração da preposição "a" com o artigo feminino "a(s)" ou com o "a" inicial de aquele(s)/aquela(s)/aquilo.' },
      { term: 'Próclise / Mesóclise / Ênclise', definition: 'Posição do pronome átono: antes do verbo (próclise), no meio do futuro (mesóclise: "dir-se-á") ou depois do verbo (ênclise).' },
      { term: 'Voz Passiva Sintética', definition: 'Construção com VTD + "se" apassivador, em que o verbo concorda com o sujeito paciente.' },
    ],
    concreteExample: {
      title: 'Aplicando o Truque do Masculino na Crase',
      scenario: '"A auditoria procedeu à revisão das contas."',
      resolution: 'Troque "revisão" por "exame": "A auditoria procedeu AO exame das contas." Virou "ao" ⇒ crase obrigatória ("à revisão")!',
    },
    fgvTrap: 'Cuidado com "a" no singular antes de palavra feminina no plural ("referiu-se a normas internas"): NÃO leva crase, pois há apenas preposição sem artigo!',
    activities: [
      {
        id: 'act-pt4-1',
        type: 'quiz',
        prompt: 'Qual frase aplica corretamente concordância e colocação pronominal?',
        options: [
          'Não aplicaram-se as penalidades ontem.',
          'Deve haver mecanismos claros de controle.',
          'Houveram duas retificações no edital.',
          'Tratam-se de regras essenciais de ética.',
        ],
        correctIndex: 1,
        feedback: '"Haver" existencial é impessoal e transmite a impessoalidade ao auxiliar: "Deve haver". Em A, "Não" atrai próclise ("Não se aplicaram"); em C, "Houve"; em D, "Trata-se de".',
      },
      {
        id: 'act-pt4-2',
        type: 'quiz',
        prompt: 'Em qual alternativa o sinal indicativo de crase está CORRETO?',
        options: [
          'O prazo começa à partir de segunda.',
          'Encaminhou o ofício à Vossa Senhoria.',
          'O curso visa à capacitação dos novos técnicos.',
          'Os candidatos responderam à questões inéditas.',
        ],
        correctIndex: 2,
        feedback: '"Visar" (almejar) pede preposição "a" + artigo "a" de "capacitação" = "à capacitação" (teste: "visa AO treinamento").',
      },
    ],
  },
  {
    id: 'guide-pt-5',
    subjectId: 'portugues',
    topicId: 'pt-5',
    editalCode: 'PT 6',
    title: 'Reescrita de Frases, Conectivos e Níveis de Formalidade',
    subtitle: 'Como resolver a questão mais tradicional da banca FGV passo a passo',
    readTimeMin: 9,
    tags: ['Reescrita', 'Conectivos', 'Semântica', 'Formalidade'],
    sections: [
      {
        heading: '1. Os 3 Pilares da Reescrita FGV',
        body: 'Quando a FGV pede para reescrever uma frase, a alternativa correta precisa passar em 3 filtros simultâneos: (1) Correção gramatical intacta, (2) Mesmo sentido lógico (sem trocar causa por concessão ou consequência) e (3) Adequação ao nível de formalidade.',
        keyPoints: [
          'Causa (porquanto, visto que, já que, uma vez que, como): indica o MOTIVO.',
          'Consequência (tão... que, de modo que, de sorte que): indica o EFEITO.',
          'Concessão (embora, conquanto, ainda que, posto que, malgrado): indica OBSTÁCULO que não impede o fato.',
          'Adversidade (mas, porém, contudo, todavia, entretanto, no entanto): oposição em orações coordenadas.',
          'Conclusão (portanto, logo, por conseguinte, destarte, assim): fechamento lógico.',
        ],
      },
      {
        heading: '2. Redução e Desenvolvimento de Orações + Nominalização',
        body: 'A FGV frequentemente transforma orações em substantivos (nominalização) ou troca voz ativa por voz passiva. Ex.: "Quando publicaram o edital" → "Por ocasião da publicação do edital".',
        keyPoints: [
          'Ao passar da Voz Ativa para a Passiva Analítica, o objeto direto vira sujeito e o verbo ganha auxiliar "ser" no mesmo tempo verbal ("A banca elaborou a prova" → "A prova foi elaborada pela banca").',
          'Evite redundâncias/pleonasmos viciosos ("elo de ligação", "há anos atrás", "encarar de frente").',
        ],
      },
    ],
    glossary: [
      { term: 'Nominalização', definition: 'Transformação de um verbo/oração em substantivo abstrato para tornar o texto mais conciso e formal.', example: '"Analisar os dados" → "A análise dos dados".' },
      { term: 'Concessão vs. Adversidade', definition: 'Ambas expressam contraste, mas concessivas subordinam-se com subjuntivo ("embora") e adversativas coordenam-se com indicativo ("porém").' },
    ],
    concreteExample: {
      title: 'Transformação de Oração Concessiva',
      scenario: 'Original: "Embora houvesse restrição orçamentária, o BCB modernizou o sistema."',
      resolution: 'Equivalente com adversativa: "Houve restrição orçamentária, todavia o BCB modernizou o sistema." Equivalente com preposição: "Apesar da restrição orçamentária, o BCB modernizou o sistema."',
    },
    fgvTrap: '"Posto que" na norma culta tradicional (adotada pela FGV!) é CONCESSIVO (= "embora"), e NÃO causal!',
    activities: [
      {
        id: 'act-pt5-1',
        type: 'quiz',
        prompt: 'Assinale a alternativa que mantém exatamente o sentido de "Porquanto o servidor não cumpriu o prazo, o pedido foi arquivado":',
        options: [
          'Embora o servidor não tenha cumprido o prazo, o pedido foi arquivado.',
          'Visto que o servidor não cumpriu o prazo, o pedido foi arquivado.',
          'O servidor não cumpriu o prazo, contudo o pedido foi arquivado.',
          'Caso o servidor não cumpra o prazo, o pedido será arquivado.',
        ],
        correctIndex: 1,
        feedback: '"Porquanto" tem valor causal/explicativo, sendo perfeitamente substituído por "visto que".',
      },
    ],
  },

  // ===================== RACIOCÍNIO LÓGICO MATEMÁTICO (5 BLOCOS) =====================
  {
    id: 'guide-rlm-1',
    subjectId: 'rlm',
    topicId: 'rlm-1',
    editalCode: 'RLM 1–2',
    title: 'Lógica Proposicional, Equivalências, De Morgan e Quantificadores',
    subtitle: 'Domine tabelas-verdade, "Vera Fischer", contrapositiva, "Mané" e negações sem errar',
    readTimeMin: 12,
    tags: ['Tabela-Verdade', 'De Morgan', 'Condicional', 'Quantificadores'],
    sections: [
      {
        heading: '1. Os 5 Conectivos e Suas Regras de Ouro',
        body: 'Uma proposição é toda frase declarativa com verbo que pode ser julgada como Verdadeira (V) ou Falsa (F). Perguntas, exclamações e ordens NÃO são proposições.',
        keyPoints: [
          'Conjunção (P ∧ Q — "e"): só é V se AMBAS forem V.',
          'Disjunção Inclusiva (P ∨ Q — "ou"): só é F se AMBAS forem F.',
          'Disjunção Exclusiva (P ⊻ Q — "ou... ou"): é V quando têm valores DIFERENTES (V/F ou F/V).',
          'Condicional (P → Q — "Se P, então Q"): só é F na "Vera Fischer" (V → F = F).',
          'Bicondicional (P ↔ Q — "se e somente se"): é V quando têm valores IGUAIS (V/V ou F/F).',
        ],
      },
      {
        heading: '2. Equivalências, Negações e Quantificadores (Cai em Toda Prova)',
        body: 'Decore estes 4 quadros e você resolve 80% das questões de lógica da FGV em menos de 30 segundos:',
        codeBlock: `EQUIVALÊNCIAS DA CONDICIONAL (P → Q):
  1) Contrapositiva:   ~Q → ~P   (inverte e nega as duas)
  2) Disjuntiva:       ~P ∨ Q    ("Neymar": NEga a 1ª ou MAntém a 2ª)

NEGAÇÕES:
  ~(P ∧ Q)  ≡  ~P ∨ ~Q   (1ª Lei de De Morgan)
  ~(P ∨ Q)  ≡  ~P ∧ ~Q   (2ª Lei de De Morgan)
  ~(P → Q)  ≡   P ∧ ~Q   ("Mané": MAntém a 1ª E NEga a 2ª)

QUANTIFICADORES (Negação):
  ~(Todo A é B)        ≡  Algum A não é B  (Pelo menos um A não é B)
  ~(Nenhum A é B)      ≡  Algum A é B
  ~(Algum A é B)       ≡  Nenhum A é B`,
      },
    ],
    glossary: [
      { term: 'Tautologia', definition: 'Proposição composta cuja última coluna da tabela-verdade é SEMPRE Verdadeira (ex.: P ∨ ~P).' },
      { term: 'Contradição', definition: 'Proposição composta SEMPRE Falsa (ex.: P ∧ ~P).' },
      { term: 'Contingência', definition: 'Proposição composta que apresenta tanto valores V quanto F na tabela-verdade.' },
    ],
    concreteExample: {
      title: 'Aplicação Direta FGV',
      scenario: 'Negar: "Se o contrato foi assinado, então o empenho existe e a despesa foi liquidada."',
      resolution: 'Temos P → (Q ∧ R). Negação da condicional = P ∧ ~(Q ∧ R). Aplicando De Morgan = P ∧ (~Q ∨ ~R): "O contrato foi assinado E (o empenho não existe OU a despesa não foi liquidada)."',
    },
    fgvTrap: 'A negação de "Todo servidor é concursado" NUNCA é "Nenhum servidor é concursado"! Basta UM contraexemplo ("Algum servidor não é concursado").',
    activities: [
      {
        id: 'act-rlm1-1',
        type: 'quiz',
        prompt: 'Qual proposição é logicamente equivalente a "Se estudo diariamente, então sou aprovado"?',
        options: [
          'Se não estudo diariamente, então não sou aprovado.',
          'Se não sou aprovado, então não estudo diariamente.',
          'Estudo diariamente e não sou aprovado.',
          'Se sou aprovado, então estudo diariamente.',
        ],
        correctIndex: 1,
        feedback: 'Contrapositiva (~Q → ~P): inverte a ordem e nega ambas as proposições.',
      },
      {
        id: 'act-rlm1-2',
        type: 'quiz',
        prompt: 'Qual é a negação lógica de "Todo técnico do BCB conhece SQL"?',
        options: [
          'Nenhum técnico do BCB conhece SQL.',
          'Todo técnico do BCB desconhece SQL.',
          'Pelo menos um técnico do BCB não conhece SQL.',
          'Se é técnico do BCB, então não conhece SQL.',
        ],
        correctIndex: 2,
        feedback: 'Negação do quantificador universal "Todo A é B" é o existencial "Algum / Pelo menos um A não é B".',
      },
    ],
  },
  {
    id: 'guide-rlm-2',
    subjectId: 'rlm',
    topicId: 'rlm-2',
    editalCode: 'RLM 3–4',
    title: 'Argumentação Lógica, Diagramas, Sequências e Ciclos',
    subtitle: 'Validade de argumentos, silogismos, sequências e orientação espacial/temporal',
    readTimeMin: 9,
    tags: ['Argumentação', 'Diagramas', 'Sequências', 'Ciclos'],
    sections: [
      {
        heading: '1. Validade de Argumentos e Diagramas Lógicos',
        body: 'Um argumento é VÁLIDO quando a verdade das premissas obriga a conclusão a ser verdadeira (mesmo que as frases pareçam absurdas na vida real!).',
        keyPoints: [
          'Modus Ponens (VÁLIDO): P → Q e P é V ⇒ Q é V.',
          'Modus Tollens (VÁLIDO): P → Q e ~Q é V ⇒ ~P é V.',
          'Falácia da Afirmação do Consequente (INVÁLIDO): P → Q e Q é V NÃO garante P!',
          'Diagramas (Todo/Algum/Nenhum): desenhe círculos — "Todo A é B" coloca A dentro de B; "Algum A é B" exige interseção não vazia (pelo menos 1 elemento em comum).',
        ],
      },
      {
        heading: '2. Sequências, Padrões e Problemas de Ciclos',
        body: 'Questões temporais (dias da semana, letras repetidas) resolvem-se pelo RESTO da divisão pelo tamanho do ciclo.',
        keyPoints: [
          'Dias da semana: divida o número de dias por 7 e avance apenas o RESTO (ex.: 100 dias = 14 semanas + resto 2 → avance 2 dias!).',
          'Orientação espacial (Norte/Sul/Leste/Oeste): some deslocamentos no eixo horizontal (Leste − Oeste) e vertical (Norte − Sul) e aplique Pitágoras para distância direta.',
        ],
      },
    ],
    glossary: [
      { term: 'Premissa / Conclusão', definition: 'Premissas são as informações assumidas como verdadeiras; conclusão é o que se deduz delas.' },
      { term: 'Argumento Válido', definition: 'Estrutura lógica onde é impossível ter todas as premissas verdadeiras e conclusão falsa.' },
    ],
    concreteExample: {
      title: 'Exemplo de Ciclo de Dias',
      scenario: 'Uma norma entrou em vigor numa quarta-feira e prevê revisão após 50 dias corridos. Em que dia da semana cairá?',
      resolution: '50 ÷ 7 = 7 semanas e resto 1. Avançando 1 dia a partir de quarta-feira ⇒ quinta-feira!',
    },
    fgvTrap: 'Em diagramas lógicos, "Algum A é B" NÃO garante que "Algum A não é B" — em lógica formal, "algum" significa "pelo menos um" (podendo inclusive ser todos!).',
    activities: [
      {
        id: 'act-rlm2-1',
        type: 'quiz',
        prompt: 'Sabendo que "Todo analista é economista" e "Carlos não é economista", conclui-se validamente que:',
        options: [
          'Carlos é analista.',
          'Carlos não é analista.',
          'Algum analista não é economista.',
          'Todo economista é analista.',
        ],
        correctIndex: 1,
        feedback: 'Pelo Modus Tollens: se todo A está dentro de E, e Carlos está fora de E, então Carlos obrigatoriamente está fora de A.',
      },
    ],
  },
  {
    id: 'guide-rlm-3',
    subjectId: 'rlm',
    topicId: 'rlm-3',
    editalCode: 'RLM 5–6',
    title: 'Combinatória, Probabilidade, Conjuntos e Estatística Básica',
    subtitle: 'Contagem, arranjos, combinações, Diagrama de Venn, média, mediana, moda e dispersão',
    readTimeMin: 11,
    tags: ['Combinatória', 'Probabilidade', 'Venn', 'Estatística'],
    sections: [
      {
        heading: '1. Análise Combinatória e Probabilidade',
        body: 'Antes de aplicar fórmula, faça a pergunta decisiva: A ORDEM DOS ELEMENTOS IMPORTA?',
        keyPoints: [
          'Princípio Multiplicativo (PFC): eventos em etapas independentes ("e") → MULTIPLICA; opções mutuamente exclusivas ("ou") → SOMA.',
          'Permutação (todos os n elementos trocam de lugar): P(n) = n!. Com repetição: n! / (a!·b!).',
          'Arranjo (ordem IMPORTA — ex.: presidente e vice): A(n,p) = n! / (n − p)!.',
          'Combinação (ordem NÃO importa — ex.: comissão/equipe): C(n,p) = n! / [p!·(n − p)!].',
          'Probabilidade: P(A) = Casos Favoráveis / Casos Possíveis. Evento complementar: P(pelo menos 1) = 1 − P(nenhum).',
        ],
      },
      {
        heading: '2. Conjuntos (Venn) e Estatística Descritiva',
        body: 'Para dois conjuntos A e B: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Sempre comece preenchendo o Diagrama de Venn pela INTERSEÇÃO!',
        keyPoints: [
          'Média aritmética: soma dos valores dividida pela quantidade.',
          'Mediana: valor CENTRAL após ORDENAR os dados (se quantidade par, média dos 2 centrais). É resistente a valores extremos (outliers)!',
          'Moda: valor que aparece com MAIOR frequência.',
          'Dispersão (Variância e Desvio-Padrão): medem o quanto os dados se afastam da média. Se todos os dados são iguais, desvio-padrão = 0.',
        ],
      },
    ],
    glossary: [
      { term: 'Espaço Amostral (Ω)', definition: 'Conjunto de todos os resultados possíveis de um experimento aleatório.' },
      { term: 'Mediana', definition: 'Medida de tendência central que divide o rol ordenado exatamente ao meio (50% abaixo, 50% acima).' },
      { term: 'Desvio-Padrão', definition: 'Raiz quadrada da variância; expressa a dispersão na mesma unidade dos dados originais.' },
    ],
    concreteExample: {
      title: 'Mediana vs. Média com Outlier',
      scenario: 'Salários de 5 pessoas: R$ 2.000, R$ 2.000, R$ 3.000, R$ 3.000 e R$ 40.000.',
      resolution: 'Média = 50.000 / 5 = R$ 10.000 (distorcida pelo valor extremo). Mediana = R$ 3.000 (terceiro elemento ordenado — representa melhor o grupo). Moda = R$ 2.000 e R$ 3.000 (bimodal).',
    },
    fgvTrap: 'NUNCA calcule a mediana sem antes colocar os números em ordem crescente (rol)! A FGV sempre entrega os dados embaralhados.',
    activities: [
      {
        id: 'act-rlm3-1',
        type: 'quiz',
        prompt: 'De quantas formas podemos escolher 2 técnicos entre 6 disponíveis para compor uma dupla de auditoria sem distinção de funções?',
        options: ['12', '15', '30', '36'],
        correctIndex: 1,
        feedback: 'Como não há distinção de cargos, a ordem não importa ⇒ Combinação C(6,2) = (6 × 5) / 2 = 15.',
      },
    ],
  },
  {
    id: 'guide-rlm-4',
    subjectId: 'rlm',
    topicId: 'rlm-4',
    editalCode: 'RLM 7.1–7.3',
    title: 'Matemática Financeira: Juros, Taxas, Descontos e Séries',
    subtitle: 'Capitalização simples/composta, taxas equivalentes/efetivas, descontos e VP/VF',
    readTimeMin: 12,
    tags: ['Juros Compostos', 'Taxas', 'Descontos', 'VP/VF'],
    sections: [
      {
        heading: '1. Capitalização Simples vs. Composta e Tipos de Taxas',
        body: 'Nos juros simples, a taxa incide sempre sobre o capital inicial (crescimento linear). Nos juros compostos, incide sobre o montante do período anterior ("juros sobre juros", crescimento exponencial).',
        codeBlock: `JUROS SIMPLES:      J = C · i · t      |  M = C · (1 + i · t)
JUROS COMPOSTOS:    M = C · (1 + i)^t  |  VP = VF / (1 + i)^t

TAXAS EQUIVALENTES (Composto):  (1 + i_anual) = (1 + i_mensal)^12
TAXA NOMINAL -> EFETIVA:        "12% a.a. capitalizados mensalmente"
                                ⇒ i_efetiva_mensal = 12% / 12 = 1% a.m.
                                ⇒ i_efetiva_anual  = (1,01)^12 - 1 ≈ 12,68% a.a.

DESCONTO COMERCIAL (por fora):  D_c = N · d · t       | A_c = N · (1 - d · t)
DESCONTO RACIONAL  (por dentro): A_r = N / (1 + i · t) | D_r = N - A_r`,
      },
      {
        heading: '2. Fluxos de Caixa e Séries de Pagamentos',
        body: 'Em séries uniformes (parcelas iguais PMT): Postecipada (1ª parcela no fim do 1º período), Antecipada (1ª parcela na entrada t=0, multiplica VP por 1+i) e Diferida (possui período de carência).',
        keyPoints: [
          'Regra de ouro de equivalência financeira: NUNCA some ou compare valores em datas diferentes! Leve todos os fluxos para a mesma "data focal" capitalizando ou descontando.',
          'Convenção linear (prazo fracionário no composto): parte inteira em juros compostos + parte fracionária em juros simples. Convenção exponencial: aplica expoente fracionário diretamente.',
        ],
      },
    ],
    glossary: [
      { term: 'Taxa Nominal', definition: 'Taxa cuja unidade de tempo NÃO coincide com o período de capitalização (ex.: 12% a.a. com capitalização mensal).' },
      { term: 'Taxa Efetiva', definition: 'Taxa cuja unidade de tempo coincide com o período de capitalização — é a que realmente entra na fórmula.' },
      { term: 'Desconto Por Fora (Comercial/Bancário)', definition: 'Incide sobre o Valor Nominal (N) do título; gera sempre desconto maior que o racional para a mesma taxa.' },
    ],
    concreteExample: {
      title: 'Taxa Nominal vs. Efetiva',
      scenario: 'Um empréstimo anuncia taxa nominal de 24% ao ano com capitalização semestral. Qual a taxa efetiva anual?',
      resolution: '1) Divide proporcionalmente pelo período de capitalização: 24% / 2 semestres = 12% ao semestre (efetiva semestral). 2) Capitaliza composto para o ano: (1,12)² − 1 = 1,2544 − 1 = 25,44% ao ano!',
    },
    fgvTrap: 'Jamais aplique diretamente uma taxa nominal na fórmula de juros compostos! Sempre divida primeiro pelo número de capitalizações para achar a taxa efetiva do período.',
    activities: [
      {
        id: 'act-rlm4-1',
        type: 'quiz',
        prompt: 'Um título de valor nominal R$ 10.000,00 é descontado comercialmente (por fora) 3 meses antes do vencimento à taxa de 2% ao mês. Qual o valor líquido recebido?',
        options: ['R$ 9.400,00', 'R$ 9.433,96', 'R$ 9.600,00', 'R$ 9.800,00'],
        correctIndex: 0,
        feedback: 'Desconto comercial: D = 10.000 × 0,02 × 3 = R$ 600,00. Valor líquido A = 10.000 − 600 = R$ 9.400,00.',
      },
    ],
  },
  {
    id: 'guide-rlm-5',
    subjectId: 'rlm',
    topicId: 'rlm-5',
    editalCode: 'RLM 7.4–7.6',
    title: 'Sistemas de Amortização (SAC/Price/SAM), VPL, TIR e Inflação',
    subtitle: 'Domine planilhas de financiamento, avaliação de projetos e taxa real (Fisher)',
    readTimeMin: 12,
    tags: ['SAC', 'Price', 'VPL/TIR', 'Inflação'],
    sections: [
      {
        heading: '1. Comparativo Definitivo: SAC vs. Price vs. SAM',
        body: 'Todo pagamento de empréstimo é composto por duas partes: Prestação = Amortização (abate a dívida) + Juros (remunera o saldo devedor anterior).',
        keyPoints: [
          'SAC (Sistema de Amortização Constante): Amortização fixa A = PV / n. Juros e Prestações caem linearmente (Progressão Aritmética de razão r = −A × i). Gera menos juros totais que a Price.',
          'Tabela Price (Sistema Francês): Prestações CONSTANTES. Os juros caem a cada mês e a amortização CRESCE em Progressão Geométrica de razão (1 + i).',
          'SAM (Sistema de Amortização Misto): média aritmética exata entre as parcelas do SAC e da Tabela Price!',
        ],
      },
      {
        heading: '2. VPL, TIR, Payback e Inflação (Equação de Fisher)',
        body: 'Para decidir se um projeto vale a pena, comparamos seus retornos trazidos a valor presente pela TMA (Taxa Mínima de Atratividade) com o investimento inicial.',
        keyPoints: [
          'VPL = Σ [FC_t / (1 + TMA)^t] − Investimento Inicial. VPL > 0: projeto viável; VPL = 0: indiferente (TIR = TMA); VPL < 0: inviável.',
          'TIR: taxa de juros que torna o VPL exatamente igual a ZERO.',
          'Payback Simples: tempo para recuperar o investimento sem considerar juros. Payback Descontado: considera o valor do dinheiro no tempo (fluxos trazidos a VP).',
          'Equação de Fisher (Inflação e Poder de Compra): (1 + i_aparente) = (1 + i_real) × (1 + inflação).',
        ],
      },
    ],
    glossary: [
      { term: 'Saldo Devedor (SD)', definition: 'Valor restante da dívida após descontar todas as amortizações já pagas (nunca desconte juros do saldo!).' },
      { term: 'TMA', definition: 'Taxa Mínima de Atratividade — retorno mínimo exigido pelo investidor (custo de oportunidade).' },
      { term: 'Taxa Real', definition: 'Ganho efetivo acima da inflação (aumento real do poder de compra).' },
    ],
    concreteExample: {
      title: 'Cálculo Rápido no SAC',
      scenario: 'Dívida de R$ 60.000 em 10 meses no SAC a 2% a.m. Qual a 1ª e a 2ª prestação?',
      resolution: 'Amortização fixa A = 60.000 / 10 = R$ 6.000. 1º mês: J₁ = 2% de 60.000 = 1.200 ⇒ P₁ = R$ 7.200. Queda mensal fixa = A × i = 6.000 × 0,02 = R$ 120 ⇒ P₂ = 7.200 − 120 = R$ 7.080!',
    },
    fgvTrap: 'Na Tabela Price, o saldo devedor NÃO cai em linha reta — ele cai devagar no início (porque quase toda prestação é juros) e mais rápido no final.',
    activities: [
      {
        id: 'act-rlm5-1',
        type: 'quiz',
        prompt: 'Em um financiamento de R$ 100.000 em 10 parcelas pelo SAC à taxa de 1% ao mês, de quanto a prestação diminui de um mês para o seguinte?',
        options: ['R$ 10,00', 'R$ 100,00', 'R$ 1.000,00', 'Não diminui, é constante'],
        correctIndex: 1,
        feedback: 'Amortização A = 100.000 / 10 = R$ 10.000. Queda mensal fixa no SAC = A × i = 10.000 × 1% = R$ 100,00 por mês!',
      },
    ],
  },

  // ===================== LETRAMENTO EM TECNOLOGIA — ULTRA-DETALHADO (5 BLOCOS) =====================
  {
    id: 'guide-tec-1',
    subjectId: 'tecnologia',
    topicId: 'tec-1',
    editalCode: 'TEC 1.1–1.4',
    title: 'Banco de Dados: SGBD, Tabelas, Modelagem ER e Chaves (PK/FK)',
    subtitle: 'Definições concretas de entidades, atributos, cardinalidade e integridade de dados',
    readTimeMin: 13,
    tags: ['SGBD', 'Modelagem ER', 'Chave Primária', 'Chave Estrangeira'],
    sections: [
      {
        heading: '1. O que é um Banco de Dados e um SGBD (Na Prática)',
        body: 'Um Banco de Dados (BD) é uma coleção organizada e persistente de dados inter-relacionados. O SGBD (Sistema Gerenciador de Banco de Dados — ex.: PostgreSQL, Oracle, SQL Server, MySQL) é o software que controla armazenamento, segurança, concorrência (vários usuários ao mesmo tempo), transações ACID e backup.',
        keyPoints: [
          'Tabela (Relação): representa uma entidade do mundo real (ex.: SERVIDORES).',
          'Linha (Registro ou Tupla): representa uma ocorrência concreta (ex.: os dados completos da servidora Ana).',
          'Coluna (Campo ou Atributo): representa uma característica da entidade (ex.: matricula, nome, cpf, salario).',
          'Propriedades ACID das transações: Atomicidade (tudo ou nada), Consistência (regras preservadas), Isolamento (transações simultâneas não se corrompem) e Durabilidade (após commit, sobrevive a quedas de energia).',
        ],
      },
      {
        heading: '2. Modelagem Entidade-Relacionamento (MER) e Cardinalidade',
        body: 'Antes de criar as tabelas no SGBD, desenhamos o modelo em 3 níveis: Conceitual (DER, independente de software), Lógico (tabelas, colunas, PK/FK) e Físico (tipos de dados, índices e armazenamento no SGBD).',
        keyPoints: [
          'Cardinalidade 1:1 (Um para Um): um diretor chefia no máximo 1 diretoria, e cada diretoria tem 1 diretor.',
          'Cardinalidade 1:N (Um para Muitos): um departamento possui vários servidores, mas cada servidor é lotado em apenas 1 departamento. (A Chave Estrangeira SEMPRE vai para o lado N!).',
          'Cardinalidade N:M (Muitos para Muitos): um servidor faz vários cursos e cada curso tem vários servidores. (No modelo relacional, EXIGE criar uma 3ª tabela associativa!).',
          'Chave Primária (PK): identifica unicamente cada linha — NUNCA pode ser nula (NOT NULL) nem repetida (UNIQUE).',
          'Chave Estrangeira (FK): coluna que aponta para a PK de outra tabela, garantindo Integridade Referencial (impede cadastrar um servidor em um departamento que não existe!).',
        ],
        codeBlock: `-- EXEMPLO CONCRETO DE TABELAS RELACIONADAS (1:N):
Tabela DEPARTAMENTOS (lado 1):
| id_dep (PK) | nome_dep               |
|-------------|------------------------|
| 10          | Depes (Gestão Pessoas) |
| 20          | Deseg (Segurança)      |

Tabela SERVIDORES (lado N — recebe a FK):
| matricula (PK) | nome   | id_dep (FK -> DEPARTAMENTOS.id_dep) |
|----------------|--------|-------------------------------------|
| 1001           | Ana    | 10                                  |
| 1002           | Bruno  | 20                                  |`,
      },
    ],
    glossary: [
      { term: 'SGBD', definition: 'Sistema Gerenciador de Banco de Dados; software que gerencia criação, consulta, concorrência e segurança dos dados.' },
      { term: 'Tupla', definition: 'Sinônimo técnico de linha ou registro em uma tabela relacional.' },
      { term: 'Chave Candidata', definition: 'Qualquer atributo (ou conjunto mínimo) capaz de identificar unicamente uma linha (ex.: CPF e Matrícula); escolhe-se uma como PK.' },
      { term: 'Integridade de Entidade', definition: 'Regra segundo a qual nenhum atributo componente da Chave Primária pode aceitar valor NULL.' },
      { term: 'Integridade Referencial', definition: 'Regra que exige que toda Chave Estrangeira corresponda a uma Chave Primária existente na tabela pai (ou seja NULL, se opcional).' },
    ],
    concreteExample: {
      title: 'Regra Prática de N:M no Banco Central',
      scenario: 'Um servidor pode participar de vários projetos internos, e cada projeto conta com vários servidores.',
      resolution: 'Relacionamento N:M! Criamos 3 tabelas: SERVIDORES(matricula PK), PROJETOS(id_proj PK) e SERVIDOR_PROJETO(matricula FK, id_proj FK) cuja PK composta é (matricula, id_proj).',
    },
    fgvTrap: 'Uma Chave Estrangeira (FK) PODE ser nula (quando o relacionamento é opcional) e PODE se repetir várias vezes (no lado N de 1:N)! Quem nunca pode ser nula nem repetir é a Chave Primária (PK).',
    activities: [
      {
        id: 'act-tec1-1',
        type: 'quiz',
        prompt: 'Em um relacionamento 1:N entre DEPARTAMENTO (1) e SERVIDOR (N), onde deve ficar a Chave Estrangeira (FK)?',
        options: [
          'Na tabela DEPARTAMENTO apontando para SERVIDOR.',
          'Na tabela SERVIDOR apontando para a Chave Primária de DEPARTAMENTO.',
          'Em nenhuma das duas, pois 1:N dispensa chaves.',
          'Apenas em bancos NoSQL.',
        ],
        correctIndex: 1,
        feedback: 'Regra fixa do modelo relacional: em relacionamentos 1:N, a Chave Estrangeira (FK) sempre migra para a tabela do lado N ("muitos").',
      },
      {
        id: 'act-tec1-2',
        type: 'caso_pratico',
        prompt: 'Ao tentar inserir um servidor com id_dep = 99, o SGBD recusa a operação porque não existe departamento 99 na tabela DEPARTAMENTOS. Qual restrição foi acionada?',
        options: ['Atomicidade', 'Integridade Referencial', 'Normalização 3FN', 'Criptografia simétrica'],
        correctIndex: 1,
        feedback: 'A Integridade Referencial impede registros "órfãos" garantindo que toda FK aponte para uma PK válida.',
      },
    ],
  },
  {
    id: 'guide-tec-2',
    subjectId: 'tecnologia',
    topicId: 'tec-2',
    editalCode: 'TEC 1.5–1.8',
    title: 'SQL na Prática, Normalização (1FN/2FN/3FN) e Bancos NoSQL',
    subtitle: 'Comandos SQL concretos com saída real, passo a passo das Formas Normais e SQL vs. NoSQL',
    readTimeMin: 14,
    tags: ['SQL', 'JOIN', 'Normalização', 'NoSQL'],
    sections: [
      {
        heading: '1. Linguagem SQL — Subconjuntos e Comandos Concretos',
        body: 'SQL (Structured Query Language) divide-se em grupos claros que a FGV adora cobrar:',
        keyPoints: [
          'DDL (Definição de Estrutura): CREATE (cria tabela), ALTER (altera estrutura), DROP (apaga tabela inteira), TRUNCATE (esvazia linhas).',
          'DML (Manipulação de Dados — CRUD): INSERT (incluir), SELECT (consultar), UPDATE (atualizar), DELETE (excluir linhas).',
          'DCL (Controle de Acesso): GRANT (concede permissão), REVOKE (retira permissão).',
          'TCL (Transações): COMMIT (confirma), ROLLBACK (desfaz).',
          'Ordem lógica de execução de um SELECT: FROM → WHERE (filtra linhas) → GROUP BY (agrupa) → HAVING (filtra grupos agregados) → SELECT → ORDER BY (ordena).',
        ],
        codeBlock: `-- 1) Consulta com filtro, agrupamento e filtro de grupo:
SELECT departamento, COUNT(*) AS qtd, AVG(salario) AS media
FROM servidores
WHERE ativo = 1
GROUP BY departamento
HAVING COUNT(*) >= 5
ORDER BY media DESC;

-- 2) Inclusão, Atualização e Exclusão (SEMPRE com WHERE no UPDATE/DELETE!):
INSERT INTO cargos (id, nome) VALUES (1, 'Técnico BCB');
UPDATE servidores SET salario = 8300 WHERE matricula = 1001;
DELETE FROM registros_temp WHERE criado_em < '2025-01-01';`,
      },
      {
        heading: '2. Normalização (1FN, 2FN e 3FN) + Relacional vs. NoSQL',
        body: 'Normalizar significa reorganizar tabelas para eliminar redundância desnecessária e anomalias de inserção, atualização e exclusão.',
        keyPoints: [
          '1ª Forma Normal (1FN): cada célula contém apenas UM valor atômico (proibido guardar "telefone1, telefone2" na mesma coluna ou grupos repetitivos).',
          '2ª Forma Normal (2FN): já está na 1FN e não possui dependência funcional PARCIAL (só existe violação quando a PK é composta e um atributo depende apenas de metade da chave).',
          '3ª Forma Normal (3FN): já está na 2FN e não possui dependência TRANSITIVA (um atributo não chave não pode determinar outro atributo não chave — ex.: guardar cod_cidade e nome_cidade dentro da tabela CLIENTE).',
          'Bancos NoSQL (Not Only SQL): 4 famílias — Chave-Valor (Redis), Documentos JSON (MongoDB/Firestore), Colunar (Cassandra) e Grafos (Neo4j). Vantagens: esquema flexível e escalabilidade horizontal massiva.',
        ],
      },
    ],
    glossary: [
      { term: 'WHERE vs. HAVING', definition: 'WHERE filtra linhas individuais antes do agrupamento; HAVING filtra grupos após o GROUP BY usando COUNT/SUM/AVG.' },
      { term: 'INNER JOIN vs. LEFT JOIN', definition: 'INNER retorna apenas correspondências em ambas as tabelas; LEFT retorna todas da tabela esquerda + correspondências da direita (ou NULL).' },
      { term: 'Anomalia de Atualização', definition: 'Inconsistência causada por redundância: alterar o endereço de um setor em uma linha e esquecer de alterar nas outras.' },
      { term: 'NoSQL Orientado a Documentos', definition: 'Armazena registros auto-contidos em formato JSON/BSON sem exigir esquema fixo de colunas.' },
    ],
    concreteExample: {
      title: 'Violação de 3FN na Prática',
      scenario: 'Tabela PEDIDOS(id_pedido PK, id_cliente, nome_cliente, cpf_cliente).',
      resolution: 'id_pedido determina id_cliente, que por sua vez determina nome_cliente e cpf_cliente (dependência transitiva!). Para atingir a 3FN, movemos nome_cliente e cpf_cliente para a tabela CLIENTES(id_cliente PK, nome_cliente, cpf_cliente).',
    },
    fgvTrap: 'DELETE sem cláusula WHERE apaga TODAS as linhas da tabela (mas mantém a estrutura da tabela)! Já DROP TABLE apaga os dados E a estrutura da tabela.',
    activities: [
      {
        id: 'act-tec2-1',
        type: 'quiz',
        prompt: 'Qual comando SQL pertence à categoria DDL (Definição de Dados) e altera a estrutura adicionando uma coluna?',
        options: ['UPDATE tabela SET...', 'ALTER TABLE tabela ADD...', 'INSERT INTO tabela...', 'SELECT * FROM tabela'],
        correctIndex: 1,
        feedback: 'ALTER TABLE é comando DDL (modifica a estrutura da tabela). UPDATE e INSERT são DML (modificam os dados das linhas).',
      },
      {
        id: 'act-tec2-2',
        type: 'caso_pratico',
        prompt: 'Uma tabela guarda na coluna "telefones" o texto "(61) 9999-0001, (61) 9999-0002" na mesma célula. Qual Forma Normal está sendo violada diretamente?',
        options: ['1ª Forma Normal (1FN)', '2ª Forma Normal (2FN)', '3ª Forma Normal (3FN)', 'Integridade de domínio NoSQL'],
        correctIndex: 0,
        feedback: 'A 1FN exige atributos atômicos (indivisíveis), proibindo valores multivalorados numa única célula.',
      },
    ],
  },
  {
    id: 'guide-tec-3',
    subjectId: 'tecnologia',
    topicId: 'tec-3',
    editalCode: 'TEC 2.1–2.6',
    title: 'Segurança da Informação: Tríade CID, Ameaças, Criptografia e Backup',
    subtitle: 'Definições precisas de autenticação, MFA, malware, phishing, firewall, criptografia e tipos de backup',
    readTimeMin: 14,
    tags: ['Tríade CID', 'Criptografia', 'Malware', 'Backup', 'MFA'],
    sections: [
      {
        heading: '1. Tríade CID + Autenticidade e Controle de Acesso',
        body: 'Todo controle de segurança visa proteger pelo menos um pilar da Tríade CID:',
        keyPoints: [
          'Confidencialidade: somente pessoas autorizadas acessam a informação (protegida por criptografia e controle de acesso).',
          'Integridade: a informação permanece exata, íntegra e sem alteração não autorizada (protegida por Hash e assinatura digital).',
          'Disponibilidade: o sistema/dado está acessível quando necessário (protegida por backup, redundância e anti-DDoS).',
          'Autenticação (quem você é — login/MFA/biometria) ≠ Autorização (o que você pode fazer — privilégio mínimo / RBAC).',
          'MFA (Autenticação Multifator): combina 2 ou mais fatores distintos: (1) Algo que você SABE (senha), (2) Algo que você TEM (token/celular) e (3) Algo que você É (biometria).',
        ],
      },
      {
        heading: '2. Ameaças Cibernéticas vs. Medidas de Proteção Concretas',
        body: 'Conheça as diferenças exatas que a FGV explora entre cada golpe e defesa:',
        keyPoints: [
          'Malware: Vírus (precisa de hospedeiro e execução), Worm (propaga-se automaticamente pela rede sem hospedeiro), Trojan/Cavalo de Troia (disfarçado de programa legítimo), Spyware/Keylogger (espiona), Ransomware (criptografa arquivos e exige resgate).',
          'Engenharia Social: manipulação psicológica. Phishing (e-mail falso), Spear Phishing (direcionado a alvo específico), Vishing (voz/telefone), Smishing (SMS).',
          'Criptografia Simétrica (AES): 1 mesma chave cifra e decifra — muito rápida, ideal para grandes volumes. Assimétrica (RSA/ECC): par de chaves Pública + Privada. Para SIGILO: cifra com a PÚBLICA do destinatário. Para ASSINATURA DIGITAL: assina o hash com a PRIVADA do remetente.',
          'Backup: Completo (copia tudo), Incremental (copia só o alterado desde o ÚLTIMO backup qualquer — mais rápido para gravar, mais lento para restaurar), Diferencial (copia tudo alterado desde o último COMPLETO). Regra 3-2-1: 3 cópias, 2 mídias, 1 fora do local (offsite).',
        ],
      },
    ],
    glossary: [
      { term: 'Função Hash (SHA-256)', definition: 'Algoritmo matemático de mão única que gera uma "impressão digital" fixa do arquivo para verificar integridade (não permite reverter ao texto original!).' },
      { term: 'Firewall', definition: 'Barreira que filtra tráfego de rede (entrada e saída) conforme regras de portas, IPs e protocolos.' },
      { term: 'Zero-Day', definition: 'Vulnerabilidade recém-descoberta ainda sem correção (patch) oficial disponível pelo fabricante.' },
      { term: 'Princípio do Menor Privilégio', definition: 'Conceder ao usuário apenas as permissões estritamente necessárias para desempenhar sua função.' },
    ],
    concreteExample: {
      title: 'Assinatura Digital vs. Criptografia para Sigilo',
      scenario: 'Ana quer enviar um documento sigiloso E assinado digitalmente para Bruno.',
      resolution: '1) Para garantir autenticidade e integridade (Assinatura): Ana gera o hash do documento e cifra esse hash com a CHAVE PRIVADA de Ana. 2) Para garantir sigilo (Confidencialidade): cifra o conteúdo com a CHAVE PÚBLICA de Bruno (pois só a privada de Bruno abre!).',
    },
    fgvTrap: 'Dois fatores do MESMO tipo (ex.: senha + PIN) NÃO constituem Autenticação Multifator (MFA)! É preciso combinar categorias diferentes (ex.: senha + token no app ou biometria).',
    activities: [
      {
        id: 'act-tec3-1',
        type: 'quiz',
        prompt: 'Qual tipo de malware se propaga automaticamente pelas redes explorando vulnerabilidades sem precisar se anexar a um arquivo hospedeiro?',
        options: ['Vírus clássico', 'Worm (Verme)', 'Adware', 'Firewall'],
        correctIndex: 1,
        feedback: 'O Worm é autônomo e se autorreplica pela rede sem depender de arquivo hospedeiro.',
      },
      {
        id: 'act-tec3-2',
        type: 'quiz',
        prompt: 'Qual estratégia de backup copia apenas os arquivos modificados desde o último backup (seja ele completo ou incremental), ocupando menos espaço e tempo na gravação?',
        options: ['Backup Completo', 'Backup Incremental', 'Backup Diferencial', 'Espelhamento RAID 0'],
        correctIndex: 1,
        feedback: 'Backup Incremental grava apenas as mudanças desde o último backup realizado (rápido para gravar, exige toda a cadeia na restauração).',
      },
    ],
  },
  {
    id: 'guide-tec-4',
    subjectId: 'tecnologia',
    topicId: 'tec-4',
    editalCode: 'TEC 2.7–2.9',
    title: 'Proteção de Dados, LGPD (Lei nº 13.709/2018) e Gestão de Incidentes',
    subtitle: 'Todos os conceitos legais, princípios, bases legais e resposta a incidentes cobrados na prova',
    readTimeMin: 12,
    tags: ['LGPD', 'Lei 13.709/18', 'Incidentes', 'Privacidade'],
    sections: [
      {
        heading: '1. Definições Concretas da LGPD (Art. 5º)',
        body: 'A LGPD protege os direitos fundamentais de liberdade e privacidade da PESSOA NATURAL (pessoa física — NÃO protege dados de empresas/PJ!).',
        keyPoints: [
          'Dado Pessoal: informação relacionada a pessoa natural identificada ou identificável (nome, CPF, e-mail, IP, placa).',
          'Dado Pessoal Sensível: origem racial/étnica, convicção religiosa, opinião política, filiação sindical/religiosa, saúde, vida sexual, dado genético ou biométrico.',
          'Dado Anonimizado: perdeu a possibilidade de associação ao indivíduo por meios técnicos razoáveis (NÃO é considerado dado pessoal pela LGPD, salvo se o processo for revertido).',
          'Agentes de Tratamento: Controlador (toma as decisões sobre o tratamento) e Operador (realiza o tratamento em nome do controlador). O Encarregado (DPO) é o canal de comunicação com titulares e a ANPD (NÃO é agente de tratamento!).',
        ],
      },
      {
        heading: '2. Princípios (Art. 6º), Bases Legais e Gestão de Incidentes',
        body: 'No setor público (como o BCB), o tratamento de dados ocorre majoritariamente sem exigir consentimento, com base no cumprimento de obrigação legal ou execução de políticas públicas (art. 7º, II e III).',
        keyPoints: [
          '10 Princípios do Art. 6º: Finalidade, Adequação, Necessidade (mínimo necessário), Livre Acesso, Qualidade dos Dados, Transparência, Segurança, Prevenção, Não Discriminação e Responsabilização/Prestação de Contas.',
          'Direitos do Titular (art. 18): confirmação da existência, acesso, correção de dados incompletos/inexatos, anonimização/eliminação de excessivos, portabilidade e revogação do consentimento.',
          'Gestão de Incidentes de Segurança: 1) Preparação → 2) Detecção e Análise → 3) Contenção, Erradicação e Recuperação → 4) Lições Aprendidas. Em incidente com risco/dano relevante aos titulares, o Controlador deve comunicar à ANPD e ao titular em prazo razoável (art. 48).',
        ],
      },
    ],
    glossary: [
      { term: 'Pseudonimização', definition: 'Substituição de dado identificador por código mantendo tabela separada de ligação — CONTINUA sendo dado pessoal protegido pela LGPD!' },
      { term: 'ANPD', definition: 'Autoridade Nacional de Proteção de Dados; zela, fiscaliza e aplica sanções administrativas da LGPD.' },
      { term: 'Privacy by Design', definition: 'Incorporar a proteção de dados desde a concepção do sistema ou processo administrativo.' },
    ],
    concreteExample: {
      title: 'Pegadinha Concreta: Anonimização vs. Pseudonimização',
      scenario: 'Um órgão substitui o nome dos servidores por um código "SRV-001" e guarda a tabela de correspondência em outro servidor.',
      resolution: 'Isso é PSEUDONIMIZAÇÃO (reversível com informação adicional) — logo o dado CONTINUA protegido pela LGPD! Só sai do escopo se for anonimização irreversível.',
    },
    fgvTrap: 'A LGPD NÃO se aplica ao tratamento de dados realizado por pessoa natural para fins exclusivamente particulares e não econômicos, nem para fins exclusivamente jornalísticos, artísticos, acadêmicos ou de segurança pública/defesa nacional (art. 4º).',
    activities: [
      {
        id: 'act-tec4-1',
        type: 'quiz',
        prompt: 'Segundo a LGPD, qual dos dados abaixo é classificado como DADO PESSOAL SENSÍVEL?',
        options: ['Número do CPF e endereço residencial', 'Impressão digital (biometria) e prontuário de saúde', 'CNPJ da empresa fornecedora', 'Nome completo e cargo público'],
        correctIndex: 1,
        feedback: 'Art. 5º, II da LGPD: dados biométricos e relativos à saúde são dados pessoais sensíveis, exigindo proteção reforçada.',
      },
      {
        id: 'act-tec4-2',
        type: 'quiz',
        prompt: 'Qual princípio da LGPD exige limitar a coleta de dados ao mínimo estritamente indispensável para cumprir a finalidade informada?',
        options: ['Livre acesso', 'Necessidade', 'Portabilidade', 'Não repúdio'],
        correctIndex: 1,
        feedback: 'Art. 6º, III: Princípio da Necessidade (minimização de dados).',
      },
    ],
  },
  {
    id: 'guide-tec-5',
    subjectId: 'tecnologia',
    topicId: 'tec-5',
    editalCode: 'TEC 3.1–3.10',
    title: 'Inteligência Artificial, Machine Learning, Deep Learning e LLMs',
    subtitle: 'Todos os conceitos de IA moderna exigidos no edital do Banco Central explicados de forma concreta',
    readTimeMin: 14,
    tags: ['IA Generativa', 'Machine Learning', 'LLMs', 'Ética em IA'],
    sections: [
      {
        heading: '1. A Boneca Russa: IA ⊃ Machine Learning ⊃ Deep Learning ⊃ IA Generativa',
        body: 'Entenda a hierarquia exata sem confundir os termos:',
        keyPoints: [
          'Inteligência Artificial (IA): campo amplo de sistemas capazes de executar tarefas ligadas à inteligência humana (raciocínio, visão, linguagem, decisão).',
          'Machine Learning (Aprendizado de Máquina): subárea da IA onde algoritmos aprendem padrões a partir de DADOS, sem serem programados com regras fixas passo a passo.',
          'Deep Learning (Aprendizado Profundo): subárea do ML baseada em Redes Neurais Artificiais com múltiplas camadas ocultas (excelente para imagens, áudio e texto).',
          'IA Generativa e LLMs (Large Language Models): modelos profundos (arquitetura Transformer) treinados em enormes volumes de texto para prever tokens e GERAR conteúdo inédito (textos, resumos, código, imagens) a partir de PROMPTS.',
        ],
      },
      {
        heading: '2. Paradigmas de Aprendizado, Conjuntos de Dados e Limitações Críticas',
        body: 'A FGV cobra tanto o funcionamento técnico básico quanto os riscos organizacionais e éticos da IA no setor público:',
        keyPoints: [
          'Supervisionado: treinado com exemplos ROTULADOS (entrada + resposta correta). Tarefas: Classificação (ex.: spam vs. não spam; fraude vs. legítimo) e Regressão (prever número contínuo, ex.: preço ou demanda).',
          'Não Supervisionado: dados SEM rótulos. Tarefas: Clusterização/Agrupamento (segmentar perfis) e detecção de anomalias.',
          'Por Reforço: um agente interage com o ambiente recebendo recompensas ou penalidades para aprender uma política ótima.',
          'Separação de Dados: Treinamento (aprende os pesos), Validação (ajusta hiperparâmetros e evita overfitting) e Teste (mede a generalização real em dados nunca vistos!).',
          'Limitações obrigatórias no Edital (3.8–3.10): Alucinações (inventar fatos/leis com aparência convincente), Vieses Algorítmicos (reproduzir preconceitos presentes nos dados históricos), dependência da qualidade dos dados ("garbage in, garbage out") e exigência de Transparência, Privacidade (LGPD) e Supervisão Humana.',
        ],
      },
    ],
    glossary: [
      { term: 'Prompt', definition: 'Instrução, pergunta ou contexto fornecido pelo usuário para orientar a resposta de um modelo de IA generativa.' },
      { term: 'Alucinação', definition: 'Resposta fluente e plausível gerada por um LLM, porém factualmente falsa ou inexistente.' },
      { term: 'Viés Algorítmico', definition: 'Tendência sistemática injusta produzida por um modelo devido a dados de treino enviesados ou desbalanceados.' },
      { term: 'Overfitting vs. Underfitting', definition: 'Overfitting = decorou o treino e falha no teste (falta generalização). Underfitting = modelo simples demais que falha no treino e no teste.' },
      { term: 'Human-in-the-Loop', definition: 'Supervisão humana ativa na validação de saídas de IA antes de decisões com impacto jurídico ou administrativo.' },
    ],
    concreteExample: {
      title: 'Classificação vs. Clusterização no Banco Central',
      scenario: 'Projeto A: treinar modelo com 100.000 transações já marcadas como "Fraude" ou "Normal" para classificar novas operações. Projeto B: analisar 50.000 reclamações sem rótulo prévio para descobrir grupos de temas recorrentes.',
      resolution: 'Projeto A = Aprendizado Supervisionado (Classificação, pois há rótulos). Projeto B = Aprendizado Não Supervisionado (Clusterização, sem rótulos).',
    },
    fgvTrap: 'Jamais avalie o desempenho final de um modelo de Machine Learning usando os mesmos dados de treinamento — isso mascara o overfitting! O teste final deve ocorrer no conjunto de TESTE inédito.',
    activities: [
      {
        id: 'act-tec5-1',
        type: 'quiz',
        prompt: 'Um modelo de IA foi treinado com históricos rotulados de imóveis para prever o valor exato (em reais) de aluguel de novas unidades. Esse problema é de:',
        options: [
          'Aprendizado Não Supervisionado (Clusterização)',
          'Aprendizado Supervisionado (Regressão)',
          'Aprendizado por Reforço',
          'Criptografia Assimétrica',
        ],
        correctIndex: 1,
        feedback: 'Dados rotulados = Supervisionado; prever um valor numérico contínuo (reais) = Regressão.',
      },
      {
        id: 'act-tec5-2',
        type: 'caso_pratico',
        prompt: 'Um técnico pede a um LLM público que resuma um processo sigiloso contendo CPFs e dados bancários e usa a resposta sem conferir os artigos citados. Quais riscos do edital foram violados?',
        options: [
          'Apenas risco de overfitting.',
          'Vazamento de privacidade/LGPD, risco de alucinação não verificada e ausência de supervisão humana.',
          'Nenhum risco, pois LLMs não armazenam nem erram informações.',
          'Apenas erro de normalização 2FN.',
        ],
        correctIndex: 1,
        feedback: 'Inserir dados sigilosos em ferramenta pública viola privacidade/LGPD, e aceitar saídas sem checagem expõe o órgão a alucinações pela falta de supervisão humana.',
      },
    ],
  },

  // ===================== CIDADANIA (4 BLOCOS — LEGISLAÇÃO DETALHADA) =====================
  {
    id: 'guide-cid-1',
    subjectId: 'cidadania',
    topicId: 'cid-1',
    editalCode: 'CID 1',
    title: 'Ética, Moral, Valores, Democracia e Função Pública',
    subtitle: 'Bases filosóficas e práticas do comportamento ético no Estado Democrático de Direito',
    readTimeMin: 8,
    tags: ['Ética', 'Moral', 'Cidadania', 'Democracia'],
    sections: [
      {
        heading: '1. Ética vs. Moral vs. Direito (Tabela Mental Rápida)',
        body: 'A FGV distingue os três conceitos com clareza:',
        keyPoints: [
          'Moral: conjunto de costumes, regras e valores praticados por uma sociedade em determinado tempo/lugar (temporal, cultural, prática).',
          'Ética: reflexão filosófica, crítica e universalizável sobre a moral — busca os princípios racionais do agir correto (teórica/reflexiva).',
          'Direito (Lei): normas positivadas pelo Estado com sanção coercitiva obrigatória. Nem tudo que é legal é ético!',
          'Ética na Função Pública: o servidor gere patrimônio coletivo; sua conduta deve orientar-se pelo interesse público primário, transparência, impessoalidade e respeito à cidadania.',
        ],
      },
    ],
    glossary: [
      { term: 'Cidadania Ativa', definition: 'Participação consciente do indivíduo na vida pública, no controle social e na cobrança de direitos e deveres.' },
      { term: 'Interesse Público Primário', definition: 'O bem comum da coletividade (prevalece sempre sobre interesses particulares ou meramente patrimoniais).' },
    ],
    concreteExample: {
      title: 'Legal vs. Ético',
      scenario: 'Um servidor cumpre rigorosamente o horário legal, mas trata cidadãos com rispidez e omite informações úteis para terminar logo o atendimento.',
      resolution: 'Embora formalmente dentro da carga horária, a conduta é ANTIÉTICA por violar o decoro, a urbanidade e o fim maior do serviço público (o bem comum).',
    },
    fgvTrap: 'Ética NÃO se confunde com legalidade estrita! Cumprir apenas o mínimo da lei não basta para uma conduta ética no serviço público.',
    activities: [
      {
        id: 'act-cid1-1',
        type: 'quiz',
        prompt: 'Assinale a alternativa que diferencia corretamente Ética e Moral:',
        options: [
          'Moral é a reflexão teórica universal; Ética são os costumes variáveis de cada tribo.',
          'Moral reúne costumes e valores vividos socialmente; Ética é a reflexão crítica sobre esses princípios e sobre o agir correto.',
          'Ambas são idênticas ao Código Penal.',
          'A ética só se aplica a autoridades políticas eleitas.',
        ],
        correctIndex: 1,
        feedback: 'Moral = prática/costumes sociais; Ética = reflexão crítica sobre princípios e valores que orientam a conduta.',
      },
    ],
  },
  {
    id: 'guide-cid-2',
    subjectId: 'cidadania',
    topicId: 'cid-2',
    editalCode: 'CID 2.1',
    title: 'Código de Ética Profissional (Decreto nº 1.171/1994 — Completo)',
    subtitle: 'Regras deontológicas, deveres, vedações e funcionamento das Comissões de Ética',
    readTimeMin: 12,
    tags: ['Decreto 1.171/94', 'Deontologia', 'Censura'],
    sections: [
      {
        heading: '1. Regras Deontológicas Fundamentais (Seção I)',
        body: 'O Decreto nº 1.171/1994 é cobrado quase literalmente pela FGV. Memorize os mandamentos centrais:',
        keyPoints: [
          'Inciso II: o servidor não decide apenas entre legal/ilegal, justo/injusto, conveniente/inconveniente, oportuno/inoportuno, mas principalmente entre o HONESTO e o DESONESTO.',
          'Inciso VI: a função pública integra-se à vida particular do servidor; atos da vida privada podem acrescer ou diminuir seu bom conceito funcional.',
          'Inciso VII: a publicidade de qualquer ato administrativo é requisito de eficácia e moralidade, RESSALVADOS segurança nacional, investigações policiais ou interesse superior do Estado previamente declarado sigiloso.',
          'Inciso X: deixar qualquer pessoa à espera de solução na fila caracteriza atitude contra a ética, ato de desumanidade e GRAVE DANO MORAL aos usuários.',
          'Inciso XII: toda ausência injustificada do servidor de seu local de trabalho é fator de desmoralização do serviço público.',
        ],
      },
      {
        heading: '2. Deveres (Seção II, XIV), Vedações (XV) e Comissão de Ética (Seção III)',
        body: 'Fique atento às vedações mais cobradas e à única penalidade da Comissão de Ética:',
        keyPoints: [
          'Deveres: desempenhar a tempo as atribuições; ser cortês e urbanidade; ter respeito à hierarquia sem temor de representar contra ilegalidade; resistir a pressões; comunicar atos contrários ao interesse público; manter-se atualizado.',
          'Vedações (XV): usar cargo para favorecimento; prejudicar reputação de colegas/cidadãos; ser conivente com erro; procrastinar direitos; retirar documento/livro/bem sem autorização; embriaguez habitual (ou em serviço); desviar servidor para interesse particular; alterar/deturpar teor de documentos.',
          'Comissão de Ética (Inciso XXII): aplica EXCLUSIVAMENTE a pena de CENSURA, mediante parecer fundamentado assinado por TODOS os seus integrantes, com ciência do faltoso.',
          'Para fins de apuração ética (Inciso XXIV), considera-se servidor público todo aquele que preste serviço permanente, temporário ou excepcional, AINDA QUE SEM RETRIBUIÇÃO FINANCEIRA (inclui estagiários e voluntários!).',
        ],
      },
    ],
    glossary: [
      { term: 'Censura', definition: 'ÚNICA sanção aplicável pela Comissão de Ética do Decreto 1.171/1994; registrada nos assentamentos funcionais (pode impactar promoções).' },
      { term: 'Conceito Amplo de Servidor (XXIV)', definition: 'Alcança qualquer pessoa ligada direta ou indiretamente a órgão estatal, mesmo sem remuneração.' },
    ],
    concreteExample: {
      title: 'Caso Prático — Comissão de Ética',
      scenario: 'Um estagiário não remunerado de uma autarquia federal tratou um cidadão de forma desrespeitosa e alterou o teor de um protocolo.',
      resolution: 'Pelo Inciso XXIV, mesmo sem remuneração, ele se submete ao Decreto 1.171/1994. A Comissão de Ética poderá aplicar-lhe apenas a pena de CENSURA (jamais suspensão ou demissão).',
    },
    fgvTrap: 'Atenção ao termo "embriaguez": o Decreto 1.171/94 veda apresentar-se embriagado NO SERVIÇO ou FORA DELE HABITUALMENTE (embriaguez isolada fora do serviço não é vedada pelo texto literal).',
    activities: [
      {
        id: 'act-cid2-1',
        type: 'quiz',
        prompt: 'Qual a penalidade máxima que a Comissão de Ética do Decreto nº 1.171/1994 pode aplicar a um servidor?',
        options: ['Advertência escrita', 'Censura', 'Suspensão de 30 dias', 'Demissão'],
        correctIndex: 1,
        feedback: 'Inciso XXII: a única pena aplicável pela Comissão de Ética é a CENSURA.',
      },
      {
        id: 'act-cid2-2',
        type: 'quiz',
        prompt: 'Um voluntário sem remuneração que atua em programa oficial federal está sujeito ao Decreto nº 1.171/1994?',
        options: [
          'Não, apenas servidores efetivos concursados.',
          'Sim, o inciso XXIV inclui quem presta serviço ainda que sem retribuição financeira.',
          'Apenas se ocupar cargo em comissão.',
          'Somente após 3 anos de serviço.',
        ],
        correctIndex: 1,
        feedback: 'O conceito de servidor para fins éticos é amplíssimo (Inciso XXIV), alcançando inclusive prestadores sem retribuição financeira.',
      },
    ],
  },
  {
    id: 'guide-cid-3',
    subjectId: 'cidadania',
    topicId: 'cid-3',
    editalCode: 'CID 2.2',
    title: 'Regime Disciplinar da Lei nº 8.112/1990 (Arts. 116 a 142)',
    subtitle: 'Deveres, proibições, acumulação, responsabilidades, penalidades e prescrição',
    readTimeMin: 13,
    tags: ['Lei 8.112/90', 'Penalidades', 'Prescrição', 'Acumulação'],
    sections: [
      {
        heading: '1. Deveres (Art. 116), Proibições (Art. 117) e Acumulação (Arts. 118–120)',
        body: 'A Lei 8.112/90 separa claramente o que gera Advertência, Suspensão e Demissão:',
        keyPoints: [
          'Advertência (por escrito — art. 129): violação dos incisos I a VIII e XIX do art. 117 (ex.: ausentar-se sem autorização, retirar documento sem anuência, recusar fé a documento público, opor resistência injustificada, promover manifestação de apreço/desapreço, recusar atualização cadastral) e inobservância de dever funcional leve.',
          'Suspensão (até 90 dias — art. 130): reincidência de faltas punidas com advertência; violação das proibições que não tipifiquem demissão; recusa injustificada à inspeção médica (suspensão de até 15 dias, cessando logo que cumprida!). Pode ser convertida em multa de 50% por dia de vencimento, permanecendo em serviço.',
          'Demissão (art. 132): crime contra a Adm. Pública, abandono de cargo (> 30 dias consecutivos), inassiduidade habitual (60 dias interpolados em 12 meses), improbidade, corrupção, revelação de segredo, lesão aos cofres públicos, acumulação ilegal e incisos IX a XVI do art. 117 (ex.: valer-se do cargo, participar de gerência/administração de empresa privada — salvo acionista/cotista/comanditário!).',
        ],
      },
      {
        heading: '2. Responsabilidades (Arts. 121–126) e Prescrição (Art. 142)',
        body: 'As esferas civil, penal e administrativa são INDEPENDENTES e podem acumular-se.',
        keyPoints: [
          'Absolvição criminal só afasta responsabilidade administrativa se negar a EXISTÊNCIA DO FATO ou a AUTORIA (absolvição por "falta de provas" NÃO impede demissão administrativa!).',
          'Cancelamento de registros (art. 131): Advertência após 3 anos de efetivo exercício sem nova infração; Suspensão após 5 anos (sem efeitos retroativos!).',
          'Prescrição (art. 142 — contada da data em que o fato se tornou CONHECIDO pela autoridade competente): 5 anos (demissão/cassação/destituição), 2 anos (suspensão) e 180 dias (advertência). Se o fato também for crime, aplica-se o prazo prescricional da lei penal!',
        ],
      },
    ],
    glossary: [
      { term: 'Abandono de Cargo', definition: 'Ausência intencional do servidor ao serviço por MAIS de 30 dias consecutivos (art. 138).' },
      { term: 'Inassiduidade Habitual', definition: 'Falta ao serviço sem causa justificada por 60 dias, interpoladamente, durante o período de 12 meses (art. 139).' },
      { term: 'Sindicância vs. PAD', definition: 'Sindicância aplica até advertência ou suspensão de até 30 dias; suspensão > 30 dias ou demissão exigem obrigatoriamente Processo Administrativo Disciplinar (PAD).' },
    ],
    concreteExample: {
      title: 'Servidor Sócio de Empresa — Pode ou Não Pode?',
      scenario: 'Marcos, Técnico do BCB, quer investir como sócio cotista minoritário (sem poder de gerência) em uma empresa privada.',
      resolution: 'PODE! O art. 117, X proíbe participar de GERÊNCIA ou ADMINISTRAÇÃO de sociedade privada, mas excepciona expressamente a condição de acionista, cotista ou comanditário.',
    },
    fgvTrap: 'Sindicância punitiva só pode aplicar suspensão de ATÉ 30 DIAS! Para suspensão de 31 a 90 dias, demissão, cassação ou destituição, é obrigatório instaurar PAD (art. 146).',
    activities: [
      {
        id: 'act-cid3-1',
        type: 'quiz',
        prompt: 'Um servidor faltou sem justificativa por 60 dias interpolados ao longo de 12 meses. Essa conduta configura:',
        options: [
          'Abandono de cargo (advertência).',
          'Inassiduidade habitual (demissão).',
          'Mera falta leve (suspensão de 15 dias).',
          'Improbidade culposa.',
        ],
        correctIndex: 1,
        feedback: 'Art. 139 c/c art. 132, III: 60 dias interpolados em 12 meses = inassiduidade habitual, punível com DEMISSÃO.',
      },
    ],
  },
  {
    id: 'guide-cid-4',
    subjectId: 'cidadania',
    topicId: 'cid-4',
    editalCode: 'CID 2.3',
    title: 'Lei de Improbidade Administrativa (Lei nº 8.429/1992 Atualizada)',
    subtitle: 'Tudo que mudou com a Lei nº 14.230/2021: dolo específico, arts. 9º/10/11, sanções e prescrição',
    readTimeMin: 12,
    tags: ['Lei 8.429/92', 'Lei 14.230/21', 'Dolo Específico'],
    sections: [
      {
        heading: '1. Regras Gerais Após a Reforma de 2021 (Foco Total FGV)',
        body: 'A Lei nº 14.230/2021 alterou profundamente a LIA, e a FGV cobra essas mudanças em quase todas as provas:',
        keyPoints: [
          'EXIGÊNCIA DE DOLO ESPECÍFICO (art. 1º, §§ 1º e 2º): NÃO existe mais improbidade culposa! Exige-se vontade livre e consciente de alcançar o resultado ilícito (o mero exercício voluntário da função ou divergência interpretativa não basta).',
          'Sujeitos Ativos: agentes públicos (mesmo transitórios/sem remuneração) e particulares que induzam ou concorram dolosamente para o ato (art. 3º — particular sozinho não pratica improbidade sem agente público!).',
          'Art. 9º — Enriquecimento Ilícito (rol exemplificativo): suspensão direitos políticos até 14 anos; perda bens; perda função; multa = valor do acréscimo; proibição de contratar/receber incentivos até 14 anos.',
          'Art. 10 — Prejuízo ao Erário (rol exemplificativo): suspensão direitos políticos até 12 anos; ressarcimento integral; perda função; multa = valor do dano; proibição de contratar até 12 anos.',
          'Art. 11 — Atentado contra Princípios (rol TAXATIVO!): NÃO há suspensão de direitos políticos nem perda da função pública! Multa até 24x a remuneração do agente e proibição de contratar até 4 anos.',
        ],
      },
      {
        heading: '2. Prescrição e Acordo de Não Persecução Civil (ANPC)',
        body: 'O prazo prescricional foi unificado e há possibilidade de acordo consensual:',
        keyPoints: [
          'Prescrição Geral (art. 23): 8 anos contados a partir da OCORRÊNCIA DO FATO (ou, nas infrações permanentes, do dia em que cessou a permanência).',
          'Prescrição Intercorrente: interrompida a prescrição (ex.: ajuizamento da ação), o prazo recomeça a correr pela METADE (4 anos).',
          'A ação de improbidade é de natureza CIVIL (não penal), sem prejuízo das sanções penais e administrativas.',
        ],
      },
    ],
    glossary: [
      { term: 'Dolo Específico', definition: 'Intenção deliberada voltada a produzir o resultado ilícito tipificado na LIA (fim ilícito comprovado).' },
      { term: 'Rol Taxativo (Art. 11)', definition: 'Lista fechada: só configura improbidade por violação de princípios o que estiver expressamente descrito nos incisos do art. 11.' },
    ],
    concreteExample: {
      title: 'Caso Clássico de Prova Pós-2021',
      scenario: 'Um gestor público, por negligência grave (culpa), atrasou um procedimento e causou prejuízo financeiro de R$ 20.000 ao órgão, sem qualquer intenção de lesar o erário.',
      resolution: 'NÃO configura ato de improbidade administrativa (pois não há mais modalidade culposa no art. 10!), embora possa responder administrativamente e civilmente pelo ressarcimento do dano.',
    },
    fgvTrap: 'No art. 11 (violação a princípios), NÃO existe mais pena de suspensão de direitos políticos nem perda da função pública — apenas multa civil até 24x a remuneração e proibição de contratar por até 4 anos!',
    activities: [
      {
        id: 'act-cid4-1',
        type: 'quiz',
        prompt: 'Conforme a Lei nº 8.429/1992 atualizada pela Lei nº 14.230/2021, nos atos de improbidade que atentam contra os princípios da Administração (art. 11):',
        options: [
          'O rol é exemplificativo e admite modalidade culposa.',
          'O rol é taxativo, exige dolo específico e não prevê suspensão de direitos políticos.',
          'A suspensão de direitos políticos pode chegar a 14 anos.',
          'A prescrição é de 5 anos contados do fim do mandato.',
        ],
        correctIndex: 1,
        feedback: 'Art. 11: rol taxativo, dolo específico obrigatório, sem suspensão de direitos políticos nem perda da função pública.',
      },
    ],
  },
];
