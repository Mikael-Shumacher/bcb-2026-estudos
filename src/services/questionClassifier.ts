import type { SubjectId, TopicProgress } from '../types';

/**
 * Serviço de caracterização automática de questões.
 * Analisa o enunciado (e explicação) de uma questão e sugere a disciplina e o tópico
 * mais prováveis com base em palavras-chave por disciplina do edital ativo.
 *
 * Use para: (a) classificar questões importadas que vieram sem topicId;
 * (b) sugerir caracterização para o usuário revisar.
 */

export interface ClassificationSuggestion {
  subjectId: SubjectId;
  subjectName: string;
  topicId: string;
  topicTitle: string;
  confidence: number; // 0..1
  matchedKeywords: string[];
}

/**
 * Mapa de palavras-chave por disciplina/tópico para o edital do BCB (FGV).
 * Estenda para outros editais conforme necessário.
 */
const KEYWORDS_BY_SUBJECT: Record<SubjectId, { terms: string[]; weight: number }> = {
  portugues: {
    terms: [
      'língua portuguesa', 'português', 'ortografia', 'acentuação', 'cras', 'regência',
      'concordância', 'verbo', 'substantivo', 'adjetivo', 'advérbio', 'pronome', 'preposição',
      'conjunção', 'interjeição', 'morfossintaxe', 'sintaxe', 'periodização', 'pontuação',
      'interpretação de texto', 'gênero textual', 'coesão', 'coerência', 'reescrita',
      'significação', 'formalidade', 'leituras', 'texto dissertativo', 'artigo', 'notícia',
    ],
    weight: 1.0,
  },
  rlm: {
    terms: [
      'raciocínio lógico', 'lógica', 'proposição', 'tabela-verdade', 'conectivo', 'negacão',
      'argumentação', 'premissa', 'conclusão', 'silogismo', 'combinatória', 'probabilidade',
      'conjunto', 'estatística', 'média', 'mediana', 'moda', 'variância', 'desvio padrão',
      'matemática financeira', 'juros', 'desconto', 'amortização', 'SAC', 'Price', 'SAM',
      'VPL', 'TIR', 'fluxo de caixa', 'sequência', 'progressão', 'orientação espacial',
    ],
    weight: 1.0,
  },
  tecnologia: {
    terms: [
      'tecnologia', 'banco de dados', 'SQL', 'NoSQL', 'tabela', 'registro', 'campo', 'atributo',
      'chave primária', 'chave estrangeira', 'normalização', 'SGBD', 'segurança da informação',
      'LGPD', 'dados pessoais', 'privacidade', 'criptografia', 'firewall', 'antivírus',
      'malware', 'ransomware', 'phishing', 'autenticação', 'autorização', 'backup',
      'inteligência artificial', 'IA', 'machine learning', 'LLM', 'prompt', 'rede de computadores',
    ],
    weight: 1.0,
  },
  cidadania: {
    terms: [
      'cidadania', 'constituição', 'CF/88', 'direitos humanos', 'estatuto da cidade',
      'política pública', 'gestão pública', 'transparência', 'acesso à informação', 'LAI',
      'lei de acesso à informação', 'controle social', 'ombudsman', 'conselho',
    ],
    weight: 1.0,
  },
  direito: {
    terms: [
      'direito', 'lei', 'artigo', 'inciso', 'alínea', 'jurisprudência', 'súmula',
      'tribunal', 'juiz', 'processo', 'ação', 'recurso', 'apelação', 'agravo',
      'mandado de segurança', 'habeas corpus', 'ação civil pública', 'ação direta de inconstitucionalidade',
      'ADI', 'ADPF', 'ARG', 'RE', 'REsp', 'ARE', 'STF', 'STJ', 'TST', 'TSE', 'Tribunal de Contas',
    ],
    weight: 1.0,
  },
  gestao_publica: {
    terms: [
      'gestão pública', 'administração pública', 'planejamento', 'orçamento público',
      'lei de responsabilidade fiscal', 'LRF', 'LICITAÇÃO', 'dispensa', 'inexigibilidade',
      'pregão', 'concorrência', 'tomada de preços', 'contrato administrativo', 'convênio',
      'convocação', 'servidor público', 'estatuto do servidor', 'CEAM', 'regime jurídico único',
    ],
    weight: 1.0,
  },
  gestao_pessoas: {
    terms: [
      'gestão de pessoas', 'recursos humanos', 'RH', 'servidor', 'funcional público',
      'remuneração', 'vencimento', 'subsídio', 'gratificação', 'benefício', 'aposentadoria',
      'pensão', 'licença', 'férias', 'falta', 'abençoado', 'avaliação de desempenho',
      'capacitação', 'treinamento', 'curso', 'jornada de trabalho', 'horário',
    ],
    weight: 1.0,
  },
  logistica_patrimonial: {
    terms: [
      'logística', 'patrimônio', 'bem móvel', 'bem imóvel', 'estoque', 'almoxarifado',
      'aquisição', 'licitação', 'contrato', 'fornecimento', 'distribuição', 'armazenamento',
      'inventário', 'tombamento', 'depreciação', 'baixa', 'desapropriação', 'doação',
      'empréstimo', 'doação de bens', 'suprimento de fundos', 'material permanente',
    ],
    weight: 1.0,
  },
  orcamentaria_financeira: {
    terms: [
      'orçamento', 'financeiro', 'despesa', 'receita', 'investimento', 'custeio',
      'lei de diretrizes orçamentárias', 'LDO', 'lei orçamentária anual', 'LOA',
      'plano plurianual', 'PPA', 'empenho', 'liquidação', 'pagamento', 'déficit',
      'superávit', 'dívida pública', 'financiamento', 'crédito', 'financiamento externo',
    ],
    weight: 1.0,
  },
  seguranca_institucional: {
    terms: [
      'segurança institucional', 'segurança pública', 'segurança privada', 'vigilância',
      'monitoramento', 'controle de acesso', 'porteiro', 'segurança do trabalho',
      'NR', 'norma regulamentadora', 'EPI', 'CIPA', 'acidente de trabalho',
      'DOE', 'DOU', 'diário oficial',
    ],
    weight: 1.0,
  },
  previdenciario: {
    terms: [
      'previdência', 'previdenciário', 'aposentadoria', 'pensão por morte',
      'auxílio doença', 'salário maternidade', 'benefício previdenciário',
      'INSS', 'RGPS', 'RPPS', 'regime próprio', 'regime geral', 'contribuição',
      'salário de contribuição', 'tempo de contribuição', 'idade mínima',
      'regra de transição', 'pedágio',
    ],
    weight: 1.0,
  },
  historia_geo_ma: {
    terms: [
      'história', 'geografia', 'Maranhão', 'MA', 'Brasil', 'colonial', 'império',
      'república', 'getúlio vargas', 'constituição de 1988', 'discover', 'descobrimento',
      'capitania', 'senhorio de engenho', 'mineração', 'ciclo da cana', 'ciclo do ouro',
      'inconfidência', 'revolta', 'guerra', 'povos indígenas', 'escravidão',
      'abolição', 'republica velha', 'era vargas', 'ditadura militar',
    ],
    weight: 1.0,
  },
  conhecimentos_bancarios: {
    terms: [
      'banco central', 'BCB', 'banco', 'financeiro', 'moeda', 'crédito', 'inflação',
      'taxa de juros', 'SELIC', 'política monetária', 'política cambial', 'reserva compulsória',
      'open market', 'titulos públicos', 'dívida pública', 'sistema financeiro nacional',
      'SFN', 'BACEN', 'CMN', ' Banco do Brasil', 'CAIXA', 'BNDES', 'fintech',
    ],
    weight: 1.0,
  },
  penal_processual: {
    terms: [
      'penal', 'processual', 'crime', 'delito', 'contraordenação', 'infração',
      'prisão', 'cautelar', 'processo penal', 'inquérito', 'ação penal', 'denúncia',
      'queixa', 'julgamento', 'recurso', 'habeas corpus', 'mandado de segurança',
      'execução penal', 'regime fechado', 'semiaberto', 'aberto', 'livramento condicional',
      'progressão de regime', 'temporária', 'preventiva',
    ],
    weight: 1.0,
  },
  controle_externo: {
    terms: [
      'controle externo', 'TCE', 'Tribunal de Contas', 'auditoria', 'fiscalização',
      'controle', 'CGU', 'Controladoria', 'contratacao', 'licitacao', 'prestacao de contas',
      'convenio', 'transferencia voluntaria', 'convênio', 'repasse', 'convênio',
      'lei de responsabilidade fiscal', 'LRF', 'lei de diretrizes orçamentárias',
    ],
    weight: 1.0,
  },
  legislacao_transito: {
    terms: [
      'trânsito', 'transito', 'CTB', 'código de trânsito', 'CNH', 'habilitação',
      'veículo', 'automóvel', 'motocicleta', 'infração', 'multa', 'pontuação',
      'suspensão', 'cassação', 'alcoolteste', 'bafômetro', 'limite de velocidade',
      'faixa de pedestre', 'sinalização', 'faixa', 'faixa exclusiva',
    ],
    weight: 1.0,
  },
  ibge_tecnicos: {
    terms: [
      'IBGE', 'censo', 'pesquisa', 'amostragem', 'questionário', 'coleta', 'recenseador',
      'agente de pesquisas', 'APM', 'estatística', 'indicador', 'densidade demográfica',
      'população', 'domicílio', 'renda', 'trabalho', 'educação',
    ],
    weight: 1.0,
  },
  geografia_geral: {
    terms: [
      'geografia', 'clima', 'relevo', 'hidrografia', 'vegetação', 'solo', 'bioma',
      'continente', 'país', 'estado', 'município', 'região', 'latitude', 'longitude',
      'fuso horário', 'mapa', 'cartografia', 'escala', 'projeção',
    ],
    weight: 1.0,
  },
  fisica: {
    terms: [
      'física', 'fisica', 'mecânica', 'cinemática', 'dinâmica', 'gravidade', 'força',
      'massa', 'velocidade', 'aceleração', 'energia', 'trabalho', 'potência',
      'eletricidade', 'magnetismo', 'ondas', 'som', 'luz', 'óptica', 'termologia',
      'calor', 'temperatura', 'termodinâmica',
    ],
    weight: 1.0,
  },
  quimica: {
    terms: [
      'química', 'quimica', 'átomo', 'molécula', 'elemento', 'composto', 'reação química',
      'ligação química', 'ligação iônica', 'ligação covalente', 'ligação metálica',
      'tabela periódica', 'ácido', 'base', 'sal', 'pH', 'solução', 'solução aquosa',
      'estóquiometria', 'mol', 'massa molar', 'oxidação', 'redução',
    ],
    weight: 1.0,
  },
  biologia: {
    terms: [
      'biologia', 'célula', 'tecido', 'órgão', 'sistema', 'organismo', 'ser vivo',
      'reprodução', 'genética', 'DNA', 'RNA', 'gene', 'cromossomo', 'evolução',
      'ecossistema', 'cadeia alimentar', 'fotossíntese', 'respiração', 'digestão',
      'circulação', 'excreção', 'imunidade', 'doença', 'vírus', 'bactéria',
    ],
    weight: 1.0,
  },
  humanas_filosofia: {
    terms: [
      'filosofia', 'filosofico', 'ético', 'ética', 'moral', 'virtude', 'justiça',
      'liberdade', 'igualdade', 'democracia', 'estado', 'sociedade', 'cidadania',
      'direito natural', 'contrato social', 'ilhéus', 'iluminismo', 'renascimento',
      'século', 'moderna', 'contemporânea', 'antiga', 'medieval',
    ],
    weight: 1.0,
  },
  ingles: {
    terms: [
      'inglês', 'ingles', 'english', 'language', 'grammar', 'verb', 'noun',
      'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'tense',
      'present', 'past', 'future', 'conditional', 'passive voice', 'reported speech',
      'phrasal verb', 'idiom', 'vocabulary', 'reading', 'comprehension', 'translation',
    ],
    weight: 1.0,
  },
  matematica_ita: {
    terms: [
      'matemática', 'matematica', 'função', 'funcao', 'equação', 'equacao', 'inequação',
      'função do segundo grau', 'polinômio', 'aritmética', 'geometria', 'triângulo',
      'círculo', 'área', 'volume', 'perímetro', 'teorema de pitágoras', 'seno',
      'cosseno', 'tangente', 'trigonometria', 'vetor', 'matriz', 'determinante',
      'sistema linear', 'derivada', 'integral', 'limite', 'continuidade',
    ],
    weight: 1.0,
  },
  oab_etica: {
    terms: [
      'OAB', 'estatuto da advocacia', 'ética', 'deontologia', 'advogado',
      'honorários', 'sucumbência', 'procuração', 'patrocínio', 'representação',
      'incompatibilidade', 'impedimento', 'suspeição', 'publicidade', 'captação',
      'clientela', 'concorrência desleal',
    ],
    weight: 1.0,
  },
  oab_privado: {
    terms: [
      'direito privado', 'direito civil', 'contrato', 'obrigação', 'responsabilidade civil',
      'dano', 'dano moral', 'dano material', 'posse', 'propriedade', 'direito real',
      'usucapião', 'herança', 'sucessão', 'testamento', 'inventário', 'partilha',
      'doação', 'locação', 'compra e venda', 'permuta',
    ],
    weight: 1.0,
  },
  oab_trabalho_trib: {
    terms: [
      'direito do trabalho', 'direito processual do trabalho', 'CLT', 'contrato de trabalho',
      'empregado', 'empregador', 'salário', 'jornada', 'férias', 'décimo terceiro',
      'rescisão', 'demissão', 'justa causa', 'aviso prévio', 'multa do FGTS',
      'horas extras', 'adicional noturno', 'adicional de periculosidade',
      'insalubridade', 'seguro desemprego', 'sindicato', 'greve', 'negociação coletiva',
    ],
    weight: 1.0,
  },
};

