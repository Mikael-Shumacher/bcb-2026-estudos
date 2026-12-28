import { BookResource, StudyArticle, VideoLesson } from '../types';

export const STUDY_ARTICLES: StudyArticle[] = [
  {
    id: 'art-portugues-fgv',
    subjectId: 'portugues',
    title: 'Guia Estratégico de Língua Portuguesa (Estilo FGV)',
    subtitle: 'Interpretação profunda, reescrita semântica, crase, regência e concordância',
    readTimeMin: 12,
    tags: ['FGV', 'Interpretação', 'Reescrita', 'Gramática'],
    sections: [
      {
        heading: '1. Como a FGV cobra Compreensão e Interpretação',
        body: 'Diferentemente de bancas puramente literais, a FGV exige inferência precisa, distinção entre fato e opinião, reconhecimento de pressupostos, subentendidos e tipos textuais (narrativo, descritivo, dissertativo-expositivo, dissertativo-argumentativo e injuntivo).',
        keyPoints: [
          'Distinguir compreensão (o que está explícito no texto) de interpretação (inferência logicamente autorizada pelo texto).',
          'Atenção à referenciação anafórica (retoma termo anterior: esse/este conforme norma) e catafórica (anuncia termo posterior).',
          'Na reescrita FGV, verifique simultaneamente correção gramatical E manutenção do sentido original (sem alterar relação de causa, concessão ou foco).',
        ],
        callout: 'Dica FGV: Nunca extrapole o texto nem reduza uma afirmação restritiva ("alguns", "tende a") a uma generalização absoluta ("todos", "sempre").',
      },
      {
        heading: '2. Regência, Crase e Colocação Pronominal',
        body: 'As questões gramaticais da FGV costumam integrar sintaxe e semântica. A mudança de preposição frequentemente altera o sentido do verbo (ex.: "assistir ao debate" = presenciar; "assistir o paciente" = dar assistência; "visar ao cargo" = almejar; "visar o cheque" = rubricar).',
        keyPoints: [
          'Crase proibida: antes de verbo, palavra masculina (salvo "à moda de"), pronomes pessoais/indefinidos (salvo "à mesma", "à própria", "à outra") e entre palavras repetidas ("cara a cara").',
          'Crase facultativa: antes de nome próprio feminino, pronome possessivo feminino singular adjetivo e depois da preposição "até".',
          'Próclise obrigatória com palavras atrativas: negação (não, nunca), advérbios sem vírgula, pronomes relativos/indefinidos/interrogativos e conjunções subordinativas.',
        ],
      },
      {
        heading: '3. Concordância e Conectores',
        body: 'Verbos impessoais como "haver" (no sentido de existir/tempo decorrido) e "fazer" (tempo decorrido/fenômeno natural) permanecem na 3ª pessoa do singular e transmitem essa impessoalidade ao verbo auxiliar ("Deve haver soluções"). Já "existir" concorda normalmente com o sujeito ("Devem existir soluções").',
        keyPoints: [
          'Concessivos (embora, conquanto, ainda que, posto que, malgrado) exigem modo subjuntivo e indicam ressalva/oposição que não impede o fato principal.',
          'Adversativos (mas, porém, contudo, todavia, entretanto, no entanto) ligam orações coordenadas em oposição.',
          'Partícula "se" apassivadora (VTD/VTDI): verbo concorda com o sujeito paciente ("Alugam-se salas"). Índice de indeterminação (VTI/VI/VL): verbo na 3ª p. singular ("Precisa-se de técnicos").',
        ],
      },
    ],
  },
  {
    id: 'art-rlm-fin',
    subjectId: 'rlm',
    title: 'Lógica Proposicional, Combinatória e Matemática Financeira',
    subtitle: 'Equivalências, negações, juros, descontos, SAC/Price e VPL/TIR',
    readTimeMin: 15,
    tags: ['Lógica', 'De Morgan', 'SAC/Price', 'VPL'],
    sections: [
      {
        heading: '1. Conectivos, Equivalências e Negações (Ouro em Provas FGV)',
        body: 'A condicional (P → Q) só é FALSA quando o antecedente P é Verdadeiro e o consequente Q é Falso (regra da "Vera Fischer"). Toda prova da FGV explora suas duas equivalências e sua negação.',
        keyPoints: [
          'Equivalência 1 (Contrapositiva): P → Q  ≡  ~Q → ~P.',
          'Equivalência 2 (Disjunção / "Neymar"): P → Q  ≡  ~P ∨ Q.',
          'Negação da condicional ("Mané"): ~(P → Q)  ≡  P ∧ ~Q (mantém a primeira E nega a segunda).',
          'Leis de De Morgan: ~(P ∧ Q) ≡ ~P ∨ ~Q  |  ~(P ∨ Q) ≡ ~P ∧ ~Q.',
          'Quantificadores: negação de "Todo A é B" é "Algum A não é B" (ou "Pelo menos um A não é B"); negação de "Nenhum A é B" é "Algum A é B".',
        ],
      },
      {
        heading: '2. Matemática Financeira Essencial para o Banco Central',
        body: 'O edital 02/2026 inclui Matemática Financeira completa no bloco de RLM: capitalização simples e composta, taxas equivalentes e reais, descontos, amortização (SAC, Price e SAM) e avaliação de investimentos (VPL, TIR e Payback).',
        keyPoints: [
          'Juros Simples: J = C·i·t  |  M = C·(1 + i·t). Taxas proporcionais são equivalentes.',
          'Juros Compostos: M = C·(1 + i)^t. Taxa equivalente: (1 + i_anual) = (1 + i_mensal)^12.',
          'Equação de Fisher (Taxa Real): (1 + i_aparente) = (1 + i_real)·(1 + inflação).',
          'Desconto Comercial (por fora): D_c = N·d·t  |  A_c = N·(1 - d·t). Desconto Racional (por dentro): A_r = N / (1 + i·t).',
          'SAC: amortização constante (A = PV/n), juros e prestações decrescentes em PA. Price: prestações constantes, juros decrescentes, amortizações crescentes em PG.',
          'VPL > 0 indica projeto economicamente viável à TMA adotada; TIR é a taxa que zera o VPL.',
        ],
        callout: 'Atenção: Na Tabela Price, a amortização cresce a cada período à razão (1 + i), enquanto no SAC a prestação decresce a cada período por valor fixo igual a A × i.',
      },
    ],
  },
  {
    id: 'art-tecnologia',
    subjectId: 'tecnologia',
    title: 'Letramento em Tecnologia: Banco de Dados, Segurança e IA',
    subtitle: 'SQL, normalização, tríade CID, LGPD, Machine Learning e LLMs',
    readTimeMin: 14,
    tags: ['SQL', 'LGPD', 'Segurança', 'IA Generativa'],
    sections: [
      {
        heading: '1. Banco de Dados Relacionais, SQL e NoSQL',
        body: 'Um SGBD gerencia a criação, consulta, integridade e concorrência dos dados. No modelo relacional, dados organizam-se em tabelas (relações), linhas (tuplas/registros) e colunas (atributos).',
        keyPoints: [
          'Chave Primária (PK): identifica unicamente cada registro; não aceita valores nulos nem duplicados.',
          'Chave Estrangeira (FK): referencia a PK de outra tabela, assegurando integridade referencial.',
          'Normalização: 1FN (valores atômicos, sem grupos repetitivos), 2FN (sem dependência funcional parcial da PK composta), 3FN (sem dependência transitiva entre atributos não chave).',
          'SQL essencial: DDL (CREATE, ALTER, DROP), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE). Ordem lógica de consulta: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.',
          'NoSQL (chave-valor, documentos, colunar, grafos): flexibilidade de esquema e escalabilidade horizontal para grandes volumes heterogêneos.',
        ],
      },
      {
        heading: '2. Segurança da Informação e LGPD (Lei nº 13.709/2018)',
        body: 'A Segurança da Informação fundamenta-se na Tríade CID: Confidencialidade (acesso apenas a autorizados), Integridade (dados íntegros e sem alteração indevida) e Disponibilidade (acesso quando necessário), somadas a Autenticidade e Não Repúdio.',
        keyPoints: [
          'Criptografia simétrica usa a mesma chave (mais rápida: AES); assimétrica usa par de chaves pública/privada (RSA/ECC — garante confidencialidade com chave pública do destinatário e assinatura digital com chave privada do remetente).',
          'Ameaças: Phishing (engenharia social para capturar credenciais), Ransomware (sequestro/criptografia de dados com pedido de resgate), Malware (trojan, worm, spyware).',
          'LGPD: Controlador (toma decisões sobre o tratamento), Operador (realiza tratamento em nome do controlador), Encarregado/DPO (canal de comunicação com titulares e ANPD). Princípios: finalidade, adequação, necessidade, transparência, segurança e responsabilização.',
        ],
      },
      {
        heading: '3. Inteligência Artificial, ML, Deep Learning e IA Generativa',
        body: 'A IA abrange sistemas capazes de realizar tarefas associadas à inteligência humana. Machine Learning é um subconjunto baseado em aprendizado a partir de dados, e Deep Learning utiliza redes neurais profundas com múltiplas camadas.',
        keyPoints: [
          'Aprendizado Supervisionado: dados rotulados (classificação e regressão). Não Supervisionado: dados sem rótulo (clusterização e redução de dimensionalidade). Por Reforço: agente aprende por recompensas e penalidades no ambiente.',
          'Separação de dados: Treinamento (ajusta parâmetros), Validação (ajusta hiperparâmetros e evita overfitting) e Teste (avalia generalização final em dados inéditos).',
          'IA Generativa e LLMs: geram texto/conteúdo probabilístico guiado por prompts. Riscos críticos: alucinações (informações plausíveis porém falsas), vieses algorítmicos herdados dos dados, vazamento de dados sigilosos e necessidade permanente de supervisão humana (human-in-the-loop).',
        ],
      },
    ],
  },
  {
    id: 'art-cidadania',
    subjectId: 'cidadania',
    title: 'Cidadania, Ética no Serviço Público e Improbidade',
    subtitle: 'Decreto nº 1.171/1994, Lei nº 8.112/1990 (Disciplinar) e Lei nº 8.429/1992',
    readTimeMin: 12,
    tags: ['Decreto 1.171/94', 'Improbidade', 'Ética'],
    sections: [
      {
        heading: '1. Código de Ética Profissional do Servidor Público (Decreto nº 1.171/1994)',
        body: 'O servidor público não decide apenas entre o legal e o ilegal, o justo e o injusto, mas principalmente entre o honesto e o desonesto (art. 37 da CF). A moralidade administrativa não se limita à legalidade estrita.',
        keyPoints: [
          'A função pública integra-se à vida particular do servidor: fatos e atos da vida privada podem acrescer ou diminuir o seu bom conceito na vida funcional.',
          'Deixar qualquer pessoa à espera de solução na fila, causando atraso na prestação do serviço, caracteriza atitude contra a ética e grave dano moral aos usuários.',
          'A pena aplicável ao servidor público pela Comissão de Ética é EXCLUSIVAMENTE a CENSURA, fundamentada em parecer assinado por todos os seus integrantes, com ciência do faltoso.',
        ],
        callout: 'Pegadinha clássica FGV: A Comissão de Ética do Decreto 1.171/1994 NÃO aplica advertência, suspensão nem demissão — apenas CENSURA!',
      },
      {
        heading: '2. Improbidade Administrativa (Lei nº 8.429/1992 atualizada pela Lei nº 14.230/2021)',
        body: 'Após a reforma de 2021, a caracterização de qualquer ato de improbidade administrativa exige comprovação de DOLO específico (vontade livre e consciente de alcançar o resultado ilícito). Não existe mais improbidade culposa!',
        keyPoints: [
          'Três espécies: Enriquecimento Ilícito (art. 9º — rol exemplificativo), Prejuízo ao Erário (art. 10 — rol exemplificativo) e Atentado contra Princípios da Administração Pública (art. 11 — rol TAXATIVO).',
          'Suspensão de direitos políticos: até 14 anos (art. 9º), até 12 anos (art. 10), NÃO há suspensão de direitos políticos no art. 11.',
          'Prescrição da ação de improbidade: 8 anos contados da ocorrência do fato (ou do dia em que cessou a permanência), com interrupção que faz o prazo correr pela metade (4 anos).',
        ],
      },
    ],
  },
  {
    id: 'art-direito',
    subjectId: 'direito',
    title: 'Direito Constitucional e Administrativo + Lei nº 8.112/1990',
    subtitle: 'CF/88, Atos Administrativos (COFIFOMO/PATI) e Estatuto dos Servidores Federais',
    readTimeMin: 16,
    tags: ['CF/88', 'Atos Adm', 'Lei 8.112/90'],
    sections: [
      {
        heading: '1. Constituição Federal de 1988 — Pontos de Maior Incidência',
        body: 'Os artigos 1º a 5º, 6º a 7º e 37 a 41 concentram a maioria das questões de concursos federais da FGV.',
        keyPoints: [
          'Fundamentos da República (art. 1º — SoCiDiVaPlu): Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político.',
          'Objetivos Fundamentais (art. 3º — ConGaErPro): Construir sociedade livre/justa/solidária, Garantir desenvolvimento nacional, Erradicar pobreza/marginalização, Promover o bem de todos sem preconceitos.',
          'Princípios expressos da Administração Pública (art. 37 — LIMPE): Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.',
          'Remédios Constitucionais: Habeas Corpus (locomoção), Habeas Data (informações pessoais), Mandado de Segurança (direito líquido e certo), Mandado de Injunção (falta de norma regulamentadora), Ação Popular (qualquer cidadão com título de eleitor).',
        ],
      },
      {
        heading: '2. Atos Administrativos: Requisitos, Atributos e Extinção',
        body: 'Ato administrativo é a declaração unilateral do Estado (ou de quem lhe faça as vezes) no exercício da função administrativa, sob regime de direito público, sujeita a controle judicial.',
        keyPoints: [
          'Requisitos/Elementos (COFIFOMO): Competência (vinculado), Finalidade (vinculado), Forma (em regra vinculado), Motivo (pode ser discricionário) e Objeto (pode ser discricionário).',
          'Atributos (PATI): Presunção de legitimidade/veracidade (relativa/juris tantum — presente em TODOS os atos), Autoexecutoriedade (nem todos têm, ex.: cobrança de multa), Tipicidade e Imperatividade.',
          'Anulação: por ilegalidade (Administração ou Judiciário), efeito ex tunc (retroativo). Revogação: por conveniência e oportunidade (mérito, SOMENTE pela Administração sobre atos válidos e discricionários), efeito ex nunc (não retroage).',
        ],
      },
      {
        heading: '3. Lei nº 8.112/1990 — Prazos e Institutos Fundamentais',
        body: 'O Regime Jurídico Único dos Servidores Públicos Civis da União rege provimento, vacância, direitos, regime disciplinar e seguridade social.',
        keyPoints: [
          'Formas de Provimento (art. 8º): Nomeação (única originária), Promoção, Readaptação, Reversão, Aproveitamento, Reintegração e Recondução. (Transferência e ascensão foram revogadas/inconstitucionais).',
          'Prazos: Posse em até 30 dias da publicação do ato de provimento; Exercício em até 15 dias da posse. Se não tomar posse: ato tornado sem efeito. Se tomar posse e não entrar em exercício: exoneração de ofício!',
          'Estabilidade (CF art. 41): 3 anos (36 meses) de efetivo exercício + avaliação especial de desempenho.',
          'Penalidades (art. 127): Advertência (prescreve em 180 dias), Suspensão até 90 dias (prescreve em 2 anos; pode ser convertida em multa de 50% por dia de vencimento na conveniência do serviço), Demissão / Cassação / Destituição (prescrevem em 5 anos).',
        ],
      },
    ],
  },
  {
    id: 'art-gestao-publica',
    subjectId: 'gestao_publica',
    title: 'Gestão Pública, Administração Estratégica e Governança',
    subtitle: 'Estado/Governo, SWOT, BSC, Descentralização x Desconcentração e Governança',
    readTimeMin: 12,
    tags: ['Governança', 'SWOT', 'BSC', 'Conflitos'],
    sections: [
      {
        heading: '1. Estado, Governo e Organização Administrativa',
        body: 'Estado é a instituição permanente composta por Povo, Território e Governo Soberano. Governo é a cúpula diretiva transitória que conduz politicamente o Estado. O Brasil adota Forma Federativa de Estado, Forma Republicana de Governo e Sistema Presidencialista.',
        keyPoints: [
          'Desconcentração: distribuição INTERNA de competências na mesma pessoa jurídica (cria órgãos, há hierarquia/subordinação).',
          'Descentralização: transferência para OUTRA pessoa jurídica (Administração Indireta — autarquias como o BCB, fundações, EP, SEM — ou particulares). Não há hierarquia, mas vinculação/controle finalístico (tutela).',
          'Departamentalização: Funcional (especialização), Geográfica/Territorial, por Produtos/Serviços, por Clientes, por Processos, por Projetos e Matricial (dupla subordinação: funcional + projeto).',
        ],
      },
      {
        heading: '2. Administração Estratégica e Governança Pública',
        body: 'No setor público, o planejamento estratégico alinha a entrega de valor público às restrições legais e orçamentárias, apoiado em ferramentas como Matriz SWOT e Balanced Scorecard (BSC).',
        keyPoints: [
          'Matriz SWOT (FOFA): Ambiente Interno controlável (Forças e Fraquezas) vs. Ambiente Externo não controlável (Oportunidades e Ameaças).',
          'BSC (Kaplan e Norton): 4 perspectivas — Financeira/Orçamentária, Clientes/Cidadãos, Processos Internos e Aprendizado e Crescimento.',
          'Governança Pública (Decreto nº 9.203/2017): 3 mecanismos fundamentais — Liderança, Estratégia e Controle. Foco em entregar valor à sociedade com integridade, transparência e accountability.',
          'Gestão de Conflitos (Thomas-Kilmann): Competição (ganha-perde), Acomodação (perde-ganha), Evitação (perde-perde), Compromisso (concessão mútua) e Colaboração (ganha-ganha / integrativa).',
        ],
      },
    ],
  },
  {
    id: 'art-gestao-pessoas',
    subjectId: 'gestao_pessoas',
    title: 'Gestão de Pessoas no Setor Público',
    subtitle: 'Modelos de Gestão, Recrutamento, Avaliação de Desempenho e TD&E',
    readTimeMin: 11,
    tags: ['Burocracia', 'NGP', 'Avaliação 360°', 'TD&E'],
    sections: [
      {
        heading: '1. Modelos de Administração Pública',
        body: 'A evolução histórica envolve três paradigmas que coexistem parcialmente no Brasil: Patrimonialismo (confusão entre patrimônio público e privado, nepotismo), Burocracia (Max Weber — impessoalidade, formalismo, profissionalização, foco em meios/processos) e Nova Gestão Pública / Gerencialismo (PDRAE 1995 — foco em resultados, eficiência, cidadão-usuário e controle a posteriori).',
        keyPoints: [
          'A burocracia combateu o patrimonialismo, mas gerou disfunções (excesso de formalismo, autorreferenciamento, resistência a mudanças).',
          'O modelo gerencial NÃO elimina a burocracia por completo: preserva núcleos burocráticos (carreiras de Estado, mérito) e flexibiliza controles de meios em favor de resultados.',
        ],
      },
      {
        heading: '2. Avaliação de Desempenho e TD&E',
        body: 'Avaliar desempenho consiste em mensurar contribuições individuais e de equipe para orientar feedback, desenvolvimento e alcance de metas.',
        keyPoints: [
          'Métodos clássicos: Escala Gráfica (simples, sujeita a subjetividade), Escolha Forçada (reduz efeito halo), Pesquisa de Campo (mais completa com especialista de RH), Incidentes Críticos (extremos positivos/negativos) e Avaliação 360° (múltiplas fontes: chefe, pares, subordinados, autoavaliação).',
          'Erros de avaliação: Efeito Halo/Horn (generalizar uma característica para todas), Tendência Central (notas médias para todos), Leniência/Complacência, Severidade e Recenticidade (avaliar só fatos recentes).',
          'TD&E: Treinamento (curto prazo, cargo atual), Desenvolvimento (médio/longo prazo, carreira) e Educação (formação ampla). Modelo de Kirkpatrick: 1) Reação, 2) Aprendizagem, 3) Comportamento no cargo, 4) Resultados organizacionais.',
        ],
      },
    ],
  },
  {
    id: 'art-logistica',
    subjectId: 'logistica_patrimonial',
    title: 'Gestão Logística, Estoques, Patrimônio e Arquivologia',
    subtitle: 'Ponto de pedido, Curva ABC, PEPS/UEPS, depreciação, manutenção e temporalidade',
    readTimeMin: 14,
    tags: ['Curva ABC', 'Estoques', 'Patrimônio', 'Arquivologia'],
    sections: [
      {
        heading: '1. Suprimentos, Estoques e Curva ABC',
        body: 'A administração de materiais busca equilibrar disponibilidade (nível de serviço) e minimização de custos de armazenagem e pedido.',
        keyPoints: [
          'Ponto de Pedido (PP): PP = (Consumo Médio × Tempo de Reposição) + Estoque de Segurança (ES).',
          'Curva ABC (Princípio de Pareto): Classe A (~20% dos itens representam ~80% do valor de consumo — controle rígido); Classe B (intermediários); Classe C (~50% dos itens com ~5% do valor — controle simplificado).',
          'Avaliação de Estoques: PEPS/FIFO (primeiro a entrar é o primeiro a sair — em inflação gera menor CMV e maior estoque final); UEPS/LIFO (vedado fiscalmente no Brasil); Custo Médio Ponderado (mais usado no setor público).',
        ],
      },
      {
        heading: '2. Administração Patrimonial, Manutenção e Documentação',
        body: 'Bens permanentes possuem durabilidade superior a 2 anos e são controlados via tombamento (registro patrimonial com número de plaqueta/chapa), inventário e depreciação contábil.',
        keyPoints: [
          'Depreciação Linear Anual = (Valor Bruto - Valor Residual) / Vida Útil. Terrenos e obras de arte em regra NÃO sofrem depreciação.',
          'Bens móveis inservíveis (Decreto 9.373/2018): Ocioso (em perfeitas condições, mas sem uso), Recuperável (recuperação ≤ 50% do valor de mercado), Antieconômico (manutenção onerosa ou rendimento precário) e Irrecuperável (sem utilidade para o fim a que se destina ou recuperação > 50%).',
          'Manutenção Predial: Corretiva (após a falha), Preventiva (programada por tempo/uso) e Preditiva (baseada no monitoramento contínuo de condições/sensores para prever falhas).',
          'Arquivologia (Teoria das 3 Idades): Arquivo Corrente (uso frequente), Intermediário (aguarda eliminação ou guarda definitiva) e Permanente (valor histórico/probatório — nunca é eliminado). Tabela de Temporalidade define prazos de guarda e destinação final.',
        ],
      },
    ],
  },
  {
    id: 'art-orcamentaria',
    subjectId: 'orcamentaria_financeira',
    title: 'Gestão Orçamentária e Financeira: AFO, BCB, Lei 14.133 e LRF',
    subtitle: 'OGU/OAM, PPA/LDO/LOA, Estágios da Despesa, Licitações e Contabilidade Pública',
    readTimeMin: 16,
    tags: ['AFO', 'Lei 14.133/21', 'LRF', 'OGU/OAM'],
    sections: [
      {
        heading: '1. Estrutura Orçamentária do BCB e Instrumentos de Planejamento',
        body: 'Com a Lei Complementar nº 179/2021, o Banco Central do Brasil é autarquia de natureza especial dotada de autonomia técnica, operacional, administrativa e financeira. Sua estrutura orçamentária distingue o Orçamento Geral da União (OGU — despesas administrativas e investimentos) do Orçamento de Receitas e Encargos das Operações de Autoridade Monetária (OAM — operações de política monetária, cambial e reservas).',
        keyPoints: [
          'PPA (4 anos): diretrizes, objetivos e metas (DOM) para despesas de capital e programas de duração continuada. Vigora do 2º ano do mandato ao 1º do seguinte. Envio até 31/08.',
          'LDO (anual): metas e prioridades, orienta a LOA, alterações tributárias e anexos de Metas Fiscais e Riscos Fiscais. Envio até 15/04; devolução até 17/07.',
          'LOA (anual): compreende Orçamento Fiscal, da Seguridade Social e de Investimento das Estatais. Envio até 31/08; devolução até 22/12.',
          'Créditos Adicionais: Suplementar (reforça dotação existente — exige lei + fonte), Especial (despesa sem dotação — exige lei + fonte) e Extraordinário (guerra, comoção, calamidade — MP na União, dispensa indicação prévia de fonte).',
        ],
      },
      {
        heading: '2. Execução da Despesa, Lei nº 14.133/2021 e LRF',
        body: 'A execução orçamentária da despesa pública segue rigorosamente os estágios de Empenho, Liquidação e Pagamento (Lei nº 4.320/1964).',
        keyPoints: [
          'Empenho (cria obrigação de pagamento pendente de implemento de condição): Ordinário (valor exato, pagamento único), Estimativa (valor não determinável, ex.: energia) e Global (valor conhecido, pagamento parcelado, ex.: aluguel/obra).',
          'Liquidação: verificação do direito adquirido pelo credor (títulos, notas fiscais, atesto do serviço). Pagamento: ordem bancária após regular liquidação.',
          'Restos a Pagar: Processados (empenhados e liquidados até 31/12, mas não pagos) e Não Processados (empenhados, mas ainda não liquidados).',
          'Lei nº 14.133/2021: 5 modalidades (Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo — extinguiram-se Tomada de Preços e Convite). Fase preparatória exige PCA, ETP, Termo de Referência (TR) e pesquisa de preços.',
          'LRF (LC nº 101/2000): Limite total de despesa com pessoal da União = 50% da Receita Corrente Líquida (RCL) — sendo 40,9% Executivo, 6% Judiciário, 2,5% Legislativo/TCU e 0,6% MPU. RREO é bimestral; RGF é quadrimestral.',
        ],
      },
    ],
  },
  {
    id: 'art-seguranca',
    subjectId: 'seguranca_institucional',
    title: 'Segurança Institucional, Riscos, Crises e Prevenção a Fraudes',
    subtitle: 'ISO 31000, Continuidade (BIA/RTO/RPO), Triângulo da Fraude e Inteligência',
    readTimeMin: 12,
    tags: ['Riscos', 'PCN/BIA', 'Fraudes', 'Inteligência'],
    sections: [
      {
        heading: '1. Gerenciamento de Riscos Operacionais e Continuidade de Negócios',
        body: 'Risco é o efeito da incerteza nos objetivos (ABNT NBR ISO 31000). Em segurança institucional, o risco resulta da interação entre Ativo (o que tem valor), Ameaça (causa potencial de incidente) e Vulnerabilidade (fragilidade explorável), avaliado por Probabilidade × Impacto.',
        keyPoints: [
          'Tratamento de riscos: Evitar (cessar a atividade), Mitigar/Reduzir (implantar controles), Transferir/Compartilhar (seguro/terceirização) ou Aceitar/Reter (quando dentro do apetite a risco).',
          'Análise de Impacto nos Negócios (BIA): identifica processos críticos e define RTO (Recovery Time Objective — tempo máximo aceitável de parada) e RPO (Recovery Point Objective — perda máxima aceitável de dados no tempo).',
          'Gestão de Crises: preparação, detecção, acionamento do gabinete de crise, resposta coordenada, comunicação institucional transparente e lições aprendidas pós-incidente.',
        ],
      },
      {
        heading: '2. Prevenção de Fraudes e Inteligência Corporativa',
        body: 'O Triângulo da Fraude (Donald Cressey) explica os três elementos que convergem em fraudes internas: Pressão (motivação financeira/pessoal), Oportunidade (falha de controles internos — único elemento diretamente controlável pela instituição!) e Racionalização (justificativa psicológica do fraudador).',
        keyPoints: [
          'Controles-chave antifraude: segregação de funções (quem solicita não aprova, não liquida e não paga), rodízio de funções sensíveis, auditoria contínua, dupla alçada e canal de denúncias protegido.',
          'Ciclo de Inteligência: Planejamento/Direcionamento → Coleta/Obtenção → Processamento → Análise e Produção → Disseminação/Feedback.',
          'Segurança da Informação no dia a dia: política de mesa limpa e tela bloqueada, verificação contra engenharia social (phishing, vishing, smishing), privilégio mínimo e classificação correta do grau de sigilo.',
        ],
      },
    ],
  },
  {
    id: 'art-redacao-fgv',
    subjectId: 'redacao',
    title: 'Manual da Prova Discursiva FGV (Edital 02/2026 — 60 Pontos)',
    subtitle: 'Estrutura dissertativo-argumentativa em 20 a 30 linhas e grade oficial de correção',
    readTimeMin: 10,
    tags: ['Redação FGV', '60 Pontos', '20-30 Linhas'],
    sections: [
      {
        heading: '1. Grade Oficial do Edital nº 02/2026 (Item 11.6)',
        body: 'A Prova Discursiva vale 60 pontos (mínimo eliminatório de 30 pontos) e versa sobre o conteúdo programático do Anexo I adequado às atribuições do cargo de Técnico do BCB.',
        keyPoints: [
          'Parte 1 — Estrutura Textual Global (42 pontos): Abordagem do Tema (21 pts) + Progressão Textual / coesão e coerência (21 pts).',
          'Parte 2 — Correção Gramatical (18 pontos): Seleção Vocabular (6 pts, desconto de 0,6 ponto por erro) + Norma Culta (12 pts, desconto de 1,2 ponto por erro).',
          'Extensão obrigatória: mínimo de 20 e máximo de 30 linhas manuscritas com caneta transparente azul ou preta.',
        ],
      },
      {
        heading: '2. Arquitetura Nota Máxima (4 Parágrafos / 26–29 Linhas)',
        body: 'A FGV valoriza objetividade analítica, repertório técnico (normas, princípios e conceitos do edital) e progressão sem "enrolação" nem chavões genéricos.',
        keyPoints: [
          'Introdução (5–6 linhas): contextualize o tema no âmbito do setor público/BCB e apresente tese clara com dois eixos argumentativos.',
          'Desenvolvimento 1 (7–8 linhas): desenvolva o primeiro eixo com fundamentação normativa/técnica (ex.: LGPD, Lei 14.133/21, LRF, ISO 31000) e análise de causa/efeito.',
          'Desenvolvimento 2 (7–8 linhas): desenvolva o segundo eixo conectando-o ao anterior por operador coesivo adequado ("Ademais", "Sob outra perspectiva", "Contudo").',
          'Conclusão (5–6 linhas): retome a tese sintetizando os argumentos e apresente encaminhamento institucional concreto e factível.',
        ],
      },
    ],
  },
];

