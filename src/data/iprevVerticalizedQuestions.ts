import { Difficulty, Question } from '../types';
import { IPREV_VERTICALIZED_TOPICS } from './iprevVerticalizedProgram';

type Seed = {
  prompt: string;
  answer: string;
  wrong: [string, string, string, string];
  explanation: string;
  difficulty?: Difficulty;
};

// Questões autorais de treino, elaboradas para cada tópico do Anexo V (cargo 38 — Técnico Previdenciário do IPREV-MA).
// Não são questões oficiais de provas anteriores.
const QUESTION_SEEDS: Record<string, Seed[]> = {
  'iprev-dir-constitution': [
    {
      prompt: 'A Constituição Federal de 1988 assegura remédio constitucional específico para a proteção de direito líquido e certo contra ato de autoridade. Trata-se de:',
      answer: 'mandado de segurança.',
      wrong: ['habeas corpus.', 'habeas data.', 'mandado de injunção.', 'ação popular.'],
      explanation: 'O mandado de segurança (art. 5º, LXIX, CF/88) protege direito líquido e certo não amparado por habeas corpus ou habeas data. O habeas corpus protege a liberdade de locomoção; o habeas data, dados pessoais; o mandado de injunção supre omissão normativa; a ação popular protege o patrimônio público.',
    },
    {
      prompt: 'No art. 6º da Constituição Federal, a previdência social é classificada como:',
      answer: 'direito social.',
      wrong: ['direito político.', 'princípio fundamental da República.', 'garantia de nacionalidade.', 'remédio constitucional.'],
      explanation: 'O art. 6º enumera os direitos sociais, entre eles educação, saúde, trabalho, moradia e previdência social. Direitos políticos tratam do voto e da elegibilidade (arts. 14 a 16), e os princípios fundamentais estão no art. 1º.',
      difficulty: 'facil',
    },
    {
      prompt: 'Sobre a seguridade social prevista no art. 194 da CF/88, assinale a afirmação correta:',
      answer: 'É integrada por saúde, previdência social e assistência social.',
      wrong: [
        'Compreende apenas aposentadorias e pensões custeadas pelo INSS.',
        'É financiada exclusivamente por contribuições dos servidores públicos.',
        'Substitui a previdência social pela assistência social em todo o país.',
        'Depende de filiação prévia para o acesso universal à saúde.',
      ],
      explanation: 'O art. 194 estabelece que a seguridade social compreende um conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade, destinado a assegurar os direitos relativos à saúde, à previdência e à assistência social. O financiamento é conjugado de recursos dos entes federativos e de contribuições sociais.',
      difficulty: 'dificil',
    },
  ],
  'iprev-dir-state': [
    {
      prompt: 'O Instituto de Previdência dos Servidores do Estado do Maranhão (IPREV-MA), criado por lei para executar serviço público previdenciário com personalidade jurídica própria, integra a Administração:',
      answer: 'indireta, na qualidade de autarquia.',
      wrong: ['direta, na qualidade de órgão.', 'direta, na qualidade de secretaria.', 'indireta, na qualidade de empresa pública.', 'indireta, na qualidade de fundação privada.'],
      explanation: 'Entidades criadas por lei para executar serviço público, com personalidade jurídica de direito público, são autarquias e integram a Administração indireta. Órgãos integram a Administração direta e não possuem personalidade jurídica própria.',
    },
    {
      prompt: 'Sobre órgãos e entidades da Administração Pública, é correto afirmar que:',
      answer: 'o órgão é centro de competência sem personalidade jurídica própria, enquanto a entidade possui personalidade jurídica própria.',
      wrong: [
        'tanto o órgão quanto a entidade possuem personalidade jurídica própria.',
        'a entidade é sempre subordinada hierarquicamente ao órgão que a criou.',
        'o órgão possui autonomia financeira e patrimônio próprio.',
        'a personalidade jurídica da entidade depende de registro em cartório de imóveis.',
      ],
      explanation: 'Órgãos são centros de competência despersonalizados; entidades da Administração indireta são pessoas jurídicas criadas por lei com patrimônio e autonomia próprios, vinculadas ao ente federativo.',
      difficulty: 'dificil',
    },
    {
      prompt: 'De acordo com o art. 2º da Constituição Federal, os Poderes Legislativo, Executivo e Judiciário são:',
      answer: 'independentes e harmônicos entre si.',
      wrong: ['subordinados ao Poder Executivo.', 'exercidos exclusivamente pela União.', 'hierarquicamente ligados ao Presidente da República.', 'independentes, porém sem qualquer mecanismo de controle recíproco.'],
      explanation: 'O art. 2º consagra a separação dos Poderes com independência e harmonia, complementada pelo sistema de freios e contrapesos, que permite controles recíprocos dentro dos limites constitucionais.',
      difficulty: 'facil',
    },
  ],
  'iprev-dir-administrative': [
    {
      prompt: 'A atuação da Administração Pública que exige do agente público submissão estrita à lei, sem liberdade de escolha quanto à conveniência, corresponde ao poder:',
      answer: 'vinculado.',
      wrong: ['discricionário.', 'hierárquico.', 'regulamentar.', 'de polícia.'],
      explanation: 'No poder vinculado, a lei define previamente os requisitos e a conduta obrigatória da Administração. No poder discricionário há margem de escolha quanto à conveniência e oportunidade, sempre dentro dos limites legais.',
    },
    {
      prompt: 'Uma autoridade revoga ato administrativo legal por motivo de conveniência e oportunidade, sem que tenha havido ilegalidade. Sobre a revogação, assinale a alternativa correta:',
      answer: 'é privativa da Administração e não produz efeitos retroativos.',
      wrong: [
        'pode ser decretada pelo Judiciário a pedido do interessado.',
        'produz efeitos retroativos, extinguindo também os efeitos já consumados.',
        'só é cabível quando o ato apresenta vício de competência.',
        'depende sempre de prévia autorização legislativa.',
      ],
      explanation: 'A revogação é ato de gestão fundado em conveniência e oportunidade, privativo da Administração, com efeitos ex nunc (não retroativos), e não pode atingir situações já definitivamente consolidadas. A anulação, por sua vez, decorre de ilegalidade e pode ser promovida também pelo Judiciário.',
      difficulty: 'dificil',
    },
    {
      prompt: 'O princípio expresso no art. 37, caput, da CF/88 que veda o favorecimento de pessoas determinadas e exige que a atuação administrativa se volte ao interesse público é o da:',
      answer: 'impessoalidade.',
      wrong: ['eficiência.', 'publicidade.', 'moralidade.', 'legalidade.'],
      explanation: 'A impessoalidade impede que o agente público favoreça ou prejudique pessoas por motivos pessoais, exigindo critérios objetivos e interesse público. Os demais princípios do art. 37 também são obrigatórios, mas têm conteúdo distinto.',
      difficulty: 'facil',
    },
  ],
  'iprev-dir-process': [
    {
      prompt: 'Nos termos do art. 37, § 6º, da CF/88, a responsabilidade civil das pessoas jurídicas de direito público pelos danos causados por seus agentes nessa qualidade é:',
      answer: 'objetiva, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
      wrong: [
        'subjetiva, exigindo prova de culpa da vítima.',
        'objetiva, mas sem possibilidade de qualquer direito de regresso.',
        'subsidiária, dependendo sempre da condenação individual do servidor primeiro.',
        'excludente, quando o serviço for prestado por entidade de direito privado.',
      ],
      explanation: 'A norma constitucional impõe responsabilidade objetiva às pessoas jurídicas de direito público e às de direito privado prestadoras de serviços públicos, bastando dano, conduta estatal e nexo causal, com direito de regresso contra o agente em caso de dolo ou culpa.',
      difficulty: 'dificil',
    },
    {
      prompt: 'A estabilidade do servidor público titular de cargo efetivo, prevista no art. 41 da CF/88, é adquirida após:',
      answer: 'três anos de efetivo exercício, dependendo de avaliação especial de desempenho.',
      wrong: [
        'dois anos de efetivo exercício, independentemente de avaliação.',
        'cinco anos de efetivo exercício e aprovação em curso de formação.',
        'a posse, desde que o cargo seja provido por concurso público.',
        'um ano de estágio probatório, sem necessidade de avaliação.',
      ],
      explanation: 'O art. 41 exige três anos de efetivo exercício, avaliação especial de desempenho por comissão instituída para essa finalidade e demais condições constitucionais para a aquisição da estabilidade.',
    },
    {
      prompt: 'No processo administrativo disciplinar, a garantia constitucional que assegura ao servidor o direito de conhecer as acusações e produzir provas a seu favor é:',
      answer: 'contraditório e ampla defesa.',
      wrong: ['sigilo absoluto dos autos.', 'julgamento exclusivamente pela autoridade acusadora.', 'presunção de culpa até prova em contrário.', 'dispensa de fundamentação da decisão.'],
      explanation: 'O art. 5º, LV, da CF/88 assegura aos litigantes, em processo judicial ou administrativo, o contraditório e a ampla defesa, com os meios e recursos a ela inerentes.',
      difficulty: 'facil',
    },
  ],
  'iprev-dir-improbity': [
    {
      prompt: 'Após as alterações promovidas pela Lei nº 14.230/2021, a configuração de ato de improbidade administrativa na Lei nº 8.429/1992 exige:',
      answer: 'dolo específico, não se admitindo mais improbidade culposa.',
      wrong: [
        'apenas culpa, ainda que não haja intenção de obter vantagem.',
        'dolo ou culpa, conforme a gravidade do prejuízo.',
        'somente prejuízo financeiro comprovado ao erário.',
        'autorização prévia da autoridade competente.',
      ],
      explanation: 'A Lei 14.230/2021 alterou a Lei 8.429/1992 para exigir dolo específico em todos os atos de improbidade, afastando a responsabilização por mera culpa e restringindo o rol do art. 11.',
      difficulty: 'dificil',
    },
    {
      prompt: 'Conforme a Lei nº 6.107/1994, o prazo para o funcionário público civil do Estado do Maranhão tomar posse, contado da publicação do ato de provimento, é de:',
      answer: '30 dias, prorrogável por igual período a pedido do interessado.',
      wrong: [
        '15 dias, improrrogáveis.',
        '60 dias, prorrogáveis por mais 30.',
        '15 dias, prorrogáveis por mais 15 a critério da Administração.',
        '90 dias, sem possibilidade de prorrogação.',
      ],
      explanation: 'A Lei 6.107/1994 estabelece o prazo de 30 dias para posse, prorrogável por igual período mediante requerimento, e o prazo de 15 dias contados da posse para entrar em exercício.',
    },
    {
      prompt: 'O servidor estadual já empossado que não entra em exercício no prazo legal sujeita-se, em regra, a:',
      answer: 'exoneração de ofício.',
      wrong: ['ato de provimento sem efeito.', 'demissão por improbidade administrativa.', 'aposentadoria compulsória.', 'suspensão automática de direitos políticos.'],
      explanation: 'A distinção é clássica na FCC: a não posse no prazo torna o ato de provimento sem efeito; já a posse sem posterior entrada em exercício no prazo acarreta exoneração de ofício.',
      difficulty: 'dificil',
    },
  ],
  'iprev-dir-bidding': [
    {
      prompt: 'São modalidades de licitação previstas no art. 28 da Lei nº 14.133/2021:',
      answer: 'pregão, concorrência, concurso, leilão e diálogo competitivo.',
      wrong: [
        'pregão presencial, tomada de preços, convite, concorrência e leilão.',
        'concorrência, convite, pregão e dispensa.',
        'pregão, concorrência, inexigibilidade e diálogo competitivo.',
        'leilão, concurso, tomada de preços e registro de preços.',
      ],
      explanation: 'A Nova Lei de Licitações reduziu as modalidades a cinco: pregão, concorrência, concurso, leilão e diálogo competitivo. Dispensa e inexigibilidade são formas de contratação direta, e não modalidades.',
    },
    {
      prompt: 'Para a contratação de bens e serviços comuns, cujos padrões de desempenho e qualidade podem ser objetivamente definidos em edital, a modalidade que a Lei 14.133/2021 indica como regra é:',
      answer: 'pregão.',
      wrong: ['concurso.', 'leilão.', 'diálogo competitivo.', 'concorrência pública para obras de grande porte.'],
      explanation: 'O pregão é a modalidade destinada à aquisição de bens e à contratação de serviços comuns, com julgamento por menor preço ou maior desconto e lance em sessão pública.',
      difficulty: 'facil',
    },
    {
      prompt: 'A respeito da fase preparatória prevista na Lei nº 14.133/2021, assinale a alternativa correta:',
      answer: 'A Administração deve planejar a contratação, com estudo técnico preliminar, termo de referência ou projeto básico e pesquisa de preços.',
      wrong: [
        'A pesquisa de preços é dispensada em toda contratação direta.',
        'O estudo técnico preliminar somente é exigido para contratações de valor elevado.',
        'A licitação pode ser iniciada antes da definição do objeto e da estimativa de custo.',
        'O planejamento contratual substitui a fiscalização da execução.',
      ],
      explanation: 'O planejamento é fase essencial da Lei 14.133/2021: envolve documento de formalização de demanda, ETP, TR ou projeto básico, anteprojeto, quando cabível, e estimativa de custo com pesquisa de preços, sem prejuízo da fiscalização posterior.',
      difficulty: 'dificil',
    },
  ],
  'iprev-prev-regimes': [
    {
      prompt: 'O servidor público titular de cargo efetivo do Estado do Maranhão integra, em regra:',
      answer: 'o Regime Próprio de Previdência Social (RPPS), gerido no estado pelo IPREV-MA.',
      wrong: [
        'o Regime Geral de Previdência Social (RGPS), administrado pelo INSS.',
        'obrigatoriamente a previdência complementar fechada.',
        'o sistema de proteção social dos militares estaduais.',
        'um regime facultativo sem contribuição do ente federativo.',
      ],
      explanation: 'O RPPS atende os servidores titulares de cargo efetivo da União, dos estados, do DF e dos municípios. No Maranhão, o IPREV-MA é a unidade gestora desse regime para os servidores civis efetivos.',
    },
    {
      prompt: 'Compare os três componentes da seguridade social. A característica que distingue a assistência social da previdência social é:',
      answer: 'a assistência social é prestada a quem dela necessitar, independentemente de contribuição.',
      wrong: [
        'a assistência social exige filiação e contribuição mensal.',
        'a previdência social tem acesso universal e igualitário sem contribuição.',
        'a assistência social é restrita a servidores titulares de cargo efetivo.',
        'a previdência social não envolve nenhum risco coberto por lei.',
      ],
      explanation: 'A assistência social (art. 203, CF/88) é prestada a quem dela necessitar, independentemente de contribuição; a previdência social organiza-se sob caráter contributivo e de filiação obrigatória (art. 201), e a saúde tem acesso universal e igualitário (art. 196).',
      difficulty: 'dificil',
    },
    {
      prompt: 'A Emenda Constitucional nº 103/2019, ao alterar as regras previdenciárias, tratou expressamente:',
      answer: 'das regras de concessão de benefícios no RPPS e da possibilidade de contribuição extraordinária para equacionar déficit atuarial.',
      wrong: [
        'da extinção do RPPS e migração obrigatória de todos os servidores ao RGPS.',
        'da vedação absoluta de previdência complementar para servidores públicos.',
        'da substituição da contribuição do ente federativo por contribuição exclusiva do servidor.',
        'da criação de benefícios não contributivos dentro do RGPS.',
      ],
      explanation: 'A EC 103/2019 alterou dispositivos constitucionais da previdência social, incluindo regras do RPPS e a autorização de contribuição extraordinária do servidor para equacionar déficit atuarial, observadas as condições legais.',
      difficulty: 'dificil',
    },
  ],
  'iprev-prev-financing': [
    {
      prompt: 'Um RPPS apresenta superávit de caixa no exercício, enquanto a avaliação atuarial demonstra que o valor presente das obrigações futuras supera o patrimônio e as contribuições projetadas. Nesse cenário:',
      answer: 'há equilíbrio financeiro momentâneo, mas déficit atuarial que exige medidas de reequilíbrio.',
      wrong: [
        'há equilíbrio financeiro e atuarial pleno, dispensando qualquer medida.',
        'o superávit de caixa elimina automaticamente as obrigações futuras.',
        'o déficit atuarial só pode ser verificado quando não há caixa disponível.',
        'a avaliação atuarial deve ser substituída pelo saldo bancário do exercício.',
      ],
      explanation: 'Equilíbrio financeiro refere-se ao fluxo de caixa no curto prazo; equilíbrio atuarial compara patrimônio e contribuições futuras com as obrigações projetadas no longo prazo, com base em premissas técnicas.',
      difficulty: 'dificil',
    },
    {
      prompt: 'A Constituição Federal, ao tratar da previdência social no art. 201, determina que o regime seja organizado de forma a preservar:',
      answer: 'o equilíbrio financeiro e atuarial.',
      wrong: ['a gratuidade integral de todos os benefícios.', 'a vinculação automática ao salário mínimo de todo benefício.', 'a exclusão de contribuições do ente federativo.', 'a substituição do regime de repartição por capitalização individual obrigatória.'],
      explanation: 'O art. 201, caput, da CF/88 prevê regime geral de caráter contributivo e filiação obrigatória, observados critérios que preservem o equilíbrio financeiro e atuarial; o art. 40 impõe o mesmo requisito ao RPPS.',
    },
    {
      prompt: 'Entre as premissas consideradas em uma avaliação atuarial de RPPS, incluem-se:',
      answer: 'taxa de juros, mortalidade, rotatividade e crescimento salarial.',
      wrong: ['apenas a quantidade de servidores em atividade no dia da avaliação.', 'somente o saldo de caixa do mês anterior.', 'exclusivamente a inflação do ano corrente.', 'a cotação de ações de uma única empresa pública.'],
      explanation: 'A avaliação atuarial projeta receitas e obrigações de longo prazo com base em premissas demográficas e financeiras, como mortalidade, rotatividade, crescimento salarial, taxa de juros e inflação, entre outras.',
      difficulty: 'dificil',
    },
  ],
  'iprev-prev-ma': [
    {
      prompt: 'No RPPS dos servidores civis efetivos do Estado, os benefícios devem ser analisados conforme:',
      answer: 'as regras do regime Próprio aplicável ao vínculo do servidor.',
      wrong: [
        'exclusivamente da folha de pagamento dos cargos em comissão.',
        'das despesas de saúde dos militares estaduais.',
        'do fundo de maneio de todas as secretarias estaduais.',
        'de bolsas de estudo para dependentes de servidores.',
      ],
      explanation: 'O RPPS civil e o sistema de proteção social dos militares têm regras próprias. Analise o beneficiário conforme o regime do vínculo, sem transferir regras automaticamente.',
    },
    {
      prompt: 'As atribuições do cargo de Técnico Previdenciário (código 38), conforme o Anexo I do Edital Unificado MA 01/2026, consistem em:',
      answer: 'suporte e apoio técnico especializado às atividades previdenciárias de competência da unidade gestora do RPPS.',
      wrong: [
        'fiscalização sanitária de produtos de origem animal.',
        'julgamento em segunda instância de recursos previdenciários.',
        'gestão da folha de pagamento de todos os Poderes do Estado.',
        'defesa judicial dos atos do Poder Executivo estadual.',
      ],
      explanation: 'O Anexo I descreve o cargo 38 como de suporte e apoio técnico especializado às atividades previdenciárias da unidade gestora do RPPS, sem atribuição de julgamento judicial ou de fiscalização sanitária.',
    },
    {
      prompt: 'No que se refere aos militares estaduais do Maranhão, é correto afirmar que:',
      answer: 'possuem sistema de proteção social próprio, com regras específicas, distinto do RPPS dos servidores civis efetivos.',
      wrong: [
        'são segurados pelo mesmo regime dos técnicos civis efetivos, sem exceções.',
        'não contribuem para nenhum sistema de proteção social.',
        'têm seus benefícios fixados integralmente pela Lei 6.107/1994.',
        'são atendidos pelo RGPS com dispensa de contribuição.',
      ],
      explanation: 'O edital menciona expressamente o sistema de proteção social dos militares estaduais como regime próprio, com regras específicas, que não se confunde com o RPPS civil gerido pelo IPREV-MA.',
      difficulty: 'dificil',
    },
  ],
  'iprev-afo-planning': [
    {
      prompt: 'O instrumento de planejamento orçamentário que estabelece diretrizes, objetivos e metas da Administração Pública para um período de quatro anos é:',
      answer: 'Plano Plurianual (PPA).',
      wrong: ['Lei de Diretrizes Orçamentárias (LDO).', 'Lei Orçamentária Anual (LOA).', 'Relatório Resumido da Execução Orçamentária (RREO).', 'Plano de Contas do Tesouro.'],
      explanation: 'O PPA (art. 165, § 1º, CF/88) abrange quatro anos e define diretrizes, objetivos e metas para despesas de capital e programas de duração continuada. A LDO orienta um exercício e a LOA estima receita e fixa despesa do ano; o horizonte quadrienal, que atravessa mandatos, é a marca do PPA.',
      difficulty: 'facil',
    },
    {
      prompt: 'A lei que estima as receitas e fixa as despesas do ente federativo para um determinado exercício financeiro é a:',
      answer: 'Lei Orçamentária Anual (LOA).',
      wrong: ['LDO.', 'PPA.', 'LRF.', 'Lei nº 4.320/1964.'],
      explanation: 'A LOA autoriza a execução orçamentária do exercício, estimando receitas e fixando despesas. A LDO orienta sua elaboração e o PPA define as diretrizes plurianuais.',
    },
    {
      prompt: 'Sobre a Lei de Diretrizes Orçamentárias (LDO), assinale a alternativa correta:',
      answer: 'compreende as metas e prioridades da Administração Pública e orienta a elaboração da LOA.',
      wrong: [
        'substitui a LOA nos anos em que o Executivo não envia o projeto de orçamento.',
        'fixa as dotações orçamentárias detalhadas de cada órgão para o exercício.',
        'produz efeitos exclusivamente sobre o mandato presidencial de quatro anos.',
        'dispensa a publicação de metas fiscais.',
      ],
      explanation: 'Nos termos do art. 165, § 2º, da CF/88, a LDO compreende metas e prioridades, inclui despesas de capital para o exercício subsequente, orienta a LOA e dispõe sobre alterações na legislação tributária e política de pessoal.',
      difficulty: 'dificil',
    },
  ],
  'iprev-afo-execution': [
    {
      prompt: 'Na execução orçamentária da despesa pública, a fase em que se verifica a entrega do bem ou a efetiva prestação do serviço, conferindo a documentação correspondente, é:',
      answer: 'liquidação.',
      wrong: ['empenho.', 'pagamento.', 'lançamento.', 'fixação.'],
      explanation: 'A despesa percorre empenho (reserva da dotação e criação da obrigação), liquidação (conferência da entrega ou prestação) e pagamento (entrega do recurso ao credor).',
      difficulty: 'facil',
    },
    {
      prompt: 'De acordo com a Lei nº 4.320/1964, as despesas empenhadas e não pagas até o fim do exercício financeiro são classificadas como:',
      answer: 'restos a pagar, processados ou não processados conforme tenham sido ou não liquidadas.',
      wrong: [
        'créditos extraordinários automáticos do exercício seguinte.',
        'receitas de capital a recolher.',
        'suprimento de fundos obrigatório.',
        'dotações suplementares extintas.',
      ],
      explanation: 'Restos a pagar são despesas legalmente empenhadas e não pagas no exercício; são processados quando já liquidados e não processados quando ainda pendentes de liquidação.',
      difficulty: 'dificil',
    },
    {
      prompt: 'A Administração precisa reforçar dotação orçamentária já existente, mas insuficiente para cobrir despesa prevista. O instrumento adequado é o crédito:',
      answer: 'suplementar.',
      wrong: ['especial.', 'extraordinário.', 'fixo.', 'de diferimento.'],
      explanation: 'Crédito suplementar reforça dotação existente; o especial cria dotação para despesa não prevista com fonte de recurso própria; o extraordinário atende despesa imprevista e urgente sem recurso próprio, dependendo de decreto e de crédito especial para sua abertura.',
      difficulty: 'dificil',
    },
  ],
  'iprev-afo-controls': [
    {
      prompt: 'A Lei Complementar nº 101/2000 (LRF) estabelece limites para a despesa total com pessoal em relação à:',
      answer: 'Receita Corrente Líquida (RCL).',
      wrong: ['Receita de Capital.', 'Patrimônio Líquido.', 'Valor Total da Dívida Mobiliária.', 'Fundo de Participação dos Municípios exclusivamente.'],
      explanation: 'A LRF utiliza a Receita Corrente Líquida como base de cálculo dos limites de despesa com pessoal e de endividamento dos entes federativos. A RCL é a base porque mede a receita efetivamente disponível do ente, já deduzidas as transferências constitucionais; receita de capital e patrimônio não servem de parâmetro.',
      difficulty: 'facil',
    },
    {
      prompt: 'Ao conceder renúncia de receita, o ente federativo deve, nos termos da LRF:',
      answer: 'estimar o impacto orçamentário-financeiro e demonstrar a compatibilidade com as metas fiscais, salvo hipóteses legais específicas.',
      wrong: [
        'dispensar qualquer estimativa, por tratar-se de decisão política exclusiva.',
        'compensar a renúncia exclusivamente com aumento de alíquotas de tributos estaduais.',
        'registrar a renúncia somente no relatório de gestão fiscal do ano seguinte.',
        'obter autorização prévia do Tribunal de Contas para cada renúncia.',
      ],
      explanation: 'A LRF condiciona a renúncia de receita à estimativa de impacto e à demonstração de que a renúncia foi considerada na estimativa de receita da LOA e não afetará as metas fiscais, ou à adoção de medidas de compensação, ressalvadas as hipóteses do art. 14.',
      difficulty: 'dificil',
    },
    {
      prompt: 'Sobre a distinção entre LRF e Lei nº 4.320/1964, é correto afirmar que:',
      answer: 'a LRF disciplina responsabilidade fiscal, limites e metas, enquanto a Lei 4.320 organiza regras financeiras, estágios da despesa e contabilidade pública.',
      wrong: [
        'a Lei 4.320 substituiu a LRF na fixação dos limites de pessoal.',
        'a LRF é a única norma a definir o regime orçamentário de receitas e despesas.',
        'ambas tratam exclusivamente de licitações e contratos administrativos.',
        'a Lei 4.320 não se aplica aos estados e municípios.',
      ],
      explanation: 'A Lei 4.320/1964 é a norma geral de direito financeiro e contabilidade pública; a LC 101/2000 acrescenta regras de responsabilidade na gestão fiscal, transparência, limites e sanções.',
      difficulty: 'dificil',
    },
  ],
  'iprev-fin-financial': [
    {
      prompt: 'Uma receita foi prevista no orçamento de janeiro, mas só foi arrecadada em março. Sob a perspectiva do fluxo de caixa, quando há efetiva entrada de recurso disponível?',
      answer: 'em março, quando ocorrer a arrecadação.',
      wrong: ['em janeiro, por constar da previsão orçamentária.', 'na data de publicação da LOA.', 'somente no encerramento do exercício.', 'na data do empenho da despesa correspondente.'],
      explanation: 'Previsão orçamentária não equivale a disponibilidade financeira: o fluxo de caixa registra entradas e saídas no momento da arrecadação e do pagamento.',
    },
    {
      prompt: 'A capacidade de uma unidade gestora honrar seus compromissos de pagamento no vencimento, com os recursos disponíveis, denomina-se:',
      answer: 'liquidez.',
      wrong: ['solvência de longo prazo.', 'depreciação.', 'capitalização.', 'superávit orçamentário.'],
      explanation: 'Liquidez é a capacidade de converter recursos em pagamento no curto prazo; não se confunde com resultado orçamentário ou com a posição patrimonial de longo prazo.',
      difficulty: 'facil',
    },
    {
      prompt: 'O planejamento financeiro de uma unidade gestora que projeta entradas e saídas mês a mês para antecipar eventual insuficiência de caixa utiliza principalmente:',
      answer: 'o fluxo de caixa projetado.',
      wrong: ['o balanço patrimonial do exercício anterior isoladamente.', 'a taxa de depreciação dos bens imóveis.', 'o extrato de uma única conta bancária sem projeção.', 'a relação de cargos comissionados da unidade.'],
      explanation: 'O fluxo de caixa projetado organiza entradas, saídas e saldos ao longo do tempo, permitindo identificar antecipadamente períodos de necessidade de caixa.',
      difficulty: 'dificil',
    },
  ],
  'iprev-fin-statements': [
    {
      prompt: 'Uma unidade adquiriu material de consumo que ainda permanece em estoque, sem ter sido utilizado no serviço. Contabilmente, esse bem é reconhecido inicialmente como:',
      answer: 'ativo, até que ocorra o consumo ou a entrega ao serviço.',
      wrong: ['despesa imediata, qualquer que seja a destinação.', 'receita de capital.', 'passivo exigível.', 'resultado negativo do exercício.'],
      explanation: 'O material em estoque representa recurso controlado (ativo); o custo ou a despesa é reconhecido quando o bem é consumido ou aplicado na atividade, conforme o regime de competência.',
      difficulty: 'dificil',
    },
    {
      prompt: 'O pagamento de uma dívida contraída em exercício anterior, sem juros ou atualização, produz o seguinte efeito imediato:',
      answer: 'reduz caixa (ativo) e reduz passivo, sem configurar despesa no exercício.',
      wrong: ['aumenta a despesa e reduz o patrimônio líquido no exercício.', 'aumenta a receita e o ativo.', 'não altera o balanço patrimonial.', 'gera custo de produção a ser apropriado.'],
      explanation: 'A quitação de passivo preexistente troca ativo por passivo, sem afetar o resultado do período: a despesa foi reconhecida quando da constituição da obrigação, sob regime de competência.',
      difficulty: 'dificil',
    },
    {
      prompt: 'A diferença entre receitas e despesas (incluídos os custos) apurada em determinado período corresponde ao:',
      answer: 'resultado do período, que pode ser superávit ou déficit.',
      wrong: ['patrimônio líquido acumulado desde a criação da entidade.', 'saldo de caixa no último dia do mês.', 'valor total do ativo imobilizado.', 'montante das dotações suplementares.'],
      explanation: 'O resultado é o fluxo de receitas, custos e despesas de um período; o patrimônio líquido é o saldo acumulado de posição em determinada data. Não confunda fluxo com posição: caixa é dinheiro disponível, patrimônio líquido é o acumulado histórico e dotação é autorização orçamentária — nenhum deles mede o desempenho do período.',
      difficulty: 'facil',
    },
  ],
  'iprev-fin-assets': [
    {
      prompt: 'De acordo com a equação patrimonial básica, o patrimônio líquido de uma entidade corresponde a:',
      answer: 'ativo menos passivo.',
      wrong: ['ativo mais passivo.', 'passivo menos ativo.', 'receitas menos despesas de caixa.', 'apenas o saldo disponível em conta bancária.'],
      explanation: 'O ativo reúne bens e direitos controlados; o passivo reúne obrigações; a diferença entre eles constitui o patrimônio líquido (ou patrimônio público, no setor governamental).',
      difficulty: 'facil',
    },
    {
      prompt: 'Qual demonstração financeira apresenta a posição dos bens, direitos e obrigações da entidade em uma data específica?',
      answer: 'Balanço Patrimonial.',
      wrong: ['Demonstração dos Fluxos de Caixa.', 'Demonstração do Resultado do Período.', 'Relatório de Gestão Fiscal.', 'Mapa de Restos a Pagar.'],
      explanation: 'O Balanço Patrimonial é uma demonstração estática, elaborada em determinada data; o resultado e o fluxo de caixa demonstram movimentos ao longo de um período.',
    },
    {
      prompt: 'A análise conjunta do Balanço Patrimonial e da Demonstração dos Fluxos de Caixa é necessária porque:',
      answer: 'regime de competência e movimento efetivo de caixa podem divergir no reconhecimento de receitas e despesas.',
      wrong: [
        'o balanço não registra obrigações de longo prazo.',
        'o fluxo de caixa substitui integralmente a contabilidade patrimonial.',
        'as duas demonstrações são sempre idênticas e redundantes.',
        'a Demonstração dos Fluxos de Caixa só existe no setor privado.',
      ],
      explanation: 'Sob regime de competência, fatos são reconhecidos quando ocorrem, independentemente do pagamento; por isso uma entidade pode apresentar resultado superavitário e, ao mesmo tempo, insuficiência de caixa.',
      difficulty: 'dificil',
    },
  ],
  'iprev-gp-selection': [
    {
      prompt: 'O processo de atrair candidatos internos ou externos interessados em integrar a organização denomina-se:',
      answer: 'recrutamento.',
      wrong: ['seleção.', 'treinamento.', 'avaliação de desempenho.', 'desenvolvimento de carreira.'],
      explanation: 'Recrutamento é a fase de atração; seleção é a escolha, segundo critérios previamente definidos, do candidato mais adequado à vaga. A sequência ajuda a memorizar: primeiro recruta-se (atrai-se o universo de candidatos), depois seleciona-se (escolhe-se entre eles); treinamento e avaliação vêm após o ingresso.',
      difficulty: 'facil',
    },
    {
      prompt: 'Um servidor recém-admitido participa de curso prático sobre o procedimento de concessão de benefícios do RPPS, necessário ao desempenho imediato de suas atribuições. Essa ação caracteriza:',
      answer: 'treinamento.',
      wrong: ['desenvolvimento para futura progressão de carreira.', 'seleção por competências.', 'recrutamento interno.', 'avaliação de descriptivo de cargos.'],
      explanation: 'Treinamento volta-se a habilidades específicas do cargo atual; desenvolvimento amplia competências para desafios futuros e trajetória profissional. O critério é o horizonte: necessidade imediata do cargo atual é treinamento; preparo para funções futuras e progressão é desenvolvimento.',
    },
    {
      prompt: 'Para que a avaliação de desempenho cumpra sua função na gestão de pessoas, ela deve:',
      answer: 'utilizar critérios previamente definidos, metas claras e feedback construtivo, com tratamento isonômico.',
      wrong: [
        'basear-se exclusivamente na impressão pessoal do gestor.',
        'ser aplicada somente como instrumento de punição.',
        'dispensar registro e fundamentação das conclusões.',
        'considerar apenas o tempo de serviço, independentemente dos resultados.',
      ],
      explanation: 'A avaliação de desempenho deve ser transparente, fundamentada em critérios e metas previamente comunicados, servindo ao feedback, ao desenvolvimento e a decisões administrativas justas.',
      difficulty: 'dificil',
    },
  ],
  'iprev-gp-motivation': [
    {
      prompt: 'Sobre motivação no ambiente de trabalho, assinale a alternativa que melhor expressa o conteúdo exigido pelo edital:',
      answer: 'Envolve fatores internos e externos, como reconhecimento, sentido do trabalho, autonomia, condições adequadas e relacionamento respeitoso.',
      wrong: [
        'Depende exclusivamente do valor da remuneração.',
        'É um traço de personalidade imutável do servidor.',
        'Não guarda relação com a qualidade de vida no trabalho.',
        'Dispensa metas e comunicação clara por parte da gestão.',
      ],
      explanation: 'A motivação é mobilizada por fatores intrínsecos e extrínsecos e se relaciona com reconhecimento, autonomia, condições de trabalho, metas claras e respeito, não se reduzindo a incentivo financeiro.',
      difficulty: 'dificil',
    },
    {
      prompt: 'Na comunicação interpessoal, o retorno dado pelo receptor ao emitente, permitindo confirmar a compreensão da mensagem e ajustar condutas, é:',
      answer: 'feedback.',
      wrong: ['ruído.', 'ruína organizacional.', 'hierarquia.', 'recrutamento.'],
      explanation: 'Feedback é o retorno estruturado sobre a mensagem, conduta ou resultado; ruído é qualquer fator que interfere na transmissão ou interpretação. Feedback não é sinônimo de elogio nem de crítica: é informação de retorno que fecha o ciclo da comunicação e permite corrigir rota.',
      difficulty: 'facil',
    },
    {
      prompt: 'Uma equipe alinha prioridades em reuniões breves, registra dúvidas e compartilha critérios de análise para evitar decisões divergentes. Essa prática favorece principalmente:',
      answer: 'o trabalho em equipe e a comunicação interpessoal com metas compartilhadas.',
      wrong: [
        'a substituição integral da responsabilidade individual pela coletiva.',
        'a eliminação de qualquer necessidade de registro documental.',
        'a hierarquização rígida sem participação dos integrantes.',
        'a redução da qualidade de vida por excesso de reuniões, sempre.',
      ],
      explanation: 'Metas transparentes, critérios comuns e canais de comunicação favorecem a coordenação e a qualidade do trabalho coletivo, sem afastar a responsabilidade de cada agente.',
    },
  ],
  'iprev-gp-work': [
    {
      prompt: 'Conforme o edital do IPREV-MA, a prevenção do assédio moral e sexual no ambiente de trabalho exige:',
      answer: 'respeito à dignidade, canais adequados de comunicação e apuração imparcial, com responsabilização de condutas abusivas.',
      wrong: [
        'tolerância a brincadeiras constrangedoras quando não há dolo declarado.',
        'submissão do servidor à hierarquia mesmo diante de constrangimento reiterado.',
        'tratamento sigiloso que impede qualquer apuração institucional.',
        'restrição da proteção apenas a servidores com estabilidade.',
      ],
      explanation: 'A hierarquia ou o caráter alegadamente jocoso não legitimam constrangimento repetido ou abuso de poder; a organização deve prevenir, acolher, apurar com imparcialidade e responsabilizar.',
      difficulty: 'dificil',
    },
    {
      prompt: 'Sobre jornada de trabalho, férias e licenças, é correto afirmar que:',
      answer: 'têm naturezas e requisitos próprios, devendo ser observados o regime aplicável e o controle de frequência.',
      wrong: [
        'férias e licenças são sinônimos em qualquer regime jurídico.',
        'a jornada diária equivale sempre à carga horária semanal.',
        'ausência injustificada não produz consequência funcional.',
        'o controle de frequência é dispensado para cargos de nível médio.',
      ],
      explanation: 'Jornada é o período diário de trabalho; carga horária é o total semanal. Férias e licenças possuem fundamentos e requisitos distintos, e o controle de frequência registra comparecimentos e ausências.',
    },
    {
      prompt: 'Na gestão de saúde e segurança no trabalho, medidas como adequação do ambiente, fornecimento de equipamentos de proteção e treinamento de servidores destinam-se a:',
      answer: 'prevenir riscos e acidentes e proteger a integridade física e psicossocial dos trabalhadores.',
      wrong: [
        'substituir integralmente os exames admissionais e periódicos.',
        'transferir ao servidor a responsabilidade por acidentes decorrentes de falhas estruturais.',
        'reduzir a obrigatoriedade de registro de ocorrências.',
        'dispensar a prevenção do assédio no ambiente de trabalho.',
      ],
      explanation: 'A saúde e segurança no trabalho compreendem prevenção de riscos, equipamentos, treinamento, registro de acidentes e adequação do ambiente, em conjunto com a proteção contra condutas abusivas.',
      difficulty: 'facil',
    },
  ],
  'iprev-gp-ethics': [
    {
      prompt: 'Um servidor recebe pressão para liberar um benefício sem os documentos exigidos. Qual é a conduta correta?',
      answer: 'Aplicar os requisitos técnicos, registrar o fato e procurar orientação pelos canais institucionais.',
      wrong: [
        'Liberar o benefício para encerrar a pressão rapidamente.',
        'Compartilhar a situação com colegas sem registro.',
        'Ignorar os documentos porque a pressão é hierarquia.',
        'Encaminhar dados do beneficiário para redes sociais.',
      ],
      explanation: 'A pressão hiérarchica não elimina os requisitos legais nem autoriza favorecimento. A conduta ética usa critérios técnicos, documentação e canais oficiais.',
    },
    {
      prompt: 'Sobre confidencialidade de informações de benefitários, é correto afirmar que:',
      answer: 'As informações devem ser protegidas e acessadas somente por quem tem autorização e necessidade de uso.',
      wrong: [
        'Podem ser divulgadas se o beneficiário não se opuser.',
        'Podem ser compartilhadas em grupos pessoais de mensagem.',
        'Não precisam de proteção quando estão em planilha.',
        'Podem ser usadas para qualquer finalidade futura.',
      ],
      explanation: 'Confidencialidade exige controle de acesso, finalidade determinada e proteção das informações, inclusive em ambientes digitais. Ausência de oposição do beneficiário não autoriza divulgação: dado previdenciário é protegido por sigilo e pela LGPD, e planilha ou grupo de mensagens não é ambiente seguro de compartilhamento.',
      difficulty: 'facil',
    },
    {
      prompt: 'Quando há relato de assédio ou conduta abusiva no trabalho, a organização deve:',
      answer: 'Receber o relato, preservar a imparcialidade e aplicar os procedimentos de apuração e proteção.',
      wrong: [
        'Exigir que a pessoa sofra em silêncio para manter a hierarquia.',
        'Divulgar o caso para toda a equipe.',
        'Ignorar relatos sem provas imediatas.',
        'Tratar qualquer discordância técnica como assédio.',
      ],
      explanation: 'O canal institucional deve acolher o relato com escuta, imparcialidade e proteção, distinguindo condutas abusivas de discordância profissional legítima.',
      difficulty: 'dificil',
    },
  ],
};

const questions: Question[] = [];
for (const [topicIndex, topic] of IPREV_VERTICALIZED_TOPICS.entries()) {
  const seeds = QUESTION_SEEDS[topic.id] ?? [];
  seeds.forEach((seed, version) => {
    const correctIndex = (topicIndex + version * 2) % 5;
    const options = [...seed.wrong];
    options.splice(correctIndex, 0, seed.answer);
    questions.push({
      id: `IPREV-VERT-${topic.id}-${version + 1}`,
      subjectId: topic.subjectId,
      topicId: topic.id,
      topicTitle: topic.title,
      difficulty: seed.difficulty ?? 'medio',
      source: 'curada',
      banca: 'Treino autoral — Edital IPREV-MA 01/2026 (FCC)',
      statement: seed.prompt,
      options,
      correctIndex,
      explanation: seed.explanation,
      examInfo: {
        banca: 'FCC',
        orgao: 'IPREV-MA',
        ano: 2027,
        cargo: 'Técnico Previdenciário (cód. 38)',
        contestId: 'iprev-ma-2026',
      },
    });
  });
}

export const IPREV_VERTICALIZED_QUESTIONS = questions;