/**
 * Classifica uma questão com base no enunciado e opcionalmente na explicação.
 * Retorna a melhor sugestão (ou null se não houver match suficientemente forte).
 */
export function classifyQuestion(
  statement: string,
  explanation?: string,
  allSubjects?: { id: SubjectId; name: string; topics: { id: string; title: string }[] }[]
): ClassificationSuggestion | null {
  const text = `${statement} ${explanation ?? ''}`.toLowerCase();

  let best: ClassificationSuggestion | null = null;

  for (const [subjectId, cfg] of Object.entries(KEYWORDS_BY_SUBJECT)) {
    const matched = cfg.terms.filter((t) => text.includes(t.toLowerCase()));
    if (matched.length === 0) continue;

    // Score simples: quantidade de palavras-chave encontradas * peso
    const score = matched.length * cfg.weight;

    // Para o tópico, escolher o primeiro (poderia ser mais refinado)
    const subjectTopics = allSubjects?.find((s) => s.id === subjectId)?.topics ?? [];
    const topic = subjectTopics[0] ?? { id: `${subjectId}-1`, title: 'Geral' };

    const candidate: ClassificationSuggestion = {
      subjectId: subjectId as SubjectId,
      subjectName: subjectId,
      topicId: topic.id,
      topicTitle: topic.title,
      confidence: Math.min(0.95, 0.4 + matched.length * 0.08),
      matchedKeywords: matched,
    };

    if (!best || score > (best.matchedKeywords.length * 1)) {
      best = candidate;
    }
  }

  return best;
}

/**
 * Verifica se uma questão já está caracterizada (tem topicId válido para o concurso).
 */
export function isQuestionCharacterized(
  question: { topicId: string; subjectId: SubjectId },
  validTopicIds: Set<string>
): boolean {
  return Boolean(question.topicId && validTopicIds.has(question.topicId));
}

/**
 * Lista questões não caracterizadas de um array.
 */
export function getUncharacterizedQuestions(
  questions: { id: string; statement: string; explanation?: string; topicId: string; subjectId: SubjectId }[],
  validTopicIds: Set<string>,
  allSubjects?: { id: SubjectId; name: string; topics: { id: string; title: string }[] }[]
): Array<{ question: { id: string; statement: string; explanation?: string }; suggestion: ClassificationSuggestion }> {
  const result: Array<{ question: { id: string; statement: string; explanation?: string }; suggestion: ClassificationSuggestion }> = [];

  for (const q of questions) {
    if (!isQuestionCharacterized(q, validTopicIds)) {
      const suggestion = classifyQuestion(q.statement, q.explanation, allSubjects);
      if (suggestion) {
        result.push({ question: { id: q.id, statement: q.statement, explanation: q.explanation }, suggestion });
      }
    }
  }

  return result;
}