export const BOOK_RESOURCES: BookResource[] = [
  {
    id: 'book-cf88',
    subjectId: 'direito',
    title: 'Constituição da República Federativa do Brasil de 1988 (Texto Compilado)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Foco no Edital: Arts. 1º a 4º (Princípios Fundamentais), Arts. 5º a 11 (Direitos e Garantias Fundamentais), Arts. 37 a 41 (Administração Pública) e Arts. 44 a 126 (Poderes da União).',
    url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
    offlineExcerpt: 'Art. 37. A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência...',
    offlineChapters: [
      { title: 'Arts. 1º a 4º — Princípios Fundamentais', content: 'Fundamentos (art. 1º): Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político. Poderes (art. 2º): Legislativo, Executivo e Judiciário, independentes e harmônicos entre si. Objetivos (art. 3º): construir sociedade livre, justa e solidária; garantir desenvolvimento nacional; erradicar pobreza e marginalização; promover o bem de todos sem preconceitos.' },
      { title: 'Art. 5º — Direitos Individuais e Remédios Constitucionais', content: 'Todos são iguais perante a lei. Garantias-chave em prova: inviolabilidade do domicílio (salvo flagrante, desastre, socorro ou ordem judicial durante o dia), sigilo de comunicações, direito de petição e certidão. Remédios: Habeas Corpus (locomoção), Habeas Data (dados pessoais), Mandado de Segurança (direito líquido e certo), Mandado de Injunção (omissão normativa) e Ação Popular (cidadão contra ato lesivo ao patrimônio público).' },
      { title: 'Arts. 37 a 41 — Administração Pública e Servidores', content: 'Princípios LIMPE (Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência). Concurso público válido por até 2 anos, prorrogável uma vez por igual período. Acumulação remunerada vedada, salvo compatibilidade de horários (2 professores; 1 professor + 1 técnico/científico; 2 saúde). Responsabilidade civil objetiva do Estado (§ 6º) com regresso por dolo/culpa. Estabilidade após 3 anos de efetivo exercício e avaliação especial (art. 41).' },
    ],
  },
  {
    id: 'book-8112',
    subjectId: 'direito',
    title: 'Lei nº 8.112/1990 — Regime Jurídico dos Servidores Públicos Civis da União',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Cobrada em Direito Administrativo e Cidadania: arts. 1º–4º, 5º–35 (provimento e vacância), 40–115 (direitos/vantagens), 116–142 (regime disciplinar), 183–231 (seguridade) e 236–242.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm',
    offlineExcerpt: 'Art. 8º São formas de provimento de cargo público: I - nomeação; II - promoção; V - readaptação; VI - reversão; VII - aproveitamento; VIII - reintegração; IX - recondução. Art. 13 § 1º A posse ocorrerá no prazo de trinta dias contados da publicação do ato de provimento.',
    offlineChapters: [
      { title: 'Provimento, Posse e Exercício (Arts. 5º a 32)', content: 'Formas de provimento: Nomeação (única originária), Promoção, Readaptação, Reversão, Aproveitamento, Reintegração e Recondução. Posse em 30 dias da publicação (não tomou posse = ato sem efeito). Exercício em 15 dias da posse (não entrou em exercício = exoneração de ofício). Estágio probatório avalia assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade.' },
      { title: 'Vacância, Direitos e Vantagens (Arts. 33 a 115)', content: 'Vacância: exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento. Indenizações (não incorporam): ajuda de custo, diárias, transporte e auxílio-moradia. Ausências sem prejuízo (art. 97): 1 dia doação de sangue, até 2 dias alistamento eleitoral, 8 dias casamento ou luto.' },
      { title: 'Regime Disciplinar e Penalidades (Arts. 116 a 142)', content: 'Penalidades: advertência (prescreve em 180d), suspensão até 90d (prescreve em 2 anos; conversível em multa de 50%/dia permanecendo em serviço), demissão, cassação de aposentadoria/disponibilidade e destituição de cargo em comissão/função (prescrevem em 5 anos). Instâncias civil, penal e administrativa são independentes; só absolvição criminal por inexistência do fato ou negativa de autoria afasta a esfera administrativa.' },
    ],
  },
  {
    id: 'book-1171',
    subjectId: 'cidadania',
    title: 'Decreto nº 1.171/1994 — Código de Ética Profissional do Serviço Público',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Texto integral exigido no tópico 2.1 de Cidadania: Regras Deontológicas, Principais Deveres, Vedações e Comissões de Ética.',
    url: 'https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm',
    offlineExcerpt: 'XXII - A pena aplicável ao servidor público pela Comissão de Ética é a de censura e sua fundamentação constará do respectivo parecer, assinado por todos os seus integrantes, com ciência do faltoso.',
    offlineChapters: [
      { title: 'Regras Deontológicas Essenciais', content: 'A dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais são primados maiores. O servidor nunca decide apenas entre legal e ilegal, mas principalmente entre honesto e desonesto. A função pública integra-se à vida particular. Deixar qualquer cidadão em fila à espera de solução constitui grave dano moral.' },
      { title: 'Vedações e Comissão de Ética', content: 'É vedado usar cargo para obter favorecimento, retirar documento/bem sem autorização, apresentar-se embriagado habitualmente ou desviar servidor para interesse particular. A ÚNICA pena aplicada pela Comissão de Ética é a CENSURA, por parecer fundamentado assinado por todos os integrantes.' },
    ],
  },
  {
    id: 'book-8429',
    subjectId: 'cidadania',
    title: 'Lei nº 8.429/1992 — Lei de Improbidade Administrativa (atualizada pela Lei 14.230/2021)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Disposições gerais, exigência de dolo específico, espécies de atos de improbidade (arts. 9º, 10 e 11), sanções e prescrição.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm',
    offlineExcerpt: 'Art. 1º § 1º Consideram-se atos de improbidade administrativa as condutas dolosas tipificadas nos arts. 9º, 10 e 11 desta Lei, ressalvados tipos previstos em leis especiais.',
    offlineChapters: [
      { title: 'Dolo Específico e Espécies de Improbidade', content: 'Após a Lei nº 14.230/2021, não existe improbidade culposa: exige-se dolo específico. Art. 9º (Enriquecimento ilícito — rol exemplificativo, suspensão política até 14 anos); Art. 10 (Prejuízo ao erário — rol exemplificativo, suspensão política até 12 anos); Art. 11 (Princípios — rol TAXATIVO, sem suspensão de direitos políticos). Prescrição: 8 anos da ocorrência do fato.' },
    ],
  },
  {
    id: 'book-14133',
    subjectId: 'orcamentaria_financeira',
    title: 'Lei nº 14.133/2021 — Nova Lei de Licitações e Contratos Administrativos',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Cobrada em Gestão Orçamentária/Financeira e Logística: planejamento (PCA, ETP, TR), modalidades, critérios de julgamento, SRP, contratos, reajustes e repactuações.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
    offlineExcerpt: 'Art. 28. São modalidades de licitação: I - pregão; II - concorrência; III - concurso; IV - leilão; V - diálogo competitivo.',
    offlineChapters: [
      { title: 'Fase Preparatória e Modalidades', content: 'Planejamento rigoroso: Plano de Contratações Anual (PCA), Estudo Técnico Preliminar (ETP), Termo de Referência (TR) e pesquisa de preços. Cinco modalidades: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo. Procedimentos auxiliares: credenciamento, pré-qualificação, PMI, SRP e registro cadastral.' },
      { title: 'Gestão Financeira de Contratos', content: 'Reajuste (índice pré-fixado após 12 meses), Repactuação (serviços contínuos com dedicação exclusiva de mão de obra conforme convenção coletiva) e Revisão/Reequilíbrio (fato imprevisível/caso fortuito a qualquer tempo).' },
    ],
  },
  {
    id: 'book-lrf',
    subjectId: 'orcamentaria_financeira',
    title: 'Lei Complementar nº 101/2000 — Lei de Responsabilidade Fiscal (LRF)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Princípios da gestão fiscal responsável, RCL, limites de despesa com pessoal, dívida pública, transparência, RREO e RGF.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm',
    offlineExcerpt: 'Art. 19. Para os fins do disposto no caput do art. 169 da Constituição, a despesa total com pessoal, em cada período de apuração e em cada ente da Federação, não poderá exceder os percentuais da receita corrente líquida: I - União: 50%.',
  },
  {
    id: 'book-lc179',
    subjectId: 'orcamentaria_financeira',
    title: 'Lei Complementar nº 179/2021 — Autonomia do Banco Central do Brasil',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Objetivos do BCB, mandatos fixos não coincidentes da Diretoria e autonomia técnica, operacional, administrativa e financeira.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp179.htm',
    offlineExcerpt: 'Art. 6º O Banco Central do Brasil é autarquia de natureza especial caracterizada pela ausência de vinculação a Ministério, de tutela ou de subordinação hierárquica, pela autonomia técnica, operacional, administrativa e financeira...',
  },
  {
    id: 'book-lgpd',
    subjectId: 'tecnologia',
    title: 'Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Fundamentos, princípios (art. 6º), bases legais, dados pessoais sensíveis, agentes de tratamento e segurança/boas práticas.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    offlineExcerpt: 'Art. 6º As atividades de tratamento de dados pessoais deverão observar a boa-fé e os seguintes princípios: finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização.',
  },
  {
    id: 'book-mto',
    subjectId: 'orcamentaria_financeira',
    title: 'Manual Técnico de Orçamento (MTO) & MCASP — Tesouro Nacional',
    author: 'Ministério do Planejamento e Orçamento / STN (Gratuito)',
    type: 'manual_oficial',
    description: 'Referência oficial do Governo Federal para classificações orçamentárias, PPA/LDO/LOA, créditos adicionais, estágios da despesa e demonstrações contábeis aplicadas ao setor público.',
    url: 'https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais',
    offlineExcerpt: 'Regime Orçamentário (Art. 35 Lei 4.320/64): pertencem ao exercício financeiro as receitas nele arrecadadas (caixa) e as despesas nele legalmente empenhadas (competência orçamentária). Regime Patrimonial (MCASP): competência integral para VPA e VPD.',
  },
  {
    id: 'book-governanca',
    subjectId: 'gestao_publica',
    title: 'Guia da Política de Governança Pública — Casa Civil & TCU',
    author: 'Governo Federal / Tribunal de Contas da União (Gratuito)',
    type: 'manual_oficial',
    description: 'Manual oficial de governança pública (Decreto nº 9.203/2017): liderança, estratégia, controle, gestão de riscos e entrega de valor público.',
    url: 'https://portal.tcu.gov.br/governanca/governancapublica/',
    offlineExcerpt: 'Governança no setor público compreende essencialmente os mecanismos de liderança, estratégia e controle postos em prática para avaliar, direcionar e monitorar a atuação da gestão, com vistas à condução de políticas públicas.',
  },
  {
    id: 'book-enap',
    subjectId: 'gestao_pessoas',
    title: 'Catálogo Gratuito EV.G / ENAP — Gestão de Pessoas, Logística e Ética',
    author: 'Escola Nacional de Administração Pública (Gratuito com PDF)',
    type: 'livro_referencia',
    description: 'Apostilas e cursos abertos oficiais da ENAP sobre Gestão de Pessoas no Setor Público, Administração de Materiais/Patrimônio, Gestão de Riscos e Atendimento ao Cidadão.',
    url: 'https://www.escolavirtual.gov.br/',
    offlineExcerpt: 'A Gestão por Competências no setor público integra Conhecimentos (saber), Habilidades (saber fazer) e Atitudes (querer fazer) para alinhar o desenvolvimento das equipes aos objetivos estratégicos institucionais.',
  },
  {
    id: 'book-redacao-manual',
    subjectId: 'redacao',
    title: 'Manual de Redação da Presidência da República (3ª Edição)',
    author: 'Presidência da República (Gratuito — Domínio Público)',
    type: 'manual_oficial',
    description: 'Referência oficial para clareza, concisão, coesão, formalidade, impessoalidade e padrão culto da língua portuguesa cobrado pela FGV.',
    url: 'https://www.gov.br/planalto/pt-br/centrais-de-conteudo/publicacoes/manual-de-redacao-da-presidencia-da-republica',
    offlineExcerpt: 'Atributos da redação oficial e culta: clareza, precisão, objetividade, concisão, coesão, coerência, impessoalidade, formalidade e padronização.',
  },
];

