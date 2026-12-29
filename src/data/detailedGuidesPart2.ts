import { StudyArticle } from '../types';

/**
 * MÓDULO II — CONHECIMENTOS ESPECÍFICOS + REDAÇÃO FGV (27 Capítulos Completos — Edital BCB 2026)
 * Cobertura integral dos 6 blocos específicos (peso 1,2 = 60 pts) + Redação FGV (60 pts),
 * com legislação atualizada, doutrina, súmulas vinculantes/não vinculantes e jurisprudência STF/STJ.
 */
export const SPECIFIC_DETAILED_GUIDES: StudyArticle[] = [
  // ===================== DIREITO CONSTITUCIONAL E ADMINISTRATIVO (5 BLOCOS) =====================
  {
    id: 'guide-dir-1',
    subjectId: 'direito',
    topicId: 'dir-1',
    editalCode: 'DC 1.1–1.2',
    title: 'CF/88: Princípios Fundamentais, Direitos Individuais, Remédios e Direitos Sociais',
    subtitle: 'Itens 1, 1.1 e 1.2: classificação da CF/88, arts. 1º–11, tratados de DH, SV 11 e SV 25, remédios constitucionais e súmulas STF/STJ',
    readTimeMin: 16,
    tags: ['CF/88', 'Art. 5º', 'Remédios', 'Direitos Sociais', 'Súmulas STF'],
    sections: [
      {
        heading: '1. Classificação da CF/88 e Princípios Fundamentais (Arts. 1º a 4º)',
        body: 'A Constituição de 1988 é promulgada (democrática), escrita, dogmática, rígida (exige processo solene de emenda — art. 60), analítica e formal. Os arts. 1º a 4º fixam a base do Estado Democrático de Direito:',
        keyPoints: [
          'Art. 1º — Fundamentos (SoCiDiVaPlu): Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político.',
          'Art. 2º — Separação dos Poderes: Legislativo, Executivo e Judiciário, independentes e harmônicos entre si (cláusula pétrea — art. 60, § 4º, III).',
          'Art. 3º — Objetivos (verbos no infinitivo — ConGaErPro): Construir sociedade livre/justa/solidária; Garantir desenvolvimento nacional; Erradicar pobreza/marginalização e reduzir desigualdades; Promover o bem de todos sem preconceitos.',
          'Art. 4º — Relações Internacionais: independência nacional, prevalência dos direitos humanos, autodeterminação, não intervenção, igualdade entre Estados, defesa da paz, solução pacífica, repúdio ao terrorismo/racismo, cooperação e asilo político.',
        ],
      },
      {
        heading: '2. Direitos Individuais/Coletivos (Art. 5º), Tratados de DH e Súmulas',
        body: 'As normas definidoras de direitos e garantias fundamentais têm aplicação imediata (art. 5º, § 1º) e alcançam brasileiros e estrangeiros (inclusive em trânsito, conforme o STF). Direitos fundamentais são relativos (não absolutos — admitem ponderação).',
        keyPoints: [
          'Inviolabilidade do domicílio (art. 5º, XI): ingresso sem consentimento somente em flagrante delito, desastre, socorro (qualquer hora) ou ordem judicial DURANTE O DIA. (Tema 280/STF: entrada forçada em flagrante exige fundadas razões!).',
          'Sigilo (art. 5º, XII): interceptação telefônica exige ordem judicial + investigação criminal ou instrução penal (não serve para PAD diretamente, mas pode entrar como prova emprestada — Súmula 591/STJ!).',
          'Penas vedadas (art. 5º, XLVII): morte (salvo guerra declarada), perpétua, trabalhos forçados, banimento e cruéis.',
          'Tratados de Direitos Humanos (EC 45/2004 — art. 5º, § 3º): aprovados em 2 turnos nas 2 Casas por 3/5 equivalem a EMENDA constitucional; demais tratados de DH têm status SUPRALEGAL (acima das leis, abaixo da CF).',
          'SV 11 (STF): uso de algemas é excepcional (resistência, fundado receio de fuga ou perigo à integridade), justificado por escrito. SV 25 (STF): é ilícita a prisão civil de depositário infiel.',
        ],
      },
      {
        heading: '3. Remédios Constitucionais e Direitos Sociais (Arts. 6º a 11)',
        body: 'Conheça o cabimento, a gratuidade e as súmulas dominantes sobre os remédios constitucionais e o núcleo dos direitos sociais:',
        keyPoints: [
          'Habeas Corpus (gratuito, qualquer pessoa): liberdade de locomoção ameaçada ou violada.',
          'Habeas Data (gratuito, exige recusa administrativa prévia — Súmula 2/STJ!): acesso ou retificação de dados PESSOAIS do próprio impetrante.',
          'Mandado de Segurança (exige advogado, prazo decadencial de 120 dias, sem dilação probatória!): direito líquido e certo não amparado por HC/HD.',
          'Mandado de Injunção: omissão normativa que inviabiliza exercício de direitos constitucionais (STF adota corrente concretista).',
          'Ação Popular (gratuito salvo má-fé, exclusiva do CIDADÃO eleitor — pessoa jurídica NÃO tem legitimidade, Súmula 365/STF!): anula ato lesivo ao patrimônio público, moralidade, meio ambiente e patrimônio histórico.',
          'Direitos Sociais (arts. 6º–11): educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência, maternidade/infância, assistência aos desamparados e renda básica familiar; direitos trabalhistas (art. 7º), associação sindical (art. 8º — vedada mais de 1 organização sindical da mesma categoria na mesma base territorial!) e greve (art. 9º).',
        ],
        codeBlock: `QUADRO COMPARATIVO — REMÉDIOS CONSTITUCIONAIS (ART. 5º):
+------------------------+-----------------------+------------+------------------------+
| Remédio                | Protege               | Gratuito?  | Súmula / Pegadinha     |
+------------------------+-----------------------+------------+------------------------+
| Habeas Corpus (LXVIII) | Locomoção             | Sim        | Não exige advogado     |
| Habeas Data (LXXII)    | Dados pessoais própr. | Sim        | Súm. 2/STJ: prévia neg.|
| Mandado Segurança      | Dir. líquido e certo  | Não        | 120 dias; prova pré    |
| Mandado Injunção       | Omissão normativa     | Não        | Falta de lei regulam.  |
| Ação Popular (LXXIII)  | Patrim./moral./amb.   | Salvo má-fé| Súm. 365/STF: sem PJ!  |
+------------------------+-----------------------+------------+------------------------+`,
      },
    ],
    glossary: [
      { term: 'Cláusulas Pétreas', definition: 'Núcleo intangível do art. 60, § 4º: Federação, voto direto/secreto/universal/periódico, separação dos Poderes e direitos/garantias individuais.' },
      { term: 'Status Supralegal', definition: 'Hierarquia intermediária conferida pelo STF aos tratados de direitos humanos aprovados pelo rito comum.' },
      { term: 'Súmula Vinculante 11', definition: 'Restringe o uso de algemas a resistência, receio de fuga ou perigo, com justificativa escrita.' },
      { term: 'Unicidade Sindical', definition: 'Regra do art. 8º, II da CF que proíbe mais de um sindicato representativo da mesma categoria por base territorial (mínimo 1 município).' },
      { term: 'Eficácia Plena/Contida/Limitada', definition: 'Plena (imediata irrestrita), Contida (imediata mas restringível por lei) e Limitada (exige lei regulamentadora).' },
    ],
    concreteExample: {
      title: 'Habeas Data vs. Mandado de Segurança',
      scenario: 'Pedro pede ao órgão público acesso ao seu prontuário funcional pessoal e recebe recusa escrita; já Ana pede cópia de contrato público de limpeza e também é barrada.',
      resolution: 'Pedro ajuíza HABEAS DATA (dado pessoal próprio + negativa administrativa prévia, Súmula 2/STJ). Ana ajuíza MANDADO DE SEGURANÇA (informação de interesse público/terceiros, não é dado pessoal!).',
    },
    fgvTrap: 'Pessoa jurídica NÃO pode ajuizar Ação Popular (Súmula 365/STF), mesmo que defenda o meio ambiente! Apenas o cidadão com direitos políticos ativos (título de eleitor).',
    activities: [
      {
        id: 'act-dir1-1',
        type: 'quiz',
        prompt: 'Um tratado internacional sobre direitos humanos aprovado em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos, terá status de:',
        options: [
          'Lei ordinária federal.',
          'Norma supralegal apenas.',
          'Emenda Constitucional.',
          'Decreto autônomo do Presidente.',
        ],
        correctIndex: 2,
        feedback: 'Art. 5º, § 3º da CF/88 (EC 45/2004): aprovado em 2 turnos, nas 2 Casas, por 3/5 = equivalente às emendas constitucionais.',
      },
      {
        id: 'act-dir1-2',
        type: 'quiz',
        prompt: 'Sobre a prisão civil e o uso de algemas segundo súmulas vinculantes do STF, assinale a correta:',
        options: [
          'É lícita a prisão civil do depositário infiel.',
          'O uso de algemas é regra geral em qualquer prisão em flagrante.',
          'A prisão do depositário infiel é ilícita (SV 25) e o uso de algemas é excepcional (SV 11).',
          'A Súmula Vinculante 11 aplica-se apenas a militares.',
        ],
        correctIndex: 2,
        feedback: 'SV 25/STF proíbe prisão do depositário infiel (resta só pensão alimentícia) e SV 11/STF exige justificativa escrita excepcional para algemas.',
      },
    ],
  },
  {
    id: 'guide-dir-2',
    subjectId: 'direito',
    topicId: 'dir-2',
    editalCode: 'DC 1.3–1.4',
    title: 'CF/88: Administração Pública (Arts. 37–41), Poderes da União e Súmulas STF',
    subtitle: 'Itens 1.3 e 1.4: LIMPE, concurso, acumulação, responsabilidade civil, estabilidade, Poderes (incl. Senado/BCB art. 52) e SV 13/21/37/43',
    readTimeMin: 16,
    tags: ['Art. 37', 'Poderes da União', 'BCB Senado', 'SV 13/37/43'],
    sections: [
      {
        heading: '1. Item 1.3 — Administração Pública: Disposições Gerais (Art. 37)',
        body: 'As regras do art. 37 alcançam a Administração Direta e Indireta (inclusive o BCB) de todos os Poderes e entes federativos:',
        keyPoints: [
          'Princípios expressos (LIMPE): Legalidade, Impessoalidade (inclui proibição de promoção pessoal em publicidade oficial — § 1º), Moralidade, Publicidade e Eficiência (EC 19/98).',
          'Concurso público (art. 37, II–IV): validade de até 2 anos, prorrogável 1 vez por igual período (ex.: 1+1 ou 2+2). Aprovado dentro das vagas tem direito subjetivo à nomeação (Tema 161/STF).',
          'Cargos em comissão vs. Funções de confiança (art. 37, V): funções de confiança são EXCLUSIVAS de efetivos; cargos em comissão têm percentual mínimo para efetivos; ambos só para direção, chefia e assessoramento.',
          'Acumulação remunerada (art. 37, XVI): vedada em regra, salvo compatibilidade de horários para: 2 cargos de professor; 1 professor + 1 técnico/científico; ou 2 privativos de saúde.',
          'Responsabilidade civil objetiva (art. 37, § 6º): teoria do risco administrativo (admite excludentes: culpa exclusiva da vítima, caso fortuito/força maior, fato de terceiro). Omissão específica/genérica segue debate de responsabilidade subjetiva/objetiva no STF (Tema 592). Regresso contra agente exige dolo ou culpa.',
        ],
      },
      {
        heading: '2. Servidores Públicos Civis (Arts. 39–41) e Súmulas Vinculantes',
        body: 'A CF/88 fixa regras de estabilidade, perda do cargo e limites de isonomia/provimento reforçados por Súmulas Vinculantes do STF:',
        keyPoints: [
          'Estabilidade (art. 41): adquirida após 3 anos de efetivo exercício + avaliação especial por comissão. Perda do cargo estável: sentença judicial transitada em julgado, PAD com ampla defesa, avaliação periódica insuficiente ou corte de despesas de pessoal (art. 169, § 4º).',
          'Direito de greve do servidor civil (art. 37, VII): até edição de lei específica, aplica-se a lei de greve privada (MI 708/STF) com desconto dos dias parados (salvo acordo/conduta ilícita — Tema 531/STF).',
          'Súmula Vinculante 37 (STF): NÃO cabe ao Poder Judiciário aumentar vencimentos de servidores sob fundamento de isonomia!',
          'Súmula Vinculante 43 (STF): é INCONSTITUCIONAL toda forma de provimento derivado que permita investir servidor sem concurso em cargo de outra carreira!',
          'Súmula Vinculante 21 (STF): é inconstitucional exigir depósito prévio como requisito de admissibilidade de recurso administrativo.',
        ],
      },
      {
        heading: '3. Item 1.4 — Organização dos Poderes da União (Legislativo, Executivo e Judiciário)',
        body: 'Cada Poder exerce uma função típica predominante e funções atípicas (sistema de freios e contrapesos / checks and balances):',
        keyPoints: [
          'Legislativo (Congresso Nacional bicameral = Câmara [povo, proporcional] + Senado [Estados/DF, 3 senadores cada]): legisla e fiscaliza (com auxílio do TCU). DESTAQUE BCB: compete privativamente ao SENADO FEDERAL aprovar previamente, por voto secreto após arguição pública, a escolha do Presidente e dos Diretores do Banco Central (art. 52, III, "d" da CF/88)!',
          'Medidas Provisórias (art. 62): relevância e urgência; validade 60 + 60 dias; vedado tratar de matéria penal, processo penal/civil, nacionalidade, cidadania, direitos políticos, orçamento (salvo crédito extraordinário) e sequestro de poupança.',
          'Executivo (Presidente auxiliado pelos Ministros — art. 84): chefia de Estado e de Governo; decreto regulamentar (execução fiel da lei) e decreto autônomo (art. 84, VI — só para organização sem aumento de despesa/criação de órgãos ou extinção de cargos vagos!).',
          'Judiciário (arts. 92–126): STF (guardião da CF, 11 ministros), CNJ (controle administrativo/financeiro — não exerce função jurisdicional!), STJ (uniformiza lei federal, 33 ministros), TRFs/Juízes Federais, Trabalho, Eleitoral, Militar e Estaduais. Garantias: vitaliciedade (2 anos no 1º grau), inamovibilidade e irredutibilidade.',
        ],
        codeBlock: `MAPA DOS PODERES & SÚMULAS VINCULANTES EM PROVA (DC 1.3–1.4):
+----------------------------+---------------------------------------------+
| Dispositivo / Súmula       | Regra Obrigatória                           |
+----------------------------+---------------------------------------------+
| Art. 52, III, "d" CF/88    | SENADO aprova Presidente e Diretores do BCB |
| Art. 84, VI CF/88          | Decreto autônomo: não cria órgão/despesa    |
| SV 13 / STF                | Veda nepotismo até 3º grau (inclui cruzado) |
| SV 37 / STF                | Judiciário NÃO aumenta salário por isonomia |
| SV 43 / STF                | Veda transposição de carreira s/ concurso   |
| Art. 41 CF/88              | Estabilidade = 3 anos + avaliação especial  |
+----------------------------+---------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Teoria do Risco Administrativo', definition: 'Regime de responsabilidade civil objetiva do Estado que admite excludentes de nexo causal.' },
      { term: 'Decreto Autônomo', definition: 'Ato normativo primário excepcional (art. 84, VI) para dispor sobre organização interna sem aumento de despesa ou extinguir cargos vagos.' },
      { term: 'Quinto Constitucional', definition: '1/5 das vagas de TRFs, TJs e TRTs reservado a advogados (>10 anos) e membros do MP (>10 anos).' },
      { term: 'Direito Subjetivo à Nomeação', definition: 'Candidato aprovado dentro do número de vagas do edital tem direito à nomeação durante a validade (Tema 161/STF).' },
      { term: 'CNJ', definition: 'Conselho Nacional de Justiça — órgão do Judiciário voltado ao controle administrativo e financeiro, sem jurisdição.' },
    ],
    concreteExample: {
      title: 'Aprovação da Diretoria do BCB + Decreto Autônomo',
      scenario: 'O Presidente da República indica novo Diretor do Banco Central e quer extinguir, por decreto, 10 cargos efetivos vagos sem criar despesa.',
      resolution: '1) A indicação do Diretor do BCB depende de sabatina e aprovação prévia do SENADO FEDERAL (art. 52, III, "d"). 2) A extinção de cargos vagos PODE ser feita por decreto autônomo (art. 84, VI, "b") — se estivessem ocupados, exigiria lei!',
    },
    fgvTrap: 'Funções de confiança são EXCLUSIVAS de servidores efetivos; já cargos em comissão são de livre nomeação e exoneração (com percentual mínimo para efetivos)! E lembre: SV 43 veda ascensão/transposição sem concurso.',
    activities: [
      {
        id: 'act-dir2-1',
        type: 'quiz',
        prompt: 'Compete privativamente a qual órgão constitucional aprovar previamente a escolha do Presidente e dos Diretores do Banco Central do Brasil (art. 52, III, "d")?',
        options: ['Câmara dos Deputados', 'Senado Federal', 'Supremo Tribunal Federal', 'Tribunal de Contas da União'],
        correctIndex: 1,
        feedback: 'Art. 52, III, "d" da CF/88: compete privativamente ao Senado Federal aprovar previamente o Presidente e diretores do Banco Central.',
      },
      {
        id: 'act-dir2-2',
        type: 'quiz',
        prompt: 'Nos termos da Súmula Vinculante 37 do STF, pode o Poder Judiciário conceder aumento salarial a categoria de servidores públicos com base no princípio da isonomia?',
        options: [
          'Sim, sempre que houver analogia de atribuições.',
          'Não, o Judiciário não tem função legislativa para aumentar vencimentos por isonomia.',
          'Sim, desde que autorizado pela Defensoria Pública.',
          'Apenas em anos eleitorais.',
        ],
        correctIndex: 1,
        feedback: 'SV 37/STF: não cabe ao Poder Judiciário, que não tem função legislativa, aumentar vencimentos de servidores públicos sob o fundamento de isonomia.',
      },
    ],
  },
  {
    id: 'guide-dir-3',
    subjectId: 'direito',
    topicId: 'dir-3',
    editalCode: 'DA 1',
    title: 'Atos Administrativos: Conceito, Requisitos, Atributos, Classificação e Extinção',
    subtitle: 'Item 1: COFIFOMO, delegação/avocação, PATI, classificação completa (ato complexo + SV 3/STF), invalidação, revogação e convalidação',
    readTimeMin: 15,
    tags: ['COFIFOMO', 'PATI', 'Ato Complexo', 'Súmula 473', 'SV 3/STF'],
    sections: [
      {
        heading: '1. Conceito, Requisitos/Elementos (COFIFOMO) e Delegação/Avocação',
        body: 'Ato administrativo é a manifestação unilateral de vontade da Administração Pública (ou delegatários) sob regime jurídico de direito público visando criar, modificar, resguardar ou extinguir direitos. Não se confunde com fato administrativo (atividade material, ex.: cirurgia, demolição).',
        keyPoints: [
          'COmpetência (sempre vinculado; irrenunciável; imprescritível; admite delegação e avocação). Lei 9.784/99 art. 13 (CE NO RA): NÃO pode delegar atos de caráter NORMATIVO, decisão de RECURSOS administrativos nem competência EXCLUSIVA.',
          'FInalidade (sempre vinculado): interesse público geral + finalidade específica da lei (violação = desvio de finalidade/abuso de poder).',
          'FOrma (em regra vinculado): escrita e solene. Silêncio administrativo em regra NÃO é ato (só produz efeito quando a lei dispuser).',
          'MOtivo (pode ser discricionário): pressuposto de fato e de direito que autoriza o ato. Teoria dos Motivos Determinantes: motivo declarado vincula a validade do ato (motivo falso = ato NULO!).',
          'Objeto / Conteúdo (pode ser discricionário): efeito jurídico imediato produzido pelo ato.',
        ],
      },
      {
        heading: '2. Atributos (PATI) e Classificação Completa dos Atos',
        body: 'Os atributos diferenciam os atos administrativos dos atos privados; já a classificação costuma cair na FGV diferenciando atos simples, complexos e compostos:',
        keyPoints: [
          'PATI: Presunção de legitimidade e veracidade (relativa — TODOS os atos têm!); Autoexecutoriedade (execução direta sem juiz — NÃO está em todos, ex.: cobrança de multa!); Tipicidade (previsto em lei — atos unilaterais); Imperatividade (impõe-se unilateralmente — ausente em atos enunciativos e negociais como certidão e licença!).',
          'Quanto à formação da vontade: Simples (1 único órgão); Complexo (2 ou mais órgãos independentes se fundem para formar 1 ato único — ex.: aposentadoria/reforma sujeita a registro no TCU!); Composto (1 órgão decide e outro apenas ratifica/aprova como condição de exequibilidade).',
          'SV 3 (STF): nos processos perante o TCU asseguram-se contraditório e ampla defesa quando da decisão resultar anulação/revogação de ato que beneficie o interessado, EXCETUADA a apreciação da legalidade do ato de concessão inicial de aposentadoria, reforma e pensão!',
          'Quanto às espécies (Hely Lopes): Normativos (decretos, portarias gerais), Ordinatórios (circulares, memorandos internos), Negociais (licença = vinculada; autorização/permissão = discricionárias), Enunciativos (certidões, atestados, pareceres) e Punitivos (multas, demissão).',
          'Quanto ao alcance: internos vs. externos; gerais vs. individuais; vinculados vs. discricionários; império vs. gestão vs. expediente.',
        ],
      },
      {
        heading: '3. Invalidação, Extinção e Convalidação (Súmulas 346 e 473/STF)',
        body: 'As bancas exploram quem pode desfazer cada ato, o fundamento, o prazo decadencial e o efeito no tempo (ex tunc vs. ex nunc):',
        keyPoints: [
          'Anulação (Invalidação): ato ILEGAL. Quem faz: Administração (autotutela — Súmulas 346 e 473/STF) ou Poder Judiciário. Efeito: ex tunc (retroage). Decadência para anular atos favoráveis de boa-fé: 5 anos (art. 54, Lei 9.784/99 — salvo comprovada má-fé!).',
          'Revogação: ato VÁLIDO e discricionário que se tornou inoportuno/inconveniente. Quem faz: EXCLUSIVAMENTE a Administração (nunca o Judiciário no mérito!). Efeito: ex nunc (não retroage). NÃO revoga atos vinculados, consumados, complexos ou que geraram direito adquirido.',
          'Cassação: beneficiário descumpriu condição legal para manter o ato. Caducidade: lei nova torna o ato incompatível. Contraposição/Derrubada: novo ato com efeitos opostos extingue o anterior (ex.: exoneração × nomeação).',
          'Convalidação (saneamento — art. 55, Lei 9.784/99): corrige defeitos SANÁVEIS com efeito retroativo (ex tunc) — apenas vícios de FOrma (não essencial) e COmpetência (não exclusiva) — mnemônico "FOCO"!',
        ],
        codeBlock: `TABELA DEFINITIVA — EXTINÇÃO DOS ATOS ADMINISTRATIVOS:
+---------------+------------------+--------------------+----------+------------+
| Instituto     | Motivo           | Quem Faz           | Efeito   | Alcança?   |
+---------------+------------------+--------------------+----------+------------+
| Anulação      | Ilegalidade      | Adm. ou Judiciário | Ex tunc  | Válido? N  |
| Revogação     | Conveniência     | Só a Administração | Ex nunc  | Vincul.? N |
| Cassação      | Falta do benef.  | Administração      | Ex nunc  | Descumpriu |
| Caducidade    | Lei nova superv. | Por força da lei   | Ex nunc  | Incompat.  |
| Convalidação  | Vício sanável    | Administração      | Ex tunc  | FOCO apenas|
+---------------+------------------+--------------------+----------+------------+`,
      },
    ],
    glossary: [
      { term: 'Ato Complexo', definition: 'Ato formado pela conjugação de vontades autônomas de dois ou mais órgãos distintos (ex.: concessão inicial de aposentadoria + registro no TCU).' },
      { term: 'Autoexecutoriedade', definition: 'Atributo que permite executar o ato diretamente sem ordem judicial (não alcança cobrança forçada de multas!).' },
      { term: 'Teoria dos Motivos Determinantes', definition: 'Os motivos declarados vinculam a validade do ato: provada a falsidade do motivo, o ato torna-se nulo.' },
      { term: 'Convalidação ("FOCO")', definition: 'Saneamento retroativo de atos com vício sanável de Forma (não essencial) ou Competência (não exclusiva).' },
      { term: 'Súmula 473/STF', definition: 'Consagra a autotutela: Administração pode anular atos ilegais ou revogar atos inoportunos, respeitados direitos adquiridos.' },
    ],
    concreteExample: {
      title: 'Ato Complexo + SV 3/STF + Exoneração com Motivo Falso',
      scenario: 'Um gestor exonera ocupante de cargo em comissão alegando "extinção da vaga" e, no dia seguinte, nomeia outra pessoa para a mesma vaga. Em paralelo, o TCU analisa concessão inicial de aposentadoria após 3 anos.',
      resolution: '1) A exoneração é NULA pela Teoria dos Motivos Determinantes. 2) A análise inicial pelo TCU dispensa contraditório prévio (SV 3/STF), pois o ato é complexo e só se aperfeiçoa com o registro (respeitado o prazo de 5 anos — Tema 445/STF!).',
    },
    fgvTrap: 'Motivo (situação de fato e de direito — pode ser discricionário) NÃO é motivação (exposição escrita das razões — integra o elemento FORMA)! E o Judiciário pode anular ato ilegal, mas JAMAIS revogar ato válido por conveniência.',
    activities: [
      {
        id: 'act-dir3-1',
        type: 'quiz',
        prompt: 'Conforme a Lei nº 9.784/1999 (art. 13), NÃO pode ser objeto de delegação administrativa:',
        options: [
          'Atos de mero expediente interno.',
          'Emissão de certidões cadastrais.',
          'Edição de atos de caráter normativo e decisão de recursos administrativos.',
          'Assinatura de atestes técnicos comuns.',
        ],
        correctIndex: 2,
        feedback: 'Mnemônico CE-NO-RA (art. 13, Lei 9.784/99): não se delegam Competência Exclusiva, atos Normativos e decisão de Recursos Administrativos.',
      },
      {
        id: 'act-dir3-2',
        type: 'quiz',
        prompt: 'Segundo a Súmula Vinculante 3 do STF, assegura-se contraditório e ampla defesa perante o TCU, EXCETUADA:',
        options: [
          'Tomada de contas especial de contratos.',
          'Apreciação da legalidade do ato de concessão inicial de aposentadoria, reforma e pensão.',
          'Anulação de licitação concluída.',
          'Revisão de aposentadoria após 10 anos de registro.',
        ],
        correctIndex: 1,
        feedback: 'SV 3/STF: excetua-se a apreciação inicial de aposentadoria, reforma e pensão (por ser ato complexo pendente de registro).',
      },
    ],
  },
  {
    id: 'guide-dir-4',
    subjectId: 'direito',
    topicId: 'dir-4',
    editalCode: 'DA 2.1–2.4',
    title: 'Lei nº 8.112/1990: Preliminares, Provimento, Vacância, Direitos e Vantagens',
    subtitle: 'Itens 2.1 a 2.4: arts. 1º–4º, 5º–22 e 24–32 (provimento/posse/exercício), 33–35 (vacância) e 40–115 (direitos, vantagens, licenças e petição)',
    readTimeMin: 16,
    tags: ['Lei 8.112/90', 'Arts. 1º–35', 'Arts. 40–115', 'Licenças'],
    sections: [
      {
        heading: '1. Itens 2.1 e 2.2 — Preliminares (Arts. 1º–4º) e Provimento (Arts. 5º–22 e 24–32)',
        body: 'Atenção: o edital excluiu o art. 23 (vetado na lei) e cobra todos os demais artigos de provimento, posse, exercício e estágio probatório:',
        keyPoints: [
          'Disposições preliminares (arts. 1º–4º): cargo público é conjunto de atribuições e responsabilidades criado por lei; vedada prestação de serviços gratuitos salvo lei.',
          'Requisitos básicos (art. 5º): nacionalidade brasileira, gozo dos direitos políticos, quitação militar/eleitoral, escolaridade, idade mínima 18 anos e aptidão física/mental. Reserva PcD: até 20% das vagas (§ 2º).',
          '7 formas vigentes de provimento (art. 8º): Nomeação (única originária), Promoção, Readaptação, Reversão (retorno do aposentado — por invalidez ou a pedido até 5 anos), Aproveitamento (retorno do disponível), Reintegração (retorno do estável demitido com invalidação judicial/adm.) e Recondução (retorno do estável por inabilitação em estágio probatório ou reintegração do anterior).',
          'Prazos: Posse = 30 dias da publicação (pode por procuração específica!). Exercício = 15 dias da posse (NÃO pode por procuração!). Não tomou posse → ato sem efeito. Não entrou em exercício → exoneração de ofício.',
          'Estágio probatório (art. 20 — 3 anos conforme CF/STJ!): avalia assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade (mnemônico "A DI PRO RE"). Homologado 4 meses antes do fim!',
        ],
      },
      {
        heading: '2. Item 2.3 — Vacância (Arts. 33–35) e Deslocamentos (Arts. 36–37)',
        body: 'A vacância declara o cargo vago. Diferencie bem exoneração (não punitiva) de demissão (penalidade) e remoção de redistribuição:',
        keyPoints: [
          '7 hipóteses de vacância (art. 33): Exoneração, Demissão, Promoção, Readaptação, Aposentadoria, Posse em outro cargo inacumulável e Falecimento.',
          'Promoção e Readaptação são SIMULTANEAMENTE provimento (art. 8º) e vacância (art. 33)!',
          'Exoneração de ofício (art. 34): não satisfez estágio probatório ou tomou posse e não entrou em exercício. Cargo em comissão: exoneração a juízo da autoridade ou a pedido.',
          'Remoção (art. 36): desloca o SERVIDOR no mesmo quadro (a pedido independe do interesse da Adm. para acompanhar cônjuge servidor deslocado, saúde ou processo seletivo). Redistribuição (art. 37): desloca o CARGO para outro órgão do mesmo Poder.',
        ],
      },
      {
        heading: '3. Item 2.4 — Direitos e Vantagens (Arts. 40 a 115)',
        body: 'Memorize o que incorpora vs. indenizações, férias, as 7 licenças do art. 81, concessões do art. 97 e prescrição do direito de petição:',
        keyPoints: [
          'Vencimento (retribuição básica) vs. Remuneração (vencimento + vantagens pecuniárias permanentes — irredutível). Reposições ao erário (art. 46): parcela mínima de 10% da remuneração (Súmula 249/TCU: dispensa reposição de verba recebida de boa-fé por erro interpretativo da Administração!).',
          'Indenizações (art. 51 — NÃO se incorporam): ajuda de custo (até 3 meses na mudança permanente de interesse do serviço), diárias (eventual — devolve em 5 dias se não viajar), transporte e auxílio-moradia.',
          'Gratificações e Adicionais: retribuição função/direção, natalina (13º), adicional noturno (25%, 22h–5h), férias (1/3), insalubridade/periculosidade (não cumuláveis!), hora extra (50%, máx. 2h/dia) e GECC (art. 76-A — encargo de curso ou concurso, máx. 120h/ano!).',
          '7 Licenças (art. 81): doença em família, afastamento do cônjuge, serviço militar, atividade política, capacitação (3 meses a cada 5 anos!), interesses particulares (até 3 anos, SEM remuneração, discricionária — vedada no estágio probatório!) e mandato classista.',
          'Concessões (art. 97): 1 dia (doação de sangue), até 2 dias (eleitor), 8 dias consecutivos (casamento/luto). Direito de petição (art. 110): prescreve em 5 anos (atos de demissão/cassação/interesse patrimonial) ou 120 dias (demais casos).',
        ],
        codeBlock: `MAPA DE PRAZOS E INSTITUTOS — LEI Nº 8.112/1990 (ARTS. 1º–115):
+------------------------------------+-------------------------------------+
| Instituto                          | Regra / Prazo Literal               |
+------------------------------------+-------------------------------------+
| Reserva PcD (art. 5º, § 2º)        | Até 20% das vagas do edital         |
| Posse / Exercício                  | 30 dias (procur. OK) / 15d (s/ proc)|
| Estágio Probatório / Estabilidade  | 3 anos (avaliação 4 meses antes)    |
| Licença Capacitação (art. 87)      | Até 3 meses a cada 5 anos           |
| Licença Interesse Partic. (art.91) | Até 3 anos, s/ remun., ñ no estágio |
| Art. 97 (Sangue / Eleitor / Gala)  | 1 dia / até 2 dias / 8 dias consec. |
| Prescrição Petição (art. 110)      | 5 anos (dem./patr.) | 120d (demais) |
+------------------------------------+-------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Recondução', definition: 'Retorno do servidor estável ao cargo anteriormente ocupado (inabilitação em estágio probatório ou reintegração do anterior).' },
      { term: 'GECC (Art. 76-A)', definition: 'Gratificação por encargo de curso ou concurso (não se incorpora, máx. 120h anuais em regra).' },
      { term: 'Remoção vs. Redistribuição', definition: 'Remoção desloca o servidor no mesmo quadro; Redistribuição desloca o cargo entre órgãos do mesmo Poder.' },
      { term: 'Súmula 249/TCU', definition: 'Dispensa reposição ao erário de valores recebidos de boa-fé por erro escusável de interpretação legal.' },
      { term: 'Licença Capacitação', definition: 'Direito discricionário após cada quinquênio de efetivo exercício para curso de capacitação por até 3 meses remunerados.' },
    ],
    concreteExample: {
      title: 'Estágio Probatório + Posse por Procuração',
      scenario: 'Ana, servidora estável do INSS, é aprovada no BCB. Ela assina a posse por procuração específica no dia 28, assume exercício no dia 10 seguinte, mas não se adapta e quer voltar ao INSS.',
      resolution: '1) Posse por procuração é válida (art. 13, § 3º), e exercício ocorreu em 10 dias (limite 15). 2) Como era estável no cargo federal anterior, pode retornar por RECONDUÇÃO (art. 29) se desistir/inabilitar no estágio probatório (entendimento consolidado no STJ!).',
    },
    fgvTrap: 'NÃO existe "transferência" nem "ascensão" na Lei 8.112/90 (declaradas inconstitucionais pelo STF / SV 43)! E lembre: licença para tratar de interesses particulares não pode ser concedida durante o estágio probatório.',
    activities: [
      {
        id: 'act-dir4-1',
        type: 'quiz',
        prompt: 'Quais duas formas previstas na Lei nº 8.112/1990 figuram SIMULTANEAMENTE como provimento (art. 8º) e como vacância (art. 33)?',
        options: ['Nomeação e Exoneração', 'Promoção e Readaptação', 'Reversão e Reintegração', 'Recondução e Aproveitamento'],
        correctIndex: 1,
        feedback: 'Promoção e Readaptação criam vacância no cargo de origem e provimento no novo cargo simultaneamente.',
      },
      {
        id: 'act-dir4-2',
        type: 'quiz',
        prompt: 'Segundo o art. 46 e a Súmula 249 do TCU, um servidor público que recebeu parcela salarial a maior de boa-fé por erro de interpretação da Administração Pública:',
        options: [
          'Será demitido imediatamente por improbidade.',
          'Fica dispensado de repor os valores recebidos de boa-fé em razão de erro escusável de interpretação.',
          'Deve devolver em parcela única em 24 horas com juros compostos.',
          'Perde o direito às férias anuais.',
        ],
        correctIndex: 1,
        feedback: 'A Súmula 249/TCU (e entendimento repetitivo do STJ, Tema 531) dispensa devolução quando há erro de interpretação da lei e boa-fé do servidor.',
      },
    ],
  },
  {
    id: 'guide-dir-5',
    subjectId: 'direito',
    topicId: 'dir-5',
    editalCode: 'DA 2.5–2.7',
    title: 'Lei nº 8.112/1990: Regime Disciplinar, Seguridade do Servidor e Disposições Gerais',
    subtitle: 'Itens 2.5 a 2.7: arts. 116–142 (rito disciplinar e súmulas), arts. 183–231 (Plano de Seguridade + ADI 6.600/STF) e arts. 236–242',
    readTimeMin: 14,
    tags: ['Arts. 116–142', 'Seguridade 183–231', 'ADI 6.600/STF', 'Arts. 236–242'],
    sections: [
      {
        heading: '1. Item 2.5 — Regime Disciplinar (Arts. 116 a 142) e Jurisprudência',
        body: 'No eixo de Direito Administrativo, o regime disciplinar é cobrado junto ao rito sancionatório e às garantias do contraditório e da ampla defesa (art. 5º, LV da CF).',
        keyPoints: [
          'Proibições graves de demissão (art. 117, IX–XVI): valer-se do cargo, gerência de empresa privada, atuar como procurador/intermediário, receber propina, aceitar comissão de governo estrangeiro, usura, proceder de forma desidiosa e utilizar recursos públicos em fins particulares.',
          'Rito sumário (arts. 133 e 140): aplicado em acumulação ilegal, abandono de cargo e inassiduidade habitual (comissão de 2 servidores estáveis; prazo 30 + 15 dias).',
          'Advertência = 180d | Suspensão (até 90d) = 2 anos | Demissão/Cassação/Destituição = 5 anos (SV 5/STF: advogado facultativo; Súmula 650/STJ: demissão é ato vinculado quando caracterizado o art. 132).',
        ],
      },
      {
        heading: '2. Item 2.6 — Seguridade Social do Servidor (Arts. 183 a 231)',
        body: 'O Plano de Seguridade Social da Lei 8.112/90 visa dar cobertura aos riscos a que estão sujeitos o servidor e sua família, dividindo os benefícios em dois grupos expressos no art. 185:',
        keyPoints: [
          'Quanto ao SERVIDOR: aposentadoria (regras constitucionais do art. 40 + EC 103/2019), auxílio-natalidade, salário-família, licença para tratamento de saúde, licença à gestante/adotante/paternidade, licença por acidente em serviço, assistência à saúde e garantia de condições de trabalho.',
          'Quanto ao DEPENDENTE: pensão (vitalícia/temporária conforme idade/condição — art. 222), auxílio-funeral (1 mês da remuneração/provento, pago em 48h por rito sumaríssimo!), auxílio-reclusão e assistência à saúde.',
          'Auxílio-natalidade (art. 196): valor equivalente ao menor vencimento do serviço público (+50% por nascituro no parto múltiplo), devido inclusive ao cônjuge/companheiro servidor se a parturiente não for servidora.',
          'Licenças (arts. 207–210 + ADI 6.600/STF): gestante 120 dias (+60 via programa = 180d). Adotante: o STF equiparou integralmente os prazos da licença à adotante/gestante independentemente da idade da criança (120 + 60 dias!). Paternidade: 5 dias (+15 = 20d).',
          'Acidente em serviço (art. 212): dano físico ou mental ligado mediata/imediatamente às atribuições, inclusive agressão no trabalho ou percurso residência-trabalho (prova em 10 dias!).',
        ],
      },
      {
        heading: '3. Item 2.7 — Disposições Gerais (Arts. 236 a 242)',
        body: 'Os artigos finais trazem datas, contagem de prazos e direitos coletivos frequentemente cobrados em assertivas literais da FGV:',
        keyPoints: [
          'Art. 236: o Dia do Servidor Público é comemorado em 28 de outubro.',
          'Art. 238: os prazos previstos nesta Lei contam-se em DIAS CORRIDOS, excluindo-se o dia do começo e incluindo-se o do vencimento (prorroga para o 1º dia útil seguinte se cair em dia sem expediente!).',
          'Art. 239: proibição de discriminação de filiação sindical, política ou religiosa.',
          'Art. 240: livre associação sindical — direito de ser representado pelo sindicato (inclusive como substituto processual), inamovibilidade do dirigente sindical até 1 ano após mandato (salvo a pedido) e desconto em folha das mensalidades.',
          'Art. 242: consideram-se da família do servidor (além de cônjuge/filhos) quaisquer pessoas que vivam às suas expensas e constem do assentamento individual.',
        ],
        codeBlock: `DIVISÃO OFICIAL DO ART. 185 (SEGURIDADE) + ART. 238 (PRAZOS):
+---------------------------------+----------------------------------------+
| Benefícios QUANTO AO SERVIDOR   | Benefícios QUANTO AO DEPENDENTE        |
+---------------------------------+----------------------------------------+
| • Aposentadoria                 | • Pensão (vitalícia ou temporária)     |
| • Auxílio-NATALIDADE            | • Auxílio-FUNERAL (1 mês, pago em 48h) |
| • SALÁRIO-FAMÍLIA               | • Auxílio-RECLUSÃO                     |
| • Licenças saúde/gest./patern.  | • Assistência à saúde                  |
| • Licença acidente em serviço   |                                        |
+---------------------------------+----------------------------------------+
Contagem de prazos (art. 238): DIAS CORRIDOS (≠ CPC, que usa dias úteis!)`,
      },
    ],
    glossary: [
      { term: 'Auxílio-Funeral (Art. 226)', definition: 'Equivalente a 1 mês da remuneração ou provento; pago em 48 horas por processo sumaríssimo à família.' },
      { term: 'Rito Sumário (Art. 133/140)', definition: 'Procedimento abreviado (30+15d, 2 servidores estáveis) para acumulação ilegal, abandono e inassiduidade.' },
      { term: 'Contagem de Prazos (Art. 238)', definition: 'Em dias corridos, excluindo o dia inicial e incluindo o final (prorrogação se sem expediente).' },
      { term: 'Licença à Adotante (STF)', definition: 'Equiparada à licença à gestante (120 + 60 dias), sem diferenciação por idade da criança adotada.' },
    ],
    concreteExample: {
      title: 'Diferenciação de Benefícios + Licença Adotante',
      scenario: 'Uma servidora adota uma criança de 6 anos e questiona se terá apenas 30 dias de licença e se o salário-família é benefício "quanto ao dependente".',
      resolution: '1) Pelo STF (ADI 6.600 / RE 778.889), os prazos de licença à adotante NÃO podem variar conforme a idade da criança — equipara-se integralmente à licença-gestante (120+60 dias). 2) Na literalidade do art. 185, I, "c", o salário-família é benefício QUANTO AO SERVIDOR!',
    },
    fgvTrap: 'Cuidado clássico: na Lei 8.112/90 os prazos são em DIAS CORRIDOS (art. 238) — não confunda com o CPC/2015, que conta prazos processuais em dias úteis!',
    activities: [
      {
        id: 'act-dir5-1',
        type: 'quiz',
        prompt: 'De acordo com o art. 185 da Lei nº 8.112/1990, assinale o benefício classificado expressamente como "quanto ao dependente":',
        options: ['Auxílio-natalidade', 'Salário-família', 'Auxílio-funeral', 'Licença por acidente em serviço'],
        correctIndex: 2,
        feedback: 'Art. 185, II: pensão, auxílio-funeral, auxílio-reclusão e assistência à saúde são benefícios quanto ao dependente.',
      },
      {
        id: 'act-dir5-2',
        type: 'quiz',
        prompt: 'O prazo de recurso ou petição previsto na Lei nº 8.112/1990 (art. 238) conta-se em:',
        options: [
          'Dias úteis exclusivamente.',
          'Dias corridos, excluindo o dia do começo e incluindo o do vencimento.',
          'Semanas cheias sempre iniciando na segunda-feira.',
          'Dias úteis apenas para servidores estáveis.',
        ],
        correctIndex: 1,
        feedback: 'Art. 238: contagem em dias corridos, excluindo-se o dia do começo e incluindo-se o do vencimento (prorroga se não houver expediente).',
      },
    ],
  },

  // ===================== GESTÃO PÚBLICA (4 BLOCOS — ITENS 1 A 9) =====================
  {
    id: 'guide-gp-1',
    subjectId: 'gestao_publica',
    topicId: 'gp-1',
    editalCode: 'GP 1',
    title: 'Estado, Governo e Sociedade: Evolução, Formação do Brasil e Sistemas de Governo',
    subtitle: 'Item 1: conceito e evolução do Estado contemporâneo, formação histórica do Estado brasileiro e formas/sistemas de governo',
    readTimeMin: 13,
    tags: ['Estado', 'Governo', 'Formação Brasil', 'Presidencialismo'],
    sections: [
      {
        heading: '1. Estado vs. Governo vs. Administração Pública e Evolução Contemporânea',
        body: 'Entender a separação entre instituições permanentes (Estado) e cúpula diretiva temporária (Governo) é chave na gestão pública moderna:',
        keyPoints: [
          'Estado: pessoa jurídica territorial soberana composta por 3 elementos — Povo, Território e Governo Soberano (finalidade: bem comum).',
          'Governo: cúpula política transitória eleita que estabelece diretrizes e prioridades estratégicas.',
          'Administração Pública: aparelho técnico permanente que executa as políticas públicas e presta serviços à sociedade.',
          'Evolução histórica: Estado Absolutista → Estado Liberal (séc. XIX, Estado mínimo / direitos de 1ª dimensão) → Estado Social / Welfare State (séc. XX, intervencionista / direitos sociais) → Estado Regulador / Gerencial (foco em eficiência, regulação e parcerias).',
        ],
      },
      {
        heading: '2. Aspectos Fundamentais da Formação do Estado Brasileiro',
        body: 'A construção do aparelho estatal brasileiro explica a convivência histórica entre traços patrimonialistas, burocráticos e gerenciais:',
        keyPoints: [
          'Colônia e Império (1822): Estado Unitário centralizado com Poder Moderador, forte patrimonialismo ("estamento burocrático" — Raymundo Faoro).',
          'República Velha (1889–1930): adoção do Federalismo e Presidencialismo, mas dominada pelo coronelismo e política dos governadores.',
          'Era Vargas (1930–1945): industrialização, criação do DASP (1936/1938) — primeira grande reforma burocrática baseada em mérito e concurso.',
          'Decreto-Lei nº 200/1967: descentralização funcional (expansão de autarquias, fundações, EP e SEM), seguida da CF/88 (redemocratização e proteção social) e do PDRAE (1995 — reforma gerencial).',
        ],
      },
      {
        heading: '3. Teorias das Formas de Estado, Formas e Sistemas de Governo',
        body: 'Não confunda as três classificações clássicas da ciência política cobradas em todas as provas da FGV:',
        keyPoints: [
          'Forma de Estado (distribuição territorial do poder): Unitário (1 poder central), Federação (autonomia política dos entes + indissolubilidade — Brasil!) e Confederação (união dissolúvel por tratado).',
          'Forma de Governo (investidura e duração do poder): República (eletividade, temporariedade e prestação de contas — Brasil!) vs. Monarquia (hereditariedade e vitaliciedade).',
          'Sistema de Governo (relação Executivo × Legislativo): Presidencialismo (Presidente acumula Chefia de Estado e Governo — Brasil!), Parlamentarismo (chefias separadas; gabinete depende da confiança do Parlamento) e Semipresidencialismo (ex.: França/Portugal).',
          'Regime político brasileiro: Democracia Semidireta / Participativa (representantes eleitos + plebiscito [prévio], referendo [posterior] e iniciativa popular).',
        ],
        codeBlock: `MATRIZ POLÍTICA DO ESTADO BRASILEIRO (CF/88):
+-----------------------+-----------------------------------------------+
| Classificação         | Modelo Adotado no Brasil                      |
+-----------------------+-----------------------------------------------+
| Forma de Estado       | FEDERAÇÃO (cláusula pétrea; indissolúvel)     |
| Forma de Governo      | REPÚBLICA (eletiva, temporária, responsável)  |
| Sistema de Governo    | PRESIDENCIALISMO (Estado + Governo juntos)    |
| Regime Político       | Democracia Semidireta (repr. + participativa) |
+-----------------------+-----------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Estamento Burocrático', definition: 'Conceito de Raymundo Faoro sobre a elite administrativa brasileira historicamente ligada ao poder estatal patrimonial.' },
      { term: 'Welfare State', definition: 'Estado de Bem-Estar Social caracterizado pela oferta ampla de saúde, educação, previdência e seguridade.' },
      { term: 'Plebiscito vs. Referendo', definition: 'Plebiscito = consulta popular prévia à norma; Referendo = consulta posterior que confirma ou rejeita o ato.' },
      { term: 'Autonomia vs. Soberania', definition: 'A República Federativa (União no plano externo) tem soberania; Estados, DF e Municípios têm autonomia.' },
    ],
    concreteExample: {
      title: 'Instituição de Estado × Variações de Governo',
      scenario: 'O Banco Central tem mandatos fixos de Presidente e Diretores não coincidentes com o mandato presidencial (LC 179/2021).',
      resolution: 'O desenho institucional fortalece o BCB como órgão de ESTADO (técnico e permanente), reduzindo interferências transitórias de GOVERNO.',
    },
    fgvTrap: 'Plebiscito vem antes ("PRÉ-biscito"); Referendo vem depois para referendar! E lembre: República ≠ Federação — é possível ter República Unitária (ex.: França) ou Monarquia Federativa (ex.: Canadá/Austrália).',
    activities: [
      {
        id: 'act-gp1-1',
        type: 'quiz',
        prompt: 'Qual marco histórico introduziu no Brasil o Departamento Administrativo do Serviço Público (DASP) como tentativa estruturada de superar o patrimonialismo?',
        options: ['Proclamação da Independência (1822)', 'Era Vargas (anos 1930)', 'PDRAE (1995)', 'Lei Complementar nº 179/2021'],
        correctIndex: 1,
        feedback: 'O DASP foi criado na Era Vargas (1938, a partir da reforma iniciada em 1936) para implantar concurso, mérito e padronização burocrática.',
      },
      {
        id: 'act-gp1-2',
        type: 'quiz',
        prompt: 'A distribuição espacial de poder entre União, Estados, DF e Municípios define o Brasil quanto à FORMA DE ESTADO como:',
        options: ['Estado Unitário', 'Federação', 'Parlamentarismo', 'Confederação'],
        correctIndex: 1,
        feedback: 'Forma de Estado refere-se à organização territorial do poder: o Brasil é uma Federação indissolúvel.',
      },
    ],
  },
  {
    id: 'guide-gp-2',
    subjectId: 'gestao_publica',
    topicId: 'gp-2',
    editalCode: 'GP 2–4',
    title: 'Administração Estratégica, Organização do Estado e Departamentalização',
    subtitle: 'Itens 2, 3 e 4: SWOT, BSC, OKRs, PDCA, 5W2H, Adm. Direta/Indireta/Terceiro Setor, departamentalização, descentralização e desconcentração',
    readTimeMin: 14,
    tags: ['Estratégia 2', 'Organização 3', 'Departamentalização 4', 'Descentralização'],
    sections: [
      {
        heading: '1. Item 2 — Administração Estratégica no Setor Público',
        body: 'O planejamento divide-se em 3 níveis: Estratégico (longo prazo, alta cúpula, institucional), Tático (médio prazo, diretorias/departamentos) e Operacional (curto prazo, tarefas e rotinas).',
        keyPoints: [
          'Identidade estratégica: Missão (razão de existir hoje), Visão (futuro desejado) e Valores (princípios inegociáveis).',
          'Matriz SWOT (FOFA): Forças e Fraquezas (Ambiente INTERNO, controlável) × Oportunidades e Ameaças (Ambiente EXTERNO, não controlável).',
          'BSC (Balanced Scorecard — Kaplan & Norton): 4 perspectivas adaptadas ao setor público — Cidadão/Sociedade (no topo!), Financeira/Orçamentária, Processos Internos e Aprendizado & Crescimento.',
          'Outras ferramentas: 5 Forças de Porter, Escolas de Mintzberg (estratégia deliberada vs. emergente), Ciclo PDCA (melhoria contínua), OKRs (objetivos e resultados-chave) e 5W2H (plano de ação).',
        ],
      },
      {
        heading: '2. Item 3 — Organização do Estado e da Gestão (Adm. Direta, Indireta e Terceiro Setor)',
        body: 'A organização estatal combina órgãos sem personalidade própria com entidades autônomas e parcerias civis:',
        keyPoints: [
          'Administração Direta: União, Estados, DF e Municípios (órgãos internos sem personalidade jurídica própria).',
          'Administração Indireta (personalidade própria — controle finalístico/tutela, SEM hierarquia!): Autarquias (direito público, criadas por lei — ex.: BCB autarquia especial, INSS), Fundações Públicas, Empresas Públicas (100% capital público, direito privado — ex.: Caixa) e Sociedades de Economia Mista (maioria pública com voto, S.A. — ex.: BB).',
          'Agências Reguladoras (autarquias especiais com autonomia reforçada e mandatos fixos) vs. Agências Executivas (qualificação temporária via contrato de gestão — art. 37, § 8º).',
          'Terceiro Setor (fora do Estado): OS (contrato de gestão — Lei 9.637/98), OSCIP (termo de parceria — Lei 9.790/99) e MROSC (Lei 13.019/14).',
        ],
      },
      {
        heading: '3. Item 4 — Departamentalização, Descentralização e Desconcentração',
        body: 'Estruturas organizacionais definem como tarefas e autoridade são agrupadas e delegadas.',
        keyPoints: [
          'Desconcentração = MESMA pessoa jurídica (cria órgãos internos; HÁ hierarquia e subordinação!). Descentralização = OUTRA pessoa jurídica (por outorga legal → Adm. Indireta; por delegação contratual → concessionárias/permissionárias; NÃO há hierarquia!).',
          'Tipos de Departamentalização: Funcional (especialização técnica), Geográfica/Territorial (regionais do BCB!), por Produto/Serviço, por Clientes, por Processos, por Projetos e Matricial (híbrida: dupla subordinação — quebra unidade de comando!).',
          'Amplitude de controle: quantidade de subordinados diretos. Maior amplitude = estrutura achatada (mais ágil); menor amplitude = estrutura verticalizada (mais níveis hierárquicos).',
        ],
        codeBlock: `DIFERENÇA DE PROVA — DESCONCENTRAÇÃO × DESCENTRALIZAÇÃO:
+---------------------+-----------------------------+-----------------------------+
| Critério            | DESCONCENTRAÇÃO (Órgãos)    | DESCENTRALIZAÇÃO (Entidades)|
+---------------------+-----------------------------+-----------------------------+
| Pessoa Jurídica     | MESMA PJ (ex.: União)       | OUTRA PJ (ex.: BCB, Caixa)  |
| Vínculo             | HIERARQUIA / subordinação   | TUTELA / vinculação finalís.|
| Criação de          | Ministérios, Deptos., Deleg.| Autarquia, EP, SEM, Conces. |
+---------------------+-----------------------------+-----------------------------+
Mnemônico: desCOncentração = Cria Órgãos | desCEntralização = Cria Entidades`,
      },
    ],
    glossary: [
      { term: 'BSC no Setor Público', definition: 'Balanced Scorecard adaptado: coloca a missão/valor ao cidadão acima da perspectiva orçamentária.' },
      { term: 'Outorga vs. Delegação', definition: 'Outorga transfere titularidade + execução por lei (Adm. Indireta). Delegação transfere só execução por contrato/ato (concessão/permissão).' },
      { term: 'Estrutura Matricial', definition: 'Combina departamentalização funcional com projetos; gera dupla subordinação e exige boa gestão de conflitos.' },
      { term: 'Amplitude de Controle', definition: 'Número de subordinados que se reportam diretamente a um mesmo gestor.' },
    ],
    concreteExample: {
      title: 'Identificando o Tipo de Organização no BCB',
      scenario: 'A criação de um novo departamento interno no Banco Central em Brasília difere da criação de uma nova autarquia pela União.',
      resolution: 'Departamento interno dentro do BCB = DESCONCENTRAÇÃO (mesma PJ, com hierarquia). Criação de autarquia pela União = DESCENTRALIZAÇÃO por outorga (nova PJ, apenas vinculação/tutela).',
    },
    fgvTrap: 'Na Administração Indireta (ex.: União × BCB ou União × Caixa), NÃO existe relação de hierarquia nem subordinação — existe apenas controle finalístico (supervisão ministerial ou tutela)!',
    activities: [
      {
        id: 'act-gp2-1',
        type: 'quiz',
        prompt: 'A criação de gerências regionais do Banco Central em diferentes capitais brasileiras exemplifica, respectivamente, qual fenômeno estrutural e qual departamentalização?',
        options: [
          'Descentralização por outorga e departamentalização matricial.',
          'Desconcentração e departamentalização geográfica (territorial).',
          'Privatização e departamentalização por clientes.',
          'Delegação contratual e departamentalização por processo.',
        ],
        correctIndex: 1,
        feedback: 'Criar unidades internas dentro da mesma PJ é desconcentração; dividir por regiões/cidades é departamentalização geográfica.',
      },
      {
        id: 'act-gp2-2',
        type: 'quiz',
        prompt: 'Qual característica é típica da estrutura organizacional MATRICIAL?',
        options: [
          'Elimina completamente projetos temporários.',
          'Preserva unidade de comando absoluta em todos os casos.',
          'Adota dupla subordinação combinando áreas funcionais e projetos.',
          'Aplica-se apenas a pequenas empresas familiares.',
        ],
        correctIndex: 2,
        feedback: 'A estrutura matricial cruza gerência funcional e gerência de projeto, quebrando propositalmente a unidade de comando.',
      },
    ],
  },
  {
    id: 'guide-gp-3',
    subjectId: 'gestao_publica',
    topicId: 'gp-3',
    editalCode: 'GP 5–6',
    title: 'Agentes Públicos e Excelência no Serviço de Atendimento ao Cidadão',
    subtitle: 'Itens 5 e 6: classificação completa dos agentes públicos, normas constitucionais e qualidade no atendimento (Lei nº 13.460/17 e Decreto nº 9.094/17)',
    readTimeMin: 12,
    tags: ['Agentes Públicos 5', 'Atendimento 6', 'Lei 13.460/17', 'Simplifique'],
    sections: [
      {
        heading: '1. Item 5 — Agentes Públicos e Normas Constitucionais/Legais Aplicáveis',
        body: 'Agente público é gênero amplo (cf. art. 2º da Lei de Improbidade) que engloba toda pessoa física que exerce função pública, definitiva ou transitoriamente, com ou sem remuneração:',
        keyPoints: [
          'Agentes Políticos: titulares de cargos estruturais da cúpula estatal (Presidente, Governadores, Parlamentares, Ministros, Magistrados, Membros do MP e TC).',
          'Agentes Administrativos (servidores em sentido amplo): Estatutários (cargo efetivo/comissão, Lei 8.112/90), Empregados Públicos (CLT em estatais) e Temporários (art. 37, IX, contrato administrativo por excepcional interesse público).',
          'Militares (Forças Armadas, PMs e Bombeiros — regime próprio estatutário).',
          'Particulares em Colaboração com o Poder Público: honoríficos/requisitados (mesários, jurados), delegados (concessionárias, notários/cartórios) e credenciados (médicos conveniados ao SUS).',
        ],
      },
      {
        heading: '2. Item 6 — Qualidade no Atendimento ao Cidadão (Modelo SERVQUAL)',
        body: 'A gestão pública moderna migrou da visão do cidadão como mero "administrado" passivo para usuário titular de direitos de qualidade e resposta tempestiva:',
        keyPoints: [
          '5 dimensões da qualidade em serviços (SERVQUAL — Parasuraman): Confiabilidade (entregar o prometido sem erros), Presteza/Responsividade (prontidão e agilidade), Segurança/Garantia (competência e confiança), Empatia (atenção individualizada) e Tangibilidade (instalações, site acessível e documentos claros).',
          'Escuta ativa, linguagem simples (sem juridiquês desnecessário), acessibilidade (LBI — Lei 13.146/2015) e atendimento omnichannel (presencial + digital integrado).',
        ],
      },
      {
        heading: '3. Marco Legal: Lei nº 13.460/2017 e Decreto nº 9.094/2017 (Simplifique!)',
        body: 'As duas normas estruturam os direitos básicos do usuário dos serviços públicos federais e a desburocratização:',
        keyPoints: [
          'Diretrizes da Lei nº 13.460/2017 (art. 5º): urbanidade, respeito, acessibilidade, cortesia, presunção de boa-fé, igualdade, eficiência, segurança e ética.',
          'Carta de Serviços ao Usuário (art. 7º): deve detalhar serviços, requisitos, documentos, etapas, prazos máximos e canais de atendimento/manifestação.',
          'Ouvidoria (prazo legal de resposta conclusiva: 30 dias, prorrogável 1 vez por igual período!) e Conselhos de Usuários (controle social).',
          'Decreto nº 9.094/2017 (Simplifique!): dispensa reconhecimento de firma e autenticação em cartório quando agente público confrontar com o original; proíbe exigir do cidadão documentos que já constem em bases oficiais federais!',
        ],
        codeBlock: `LEI Nº 13.460/2017 & ATENDIMENTO AO CIDADÃO:
+-------------------------------+------------------------------------------+
| Instrumento                   | Função / Prazo Legal                     |
+-------------------------------+------------------------------------------+
| Carta de Serviços ao Usuário  | Requisitos, etapas, prazos e canais      |
| Ouvidoria (resposta concl.)   | Até 30 dias (prorrogável por +30 dias)   |
| Conselho de Usuários          | Acompanhamento e avaliação participativa |
| Simplifique (Dec. 9.094/17)   | Vedado exigir dado já em base federal    |
+-------------------------------+------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Agente Honorífico', definition: 'Cidadão convocado ou designado transitoriamente para função pública relevante sem vínculo empregatício (ex.: mesário, jurado).' },
      { term: 'Carta de Serviços', definition: 'Documento público obrigatório que explica de forma clara como acessar serviços, prazos e direitos do usuário.' },
      { term: 'Presunção de Boa-Fé', definition: 'Diretriz legal que inibe exigências excessivas de certidões/reconhecimento de firma sem indício de fraude.' },
      { term: 'SERVQUAL', definition: 'Modelo que avalia qualidade de serviços em 5 dimensões: confiabilidade, presteza, segurança, empatia e tangibilidade.' },
    ],
    concreteExample: {
      title: 'Simplifique! e Ouvidoria na Prática',
      scenario: 'Um cidadão pede esclarecimento na ouvidoria do BCB e um setor exige que ele traga certidão impressa de outro órgão federal já acessível online.',
      resolution: '1) A exigência de documento já disponível em base oficial federal viola o Decreto nº 9.094/2017 (deve-se obter diretamente!). 2) A Ouvidoria deve dar resposta conclusiva em até 30 dias (prorrogável uma vez por igual período).',
    },
    fgvTrap: 'Mesários, jurados e concessionários SÃO agentes públicos (categoria: particulares em colaboração com o Poder Público)! Não confunda com "servidor público" em sentido estrito.',
    activities: [
      {
        id: 'act-gp3-1',
        type: 'quiz',
        prompt: 'Nos termos da Lei nº 13.460/2017, qual é o prazo máximo para a Ouvidoria emitir decisão administrativa conclusiva sobre manifestação do usuário?',
        options: [
          '5 dias úteis improrrogáveis.',
          '15 dias corridos sem prorrogação.',
          '30 dias, prorrogável de forma justificada uma única vez por igual período.',
          '90 dias úteis.',
        ],
        correctIndex: 2,
        feedback: 'Art. 16 da Lei nº 13.460/2017: resposta conclusiva em até 30 dias, prorrogável por igual período mediante justificativa expressa.',
      },
      {
        id: 'act-gp3-2',
        type: 'quiz',
        prompt: 'No modelo SERVQUAL de qualidade no atendimento ao cidadão, a disposição imediata em ajudar e atender com agilidade caracteriza a dimensão de:',
        options: ['Tangibilidade', 'Presteza (responsividade)', 'Burocracia weberiana', 'Centralização'],
        correctIndex: 1,
        feedback: 'Presteza/responsividade reflete boa vontade, disponibilidade e rapidez no atendimento às demandas do usuário.',
      },
    ],
  },
  {
    id: 'guide-gp-4',
    subjectId: 'gestao_publica',
    topicId: 'gp-4',
    editalCode: 'GP 7–9',
    title: 'Comunicação, Equipes, Gestão de Conflitos e Governança Pública',
    subtitle: 'Itens 7, 8 e 9: fluxos/barreiras, estágios de Tuckman, Thomas-Kilmann, negociação, Decreto nº 9.203/17 e Modelo das 3 Linhas',
    readTimeMin: 14,
    tags: ['Comunicação 7', 'Conflitos 8', 'Governança 9', 'Decreto 9.203/17'],
    sections: [
      {
        heading: '1. Item 7 — Comunicação Organizacional, Relacionamento e Equipes',
        body: 'Comunicação envolve emissor, codificação, mensagem, canal, decodificação, receptor, ruído e feedback. No setor público, ela conecta tanto o ambiente interno (servidores) quanto o externo (sociedade, imprensa, órgãos de controle).',
        keyPoints: [
          'Fluxos: Descendente (chefia → subordinados), Ascendente (subordinados → chefia), Horizontal/Lateral (entre pares) e Diagonal (entre áreas e níveis diferentes).',
          'Barreiras: Semântica (jargões/ambiguidade), Psicológica (preconceito/desconfiança), Física (ruído), Fisiológica e Filtragem (manipular informação para agradar o superior).',
          'Grupo vs. Equipe: grupo soma esforços individuais; equipe tem responsabilidade compartilhada, metas comuns e sinergia positiva.',
          'Estágios de desenvolvimento de equipes (Tuckman): Formação (Forming) → Conflito/Tormenta (Storming) → Normatização (Norming) → Desempenho (Performing) → Encerramento (Adjourning).',
        ],
      },
      {
        heading: '2. Item 8 — Gestão de Conflitos e Negociação',
        body: 'A visão contemporânea (interacionista) entende que conflito em nível adequado estimula criatividade e evita acomodação (groupthink).',
        keyPoints: [
          'Conflito funcional (construtivo — melhora desempenho) × conflito disfuncional (destrutivo — gera hostilidade e perda de foco).',
          '5 estilos de Thomas-Kilmann (Assertividade × Cooperatividade): Competição (alta assert./baixa coop. — ganha-perde), Colaboração (alta em ambas — ganha-ganha), Compromisso (intermediário — concessões mútuas), Evitação (baixa em ambas — adia/foge) e Acomodação (baixa assert./alta coop. — cede para manter harmonia).',
          'Negociação distributiva (soma zero / "bolo fixo") vs. integrativa (soma positiva / interesses comuns). Meios consensuais: Mediação (terceiro facilita diálogo), Conciliação (terceiro pode sugerir soluções) e Arbitragem (terceiro decide).',
        ],
      },
      {
        heading: '3. Item 9 — Governança na Gestão Pública (Decreto nº 9.203/2017 e 3 Linhas)',
        body: 'A governança pública resolve o conflito de agência (sociedade = principal; gestores = agentes) assegurando que o Estado entregue valor público com integridade.',
        keyPoints: [
          'Definição legal (Decreto nº 9.203/2017): conjunto de mecanismos de LIDERANÇA, ESTRATÉGIA e CONTROLE postos em prática para AVALIAR, DIRECIONAR e MONITORAR a gestão.',
          'Princípios (art. 3º): capacidade de resposta, integridade, confiabilidade, melhoria regulatória, prestação de contas e responsabilidade (accountability) e transparência.',
          'Accountability em 3 dimensões: horizontal (controles recíprocos entre órgãos — TCU/CGU/MP), vertical (voto/eleições) e societal (sociedade civil/imprensa/conselhos).',
          'Modelo das 3 Linhas (IIA): 1ª Linha (gestores operacionais que geram e controlam riscos diários); 2ª Linha (compliance, gestão de riscos e controles internos); 3ª Linha (Auditoria Interna independente).',
        ],
        codeBlock: `THOMAS-KILMANN (CONFLITOS) + DECRETO Nº 9.203/2017 (GOVERNANÇA):
+-----------------------+--------------+----------------+--------------------+
| Estilo de Conflito    | Assertiv.    | Cooperativ.    | Resultado Típico   |
+-----------------------+--------------+----------------+--------------------+
| Colaboração           | Alta         | Alta           | Ganha-Ganha        |
| Competição            | Alta         | Baixa          | Ganha-Perde        |
| Compromisso           | Média        | Média          | Concessão mútua    |
| Acomodação            | Baixa        | Alta           | Cede ao outro      |
| Evitação              | Baixa        | Baixa          | Adia / Foge        |
+-----------------------+--------------+----------------+--------------------+
Governança (Avaliar, Direcionar, Monitorar) ≠ Gestão (Planejar, Executar, Controlar)`,
      },
    ],
    glossary: [
      { term: 'Filtragem', definition: 'Barreira na comunicação onde o emissor distorce ou omite fatos negativos ao reportar ao superior.' },
      { term: 'Accountability', definition: 'Dever contínuo de transparência, prestação de contas e responsabilização pelos atos e resultados públicos.' },
      { term: 'Teoria da Agência', definition: 'Explica o desalinhamento potencial entre quem detém o interesse (principal/sociedade) e quem gerencia (agente/gestor).' },
      { term: 'Conflito Funcional', definition: 'Divergência construtiva focada em tarefas/ideias que melhora decisões e combate conformismo.' },
    ],
    concreteExample: {
      title: 'As 3 Linhas na Governança Pública',
      scenario: 'O setor de contratos confere notas fiscais antes de pagar (A); o escritório de compliance define políticas de integridade (B); a auditoria interna avalia de forma independente todo o processo (C).',
      resolution: 'A = 1ª Linha (gestão operacional). B = 2ª Linha (suporte/risco/conformidade). C = 3ª Linha (auditoria interna independente).',
    },
    fgvTrap: 'Governança NÃO executa rotinas operacionais! Segundo o TCU e o Decreto 9.203/2017, Governança AVALIA, DIRECIONA e MONITORA (mecanismos: Liderança, Estratégia e Controle), enquanto Gestão EXECUTA.',
    activities: [
      {
        id: 'act-gp4-1',
        type: 'quiz',
        prompt: 'No modelo de Thomas-Kilmann, o estilo que busca solução integrativa ("ganha-ganha") com alta assertividade e alta cooperatividade é:',
        options: ['Compromisso', 'Acomodação', 'Colaboração', 'Evitação'],
        correctIndex: 2,
        feedback: 'Colaboração combina alta assertividade e alta cooperatividade para atender plenamente os interesses de ambas as partes.',
      },
      {
        id: 'act-gp4-2',
        type: 'quiz',
        prompt: 'A prestação de contas exercida pela fiscalização mútua entre Poderes e órgãos de controle estatais (ex.: TCU fiscalizando o Executivo) classifica-se como accountability:',
        options: ['Vertical', 'Horizontal', 'Informal', 'Pessoal'],
        correctIndex: 1,
        feedback: 'Accountability horizontal ocorre entre órgãos/instituições de igual estatura institucional (freios e contrapesos). Vertical = voto eleitoral; Societal = sociedade civil.',
      },
    ],
  },

  // ===================== GESTÃO DE PESSOAS (4 BLOCOS — ITENS 1 A 8) =====================
  {
    id: 'guide-gpe-1',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-1',
    editalCode: 'GPE 1–2',
    title: 'Modelos de Administração Pública, Papéis do Estado e Papel Estratégico do RH',
    subtitle: 'Itens 1 e 2: patrimonialista, burocrático (Weber/disfunções), NGP/PDRAE (4 setores) e os 4 papéis estratégicos de Dave Ulrich',
    readTimeMin: 13,
    tags: ['Patrimonialismo', 'Burocracia', 'NGP/PDRAE', 'Dave Ulrich'],
    sections: [
      {
        heading: '1. Item 1 — Modelos de Administração Pública e os 4 Setores do PDRAE',
        body: 'Na história administrativa do Brasil, nenhum modelo eliminou totalmente o anterior — há camadas sobrepostas até hoje:',
        keyPoints: [
          'Patrimonialismo: confusão entre res publica e patrimônio privado; nepotismo, clientelismo, corrupção e prebendas.',
          'Burocracia (Max Weber / DASP 1936): legalidade, impessoalidade, formalismo, hierarquia, meritocracia e controle rígido a priori (meios/processos). Disfunções de Merton: papelório, rigidez, resistência a mudanças e autorreferenciamento.',
          'Nova Gestão Pública / Gerencialismo (PDRAE 1995 — Bresser-Pereira): foco em resultados, controle a posteriori, eficiência, cidadão-usuário e flexibilização administrativa.',
          '4 Setores do Estado no PDRAE: 1) Núcleo Estratégico (propriedade estatal, regime estatutário — ex.: BCB, Presidência, Tribunais), 2) Atividades Exclusivas (estatal — fiscalização/regulação), 3) Serviços Não Exclusivos (publicização p/ OS — saúde/educação/cultura) e 4) Produção para o Mercado (privatização/estatais).',
          'Novo Serviço Público (Denhardt): enfatiza cidadania democrática, cocriação, governança em rede e valor público (superando a visão simplista de "cidadão-cliente").',
        ],
      },
      {
        heading: '2. Item 2 — Evolução e Papel Estratégico da Área de Recursos Humanos',
        body: 'O RH evoluiu de Departamento Pessoal (folha/ponto) para parceiro estratégico do negócio público, atuando em 6 processos integrados (Chiavenato): Agregar, Aplicar, Recompensar, Desenvolver, Manter e Monitorar pessoas.',
        keyPoints: [
          '4 Papéis Estratégicos de Dave Ulrich (2 eixos: Foco Estratégico/Operacional × Processos/Pessoas):',
          '1) Parceiro Estratégico (Estratégico + Processos): alinha práticas de RH ao planejamento estratégico do órgão.',
          '2) Agente de Mudança (Estratégico + Pessoas): apoia transformação cultural, digital e renovação organizacional.',
          '3) Especialista Administrativo (Operacional + Processos): garante eficiência, folha, cadastros e conformidade legal.',
          '4) Defensor dos Funcionários (Operacional + Pessoas): promove escuta, bem-estar, engajamento e QVT.',
        ],
        codeBlock: `OS 4 PAPÉIS DE DAVE ULRICH + 3 MODELOS PÚBLICOS:
+------------------+--------------------------+---------------------------+
|                  | PROCESSOS                | PESSOAS                   |
+------------------+--------------------------+---------------------------+
| FUTURO/ESTRATÉG. | Parceiro Estratégico     | Agente de Mudança         |
| DIA A DIA/OPERAC.| Especialista Administrat.| Defensor dos Funcionários |
+------------------+--------------------------+---------------------------+
PDRAE (1995): Núcleo Estratégico | Ativ. Exclusivas | Não Exclus. (OS) | Mercado`,
      },
      {
        heading: '3. Os 6 Processos Integrados de Gestão de Pessoas (Chiavenato) e Tendências',
        body: 'Na Gestão Pública orientada a resultados, os subsistemas de RH funcionam em cadeia interdependente para atrair, desenvolver e reter servidores alinhados à missão institucional:',
        keyPoints: [
          'Agregar Pessoas: planejamento de força de trabalho, recrutamento (concurso) e seleção.',
          'Aplicar Pessoas: ambientação/onboarding, desenho de cargos, alocação e avaliação de desempenho.',
          'Recompensar Pessoas: remuneração, benefícios, incentivos e reconhecimento não financeiro.',
          'Desenvolver Pessoas: treinamento, desenvolvimento, educação corporativa (TD&E) e gestão do conhecimento.',
          'Manter Pessoas (higiene, segurança, QVT, clima organizacional) e Monitorar Pessoas (bancos de dados, SIRH e indicadores de RH).',
        ],
      },
    ],
    glossary: [
      { term: 'Autorreferenciamento', definition: 'Disfunção burocrática em que a instituição prioriza suas normas internas em detrimento do cidadão.' },
      { term: 'Publicização', definition: 'Transferência de serviços não exclusivos (hospitais, museus, pesquisa) para entidades públicas não estatais (OS).' },
      { term: 'Controle a Posteriori', definition: 'Característica gerencial: acompanha resultados entregues em vez de fiscalizar apenas carimbos prévios.' },
      { term: 'Novo Serviço Público', definition: 'Abordagem contemporânea centrada em cidadania, diálogo democrático e interesse público cocriado.' },
    ],
    concreteExample: {
      title: 'Modelo Burocrático × Gerencial no Atendimento',
      scenario: 'Antes, o órgão exigia 7 assinaturas prévias antes de comprar toners (demorando 90 dias). Hoje, adota SRP eletrônico monitorando prazo de entrega e satisfação dos setores.',
      resolution: 'Transição do foco rígido nos meios/controle a priori (burocrático) para eficiência e foco nos resultados/controle a posteriori (NGP/gerencial).',
    },
    fgvTrap: 'A Reforma Gerencial (PDRAE) NÃO extingue o concurso público nem a carreira estatutária no Núcleo Estratégico e nas Atividades Exclusivas — pelo contrário, busca profissionalizá-los!',
    activities: [
      {
        id: 'act-gpe1-1',
        type: 'quiz',
        prompt: 'Na matriz de papéis de RH de Dave Ulrich, atuar como "Defensor dos Funcionários" combina quais dois eixos?',
        options: [
          'Foco estratégico e processos.',
          'Foco operacional (dia a dia) e pessoas.',
          'Foco estratégico e lucro.',
          'Fiscalização externa e orçamento.',
        ],
        correctIndex: 1,
        feedback: 'Defensor dos Funcionários situa-se no quadrante Operacional (cotidiano) × Pessoas, ouvindo necessidades e apoiando o engajamento.',
      },
      {
        id: 'act-gpe1-2',
        type: 'quiz',
        prompt: 'No PDRAE (1995), a propriedade estatal exclusiva e a atuação de servidores estatutários concentram-se prioritariamente em quais setores?',
        options: [
          'Produção de bens e serviços para o mercado apenas.',
          'Núcleo Estratégico e Atividades Exclusivas do Estado.',
          'Apenas Organizações Sociais (OS).',
          'Apenas empresas terceirizadas.',
        ],
        correctIndex: 1,
        feedback: 'No PDRAE, Núcleo Estratégico e Atividades Exclusivas permanecem sob propriedade estatal direta (e em regime estatutário).',
      },
    ],
  },
  {
    id: 'guide-gpe-2',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-2',
    editalCode: 'GPE 3–4',
    title: 'Recrutamento, Seleção, Benefícios, Higiene, Segurança e Qualidade de Vida (QVT)',
    subtitle: 'Itens 3 e 4: formas de recrutamento, perfil do posto/candidato (CHA), técnicas seletivas, benefícios, ergonomia/NR-17 e modelo de Walton',
    readTimeMin: 13,
    tags: ['R&S 3', 'CHA', 'Benefícios 4', 'QVT/Walton', 'Segurança'],
    sections: [
      {
        heading: '1. Item 3 — Recrutamento, Perfil do Posto/Candidato e Técnicas Seletivas',
        body: 'Recrutamento ATRAI candidatos qualificados (divulgação/abertura do funil); Seleção ESCOLHE os mais aderentes ao posto (processo de comparação e decisão).',
        keyPoints: [
          'Recrutamento Interno (transferência/promoção): econômico, rápido, motiva a equipe, mas pode causar "endogamia" (mesmas ideias, falta de renovação) e conflito se falhar o mérito. Externo: renova cultura e traz diversidade, porém mais caro e lento. Misto: combina ambos.',
          'Perfil do Posto (descrição/análise de cargo — tarefas e requisitos) × Perfil do Candidato (competências individuais — CHA: Conhecimento, Habilidade e Atitude).',
          'Técnicas seletivas: provas de conhecimento (objetivas/discursivas), testes psicométricos (aptidão) e de personalidade, entrevistas estruturadas/comportamentais (método STAR: Situação, Tarefa, Ação, Resultado), dinâmicas de grupo e provas situacionais/assessment.',
          'No setor público, cargos efetivos exigem concurso público (recrutamento externo constitucional), mas designações internas/funções comissionadas aplicam seleção interna por competências.',
        ],
      },
      {
        heading: '2. Item 4 — Benefícios, Higiene e Segurança no Trabalho',
        body: 'Recompensas não salariais e ambiente seguro reduzem rotatividade, afastamentos e custos ocultos:',
        keyPoints: [
          'Benefícios: Legais (exigidos por lei — férias, 13º, auxílio-natalidade) vs. Espontâneos (plano complementar, auxílio-creche). Por natureza: assistenciais, recreativos e supletivos (transporte, alimentação). Planos flexíveis permitem escolha individual.',
          'Higiene do Trabalho (medicina preventiva): controla condições ambientais que causam doenças ocupacionais (iluminação, ruído, temperatura, ergonomia — NR-17).',
          'Segurança do Trabalho: medidas técnicas, educacionais e médicas para prevenir acidentes (EPI = equipamento individual; EPC = proteção coletiva — prioridade ao EPC!; CIPA).',
        ],
      },
      {
        heading: '3. Qualidade de Vida no Trabalho (QVT) — 8 Critérios de Richard Walton',
        body: 'QVT vai além de "mesa de pingue-pongue": envolve saúde física, mental, organização saudável do trabalho e sentido na função.',
        keyPoints: [
          '8 critérios clássicos de Walton: 1) Compensação justa e adequada; 2) Condições de segurança e saúde no trabalho; 3) Oportunidade imediata de uso e desenvolvimento de capacidades; 4) Oportunidade futura de crescimento e segurança; 5) Integração social na organização; 6) Constitucionalismo (respeito a direitos, privacidade e livre expressão!); 7) Trabalho e espaço total de vida (equilíbrio trabalho × família); 8) Relevância social da vida no trabalho (orgulho do serviço público).',
          'Dimensões de Hackman & Oldham: variedade de habilidades, identidade da tarefa, significado da tarefa, autonomia e feedback.',
        ],
        codeBlock: `MAPA RÁPIDO — R&S E OS 8 CRITÉRIOS DE WALTON (QVT):
+--------------------------+---------------------------------------------+
| Técnica de Seleção       | O que Avalia / Vantagem                     |
+--------------------------+---------------------------------------------+
| Entrevista Estruturada   | Roteiro fixo = maior validade/comparabilidade|
| Método STAR              | Evidência de comportamento real passado     |
| Teste Situacional        | Simula problema real do cargo               |
+--------------------------+---------------------------------------------+
Walton (QVT): Remuneração | Saúde/Segurança | Capacidades | Crescimento |
              Integração | Constitucionalismo | Equilíbrio | Relevância Social`,
      },
    ],
    glossary: [
      { term: 'Endogamia Organizacional', definition: 'Efeito colateral do recrutamento exclusivamente interno: repetição de vícios culturais e falta de inovação.' },
      { term: 'Método STAR', definition: 'Roteiro de entrevista por competências (Situação, Tarefa, Ação e Resultado) baseado em fatos reais.' },
      { term: 'Constitucionalismo (Walton)', definition: 'Critério de QVT referente à proteção de direitos trabalhistas, privacidade, equidade e tratamento justo.' },
      { term: 'EPC vs. EPI', definition: 'EPC protege o coletivo (ex.: ventilação, extintor); EPI protege individualmente — EPC tem prioridade!' },
    ],
    concreteExample: {
      title: 'Higiene vs. Segurança do Trabalho',
      scenario: 'Ações em um órgão: (A) ajustar altura de monitores e iluminação para evitar LER/DORT; (B) instalar piso antiderrapante e sinalizar saídas de emergência.',
      resolution: '(A) Higiene do Trabalho / Ergonomia (previne doenças ocupacionais — NR-17). (B) Segurança do Trabalho (previne acidentes imediatos).',
    },
    fgvTrap: 'NÃO confunda Recrutamento (comunicação/atração — amplia candidatos) com Seleção (triagem/decisão — escolhe o mais aderente)! E lembre: "constitucionalismo" em QVT de Walton refere-se a respeito a direitos e regras internas justas, não apenas à CF/88!',
    activities: [
      {
        id: 'act-gpe2-1',
        type: 'quiz',
        prompt: 'No modelo de Qualidade de Vida no Trabalho (QVT) de Richard Walton, o respeito à privacidade do trabalhador, à equidade interna e à liberdade de expressão corresponde ao critério de:',
        options: ['Compensação justa', 'Constitucionalismo', 'Relevância social', 'Recrutamento misto'],
        correctIndex: 1,
        feedback: 'O critério "Constitucionalismo" de Walton abrange direitos do trabalhador, privacidade, livre expressão e normas justas.',
      },
      {
        id: 'act-gpe2-2',
        type: 'quiz',
        prompt: 'Qual a principal desvantagem apontada pela doutrina para o recrutamento EXCLUSIVAMENTE interno?',
        options: [
          'Custo excessivamente alto de anúncio externo.',
          'Falta de renovação de ideias e preservação de vícios culturais (endogamia).',
          'Desmotivação dos servidores já existentes.',
          'Lentidão extrema na ambientação.',
        ],
        correctIndex: 1,
        feedback: 'Recrutamento interno é rápido e motiva, mas restringe a entrada de novas perspectivas (endogamia/conservadorismo).',
      },
    ],
  },
  {
    id: 'guide-gpe-3',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-3',
    editalCode: 'GPE 5–6',
    title: 'Gestão de Desempenho, Métodos, Vieses, Motivação e Foco em Resultados',
    subtitle: 'Itens 5 e 6: métodos avaliativos, erros de avaliação, feedback, teorias motivacionais, equipes de alto desempenho, SMART/OKRs e PGD',
    readTimeMin: 15,
    tags: ['Desempenho 5', 'Vieses', 'Motivação', 'Resultados 6', 'PGD'],
    sections: [
      {
        heading: '1. Item 5 — Métodos de Avaliação de Desempenho e Vieses Avaliativos',
        body: 'Avaliação é o momento de mensuração; Gestão de Desempenho é o ciclo contínuo (planejar metas, acompanhar, dar feedback, avaliar e desenvolver).',
        keyPoints: [
          'Escala Gráfica: notas/conceitos em fatores — simples e barata, mas muito sujeita a subjetividade e efeito halo.',
          'Escolha Forçada: blocos de frases positivas/negativas — REDUZ fortemente o efeito halo e a subjetividade, mas é difícil de montar e limita o feedback.',
          'Pesquisa de Campo (especialista entrevista gestor — profunda e cara), Incidentes Críticos (registra extremos positivos/negativos) e Comparação aos Pares.',
          'Avaliação 360° (múltiplas fontes: chefia, pares, subordinados, autoavaliação e clientes) — excelente para desenvolvimento e visão ampla.',
          'Principais vieses: Efeito Halo (1 ponto bom eleva tudo) / Horn (1 ponto ruim derruba tudo), Tendência Central (todos na média), Leniência (notas altas), Severidade (rigor excessivo), Recenticidade (só últimos dias), Primazia (1ª impressão), Contraste e Semelhança (favorece parecidos consigo).',
        ],
      },
      {
        heading: '2. Feedback, Reconhecimento (Teorias Motivacionais) e Equipes',
        body: 'Equipes de alto desempenho dependem de feedback claro, segurança psicológica, metas compartilhadas e motivação consistente:',
        keyPoints: [
          'Feedback eficaz (modelo SBI — Situação, Comportamento, Impacto): específico, oportuno, baseado em fatos observáveis (não na personalidade!), equilibrado e orientado a plano de ação.',
          'Janela de Johari: 4 áreas (Aberta, Cega — reduzida com feedback!, Oculta e Desconhecida).',
          'Maslow (5 necessidades: fisiológicas → segurança → sociais → estima → autorrealização). Herzberg (2 fatores): Higiênicos (salário, ambiente, políticas — evitam INSATISFAÇÃO, mas não motivam!) vs. Motivacionais (reconhecimento, desafio, autonomia — geram SATISFAÇÃO!).',
          'Expectativa de Vroom (Motivação = Expectância × Instrumentalidade × Valência) e Equidade de Adams (comparação esforço/recompensa com pares).',
        ],
      },
      {
        heading: '3. Item 6 — Gestão de Pessoas com Foco em Resultados (SMART, OKRs e PGD)',
        body: 'No setor público contemporâneo, controla-se a ENTREGA gerada para o cidadão, e não apenas a presença física na cadeira:',
        keyPoints: [
          'Metas SMART: Específicas, Mensuráveis, Atingíveis, Relevantes e Temporais (prazo definido).',
          'OKRs (Objectives and Key Results): objetivo qualitativo inspirador + resultados-chave quantitativos acompanhados trimestralmente.',
          'PGD — Programa de Gestão e Desempenho (Decreto nº 11.072/2022): substitui o controle de frequência/ponto pelo controle de ENTREGAS pactuadas em plano de trabalho (modalidade presencial ou teletrabalho integral/parcial).',
        ],
        codeBlock: `MÉTODOS DE AVALIAÇÃO + DOIS FATORES DE HERZBERG:
+--------------------+----------------------------+-------------------------+
| Método             | Ponto Forte                | Limitação               |
+--------------------+----------------------------+-------------------------+
| Escala Gráfica     | Simples e rápida           | Alto viés/efeito halo   |
| Escolha Forçada    | Reduz efeito halo          | Pouco espaço p/ feedback|
| 360° Graus         | Visão multifonte completa  | Exige maturidade/tempo  |
| Incidentes Crít.   | Fatos reais extremos       | Ignora rotina mediana   |
+--------------------+----------------------------+-------------------------+
Herzberg: Higiênicos (evitam insatisfação) × Motivacionais (geram satisfação)`,
      },
    ],
    glossary: [
      { term: 'Efeito Halo vs. Horn', definition: 'Halo: uma virtude contamina todas as notas para cima. Horn: um defeito contamina todas para baixo.' },
      { term: 'Fatores Higiênicos (Herzberg)', definition: 'Fatores extrínsecos (salário, condições físicas, chefia) cuja ausência gera insatisfação, mas cuja presença só evita insatisfação.' },
      { term: 'Janela de Johari', definition: 'Ferramenta de autoconhecimento; o feedback externo reduz a "Área Cega" do servidor.' },
      { term: 'PGD (Decreto 11.072/22)', definition: 'Programa federal que gerencia servidores por metas e entregas pactuadas, e não por controle de ponto.' },
    ],
    concreteExample: {
      title: 'Teoria dos Dois Fatores + Escolha Forçada',
      scenario: 'Um órgão reforma todo o refeitório e sobe levemente o vale-alimentação, esperando aumentar o engajamento criativo. Enquanto isso, um gestor evita dar notas altas ou baixas a qualquer servidor.',
      resolution: '1) Segundo Herzberg, refeitório e benefícios são fatores HIGIÊNICOS: reduzem reclamações, mas não geram motivação duradoura sozinhos. 2) Notas concentradas no meio = viés de TENDÊNCIA CENTRAL.',
    },
    fgvTrap: 'Na Teoria de Herzberg, salário e condições de trabalho são fatores HIGIÊNICOS (não motivacionais)! Já na Teoria de Vroom, se qualquer um dos 3 fatores (Expectância, Instrumentalidade ou Valência) for zero, a motivação total é ZERO.',
    activities: [
      {
        id: 'act-gpe3-1',
        type: 'quiz',
        prompt: 'Qual método de avaliação de desempenho foi desenvolvido especificamente para reduzir a subjetividade e o efeito halo, obrigando o avaliador a escolher frases em blocos descritivos?',
        options: ['Escala gráfica', 'Escolha forçada', 'Autoavaliação aberta', 'Ranking simples'],
        correctIndex: 1,
        feedback: 'O método da Escolha Forçada neutraliza halo/complacência ao apresentar blocos de frases padronizadas sem revelar diretamente os pesos.',
      },
      {
        id: 'act-gpe3-2',
        type: 'quiz',
        prompt: 'Na Teoria dos Dois Fatores de Herzberg, a ausência de reconhecimento e de desafios estimulantes no trabalho gera:',
        options: [
          'Insatisfação severa (fator higiênico).',
          'Não satisfação (ausência de fator motivacional).',
          'Efeito de contraste.',
          'Tendência central.',
        ],
        correctIndex: 1,
        feedback: 'O oposto de satisfação é NÃO SATISFAÇÃO (ligada aos fatores motivacionais intrínsecos); insatisfação decorre dos higiênicos.',
      },
    ],
  },
  {
    id: 'guide-gpe-4',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-4',
    editalCode: 'GPE 7–8',
    title: 'TD&E (Treinamento, Desenvolvimento e Educação) e Sistemas de Informações de RH',
    subtitle: 'Itens 7 e 8: ciclo de TD&E, LNT, Kirkpatrick + ROI, PNDP (Decreto 9.991/19), bancos de dados de RH, SIRH, indicadores e LGPD',
    readTimeMin: 14,
    tags: ['TD&E 7', 'Kirkpatrick', 'PNDP', 'SIRH 8', 'Indicadores'],
    sections: [
      {
        heading: '1. Item 7 — Conceitos de TD&E, Andragogia e Ciclo Operacional (4 Etapas)',
        body: 'TD&E compõe o sistema integrado de aprendizagem organizacional e educação corporativa:',
        keyPoints: [
          'Treinamento: curto prazo, orientado ao desempenho imediato do CARGO ATUAL. Desenvolvimento: médio/longo prazo, prepara para responsabilidades futuras e carreira. Educação: formação ampla e integral do cidadão/trabalhador.',
          'Andragogia (aprendizagem de adultos): adultos aprendem melhor resolvendo problemas concretos, com autonomia e conexão direta com a prática profissional.',
          '4 Etapas do TD&E: 1) Diagnóstico / LNT (Levantamento de Necessidades em 3 níveis: Organizacional, Tarefas/Operações e Pessoas/Individual) → 2) Desenho/Programação (objetivos, conteúdo, modalidade EAD/presencial/on-the-job) → 3) Execução → 4) Avaliação.',
          'PNDP (Decreto nº 9.991/2019): Política Nacional de Desenvolvimento de Pessoas — exige Plano de Desenvolvimento de Pessoas (PDP) anual alinhado aos objetivos estratégicos do órgão.',
        ],
      },
      {
        heading: '2. Avaliação de Resultados de TD&E (Kirkpatrick + ROI de Phillips)',
        body: 'Avaliar apenas se os alunos "gostaram do curso" não comprova retorno do investimento público:',
        keyPoints: [
          'Nível 1 — Reação: satisfação imediata (didática, material, plataforma, instrutor).',
          'Nível 2 — Aprendizagem: assimilação teórica/prática (provas, testes pré e pós-curso).',
          'Nível 3 — Comportamento (Transferência): mudança real de conduta aplicada no local de trabalho semanas depois!',
          'Nível 4 — Resultados: impacto efetivo nos indicadores organizacionais (menos erros, menor tempo de fila, maior arrecadação/qualidade).',
          'Nível 5 — ROI (Jack Phillips): compara benefício financeiro líquido gerado pelo curso com o custo total investido: ROI (%) = [(Benefício − Custo) / Custo] × 100.',
        ],
      },
      {
        heading: '3. Item 8 — Bancos de Dados, Sistemas de Informações de RH (SIRH) e Indicadores',
        body: 'O SIRH integra bancos de dados funcionais para subsidiar decisões gerenciais (People Analytics), sempre em conformidade com a LGPD (dados pessoais e sensíveis de saúde dos servidores!).',
        keyPoints: [
          'Hierarquia informacional: Dado (registro bruto: "3 faltas") → Informação (contextualizada: "absenteísmo de 4% em maio") → Conhecimento (insight decisório: "falhas ergonômicas elevam afastamentos").',
          'Escopo do SIRH federal: cadastro funcional, folha, férias, licenças, capacitação, banco de talentos/competências e autoatendimento (SIAPE / SOUGOV).',
          'Indicadores de RH (fórmulas de prova): Turnover/Rotatividade (%) = [((Admissões + Demissões) / 2) ÷ Efetivo Médio] × 100. Taxa de Absenteísmo (%) = (Horas/Dias perdidos ÷ Total de Horas/Dias programados) × 100.',
          'Segurança e LGPD no SIRH: sigilo de prontuários médicos (dado sensível — art. 5º, II LGPD), controle RBAC (menor privilégio) e logs de auditoria.',
        ],
        codeBlock: `KIRKPATRICK (5 NÍVEIS) + FÓRMULAS DO SIRH (GPE 7–8):
  N1 Reação ──▶ N2 Aprendizagem ──▶ N3 Comportamento ──▶ N4 Resultados ──▶ N5 ROI
  (gostou?)     (aprende?)          (aplica na rotina?)   (impactou metas?) (R$?)

  Turnover (%)     = [((Admissões + Desligamentos) ÷ 2) ÷ Efetivo Médio] × 100
  Absenteísmo (%)  = (Horas Ausentes ÷ Horas Totais Programadas) × 100
  Índice Treinam.  = Horas de Capacitação ÷ Total de Servidores`,
      },
    ],
    glossary: [
      { term: 'LNT', definition: 'Levantamento de Necessidades de Treinamento — diagnostica lacunas de competências nos níveis organizacional, tarefas e individual.' },
      { term: 'Transferência de Treinamento', definition: 'Aplicação efetiva no cotidiano profissional do conteúdo aprendido (Nível 3 — Comportamento).' },
      { term: 'SIRH', definition: 'Sistema de Informações de Recursos Humanos que consolida cadastros, folha, competências e People Analytics.' },
      { term: 'People Analytics', definition: 'Análise quantitativa e preditiva de dados de RH para apoiar retenção, engajamento e alocação de talentos.' },
    ],
    concreteExample: {
      title: 'Cálculo de Turnover e Diagnóstico de Absenteísmo',
      scenario: 'Um órgão com 100 servidores efetivos teve 8 admissões e 4 desligamentos no semestre.',
      resolution: 'Média de movimentação = (8 + 4) / 2 = 6. Turnover semestral = (6 / 100) × 100 = 6%. Se o SIRH cruzar esses dados com pesquisas de saída, transforma dados brutos em conhecimento estratégico!',
    },
    fgvTrap: 'Avaliação de Nível 1 (Reação) NUNCA mede se o servidor aprendeu (Nível 2) nem se mudou seu comportamento no trabalho (Nível 3)! E lembre: prontuários médicos no SIRH são dados PESSOAIS SENSÍVEIS na LGPD.',
    activities: [
      {
        id: 'act-gpe4-1',
        type: 'quiz',
        prompt: 'Verificar, 90 dias após uma capacitação de SQL, se os analistas passaram efetivamente a gerar consultas otimizadas em sua rotina corresponde a qual nível de Kirkpatrick?',
        options: ['Reação', 'Aprendizagem', 'Comportamento', 'LNT organizacional'],
        correctIndex: 2,
        feedback: 'Nível 3 = Comportamento (transferência efetiva do aprendizado para o ambiente real de trabalho).',
      },
      {
        id: 'act-gpe4-2',
        type: 'quiz',
        prompt: 'Na hierarquia da informação aplicada aos Bancos de Dados de RH (SIRH), o registro isolado "12 afastamentos médicos" sem contexto nem interpretação classifica-se como:',
        options: ['Conhecimento estratégico', 'Dado bruto', 'Decisão gerencial', 'Nível 4 de Kirkpatrick'],
        correctIndex: 1,
        feedback: 'Registros brutos isolados sem análise/contexto são DADOS; quando organizados e interpretados tornam-se informação e conhecimento.',
      },
    ],
  },

  // ===================== GESTÃO LOGÍSTICA E PATRIMONIAL (4 BLOCOS — ITENS 1 A 7) =====================
  {
    id: 'guide-log-1',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-1',
    editalCode: 'LOG 1–4',
    title: 'Recursos Materiais, Nível de Serviço, Ética e Função Suprimento',
    subtitle: 'Itens 1 a 4: materiais vs. patrimoniais, nível de serviço, ética na adm. de materiais, previsão de demanda, LEC/PP e compras públicas (Lei 14.133/21)',
    readTimeMin: 15,
    tags: ['Suprimento 4', 'Ética Materiais 3', 'Ponto de Pedido', 'LEC', 'SRP/Pregão'],
    sections: [
      {
        heading: '1. Itens 1, 2 e 3 — Materiais, Nível de Serviço e Ética na Administração de Materiais',
        body: 'A administração de materiais integra aquisição, guarda, controle e distribuição visando disponibilizar o item certo, na quantidade certa, no momento certo e ao menor custo total:',
        keyPoints: [
          'Material de consumo (duração ≤ 2 anos, perde identidade física ou frágil/perecível — ex.: papel, toner) × Material permanente/patrimonial (duração > 2 anos, mantém identidade — ex.: notebooks, mobiliário).',
          'Nível de serviço (Item 2): mede o percentual de requisições atendidas prontamente sem ruptura — dimensões de atendimento, pontualidade e flexibilidade (sempre em trade-off com o custo de manter estoque!).',
          'Ética na administração de materiais (Item 3): imparcialidade e isonomia com fornecedores, vedação ao direcionamento de marca sem justificativa técnica, recusa de brindes/favores, sigilo das propostas/preços, segregação de funções (quem pede ≠ quem compra ≠ quem recebe ≠ quem paga) e proibição de fracionamento ilegal de despesa.',
        ],
      },
      {
        heading: '2. Item 4 — Previsão de Demanda e Reposição de Estoques (PP, ES e LEC)',
        body: 'Prever a demanda reduz tanto o custo de excesso (capital parado/obsolescência) quanto o custo de falta (ruptura operacional):',
        keyPoints: [
          'Métodos qualitativos (opinião de especialistas, método Delphi, pesquisa de campo) vs. quantitativos: Média Móvel Simples (média dos n últimos períodos), Média Móvel Ponderada (pesos maiores aos dados recentes), Suavização Exponencial (P_{t+1} = P_t + α·(R_t − P_t), onde 0 < α < 1) e tendência/sazonalidade.',
          'Ponto de Pedido (PP — sistema de revisão contínua): dispara nova compra quando o saldo atinge PP = (Consumo Médio × Tempo de Reposição/Lead Time) + Estoque de Segurança (ES).',
          'Estoque de Segurança (mínimo): protege contra variações de consumo e atrasos de fornecedores. Estoque Máximo = ES + Lote de Compra (Q).',
          'LEC (Lote Econômico de Compra — Fórmula de Wilson): equilibra custo de pedir e custo de armazenar: LEC = √[(2 × D × Cp) / Cm].',
        ],
      },
      {
        heading: '3. Compras Públicas: Princípios, Modalidades, SRP, Pregão e Economicidade',
        body: 'Na Administração Pública Federal, compras obedecem à Lei nº 14.133/2021 (em substituição à antiga Lei 8.666/93 e à Lei 10.520/02):',
        keyPoints: [
          'Princípios das compras: legalidade, impessoalidade, publicidade, vinculação ao edital, julgamento objetivo, competitividade, segregação de funções, planejamento e economicidade (melhor relação custo-benefício/ciclo de vida, não apenas menor preço bruto!).',
          'Modalidades vigentes (art. 28): Pregão (obrigatório para bens/serviços comuns — critério menor preço ou maior desconto), Concorrência (especiais e obras), Concurso, Leilão e Diálogo Competitivo.',
          'Seleção de fornecedores e propostas: habilitação jurídica/fiscal/técnica/econômica (regra geral: julgamento antes da habilitação — art. 17!), cadastro SICAF e Portal Nacional de Contratações Públicas (PNCP).',
          'Sistema de Registro de Preços (SRP): ata válida por 1 ano, prorrogável por +1 ano (total 2 anos). A existência de preços registrados NÃO obriga a Administração a contratar!',
        ],
        codeBlock: `FÓRMULAS DE SUPRIMENTO (LOG 4):
  Ponto de Pedido:         PP  = (C_médio × Lead Time) + Estoque de Segurança
  Suavização Exponencial:  P(t+1) = P(t) + α · [Real(t) − P(t)]
  Lote Econômico (LEC):    LEC = √[ (2 · D · C_pedido) / C_manutenção ]
  Vigência Ata SRP:        1 ano + 1 ano (prorrogação) = até 2 anos (não obriga compra!)`,
      },
    ],
    glossary: [
      { term: 'Lead Time (Tempo de Reposição)', definition: 'Intervalo total desde a solicitação de compra até o recebimento e liberação do material no estoque.' },
      { term: 'Ruptura de Estoque', definition: 'Falta de material quando requisitado, prejudicando o nível de serviço e a continuidade das atividades.' },
      { term: 'Fracionamento Ilegal', definition: 'Dividir compras de mesma natureza para burlar limites de modalidade ou dispensa de licitação (vedado pela Lei 14.133/21).' },
      { term: 'LEC (Lote Econômico)', definition: 'Quantidade ótima por pedido que minimiza a soma dos custos de emissão de pedidos e de manutenção em estoque.' },
    ],
    concreteExample: {
      title: 'Cálculo do Ponto de Pedido e Suavização Exponencial',
      scenario: 'Consumo = 40 resmas/mês; Lead Time = 2 meses; ES = 20 resmas. E se a previsão do mês foi 38, o consumo real foi 48 e α = 0,3?',
      resolution: 'PP = (40 × 2) + 20 = 100 resmas (chegou a 100, dispara compra!). Nova previsão = 38 + 0,3 × (48 − 38) = 38 + 3 = 41 resmas.',
    },
    fgvTrap: 'Na Lei 14.133/2021, a vigência da Ata de Registro de Preços (SRP) é de 1 ano prorrogável por igual período — e NÃO obriga o órgão a adquirir todo o quantitativo registrado!',
    activities: [
      {
        id: 'act-log1-1',
        type: 'quiz',
        prompt: 'Um órgão consome 25 cartuchos por semana, o fornecedor entrega em 4 semanas e o estoque de segurança é de 30 cartuchos. Qual é o Ponto de Pedido (PP)?',
        options: ['100 cartuchos', '120 cartuchos', '130 cartuchos', '150 cartuchos'],
        correctIndex: 2,
        feedback: 'PP = (25 × 4) + 30 = 100 + 30 = 130 cartuchos.',
      },
      {
        id: 'act-log1-2',
        type: 'quiz',
        prompt: 'Conduta ética na administração de materiais veda expressamente ao comprador público:',
        options: [
          'Adotar pregão eletrônico para bens comuns.',
          'Receber brindes de valor relevante ou vantagens de fornecedores e fracionar despesas para fugir da licitação.',
          'Utilizar o Portal Nacional de Contratações Públicas (PNCP).',
          'Segregar as funções de solicitação, compra e recebimento.',
        ],
        correctIndex: 1,
        feedback: 'Brindes/vantagens comprometem a imparcialidade e o fracionamento ilegal viola a competitividade e a Lei 14.133/2021.',
      },
    ],
  },
  {
    id: 'guide-log-2',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-2',
    editalCode: 'LOG 5',
    title: 'Função Armazenagem: Classificação ABC, Recebimento, Inventário e Avaliação',
    subtitle: 'Item 5: especificação/codificação, Curva ABC/XYZ, estocagem/movimentação, embalagens, acurácia, PEPS/UEPS/Média e custos',
    readTimeMin: 15,
    tags: ['Armazenagem 5', 'Curva ABC', 'Recebimento', 'PEPS/UEPS', 'Custos'],
    sections: [
      {
        heading: '1. Especificação, Classificação (ABC/XYZ) e Codificação de Materiais',
        body: 'Classificar é agrupar materiais por atributos semelhantes para facilitar controle, padronização e compras:',
        keyPoints: [
          'Etapas: Catalogação (levantamento) → Simplificação (reduzir variedades) → Especificação (descrição detalhada) → Normalização/Padronização → Codificação (código único: alfabético, numérico, alfanumérico, FSC/CATMAT, EAN/código de barras ou RFID).',
          'Curva ABC (Pareto — pelo VALOR de consumo anual = Qtd × Preço Unitário): Classe A (~20% dos itens ≈ ~80% do valor → controle rigoroso/inventário frequente); Classe B (~30% itens ≈ ~15% valor); Classe C (~50% itens ≈ ~5% valor → controle simplificado).',
          'Classificação XYZ (CRITICIDADE operacional): X = baixa criticidade (substituível); Y = média; Z = imprescindível (falta paralisa a instituição!).',
          'Classificação quanto à perecibilidade, periculosidade, estocagem e natureza (consumo × permanente).',
        ],
      },
      {
        heading: '2. Recebimento (4 Fases), Estocagem, Movimentação e Embalagens',
        body: 'Um recebimento bem feito impede fraudes quantitativas ou entrega de produto fora da especificação do edital:',
        keyPoints: [
          '4 fases oficiais do Recebimento: 1) Entrada de materiais (portaria/conferência fiscal preliminar), 2) Conferência quantitativa (contagem/pesagem física — às cegas quando possível!), 3) Conferência qualitativa (inspeção técnica conforme TR/edital) e 4) Regularização (aceite definitivo/termo, lançamento em estoque e envio à liquidação — ou devolução!).',
          'Técnicas de estocagem: unitização/paletização, empilhamento seguro, endereçamento fixo (local dedicado) vs. livre (otimiza espaço), FIFO/PEPS físico e FEFO (First Expired, First Out — perecíveis!).',
          'Embalagens de proteção: Primária (contato direto com o produto, ex.: frasco), Secundária (envolve a primária, ex.: caixa), Terciária/Embarque (ex.: caixa mestre/palete) e Quaternária (contêiner).',
        ],
      },
      {
        heading: '3. Inventário Físico, Acurácia, Avaliação Financeira e Custos na Armazenagem',
        body: 'O inventário reconcilia o estoque físico real com o registro contábil/sistêmico:',
        keyPoints: [
          'Inventário Geral (todos os itens, em geral no fim do exercício) vs. Inventário Rotativo/Cíclico (grupos periódicos sem fechar o almoxarifado — foca em itens Classe A!).',
          'Acurácia (%) = (Itens com saldo físico = saldo contábil ÷ Total de itens auditados) × 100%.',
          'Avaliação Financeira (em cenário de inflação): PEPS/FIFO (saem antigos/baratos → menor CMV, MAIOR lucro e MAIOR estoque final); UEPS/LIFO (saem recentes/caros → maior CMV; VEDADO fiscal e contabilmente no Brasil!); Custo Médio Ponderado (CMP — padrão mais usado no setor público!).',
          'Custos na armazenagem: Custo de Manutenção/Carregamento (capital investido, espaço, seguro, obsolescência), Custo de Pedir (processamento de compras) e Custo de Falta/Ruptura (paralisação/compras emergenciais).',
        ],
        codeBlock: `COMPARATIVO EM CENÁRIO DE INFLAÇÃO (PREÇOS CRESCENTES):
+-------------------+---------------+---------------+-----------------+------------------+
| Método            | CMV (Saída)   | Estoque Final | Resultado/Lucro | Permitido no BR? |
+-------------------+---------------+---------------+-----------------+------------------+
| PEPS (FIFO)       | MENOR         | MAIOR         | MAIOR           | SIM              |
| Custo Médio (CMP) | Intermediário | Intermediário | Intermediário   | SIM (padrão púb.)|
| UEPS (LIFO)       | MAIOR         | MENOR         | MENOR           | NÃO (VEDADO!)    |
+-------------------+---------------+---------------+-----------------+------------------+
4 Fases Recebimento: Entrada -> Conf. Quantitativa -> Conf. Qualitativa -> Regularização`,
      },
    ],
    glossary: [
      { term: 'Curva ABC vs. XYZ', definition: 'ABC mede valor financeiro anual (Pareto); XYZ mede criticidade/impacto operacional da falta.' },
      { term: 'FEFO', definition: 'First Expired, First Out — sai primeiro o lote com data de validade mais próxima (essencial para medicamentos/alimentos).' },
      { term: 'Acurácia de Estoque', definition: 'Percentual de fidelidade entre a contagem física real e o saldo apontado no sistema.' },
      { term: 'Unitização / Paletização', definition: 'Agrupamento padronizado de cargas menores em uma única unidade (palete/contêiner) para movimentação eficiente.' },
    ],
    concreteExample: {
      title: 'Acurácia + Custo Médio Ponderado',
      scenario: 'Foram contados 80 itens e 72 bateram com o sistema. Em paralelo: 10 un. a R$ 20 + 10 un. a R$ 30; saíram 12 un. pelo CMP.',
      resolution: 'Acurácia = (72 / 80) × 100 = 90%. Pelo CMP: preço médio = (200 + 300) / 20 = R$ 25/un. → CMV = 12 × 25 = R$ 300 e Estoque Final = 8 × 25 = R$ 200.',
    },
    fgvTrap: 'Curva ABC NÃO avalia essencialidade nem risco de paralisação (isso é a XYZ)! Um parafuso barato mas vital é Classe C (baixo valor) e Classe Z (alta criticidade).',
    activities: [
      {
        id: 'act-log2-1',
        type: 'quiz',
        prompt: 'Em período inflacionário, qual método de avaliação de estoques é VEDADO pela legislação tributária brasileira e pelas normas contábeis públicas?',
        options: ['PEPS (FIFO)', 'UEPS (LIFO)', 'Custo Médio Ponderado', 'FEFO'],
        correctIndex: 1,
        feedback: 'O método UEPS/LIFO infla o custo das saídas e reduz o lucro tributável/estoque final, sendo vedado no Brasil.',
      },
      {
        id: 'act-log2-2',
        type: 'quiz',
        prompt: 'Um órgão verifica 200 itens no inventário físico rotativo e identifica divergência em 16 itens. Qual é o índice de acurácia do estoque?',
        options: ['80%', '84%', '92%', '96%'],
        correctIndex: 2,
        feedback: 'Itens corretos = 200 − 16 = 184. Acurácia = (184 ÷ 200) × 100 = 92%.',
      },
    ],
  },
  {
    id: 'guide-log-3',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-3',
    editalCode: 'LOG 6',
    title: 'Administração Patrimonial, Ativo Imobilizado e Manutenção Predial',
    subtitle: 'Item 6: imobilizado (NBC TSP 07), contabilização/depreciação/impairment, tombamento, bens inservíveis (Decreto 9.373/18), baixa e manutenção',
    readTimeMin: 14,
    tags: ['Patrimônio 6', 'Depreciação', 'Inservíveis', 'Manutenção Predial'],
    sections: [
      {
        heading: '1. O Ativo Imobilizado, Controle e Contabilização (NBC TSP 07)',
        body: 'Ativo imobilizado compreende bens corpóreos permanentes mantidos para uso na prestação de serviços ou fins administrativos com vida útil superior a 12 meses (para fins orçamentários, material permanente > 2 anos — Lei 4.320/64 e Portaria STN 448).',
        keyPoints: [
          'Mensuração inicial: custo de aquisição + tributos não recuperáveis + frete/instalação necessários para colocar o ativo em condições de uso.',
          'Tombamento: incorporação física e cadastral com etiqueta/plaqueta/RFID patrimonial única e assinatura do Termo de Responsabilidade pelo agente detentor da guarda (carga patrimonial).',
          'Movimentação interna (transferência entre setores) exige atualização imediata do Termo de Responsabilidade e inventário anual/eventual (troca de gestor).',
          'Contabilização: aquisição permutativa (−Caixa / +Imobilizado) e depreciação modificativa diminutiva (VPD de depreciação / +Depreciação Acumulada redutora do Ativo!).',
        ],
      },
      {
        heading: '2. Depreciação, Impairment, Bens Inservíveis e Baixa Patrimonial',
        body: 'A depreciação reflete o desgaste físico, uso ou obsolescência ao longo da vida útil (terrenos e obras de arte em regra NÃO depreciam!):',
        keyPoints: [
          'Depreciação começa quando o bem está DISPONÍVEL para uso (mesmo que ainda ocioso!). Valor depreciável = Valor Bruto − Valor Residual.',
          'Métodos: Linear/Quotas Constantes ((VB − VR) ÷ Vida Útil), Soma dos Dígitos (Cole — acelerada) e Unidades Produzidas.',
          'Redução ao Valor Recuperável (Impairment — NBC TSP 09): reconhece perda quando o valor contábil supera o valor recuperável do ativo.',
          'Classificação de bens móveis inservíveis (Decreto nº 9.373/2018): Ocioso (em condições de uso, mas parado), Recuperável (conserto ≤ 50% do valor de mercado), Antieconômico (manutenção cara/rendimento precário) e Irrecuperável (sem utilidade ou conserto > 50%).',
          'Baixa patrimonial: exclusão formal do patrimônio por alienação (leilão), doação, permuta, inutilização/descarte ou extravio/furto (após sindicância/laudo).',
        ],
      },
      {
        heading: '3. Administração de Imóveis, Serviços Gerais e Manutenção Predial',
        body: 'A gestão predial abrange sistemas elétricos, hidráulicos, climatização (HVAC), elevadores, combate a incêndio e serviços continuados (limpeza/vigilância):',
        keyPoints: [
          'Manutenção Corretiva: ocorre APÓS a falha/quebra (não planejada = emergência mais cara; planejada = aguarda melhor momento após defeito não crítico).',
          'Manutenção Preventiva: intervenções programadas por TEMPO ou USO fixo (ex.: revisão semestral de geradores, troca periódica de filtros).',
          'Manutenção Preditiva: monitoramento contínuo das CONDIÇÕES REAIS do equipamento via sensores/ensaios (termografia, análise de vibração, ultrassom, análise de óleo) para agir antes da quebra!',
        ],
        codeBlock: `DECR. Nº 9.373/18 (INSERVÍVEIS) + 3 TIPOS DE MANUTENÇÃO:
+------------------+--------------------------------------------------------+
| Classificação    | Critério Objetivo                                      |
+------------------+--------------------------------------------------------+
| Ocioso           | Perfeito estado, sem uso no setor                      |
| Recuperável      | Custo de recuperação ≤ 50% do valor de mercado         |
| Antieconômico    | Manutenção onerosa / rendimento precário / obsoleto    |
| Irrecuperável    | Sem utilidade ou recuperação > 50% do valor de mercado |
+------------------+--------------------------------------------------------+
Corretiva (pós-falha) | Preventiva (tempo/uso fixo) | Preditiva (condição real)`,
      },
    ],
    glossary: [
      { term: 'Tombamento', definition: 'Registro patrimonial único que identifica o bem permanente e o vincula a um responsável formal.' },
      { term: 'Valor Residual', definition: 'Quantia líquida estimada recuperável com a venda ou desmonte do ativo ao final de sua vida útil.' },
      { term: 'Impairment', definition: 'Teste/perda por desvalorização quando o valor contábil do bem excede seu valor recuperável.' },
      { term: 'Manutenção Preditiva', definition: 'Intervenção guiada por diagnóstico da condição real (termografia, vibração, sensores IoT) antes da pane.' },
    ],
    concreteExample: {
      title: 'Depreciação Linear + Valor Contábil Líquido',
      scenario: 'Veículo adquirido por R$ 150.000, valor residual R$ 30.000, vida útil 6 anos. Qual o valor contábil após 4 anos?',
      resolution: 'Base depreciável = 150.000 − 30.000 = 120.000. Depreciação anual = 120.000 / 6 = R$ 20.000/ano. Em 4 anos = 80.000 acumulados. Valor contábil líquido = 150.000 − 80.000 = R$ 70.000!',
    },
    fgvTrap: 'NÃO erre a conta final: para achar o Valor Contábil Líquido, subtraia a depreciação acumulada do VALOR BRUTO (150.000 − 80.000 = 70.000), e não do valor depreciável!',
    activities: [
      {
        id: 'act-log3-1',
        type: 'quiz',
        prompt: 'A utilização de câmeras termográficas em quadros elétricos do BCB para detectar aquecimento anormal antes que ocorra curto-circuito caracteriza manutenção:',
        options: ['Corretiva não planejada', 'Preventiva por calendário fixo', 'Preditiva (baseada na condição)', 'Baixa patrimonial'],
        correctIndex: 2,
        feedback: 'Monitorar a condição física real (termografia, vibração) para prever falhas define a manutenção preditiva.',
      },
      {
        id: 'act-log3-2',
        type: 'quiz',
        prompt: 'Segundo o Decreto nº 9.373/2018, um equipamento de informática cujo reparo custa 60% do seu valor de mercado classifica-se como:',
        options: ['Ocioso', 'Recuperável', 'Irrecuperável', 'Ativo intangível'],
        correctIndex: 2,
        feedback: 'Como o custo supera 50% do valor de mercado, trata-se de bem inservível IRRECUPERÁVEL.',
      },
    ],
  },
  {
    id: 'guide-log-4',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-4',
    editalCode: 'LOG 7',
    title: 'Função Documentação: Protocolo, Arquivamento, Temporalidade e Sigilo (LAI)',
    subtitle: 'Item 7: atividades de protocolo, métodos de arquivamento, Teoria das 3 Idades, TTDD, sigilo/LAI (Lei 12.527/11) e digitalização',
    readTimeMin: 14,
    tags: ['Arquivologia 7', 'Protocolo', 'Métodos', 'Temporalidade', 'LAI'],
    sections: [
      {
        heading: '1. Protocolo e Métodos de Arquivamento',
        body: 'O Protocolo controla a porta de entrada e tramitação de documentos orgânicos: recebimento, registro, autuação (criação de processo), classificação, distribuição/movimentação e expedição.',
        keyPoints: [
          'Princípio da Proveniência (respeito aos fundos): documentos de um órgão nunca devem ser misturados aos de outro.',
          'Métodos básicos de arquivamento: 1) Alfabético (nomes — direto, sem código; sobrenome primeiro, salvo exceções como "de/da", Jr./Filho junto do sobrenome e nomes estrangeiros/espanhóis); 2) Geográfico (país/estado/cidade — exige saber onde); 3) Numérico (simples, cronológico, dígito-terminal — indireto, exige índice alfabético!); 4) Ideográfico/Assunto (alfabético ou numérico decimal/duplex).',
          'Métodos padronizados: Variadex (cores), Automático, Mnemônico, Soundex e Rôneo.',
        ],
      },
      {
        heading: '2. Teoria das Três Idades e Tabela de Temporalidade (TTDD)',
        body: 'O ciclo vital dos documentos orienta sua guarda física e destinação legal (Lei nº 8.159/1991 — Política Nacional de Arquivos):',
        keyPoints: [
          '1ª Idade — Arquivo Corrente: valor primário administrativo, uso frequente, junto ao setor produtor.',
          '2ª Idade — Arquivo Intermediário: uso eventual, aguarda cumprimento de prazo prescricional/precaucional para eliminação ou recolhimento. Passagem corrente → intermediário = TRANSFERÊNCIA.',
          '3ª Idade — Arquivo Permanente (Histórico): valor secundário (histórico, cultural, probatório), guarda DEFINITIVA — JAMAIS podem ser eliminados! Passagem → permanente = RECOLHIMENTO.',
          'TTDD (Tabela de Temporalidade e Destinação de Documentos): fixa prazos de guarda no corrente/intermediário e destinação final (eliminação mediante Listagem + Edital de Ciência de Eliminação ou guarda permanente).',
        ],
      },
      {
        heading: '3. Sigilo, Proteção Documental (LAI — Lei nº 12.527/2011) e Digitalização',
        body: 'A transparência ativa e passiva é a regra geral no setor público; o sigilo é exceção temporária e motivada:',
        keyPoints: [
          'Prazos máximos de restrição de acesso (art. 24 da LAI): Ultrassecreto (25 anos — prorrogável 1 vez por até +25 pela CMRI), Secreto (15 anos) e Reservado (5 anos).',
          'Informações pessoais (intimidade, vida privada, honra e imagem — art. 31): acesso restrito por até 100 anos da data de produção (mesmo sem classificação de sigilo!).',
          'Pedido de acesso à informação (art. 11): imediato se possível; senão, em até 20 dias (prorrogável por +10 dias mediante justificativa).',
          'Digitalização (Decreto nº 10.278/2020): documento digitalizado com padrões técnicos equipara-se ao original, mas documentos de guarda PERMANENTE nunca podem ser destruídos após digitalização!',
        ],
        codeBlock: `3 IDADES ARQUIVÍSTICAS + PRAZOS DE SIGILO DA LAI (LOG 7):
  [Corrente (1ª)] ──Transferência──▶ [Intermediário (2ª)] ──Recolhimento──▶ [Permanente (3ª)]
  Uso frequente                       Aguarda prazo TTD                       Guarda eterna!

+----------------------+----------------+-----------------------------------+
| Grau de Sigilo (LAI) | Prazo Máximo   | Observação Crítica                |
+----------------------+----------------+-----------------------------------+
| Ultrassecreto        | 25 anos (+25*) | *1 prorrogação pela CMRI          |
| Secreto              | 15 anos        | Sem prorrogação ordinária         |
| Reservado            | 5 anos         | Informações mais curtas           |
| Informação Pessoal   | Até 100 anos   | Intimidade, honra, vida privada   |
+----------------------+----------------+-----------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Autuação', definition: 'Ato de formar um processo administrativo com capa, numeração de protocolo e juntada de documentos.' },
      { term: 'Transferência vs. Recolhimento', definition: 'Transferência = Corrente → Intermediário. Recolhimento = Corrente/Intermediário → Permanente.' },
      { term: 'TTDD', definition: 'Tabela de Temporalidade e Destinação de Documentos que dita prazos de guarda e destino final.' },
      { term: 'Método Indireto', definition: 'Método de arquivamento (ex.: numérico) que exige consulta prévia a um índice auxiliar para achar a pasta.' },
    ],
    concreteExample: {
      title: 'Sigilo × Guarda Permanente após Digitalização',
      scenario: 'Um órgão digitaliza processos históricos de 1950 (guarda permanente) e propõe incinerar os originais em papel; além disso, classifica dados de saúde de um servidor como "Ultrassecreto".',
      resolution: '1) ERRO: documentos permanentes JAMAIS são eliminados mesmo após digitalização! 2) ERRO: dados de intimidade/saúde são informações pessoais (restritas até 100 anos — art. 31), independentemente de classificação de sigilo de Estado.',
    },
    fgvTrap: 'NÃO confunda "Tabela de Temporalidade" com "Método de Arquivamento": a TTDD define PRAZOS de guarda e destinação (eliminação ou permanente), não a ordem alfabética/numérica das pastas!',
    activities: [
      {
        id: 'act-log4-1',
        type: 'quiz',
        prompt: 'A passagem de documentos de valor secundário histórico para guarda definitiva no Arquivo Permanente denomina-se:',
        options: ['Transferência', 'Recolhimento', 'Descarte controlado', 'Autuação'],
        correctIndex: 1,
        feedback: 'Recolhimento leva documentos ao Arquivo Permanente (3ª idade); Transferência leva do Corrente ao Intermediário.',
      },
      {
        id: 'act-log4-2',
        type: 'quiz',
        prompt: 'De acordo com a Lei de Acesso à Informação (Lei nº 12.527/2011), os prazos máximos de sigilo Ultrassecreto, Secreto e Reservado são respectivamente:',
        options: ['30, 15 e 5 anos', '25, 15 e 5 anos', '20, 10 e 5 anos', '50, 25 e 10 anos'],
        correctIndex: 1,
        feedback: 'Art. 24 da LAI: Ultrassecreto 25 anos (prorrogável 1 vez pela CMRI), Secreto 15 anos e Reservado 5 anos.',
      },
    ],
  },

  // ===================== GESTÃO ORÇAMENTÁRIA E FINANCEIRA (5 BLOCOS — ITENS 1 A 8) =====================
  {
    id: 'guide-gof-1',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-1',
    editalCode: 'GOF 1–2',
    title: 'Fundamentos, BCB (OGU/OAM), Planejamento e Ciclo Orçamentário (PPA/LDO/LOA)',
    subtitle: 'Itens 1 e 2: funções de Musgrave, autonomia do BCB (LC 179/21), OGU × OAM, PPA/LDO/LOA, princípios, classificação da despesa e créditos adicionais',
    readTimeMin: 16,
    tags: ['OGU/OAM', 'LC 179/21', 'PPA/LDO/LOA', 'Créditos Adicionais'],
    sections: [
      {
        heading: '1. Item 1 — Fundamentos, Funções de Musgrave e Estrutura OGU × OAM do BCB',
        body: 'O orçamento público é instrumento de planejamento, gestão e controle. Segundo Richard Musgrave, o Estado cumpre 3 funções econômicas: Alocativa (bens públicos), Distributiva (redução de desigualdades) e Estabilizadora (emprego, inflação e juros — papel central do BCB!).',
        keyPoints: [
          'Organização da Administração Financeira Federal: Secretaria do Tesouro Nacional (STN — órgão central financeiro/contábil), SOF (orçamento) e sistema integrado SIAFI.',
          'Autonomia do Banco Central (LC nº 179/2021): autarquia de natureza especial sem vinculação a Ministério, com autonomia técnica, operacional, administrativa e financeira; mandatos fixos de 4 anos não coincidentes com o Presidente da República.',
          'Orçamento Geral da União (OGU): engloba despesas ADMINISTRATIVAS, de pessoal e investimentos do BCB (integra a LOA aprovada pelo Congresso Nacional, sujeita às normas gerais de AFO e fiscalização do TCU).',
          'Orçamento de Receitas e Encargos das Operações de Autoridade Monetária (OAM): engloba operações típicas de política monetária, cambial, emissão de moeda e reservas internacionais — aprovado pelo Conselho Monetário Nacional (CMN)!',
          'Resultado do BCB (Lei nº 13.820/2019): resultado positivo líquido vai para conta única do Tesouro (ou reserva de resultado em operações cambiais); resultado negativo é coberto pelo Tesouro.',
        ],
      },
      {
        heading: '2. Item 2 — PPA, LDO, LOA, Princípios e Orçamento-Programa',
        body: 'O sistema orçamentário brasileiro adota o Orçamento-Programa (vincula dotações a programas, objetivos e metas mensuráveis — evolução sobre o tradicional e de desempenho), estruturado em 3 leis de iniciativa privativa do Executivo:',
        keyPoints: [
          'PPA (4 anos — 2º ano mandato ao 1º do seguinte; envio 31/08, devolução 22/12): Diretrizes, Objetivos e Metas (DOM) para despesas de capital e programas de duração continuada.',
          'LDO (anual; envio 15/04, devolução 17/07): metas e prioridades, orienta a LOA, alterações tributárias, política das agências oficiais de fomento + Anexos de Metas Fiscais e de Riscos Fiscais.',
          'LOA (anual; envio 31/08, devolução 22/12): estima receitas e fixa despesas — compõe-se de 3 esferas: Orçamento Fiscal, Seguridade Social e Investimento das Estatais.',
          'Princípios: Unidade, Universalidade, Anualidade, Exclusividade (sem "caudas orçamentárias", salvo créditos suplementares e operações de crédito/ARO), Orçamento Bruto (sem deduções), Especificação/Discriminação, Legalidade e Não Afetação de Impostos (CF art. 167, IV — salvo saúde, educação, administração tributária, garantias).',
        ],
      },
      {
        heading: '3. Classificação da Despesa e Créditos Adicionais (Lei nº 4.320/1964)',
        body: 'A despesa orçamentária classifica-se por critérios institucional (órgão/unidade), funcional (função/subfunção), estrutura programática (programa/ação) e natureza da despesa (c.g.m.e.d — Categoria Econômica: 3 Corrente / 4 Capital; Grupo: 1 Pessoal, 2 Juros, 3 Outras Correntes, 4 Investimentos, 5 Inversões Financeiras, 6 Amortização).',
        keyPoints: [
          'Despesas obrigatórias (decorrem de lei/CF — ex.: salários, benefícios previdenciários; não admitem contingenciamento livre) vs. Discricionárias (margem de decisão/priorização e contingenciamento).',
          'Créditos Adicionais (art. 41): Suplementar (reforça dotação existente — lei + indicação de fonte; NUNCA reabre!), Especial (cria dotação nova — lei + fonte; reabre se nos últimos 4 meses!) e Extraordinário (guerra/comoção/calamidade — MP na União, dispensa fonte prévia; reabre se nos últimos 4 meses!).',
          'Fontes de recursos (art. 43): 1) Superávit financeiro do exercício anterior (AF − PF no BP), 2) Excesso de arrecadação, 3) Anulação parcial/total de dotações e 4) Operações de crédito (e reserva de contingência / veto/emenda sem despesa).',
        ],
        codeBlock: `DUALIDADE BCB (OGU × OAM) + CRÉDITOS ADICIONAIS (ART. 41 LEI 4.320/64):
+------------------+--------------------+----------------+-------------------+
| Crédito          | Finalidade         | Instrumento    | Reabre (set–dez)? |
+------------------+--------------------+----------------+-------------------+
| Suplementar      | Reforçar dotação   | Lei (ou LOA)   | NÃO! (Nunca!)     |
| Especial         | Criar dotação nova | Lei específica | SIM (CF 167 §2º)  |
| Extraordinário   | Guerra/calamidade  | MP / Decreto   | SIM (CF 167 §2º)  |
+------------------+--------------------+----------------+-------------------+
BCB: OGU (pessoal, custeio adm., TI -> Congresso/LOA) | OAM (monetário/câmbio -> CMN)`,
      },
    ],
    glossary: [
      { term: 'OAM', definition: 'Orçamento de Receitas e Encargos das Operações de Autoridade Monetária do BCB — aprovado pelo CMN.' },
      { term: 'Superávit Financeiro', definition: 'Diferença positiva entre Ativo Financeiro e Passivo Financeiro no Balanço Patrimonial do exercício anterior.' },
      { term: 'Inversão Financeira (GND 5)', definition: 'Despesa de capital que não agrega nova infraestrutura/riqueza (ex.: compra de imóvel já construído ou ações).' },
      { term: 'Princípio da Exclusividade', definition: 'Proíbe a LOA de conter matéria estranha à previsão da receita e fixação da despesa (exceto créditos suplementares e operações de crédito).' },
    ],
    concreteExample: {
      title: 'Classificação Orçamentária do BCB + Crédito Especial',
      scenario: 'O BCB precisa pagar salários de novos técnicos (1) e emitir títulos/reservas na política monetária (2). Em novembro, abre-se crédito especial de R$ 2 milhões com saldo sobrando em 31/12.',
      resolution: '(1) Consta no OGU (Orçamento Fiscal/LOA). (2) Consta no OAM (aprovado pelo CMN). Como o crédito especial foi aberto nos últimos 4 meses (set–dez), seu saldo PODE ser reaberto no exercício seguinte (CF art. 167, § 2º).',
    },
    fgvTrap: 'NÃO confunda Despesa Corrente com Investimento, nem Investimento (obra nova, equipamento novo — aumenta PIB) com Inversão Financeira (imóvel já usado, participação acionária)! E lembre: crédito SUPLEMENTAR nunca reabre!',
    activities: [
      {
        id: 'act-gof1-1',
        type: 'quiz',
        prompt: 'As receitas e encargos decorrentes de operações típicas de política monetária, emissão de moeda e reservas internacionais do Banco Central compõem o:',
        options: [
          'Orçamento de Investimento das Estatais.',
          'OAM (aprovado pelo Conselho Monetário Nacional — CMN).',
          'Orçamento da Seguridade Social.',
          'Suprimento de Fundos extraordinário.',
        ],
        correctIndex: 1,
        feedback: 'As operações típicas de autoridade monetária constam no OAM (aprovado pelo CMN), enquanto pessoal e custeio administrativo ficam no OGU.',
      },
      {
        id: 'act-gof1-2',
        type: 'quiz',
        prompt: 'Nos termos da CF/88 (art. 167, § 2º), quais créditos adicionais abertos nos últimos quatro meses do exercício podem ser reabertos no exercício seguinte nos limites de seus saldos?',
        options: [
          'Apenas suplementares.',
          'Especiais e extraordinários.',
          'Todos os três tipos sem exceção.',
          'Nenhum crédito adicional pode ser reaberto.',
        ],
        correctIndex: 1,
        feedback: 'Apenas créditos ESPECIAIS e EXTRAORDINÁRIOS abertos nos últimos 4 meses podem ser reabertos no ano seguinte.',
      },
    ],
  },
  {
    id: 'guide-gof-2',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-2',
    editalCode: 'GOF 3',
    title: 'Execução Orçamentária e Financeira: Descentralização, Estágios, RP, DEA e Suprimento',
    subtitle: 'Item 3: programação financeira/cronograma de desembolso, Provisão/Destaque, Cota/Repasse/Sub-repasse, estágios da despesa, RPP/RPNP, DEA e disponibilidade',
    readTimeMin: 15,
    tags: ['Execução 3', 'Empenho/Liq/Pag', 'Restos a Pagar', 'DEA', 'Suprimento'],
    sections: [
      {
        heading: '1. Programação Financeira, Descentralização de Créditos e Movimentação Financeira',
        body: 'Publicada a LOA, o Executivo fixa em até 30 dias a programação financeira e o cronograma mensal de execução/desembolso (art. 8º da LRF) para compatibilizar gastos à arrecadação real:',
        keyPoints: [
          'Disponibilidade ORÇAMENTÁRIA (dotação/crédito aprovado na LOA — "autorização para gastar") ≠ Disponibilidade FINANCEIRA (dinheiro efetivo em caixa/limite de saque na Conta Única!).',
          'Descentralização de créditos ORÇAMENTÁRIOS: Provisão (interna — entre unidades do MESMO Ministério/órgão) vs. Destaque (externa — entre órgãos/Ministérios distintos).',
          'Movimentação de recursos FINANCEIROS: Cota (STN → órgão setorial do Ministério), Repasse (órgão setorial → unidade de outro Ministério) e Sub-repasse (órgão setorial → unidade do MESMO Ministério/interna).',
        ],
      },
      {
        heading: '2. Os 3 Estágios da Execução da Despesa (Lei nº 4.320/1964, Arts. 58–65)',
        body: 'É expressamente vedada a realização de despesa sem prévio empenho (art. 60). A execução regular obedece à ordem estrita:',
        keyPoints: [
          '1º Empenho (art. 58): ato da autoridade competente que cria para o Estado obrigação de pagamento pendente ou não de implemento de condição (materializa-se na Nota de Empenho). Modalidades: Ordinário (valor exato, pagamento único), Estimativa (valor não determinável, ex.: luz/água/diárias) e Global (valor total conhecido, pagamento parcelado, ex.: aluguel/contrato contínuo).',
          '2º Liquidação (art. 63): verificação do direito adquirido pelo credor usando títulos e documentos comprobatórios (contrato, nota de empenho, nota fiscal e atesto de recebimento/prestação).',
          '3º Pagamento (art. 64): despacho determinando a entrega do dinheiro ao credor (em regra por Ordem Bancária) — SÓ pode ocorrer após regular liquidação!',
        ],
      },
      {
        heading: '3. Restos a Pagar, DEA e Suprimento de Fundos (Regime de Adiantamento)',
        body: 'O fechamento do exercício (31/12) e despesas excepcionais possuem regimes próprios que a FGV cobra com precisão:',
        keyPoints: [
          'Restos a Pagar Processados (RPP): empenhadas E liquidadas até 31/12, mas não pagas (direito adquirido do credor — não se cancelam facilmente!).',
          'Restos a Pagar Não Processados (RPNP): empenhadas até 31/12, mas ainda NÃO liquidadas (sujeitas a prazo de validade/cancelamento).',
          'Despesas de Exercícios Anteriores (DEA — art. 37): despesas de anos passados que NÃO foram empenhadas na época própria, restos a pagar cancelados/prescritos ou compromissos reconhecidos após encerramento — pagas em dotação específica do orçamento ATUAL!',
          'Suprimento de Fundos / Adiantamento (art. 68): entrega de numerário a servidor (sempre precedida de empenho!) para despesas excepcionais (pequeno vulto, urgência, caráter sigiloso/eventual). VEDADO conceder a servidor em alcance (contas não prestadas/rejeitadas), responsável por 2 suprimentos ou que guarde o material adquirido!',
        ],
        codeBlock: `MAPA DA EXECUÇÃO ORÇAMENTÁRIA × FINANCEIRA (GOF 3):
+---------------------+------------------------+------------------------+
| Natureza            | Interna (Mesmo Órgão)  | Externa (Outro Órgão)  |
+---------------------+------------------------+------------------------+
| Crédito Orçament.   | PROVISÃO               | DESTAQUE               |
| Recurso Financeiro  | SUB-REPASSE            | REPASSE (STN→OS = Cota)|
+---------------------+------------------------+------------------------+
Estágios: [1. Empenho] ──▶ [2. Liquidação (atesto)] ──▶ [3. Pagamento (OB)]
          ↑ em 31/12: não liq. = RPNP | já liq. e não pago = RPP`,
      },
    ],
    glossary: [
      { term: 'Nota de Empenho', definition: 'Documento que formaliza o empenho e deduz o valor comprometido da dotação orçamentária.' },
      { term: 'DEA (Art. 37)', definition: 'Despesas de Exercícios Anteriores reconhecidas e pagas à conta de dotação própria do orçamento vigente.' },
      { term: 'Servidor em Alcance', definition: 'Servidor que deixou de prestar contas no prazo ou teve contas rejeitadas; impedido de receber novo suprimento.' },
      { term: 'Cronograma de Desembolso', definition: 'Distribuição mensal das liberações financeiras compatível com a arrecadação esperada (art. 8º da LRF).' },
    ],
    concreteExample: {
      title: 'Diferenciando RPP, RPNP e DEA',
      scenario: 'Contrato de R$ 120.000/ano (empenho Global). Em 28/12, a parcela de dezembro (R$ 10.000) foi atestada mas não paga. Em paralelo, surge uma fatura esquecida de 2024 nunca empenhada.',
      resolution: 'A parcela de R$ 10.000 inscreve-se como RPP (empenhada + liquidada). A fatura de 2024 nunca empenhada será paga no orçamento atual como DEA (art. 37 da Lei 4.320/64).',
    },
    fgvTrap: 'Mesmo no Suprimento de Fundos, é OBRIGATÓRIO realizar o EMPENHO antes da entrega do dinheiro ao servidor (nunca há despesa sem empenho prévio — art. 60)!',
    activities: [
      {
        id: 'act-gof2-1',
        type: 'quiz',
        prompt: 'A descentralização externa de crédito ORÇAMENTÁRIO (entre órgãos ou Ministérios distintos) denomina-se tecnicamente:',
        options: ['Provisão', 'Destaque', 'Cota', 'Sub-repasse'],
        correctIndex: 1,
        feedback: 'Crédito orçamentário: Provisão (interna) e Destaque (externa). Recurso financeiro: Cota, Repasse e Sub-repasse.',
      },
      {
        id: 'act-gof2-2',
        type: 'quiz',
        prompt: 'Qual despesa abaixo NÃO pode receber Suprimento de Fundos?',
        options: [
          'Pequeno vulto de pronto pagamento sem espera do rito normal.',
          'Despesas de caráter sigiloso definidas em regulamento.',
          'Concessão a servidor que já possui dois suprimentos pendentes ou está em alcance.',
          'Despesas eventuais em viagem/serviços especiais.',
        ],
        correctIndex: 2,
        feedback: 'O Decreto 93.872/86 veda conceder suprimento a responsável por 2 suprimentos ou a servidor em alcance.',
      },
    ],
  },
  {
    id: 'guide-gof-3',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-3',
    editalCode: 'GOF 4',
    title: 'Gestão Financeira de Contratos Administrativos e Lei nº 14.133/2021',
    subtitle: 'Item 4: custeio/investimento, serviços continuados/TI, fiscalização, medições, faturas, ordem cronológica, aditivos, reajuste/repactuação e PCA/ETP/TR',
    readTimeMin: 16,
    tags: ['Contratos 4', 'Lei 14.133/21', 'PCA/ETP/TR', 'Repactuação', 'Aditivos'],
    sections: [
      {
        heading: '1. Planejamento das Contratações Públicas (Lei nº 14.133/2021)',
        body: 'A Lei nº 14.133/2021 eleva o planejamento a princípio central das compras de custeio, serviços continuados, manutenção, TI e infraestrutura:',
        keyPoints: [
          'Sequência da Fase Preparatória: PCA (Plano de Contratações Anual — alinhado à LOA!) → DFD (Documento de Formalização da Demanda) → ETP (Estudo Técnico Preliminar — viabilidade técnica/econômica da melhor solução) → Mapa de Riscos → Termo de Referência (TR — bens/serviços) ou Projeto Básico/Executivo (obras) → Pesquisa e Estimativa de Preços (art. 23 — cesta diversificada: PNCP, contratos públicos, notas fiscais, mídia especializada!).',
          '5 Modalidades (art. 28): Pregão (comuns — obrigatório), Concorrência (especiais/obras), Concurso, Leilão e Diálogo Competitivo (soluções inovadoras).',
          '6 Critérios (art. 33): menor preço, maior desconto, melhor técnica/conteúdo artístico, técnica e preço, maior lance e maior retorno econômico.',
          'Contratação Direta: Inexigibilidade (art. 74 — inviabilidade de competição, rol exemplificativo) vs. Dispensa (art. 75 — competição viável dispensada pela lei, rol taxativo).',
        ],
      },
      {
        heading: '2. Execução Financeira de Contratos, Faturas, Medições e Ordem Cronológica',
        body: 'A gestão contratual protege o erário garantindo que só se pague o que foi efetivamente entregue com conformidade fiscal e trabalhista:',
        keyPoints: [
          'Despesas com serviços continuados (com dedicação exclusiva de mão de obra — vigilância, limpeza): controle rigoroso de encargos previdenciários/trabalhistas (INSS/FGTS) via Conta-Depósito Vinculada ou Pagamento pelo Fato Gerador (mitiga responsabilidade subsidiária — Súmula 331/TST!).',
          'Contratos de TI e infraestrutura: pagamento atrelado a níveis mínimos de serviço (IMR/SLA) e comprovação das medições/entregáveis.',
          'Acompanhamento de faturas e saldos: conferência de documentos fiscais (NF-e/NFS-e), certidões de regularidade, retenções tributárias na fonte (IRRF, ISS, contribuições), ateste pelo fiscal técnico/administrativo e liquidação pelo gestor.',
          'Ordem cronológica de pagamentos (art. 141): deve ser respeitada por fonte diferenciada de recursos (subdividida em bens, locações, serviços e obras).',
        ],
      },
      {
        heading: '3. Alterações Contratuais, Reajuste, Repactuação e Revisão',
        body: 'Distinga os limites de alteração unilateral e os 3 instrumentos de reequilíbrio econômico-financeiro:',
        keyPoints: [
          'Alterações unilaterais (art. 125): acréscimos/supressões obrigatórias para o contratado até 25% do valor inicial atualizado (obras, serviços ou compras); até 50% para ACRÉSCIMO em reforma de edifício ou equipamento! Vedada transfiguração do objeto.',
          'Reajuste em sentido estrito (índice oficial — IPCA/INPC): após interregno mínimo de 12 meses contados da data do orçamento estimado (por apostilamento!).',
          'Repactuação: EXCLUSIVA para serviços contínuos com dedicação exclusiva de mão de obra (ou predominância) conforme convenção/acordo coletivo da categoria + planilha analítica de custos.',
          'Revisão (Reequilíbrio extraordinário): a qualquer tempo, mediante fato imprevisível/extraordinário, força maior, caso fortuito ou fato do príncipe (por termo aditivo!).',
        ],
        codeBlock: `EQUILÍBRIO ECONÔMICO-FINANCEIRO NA LEI Nº 14.133/2021 (GOF 4):
+---------------+--------------------------+---------------------+---------------+
| Mecanismo     | Quando Aplica            | Prazo Mínimo        | Formalização  |
+---------------+--------------------------+---------------------+---------------+
| Reajuste      | Índice oficial (IPCA)    | 12 meses (orçam.)   | Apostilamento |
| Repactuação   | Mão de obra exclusiva    | 12m (CCT / acordo)  | Apostilamento |
| Revisão       | Fato imprevisível/extra. | A qualquer tempo!   | Termo Aditivo |
+---------------+--------------------------+---------------------+---------------+
Limites art. 125: ±25% geral | +50% reforma de edifício ou equipamento`,
      },
    ],
    glossary: [
      { term: 'ETP vs. TR', definition: 'ETP analisa a viabilidade e compara soluções; TR detalha as especificações e regras da solução escolhida.' },
      { term: 'Conta-Depósito Vinculada', definition: 'Conta bloqueada que retém provisões de férias, 13º e multa FGTS de terceirizados para evitar passivo trabalhista.' },
      { term: 'Apostilamento', definition: 'Registro administrativo simplificado (sem novo termo aditivo) para reajustes previstos em contrato ou troca de dotação.' },
      { term: 'Fato do Príncipe', definition: 'Ato estatal geral (ex.: criação de tributo) que desequilibra indiretamente um contrato administrativo.' },
    ],
    concreteExample: {
      title: 'Limites de Acréscimo + Repactuação',
      scenario: 'Um contrato de vigilância (mão de obra exclusiva) sofre aumento salarial por nova CCT; em outro contrato, o BCB precisa ampliar em 40% a reforma de seu edifício-sede.',
      resolution: '1) Vigilância com CCT → REPACTUAÇÃO (análise de planilha, formalizada por apostilamento). 2) Acréscimo de 40% em REFORMA de edifício → PERMITIDO (o limite de acréscimo em reforma é até 50%, art. 125)!',
    },
    fgvTrap: 'Na Lei nº 14.133/2021, a inversão de fases (julgamento ANTES da habilitação) é a regra geral — e a Súmula 331/TST exige provar culpa na fiscalização para responsabilizar subsidiariamente a Administração por débitos trabalhistas!',
    activities: [
      {
        id: 'act-gof3-1',
        type: 'quiz',
        prompt: 'Na Lei nº 14.133/2021, para a reforma de edifício público, o limite percentual máximo de acréscimo unilateral imposto ao contratado (art. 125) é de:',
        options: ['10%', '25%', '50%', '100%'],
        correctIndex: 2,
        feedback: 'Art. 125: regra geral até 25% (acréscimos/supressões); exclusivamente para ACRÉSCIMO em reforma de edifício ou equipamento, até 50%!',
      },
      {
        id: 'act-gof3-2',
        type: 'quiz',
        prompt: 'A atualização de preços de um contrato continuado de limpeza com dedicação exclusiva de mão de obra em razão de nova Convenção Coletiva realiza-se por:',
        options: ['Revisão extraordinária por leilão.', 'Repactuação.', 'Pregão inverso.', 'Inexigibilidade de licitação.'],
        correctIndex: 1,
        feedback: 'Repactuação (art. 6º, LIX) recompõe contratos contínuos com dedicação exclusiva de mão de obra mediante demonstração analítica dos custos.',
      },
    ],
  },
  {
    id: 'guide-gof-4',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-4',
    editalCode: 'GOF 5–6',
    title: 'Contabilidade Pública (CASP/PCASP), Controle, Transparência e LRF',
    subtitle: 'Itens 5 e 6: sistemas/classes do PCASP, regimes misto × competência, DCASP, conciliação/conformidade SIAFI, CGU/TCU e LC 101/2000 (LRF)',
    readTimeMin: 16,
    tags: ['CASP/PCASP 5', 'DCASP', 'Controle/TCU 6', 'LRF (LC 101/00)'],
    sections: [
      {
        heading: '1. Item 5 — Sistemas Contábeis, PCASP, Regimes e Variações Patrimoniais',
        body: 'A CASP (MCASP/NBC TSP) registra tanto a execução orçamentária quanto a mutação efetiva do patrimônio público usando 3 naturezas de informação no PCASP (que modernizam os antigos 4 sistemas da Lei 4.320/64):',
        keyPoints: [
          'Antigos sistemas (Lei 4.320) × PCASP atual: Orçamentário (Classes 5 e 6 — natureza orçamentária), Patrimonial + Financeiro (Classes 1 a 4 — Ativo, Passivo/PL, VPD e VPA) e Compensação (Classes 7 e 8 — natureza de controle: contratos, convênios, garantias).',
          'Regimes: Enfoque ORÇAMENTÁRIO (art. 35, Lei 4.320 — regime misto: Receita = Caixa/arrecadação; Despesa = Competência/empenho). Enfoque PATRIMONIAL (MCASP — competência integral: VPA e VPD registradas no fato gerador!).',
          'Ativo/Passivo Financeiro (não depende de autorização orçamentária — ex.: caixa, depósitos) vs. Permanente (depende de autorização legislativa — ex.: imóveis, dívida fundada).',
          'Conciliação e conformidade no SIAFI: conformidade de registro de gestão (valida documentos hábeis diários) e conformidade contábil (avalia fidedignidade dos balancetes mensais!).',
          'Relação orçamentário × financeiro × patrimonial: fatos permutativos (compra de equipamento à vista: execução orçamentária + saída financeira, PL inalterado) vs. fatos modificativos (depreciação: VPD patrimonial sem saída financeira nem orçamentária!).',
        ],
      },
      {
        heading: '2. Demonstrações Contábeis Aplicadas ao Setor Público (DCASP)',
        body: 'Conheça o papel exato de cada demonstrativo público cobrado pela FGV:',
        keyPoints: [
          'Balanço Orçamentário (BO): confronta receitas previstas × arrecadadas e despesas fixadas × empenhadas/liquidadas/pagas (apurando superávit/déficit orçamentário).',
          'Balanço Financeiro (BF): evidencia receitas/despesas orçamentárias + recebimentos/pagamentos EXTRAORÇAMENTÁRIOS (ex.: inscrição/pagamento de RP, cauções) e saldos em espécie.',
          'Balanço Patrimonial (BP): ativos e passivos Financeiros e Permanentes (apurando Superávit Financeiro = AF − PF!) e Patrimônio Líquido.',
          'DVP (Demonstração das Variações Patrimoniais): confronta VPAs × VPDs apurando o Resultado Patrimonial do período (substitui a DRE no setor público!). Completam o conjunto: DFC (fluxos de caixa) e DMPL.',
        ],
      },
      {
        heading: '3. Item 6 — Controle, Transparência e Lei de Responsabilidade Fiscal (LC 101/2000)',
        body: 'A LRF estabelece responsabilidade na gestão fiscal mediante ação planejada e transparente, prevenção de riscos e correção de desvios:',
        keyPoints: [
          'Controle Interno (cada Poder — CGU no Executivo Federal, art. 74 CF) × Controle Externo (Congresso Nacional com auxílio do TCU — arts. 70–71 CF: parecer prévio em contas do Presidente, julgamento de contas de administradores e fiscalização contábil, financeira, orçamentária, operacional e patrimonial).',
          'Limites de Pessoal na União (art. 19–20): teto de 50% da RCL (40,9% Executivo | 6% Judiciário | 2,5% Legislativo + TCU | 0,6% MPU). Alerta = 90% do limite | Prudencial = 95% (veda aumento, criação de cargos, hora extra!).',
          'Transparência (art. 48): portais em TEMPO REAL de execução orçamentária e financeira + relatórios fiscais.',
          'RREO (bimestral — em até 30 dias) e RGF (quadrimestral — em até 30 dias). Regra de Ouro (art. 167, III CF): operações de crédito não podem superar despesas de capital!',
          'Art. 42 (final de mandato — últimos 2 quadrimestres): vedado contrair obrigação de despesa que não possa ser cumprida integralmente no mandato sem disponibilidade de caixa suficiente.',
        ],
        codeBlock: `PCASP (CLASSES) + LIMITES DE PESSOAL & RELATÓRIOS DA LRF:
+------------------------+------------------------------------------------+
| Natureza / Relatório   | Regra / Periodicidade                          |
+------------------------+------------------------------------------------+
| PCASP 1–4              | Patrimonial (Ativo, Passivo/PL, VPD, VPA)      |
| PCASP 5–6              | Orçamentária (controles/execução da LOA)       |
| PCASP 7–8              | Controle / Compensação (contratos, garantias)  |
| RREO / RGF (LRF)       | Bimestral (30d) / Quadrimestral (30d)          |
| Limite Pessoal União   | 50% RCL (Exec. 40,9% | Alerta 90% | Prud. 95%) |
+------------------------+------------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'VPA / VPD', definition: 'Variação Patrimonial Aumentativa (receita patrimonial) e Diminutiva (despesa patrimonial) apuradas por competência na DVP.' },
      { term: 'RCL', definition: 'Receita Corrente Líquida — base de cálculo dos limites da LRF (12 últimos meses, com deduções legais).' },
      { term: 'Conformidade Contábil', definition: 'Atesto mensal no SIAFI de que os demonstrativos refletem fidedignamente os atos e fatos da gestão.' },
      { term: 'Art. 42 da LRF', definition: 'Proíbe deixar contas sem lastro de caixa nos últimos dois quadrimestres do mandato do titular de Poder.' },
    ],
    concreteExample: {
      title: 'Impacto de Depreciação e Pagamento de RP',
      scenario: 'Ato 1: registro contábil da depreciação mensal de R$ 5.000 de servidores. Ato 2: pagamento de R$ 20.000 de Restos a Pagar do ano anterior.',
      resolution: 'Ato 1: fato patrimonial (VPD na DVP reduzindo PL), SEM despesa orçamentária nem desembolso financeiro! Ato 2: dispêndio EXTRAORÇAMENTÁRIO (sai no Balanço Financeiro, não é despesa orçamentária do ano atual!).',
    },
    fgvTrap: 'NÃO confunda RREO (bimestral — publicado pelo Executivo) com RGF (quadrimestral — publicado por cada Poder/órgão)! E o limite de alerta na LRF é 90%, enquanto o prudencial é 95%!',
    activities: [
      {
        id: 'act-gof4-1',
        type: 'quiz',
        prompt: 'No setor público, o reconhecimento da despesa sob o enfoque ORÇAMENTÁRIO (Lei nº 4.320/1964) e sob o enfoque PATRIMONIAL (MCASP) ocorre, respectivamente, nos momentos de:',
        options: [
          'Pagamento e arrecadação.',
          'Empenho e ocorrência do fato gerador (competência integral).',
          'Licitação e assinatura do contrato.',
          'Fixação na LOA e pagamento.',
        ],
        correctIndex: 1,
        feedback: 'Art. 35 da Lei 4.320/64 (orçamentário): despesa no empenho. MCASP (patrimonial): VPD na ocorrência do fato gerador (competência).',
      },
      {
        id: 'act-gof4-2',
        type: 'quiz',
        prompt: 'Na Lei de Responsabilidade Fiscal (LC nº 101/2000), ao ultrapassar o Limite Prudencial de despesa com pessoal (95% do limite máximo), qual medida passa a ser vedada?',
        options: [
          'Concessão de vantagens/reajustes e criação de cargos ou horas extras (salvo exceções legais).',
          'Publicação do RGF e do RREO.',
          'Pagamento da folha salarial regular existente.',
          'Fiscalização pelo Tribunal de Contas.',
        ],
        correctIndex: 0,
        feedback: 'Art. 22, parágrafo único da LRF: acima de 95% do limite máximo aplicam-se vedações a aumentos, criação de cargos e horas extras.',
      },
    ],
  },
  {
    id: 'guide-gof-5',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-5',
    editalCode: 'GOF 7–8',
    title: 'Análise de Custos, Indicadores (4 Es), Controles Gerenciais e Governança Orçamentária',
    subtitle: 'Itens 7 e 8: custo-benefício, desvios orçado×realizado, custos fixos/variáveis, TCO, segregação de funções, riscos, compliance e LINDB (arts. 20–28)',
    readTimeMin: 14,
    tags: ['Custos 7', '4 Es', 'Controles 8', 'Compliance', 'Accountability'],
    sections: [
      {
        heading: '1. Item 7 — Priorização, Os 4 Es e Análise de Custos e Desvios',
        body: 'O orçamento orienta escolhas sob escassez de recursos públicos, exigindo comparar custos, benefícios e resultados alcançados:',
        keyPoints: [
          'Técnicas de priorização: Orçamento Incremental (ajusta o ano anterior) vs. Orçamento Base-Zero (rejustifica 100% de cada gasto do zero!).',
          'Os 4 Es do gasto público: Economicidade (comprar mais barato com qualidade), Eficiência (relação insumo/produto — fazer bem feito), Eficácia (grau de alcance da meta) e Efetividade (impacto real na sociedade!).',
          'Análise de Custos: Fixos (independem do volume no curto prazo — ex.: aluguel/vigilância) vs. Variáveis (crescem proporcionalmente ao uso — ex.: licenças por usuário/impressões); Diretos (alocados diretamente ao objeto) vs. Indiretos (rateados).',
          'Análise de desvios (Orçado × Realizado): decompõe variações em preço (tarifa maior) ou volume (consumo acima do previsto) para revisão de projeções e alternativas (ex.: comprar vs. alugar/nuvem pelo TCO — Custo Total de Propriedade!).',
          'Indicadores de execução orçamentária: taxa de empenho (Empenhado ÷ Dotação), taxa de liquidação (Liquidado ÷ Empenhado) e índice de inscrição em Restos a Pagar.',
        ],
      },
      {
        heading: '2. Item 8 — Controles Internos (COSO), Segregação de Funções e Riscos',
        body: 'Controles gerenciais reduzem fraudes, erros, estouros de limites orçamentários e desperdícios:',
        keyPoints: [
          'Framework COSO ICIF (5 componentes): Ambiente de Controle, Avaliação de Riscos, Atividades de Controle, Informação & Comunicação e Monitoramento.',
          'Segregação de Funções (regra de ouro!): separar funções incompatíveis em pessoas distintas — quem solicita a compra ≠ quem licita ≠ quem ordena a despesa ≠ quem atesta/recebe ≠ quem contabiliza ≠ quem efetua o pagamento.',
          'Tipos de controles: Preventivos (impedem erro antes: alçadas, travas de sistema SIAFI, segregação), Detectivos (identificam falha após ocorrer: conciliação bancária, auditoria, análise de desvios) e Corretivos (saneamento e prevenção de reincidência).',
          'Tratamento de inconsistências e monitoramento de limites orçamentários (evitando despesa sem crédito ou acima do limite financeiro).',
        ],
      },
      {
        heading: '3. Compliance Público, Governança e Responsabilização (LINDB Arts. 20–28)',
        body: 'Governança orçamentária une integridade normativa (compliance), transparência (accountability) e segurança jurídica ao gestor público:',
        keyPoints: [
          'Compliance no setor público: aderência contínua às leis, regulamentos, padrões éticos e normas internas (integridade, prevenção de conflito de interesses e sanções administrativas).',
          'Accountability orçamentária: explicar por que se priorizou determinado gasto, apresentar resultados atingidos e responder perante órgãos de controle (CGU/TCU) e sociedade.',
          'LINDB (Lei nº 13.655/2018 — arts. 20–28): exige considerar consequências práticas das decisões e fixa que o agente público só responde pessoalmente por suas decisões ou opiniões técnicas em caso de DOLO ou ERRO GROSSEIRO (art. 28)!',
        ],
        codeBlock: `OS 4 ES + TIPOS DE CONTROLE INTERNO + LINDB (GOF 7–8):
  [Insumo] ──Economicidade──▶ [Processo] ──Eficiência──▶ [Produto] ──Eficácia──▶ [Impacto]
                                                                               └─Efetividade!

+--------------------+----------------------------------------------------+
| Tipo de Controle   | Exemplo Prático na Execução Financeira             |
+--------------------+----------------------------------------------------+
| Preventivo         | Segregação de funções e trava de saldo no SIAFI    |
| Detectivo          | Conciliação bancária e relatório de desvios        |
| Corretivo          | Estorno de lançamento e abertura de sindicância    |
+--------------------+----------------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'TCO (Custo Total de Propriedade)', definition: 'Soma de aquisição + manutenção + energia + suporte + descarte usada para comparar compra × aluguel.' },
      { term: 'Orçamento Base-Zero', definition: 'Metodologia em que cada despesa precisa ser justificada integralmente a cada novo ciclo, sem presumir manutenção.' },
      { term: 'Segregação de Funções', definition: 'Divisão de etapas críticas entre servidores distintos para impedir fraude ou erro oculto.' },
      { term: 'Erro Grosseiro (LINDB)', definition: 'Falha manifesta, inescusável e grave (culpa grave) que autoriza responsabilização pessoal do agente público (art. 28).' },
    ],
    concreteExample: {
      title: 'Análise de Alternativas e Controle Detectivo',
      scenario: 'O BCB compara comprar servidores físicos (alto investimento inicial + energia/manutenção) vs. nuvem (custo variável por uso), e descobre divergência mensal no extrato bancário.',
      resolution: '1) A comparação financeira completa usa TCO e análise custo-benefício (custos fixos × variáveis). 2) A divergência detectada via conciliação mensal é fruto de um controle DETECTIVO — exigindo ação CORRETIVA imediata.',
    },
    fgvTrap: 'É plenamente possível ser EFICAZ sem ser EFICIENTE (entregou 100% da meta, mas gastando o dobro do previsto!). E pelo art. 28 da LINDB, o agente público não responde por mera divergência interpretativa — exige-se dolo ou erro grosseiro.',
    activities: [
      {
        id: 'act-gof5-1',
        type: 'quiz',
        prompt: 'Um programa público reduziu o custo por atendimento em 15%, entregou 100% dos 1.000 atendimentos planejados e provocou queda de 25% na inadimplência da região. Esses resultados indicam, respectivamente:',
        options: [
          'Efetividade, economicidade e eficiência.',
          'Eficiência/economicidade, eficácia e efetividade.',
          'Eficácia, efetividade e custo fixo.',
          'Conformidade, segregação e dolo.',
        ],
        correctIndex: 1,
        feedback: 'Menor custo por produto = eficiência/economicidade; meta cumprida = eficácia; impacto social real = efetividade.',
      },
      {
        id: 'act-gof5-2',
        type: 'quiz',
        prompt: 'Nos termos do art. 28 da LINDB (incluído pela Lei nº 13.655/2018), o agente público responderá pessoalmente por suas decisões ou opiniões técnicas em caso de:',
        options: [
          'Culpa leve ou mera divergência de interpretação.',
          'Dolo ou erro grosseiro.',
          'Responsabilidade objetiva automática.',
          'Apenas condenação penal transitada em julgado.',
        ],
        correctIndex: 1,
        feedback: 'Art. 28 da LINDB: o agente público responde pessoalmente apenas em caso de dolo ou erro grosseiro.',
      },
    ],
  },

  // ===================== SEGURANÇA INSTITUCIONAL (4 BLOCOS — ITENS 1 A 5) =====================
  {
    id: 'guide-seg-1',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-1',
    editalCode: 'SEG 1',
    title: 'Gerenciamento de Riscos Operacionais Aplicados à Segurança (ISO 31000)',
    subtitle: 'Item 1: identificação/classificação de ativos, vulnerabilidades, ameaças, probabilidade × impacto, apetite a risco e mitigação',
    readTimeMin: 12,
    tags: ['Riscos 1', 'ISO 31000', 'Ativos/Ameaças', 'Mitigação'],
    sections: [
      {
        heading: '1. Identificação e Classificação de Ativos, Ameaças e Vulnerabilidades',
        body: 'Segundo a ABNT NBR ISO 31000, risco é o "efeito da incerteza nos objetivos". Na segurança institucional do BCB, protege-se todo ativo que sustente a missão pública:',
        keyPoints: [
          'Ativos: Pessoas, Meio Circulante/Valores, Instalações Físicas, Sistemas/TI, Informações (classificadas por criticidade e sigilo!) e Imagem/Reputação.',
          'Ameaça: causa potencial de incidente indesejado (intencional/maliciosa ou acidental; interna ou externa; natural ou humana).',
          'Vulnerabilidade: fragilidade de um ativo ou controle que pode ser explorada por uma ameaça (ex.: porta sem controle biométrico, servidor sem patch).',
          'Evento de Risco = Ameaça explora Vulnerabilidade atingindo um Ativo → gera Impacto!',
        ],
      },
      {
        heading: '2. Matriz Probabilidade × Impacto, Risco Inerente vs. Residual',
        body: 'Avaliar riscos permite priorizar recursos escassos onde o dano potencial é maior:',
        keyPoints: [
          'Probabilidade (chance de ocorrer: baixa, média, alta) × Impacto (severidade financeira, operacional, legal ou reputacional: baixo, médio, alto, crítico).',
          'Risco Inerente: nível de risco ANTES de considerar os controles existentes. Risco Residual: risco que permanece APÓS aplicar os controles mitigadores.',
          'Apetite a Risco (nível global aceito pela alta gestão) vs. Tolerância a Risco (variação aceitável em torno de uma meta específica).',
        ],
      },
      {
        heading: '3. Alternativas de Tratamento/Mitigação e Defesa em Profundidade',
        body: 'Todo risco avaliado fora do apetite exige escolha deliberada de resposta e controles em camadas:',
        keyPoints: [
          '4 Respostas ao Risco: 1) Evitar (descontinuar atividade perigosa); 2) Mitigar/Reduzir (implantar controles reduzindo probabilidade ou impacto); 3) Transferir/Compartilhar (seguro, cláusula contratual); 4) Aceitar/Reter (assumir formalmente se dentro do apetite ou custo > benefício).',
          'Defesa em Profundidade (camadas concêntricas): perímetro externo (muros/CFTV) → controle de acesso físico (crachá/biometria) → áreas críticas restritas (dupla custódia) → controles lógicos (firewall/MFA/criptografia).',
        ],
        codeBlock: `EQUAÇÃO & MATRIZ DE RISCOS (ISO 31000 — SEG 1):
  [Ameaça] × [Vulnerabilidade] ──▶ [Evento no Ativo] ──▶ Risco = Probabilidade × Impacto

  Prob. Alta  |  Médio    |  ALTO     |  CRÍTICO  |
  Prob. Média |  Baixo    |  Médio    |  ALTO     |
  Prob. Baixa |  Trivial  |  Baixo    |  Médio    |
              +-----------+-----------+-----------+
               Imp. Baixo   Imp. Médio  Imp. Alto
  Tratamento: Evitar | Mitigar (reduzir) | Transferir (seguro) | Aceitar (reter)`,
      },
    ],
    glossary: [
      { term: 'Risco Residual', definition: 'Nível de risco remanescente após a implementação dos controles mitigadores.' },
      { term: 'Apetite a Risco', definition: 'Quantidade e tipo de risco que a instituição aceita assumir para cumprir seus objetivos estratégicos.' },
      { term: 'Defesa em Profundidade', definition: 'Estratégia que sobrepõe múltiplas camadas físicas, humanas e lógicas de proteção.' },
      { term: 'Ameaça vs. Vulnerabilidade', definition: 'Ameaça é o agente/evento potencial externo ou interno; Vulnerabilidade é a fraqueza explorável no ativo.' },
    ],
    concreteExample: {
      title: 'Transferir Risco ≠ Transferir Responsabilidade',
      scenario: 'O órgão contrata seguro patrimonial contra incêndio para um arquivo estratégico e terceiriza a vigilância armada.',
      resolution: 'O risco FINANCEIRO foi parcialmente compartilhado/transferido via seguro, mas a responsabilidade institucional, legal e reputacional perante a sociedade PERMANECE integralmente no órgão público!',
    },
    fgvTrap: 'NÃO confunda Risco Inerente (sem controles) com Risco Residual (com controles)! Além disso, ausência de patch de atualização é VULNERABILIDADE — ransomware é AMEAÇA.',
    activities: [
      {
        id: 'act-seg1-1',
        type: 'quiz',
        prompt: 'A existência de um servidor crítico com senha padrão de fábrica ("admin/admin") exposto à rede interna configura tecnicamente:',
        options: ['Um ativo reputacional', 'Uma vulnerabilidade', 'Risco residual aceito', 'Transferência de risco'],
        correctIndex: 1,
        feedback: 'Senha padrão é uma fraqueza/falha no controle passível de exploração por ameaça — portanto, uma VULNERABILIDADE.',
      },
      {
        id: 'act-seg1-2',
        type: 'quiz',
        prompt: 'O nível de risco que permanece mesmo depois de instalados controles de segurança, firewalls e biometria denomina-se:',
        options: ['Risco inerente', 'Risco residual', 'Ameaça zero-day', 'Apetite nulo'],
        correctIndex: 1,
        feedback: 'Risco residual é o risco remanescente após a aplicação dos controles mitigadores.',
      },
    ],
  },
  {
    id: 'guide-seg-2',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-2',
    editalCode: 'SEG 2',
    title: 'Continuidade de Negócios (ISO 22301) e Gerenciamento de Crises',
    subtitle: 'Item 2: BIA, RTO, RPO, MTPD, planos integrados (PCE/PCO/PCN/PRD), Hot/Warm/Cold Sites e gabinete/comunicação de crise',
    readTimeMin: 12,
    tags: ['Continuidade 2', 'BIA', 'RTO/RPO', 'Crises', 'ISO 22301'],
    sections: [
      {
        heading: '1. Gestão de Continuidade de Negócios (GCN) e Parâmetros da BIA',
        body: 'A ABNT NBR ISO 22301 prepara a instituição para manter serviços essenciais ativos mesmo diante de incidentes severos (incêndio, apagão, ciberataque, pandemia):',
        keyPoints: [
          'BIA (Análise de Impacto nos Negócios): identifica processos críticos, interdependências, recursos mínimos e impactos ao longo do tempo.',
          'MTPD (Maximum Tolerable Period of Disruption): tempo máximo absoluto de paralisação antes de dano irreversível/inaceitável à missão.',
          'RTO (Recovery Time Objective): TEMPO máximo alvo para RESTABELECER o serviço (sempre RTO ≤ MTPD!).',
          'RPO (Recovery Point Objective): PERDA máxima aceitável de dados medida em tempo (determina a frequência obrigatória dos backups/replicação!).',
        ],
      },
      {
        heading: '2. Arquitetura de Planos e Estratégias de Redundância (Sites Alternativos)',
        body: 'Cada fase da resposta exige um plano específico e infraestrutura proporcional à criticidade do sistema:',
        keyPoints: [
          'PCE (Plano de Contingência/Emergência): foco imediato em SALVAR VIDAS e evacuar instalações (brigada, incêndio).',
          'PCO (Plano de Continuidade Operacional): mantém operações mínimas críticas funcionando (ex.: trabalho remoto/site alternativo).',
          'PCN (Plano de Continuidade de Negócios): conjunto abrangente de diretrizes estratégicas e táticas.',
          'PRD (Plano de Recuperação de Desastres): foco técnico na restauração de TI, redes, bancos e data centers.',
          'Sites alternativos: Hot Site (infraestrutura + dados sincronizados — RTO/RPO mínimos, custo alto); Warm Site (equipamentos prontos mas exige carregar backups); Cold Site (apenas prédio/energia/ar — mais barato e lento).',
        ],
      },
      {
        heading: '3. Gerenciamento de Crises e Testes/Exercícios Periódicos',
        body: 'Crises envolvem eventos raros, de alto impacto, urgência e pressão midiática/social:',
        keyPoints: [
          'Fases da gestão de crises: Prevenção/Preparação → Detecção e Acionamento do Gabinete/Comitê de Crise → Resposta coordenada (comando unificado e porta-voz ÚNICO com comunicação transparente!) → Recuperação → Lições Aprendidas.',
          'Um plano não testado tende a falhar na crise real! Tipos de exercícios: tabletop (discussão de mesa), simulado funcional (parcial) e teste real integral (failover).',
        ],
        codeBlock: `LINHA DO TEMPO DE INTERRUPÇÃO — RPO × RTO × MTPD (ISO 22301):
  [Último Backup] ◀── RPO (dados) ──▶ [INCIDENTE] ── RTO (tempo) ──▶ [Retorno!] ──▶ [MTPD]
                                       (parada)                      (meta≤MTPD)    (colapso)

  Hot Site (imediato / $$$)  |  Warm Site (horas / $$)  |  Cold Site (dias / $)`,
      },
    ],
    glossary: [
      { term: 'BIA', definition: 'Análise de Impacto nos Negócios que mapeia processos críticos e define RTO, RPO e MTPD.' },
      { term: 'RTO vs. RPO', definition: 'RTO = tempo máximo fora do ar (Time); RPO = perda máxima tolerável de dados/intervalo de backup (Point).' },
      { term: 'Tabletop Exercise', definition: 'Simulação em mesa onde líderes percorrem cenários hipotéticos para testar tomada de decisão do gabinete de crise.' },
      { term: 'Porta-Voz Único', definition: 'Princípio de comunicação de crise que centraliza mensagens oficiais para evitar contradições e pânico.' },
    ],
    concreteExample: {
      title: 'Dimensionando Backup pelo RPO',
      scenario: 'Um sistema de liquidação financeira determina RPO = 10 minutos e RTO = 1 hora.',
      resolution: '1) Para cumprir RPO = 10 min, o sistema precisa replicar dados no mínimo a cada 10 minutos (backup diário causaria perda de até 24h — inaceitável!). 2) Para cumprir RTO = 1h, exige-se Hot Site/failover rápido.',
    },
    fgvTrap: 'NÃO inverta RTO e RPO! RPO olha PARA TRÁS (quantos minutos de dados podem se perder desde o último backup); RTO olha PARA FRENTE (em quanto tempo o sistema volta ao ar).',
    activities: [
      {
        id: 'act-seg2-1',
        type: 'quiz',
        prompt: 'Um banco define que, em caso de queda do data center, não pode perder mais do que 15 minutos de transações registradas. Esse parâmetro corresponde ao:',
        options: ['RTO (Recovery Time Objective)', 'RPO (Recovery Point Objective)', 'Cold Site', 'PCE'],
        correctIndex: 1,
        feedback: 'Perda máxima aceitável de dados (no passado, até o último backup/replicação) é o RPO.',
      },
      {
        id: 'act-seg2-2',
        type: 'quiz',
        prompt: 'Qual tipo de site alternativo mantém equipamentos ligados e dados continuamente espelhados em tempo real, garantindo recuperação quase instantânea?',
        options: ['Cold Site', 'Warm Site', 'Hot Site', 'Arquivo Intermediário'],
        correctIndex: 2,
        feedback: 'Hot Site dispõe de infraestrutura ativa e dados sincronizados continuamente para RTO e RPO mínimos.',
      },
    ],
  },
  {
    id: 'guide-seg-3',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-3',
    editalCode: 'SEG 3',
    title: 'Prevenção de Fraudes e Delitos Internos',
    subtitle: 'Item 3: Triângulo (Cressey) e Diamante da Fraude, Árvore ACFE, insiders, red flags, controles preventivos/detectivos e cadeia de custódia',
    readTimeMin: 12,
    tags: ['Fraudes 3', 'Triângulo Cressey', 'Insiders', 'Cadeia de Custódia'],
    sections: [
      {
        heading: '1. Modelos Explicativos (Triângulo, Diamante e Árvore da Fraude ACFE)',
        body: 'Delitos internos envolvem agentes com acesso legítimo que abusam da confiança institucional para obter vantagem indevida:',
        keyPoints: [
          'Triângulo da Fraude (Donald Cressey): 1) Pressão/Incentivo (dívida, meta irreal, vício), 2) Oportunidade (falha de controles — ÚNICO vértice sob controle direto do órgão!) e 3) Racionalização (autojustificativa moral falsa).',
          'Diamante da Fraude (Wolfe & Hermanson): adiciona o 4º fator — Capacidade (habilidade técnica, posição ou poder para burlar controles).',
          'Árvore da Fraude (ACFE — 3 grandes categorias ocupacionais): 1) Corrupção (suborno, conflito de interesses, extorsão), 2) Apropriação Indébita de Ativos (mais frequente — desvio de bens/pagamentos fantasma) e 3) Demonstrações Fraudulentas (maior prejuízo médio!).',
        ],
      },
      {
        heading: '2. Ameaça Interna (Insiders) e Sinais de Alerta (Red Flags)',
        body: 'Ameaça interna pode ser MALICIOSA (dolo/espionagem/sabotagem) ou NEGLIGENTE (erro humano/descumprimento de política por desatenção):',
        keyPoints: [
          'Red flags comportamentais: estilo de vida incompatível com renda, recusa sistemática em tirar férias, resistência a auditorias/mudança de posto, relação excessivamente próxima com fornecedor, acesso frequente fora do expediente sem justificativa.',
          'Red flags processuais: fracionamento de compras, fornecedores com mesmo endereço/conta bancária de servidor, excesso de aditivos emergenciais e ausência de concorrência.',
        ],
      },
      {
        heading: '3. Controles Antifraude, Canal de Denúncias e Cadeia de Custódia',
        body: 'Combater fraudes exige prevenir a oportunidade, detectar anomalias cedo e preservar evidências legais para PAD ou processo penal:',
        keyPoints: [
          'Preventivos: segregação de funções, dupla custódia/alçada de aprovação, rodízio de funções críticas, férias obrigatórias (revela fraudes mantidas por manipulação manual!), background check e código de ética.',
          'Detectivos: trilhas de auditoria imutáveis, análise contínua de dados (data analytics/outliers), DLP e canal de denúncias confidencial/anônimo com proteção contra retaliação (whistleblowing — Lei 13.608/2018).',
          'Preservação de evidências (Cadeia de Custódia — arts. 158-A a 158-F CPP): documentar coleta, integridade (hash criptográfico de logs/discos!), armazenamento e posse cronológica para não invalidar provas em juízo!',
        ],
        codeBlock: `MODELO ANTIFRAUDE (SEG 3):
  Triângulo de Cressey:   [Pressão] + [OPORTUNIDADE*] + [Racionalização]
                                        ↑ controles atacam aqui!
  Diamante:               + [Capacidade]

  ACFE: Corrupção | Apropriação Indébita (mais comum) | Dem. Fraudulentas (maior dano)
  Defesas: Segregação | Dupla custódia | Férias obrigatórias | Logs imutáveis | Hash`,
      },
    ],
    glossary: [
      { term: 'Insider Malicioso vs. Negligente', definition: 'Malicioso age com intenção deliberada de lesar/vazar; Negligente causa incidente por erro ou descuido.' },
      { term: 'Red Flags', definition: 'Indícios comportamentais ou contábeis atípicos que sinalizam risco aumentado de fraude (não são prova isolada!).' },
      { term: 'Dupla Custódia', definition: 'Exigência de 2 agentes distintos simultâneos para abrir cofres, acessar chaves criptográficas ou liberar valores.' },
      { term: 'Cadeia de Custódia', definition: 'Registro documental contínuo que garante autenticidade e integridade de vestígios e provas digitais.' },
    ],
    concreteExample: {
      title: 'Férias Obrigatórias e Cadeia de Custódia Digital',
      scenario: 'Um tesoureiro nunca tira férias há 4 anos e realiza sozinho conciliações. Quando afastado por doença, o substituto nota transferências suspeitas.',
      resolution: '1) A falta de rodízio e segregação criou OPORTUNIDADE (Cressey). 2) Ao apurar o incidente, a equipe deve gerar cópia forense e registrar o HASH (SHA-256) dos logs preservando a cadeia de custódia.',
    },
    fgvTrap: 'Sinais de alerta (red flags) justificam investigação/auditoria mais profunda, mas NUNCA provam fraude isoladamente! E lembre: a maioria das fraudes ocupacionais é descoberta por DENÚNCIA (canal de integridade)!',
    activities: [
      {
        id: 'act-seg3-1',
        type: 'quiz',
        prompt: 'No Diamante da Fraude, qual quarto elemento foi acrescentado ao Triângulo clássico de Donald Cressey?',
        options: ['Inflação monetária', 'Capacidade (habilidade técnica/posição para fraudar)', 'Impunidade absoluta', 'Sinal de alerta'],
        correctIndex: 1,
        feedback: 'Wolfe & Hermanson acrescentaram a CAPACIDADE (posição, inteligência técnica ou acesso para concretizar a fraude).',
      },
      {
        id: 'act-seg3-2',
        type: 'quiz',
        prompt: 'Segundo os levantamentos da ACFE, qual categoria de fraude ocupacional ocorre com MAIOR frequência e qual gera o MAIOR prejuízo médio, respectivamente?',
        options: [
          'Apropriação indébita de ativos (mais frequente) e demonstrações financeiras fraudulentas (maior dano médio).',
          'Corrupção (mais frequente) e furto de papel (maior dano).',
          'Demonstrações fraudulentas (mais frequente) e apropriação indébita (maior dano).',
          'Ambas têm exatamente a mesma frequência e dano.',
        ],
        correctIndex: 0,
        feedback: 'Árvore ACFE: apropriação indébita de ativos é a mais comum; fraude em demonstrações financeiras causa o maior prejuízo mediano.',
      },
    ],
  },
  {
    id: 'guide-seg-4',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-4',
    editalCode: 'SEG 4–5',
    title: 'Inteligência Competitiva e Segurança da Informação e Comunicações (SIC)',
    subtitle: 'Itens 4 e 5: ciclo de inteligência, OSINT, contrainteligência, comportamento seguro, gestão de riscos de SIC e ameaças digitais atuais',
    readTimeMin: 14,
    tags: ['Inteligência 4', 'OSINT', 'SIC 5', 'Zero Trust', 'Ameaças Digitais'],
    sections: [
      {
        heading: '1. Item 4 — Inteligência Competitiva, OSINT e Contrainteligência',
        body: 'Inteligência corporativa/competitiva coleta e analisa informações éticas e lícitas para reduzir incertezas, antecipar riscos e proteger decisões estratégicas.',
        keyPoints: [
          'Inteligência Competitiva (100% legal e ética — fontes abertas/OSINT!) ≠ Espionagem industrial (ilícita, envolve invasão, suborno, furto de segredos!).',
          'Ciclo de Inteligência (5 fases): 1) Planejamento/Direcionamento (requisitos decisórios) → 2) Coleta/Obtenção (OSINT, relatórios, imprensa, diários oficiais, CERT.br) → 3) Processamento/Avaliação (confiabilidade da fonte e veracidade) → 4) Análise e Produção (conhecimento útil!) → 5) Disseminação e Feedback.',
          'Contrainteligência: ações voltadas a neutralizar ameaças adversas e proteger segredos institucionais — divide-se em Segurança Ativa (detecção/investigação de espionagem ou vazamento) e Segurança Passiva (orgânica: pessoal, documentação, instalações, comunicações e informática).',
        ],
      },
      {
        heading: '2. Item 5 — Segurança da Informação e Comunicações (SIC) e Comportamento Seguro',
        body: 'As normas ISO/IEC 27001/27002 e diretrizes do GSI reforçam que o elo humano precisa de cultura e hábitos seguros diários:',
        keyPoints: [
          'Política de Mesa Limpa e Tela Limpa: bloquear sessão (Win+L / Ctrl+Cmd+Q) ao sair, não deixar documentos restritos sobre a mesa e proteger contra shoulder surfing (espiar por cima do ombro).',
          'Senhas e acessos: frases-senha longas e únicas (gerenciador de senhas), MFA obrigatório, nunca compartilhar credenciais nem anotar em post-it.',
          'Teletrabalho e viagens: VPN institucional em redes Wi-Fi externas/públicas, filtro de privacidade de tela, evitar carregadores USB desconhecidos (juice jacking) e não conectar pendrives achados (USB drop/baiting!).',
          'Gestão de riscos de SIC: inventário de ativos digitais, classificação da informação, controle de fornecedores de TI e arquitetura Zero Trust ("nunca confie, sempre verifique").',
        ],
      },
      {
        heading: '3. Ameaças Mais Comuns no Ambiente Digital Corporativo',
        body: 'Reconheça os vetores de ataque contemporâneos mais cobrados em concursos de órgãos financeiros e segurança institucional:',
        keyPoints: [
          'BEC (Business Email Compromise): golpe sofisticado por e-mail comprometido ou falsificado simulando diretor/fornecedor para desviar pagamentos (defesa: confirmação por segundo canal independente!).',
          'Spear Phishing e Deepfake/Vishing: clonagem de voz/vídeo por IA ou ligações falsas de "suporte de TI" gerando urgência artificial.',
          'Ransomware de dupla extorsão: além de cifrar os sistemas, exfiltra dados sigilosos ameaçando vazá-los publicamente.',
          'Shadow IT e vazamento em IA generativa: uso de apps não homologados ou envio de dados internos/sigilosos a LLMs públicos.',
        ],
        codeBlock: `CICLO DE INTELIGÊNCIA (5 FASES) + PROTEÇÃO DE SIC (SEG 4–5):
  [1. Planejamento] ─▶ [2. Coleta (OSINT)] ─▶ [3. Processamento]
                                                     │
  [Feedback] ◀──── [5. Disseminação] ◀─── [4. Análise e Produção]

+-------------------------+--------------------------------------------------+
| Ameaça Digital Moderna  | Defesa Comportamental e Técnica                  |
+-------------------------+--------------------------------------------------+
| BEC / Fraude Fatura     | Conferência por canal secundário independente    |
| Deepfake / Vishing      | Palavra-chave interna + não agir por urgência    |
| USB Drop / Juice Jack.  | Não usar mídia/cabo público sem bloqueio dados   |
| Shadow IT / LLM público | Usar só ferramentas homologadas (sem dado sigil.)|
+-------------------------+--------------------------------------------------+`,
      },
    ],
    glossary: [
      { term: 'OSINT', definition: 'Open Source Intelligence — inteligência obtida legal e eticamente a partir de fontes públicas abertas.' },
      { term: 'Contrainteligência', definition: 'Ramo voltado a proteger a própria instituição contra espionagem, sabotagem e vazamentos.' },
      { term: 'BEC', definition: 'Business Email Compromise — fraude direcionada em que o atacante se passa por executivo ou fornecedor.' },
      { term: 'Juice Jacking', definition: 'Ataque que injeta malware ou rouba dados por meio de cabos/estações USB públicas adulteradas.' },
      { term: 'Zero Trust', definition: 'Arquitetura que exige autenticação e autorização contínuas para cada acesso, interno ou externo.' },
    ],
    concreteExample: {
      title: 'Golpe BEC + Deepfake de Voz',
      scenario: 'Um servidor do financeiro recebe áudio com a voz idêntica do Diretor pedindo pagamento urgente para nova conta bancária de um fornecedor.',
      resolution: 'Ação segura: NÃO efetuar pagamento baseado apenas em áudio/e-mail urgente! Verificar o pedido via canal oficial secundário conhecido (ligação direta ao ramal/sistema ERP autenticado) e reportar à equipe de SI (SIC).',
    },
    fgvTrap: 'Inteligência Competitiva JAMAIS utiliza espionagem, invasão ou compra ilegal de sigilos — se for ilícito, não é inteligência competitiva, é CRIME!',
    activities: [
      {
        id: 'act-seg4-1',
        type: 'quiz',
        prompt: 'A coleta ética e legal de informações disponíveis em portais públicos, relatórios financeiros abertos e boletins do CERT.br para antecipar ameaças denomina-se:',
        options: ['Espionagem industrial', 'OSINT (Inteligência de Fontes Abertas)', 'Juice jacking', 'BEC'],
        correctIndex: 1,
        feedback: 'OSINT utiliza estritamente fontes públicas e lícitas para produzir inteligência preventiva.',
      },
      {
        id: 'act-seg4-2',
        type: 'quiz',
        prompt: 'Qual a conduta MAIS segura ao receber um e-mail do "Diretor" solicitando troca imediata de conta bancária para quitação de fatura de fornecedor?',
        options: [
          'Pagar rapidamente para não atrasar a ordem.',
          'Responder ao próprio e-mail perguntando se é verdadeiro.',
          'Confirmar a solicitação por um canal oficial secundário e independente antes de qualquer alteração financeira.',
          'Encaminhar o arquivo anexo para computadores pessoais.',
        ],
        correctIndex: 2,
        feedback: 'Em golpes BEC o próprio e-mail pode estar comprometido; a validação deve ocorrer por canal independente (telefone/sistema interno).',
      },
    ],
  },

  // ===================== REDAÇÃO FGV (1 BLOCO COMPLETO) =====================
  {
    id: 'guide-redacao-fgv',
    subjectId: 'redacao',
    editalCode: 'DISCURSIVA',
    title: 'Manual Completo da Prova Discursiva FGV (60 Pontos • 20 a 30 Linhas)',
    subtitle: 'Grade oficial do Item 11.6, esqueleto linha a linha, repertório técnico multidisciplinar do BCB 2026 e erros que zeram',
    readTimeMin: 13,
    tags: ['Redação FGV', '60 Pontos', '20–30 Linhas', 'Repertório BCB'],
    sections: [
      {
        heading: '1. Critérios Exatos do Edital nº 02/2026 (Item 11.6)',
        body: 'A Prova Discursiva vale 60 pontos (eliminação se nota < 30 pontos) e exige texto dissertativo-argumentativo entre 20 e 30 linhas manuscritas:',
        keyPoints: [
          'Parte 1A — Abordagem do Tema (21 pts): seleção de argumentos consistentes, domínio técnico do edital e foco integral no recorte pedido.',
          'Parte 1B — Progressão Textual (21 pts): coesão referencial/sequencial, coerência entre parágrafos e encadeamento lógico.',
          'Parte 2A — Seleção Vocabular (6 pts; −0,6 por erro): precisão lexical, ausência de coloquialismos e parônimos corretos.',
          'Parte 2B — Norma Culta (12 pts; −1,2 por erro): vírgula, concordância, regência, crase, colocação pronominal e ortografia.',
          'Eliminação automática: fuga ao tema, menos de 20 linhas ou qualquer marca identificadora/assinatura na folha definitiva (item 11.4).',
        ],
      },
      {
        heading: '2. Esqueleto Nota Máxima (26 a 29 Linhas em 4 Parágrafos)',
        body: 'Escreva períodos curtos e diretos (2 a 3 linhas cada) para zerar descontos severos de norma culta (−1,2 cada!):',
        keyPoints: [
          'Introdução (5–6 linhas): contextualize o tema no Estado Democrático / BCB + apresente tese clara com 2 eixos argumentativos.',
          'Desenvolvimento 1 (7–8 linhas): tópico frasal (eixo 1) + fundamentação normativa/doutrinária + exemplo institucional + análise crítica.',
          'Desenvolvimento 2 (7–8 linhas): conectivo coesivo ("Ademais", "Sob outra perspectiva") + tópico frasal (eixo 2) + repertório técnico + impacto ao cidadão.',
          'Conclusão (5–6 linhas): retomada da tese ("Portanto") + síntese + encaminhamento factível (órgão competente + ação + finalidade pública).',
        ],
      },
      {
        heading: '3. Repertório Técnico Pronto do Edital BCB 2026',
        body: 'Citar corretamente normas e conceitos do próprio edital eleva substancialmente a nota de Abordagem do Tema (Parte 1A):',
        keyPoints: [
          'Tecnologia & IA: LGPD (Lei nº 13.709/18 — princípios da finalidade, necessidade e transparência), Tríade CID, mitigação de vieses/alucinações e supervisão humana (Human-in-the-Loop).',
          'Ética & Integridade: CF/88 art. 37 (LIMPE), Decreto nº 1.171/1994, Lei nº 8.429/1992 (c/ Lei 14.230/21 — dolo específico), SV 13/STF e Triângulo da Fraude (Cressey).',
          'Orçamento & Governança: LC nº 179/2021 (autonomia do BCB e OGU/OAM), LRF (LC nº 101/2000), Lei nº 14.133/2021 (PCA, ETP, TR), os 4 Es e Decreto nº 9.203/2017 (governança pública).',
          'Segurança & Continuidade: ISO 31000 (gestão de riscos), ISO 22301 (PCN/BIA/RTO/RPO) e arquitetura Zero Trust.',
        ],
        codeBlock: `GRADE OFICIAL DE CORREÇÃO FGV — BCB 2026 (60 PONTOS):
+---------------------------------------+--------+--------------------------------+
| Critério (Item 11.6)                  | Pontos | Desconto / Atenção             |
+---------------------------------------+--------+--------------------------------+
| 1A. Abordagem do Tema                 | 21,0   | Tangenciar derruba a nota!     |
| 1B. Progressão Textual / Coesão       | 21,0   | Use conectivos entre parágrafos|
| 2A. Seleção Vocabular                 |  6,0   | −0,6 por erro lexical/oral     |
| 2B. Norma Culta                       | 12,0   | −1,2 por erro gramatical!      |
+---------------------------------------+--------+--------------------------------+
| TOTAL / MÍNIMO ELIMINATÓRIO           | 60,0   | Mínimo 30,0 pts | 20–30 linhas |
+---------------------------------------+--------+--------------------------------+`,
      },
    ],
    glossary: [
      { term: 'Tópico Frasal', definition: 'Frase inicial de cada parágrafo de desenvolvimento que resume com clareza o argumento ali defendido.' },
      { term: 'Tangenciamento', definition: 'Tratar apenas parte marginal do tema sem enfrentar o recorte central exigido pela banca.' },
      { term: 'Progressão Textual', definition: 'Avanço contínuo de ideias entre frases e parágrafos sem repetição circular nem contradições.' },
      { term: 'Impessoalidade Dissertativa', definition: 'Uso consistente da 3ª pessoa ("observa-se", "a Administração") evitando "eu acho" ou "nós devemos".' },
    ],
    concreteExample: {
      title: 'Abertura Nota Máxima (Tema: IA e Governança no Setor Público)',
      scenario: 'Enunciado pede discutir eficiência da IA vs. proteção de dados e supervisão humana.',
      resolution: '"A incorporação de sistemas de inteligência artificial à Administração Pública amplia a eficiência operacional e qualifica a prestação de serviços. Contudo, para que essa transformação respeite o interesse público, é imprescindível assegurar conformidade com a Lei Geral de Proteção de Dados e manter efetiva supervisão humana sobre as decisões automatizadas." (3 linhas, tese dupla clara, vocabulário preciso!).',
    },
    fgvTrap: 'Na FGV, cada deslize de norma culta custa −1,2 ponto (5 erros de vírgula/crase já tiram 6 pontos = 10% da prova!). Prefira segurança sintática e períodos médios a frases rebuscadas de 5 linhas.',
    activities: [
      {
        id: 'act-red-1',
        type: 'quiz',
        prompt: 'Na Prova Discursiva do Edital BCB 02/2026 (60 pontos), quais são os limites de linhas e a pontuação mínima para não ser eliminado?',
        options: [
          '15 a 35 linhas e mínimo de 20 pontos.',
          '20 a 30 linhas e mínimo de 30 pontos.',
          '25 a 40 linhas e mínimo de 42 pontos.',
          'Sem limite mínimo de linhas nem nota de corte.',
        ],
        correctIndex: 1,
        feedback: 'Edital BCB 02/2026: 20 a 30 linhas manuscritas e mínimo eliminatório de 30 pontos (50% de 60).',
      },
      {
        id: 'act-red-2',
        type: 'quiz',
        prompt: 'Segundo a grade oficial do Item 11.6, quanto custa cada erro de Norma Culta (Parte 2B) e de Seleção Vocabular (Parte 2A), respectivamente?',
        options: [
          '−0,2 e −0,1 por erro.',
          '−1,2 e −0,6 por erro.',
          '−2,0 e −1,0 por erro.',
          'Não há desconto por erro gramatical.',
        ],
        correctIndex: 1,
        feedback: 'Parte 2B (Norma Culta, 12 pts): −1,2 por erro. Parte 2A (Seleção Vocabular, 6 pts): −0,6 por erro.',
      },
    ],
  },
];
