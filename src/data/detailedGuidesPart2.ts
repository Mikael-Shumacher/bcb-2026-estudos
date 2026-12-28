import { StudyArticle } from '../types';

/**
 * MÓDULO II — CONHECIMENTOS ESPECÍFICOS + REDAÇÃO (27 Capítulos Completos)
 * Cobertura integral dos 6 blocos específicos (peso 1,2 = 60 pts) + Redação FGV (60 pts)
 */
export const SPECIFIC_DETAILED_GUIDES: StudyArticle[] = [
  // ===================== DIREITO CONSTITUCIONAL E ADMINISTRATIVO (5 BLOCOS — ULTRA-DETALHADO) =====================
  {
    id: 'guide-dir-1',
    subjectId: 'direito',
    topicId: 'dir-1',
    editalCode: 'DC 1.1–1.2',
    title: 'CF/88: Princípios Fundamentais, Direitos Individuais e Direitos Sociais',
    subtitle: 'Arts. 1º a 11 descomplicados: fundamentos, objetivos, art. 5º, remédios constitucionais e direitos sociais',
    readTimeMin: 14,
    tags: ['CF/88', 'Art. 5º', 'Remédios', 'Direitos Sociais'],
    sections: [
      {
        heading: '1. Princípios Fundamentais (Arts. 1º a 4º — Não Confunda!)',
        body: 'A FGV adora misturar Fundamentos (art. 1º), Objetivos (art. 3º) e Princípios das Relações Internacionais (art. 4º). Use os mnemônicos consagrados:',
        keyPoints: [
          'Art. 1º — Fundamentos (SoCiDiVaPlu): Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político.',
          'Art. 2º — Poderes da União: Legislativo, Executivo e Judiciário, INDEPENDENTES e HARMÔNICOS entre si.',
          'Art. 3º — Objetivos (verbos no infinitivo — ConGaErPro): Construir sociedade livre/justa/solidária; Garantir o desenvolvimento nacional; Erradicar pobreza/marginalização e reduzir desigualdades; Promover o bem de todos sem preconceitos.',
          'Art. 4º — Relações Internacionais: independência nacional, prevalência dos direitos humanos, autodeterminação dos povos, não intervenção, igualdade entre Estados, defesa da paz, solução pacífica, repúdio ao terrorismo/racismo, cooperação e concessão de asilo político.',
        ],
      },
      {
        heading: '2. Direitos Individuais (Art. 5º), Remédios Constitucionais e Direitos Sociais (Arts. 6º–11)',
        body: 'Os direitos fundamentais têm aplicação IMEDIATA (art. 5º, § 1º) e protegem brasileiros e estrangeiros residentes ou em trânsito no país.',
        keyPoints: [
          'Casa é asilo inviolável (art. 5º, XI): ninguém entra sem consentimento do morador, SALVO flagrante delito, desastre, prestar socorro (qualquer hora!) ou determinação judicial DURANTE O DIA.',
          'Sigilo de correspondência/dados/comunicações telefônicas (art. 5º, XII): interceptação telefônica só por ordem judicial, para investigação criminal ou instrução processual penal.',
          '5 Remédios Constitucionais: Habeas Corpus (liberdade de locomoção — gratuito, qualquer pessoa); Habeas Data (acesso/retificação de dados pessoais — gratuito, exige recusa administrativa prévia!); Mandado de Segurança (direito líquido e certo não amparado por HC/HD); Mandado de Injunção (falta de norma regulamentadora); Ação Popular (qualquer cidadão com título eleitoral contra ato lesivo ao patrimônio público/moralidade/meio ambiente).',
          'Direitos Sociais (Art. 6º): educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância, assistência aos desamparados (e renda básica familiar).',
        ],
      },
    ],
    glossary: [
      { term: 'Cláusulas Pétreas (Art. 60, § 4º)', definition: 'Núcleo intangível da CF que não pode ser abolido por Emenda: Forma Federativa, Voto direto/secreto/universal/periódico, Separação dos Poderes e Direitos e Garantias Individuais.' },
      { term: 'Eficácia Plena / Contida / Limitada', definition: 'Plena = produz todos os efeitos imediatamente; Contida = imediata, mas lei pode restringir; Limitada = depende de regulamentação posterior.' },
      { term: 'Cidadão (para Ação Popular)', definition: 'Brasileiro em pleno gozo dos direitos políticos (comprovado pelo título de eleitor). Pessoa jurídica NÃO pode propor Ação Popular (Súmula 365/STF).' },
    ],
    concreteExample: {
      title: 'Qual Remédio Constitucional Usar?',
      scenario: 'Um órgão público federal negou administrativamente a João acesso aos registros pessoais sobre ele mantidos em seu banco de dados.',
      resolution: 'Remédio cabível: HABEAS DATA (art. 5º, LXXII), pois trata de informação pessoal do próprio impetrante após negativa administrativa (Súmula 2/STJ). Se fosse informação sobre terceiro ou sobre contrato público, seria Mandado de Segurança!',
    },
    fgvTrap: 'Ordem judicial para entrar na casa SEM consentimento do morador só pode ser cumprida DURANTE O DIA! À noite, só flagrante delito, desastre ou socorro.',
    activities: [
      {
        id: 'act-dir1-1',
        type: 'quiz',
        prompt: 'Qual das opções abaixo corresponde a um OBJETIVO FUNDAMENTAL da República (art. 3º da CF/88) e NÃO a um Fundamento (art. 1º)?',
        options: ['Soberania', 'Pluralismo político', 'Erradicar a pobreza e a marginalização', 'Dignidade da pessoa humana'],
        correctIndex: 2,
        feedback: 'Objetivos (art. 3º) sempre começam com verbos no infinitivo: Construir, Garantir, Erradicar, Promover.',
      },
      {
        id: 'act-dir1-2',
        type: 'caso_pratico',
        prompt: 'Uma empresa privada (pessoa jurídica) quer ajuizar Ação Popular contra um contrato administrativo lesivo ao patrimônio público. Isso é possível?',
        options: [
          'Sim, qualquer pessoa física ou jurídica tem legitimidade.',
          'Não, segundo a CF/88 e a Súmula 365 do STF, apenas o cidadão (eleitor) pode propor Ação Popular.',
          'Sim, desde que autorizada pelo Ministério Público.',
          'Sim, mediante pagamento prévio de custas judiciais.',
        ],
        correctIndex: 1,
        feedback: 'Súmula 365 do STF: Pessoa jurídica NÃO tem legitimidade para propor Ação Popular — somente o cidadão (pessoa natural com direitos políticos ativos).',
      },
    ],
  },
  {
    id: 'guide-dir-2',
    subjectId: 'direito',
    topicId: 'dir-2',
    editalCode: 'DC 1.3–1.4',
    title: 'CF/88: Administração Pública (Arts. 37–41) e Poderes da União',
    subtitle: 'LIMPE, concurso público, acumulação, responsabilidade civil do Estado, estabilidade e Poderes',
    readTimeMin: 13,
    tags: ['Art. 37', 'LIMPE', 'Estabilidade', 'Poderes da União'],
    sections: [
      {
        heading: '1. Administração Pública na Constituição (Arts. 37 a 41)',
        body: 'Todo servidor público federal precisa dominar o art. 37 da CF/88:',
        keyPoints: [
          'Princípios Expressos (LIMPE): Legalidade (Adm. só faz o que a lei autoriza), Impessoalidade (vedação de promoção pessoal em publicidade oficial — art. 37, § 1º), Moralidade (probidade/boa-fé), Publicidade (transparência) e Eficiência (EC 19/98 — resultados com menos custo).',
          'Cargos em Comissão vs. Funções de Confiança (art. 37, V): Funções de confiança são exercidas EXCLUSIVAMENTE por servidores efetivos; Cargos em comissão têm percentual mínimo reservado a efetivos; AMBOS destinam-se apenas a Direção, Chefia e Assessoramento.',
          'Acumulação Remunerada (art. 37, XVI): regra é VEDADA, salvo compatibilidade de horários em 3 hipóteses: 2 de professor; 1 de professor + 1 técnico/científico; ou 2 privativos de saúde.',
          'Responsabilidade Civil Objetiva (art. 37, § 6º): Estado e prestadoras privadas de serviços públicos respondem independentemente de culpa (teoria do risco administrativo), com direito de regresso contra o agente se houver dolo ou culpa.',
          'Estabilidade (art. 41): 3 anos de efetivo exercício + avaliação especial por comissão. Servidor estável só perde o cargo por: sentença judicial transitada em julgado, PAD com ampla defesa, avaliação periódica insuficiente ou corte de despesas de pessoal (art. 169, § 4º).',
        ],
      },
      {
        heading: '2. Organização dos Poderes da União (Legislativo, Executivo e Judiciário)',
        body: 'Cada Poder tem uma função típica principal e funções atípicas (sistema de freios e contrapesos / checks and balances):',
        keyPoints: [
          'Poder Legislativo (Congresso Nacional = Câmara dos Deputados [povo, proporcional] + Senado Federal [Estados/DF, 3 senadores cada]): função típica de legislar e fiscalizar (com auxílio do TCU).',
          'Poder Executivo (Presidente da República, auxiliado pelos Ministros de Estado): função típica de administrar/executar leis e chefia de Estado e de Governo.',
          'Poder Judiciário (STF, CNJ, STJ, TRFs/Juízes Federais, Trabalho, Eleitoral, Militar, Estados): função típica jurisdicional (dizer o direito em definitivo).',
        ],
      },
    ],
    glossary: [
      { term: 'Teoria do Risco Administrativo', definition: 'Responsabilidade objetiva do Estado que admite excludentes (culpa exclusiva da vítima, caso fortuito/força maior ou fato exclusivo de terceiro).' },
      { term: 'Súmula Vinculante 13 (Nepotismo)', definition: 'Veda nomeação de cônjuge, companheiro ou parente até o 3º grau para cargo em comissão/função gratificada, inclusive nepotismo cruzado.' },
    ],
    concreteExample: {
      title: 'Excludente na Responsabilidade Objetiva',
      scenario: 'Um motorista particular avança o sinal vermelho em alta velocidade e colide sozinho contra uma viatura oficial devidamente parada no semáforo.',
      resolution: 'Pela Teoria do Risco Administrativo, a CULPA EXCLUSIVA DA VÍTIMA rompe o nexo causal e EXCLUI a responsabilidade civil do Estado.',
    },
    fgvTrap: 'NÃO confunda Função de Confiança (EXCLUSIVA de servidores efetivos) com Cargo em Comissão (livre nomeação e exoneração, com percentual mínimo para efetivos)!',
    activities: [
      {
        id: 'act-dir2-1',
        type: 'quiz',
        prompt: 'As funções de confiança na Administração Pública (art. 37, V da CF/88) devem ser exercidas:',
        options: [
          'Livremente por qualquer cidadão sem vínculo prévio.',
          'Exclusivamente por servidores ocupantes de cargo efetivo.',
          'Apenas por terceirizados de apoio técnico.',
          'Por qualquer pessoa indicada pelo chefe do departamento.',
        ],
        correctIndex: 1,
        feedback: 'Art. 37, V da CF/88: funções de confiança são EXCLUSIVAS de servidores efetivos.',
      },
    ],
  },
  {
    id: 'guide-dir-3',
    subjectId: 'direito',
    topicId: 'dir-3',
    editalCode: 'DA 1',
    title: 'Atos Administrativos: Requisitos (COFIFOMO), Atributos (PATI) e Extinção',
    subtitle: 'Guia completo com distinções concretas entre anulação, revogação, cassação e convalidação',
    readTimeMin: 13,
    tags: ['COFIFOMO', 'PATI', 'Anulação', 'Revogação'],
    sections: [
      {
        heading: '1. Requisitos / Elementos (COFIFOMO) e Atributos (PATI)',
        body: 'Ato administrativo é manifestação unilateral de vontade da Administração Pública (ou delegatários) sob regime de direito público com efeitos jurídicos imediatos.',
        keyPoints: [
          'COmpetência (sempre vinculado; irrenunciável; admite delegação e avocação — vedado delegar atos normativos, decisão de recursos e competência exclusiva!).',
          'FInalidade (sempre vinculado: interesse público + fim específico da lei; violação = desvio de finalidade).',
          'FOrma (em regra vinculado: escrita e solene).',
          'MOtivo (pressuposto de fato e de direito — pode ser discricionário; pela Teoria dos Motivos Determinantes, se a Adm. declarar o motivo, fica vinculada à sua veracidade!).',
          'Objeto (conteúdo/efeito jurídico imediato — pode ser discricionário).',
          'Atributos (PATI): Presunção de legitimidade/veracidade (relativa — presente em TODOS os atos!), Autoexecutoriedade (execução direta sem juiz — NÃO está em todos, ex.: cobrança de multa), Tipicidade (previsto em lei — só atos unilaterais) e Imperatividade (impõe-se independentemente da concordância — ausente em atos enunciativos/negociais como certidões e licenças).',
        ],
      },
      {
        heading: '2. Extinção dos Atos e Convalidação (Súmula 473/STF)',
        body: 'Domine a tabela de extinção — é garantia de acerto na FGV:',
        keyPoints: [
          'Anulação (Invalidação): ato ILEGAL. Quem faz: Administração (autotutela) ou Judiciário. Efeito: ex tunc (retroage à origem). Prazo para Adm. anular atos favoráveis de boa-fé: 5 anos (art. 54, Lei 9.784/99).',
          'Revogação: ato VÁLIDO e DISCRICIONÁRIO tornado inconveniente/inoportuno. Quem faz: SOMENTE a Administração (nunca o Judiciário no mérito!). Efeito: ex nunc (não retroage, respeita direitos adquiridos). Atos vinculados, consumados ou que geraram direito adquirido NÃO podem ser revogados.',
          'Cassação: beneficiário descumpriu condição imposta (ex.: cassação de licença de hotel que virou cassino).',
          'Caducidade: nova lei superveniente torna o ato incompatível.',
          'Convalidação (saneamento): corrige defeitos SANÁVEIS — apenas vício de Competência (desde que não exclusiva) e Forma (desde que não essencial) — "FOCO"!',
        ],
      },
    ],
    glossary: [
      { term: 'Teoria dos Motivos Determinantes', definition: 'Os motivos declarados pela Administração vinculam a validade do ato: se o motivo alegado for falso ou inexistente, o ato é NULO (mesmo se fosse dispensada motivação).' },
      { term: 'Convalidação ("FOCO")', definition: 'Aproveitamento com efeito retroativo de ato com vício sanável de Forma ou Competência (sem lesão ao interesse público ou terceiros).' },
    ],
    concreteExample: {
      title: 'Teoria dos Motivos Determinantes em Ação',
      scenario: 'Um gestor exonera um servidor de cargo em comissão (que nem precisava de motivação), mas escreve na portaria "exonerado por falta de verba". No dia seguinte, nomeia outro para a mesma vaga com salário maior.',
      resolution: 'O ato de exoneração é NULO! Pela Teoria dos Motivos Determinantes, ao declarar motivo falso, a Administração contaminou a legalidade do ato.',
    },
    fgvTrap: 'Motivo (fato + direito que antecede o ato) NÃO é sinônimo de Motivação (exposição escrita das razões, que integra o elemento FORMA)!',
    activities: [
      {
        id: 'act-dir3-1',
        type: 'quiz',
        prompt: 'Quais vícios de elementos do ato administrativo admitem CONVALIDAÇÃO (sanáveis)?',
        options: [
          'Finalidade e Objeto',
          'Competência (não exclusiva) e Forma (não essencial)',
          'Motivo falso e Desvio de finalidade',
          'Qualquer vício, inclusive ilegalidade grave no objeto',
        ],
        correctIndex: 1,
        feedback: 'Mnemônico FOCO: apenas vícios de FOrma (não essencial) e COmpetência (não exclusiva) são convalidáveis.',
      },
      {
        id: 'act-dir3-2',
        type: 'quiz',
        prompt: 'O atributo presente em TODOS os atos administrativos, de natureza relativa (admite prova em contrário), é a:',
        options: ['Autoexecutoriedade', 'Imperatividade', 'Presunção de legitimidade e veracidade', 'Irrevogabilidade absoluta'],
        correctIndex: 2,
        feedback: 'A presunção de legitimidade e veracidade (juris tantum) está presente em 100% dos atos administrativos.',
      },
    ],
  },
  {
    id: 'guide-dir-4',
    subjectId: 'direito',
    topicId: 'dir-4',
    editalCode: 'DA 2.1–2.4',
    title: 'Lei nº 8.112/1990: Provimento, Vacância, Remoção, Direitos e Vantagens',
    subtitle: 'Todos os institutos dos arts. 1º a 115 com casos concretos e prazos exatos',
    readTimeMin: 14,
    tags: ['Lei 8.112/90', 'Provimento', 'Vacância', 'Licenças'],
    sections: [
      {
        heading: '1. Provimento (Art. 8º) e Vacância (Art. 33) Sem Confundir Nenhum',
        body: 'Decore os 7 provimentos vigentes (Transferência e Ascensão foram declaradas inconstitucionais pelo STF!):',
        keyPoints: [
          'Nomeação (único provimento originário): caráter efetivo ou comissão.',
          'Promoção (vertical na carreira) e Readaptação (limitação física/mental em cargo compatível): são AO MESMO TEMPO provimento e vacância!',
          'Reversão (retorno do APOSENTADO — por invalidez de ofício ou no interesse da Adm. em até 5 anos se aposentadoria voluntária).',
          'Reintegração (retorno do estável DEMITIDO cuja demissão foi invalidada — com ressarcimento integral).',
          'Recondução (retorno do estável ao cargo anterior por inabilitação em estágio probatório de outro cargo OU reintegração do antigo ocupante).',
          'Aproveitamento (retorno do servidor em DISPONIBILIDADE para cargo compatível).',
          'Prazos críticos: Posse = 30 dias da publicação (pode por procuração específica!). Exercício = 15 dias da posse (NÃO pode por procuração!).',
        ],
      },
      {
        heading: '2. Remoção, Redistribuição, Vencimento, Indenizações e Licenças',
        body: 'Atenção às diferenças literais que a FGV explora:',
        keyPoints: [
          'Remoção (art. 36): deslocamento do SERVIDOR no âmbito do mesmo quadro (com ou sem mudança de sede). Redistribuição (art. 37): deslocamento do CARGO para outro órgão/entidade do mesmo Poder!',
          'Vencimento = retribuição básica (nunca inferior ao salário mínimo). Remuneração = vencimento + vantagens permanentes (irredutível).',
          'Indenizações (art. 51 — NÃO se incorporam): ajuda de custo (mudança permanente no interesse do serviço, até 3 meses de remuneração), diárias (afastamento eventual), transporte e auxílio-moradia.',
          'Licenças (art. 81): doença em família, afastamento do cônjuge, serviço militar, atividade política, capacitação (3 meses a cada 5 anos!), interesses particulares (até 3 anos, SEM remuneração, discricionária — não concedida no estágio probatório!) e mandato classista.',
        ],
      },
    ],
    glossary: [
      { term: 'Remoção vs. Redistribuição', definition: 'Remoção move o SERVIDOR no mesmo quadro; Redistribuição move o CARGO entre órgãos do mesmo Poder.' },
      { term: 'Licença para Capacitação', definition: 'Após cada quinquênio (5 anos) de efetivo exercício, até 3 meses com remuneração para curso de capacitação (no interesse da Adm.).' },
    ],
    concreteExample: {
      title: 'A Pegadinha da Procuração na Posse e Exercício',
      scenario: 'Aprovada no BCB, Carla está no exterior e envia procuração pública específica para seu irmão assinar o termo de posse e entrar em exercício por ela.',
      resolution: 'Posse por procuração específica É PERMITIDA (art. 13, § 3º). Porém, o EXERCÍCIO é o efetivo desempenho das atribuições do cargo — é personalíssimo e JAMAIS pode ocorrer por procuração!',
    },
    fgvTrap: 'Remoção a pedido para acompanhar cônjuge servidor deslocado no interesse da Administração, por motivo de saúde ou por concurso de remoção independe do interesse da Administração (art. 36, parágrafo único, III)!',
    activities: [
      {
        id: 'act-dir4-1',
        type: 'quiz',
        prompt: 'O deslocamento de CARGO de provimento efetivo, ocupado ou vago, para outro órgão ou entidade do mesmo Poder denomina-se:',
        options: ['Remoção', 'Redistribuição', 'Recondução', 'Substituição'],
        correctIndex: 1,
        feedback: 'Art. 37 da Lei 8.112/90: Redistribuição desloca o CARGO; Remoção desloca o SERVIDOR.',
      },
      {
        id: 'act-dir4-2',
        type: 'quiz',
        prompt: 'Quais formas de provimento na Lei nº 8.112/1990 geram simultaneamente VACÂNCIA do cargo anterior?',
        options: ['Nomeação e Reversão', 'Promoção e Readaptação', 'Reintegração e Aproveitamento', 'Demissão e Exoneração'],
        correctIndex: 1,
        feedback: 'Promoção e Readaptação figuram simultaneamente no art. 8º (provimento) e no art. 33 (vacância).',
      },
    ],
  },
  {
    id: 'guide-dir-5',
    subjectId: 'direito',
    topicId: 'dir-5',
    editalCode: 'DA 2.5–2.7',
    title: 'Lei nº 8.112/1990: Seguridade Social do Servidor e Disposições Gerais',
    subtitle: 'Arts. 183 a 231 e 236 a 242: benefícios ao servidor e dependentes, licenças médicas e disposições finais',
    readTimeMin: 10,
    tags: ['Seguridade 8.112', 'Licença Gestante', 'Auxílio-Natalidade'],
    sections: [
      {
        heading: '1. Plano de Seguridade Social do Servidor (Arts. 183–231)',
        body: 'A Lei 8.112/90 divide os benefícios do Plano de Seguridade em benefícios quanto ao SERVIDOR e quanto aos DEPENDENTES:',
        keyPoints: [
          'Quanto ao Servidor: aposentadoria, auxílio-natalidade, salário-família, licença para tratamento de saúde, licença à gestante/adotante/paternidade, licença por acidente em serviço, assistência à saúde e garantia de condições de trabalho.',
          'Quanto ao Dependente: pensão (vitalícia/temporária), auxílio-funeral (equivalente a 1 mês da remuneração/provento, pago em 48h!), auxílio-reclusão e assistência à saúde.',
          'Auxílio-Natalidade (art. 196): equivalente ao menor vencimento do serviço público (acrescido de 50% por nascituro em parto múltiplo), devido inclusive ao cônjuge/companheiro servidor quando a parturiente não for servidora.',
          'Licença à Gestante (art. 207): 120 dias consecutivos sem prejuízo da remuneração (prorrogáveis por +60 dias via Programa de Prorrogação = 180 dias). Licença-paternidade: 5 dias (prorrogável por +15 dias = 20 dias).',
        ],
      },
      {
        heading: '2. Disposições Gerais (Arts. 236–242)',
        body: 'Regras rápidas que aparecem em questões literais:',
        keyPoints: [
          'Dia do Servidor Público: 28 de outubro (art. 236).',
          'Contagem de prazos (art. 238): em dias corridos, excluindo o dia do começo e incluindo o do vencimento (prorroga-se para o 1º dia útil se vencer em dia sem expediente).',
          'É assegurado o direito de livre associação sindical e greve nos termos da lei (art. 240).',
        ],
      },
    ],
    glossary: [
      { term: 'Auxílio-Funeral', definition: 'Benefício devido à família do servidor falecido equivalente a 1 mês da remuneração/provento (pago em 48h por rito sumaríssimo).' },
      { term: 'Acidente em Serviço', definition: 'Dano físico ou mental sofrido pelo servidor relacionado mediata ou imediatamente com as atribuições do cargo, inclusive no percurso residência-trabalho.' },
    ],
    concreteExample: {
      title: 'Regra de Contagem de Prazos (Art. 238)',
      scenario: 'Um prazo de 15 dias começa a contar numa segunda-feira e o 15º dia cai no domingo.',
      resolution: 'Exclui o dia do começo, inclui o do vencimento; caindo em domingo (sem expediente), fica prorrogado automaticamente para a segunda-feira seguinte!',
    },
    fgvTrap: 'Auxílio-natalidade e salário-família são classificados no art. 185 da Lei 8.112/90 como benefícios QUANTO AO SERVIDOR (e não quanto ao dependente)!',
    activities: [
      {
        id: 'act-dir5-1',
        type: 'quiz',
        prompt: 'Segundo o art. 185 da Lei nº 8.112/1990, qual dos benefícios abaixo pertence à categoria "quanto ao dependente"?',
        options: ['Salário-família', 'Auxílio-natalidade', 'Auxílio-funeral', 'Licença-paternidade'],
        correctIndex: 2,
        feedback: 'Art. 185, II: quanto ao dependente são pensão, auxílio-funeral, auxílio-reclusão e assistência à saúde.',
      },
    ],
  },

  // ===================== GESTÃO PÚBLICA (4 BLOCOS) =====================
  {
    id: 'guide-gp-1',
    subjectId: 'gestao_publica',
    topicId: 'gp-1',
    editalCode: 'GP 1',
    title: 'Estado, Governo e Sociedade: Evolução e Formas/Sistemas de Governo',
    subtitle: 'Conceitos essenciais de Estado contemporâneo, formação brasileira e sistemas políticos',
    readTimeMin: 9,
    tags: ['Estado', 'Governo', 'Federação', 'República'],
    sections: [
      {
        heading: '1. Estado vs. Governo vs. Administração Pública',
        body: 'Não confunda as três instituições:',
        keyPoints: [
          'Estado: instituição permanente formada por 3 elementos indissociáveis — Povo, Território e Governo Soberano.',
          'Governo: cúpula política transitória que define as diretrizes e políticas públicas de Estado.',
          'Administração Pública: aparelho permanente técnico-administrativo que executa as políticas e presta serviços ao cidadão.',
          'Evolução do Estado Contemporâneo: Estado Absolutista → Estado Liberal (mínimo, século XIX) → Estado de Bem-Estar Social / Welfare State (intervencionista, século XX) → Estado Regulador / Gerencial (foco em regulação, eficiência e parcerias).',
          'Brasil: Forma de Estado = Federação; Forma de Governo = República; Sistema de Governo = Presidencialismo; Regime Político = Democracia Semidireta (representativa + plebiscito, referendo e iniciativa popular).',
        ],
      },
    ],
    glossary: [
      { term: 'Presidencialismo vs. Parlamentarismo', definition: 'No Presidencialismo, o Presidente acumula Chefia de Estado e Chefia de Governo. No Parlamentarismo, são separados (Chefe de Estado = Presidente/Monarca; Chefe de Governo = Primeiro-Ministro).' },
      { term: 'Plebiscito vs. Referendo', definition: 'Plebiscito = consulta popular PRÉVIA (antes da lei). Referendo = consulta POSTERIOR (ratifica ou rejeita ato já editado).' },
    ],
    concreteExample: {
      title: 'Distinção na Prática',
      scenario: 'O Banco Central tem autonomia administrativa e mandatos fixos não coincidentes com o do Presidente da República.',
      resolution: 'Isso reforça o BCB como instituição de ESTADO (permanente e técnica), protegida de oscilações transitórias de GOVERNO.',
    },
    fgvTrap: 'Plebiscito vem ANTES ("Pré-biscito"); Referendo vem DEPOIS para referendar/confirmar!',
    activities: [
      {
        id: 'act-gp1-1',
        type: 'quiz',
        prompt: 'No sistema de governo Parlamentarista, a Chefia de Estado e a Chefia de Governo são:',
        options: [
          'Acumuladas pelo mesmo Presidente eleito diretamente.',
          'Separadas entre figuras distintas (ex.: Chefe de Estado e Primeiro-Ministro).',
          'Exercidas exclusivamente pelo Poder Judiciário.',
          'Inexistentes em regimes democráticos.',
        ],
        correctIndex: 1,
        feedback: 'A dualidade entre Chefia de Estado e Chefia de Governo é marca central do Parlamentarismo.',
      },
    ],
  },
  {
    id: 'guide-gp-2',
    subjectId: 'gestao_publica',
    topicId: 'gp-2',
    editalCode: 'GP 2–4',
    title: 'Administração Estratégica, Departamentalização, Descentralização e Desconcentração',
    subtitle: 'SWOT, BSC, PDCA, 5W2H, estruturas organizacionais e organização do Estado',
    readTimeMin: 11,
    tags: ['SWOT', 'BSC', 'Matricial', 'Descentralização'],
    sections: [
      {
        heading: '1. Ferramentas de Administração Estratégica',
        body: 'O planejamento divide-se em Estratégico (longo prazo, alta cúpula, institucional), Tático (médio prazo, departamentos) e Operacional (curto prazo, rotinas e tarefas).',
        keyPoints: [
          'Identidade: Missão (razão de existir hoje), Visão (onde quer chegar no futuro) e Valores (princípios éticos inegociáveis).',
          'Matriz SWOT (FOFA): Forças e Fraquezas (Ambiente INTERNO, controlável) × Oportunidades e Ameaças (Ambiente EXTERNO, incontrolável).',
          'BSC (Balanced Scorecard): 4 perspectivas — Financeira/Orçamentária, Clientes/Cidadãos, Processos Internos e Aprendizado e Crescimento.',
          'PDCA (Plan-Do-Check-Act) e 5W2H (What, Why, Where, When, Who, How, How Much) para planos de ação.',
        ],
      },
      {
        heading: '2. Departamentalização e Organização do Estado',
        body: 'Como as unidades se dividem internamente e externamente:',
        keyPoints: [
          'Desconcentração = MESMA pessoa jurídica (cria órgãos internos; existe hierarquia). Descentralização = OUTRA pessoa jurídica (Autarquias, Fundações, Empresas Públicas, SEM; existe vinculação/tutela, sem hierarquia).',
          'Departamentalização Funcional (especialização técnica), Geográfica (unidades regionais do BCB!), por Produto/Serviço, por Clientes, por Processos, por Projetos e Matricial (dupla subordinação funcional + projeto).',
        ],
      },
    ],
    glossary: [
      { term: 'Unidade de Comando', definition: 'Princípio clássico de que cada subordinado deve responder a apenas um chefe — propositalmente quebrado na estrutura Matricial.' },
      { term: 'Autarquia Especial (BCB)', definition: 'Pessoa jurídica de direito público criada por lei específica, com patrimônio próprio e autonomia reforçada (LC 179/2021).' },
    ],
    concreteExample: {
      title: 'Departamentalização no Próprio BCB',
      scenario: 'O Banco Central possui gerências regionais em São Paulo, Rio de Janeiro, Recife, Porto Alegre e outras capitais.',
      resolution: 'Essa divisão territorial de unidades administrativas exemplifica a Departamentalização GEOGRÁFICA (ou Territorial), combinada com áreas funcionais na Sede.',
    },
    fgvTrap: 'Não confunda Administração Direta com Descentralização! Criar um novo Ministério ou Departamento interno é DESCONCENTRAÇÃO (mesma pessoa jurídica: União).',
    activities: [
      {
        id: 'act-gp2-1',
        type: 'quiz',
        prompt: 'Na Matriz SWOT de uma autarquia federal, um corte orçamentário nacional imprevisto e uma equipe técnica altamente qualificada são, respectivamente:',
        options: ['Fraqueza e Oportunidade', 'Ameaça e Força', 'Ameaça e Oportunidade', 'Fraqueza e Força'],
        correctIndex: 1,
        feedback: 'Fator externo negativo = Ameaça; fator interno positivo = Força.',
      },
    ],
  },
  {
    id: 'guide-gp-3',
    subjectId: 'gestao_publica',
    topicId: 'gp-3',
    editalCode: 'GP 5–6',
    title: 'Agentes Públicos e Excelência no Atendimento ao Cidadão',
    subtitle: 'Espécies de agentes públicos e padrões da Lei nº 13.460/2017 (Carta de Serviços)',
    readTimeMin: 9,
    tags: ['Agentes Públicos', 'Atendimento', 'Lei 13.460/17'],
    sections: [
      {
        heading: '1. Classificação dos Agentes Públicos',
        body: 'Agente público é o gênero amplo que abrange toda pessoa física que exerce função pública, definitiva ou transitoriamente, com ou sem remuneração:',
        keyPoints: [
          'Agentes Políticos: cúpula estatal com atribuições constitucionais (Presidente, Parlamentares, Ministros, Magistrados, Membros do MP).',
          'Servidores Públicos (em sentido amplo): Estatutários (cargo efetivo/comissão, Lei 8.112/90), Empregados Públicos (CLT em estatais) e Temporários (art. 37, IX, necessidade temporária de excepcional interesse público).',
          'Militares (Forças Armadas, PMs, Bombeiros).',
          'Particulares em Colaboração com o Poder Público: requisitados (mesários, jurados), gestores de negócios e delegatários (concessionárias, cartórios).',
        ],
      },
      {
        heading: '2. Serviço de Atendimento ao Cidadão (Lei nº 13.460/2017)',
        body: 'O cidadão deixou de ser "súdito" ou mero "administrado" para ser usuário titular de direitos de qualidade:',
        keyPoints: [
          'Diretrizes: urbanidade, respeito, acessibilidade, cortesia, presunção de boa-fé, igualdade, eficiência, segurança e ética.',
          'Carta de Serviços ao Usuário: documento público que informa serviços, requisitos, prazos máximos e canais de atendimento.',
          'Ouvidoria e Conselhos de Usuários: canais de participação, reclamação, denúncia, elogio e avaliação contínua.',
        ],
      },
    ],
    glossary: [
      { term: 'Presunção de Boa-Fé', definition: 'Diretriz da Lei 13.460/2017 que evita exigências burocráticas excessivas e dispensa reconhecimento de firma salvo dúvida fundada.' },
      { term: 'Agente Honorífico', definition: 'Cidadão convocado ou designado para prestar serviço público relevante sem vínculo empregatício (ex.: jurado, mesário).' },
    ],
    concreteExample: {
      title: 'Atendimento Inclusivo',
      scenario: 'Um cidadão idoso solicita atendimento sobre o sistema Registrato no BCB com dificuldade de acesso digital.',
      resolution: 'Pela Lei 13.460/2017, garantem-se atendimento prioritário, linguagem simples/clara, acessibilidade e orientação humanizada sem barreiras.',
    },
    fgvTrap: 'Jurados e mesários eleitorais SÃO agentes públicos (particulares em colaboração com o Poder Público), embora não sejam servidores estatutários!',
    activities: [
      {
        id: 'act-gp3-1',
        type: 'quiz',
        prompt: 'Um cidadão convocado para atuar como jurado no Tribunal do Júri classifica-se administrativamente como:',
        options: ['Servidor estatutário', 'Empregado público celetista', 'Particular em colaboração com o Poder Público', 'Agente político vitalício'],
        correctIndex: 2,
        feedback: 'Jurados e mesários são particulares em colaboração com o Poder Público (agentes honoríficos).',
      },
    ],
  },
  {
    id: 'guide-gp-4',
    subjectId: 'gestao_publica',
    topicId: 'gp-4',
    editalCode: 'GP 7–9',
    title: 'Comunicação Organizacional, Gestão de Conflitos e Governança Pública',
    subtitle: 'Fluxos e barreiras de comunicação, Thomas-Kilmann e Decreto nº 9.203/2017',
    readTimeMin: 10,
    tags: ['Comunicação', 'Conflitos', 'Governança', 'Accountability'],
    sections: [
      {
        heading: '1. Comunicação Interna/Externa e Gestão de Conflitos',
        body: 'Comunicação eficaz exige clareza, escuta ativa e feedback. Fluxos: Descendente (chefia → equipe), Ascendente (equipe → chefia), Horizontal/Lateral (entre pares) e Diagonal (entre áreas e níveis distintos).',
        keyPoints: [
          'Barreiras: Semântica (jargões/ambiguidade), Psicológica (preconceito/desconfiança), Física (ruído/distância), Fisiológica e Filtragem (manipular informação para soar melhor ao chefe).',
          'Gestão de Conflitos (Thomas-Kilmann): Competição (alta assertividade / baixa cooperação — ganha-perde), Colaboração (alta em ambas — ganha-ganha), Compromisso (intermediário — concessões mútuas), Evitação (baixa em ambas — foge do conflito) e Acomodação (baixa assertividade / alta cooperação — cede).',
        ],
      },
      {
        heading: '2. Governança na Gestão Pública (Decreto nº 9.203/2017)',
        body: 'Governança é o conjunto de mecanismos de LIDERANÇA, ESTRATÉGIA e CONTROLE postos em prática para AVALIAR, DIRECIONAR e MONITORAR a gestão pública.',
        keyPoints: [
          'Princípios do Decreto 9.203/2017 (art. 3º): capacidade de resposta, integridade, confiabilidade, melhoria regulatória, prestação de contas e responsabilidade (accountability) e transparência.',
          'Accountability: dever permanente de prestar contas, ser transparente e assumir responsabilidade pelos resultados e atos praticados.',
        ],
      },
    ],
    glossary: [
      { term: 'Filtragem', definition: 'Barreira em que o emissor seleciona ou suaviza informações para que pareçam mais favoráveis ao receptor.' },
      { term: 'Accountability', definition: 'Combinação de transparência, prestação de contas objetiva e responsabilização dos agentes públicos.' },
    ],
    concreteExample: {
      title: 'Escolhendo o Estilo de Conflito',
      scenario: 'Duas diretorias divergem sobre prioridades de um sistema estratégico que exige comprometimento de longo prazo de ambas.',
      resolution: 'O estilo mais adequado é a COLABORAÇÃO (ganha-ganha integrativo), buscando uma solução conjunta que atenda plenamente aos dois objetivos.',
    },
    fgvTrap: 'Governança ≠ Gestão! Governança avalia, direciona e monitora; Gestão planeja, executa e controla operacionalmente.',
    activities: [
      {
        id: 'act-gp4-1',
        type: 'quiz',
        prompt: 'Quais são os 3 mecanismos de governança pública definidos expressamente no Decreto nº 9.203/2017?',
        options: [
          'Recrutamento, Seleção e Treinamento',
          'Liderança, Estratégia e Controle',
          'Empenho, Liquidação e Pagamento',
          'Coleta, Análise e Disseminação',
        ],
        correctIndex: 1,
        feedback: 'Art. 5º do Decreto nº 9.203/2017: Liderança, Estratégia e Controle.',
      },
    ],
  },

  // ===================== GESTÃO DE PESSOAS (4 BLOCOS) =====================
  {
    id: 'guide-gpe-1',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-1',
    editalCode: 'GPE 1–2',
    title: 'Modelos de Administração Pública e Papel Estratégico do RH',
    subtitle: 'Patrimonialismo, Burocracia, Nova Gestão Pública e a evolução da área de pessoas',
    readTimeMin: 10,
    tags: ['Patrimonialismo', 'Burocracia', 'NGP', 'RH Estratégico'],
    sections: [
      {
        heading: '1. Os Três Modelos de Administração Pública',
        body: 'No Brasil, os modelos não substituíram totalmente uns aos outros — há sobreposição histórica:',
        keyPoints: [
          'Patrimonialismo: ausência de separação entre res publica e patrimônio privado; clientelismo, nepotismo e corrupção.',
          'Burocracia (Max Weber / Reforma de 1936 — DASP): combateu o patrimonialismo com impessoalidade, meritocracia, formalismo, hierarquia e controle rígido de meios/processos (a priori). Disfunções: excesso de papelório, lentidão e autorreferenciamento.',
          'Nova Gestão Pública / Gerencialismo (PDRAE 1995 — Bresser-Pereira): foco em resultados, controle a posteriori, eficiência, descentralização, avaliação de desempenho e foco no cidadão-usuário.',
        ],
      },
      {
        heading: '2. O Papel Contemporâneo da Área de Gestão de Pessoas',
        body: 'Deixou de ser apenas "Departamento Pessoal" (folha de pagamento/ponto) para atuar como parceiro estratégico alinhando competências, cultura, liderança e engajamento aos objetivos do órgão.',
      },
    ],
    glossary: [
      { term: 'PDRAE (1995)', definition: 'Plano Diretor da Reforma do Aparelho do Estado — marco da reforma gerencial brasileira.' },
      { term: 'Autorreferenciamento', definition: 'Disfunção burocrática em que o órgão passa a trabalhar para seus próprios ritos internos, esquecendo o cidadão.' },
    ],
    concreteExample: {
      title: 'Burocracia vs. Gerencialismo',
      scenario: 'Um órgão passa a medir o sucesso do setor de compras pelo prazo e qualidade dos itens entregues ao invés de apenas conferir carimbos.',
      resolution: 'Migração do controle rígido de meios (burocrático) para o controle de resultados e eficiência (gerencial/NGP).',
    },
    fgvTrap: 'A Administração Gerencial NÃO abandona totalmente os princípios burocráticos! Ela mantém o concurso público, o mérito e a legalidade nos núcleos estratégicos.',
    activities: [
      {
        id: 'act-gpe1-1',
        type: 'quiz',
        prompt: 'Qual característica define o modelo Burocrático clássico (Max Weber) em oposição ao Patrimonialismo?',
        options: [
          'Confusão entre bens públicos e privados.',
          'Impessoalidade, formalismo, regras escritas e meritocracia.',
          'Extinção de concursos públicos.',
          'Controle exclusivamente a posteriori sem normas.',
        ],
        correctIndex: 1,
        feedback: 'A burocracia weberiana introduziu impessoalidade, profissionalização, regras formais e separação entre público e privado.',
      },
    ],
  },
  {
    id: 'guide-gpe-2',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-2',
    editalCode: 'GPE 3–4',
    title: 'Recrutamento, Seleção, Competências (CHA) e Qualidade de Vida (QVT)',
    subtitle: 'Atração, triagem, benefícios, higiene, segurança do trabalho e bem-estar',
    readTimeMin: 9,
    tags: ['Recrutamento', 'Seleção', 'CHA', 'QVT'],
    sections: [
      {
        heading: '1. Recrutamento vs. Seleção + Gestão por Competências',
        body: 'Recrutamento é atrair candidatos (ampliar o funil); Seleção é escolher os mais aderentes ao perfil do cargo (filtrar).',
        keyPoints: [
          'Recrutamento Interno (remanejamento/promoção): mais rápido, motiva a equipe, mas pode gerar "endogamia" (menos renovação cultural). Externo: traz novas ideias, mais caro e lento. Misto: combina ambos.',
          'Técnicas seletivas: provas de conhecimento, testes psicológicos, entrevistas estruturadas/por competências, dinâmicas de grupo e provas situacionais.',
          'Competências (CHA): Conhecimento (saber teórico), Habilidade (saber fazer na prática) e Atitude (querer fazer / postura / valores).',
        ],
      },
      {
        heading: '2. Benefícios, Higiene, Segurança e QVT',
        body: 'Higiene do trabalho previne doenças ocupacionais (ergonomia, iluminação, clima saudável); Segurança previne acidentes; QVT promove saúde física, mental e equilíbrio sustentável.',
      },
    ],
    glossary: [
      { term: 'Perfil Profissiográfico', definition: 'Descrição detalhada dos requisitos, responsabilidades e competências (CHA) exigidos por um posto de trabalho.' },
      { term: 'Ergonomia', definition: 'Adaptação das condições e ferramentas de trabalho às características psicofisiológicas do trabalhador.' },
    ],
    concreteExample: {
      title: 'CHA na Prática',
      scenario: 'Um técnico conhece a Lei 14.133 (saber), elabora planilhas de preços com destreza (saber fazer) e age com iniciativa e ética ao detectar erro em fatura (querer fazer).',
      resolution: 'Os três exemplos representam, respectivamente, Conhecimento (C), Habilidade (H) e Atitude (A).',
    },
    fgvTrap: 'No setor público, o ingresso em cargos efetivos exige concurso público (recrutamento externo constitucional), mas movimentações internas e funções comissionadas utilizam recrutamento interno por competências!',
    activities: [
      {
        id: 'act-gpe2-1',
        type: 'quiz',
        prompt: 'A capacidade prática de executar corretamente uma consulta SQL ou montar uma planilha financeira corresponde, no modelo CHA, à dimensão de:',
        options: ['Conhecimento', 'Habilidade', 'Atitude', 'Recrutamento interno'],
        correctIndex: 1,
        feedback: 'Saber fazer (aplicação prática) = Habilidade.',
      },
    ],
  },
  {
    id: 'guide-gpe-3',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-3',
    editalCode: 'GPE 5–6',
    title: 'Gestão de Desempenho, Métodos Avaliativos, Vieses e Equipes',
    subtitle: 'Escala gráfica, escolha forçada, 360°, erros de avaliação e foco em resultados',
    readTimeMin: 11,
    tags: ['Avaliação 360°', 'Efeito Halo', 'Feedback', 'Resultados'],
    sections: [
      {
        heading: '1. Métodos Clássicos de Avaliação de Desempenho',
        body: 'Conheça as vantagens e limites de cada método cobrado pela FGV:',
        keyPoints: [
          'Escala Gráfica: tabela de fatores com notas (1 a 5). Simples e barata, mas muito vulnerável a subjetividade e efeito halo.',
          'Escolha Forçada: blocos de frases descritivas onde o avaliador escolhe as que mais/menos se aplicam. Reduz fortemente efeito halo e subjetividade.',
          'Pesquisa de Campo: especialista de RH entrevista o gestor em conjunto. Muito completa, porém cara e demorada.',
          'Incidentes Críticos: registra apenas fatos excepcionalmente positivos ou negativos.',
          'Avaliação 360°: múltiplas fontes (chefia, pares, subordinados, autoavaliação e eventualmente clientes) — visão mais justa e rica para desenvolvimento.',
        ],
      },
      {
        heading: '2. Erros (Vieses) de Avaliação e Feedback Eficaz',
        body: 'Efeito Halo (1 ponto positivo contamina tudo para cima); Efeito Horn (1 ponto negativo puxa tudo para baixo); Tendência Central (todos na média); Leniência/Complacência (notas altas demais); Severidade (rigor excessivo); Recenticidade (avaliar só o último mês). Feedback eficaz deve ser descritivo (sobre comportamentos, não ataques pessoais), oportuno, específico e orientado a melhoria.',
      },
    ],
    glossary: [
      { term: 'Efeito de Contraste', definition: 'Avaliar um servidor melhor ou pior apenas porque o candidato avaliado logo antes foi muito fraco ou muito forte.' },
      { term: 'Feedback Construtivo', definition: 'Retorno baseado em fatos observáveis com foco no desenvolvimento contínuo e alcance de metas.' },
    ],
    concreteExample: {
      title: 'Identificando o Viés na FGV',
      scenario: 'Ana teve desempenho excelente por 11 meses, mas atrasou uma entrega na semana anterior à avaliação e recebeu nota baixa no ano inteiro.',
      resolution: 'Viés de RECENTICIDADE (dar peso desproporcional apenas aos fatos mais recentes, ignorando todo o ciclo anual).',
    },
    fgvTrap: 'Avaliação de Desempenho NÃO serve apenas para punir ou pagar bônus! Seu foco moderno é desenvolvimento contínuo, feedback, alinhamento de metas e reconhecimento.',
    activities: [
      {
        id: 'act-gpe3-1',
        type: 'quiz',
        prompt: 'Qual erro de avaliação ocorre quando o gestor atribui notas medianas a praticamente todos os membros da equipe para evitar conflitos?',
        options: ['Efeito Halo', 'Tendência Central', 'Erro de Recenticidade', 'Efeito Horn'],
        correctIndex: 1,
        feedback: 'Concentrar as notas no centro da escala evitando extremos caracteriza a Tendência Central.',
      },
    ],
  },
  {
    id: 'guide-gpe-4',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-4',
    editalCode: 'GPE 7–8',
    title: 'TD&E (Treinamento, Desenvolvimento e Educação) e SIRH',
    subtitle: 'Ciclo de TD&E, LNT, os 4 níveis de Kirkpatrick e Sistemas de Informações de RH',
    readTimeMin: 9,
    tags: ['TD&E', 'Kirkpatrick', 'LNT', 'SIRH'],
    sections: [
      {
        heading: '1. Ciclo de TD&E e Modelo de Kirkpatrick',
        body: 'Treinamento = foco no cargo atual (curto prazo); Desenvolvimento = preparo para futuras responsabilidades/carreira (médio/longo prazo); Educação = formação ampla do ser humano.',
        keyPoints: [
          '4 Etapas do TD&E: 1) Diagnóstico / LNT (Levantamento de Necessidades de Treinamento em 3 níveis: Organizacional, Tarefas e Pessoas) → 2) Desenho/Planejamento → 3) Execução → 4) Avaliação.',
          '4 Níveis de Avaliação de Kirkpatrick: Nível 1 Reação (satisfação com o curso) → Nível 2 Aprendizagem (o que aprendeu na prova/teste) → Nível 3 Comportamento (transferência real para o trabalho diário) → Nível 4 Resultados (impacto efetivo nos indicadores do órgão).',
          'SIRH (Sistemas de Informações de RH): bancos de dados integrados de cadastro funcional, competências, capacitação e People Analytics (sempre sob a LGPD).',
        ],
      },
    ],
    glossary: [
      { term: 'LNT', definition: 'Levantamento de Necessidades de Treinamento — identifica o gap entre competências atuais e desejadas.' },
      { term: 'Transferência de Treinamento', definition: 'Aplicação efetiva no ambiente de trabalho dos conhecimentos aprendidos no curso (Nível 3 de Kirkpatrick).' },
    ],
    concreteExample: {
      title: 'Kirkpatrick na Prática',
      scenario: 'Três meses após um curso de atendimento ao cidadão, o órgão mede se houve redução no tempo médio das filas e aumento na satisfação do público.',
      resolution: 'Avaliação de Nível 4 — RESULTADOS (impacto direto nos indicadores organizacionais).',
    },
    fgvTrap: 'Avaliar se os alunos gostaram do professor e do coffee break é apenas Nível 1 (REAÇÃO) — não garante que aprenderam (Nível 2) nem que aplicaram no trabalho (Nível 3)!',
    activities: [
      {
        id: 'act-gpe4-1',
        type: 'quiz',
        prompt: 'No modelo de Kirkpatrick, verificar 60 dias após o treinamento se o servidor passou efetivamente a aplicar as novas técnicas em sua rotina corresponde ao nível de:',
        options: ['Reação', 'Aprendizagem', 'Comportamento', 'Diagnóstico LNT'],
        correctIndex: 2,
        feedback: 'Nível 3 = Comportamento (transferência efetiva do aprendizado para o desempenho no cargo).',
      },
    ],
  },

  // ===================== GESTÃO LOGÍSTICA E PATRIMONIAL (4 BLOCOS) =====================
  {
    id: 'guide-log-1',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-1',
    editalCode: 'LOG 1–4',
    title: 'Materiais, Nível de Serviço, Demanda, Reposição e Compras Públicas',
    subtitle: 'Previsão de demanda, estoque de segurança, ponto de pedido, SRP e pregão eletrônico',
    readTimeMin: 11,
    tags: ['Ponto de Pedido', 'Suprimento', 'SRP', 'Pregão'],
    sections: [
      {
        heading: '1. Nível de Serviço, Demanda e Reposição de Estoques',
        body: 'A função suprimento garante que o material certo chegue no prazo certo ao menor custo total (economicidade), equilibrando o custo de manter estoque com o risco de falta (ruptura).',
        keyPoints: [
          'Nível de Serviço: percentual de pedidos atendidos prontamente sem ruptura (atendimento, pontualidade e flexibilidade).',
          'Previsão de Demanda: métodos qualitativos (opinião de especialistas, Delphi) e quantitativos (média móvel simples/ponderada, suavização exponencial, regressão).',
          'Ponto de Pedido (PP): nível de estoque que dispara uma nova compra. Fórmula: PP = (Consumo Médio × Tempo de Reposição) + Estoque de Segurança (ES).',
          'Estoque de Segurança (mínimo): colchão de proteção contra atrasos de fornecedores ou picos inesperados de consumo.',
        ],
      },
      {
        heading: '2. Compras Públicas: Pregão Eletrônico e SRP (Lei nº 14.133/2021)',
        body: 'Para bens e serviços comuns (padrões objetivamente definidos no edital), o Pregão Eletrônico é a modalidade obrigatória (menor preço ou maior desconto). O Sistema de Registro de Preços (SRP) registra preços em Ata (validade de 1 ano, prorrogável por +1 ano) sem obrigar a Administração a contratar todo o quantitativo!',
      },
    ],
    glossary: [
      { term: 'Lead Time (Tempo de Reposição)', definition: 'Tempo total desde a emissão do pedido de compra até o recebimento efetivo e liberação do material no almoxarifado.' },
      { term: 'Ruptura de Estoque', definition: 'Falta de material quando solicitado pelo usuário interno, prejudicando o nível de serviço.' },
    ],
    concreteExample: {
      title: 'Cálculo de Ponto de Pedido',
      scenario: 'Consumo médio = 25 toners/mês; Tempo de Reposição = 2 meses; Estoque de Segurança = 15 toners.',
      resolution: 'PP = (25 × 2) + 15 = 65 toners. Quando o estoque atingir 65 unidades, deve-se emitir imediatamente novo pedido.',
    },
    fgvTrap: 'No Sistema de Registro de Preços (SRP), a existência de preços registrados em Ata NÃO obriga a Administração Pública a firmar as contratações!',
    activities: [
      {
        id: 'act-log1-1',
        type: 'quiz',
        prompt: 'Uma unidade consome 30 resmas de papel por semana, o fornecedor demora 3 semanas para entregar e o estoque de segurança é de 20 resmas. Qual o Ponto de Pedido?',
        options: ['90 resmas', '110 resmas', '120 resmas', '150 resmas'],
        correctIndex: 1,
        feedback: 'PP = (30 × 3) + 20 = 90 + 20 = 110 resmas.',
      },
    ],
  },
  {
    id: 'guide-log-2',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-2',
    editalCode: 'LOG 5',
    title: 'Armazenagem, Curva ABC, Inventário e Avaliação de Estoques (PEPS/Média)',
    subtitle: 'Classificação/codificação, Pareto (ABC), acurácia e métodos de custeio de estoque',
    readTimeMin: 11,
    tags: ['Curva ABC', 'PEPS', 'Inventário', 'Acurácia'],
    sections: [
      {
        heading: '1. Classificação, Curva ABC e Inventário',
        body: 'Classificar e codificar materiais padroniza compras e evita duplicidade de itens no almoxarifado.',
        keyPoints: [
          'Curva ABC (Pareto — baseada no VALOR de consumo anual = Qtd × Preço Unitário): Classe A (~20% dos itens = ~80% do valor → controle rígido); Classe B (intermediários); Classe C (~50% dos itens = ~5% do valor → controle simplificado).',
          'Classificação XYZ: baseada na CRITICIDADE operacional (Z = imprescindível, falta para a instituição!).',
          'Acurácia do Inventário = (Itens com saldo físico igual ao contábil / Total de itens verificados) × 100%.',
        ],
      },
      {
        heading: '2. Avaliação Financeira de Estoques (PEPS, UEPS e Média)',
        body: 'Em cenário de preços crescentes (inflação):',
        keyPoints: [
          'PEPS (FIFO — Primeiro a Entrar, Primeiro a Sair): saem primeiro os lotes mais antigos (baratos) → MENOR CMV, MAIOR lucro e MAIOR valor de estoque final.',
          'UEPS (LIFO — Último a Entrar, Primeiro a Sair): saem primeiro os lotes mais caros → MAIOR CMV e menor lucro. VEDADO pela legislação fiscal brasileira e pelas normas contábeis internacionais/públicas!',
          'Custo Médio Ponderado (CMP): recalcula a média após cada nova entrada — é o critério mais usado no setor público.',
        ],
      },
    ],
    glossary: [
      { term: 'Inventário Rotativo (Cíclico)', definition: 'Contagem contínua de grupos de itens ao longo do ano (especialmente Classe A) sem precisar fechar o almoxarifado.' },
      { term: 'Unitização / Paletização', definition: 'Agrupamento de volumes menores em uma carga única (palete/contêiner) para facilitar movimentação segura.' },
    ],
    concreteExample: {
      title: 'PEPS na Prática',
      scenario: 'Compra 1: 10 un. a R$ 20. Compra 2: 10 un. a R$ 30. Saída: 12 unidades.',
      resolution: 'Pelo PEPS, saem as 10 de R$ 20 + 2 de R$ 30 (CMV = R$ 260). Restam 8 unidades do lote mais recente a R$ 30 = Estoque Final de R$ 240!',
    },
    fgvTrap: 'A Curva ABC NÃO classifica os itens por importância crítica de falta (isso é a Curva XYZ), mas sim pelo VALOR FINANCEIRO de consumo!',
    activities: [
      {
        id: 'act-log2-1',
        type: 'quiz',
        prompt: 'Em um cenário de inflação (preços crescentes), qual método de avaliação resulta no MAIOR valor de estoque final?',
        options: ['PEPS (FIFO)', 'UEPS (LIFO)', 'Custo Médio Ponderado', 'Custo de reposição zero'],
        correctIndex: 0,
        feedback: 'No PEPS saem os itens mais antigos (baratos), deixando no estoque final os lotes mais recentes (caros).',
      },
    ],
  },
  {
    id: 'guide-log-3',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-3',
    editalCode: 'LOG 6',
    title: 'Administração Patrimonial, Depreciação, Baixa e Manutenção Predial',
    subtitle: 'Ativo imobilizado, tombamento, bens inservíveis e manutenção preventiva/corretiva/preditiva',
    readTimeMin: 11,
    tags: ['Tombamento', 'Depreciação', 'Inservíveis', 'Manutenção'],
    sections: [
      {
        heading: '1. Controle do Ativo Imobilizado (Bens Permanentes)',
        body: 'Material permanente tem durabilidade prevista superior a 2 anos e não perde sua identidade física no uso normal.',
        keyPoints: [
          'Tombamento: registro patrimonial oficial que atribui número único (plaqueta/etiqueta/RFID) e vincula o bem a um agente responsável (Termo de Responsabilidade).',
          'Depreciação Linear Anual = (Valor Bruto − Valor Residual) / Vida Útil. Terrenos e obras de arte em regra NÃO sofrem depreciação.',
          'Bens Móveis Inservíveis (Decreto nº 9.373/2018): Ocioso (em perfeitas condições, sem uso), Recuperável (recuperação ≤ 50% do valor de mercado), Antieconômico (manutenção onerosa/rendimento precário) e Irrecuperável (sem utilidade ou recuperação > 50%).',
          'Baixa Patrimonial: retirada formal do bem do patrimônio (alienação/leilão, doação, cessão, inutilização, furto/extravio após sindicância).',
        ],
      },
      {
        heading: '2. Sistemas Prediais e Tipos de Manutenção',
        body: 'Distinga os 3 tipos de manutenção cobrados pela FGV:',
        keyPoints: [
          'Corretiva: atua APÓS a quebra/falha ocorrer (mais cara se não planejada).',
          'Preventiva: intervenções programadas em intervalos FIXOS de tempo ou uso (ex.: revisão trimestral de elevadores/ar-condicionado).',
          'Preditiva: monitoramento contínuo das condições reais do equipamento (termografia, análise de vibração, sensores IoT) para intervir no momento exato antes da falha.',
        ],
      },
    ],
    glossary: [
      { term: 'Valor Residual', definition: 'Valor líquido estimado que o órgão obteria pela venda do bem ao final de sua vida útil.' },
      { term: 'Termo de Responsabilidade', definition: 'Documento assinado pelo agente público que assume a guarda e conservação dos bens patrimoniais de seu setor.' },
    ],
    concreteExample: {
      title: 'Cálculo de Depreciação Linear',
      scenario: 'Gerador comprado por R$ 110.000, valor residual R$ 10.000, vida útil 10 anos. Qual o valor contábil após 3 anos?',
      resolution: 'Valor depreciável = 110.000 − 10.000 = 100.000. Depreciação anual = 100.000 / 10 = R$ 10.000/ano. Após 3 anos = 30.000 depreciados ⇒ Valor contábil líquido = 110.000 − 30.000 = R$ 80.000!',
    },
    fgvTrap: 'Na depreciação linear, subtraia SEMPRE o valor residual ANTES de dividir pela vida útil; mas para achar o Valor Contábil Líquido final, subtraia a depreciação acumulada do VALOR BRUTO inicial!',
    activities: [
      {
        id: 'act-log3-1',
        type: 'quiz',
        prompt: 'Um nobreak avaliado em R$ 10.000 no mercado apresenta defeito cujo conserto custa R$ 6.500 (65% do valor de mercado). Segundo o Decreto nº 9.373/2018, esse bem é classificado como:',
        options: ['Ocioso', 'Recuperável', 'Irrecuperável', 'Ativo intangível'],
        correctIndex: 2,
        feedback: 'Como o custo de recuperação excede 50% do valor de mercado, classifica-se como IRRECUPERÁVEL (recuperável é até 50%).',
      },
    ],
  },
  {
    id: 'guide-log-4',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-4',
    editalCode: 'LOG 7',
    title: 'Função Documentação: Protocolo, Arquivologia, Temporalidade e Sigilo',
    subtitle: 'Teoria das 3 idades, protocolo, tabela de temporalidade e Lei de Acesso à Informação (LAI)',
    readTimeMin: 10,
    tags: ['Arquivologia', 'Protocolo', 'Temporalidade', 'LAI'],
    sections: [
      {
        heading: '1. Protocolo e Teoria das Três Idades Arquivísticas',
        body: 'O serviço de Protocolo realiza: recebimento, registro, autuação (formação de processo), classificação, distribuição/movimentação e expedição.',
        keyPoints: [
          '1ª Idade — Arquivo Corrente: documentos em curso ou de consulta frequente (valor primário administrativo) — ficam próximos ao setor produtor.',
          '2ª Idade — Arquivo Intermediário: uso pouco frequente, aguardando prazo legal de eliminação ou recolhimento (ainda valor primário). Passagem do corrente → intermediário chama-se TRANSFERÊNCIA.',
          '3ª Idade — Arquivo Permanente (Histórico): valor secundário (histórico, cultural, probatório) — guarda DEFINITIVA, NUNCA podem ser eliminados! Passagem → permanente chama-se RECOLHIMENTO.',
          'Tabela de Temporalidade Documental (TTD): define prazos de guarda no corrente/intermediário e destinação final (eliminação ou guarda permanente).',
        ],
      },
      {
        heading: '2. Sigilo e Proteção da Documentação (LAI — Lei nº 12.527/2011)',
        body: 'A publicidade é a regra; o sigilo é a exceção. Prazos máximos de classificação de sigilo (art. 24): Ultrassecreto (25 anos, prorrogável uma vez por igual período pela CMRI), Secreto (15 anos) e Reservado (5 anos). Informações sobre privacidade/honra/imagem de pessoa natural têm acesso restrito por até 100 anos (art. 31).',
      },
    ],
    glossary: [
      { term: 'Transferência vs. Recolhimento', definition: 'Transferência = Corrente → Intermediário. Recolhimento = Corrente/Intermediário → Permanente.' },
      { term: 'Princípio da Proveniência', definition: 'Regra fundamental da arquivologia: arquivos produzidos por um órgão/entidade não devem ser misturados aos de outro (respeito aos fundos).' },
    ],
    concreteExample: {
      title: 'Transferência vs. Recolhimento',
      scenario: 'Processos administrativos encerrados são enviados do setor de compras ao depósito central para aguardar o prazo prescricional de 5 anos antes da eliminação.',
      resolution: 'Ida do arquivo corrente ao intermediário = TRANSFERÊNCIA. Se fossem documentos históricos indo à guarda definitiva = RECOLHIMENTO.',
    },
    fgvTrap: 'Documentos do Arquivo Permanente JAMAIS podem ser eliminados, ainda que digitalizados ou microfilmados!',
    activities: [
      {
        id: 'act-log4-1',
        type: 'quiz',
        prompt: 'A passagem de documentos de valor histórico para o Arquivo Permanente denomina-se tecnicamente:',
        options: ['Transferência', 'Recolhimento', 'Descarte sumário', 'Tombamento'],
        correctIndex: 1,
        feedback: 'Recolhimento leva documentos ao Arquivo Permanente (3ª idade); Transferência leva do Corrente ao Intermediário.',
      },
    ],
  },

  // ===================== GESTÃO ORÇAMENTÁRIA E FINANCEIRA (5 BLOCOS — ULTRA-DETALHADO) =====================
  {
    id: 'guide-gof-1',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-1',
    editalCode: 'GOF 1–2',
    title: 'AFO, Autonomia do BCB (OGU/OAM), PPA/LDO/LOA e Créditos Adicionais',
    subtitle: 'Estrutura orçamentária do Banco Central, princípios, classificação e créditos suplementares/especiais/extraordinários',
    readTimeMin: 14,
    tags: ['OGU/OAM', 'PPA/LDO/LOA', 'Princípios', 'Créditos'],
    sections: [
      {
        heading: '1. Autonomia do Banco Central (LC nº 179/2021) e Estrutura OGU vs. OAM',
        body: 'O Banco Central do Brasil é autarquia de natureza especial sem vinculação a Ministério, com autonomia técnica, operacional, administrativa e financeira. Sua estrutura orçamentária é única no Brasil:',
        keyPoints: [
          'OGU (Orçamento Geral da União): abrange as despesas ADMINISTRATIVAS, de pessoal e de investimentos do BCB (passa pelo Congresso na LOA, sujeito às regras gerais de AFO).',
          'OAM (Orçamento de Receitas e Encargos das Operações de Autoridade Monetária): abrange operações típicas de política monetária, cambial, emissão de moeda e reservas internacionais — aprovado pelo Conselho Monetário Nacional (CMN).',
        ],
      },
      {
        heading: '2. Ciclo Orçamentário (PPA, LDO, LOA), Princípios e Créditos Adicionais',
        body: 'Três leis de iniciativa PRIVATIVA do Poder Executivo estruturam o orçamento:',
        keyPoints: [
          'PPA (4 anos — 2º ano mandato ao 1º seguinte; envio até 31/08): Diretrizes, Objetivos e Metas (DOM) para despesas de capital e programas de duração continuada.',
          'LDO (anual; envio 15/04, devolução 17/07): metas e prioridades, orienta a LOA, alterações tributárias, anexos de Metas Fiscais e Riscos Fiscais.',
          'LOA (anual; envio 31/08, devolução 22/12): estima receitas e fixa despesas — integra Orçamento Fiscal, Seguridade Social e Investimento das Estatais.',
          'Princípios-chave: Unidade, Universalidade, Anualidade, Exclusividade (sem "caudas orçamentárias"), Orçamento Bruto (sem deduções), Especificação/Discriminação e Não Afetação de Impostos (art. 167, IV).',
          'Créditos Adicionais (Lei 4.320/64, art. 41): Suplementar (reforça dotação existente — lei + fonte), Especial (cria dotação nova — lei + fonte) e Extraordinário (guerra/comoção/calamidade — MP na União, dispensa fonte prévia). Fontes do art. 43: superávit financeiro do exercício anterior, excesso de arrecadação, anulação de dotações e operações de crédito.',
        ],
      },
    ],
    glossary: [
      { term: 'Superávit Financeiro', definition: 'Diferença positiva entre o Ativo Financeiro e o Passivo Financeiro apurada no Balanço Patrimonial do exercício anterior (fonte para créditos adicionais).' },
      { term: 'Despesas Obrigatórias vs. Discricionárias', definition: 'Obrigatórias decorrem de comando constitucional/legal (pessoal, previdência); Discricionárias admitem margem de escolha e contingenciamento pelo gestor.' },
    ],
    concreteExample: {
      title: 'Vigência de Créditos Adicionais',
      scenario: 'Um Crédito Especial foi aberto em 15 de outubro de 2026 e não foi totalmente gasto até 31/12/2026.',
      resolution: 'Regra geral: créditos adicionais vigoram só no exercício em que abertos. EXCEÇÃO (CF art. 167, § 2º): créditos ESPECIAIS e EXTRAORDINÁRIOS abertos nos últimos 4 meses do exercício (set–dez) podem ser reabertos no exercício seguinte nos limites de seus saldos! (Suplementar NUNCA reabre!).',
    },
    fgvTrap: 'Crédito SUPLEMENTAR nunca pode ser reaberto no exercício seguinte — apenas Especiais e Extraordinários abertos nos últimos 4 meses (setembro a dezembro)!',
    activities: [
      {
        id: 'act-gof1-1',
        type: 'quiz',
        prompt: 'As despesas administrativas e de pessoal do Banco Central do Brasil constam no:',
        options: [
          'OAM exclusivamente, fora da LOA.',
          'Orçamento Geral da União (OGU), integrando o Orçamento Fiscal/Seguridade.',
          'Orçamento de Investimento das Estatais.',
          'Fundo privado sem controle do TCU.',
        ],
        correctIndex: 1,
        feedback: 'Despesas administrativas, pessoal e investimentos do BCB integram o OGU; operações de política monetária e cambial integram o OAM.',
      },
    ],
  },
  {
    id: 'guide-gof-2',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-2',
    editalCode: 'GOF 3',
    title: 'Execução Orçamentária e Financeira: Empenho, Liquidação, Pagamento e Restos a Pagar',
    subtitle: 'Todos os estágios da despesa pública, modalidades de empenho, DEA e suprimento de fundos',
    readTimeMin: 12,
    tags: ['Empenho', 'Liquidação', 'Restos a Pagar', 'Suprimento'],
    sections: [
      {
        heading: '1. Os 3 Estágios da Despesa (Lei nº 4.320/1964)',
        body: 'É VEDADA a realização de despesa sem prévio empenho (art. 60). A execução segue rigorosamente:',
        keyPoints: [
          '1º Empenho: ato emanado de autoridade competente que cria para o Estado obrigação de pagamento pendente ou não de implemento de condição (reserva a dotação). Modalidades: Ordinário (valor exato, pagamento único), Estimativa (valor não determinável, ex.: energia elétrica) e Global (valor conhecido, pagamento parcelado, ex.: aluguel/contrato continuado).',
          '2º Liquidação (art. 63): verificação do direito adquirido pelo credor (conferência de nota fiscal, entrega do bem ou atesto do serviço).',
          '3º Pagamento (art. 64): despacho exarado por autoridade competente determinando a entrega do numerário (ordem bancária) — SÓ pode ocorrer após regular liquidação!',
        ],
      },
      {
        heading: '2. Restos a Pagar, DEA e Suprimento de Fundos',
        body: 'Distinga os 3 institutos com precisão cirúrgica:',
        keyPoints: [
          'Restos a Pagar Processados (RPP): despesas empenhadas E liquidadas até 31/12, mas ainda não pagas.',
          'Restos a Pagar Não Processados (RPNP): despesas empenhadas até 31/12, mas ainda NÃO liquidadas.',
          'DEA (Despesas de Exercícios Anteriores — art. 37): despesas de anos passados que NÃO foram empenhadas na época própria (ou cujo resto a pagar foi cancelado) e precisam ser pagas em dotação específica do orçamento atual.',
          'Suprimento de Fundos (Regime de Adiantamento — art. 68): entrega de numerário a servidor (sempre precedida de empenho!) para despesas excepcionais que não podem subordinar-se ao processo normal (pequeno vulto, urgência, caráter sigiloso). Exige prestação de contas e NÃO pode ser concedido a servidor em alcance ou responsável por 2 suprimentos.',
        ],
      },
    ],
    glossary: [
      { term: 'Descentralização de Créditos (Destaque / Provisão)', definition: 'Provisão = descentralização INTERNA (mesmo Ministério/órgão). Destaque = descentralização EXTERNA (entre órgãos/Ministérios distintos).' },
      { term: 'Servidor em Alcance', definition: 'Servidor que não prestou contas no prazo ou teve contas de suprimento rejeitadas — impedido de receber novo suprimento.' },
    ],
    concreteExample: {
      title: 'Qual Modalidade de Empenho?',
      scenario: 'O BCB assina contrato de manutenção predial anual de R$ 240.000 pagos em 12 parcelas de R$ 20.000.',
      resolution: 'Valor total conhecido + pagamento parcelado ⇒ EMPENHO GLOBAL.',
    },
    fgvTrap: 'No Suprimento de Fundos, o empenho ocorre ANTES da entrega do dinheiro ao servidor (e a ordem financeira de entrega precede a liquidação/prestação de contas — exceção aparente na rotina, mas SEMPRE com empenho prévio!).',
    activities: [
      {
        id: 'act-gof2-1',
        type: 'quiz',
        prompt: 'A despesa empenhada em novembro, cujo serviço foi integralmente prestado e atestado em 20 de dezembro, mas paga apenas em janeiro do ano seguinte, foi inscrita em 31/12 como:',
        options: [
          'Restos a Pagar Não Processados',
          'Restos a Pagar Processados',
          'Despesa de Exercício Anterior (DEA)',
          'Suprimento de Fundos',
        ],
        correctIndex: 1,
        feedback: 'Empenhada + liquidada (atestada) até 31/12 e não paga = Restos a Pagar Processados.',
      },
    ],
  },
  {
    id: 'guide-gof-3',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-3',
    editalCode: 'GOF 4',
    title: 'Lei nº 14.133/2021: Licitações, Planejamento e Gestão de Contratos',
    subtitle: 'PCA, ETP, TR, 5 modalidades, critérios de julgamento, reajuste, repactuação e revisão',
    readTimeMin: 14,
    tags: ['Lei 14.133/21', 'ETP/TR', 'Contratos', 'Repactuação'],
    sections: [
      {
        heading: '1. Fase Preparatória, Modalidades e Critérios (Lei nº 14.133/2021)',
        body: 'A Nova Lei de Licitações coloca o PLANEJAMENTO no centro das contratações públicas:',
        keyPoints: [
          'Documentos de planejamento: PCA (Plano de Contratações Anual), ETP (Estudo Técnico Preliminar — viabilidade técnica e econômica da melhor solução), Termo de Referência (TR — para bens/serviços) ou Projeto Básico (obras) e Pesquisa/Estimativa de Preços (art. 23).',
          '5 Modalidades (art. 28): Pregão (bens/serviços comuns — obrigatório!), Concorrência (bens/serviços especiais e obras), Concurso (trabalho técnico/científico/artístico), Leilão (alienação de bens) e Diálogo Competitivo (soluções inovadoras complexas).',
          '6 Critérios de Julgamento (art. 33): menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance (leilão) e maior retorno econômico.',
          'Contratação Direta: Inexigibilidade (art. 74 — inviabilidade de competição, rol exemplificativo: fornecedor exclusivo, notória especialização) vs. Dispensa (art. 75 — competição possível mas dispensada pela lei, rol taxativo: baixo valor, emergência).',
        ],
      },
      {
        heading: '2. Gestão Financeira de Contratos: Reajuste vs. Repactuação vs. Revisão',
        body: 'Três mecanismos de equilíbrio econômico-financeiro que a FGV cobra sempre:',
        keyPoints: [
          'Reajuste em sentido estrito: aplicação automática de índice oficial (IPCA, INPC) após interregno mínimo de 12 meses da data do orçamento estimado.',
          'Repactuação: exclusiva para serviços contínuos com REGIME DE DEDICAÇÃO EXCLUSIVA DE MÃO DE OBRA (ex.: vigilância, limpeza), baseada na demonstração analítica de custos (acordo/convenção coletiva da categoria).',
          'Revisão (Reequilíbrio Extraordinário): a qualquer tempo, diante de fato imprevisível, força maior, caso fortuito ou fato do príncipe.',
        ],
      },
    ],
    glossary: [
      { term: 'Diálogo Competitivo', definition: 'Nova modalidade da Lei 14.133/21 em que a Administração dialoga com licitantes pré-selecionados para desenvolver solução técnica inovadora antes das propostas finais.' },
      { term: 'Fato do Príncipe', definition: 'Medida estatal geral (ex.: criação de novo tributo) que impacta indiretamente o equilíbrio econômico do contrato administrativo.' },
    ],
    concreteExample: {
      title: 'Reajuste vs. Repactuação',
      scenario: 'A convenção coletiva dos vigilantes terceirizados do BCB concedeu aumento salarial de 6%. Qual instrumento recompõe o contrato?',
      resolution: 'Serviço contínuo com dedicação exclusiva de mão de obra + convenção coletiva ⇒ REPACTUAÇÃO (mediante planilha de custos)!',
    },
    fgvTrap: 'Na Lei nº 14.133/2021, a fase de JULGAMENTO das propostas acontece ANTES da HABILITAÇÃO (inversão de fases é a regra geral — art. 17)!',
    activities: [
      {
        id: 'act-gof3-1',
        type: 'quiz',
        prompt: 'Qual instrumento de manutenção do equilíbrio econômico-financeiro é específico para contratos de serviços contínuos com dedicação exclusiva de mão de obra?',
        options: ['Reajuste simples', 'Repactuação', 'Apostilamento sumário', 'Dispensa por valor'],
        correctIndex: 1,
        feedback: 'Art. 6º, LIX da Lei 14.133/2021: Repactuação aplica-se a serviços contínuos com regime de dedicação exclusiva de mão de obra.',
      },
    ],
  },
  {
    id: 'guide-gof-4',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-4',
    editalCode: 'GOF 5–6',
    title: 'Contabilidade Pública (CASP), Controle Interno/Externo e LRF (LC 101/2000)',
    subtitle: 'Regimes contábeis, demonstrações contábeis, limites de pessoal da LRF e relatórios fiscais',
    readTimeMin: 13,
    tags: ['CASP/MCASP', 'LRF', 'Controle TCU', 'RREO/RGF'],
    sections: [
      {
        heading: '1. Contabilidade Aplicada ao Setor Público (CASP)',
        body: 'Distinga os dois enfoques da contabilidade pública:',
        keyPoints: [
          'Enfoque Orçamentário (Lei 4.320/64, art. 35 — Regime Misto): receitas reconhecidas na arrecadação (CAIXA); despesas reconhecidas no empenho (COMPETÊNCIA orçamentária).',
          'Enfoque Patrimonial (MCASP / NBC TSP — Regime de Competência integral): Variações Patrimoniais Aumentativas (VPA) e Diminutivas (VPD) registradas no fato gerador, independentemente de pagamento/recebimento.',
          'Principais Demonstrações: Balanço Orçamentário (previsto × realizado), Balanço Financeiro (ingressos e dispêndios orçamentários e extraorçamentários), Balanço Patrimonial (Ativo/Passivo Financeiro e Permanente) e DVP (Demonstração das Variações Patrimoniais — resultado patrimonial).',
        ],
      },
      {
        heading: '2. Lei de Responsabilidade Fiscal (LC nº 101/2000) e Controle',
        body: 'A LRF estabelece normas de finanças públicas voltadas à responsabilidade na gestão fiscal (planejamento, transparência, prevenção de riscos e controle de limites):',
        keyPoints: [
          'Limite de Pessoal da União (50% da RCL): 40,9% Executivo | 6% Judiciário | 2,5% Legislativo + TCU | 0,6% MPU.',
          'Limites de Alerta (90% do limite máximo) e Prudencial (95% do limite máximo — dispara vedações como reajustes e criação de cargos!).',
          'RREO (Relatório Resumido da Execução Orçamentária): publicado BIMESTRALMENTE (até 30 dias após o bimestre).',
          'RGF (Relatório de Gestão Fiscal): publicado QUADRIMESTRALMENTE (até 30 dias após o quadrimestre).',
          'Controle Interno (cada Poder — CGU no Executivo Federal) vs. Controle Externo (Congresso Nacional com auxílio do TCU — art. 70/71 CF).',
        ],
      },
    ],
    glossary: [
      { term: 'RCL (Receita Corrente Líquida)', definition: 'Somatório das receitas correntes arrecadadas no mês de referência e nos 11 anteriores, deduzidas transferências constitucionais e contribuições previdenciárias.' },
      { term: 'Regra de Ouro (CF art. 167, III)', definition: 'Veda operações de crédito que excedam o montante das despesas de capital (impede endividar-se para pagar custeio/salários!).' },
    ],
    concreteExample: {
      title: 'Fato Contábil no Setor Público',
      scenario: 'O BCB compra um servidor de informática à vista por R$ 50.000.',
      resolution: 'No enfoque orçamentário, há despesa de capital (investimento). No enfoque patrimonial, sai dinheiro do Caixa (−Ativo) e entra o Equipamento (+Ativo Imobilizado): trata-se de fato PERMUTATIVO (não altera o Patrimônio Líquido!).',
    },
    fgvTrap: 'RREO = Bimestral (2 em 2 meses); RGF = Quadrimestral (4 em 4 meses). Ambos têm prazo de publicação de 30 dias após encerrado o período!',
    activities: [
      {
        id: 'act-gof4-1',
        type: 'quiz',
        prompt: 'Qual a periodicidade de publicação do RREO e do RGF na Lei de Responsabilidade Fiscal?',
        options: [
          'Ambos anuais.',
          'RREO bimestral e RGF quadrimestral.',
          'RREO quadrimestral e RGF bimestral.',
          'RREO mensal e RGF semestral.',
        ],
        correctIndex: 1,
        feedback: 'LRF arts. 52 e 55: RREO é bimestral; RGF é quadrimestral (ambos em até 30 dias).',
      },
    ],
  },
  {
    id: 'guide-gof-5',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-5',
    editalCode: 'GOF 7–8',
    title: 'Análise de Custos, Indicadores (4 Es), Compliance e Governança Orçamentária',
    subtitle: 'Custos fixos/variáveis, economicidade, eficiência, eficácia, efetividade e controles internos',
    readTimeMin: 10,
    tags: ['4 Es', 'Custos', 'Compliance', 'Controles'],
    sections: [
      {
        heading: '1. Os 4 Es do Gasto Público e Análise de Custos',
        body: 'Domine a diferença entre os 4 indicadores fundamentais de desempenho no setor público:',
        keyPoints: [
          'Economicidade: minimizar custos dos insumos adquiridos sem comprometer o padrão de qualidade.',
          'Eficiência: otimizar a relação entre recursos consumidos e produtos/serviços entregues (fazer bem feito com menos desperdício).',
          'Eficácia: grau de alcance das metas e objetivos programados (fazer o que foi planejado).',
          'Efetividade: impacto real e transformação gerada na sociedade (valor público).',
          'Custos Fixos (não variam com o volume de atendimento no curto prazo — ex.: aluguel/vigilância) vs. Custos Variáveis (variam proporcionalmente ao volume — ex.: insumos por atendimento).',
        ],
      },
      {
        heading: '2. Controles Gerenciais, Segregação de Funções e Compliance',
        body: 'Controles preventivos (evitam o erro antes de ocorrer — ex.: segregação de funções e validação prévia), detectivos (identificam desvios já ocorridos — ex.: conciliação bancária e auditoria) e corretivos (sanam a falha e previnem repetição). Compliance garante conformidade contínua às leis, normativos internos e ética institucional.',
      },
    ],
    glossary: [
      { term: 'Análise de Desvios (Orçado × Realizado)', definition: 'Comparação periódica entre despesas previstas e executadas para corrigir rumos e revisar projeções.' },
      { term: 'Segregação de Funções', definition: 'Separação de atividades incompatíveis (solicitar, aprovar, liquidar e pagar) entre servidores diferentes.' },
    ],
    concreteExample: {
      title: 'Diferenciando Eficiência, Eficácia e Efetividade',
      scenario: 'Um programa de educação financeira do BCB gastou 20% menos por aluno (1), cumpriu 100% das 500 oficinas previstas (2) e reduziu o superendividamento das famílias participantes em 30% (3).',
      resolution: '(1) Eficiência/Economicidade; (2) Eficácia (meta cumprida); (3) Efetividade (impacto social real!).',
    },
    fgvTrap: 'É possível ser EFICAZ sem ser EFICIENTE (atingiu a meta, mas gastando o dobro do necessário)!',
    activities: [
      {
        id: 'act-gof5-1',
        type: 'quiz',
        prompt: 'A conciliação mensal de extratos e auditorias periódicas para descobrir inconsistências já registradas nos pagamentos são controles do tipo:',
        options: ['Preventivos', 'Detectivos', 'Ocultos', 'Discricionários puros'],
        correctIndex: 1,
        feedback: 'Controles detectivos identificam falhas ou anomalias após a ocorrência do evento; preventivos atuam antes.',
      },
    ],
  },

  // ===================== SEGURANÇA INSTITUCIONAL (4 BLOCOS) =====================
  {
    id: 'guide-seg-1',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-1',
    editalCode: 'SEG 1',
    title: 'Gerenciamento de Riscos Operacionais Aplicados à Segurança (ISO 31000)',
    subtitle: 'Ativos, vulnerabilidades, ameaças, matriz Probabilidade × Impacto e respostas ao risco',
    readTimeMin: 10,
    tags: ['ISO 31000', 'Matriz de Risco', 'Mitigação'],
    sections: [
      {
        heading: '1. Equação de Risco e Tratamento (ABNT NBR ISO 31000)',
        body: 'Risco é o efeito da incerteza nos objetivos institucionais. Em segurança, avalia-se cada ativo crítico cruzando Ameaça × Vulnerabilidade para estimar Probabilidade × Impacto.',
        keyPoints: [
          'Ativo: tudo que tem valor para o BCB (pessoas, informações, sistemas, edifícios, meio circulante, reputação).',
          'Ameaça: causa potencial de incidente indesejado (externa ou interna, intencional ou acidental).',
          'Vulnerabilidade: fragilidade de um ativo ou controle explorável por uma ameaça.',
          'Risco Inerente (antes dos controles) vs. Risco Residual (o que sobra após aplicar controles).',
          '4 Respostas ao Risco: Evitar (encerrar atividade), Mitigar/Reduzir (implantar controles), Transferir/Compartilhar (seguro/contrato) e Aceitar/Reter (dentro do apetite a risco).',
        ],
      },
    ],
    glossary: [
      { term: 'Apetite a Risco', definition: 'Nível de risco que a instituição está disposta a aceitar na busca de seus objetivos.' },
      { term: 'Risco Residual', definition: 'Risco remanescente mesmo após a implementação de controles mitigadores.' },
    ],
    concreteExample: {
      title: 'Matriz de Risco Aplicada',
      scenario: 'Servidor sem patch crítico (Vulnerabilidade) exposto a ataque ransomware (Ameaça) em banco de dados financeiro (Ativo).',
      resolution: 'Alta Probabilidade × Impacto Crítico = Risco Extremo. Ação de mitigação: aplicar patch imediatamente, segmentar rede e manter backup imutável offline.',
    },
    fgvTrap: 'Transferir um risco por seguro ou terceirização NÃO transfere a responsabilidade institucional ou reputacional do órgão público perante a sociedade!',
    activities: [
      {
        id: 'act-seg1-1',
        type: 'quiz',
        prompt: 'A falha de controle de acesso em uma sala restrita que pode ser explorada por um intruso representa tecnicamente:',
        options: ['Um ativo', 'Uma vulnerabilidade', 'Um risco residual aceito', 'Um plano de crise'],
        correctIndex: 1,
        feedback: 'Fragilidade em ativo ou controle passível de exploração por ameaça = Vulnerabilidade.',
      },
    ],
  },
  {
    id: 'guide-seg-2',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-2',
    editalCode: 'SEG 2',
    title: 'Continuidade de Negócios (PCN/BIA) e Gerenciamento de Crises',
    subtitle: 'BIA, RTO, RPO, MTPD, Plano de Recuperação de Desastres (PRD) e Gabinete de Crise',
    readTimeMin: 10,
    tags: ['PCN', 'BIA', 'RTO/RPO', 'Crises'],
    sections: [
      {
        heading: '1. Gestão de Continuidade de Negócios (ISO 22301)',
        body: 'Garante que atividades essenciais continuem operando (mesmo em modo contingencial) durante incidentes graves e retornem rapidamente à normalidade.',
        keyPoints: [
          'BIA (Análise de Impacto nos Negócios): mapeia processos críticos, dependências e impactos financeiros/reputacionais de uma interrupção.',
          'RTO (Recovery Time Objective): TEMPO máximo tolerável de parada até restabelecer o serviço.',
          'RPO (Recovery Point Objective): PERDA máxima aceitável de dados (define de quanto em quanto tempo o backup deve rodar).',
          'MTPD (Tempo Máximo Tolerável de Interrupção): limite absoluto após o qual o dano à instituição torna-se inviável.',
          'PRD (Plano de Recuperação de Desastres): foco técnico na restauração de infraestrutura e TI após eventos severos.',
          'Gestão de Crises: preparação prévia, ativação do gabinete de crise, resposta coordenada, porta-voz único/comunicação transparente e pós-incidente (lições aprendidas).',
        ],
      },
    ],
    glossary: [
      { term: 'Site Alternativo (Hot / Warm / Cold)', definition: 'Hot site = pronto instantaneamente com dados sincronizados; Warm = infraestrutura pronta mas precisa carregar backup; Cold = apenas espaço físico.' },
    ],
    concreteExample: {
      title: 'RTO e RPO na Prática',
      scenario: 'Um sistema de pagamentos tem RTO = 2 horas e RPO = 15 minutos.',
      resolution: 'Se cair, a equipe tem no máximo 2 horas para colocá-lo de pé (RTO), e os backups/replicações devem ocorrer ao menos a cada 15 minutos (RPO) para não perder mais que 15 min de transações.',
    },
    fgvTrap: 'RTO = Tempo de parada (Time); RPO = Ponto de backup / perda de dados (Point). Não inverta as siglas na prova!',
    activities: [
      {
        id: 'act-seg2-1',
        type: 'quiz',
        prompt: 'Qual etapa da Gestão de Continuidade identifica os processos críticos da instituição e define os parâmetros RTO e RPO?',
        options: ['BIA (Análise de Impacto nos Negócios)', 'Criptografia simétrica', 'OSINT', 'Inventário físico'],
        correctIndex: 0,
        feedback: 'A BIA (Business Impact Analysis) identifica processos críticos e determina RTO, RPO e MTPD.',
      },
    ],
  },
  {
    id: 'guide-seg-3',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-3',
    editalCode: 'SEG 3',
    title: 'Prevenção de Fraudes e Delitos Internos',
    subtitle: 'Triângulo da Fraude (Cressey), segregação de funções, sinais de alerta e canal de denúncias',
    readTimeMin: 9,
    tags: ['Triângulo da Fraude', 'Delitos Internos', 'Integridade'],
    sections: [
      {
        heading: '1. Anatomia da Fraude Interna e Controles Antifraude',
        body: 'Fraudes internas costumam ser praticadas por agentes com acesso legítimo que exploram falhas nos controles internos.',
        keyPoints: [
          'Triângulo da Fraude (Donald Cressey): 1) Pressão (dívida, ambição, estresse), 2) Oportunidade (controles fracos — ÚNICO vértice sob controle direto da instituição!) e 3) Racionalização (justificativa moral falsa do fraudador).',
          'Diamante da Fraude: acrescenta um 4º elemento — Capacidade (conhecimento técnico/posição para executar a fraude).',
          'Controles essenciais: segregação de funções, dupla alçada de aprovação, rodízio de funções críticas, férias obrigatórias (fraudes frequentemente aparecem quando o fraudador se afasta!), trilhas de auditoria imutáveis e canal de denúncias anônimo com proteção ao denunciante.',
        ],
      },
    ],
    glossary: [
      { term: 'Red Flags (Sinais de Alerta)', definition: 'Indícios comportamentais ou contábeis suspeitos (ex.: recusa constante de tirar férias, estilo de vida incompatível com renda, fracionamento atípico de compras).' },
    ],
    concreteExample: {
      title: 'Prevenindo Fraude em Pagamentos',
      scenario: 'Em um setor pequeno, o mesmo servidor cadastra fornecedores, atesta notas fiscais e autoriza o pagamento.',
      resolution: 'Violação grave de SEGREGAÇÃO DE FUNÇÕES, criando alta Oportunidade de fraude com fornecedores fantasma. Cada etapa deve ser atribuída a servidor distinto.',
    },
    fgvTrap: 'A instituição quase nunca controla a Pressão pessoal ou a Racionalização íntima do servidor — o foco prioritário dos controles internos é eliminar a OPORTUNIDADE!',
    activities: [
      {
        id: 'act-seg3-1',
        type: 'quiz',
        prompt: 'No Triângulo da Fraude de Cressey, qual elemento é atacado diretamente pela segregação de funções e pelas trilhas de auditoria?',
        options: ['Pressão', 'Oportunidade', 'Racionalização', 'Inflação'],
        correctIndex: 1,
        feedback: 'Controles internos robustos reduzem diretamente a OPORTUNIDADE de cometer e ocultar fraudes.',
      },
    ],
  },
  {
    id: 'guide-seg-4',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-4',
    editalCode: 'SEG 4–5',
    title: 'Inteligência Corporativa e Segurança da Informação e Comunicações',
    subtitle: 'Ciclo de inteligência, OSINT, contrainteligência, engenharia social e comportamento seguro',
    readTimeMin: 10,
    tags: ['Inteligência', 'OSINT', 'Zero Trust', 'Comportamento Seguro'],
    sections: [
      {
        heading: '1. Inteligência Competitiva Aplicada à Segurança Corporativa',
        body: 'Inteligência corporativa transforma dados brutos em conhecimento útil e ético para antecipar ameaças, proteger ativos e apoiar decisões estratégicas.',
        keyPoints: [
          'Ciclo de Inteligência: 1) Planejamento/Direcionamento → 2) Coleta/Obtenção → 3) Processamento → 4) Análise e Produção → 5) Disseminação e Feedback.',
          'OSINT (Fontes Abertas): coleta ética e legal de informações públicas (relatórios, diários oficiais, imprensa, redes públicas). Jamais confunda inteligência competitiva com espionagem ilícita!',
          'Contrainteligência: medidas de proteção ativa e passiva para impedir vazamento de informações sensíveis e neutralizar ações adversas.',
        ],
      },
      {
        heading: '2. Comportamento Seguro do Usuário e Ameaças Digitais',
        body: 'O fator humano é frequentemente o elo explorado em ataques cibernéticos:',
        keyPoints: [
          'Política de Mesa Limpa e Tela Limpa: bloquear estação ao sair, não expor papéis restritos, proteger contra "shoulder surfing" (espiar por cima do ombro).',
          'Desconfiar de urgência artificial (phishing/vishing/smishing), nunca reutilizar senhas, usar MFA, evitar Wi-Fi público sem VPN e adotar arquitetura Zero Trust ("nunca confie, sempre verifique").',
        ],
      },
    ],
    glossary: [
      { term: 'Shoulder Surfing', definition: 'Observação direta da tela ou teclado de um usuário para capturar senhas ou informações sigilosas.' },
      { term: 'Zero Trust', definition: 'Modelo de segurança que exige verificação contínua e menor privilégio para toda requisição, mesmo dentro da rede interna.' },
    ],
    concreteExample: {
      title: 'Inteligência vs. Espionagem',
      scenario: 'A equipe de segurança analisa notícias públicas, alertas do CERT.br e relatórios de vulnerabilidades para antecipar campanhas de ransomware contra o setor financeiro.',
      resolution: 'Exemplo clássico de Inteligência de Fontes Abertas (OSINT) — 100% legal, ética e preventiva.',
    },
    fgvTrap: 'Inteligência Competitiva NUNCA envolve meios ilícitos ou invasão — ela atua estritamente dentro da legalidade e ética corporativa!',
    activities: [
      {
        id: 'act-seg4-1',
        type: 'quiz',
        prompt: 'Qual a ordem correta das etapas do Ciclo de Inteligência Corporativa?',
        options: [
          'Disseminação → Coleta → Planejamento → Análise',
          'Planejamento → Coleta → Processamento → Análise/Produção → Disseminação',
          'Análise → Disseminação → Coleta → Arquivamento',
          'Coleta ilícita → Venda → Bloqueio',
        ],
        correctIndex: 1,
        feedback: 'O ciclo inicia-se no Planejamento (definir o que saber), passa por Coleta, Processamento, Análise/Produção e encerra com Disseminação e feedback.',
      },
    ],
  },

  // ===================== REDAÇÃO FGV (1 BLOCO COMPLETO) =====================
  {
    id: 'guide-redacao-fgv',
    subjectId: 'redacao',
    editalCode: 'DISCURSIVA',
    title: 'Manual Completo da Prova Discursiva FGV (60 Pontos • 20 a 30 Linhas)',
    subtitle: 'Grade oficial do Item 11.6, estrutura em 4 parágrafos, repertório técnico e erros que zeram',
    readTimeMin: 10,
    tags: ['Redação FGV', '60 Pontos', '20–30 Linhas'],
    sections: [
      {
        heading: '1. Critérios Exatos do Edital nº 02/2026 (Item 11.6)',
        body: 'A Prova Discursiva vale 60 pontos (eliminação se nota < 30 pontos) e exige gênero dissertativo-argumentativo entre 20 e 30 linhas manuscritas:',
        keyPoints: [
          'Parte 1A — Abordagem do Tema (21 pts): seleção de argumentos consistentes e adequação ao tema técnico do edital.',
          'Parte 1B — Progressão Textual (21 pts): coesão, coerência entre parágrafos e evolução lógica das partes.',
          'Parte 2A — Seleção Vocabular (6 pts; −0,6 por erro): precisão lexical, sem oralidade nem troca de parônimos.',
          'Parte 2B — Norma Culta (12 pts; −1,2 por erro): pontuação, concordância, regência, crase e construção frasal.',
          'ATENÇÃO: nunca assine, rubrique ou faça marca identificadora na folha definitiva (eliminação automática — item 11.4!).',
        ],
      },
      {
        heading: '2. Esqueleto Nota Máxima (26 a 29 Linhas)',
        body: 'Introdução (5–6 linhas): contextualize + apresente tese clara com 2 causas/eixos. Desenvolvimento 1 (7–8 linhas): tópico frasal + fundamentação normativa/técnica (LGPD, LRF, Lei 14.133, ISO 31000) + análise crítica. Desenvolvimento 2 (7–8 linhas): conectivo coesivo ("Ademais", "Sob outra ótica") + segundo argumento + exemplo institucional. Conclusão (5–6 linhas): retomada da tese + síntese e encaminhamento factível no âmbito da gestão pública.',
      },
    ],
    glossary: [
      { term: 'Tópico Frasal', definition: 'Primeira frase de cada parágrafo de desenvolvimento que anuncia claramente a ideia central daquele parágrafo.' },
      { term: 'Tangenciamento', definition: 'Abordar o tema apenas pela metade ou superficialmente — gera perda severa de pontos na Parte 1A.' },
    ],
    fgvTrap: 'Na FGV, erros de Norma Culta custam caro (−1,2 ponto CADA!). Prefira períodos claros e diretos (2 a 3 linhas por frase) a frases gigantes cheias de risco de pontuação e concordância.',
    activities: [
      {
        id: 'act-red-1',
        type: 'quiz',
        prompt: 'Na Prova Discursiva do Edital BCB 02/2026 (60 pontos), qual é a nota mínima exigida para não ser eliminado e qual o limite de linhas?',
        options: [
          'Mínimo 20 pontos e 15 a 40 linhas.',
          'Mínimo 30 pontos e 20 a 30 linhas.',
          'Mínimo 42 pontos e 25 a 35 linhas.',
          'Não há nota mínima eliminatória.',
        ],
        correctIndex: 1,
        feedback: 'Itens 11.1 e 11.9 do Edital: 20 a 30 linhas e mínimo eliminatório de 30 pontos.',
      },
    ],
  },
];