export const INITIAL_VIDEOS: VideoLesson[] = [
  // Língua Portuguesa
  { id: 'vid-pt-1', youtubeId: '8D7F72jNOlo', subjectId: 'portugues', title: 'Questões de Língua Portuguesa | Banca FGV', channel: 'Concursos FGV', topicTag: 'Estilo FGV', durationHint: 'Aula completa' },
  { id: 'vid-pt-2', youtubeId: '3pWhK20lS8Q', subjectId: 'portugues', title: 'Língua Portuguesa FGV — Teoria e Questões (Prof. Arnaldo Filho)', channel: 'Prof. Arnaldo Filho', topicTag: 'Teoria & Questões', durationHint: 'Aula completa' },
  { id: 'vid-pt-3', youtubeId: 'pH1xpxOW1ow', subjectId: 'portugues', title: 'Como Dominar o Português da Banca FGV — Prof. Sidney Martins', channel: 'Sidney Martins', topicTag: 'Estratégia FGV', durationHint: 'Aulão' },
  { id: 'vid-pt-4', youtubeId: 'nKal-zkSBzQ', subjectId: 'portugues', title: 'Papirando o Português (FGV) — Interpretação e Compreensão', channel: 'Focus Concursos', topicTag: 'Interpretação', durationHint: 'Aula completa' },

  // RLM & Matemática Financeira
  { id: 'vid-rlm-1', youtubeId: 'U_ieL-a8pfo', subjectId: 'rlm', title: 'Gabaritando Raciocínio Lógico com Questões da Banca FGV', channel: 'Faz Questão Concursos', topicTag: 'Lógica FGV', durationHint: 'Aula completa' },
  { id: 'vid-rlm-2', youtubeId: 'qt1NCSeqVmo', subjectId: 'rlm', title: 'Matemática Financeira FGV — Juros, Taxas e Equivalência', channel: 'Simplifica Concursos', topicTag: 'Mat. Financeira', durationHint: 'Aula objetiva' },
  { id: 'vid-rlm-3', youtubeId: 'ZdzI0In62tc', subjectId: 'rlm', title: 'Raciocínio Lógico para FGV: Diagramas Lógicos', channel: 'Prof. Michel Vargas', topicTag: 'Diagramas Lógicos', durationHint: 'Aula completa' },
  { id: 'vid-rlm-4', youtubeId: 'qt9c5rWE73c', subjectId: 'rlm', title: 'Relações Lógicas, Sequências e Orientação Espacial e Temporal', channel: 'Simplifica Concursos', topicTag: 'Sequências', durationHint: 'Aula objetiva' },
  { id: 'vid-rlm-5', youtubeId: 'MLKCq1rJaIY', subjectId: 'rlm', title: 'Aulão de Raciocínio Lógico Matemático — Banca FGV', channel: 'Bizutemática', topicTag: 'Revisão FGV', durationHint: 'Aulão' },

  // Letramento em Tecnologia
  { id: 'vid-tec-1', youtubeId: 'LaJ3M65pb_o', subjectId: 'tecnologia', title: 'Banco de Dados para Concursos — Conceitos e Arquitetura', channel: 'Concursos TI', topicTag: 'Banco de Dados', durationHint: 'Aula completa' },
  { id: 'vid-tec-2', youtubeId: 'NkDcU4jQrTU', subjectId: 'tecnologia', title: 'Aula sobre SQL (Banco de Dados) para Concursos', channel: 'TI para Concursos', topicTag: 'Linguagem SQL', durationHint: 'DDL/DML + Questões' },
  { id: 'vid-tec-3', youtubeId: 'aa20TRygT7U', subjectId: 'tecnologia', title: 'Curso de Banco de Dados para Concursos Públicos — Prof. Emannuelle Gouveia', channel: 'Estratégia Concursos', topicTag: 'Modelagem & SGBD', durationHint: 'Curso completo' },
  { id: 'vid-tec-4', youtubeId: 'pCOTqQ7iT-4', subjectId: 'tecnologia', title: 'Segurança da Informação: Pilares, Gestão de Riscos e O Que Mais Cai', channel: 'Concursos TI', topicTag: 'Segurança da Info', durationHint: 'Aula completa' },
  { id: 'vid-tec-5', youtubeId: 'waYFn3LUeHE', subjectId: 'tecnologia', title: 'Inteligência Artificial e Aprendizado de Máquina — Prof. Emannuelle Gouveia', channel: 'Estratégia Concursos', topicTag: 'IA & Machine Learning', durationHint: 'Reta final' },
  { id: 'vid-tec-6', youtubeId: 'HrPiaVrBXdY', subjectId: 'tecnologia', title: 'TI para Concursos | Introdução à Inteligência Artificial', channel: 'TI para Concursos', topicTag: 'Fundamentos IA', durationHint: 'Aula completa' },

  // Cidadania
  { id: 'vid-cid-1', youtubeId: 't6hY4A7gCqw', subjectId: 'cidadania', title: 'Decreto 1.171/94 na Prática: Tudo que Cai em Prova (Ética)', channel: 'Concursos Públicos', topicTag: 'Decreto 1.171/94', durationHint: 'Aula completa' },
  { id: 'vid-cid-2', youtubeId: 'KBB1p1IXFf4', subjectId: 'cidadania', title: 'Decreto 1.171/94 — Código de Ética Atualizado', channel: 'Prof. Guilherme de Luca', topicTag: 'Código de Ética', durationHint: 'Aula completa' },
  { id: 'vid-cid-3', youtubeId: 'pc8eZwQyv9U', subjectId: 'cidadania', title: 'Aula Completa — Lei de Improbidade Administrativa (Lei 8.429/92)', channel: 'Direito Administrativo', topicTag: 'Lei 8.429/92', durationHint: 'Aula completa' },
  { id: 'vid-cid-4', youtubeId: 'aijSNepZW9U', subjectId: 'cidadania', title: 'Ética e Lei 8.112/90 — Questões FGV', channel: 'Questões FGV', topicTag: 'Regime Disciplinar', durationHint: 'Questões' },

  // Direito Constitucional e Administrativo
  { id: 'vid-dir-1', youtubeId: '1ZMIAVX-abI', subjectId: 'direito', title: 'Curso Completo de Direito Constitucional — Direto ao Ponto', channel: 'Constitucional Sem Complicação', topicTag: 'CF/88 Completa', durationHint: 'Curso completo' },
  { id: 'vid-dir-2', youtubeId: 'YNn2K6VMS68', subjectId: 'direito', title: 'Direito Constitucional — Princípios Fundamentais (Arts. 1º a 4º)', channel: 'Direito Constitucional', topicTag: 'Princípios CF/88', durationHint: 'Aula completa' },
  { id: 'vid-dir-3', youtubeId: 'iUAN_M8Htc0', subjectId: 'direito', title: 'Aula Completa: Lei 8.112/90 Atualizada (Regime Jurídico Único)', channel: 'Legislação Federal', topicTag: 'Lei 8.112/90', durationHint: 'Aula completa' },
  { id: 'vid-dir-4', youtubeId: 'Eh3Vz649T08', subjectId: 'direito', title: 'Esquematizando Direito Administrativo — Prof. Thallius Moraes', channel: 'Prof. Thallius Moraes', topicTag: 'Dir. Administrativo', durationHint: 'Aula esquematizada' },
  { id: 'vid-dir-5', youtubeId: 'TprXbKOQBoo', subjectId: 'direito', title: 'Agentes Públicos — Direito Administrativo para Concursos', channel: 'Direito Administrativo', topicTag: 'Agentes Públicos', durationHint: 'Aula completa' },

  // Gestão Pública
  { id: 'vid-gp-1', youtubeId: 'YnWn3rsAmYI', subjectId: 'gestao_publica', title: 'Gestão Pública — Teoria Completa para Gabaritar', channel: 'Administração Pública', topicTag: 'Teoria Completa', durationHint: 'Aula completa' },
  { id: 'vid-gp-2', youtubeId: '-nqZPjmTuNc', subjectId: 'gestao_publica', title: 'Curso de Gestão Pública — Direto ao Ponto (Prof. Elisabete Moreira)', channel: 'Prof. Elisabete Moreira', topicTag: 'Gestão Pública', durationHint: 'Curso direto' },
  { id: 'vid-gp-3', youtubeId: 'FCHp8KUKmvc', subjectId: 'gestao_publica', title: 'Administração Pública para Concursos (Aula Completa)', channel: 'Administração Pública', topicTag: 'Estado & Governo', durationHint: 'Aula completa' },
  { id: 'vid-gp-4', youtubeId: 'bNwthZ3Wskg', subjectId: 'gestao_publica', title: 'Administração Pública: Modelos e Novas Tendências', channel: 'Administração Geral', topicTag: 'Governança', durationHint: 'Aula completa' },

  // Gestão de Pessoas
  { id: 'vid-gpe-1', youtubeId: 'SjRwcFlFKb8', subjectId: 'gestao_pessoas', title: 'Questões FGV — Gestão de Pessoas para Concursos', channel: 'Administração FGV', topicTag: 'Questões FGV', durationHint: 'Resolução FGV' },
  { id: 'vid-gpe-2', youtubeId: 'Ibpyldtqe8o', subjectId: 'gestao_pessoas', title: 'Administração Pública e Gestão de Pessoas para Concursos', channel: 'Gestão de Pessoas', topicTag: 'Modelos & RH', durationHint: 'Aula completa' },

  // Gestão Logística e Patrimonial
  { id: 'vid-log-1', youtubeId: 'WSzViE4JOy8', subjectId: 'logistica_patrimonial', title: 'Aula Completa de Noções de Administração de Materiais', channel: 'TEC Concursos', topicTag: 'Admin. Materiais', durationHint: 'Aula completa' },
  { id: 'vid-log-2', youtubeId: 'FWlLRhzlocs', subjectId: 'logistica_patrimonial', title: 'Administração de Materiais — Prof. Ricardo Campanario', channel: 'Estratégia Concursos', topicTag: 'Estoques & ABC', durationHint: 'Aula completa' },
  { id: 'vid-log-3', youtubeId: 'ES0P0-dN4Kk', subjectId: 'logistica_patrimonial', title: 'Gestão Patrimonial para Concursos', channel: 'Administração', topicTag: 'Patrimônio', durationHint: 'Aula completa' },
  { id: 'vid-log-4', youtubeId: 'Xp-8sBopWl8', subjectId: 'logistica_patrimonial', title: 'Administração de Patrimônio, Materiais e Logística', channel: 'Concursos Públicos', topicTag: 'Logística & Patrimônio', durationHint: 'Revisão' },

  // Gestão Orçamentária e Financeira
  { id: 'vid-gof-1', youtubeId: 'UF5vhHLvXbg', subjectId: 'orcamentaria_financeira', title: 'AFO para Concursos: PPA, LDO e LOA — Resumo Completo', channel: 'Diego Jacques', topicTag: 'PPA / LDO / LOA', durationHint: 'Resumo completo' },
  { id: 'vid-gof-2', youtubeId: '4r8e_bg_whU', subjectId: 'orcamentaria_financeira', title: 'PPA, LDO e LOA em 1 Aula', channel: 'Diego Jacques', topicTag: 'Ciclo Orçamentário', durationHint: 'Aula intensiva' },
  { id: 'vid-gof-3', youtubeId: 'Pecf9lc-UGo', subjectId: 'orcamentaria_financeira', title: 'Nova Lei de Licitações e Contratos — Lei 14.133/2021 Esquematizada', channel: 'Licitações & Contratos', topicTag: 'Lei 14.133/2021', durationHint: 'Aula completa' },
  { id: 'vid-gof-4', youtubeId: '2TUR6tDnVcQ', subjectId: 'orcamentaria_financeira', title: 'Lei de Responsabilidade Fiscal (LC 101/2000) do Zero — Prof. Gabriela Zavadinack', channel: 'AFO & LRF', topicTag: 'LRF (LC 101/00)', durationHint: 'Aula completa' },
  { id: 'vid-gof-5', youtubeId: 'RFMOSmqsz8A', subjectId: 'orcamentaria_financeira', title: 'Noções de AFO e Orçamento Público — Prof. Luciana Marinho', channel: 'Estratégia Concursos', topicTag: 'AFO Completa', durationHint: 'Hora da verdade' },

  // Segurança Institucional
  { id: 'vid-seg-1', youtubeId: 'TQ4yQXdSCxs', subjectId: 'seguranca_institucional', title: 'Curso de Segurança Institucional para Concursos — Prof. Alexandre Herculano', channel: 'Estratégia Concursos', topicTag: 'Seg. Institucional', durationHint: 'Curso completo' },
  { id: 'vid-seg-2', youtubeId: 'IPtSYbuicLI', subjectId: 'seguranca_institucional', title: 'Conceitos de Segurança Institucional — Wilson Garcia', channel: 'Segurança Institucional', topicTag: 'Conceitos & Crises', durationHint: 'Aula completa' },
  { id: 'vid-seg-3', youtubeId: 'eDfnWmZD8ps', subjectId: 'seguranca_institucional', title: 'Segurança da Informação: Gestão de Riscos', channel: 'Foco no Concurso', topicTag: 'Gestão de Riscos', durationHint: 'Aula completa' },
  { id: 'vid-seg-4', youtubeId: 'im-sJkT7sag', subjectId: 'seguranca_institucional', title: 'Fundamentos de Gestão de Riscos e NBR ISO 31.000', channel: 'Gestão de Riscos', topicTag: 'ISO 31000', durationHint: 'Aula especial' },

  // Prova Discursiva / Redação FGV
  { id: 'vid-red-1', youtubeId: 'cRSqJhj19xs', subjectId: 'redacao', title: 'Como Argumentar com a Banca FGV na Redação', channel: 'Redação FGV', topicTag: 'Argumentação FGV', durationHint: 'Aula estratégica' },
  { id: 'vid-red-2', youtubeId: 'WuRGmM1RMFM', subjectId: 'redacao', title: 'Modelo Nota Máxima de Redação | Banca FGV', channel: 'Redação para Concursos', topicTag: 'Estrutura Nota 10', durationHint: 'Análise de modelo' },
  { id: 'vid-red-3', youtubeId: 'b-FdNpgGlKQ', subjectId: 'redacao', title: 'Redação e Discursivas para Concursos — Prof. Adriana Figueiredo', channel: 'Prof. Adriana Figueiredo', topicTag: 'Minicurso Discursiva', durationHint: 'Minicurso' },
];
