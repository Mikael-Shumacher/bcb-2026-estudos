import { Question } from '../types';

/**
 * Banco de questões de treino alinhadas a concursos e editais.
 * Estes itens foram elaborados para estudo e não são questões oficiais de provas anteriores.
 *
 * Editais oficiais usados como base do conteÃºdo:
 * - Edital nº 01/2026 SEAD-MA (FCC) — IPREV-MA (Cód. 38) e DETRAN-MA (Cód. 37)
 * - Edital nº 10/2021 IBGE Recenseador (FGV)
 * - Edital nº 02/2026 BCB (FGV) • Matriz ENEM/INEP • ITA/DCTA • OAB/FGV
 */
export const CONTEST_TARGETED_QUESTIONS: Question[] = ([
  // =========================================================================
  // 1. IPREV-MA — Edital Unificado nº 01/2026 SEAD-MA (Banca FCC)
  // =========================================================================
  {
    id: 'TRG-IPREV-01',
    subjectId: 'previdenciario',
    topicId: 'iprev-prev-regimes',
    topicTitle: 'RPPS (Art. 40 CF/88 + EC 103/2019) e Legislação do IPREV-MA',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • IPREV-MA) De acordo com o art. 40 da Constituição Federal, o Regime Próprio de Previdência Social (RPPS) dos servidores titulares de cargos efetivos do Estado do Maranhão, gerido pelo IPREV-MA, deve observar obrigatoriamente:',
    options: [
      'Critérios que preservem o equilíbrio financeiro e atuarial, com caráter contributivo e solidário.',
      'Filiação facultativa para servidores efetivos nomeados após a Emenda Constitucional nº 103/2019.',
      'Custeio integral exclusivamente pelo Tesouro Estadual, vedada a cobrança de alíquota dos servidores ativos.',
      'Concessão de benefícios idênticos aos da assistência social, independentemente de tempo de contribuição.',
      'Gestão compartilhada com bancos privados comerciais sem fiscalização do Tribunal de Contas estadual.',
    ],
    correctIndex: 0,
    explanation:
      'Nos termos do art. 40, caput, da CF/88 (redação da EC nº 103/2019), o RPPS dos servidores titulares de cargos efetivos terá caráter contributivo e solidário, mediante contribuição do ente federativo, dos servidores ativos, aposentados e pensionistas, observados critérios que preservem o equilíbrio financeiro e atuarial.',
    lawRef: 'CF/88, art. 40, caput',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-02',
    subjectId: 'previdenciario',
    topicId: 'iprev-prev-ma',
    topicTitle: 'Sistema de Proteção Social dos Militares Estaduais vs. RPPS',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • IPREV-MA) Em relação à diferença constitucional entre o Regime Próprio de Previdência Social (RPPS) dos servidores civis e o Sistema de Proteção Social dos Militares (SPSM) dos Estados, assinale a alternativa correta:',
    options: [
      'Os militares estaduais são vinculados ao Regime Geral de Previdência Social (RGPS) para fins de reserva remunerada.',
      'O SPSM dos militares estaduais possui regras específicas de inatividade e pensão distintas do RPPS civil, reguladas por legislação federal de normas gerais e lei estadual própria.',
      'Ambos os regimes proíbem a existência de pensão por morte aos dependentes.',
      'Os servidores comissionados exclusivos vinculam-se obrigatoriamente ao SPSM estadual.',
      'O IPREV-MA não pode atuar na gestão da proteção social dos servidores estaduais em razão de vedação constitucional expressa.',
    ],
    correctIndex: 1,
    explanation:
      'Após a EC nº 103/2019 e a Lei nº 13.954/2019, os militares dos Estados (PM e CBM) possuem Sistema de Proteção Social próprio (art. 42 c/c art. 22, XXI da CF/88), distinto do RPPS dos servidores civis (art. 40 da CF/88).',
    lawRef: 'CF/88, arts. 22, XXI, 40 e 42',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-03',
    subjectId: 'previdenciario',
    topicId: 'iprev-prev-regimes',
    topicTitle: 'Previdência Complementar dos Servidores Públicos (Art. 40, §§ 14–16)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • IPREV-MA) Uma vez instituído o Regime de Previdência Complementar (RPC) pelo Estado do Maranhão para seus servidores titulares de cargos efetivos, o servidor que ingressar no serviço público após essa instituição:',
    options: [
      'Será automaticamente obrigado a contribuir para a previdência complementar acima do teto do RGPS.',
      'Terá o valor de sua aposentadoria e pensão pelo RPPS limitado ao teto máximo dos benefícios do RGPS, sendo a adesão ao RPC facultativa.',
      'Perderá o vínculo com o RPPS, passando integralmente para o RGPS.',
      'Terá direito à integralidade da última remuneração sem qualquer limitação financeira.',
      'Deverá pagar integralmente tanto a cota do servidor quanto a cota patronal no RPC.',
    ],
    correctIndex: 1,
    explanation:
      'Conforme o art. 40, §§ 14 e 16 da CF/88, instituído o RPC (obrigatório após a EC 103/2019), o ente fixa o limite máximo do RGPS para aposentadorias e pensões do RPPS dos novos ingressantes, e a adesão ao plano complementar depende de prévia e expressa opção do servidor (facultativa).',
    lawRef: 'CF/88, art. 40, §§ 14 a 16',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-04',
    subjectId: 'direito',
    topicId: 'iprev-dir-improbity',
    topicTitle: 'Estatuto dos Servidores Públicos Civis do MA (Lei nº 6.107/1994)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) Nos termos da Lei Estadual nº 6.107/1994 (Estatuto dos Servidores Públicos Civis do Estado do Maranhão), a posse ocorrerá, contada da publicação do ato de provimento, no prazo de:',
    options: [
      '15 (quinze) dias improrrogáveis.',
      '30 (trinta) dias, prorrogável por igual período a requerimento do interessado.',
      '60 (sessenta) dias úteis.',
      '10 (dez) dias corridos, sob pena de demissão.',
      '45 (quarenta e cinco) dias apenas para cargos de nível superior.',
    ],
    correctIndex: 1,
    explanation:
      'Segundo a Lei nº 6.107/1994 (MA), a posse ocorre no prazo de 30 dias contados da publicação do ato de provimento, prorrogável por mais 30 dias a requerimento do interessado. Não havendo posse no prazo, o ato de provimento é tornado sem efeito.',
    lawRef: 'Lei Estadual nº 6.107/1994 (MA)',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-05',
    subjectId: 'direito',
    topicId: 'iprev-dir-improbity',
    topicTitle: 'Lei nº 6.107/1994 (MA): Vacância e Formas de Provimento',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) De acordo com a Lei Estadual nº 6.107/1994 do Maranhão, o retorno à atividade do servidor aposentado por invalidez quando junta médica oficial declarar insubsistentes os motivos da aposentadoria denomina-se:',
    options: ['Reintegração.', 'Recondução.', 'Reversão.', 'Aproveitamento.', 'Readaptação.'],
    correctIndex: 2,
    explanation:
      'Reversão é o retorno à atividade do servidor aposentado (especialmente por invalidez quando cessam os motivos que a determinaram). Reintegração = retorno do demitido invalidado; Recondução = retorno do estável ao cargo anterior; Aproveitamento = retorno do disponível; Readaptação = limitação física/mental.',
    lawRef: 'Lei Estadual nº 6.107/1994 (MA)',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-06',
    subjectId: 'direito',
    topicId: 'iprev-dir-bidding',
    topicTitle: 'Licitações e Contratos (Lei nº 14.133/2021)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • IPREV-MA) À luz da Nova Lei de Licitações e Contratos Administrativos (Lei nº 14.133/2021), assinale a alternativa que apresenta exclusivamente modalidades de licitação previstas na norma vigente:',
    options: [
      'Pregão, concorrência, concurso, leilão e diálogo competitivo.',
      'Tomada de preços, convite, pregão e concorrência.',
      'Carta-convite, concurso, leilão e credenciamento.',
      'Pregão eletrônico, tomada de preços e diálogo competitivo.',
      'Concorrência, inexigibilidade, dispensa e leilão.',
    ],
    correctIndex: 0,
    explanation:
      'O art. 28 da Lei nº 14.133/2021 extinguiu a tomada de preços e o convite, mantendo cinco modalidades: pregão, concorrência, concurso, leilão e o novo diálogo competitivo.',
    lawRef: 'Lei nº 14.133/2021, art. 28',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-07',
    subjectId: 'direito',
    topicId: 'iprev-dir-improbity',
    topicTitle: 'Improbidade Administrativa (Lei nº 8.429/1992 alterada pela 14.230/21)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • IPREV-MA) Após as alterações promovidas pela Lei nº 14.230/2021 na Lei de Improbidade Administrativa (Lei nº 8.429/1992), para a configuração de ato de improbidade administrativa que cause lesão ao erário exige-se:',
    options: [
      'Apenas culpa grave, presumida pela ocorrência de erro administrativo.',
      'Conduta dolosa, isto é, vontade livre e consciente de alcançar o resultado ilícito tipificado na lei.',
      'Responsabilidade objetiva do agente público, independentemente de intenção.',
      'Mera divergência interpretativa razoável de normas jurídicas.',
      'Exclusivamente o trânsito em julgado penal anterior.',
    ],
    correctIndex: 1,
    explanation:
      'A Lei nº 14.230/2021 eliminou a modalidade culposa da improbidade administrativa. Nos termos do art. 1º, §§ 1º e 2º da Lei nº 8.429/1992, exige-se dolo específico (vontade livre e consciente de alcançar o resultado ilícito).',
    lawRef: 'Lei nº 8.429/1992, art. 1º, §§ 1º e 2º',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-08',
    subjectId: 'historia_geo_ma',
    topicId: 'iprev-ma-base-ma-2',
    topicTitle: 'Guerra da Balaiada (1838–1841)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • SEAD-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) A revolta popular ocorrida na província do Maranhão durante o Período Regencial (1838–1841), que reuniu vaqueiros, artesãos e milhares de escravizados fugidos sob lideranças como Raimundo Gomes, Manoel Francisco dos Anjos Ferreira e Cosme Bento, foi denominada:',
    options: [
      'Revolta de Beckman.',
      'Balaiada.',
      'Cabanagem.',
      'Sabinada.',
      'Revolta dos Malês.',
    ],
    correctIndex: 1,
    explanation:
      'A Balaiada (1838–1841) foi a grande insurreição regencial no Maranhão, reprimida por Luís Alves de Lima e Silva (futuro Duque de Caxias). A Revolta de Beckman ocorreu em 1684 (período colonial).',
    lawRef: 'História do Maranhão',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Conhecimentos Gerais MA', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-09',
    subjectId: 'historia_geo_ma',
    topicId: 'iprev-ma-base-ma-1',
    topicTitle: 'França Equinocial e Patrimônio Cultural do Maranhão',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • SEAD-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) Em 1612, expedicionários franceses liderados por Daniel de La Touche fundaram o forte que deu origem à atual capital do Maranhão (São Luís) como parte do projeto colonial conhecido como:',
    options: [
      'França Antártica.',
      'França Equinocial.',
      'Estado do Grão-Pará.',
      'Companhia das Índias Ocidentais.',
      'Capitania de Pernambuco.',
    ],
    correctIndex: 1,
    explanation:
      'A França Equinocial (1612–1615) originou São Luís (batizada em homenagem ao rei Luís XIII da França). A França Antártica ocorreu anteriormente no Rio de Janeiro (1555–1567).',
    lawRef: 'História do Maranhão',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Conhecimentos Gerais MA', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-10',
    subjectId: 'historia_geo_ma',
    topicId: 'iprev-ma-base-ma-3',
    topicTitle: 'Geografia do Maranhão: Domínios de Transição e Bacias',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • SEAD-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) Do ponto de vista biogeográfico, o território do Maranhão destaca-se por ser uma ampla faixa de transição entre três grandes biomas brasileiros, na qual ocorre fortemente a vegetação da Mata dos Cocais (com destaque para o babaçu). Esses três biomas são:',
    options: [
      'Amazônia, Cerrado e Caatinga.',
      'Mata Atlântica, Pampa e Pantanal.',
      'Amazônia, Pantanal e Pampa.',
      'Cerrado, Mata Atlântica e Pampa.',
      'Caatinga, Pantanal e Araucárias.',
    ],
    correctIndex: 0,
    explanation:
      'O Maranhão localiza-se na transição entre a Amazônia (a oeste), o Cerrado (centro-sul) e a Caatinga (leste/sudeste), abrigando a extensa faixa de transição da Mata dos Cocais.',
    lawRef: 'Geografia do Maranhão',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Conhecimentos Gerais MA', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-11',
    subjectId: 'tecnologia',
    topicId: 'iprev-tech-ai',
    topicTitle: 'Inteligência Artificial Generativa (Copilot e Gemini) no Setor Público',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) Um Técnico Previdenciário utiliza assistentes de Inteligência Artificial Generativa (como Microsoft Copilot ou Google Gemini) para apoiar a redação de minutas administrativas. Assinale a prática que atende às diretrizes de uso responsável e segurança da informação:',
    options: [
      'Colar CPF, prontuários médicos e dados bancários completos de segurados em prompts de ferramentas públicas não homologadas.',
      'Publicar diretamente a resposta gerada pela IA sem revisão humana, pois LLMs não cometem erros factuais.',
      'Anonimizar dados pessoais antes de formular prompts, verificar todas as citações legais em fontes oficiais e manter supervisão humana na decisão final.',
      'Desativar os controles de autenticação multifator da conta institucional para integrar o assistente mais rapidamente.',
      'Utilizar a IA para tomar decisões automatizadas negativas de aposentadoria sem motivação administrativa.',
    ],
    correctIndex: 2,
    explanation:
      'O uso responsável de IA generativa na Administração Pública exige proteção de dados (LGPD / anonimização), checagem contra alucinações (fontes oficiais) e supervisão humana obrigatória na tomada de decisão.',
    lawRef: 'Edital 01/2026 MA • IA Generativa & LGPD',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Conhecimentos Gerais MA', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-12',
    subjectId: 'tecnologia',
    topicId: 'iprev-tech-security',
    topicTitle: 'LGPD (Lei nº 13.709/2018) na Administração Pública',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) De acordo com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018), um dado referente à saúde de um servidor submetido à perícia previdenciária no IPREV-MA é classificado legalmente como:',
    options: [
      'Dado público de acesso irrestrito.',
      'Dado pessoal sensível, sujeito a requisitos mais rigorosos de tratamento e segurança.',
      'Dado anonimizado automaticamente pelo sistema de protocolo.',
      'Metadado operacional excluído do âmbito da LGPD.',
      'Informação comercial sigilosa de uso livre entre empresas privadas.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 5º, II da LGPD: dado pessoal sensível abrange origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato, dado referente à saúde ou à vida sexual, dado genético ou biométrico.',
    lawRef: 'Lei nº 13.709/2018 (LGPD), art. 5º, II',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Conhecimentos Gerais MA', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-13',
    subjectId: 'tecnologia',
    topicId: 'iprev-tech-security',
    topicTitle: 'Transformação Digital, Phishing e MFA',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) No âmbito da segurança da informação e da transformação digital na Administração Pública, o mecanismo que combina dois ou mais fatores independentes (como algo que o servidor sabe, algo que possui e algo que é) para validar o acesso a sistemas institucionais é denominado:',
    options: [
      'Firewall de borda.',
      'Autenticação multifator (MFA).',
      'Backup incremental.',
      'Phishing direcionado.',
      'Interoperabilidade semântica.',
    ],
    correctIndex: 1,
    explanation:
      'Autenticação multifator (MFA) exige ao menos duas categorias distintas de verificação: conhecimento (senha), posse (token/app) e inerência (biometria).',
    lawRef: 'Edital 01/2026 MA • Informática',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Conhecimentos Gerais MA', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-14',
    subjectId: 'orcamentaria_financeira',
    topicId: 'iprev-afo-execution',
    topicTitle: 'Estágios da Despesa Pública (Lei nº 4.320/1964)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • IPREV-MA) Conforme a Lei nº 4.320/1964, o estágio da execução da despesa pública que consiste na verificação do direito adquirido pelo credor tendo por base os títulos e documentos comprobatórios do respectivo crédito denomina-se:',
    options: ['Fixação.', 'Empenho.', 'Liquidação.', 'Pagamento.', 'Inscrição em restos a pagar.'],
    correctIndex: 2,
    explanation:
      'Art. 63 da Lei nº 4.320/1964: liquidação é a verificação do direito adquirido pelo credor com base nos documentos comprobatórios (nota fiscal, atesto de recebimento). Empenho cria obrigação de pagamento; pagamento extingue a obrigação.',
    lawRef: 'Lei nº 4.320/1964, art. 63',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-15',
    subjectId: 'gestao_pessoas',
    topicId: 'iprev-gp-work',
    topicTitle: 'QVT e Prevenção do Assédio Moral e Sexual',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • IPREV-MA) Sobre a prevenção e o enfrentamento do assédio moral e sexual no ambiente de trabalho do serviço público, assinale a afirmação correta:',
    options: [
      'O assédio moral caracteriza-se por uma única crítica técnica isolada e respeitosa feita pela chefia em avaliação de desempenho.',
      'A prevenção ao assédio exige políticas institucionais claras, canais seguros e confidenciais de denúncia, proteção contra retaliação e capacitação contínua.',
      'O assédio sexual só ocorre quando existe violência física grave ou fora das dependências do órgão.',
      'Apenas servidores efetivos estáveis podem ser protegidos pelas políticas institucionais de combate ao assédio.',
      'O tratamento de denúncias deve expor publicamente o nome do denunciante para garantir ampla defesa imediata.',
    ],
    correctIndex: 1,
    explanation:
      'O combate efetivo ao assédio moral e sexual na Administração Pública baseia-se em prevenção, canais confidenciais de escuta e denúncia, acolhimento da vítima, proibição de retaliação e apuração imparcial.',
    lawRef: 'Edital 01/2026 MA • Gestão de Pessoas',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-16',
    subjectId: 'rlm',
    topicId: 'iprev-rlm-weighted-average',
    topicTitle: 'Estatística: Média Ponderada (Regra Oficial do Edital IPREV-MA)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • IPREV-MA) Conforme o Edital nº 01/2026, a nota final do Técnico Previdenciário é a média aritmética ponderada das provas de Conhecimentos Gerais (peso 1) e Conhecimentos Específicos (peso 2). Se um candidato obteve nota 5,4 em Gerais e nota 7,8 em Específicos, sua nota final e sua situação (habilitação ≥ 6,00) serão:',
    options: [
      '6,60 — Habilitado.',
      '7,00 — Habilitado.',
      '6,20 — Habilitado.',
      '5,90 — Inabilitado.',
      '7,20 — Habilitado.',
    ],
    correctIndex: 1,
    explanation:
      'Média ponderada = (5,4 × 1 + 7,8 × 2) / (1 + 2) = (5,4 + 15,6) / 3 = 21,0 / 3 = 7,00. Como 7,00 ≥ 6,00, o candidato está habilitado. Se a média fosse simples, daria (5,4 + 7,8) / 2 = 6,60 — é exatamente o distrator da alternativa A. O peso 2 dos Específicos puxa a nota final para cima.',
    lawRef: 'Edital nº 01/2026 SEAD-MA, Cap. 9',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'TRG-IPREV-17',
    subjectId: 'portugues',
    topicId: 'iprev-pt-official-writing',
    topicTitle: 'Redação Oficial e Crase (Estilo FCC)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • IPREV-MA (Edital 01/2026)',
    statement:
      '(FCC • SEAD-MA) Em documentos de Redação Oficial expedidos pelo IPREV-MA, assinale a frase inteiramente correta quanto ao emprego da crase e dos pronomes de tratamento:',
    options: [
      'Encaminhamos à Vossa Excelência o processo referente à concessão de aposentadoria.',
      'Solicitamos a análise do requerimento que foi entregue à servidoras da unidade.',
      'O parecer técnico atende às exigências previstas na legislação estadual e será submetido à apreciação superior.',
      'O benefício foi deferido à partir da data do protocolo presencial.',
      'Não assiste à ele o direito de acumular os referidos benefícios.',
    ],
    correctIndex: 2,
    explanation:
      'Em (C), "atende às exigências" (VTI + artigo "às") e "submetido à apreciação" (preposição + artigo "a") estão perfeitos. Não ocorre crase antes de "Vossa Excelência", "servidoras" (sem plural no "a"), "partir" (verbo) e "ele" (pronome pessoal).',
    lawRef: 'Manual de Redação da Presidência / FCC',
    examInfo: { banca: 'FCC', orgao: 'IPREV-MA', ano: 2027, cargo: 'Conhecimentos Gerais MA', contestId: 'iprev-ma-2026' },
  },

  // =========================================================================
  // 2. IBGE — Recenseador (FGV, Edital nº 10/2021)
  // =========================================================================
  {
    id: 'TRG-IBGE-01',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-1',
    topicTitle: 'Subárea, Área de Trabalho, Posto de Coleta e Setor Censitário',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Segundo as definições oficiais do Edital do Censo Demográfico do IBGE, a subdivisão de município ou unidade da federação estabelecida para gerenciamento da operação censitária sob a responsabilidade do Coordenador Censitário Subárea (CCS) denomina-se:',
    options: [
      'Setor Censitário.',
      'Posto de Coleta.',
      'Subárea.',
      'Domicílio Coletivo.',
      'Área de Ponderação Municipal.',
    ],
    correctIndex: 2,
    explanation:
      'Conforme o item 1.2 do Edital do IBGE: Subárea = subdivisão sob responsabilidade do CCS; Posto de Coleta = local temporário de suporte onde se reúne a equipe (ACM, ACS e Recenseadores); Setor Censitário = unidade territorial de coleta e divulgação percorrida pelo recenseador.',
    lawRef: 'Edital IBGE Recenseador, item 1.2',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-02',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-1',
    topicTitle: 'Atribuições do Recenseador, ACS e ACM',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Na hierarquia operacional do Posto de Coleta do Censo Demográfico, compete diretamente ao Recenseador:',
    options: [
      'Supervisionar administrativamente todos os Postos de Coleta do Estado.',
      'Percorrer o setor censitário atribuído, registrar coordenadas/dados no DMC e entrevistar moradores nos domicílios, respeitando o sigilo estatístico.',
      'Julgar recursos administrativos e demitir servidores efetivos do IBGE.',
      'Elaborar a legislação orçamentária federal do Ministério da Economia.',
      'Substituir o Coordenador Censitário Subárea na homologação de concursos.',
    ],
    correctIndex: 1,
    explanation:
      'O Recenseador atua diretamente em campo, percorrendo seu setor censitário, coletando informações com o Dispositivo Móvel de Coleta (DMC) e cumprindo os protocolos técnicos e de sigilo sob supervisão do ACS e coordenação do ACM.',
    lawRef: 'Manual de Conhecimentos Técnicos IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-03',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-2',
    topicTitle: 'Dispositivo Móvel de Coleta (DMC) e Boas Práticas de Campo',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Sobre o uso do Dispositivo Móvel de Coleta (DMC) pelo recenseador durante o Censo Demográfico, assinale a conduta correta:',
    options: [
      'Emprestar o DMC a familiares para agilizar o preenchimento dos questionários fora do horário.',
      'Guardar e zelar pelo equipamento, transmitir regularmente os dados coletados e manter as informações protegidas contra acesso de terceiros.',
      'Publicar capturas de tela dos questionários preenchidos em grupos de mensagens para tirar dúvidas.',
      'Desativar o GPS e preencher todas as entrevistas a partir de estimativas sem visitar os endereços.',
      'Instalar aplicativos pessoais e jogos no equipamento institucional para uso entre as entrevistas.',
    ],
    correctIndex: 1,
    explanation:
      'O DMC é ferramenta oficial de coleta com guarda pessoal, uso exclusivo no trabalho censitário, registro presencial no endereço e transmissão segura para preservar a integridade e o sigilo dos dados (Lei nº 5.534/1968).',
    lawRef: 'Apostila Conhecimentos Técnicos IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-04',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-2',
    topicTitle: 'Questionário Básico vs. Questionário da Amostra',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) No Censo Demográfico, o recenseador aplica dois tipos de questionário: o Básico e o da Amostra. A definição de qual questionário será aplicado a um determinado domicílio:',
    options: [
      'É escolhida livremente pelo recenseador conforme sua preferência de tempo.',
      'É decidida pelo morador entrevistado ao final da coleta.',
      'É determinada automaticamente pelo DMC com base em critérios estatísticos definidos pelo IBGE.',
      'Aplica-se o Questionário da Amostra apenas a domicílios improvisados.',
      'Aplica-se o Questionário Básico apenas em municípios com menos de 5 mil habitantes.',
    ],
    correctIndex: 2,
    explanation:
      'A seleção dos domicílios que respondem ao Questionário da Amostra (mais detalhado) é feita automaticamente pelo próprio DMC seguindo metodologia probabilística definida pelo IBGE.',
    lawRef: 'Apostila Conhecimentos Técnicos IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-05',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-2',
    topicTitle: 'Espécies de Domicílio: Particular Permanente, Improvisado e Coletivo',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Na classificação censitária do IBGE, uma instituição em que a relação entre as pessoas presentes é regida por normas de subordinação administrativa — como hotéis, asilos, quartéis ou penitenciárias — é classificada como:',
    options: [
      'Domicílio Particular Permanente.',
      'Domicílio Particular Improvisado.',
      'Domicílio Coletivo.',
      'Unidade Não Residencial Inabitável.',
      'Setor Especial de Coleta Rápida.',
    ],
    correctIndex: 2,
    explanation:
      'Domicílios Coletivos caracterizam-se pela convivência regida por normas administrativas (hotéis, pensões, presídios, hospitais/clínicas de internação, asilos, quartéis). Particular Permanente = construído para habitação; Improvisado = local não construído para habitação (ex.: galpão, tenda) mas habitado.',
    lawRef: 'Manual Técnico do Censo IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-06',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-2',
    topicTitle: 'Conceito de Morador na Data de Referência do Censo',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Para fins do Censo Demográfico, considera-se morador de um domicílio a pessoa que, na Data de Referência:',
    options: [
      'Esteve dormindo no domicílio por apenas uma noite como visitante de férias.',
      'Tinha o domicílio como residência habitual e estava presente, ou ausente por período não superior a 12 meses.',
      'Mudou-se definitivamente para outro país há mais de 3 anos.',
      'Possuía apenas um imóvel comercial no endereço, sem residir nele.',
      'Nasceu naquele município, independentemente de onde resida atualmente.',
    ],
    correctIndex: 1,
    explanation:
      'É morador quem tem o domicílio como residência habitual na Data de Referência — estando presente ou temporariamente ausente por até 12 meses (ex.: viagem, internação temporária, trabalho temporário). Visitantes não são recenseados ali.',
    lawRef: 'Apostila Conhecimentos Técnicos IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-07',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-3',
    topicTitle: 'Vedações de Contratação Temporária (Lei nº 8.745/1993 e MEI)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Nos termos do Edital do IBGE e da Lei nº 8.745/1993, NÃO poderá ser contratado temporariamente para atuar como Recenseador o candidato que:',
    options: [
      'Tenha concluído o ensino médio ou superior, pois o cargo exige apenas nível fundamental.',
      'Tenha sido contratado temporariamente com base na Lei nº 8.745/1993 nos últimos 24 meses, seja servidor público ativo/aposentado ou atue como sócio-gerente/administrador de sociedade privada (inclusive MEI).',
      'Nunca tenha trabalhado anteriormente em pesquisas do IBGE.',
      'Resida em município vizinho ao do Posto de Coleta escolhido.',
      'Exerça atividade de doador de sangue voluntário.',
    ],
    correctIndex: 1,
    explanation:
      'O item 3.4 do Edital do IBGE veda a contratação de: (a) servidor público federal/estadual/municipal (art. 6º Lei 8.745/93 e art. 37 §10 CF); (b) quem teve contrato pela Lei 8.745/93 encerrado há menos de 24 meses (art. 9º, III); (c) sócio-gerente ou administrador de empresa privada, incluindo MEI.',
    lawRef: 'Lei nº 8.745/1993 e Edital IBGE, item 3.4',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-08',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-3',
    topicTitle: 'Abordagem a Povos e Comunidades Tradicionais (PCTs)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) No treinamento e na coleta censitária junto a Povos e Comunidades Tradicionais (PCTs), como terras indígenas e comunidades quilombolas, o recenseador deve:',
    options: [
      'Ignorar lideranças locais e entrar diretamente nas residências sem autorização.',
      'Respeitar os modos de vida, línguas e protocolos comunitários locais, articulando previamente a entrada com lideranças e supervisão do IBGE.',
      'Deixar de coletar os dados dessas populações por serem consideradas fora do território nacional.',
      'Aplicar o questionário apenas em inglês ou espanhol.',
      'Substituir a autodeclaração étnico-racial pela opinião pessoal do entrevistador.',
    ],
    correctIndex: 1,
    explanation:
      'O Censo realiza módulo específico de treinamento (+1 dia) para PCTs, garantindo abordagem respeitosa, diálogo com lideranças indígenas/quilombolas e respeito absoluto à autodeclaração.',
    lawRef: 'Edital IBGE, Cap. 13 (Treinamento PCTs)',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-09',
    subjectId: 'cidadania',
    topicId: 'cid-2',
    topicTitle: 'Código de Ética Profissional do Servidor Público do IBGE',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Segundo o Código de Ética Profissional do Servidor Público do IBGE, a única penalidade aplicável pela Comissão de Ética ao servidor (efetivo ou temporário) é a de:',
    options: ['Advertência verbal sigilosa.', 'Suspensão de até 30 dias.', 'Censura.', 'Multa de 10% da remuneração.', 'Demissão a bem do serviço público.'],
    correctIndex: 2,
    explanation:
      'Conforme o Código de Ética do IBGE (alinhado ao Decreto nº 1.171/1994), a única penalidade aplicável pela Comissão de Ética é a de censura, fundamentada em parecer assinado por todos os seus integrantes.',
    lawRef: 'Código de Ética do IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-10',
    subjectId: 'cidadania',
    topicId: 'cid-3',
    topicTitle: 'Lei nº 8.112/1990 — Deveres e Proibições (Arts. 116 e 117)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) De acordo com o art. 116 da Lei nº 8.112/1990 (cobrado expressamente no edital do IBGE), constitui DEVER do servidor público:',
    options: [
      'Recusar fé a documentos públicos quando tiver dúvidas subjetivas.',
      'Manter sigilo sobre assunto da repartição.',
      'Valer-se do cargo para lograr proveito pessoal ou de outrem.',
      'Promover manifestação de apreço ou desapreço no recinto da repartição.',
      'Cumprir todas as ordens superiores, mesmo quando manifestamente ilegais.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 116, VIII da Lei nº 8.112/1990: guardar sigilo sobre assunto da repartição é dever expresso. Ordens manifestamente ilegais NÃO devem ser cumpridas (inc. IV). As demais alternativas descrevem proibições do art. 117.',
    lawRef: 'Lei nº 8.112/1990, art. 116, VIII',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-11',
    subjectId: 'cidadania',
    topicId: 'cid-3',
    topicTitle: 'Lei nº 8.112/1990 — Penalidades e Prescrição (Art. 142)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Conforme o art. 142 da Lei nº 8.112/1990, a ação disciplinar prescreverá, respectivamente, quanto às infrações puníveis com demissão, suspensão e advertência, em:',
    options: [
      '5 anos, 2 anos e 180 dias.',
      '10 anos, 5 anos e 1 ano.',
      '3 anos, 1 ano e 90 dias.',
      '5 anos, 3 anos e 1 ano.',
      '4 anos, 2 anos e 60 dias.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 142 da Lei nº 8.112/1990: 5 anos para demissão, cassação e destituição; 2 anos para suspensão; 180 dias para advertência (contados da data em que o fato se tornou conhecido).',
    lawRef: 'Lei nº 8.112/1990, art. 142',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-12',
    subjectId: 'geografia_geral',
    topicId: 'geo-1',
    topicTitle: 'Leitura de Mapas e Escala Cartográfica',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Em uma planta baixa de setor censitário desenhada na escala 1:25.000, uma avenida retilínea mede 8 cm no papel. Qual é o comprimento real dessa avenida?',
    options: ['200 metros.', '2 quilômetros.', '20 quilômetros.', '2,5 quilômetros.', '800 metros.'],
    correctIndex: 1,
    explanation:
      'D = d × E = 8 cm × 25.000 = 200.000 cm. Como 1 km = 100.000 cm, 200.000 / 100.000 = 2 km.',
    lawRef: 'Cartografia Básica • Escalas',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-13',
    subjectId: 'geografia_geral',
    topicId: 'geo-2',
    topicTitle: 'Regionalização Oficial do IBGE e Macrorregiões',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Na divisão regional oficial vigente estabelecida pelo IBGE em 5 grandes macrorregiões (Norte, Nordeste, Centro-Oeste, Sudeste e Sul), o Estado do Maranhão integra a Região:',
    options: ['Norte.', 'Nordeste.', 'Centro-Oeste.', 'Amazônia Meridional.', 'Meio-Norte apenas.'],
    correctIndex: 1,
    explanation:
      'Na divisão política oficial do IBGE, o Maranhão integra a Região Nordeste (com 9 estados). "Meio-Norte" pertence à divisão geoeconômica extraoficial de Pedro Pinchas Geiger.',
    lawRef: 'Regionalização Oficial IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-14',
    subjectId: 'rlm',
    topicId: 'rlm-2',
    topicTitle: 'Grandezas Inversamente Proporcionais (Matemática FGV)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Quatro recenseadores trabalhando no mesmo ritmo concluem a coleta de uma área de trabalho em 15 dias. Mantendo-se o mesmo ritmo individual, se mais 2 recenseadores se juntarem à equipe (totalizando 6), o número de dias necessários para concluir a mesma área será:',
    options: ['8 dias.', '9 dias.', '10 dias.', '12 dias.', '22,5 dias.'],
    correctIndex: 2,
    explanation:
      'Grandezas inversamente proporcionais: 4 × 15 = 6 × x → 60 = 6x → x = 10 dias.',
    lawRef: 'Matemática FGV • Proporcionalidade',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-15',
    subjectId: 'rlm',
    topicId: 'rlm-4',
    topicTitle: 'Função do 1º Grau e Remuneração por Produção',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Suponha que a remuneração por produção de um recenseador seja dada por R(x) = 3,5x + 1,8y, onde x é o número de domicílios visitados com questionário básico e y é o número de questionários da amostra. Se ele realizou 100 questionários básicos e 50 da amostra, o valor bruto recebido será:',
    options: ['R$ 350,00.', 'R$ 440,00.', 'R$ 530,00.', 'R$ 400,00.', 'R$ 490,00.'],
    correctIndex: 1,
    explanation:
      'R(100, 50) = 3,5 × 100 + 1,8 × 50 = 350 + 90 = R$ 440,00.',
    lawRef: 'Matemática FGV • Função do 1º Grau',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'TRG-IBGE-16',
    subjectId: 'portugues',
    topicId: 'pt-5',
    topicTitle: 'Reescrita e Conectivos (Estilo FGV)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • IBGE (Edital Recenseador)',
    statement:
      '(FGV • IBGE) Na frase "A equipe retornou ao setor censitário para concluir as entrevistas pendentes", o vocábulo "para" introduz uma ideia de:',
    options: ['Causa.', 'Consequência.', 'Finalidade.', 'Concessão.', 'Condição.'],
    correctIndex: 2,
    explanation:
      '"Para concluir" pode ser substituído por "a fim de concluir" ou "com o objetivo de concluir", expressando claramente valor semântico de finalidade.',
    lawRef: 'Língua Portuguesa FGV • Semântica dos Conectivos',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },

  // =========================================================================
  // 3. BCB 2026 — Edital nº 02/2026 (Banca FGV) — 8 Questões
  // =========================================================================
  {
    id: 'TRG-BCB-01',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-1',
    topicTitle: 'Autonomia do BCB (LC nº 179/2021) e OGU/OAM',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • BCB 2026 (Edital 02/2026)',
    statement:
      '(FGV • BCB 2026) Nos termos da Lei Complementar nº 179/2021, que dispõe sobre a autonomia do Banco Central do Brasil (BCB), constitui seu objetivo FUNDAMENTAL:',
    options: [
      'Assegurar a estabilidade de preços.',
      'Conceder empréstimos diretos ao Tesouro Nacional para cobrir déficit primário.',
      'Fixar as tarifas bancárias de todas as instituições privadas.',
      'Substituir a CVM na fiscalização exclusiva do mercado de ações.',
      'Emitir títulos da dívida pública federal em substituição ao Tesouro Nacional.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 3º da LC nº 179/2021: o objetivo fundamental do BCB é assegurar a estabilidade de preços. Sem prejuízo dele, tem como objetivos secundários zelar pela estabilidade/eficiência do sistema financeiro, suavizar flutuações do nível de atividade econômica e fomentar o pleno emprego.',
    lawRef: 'LC nº 179/2021, art. 3º',
    examInfo: { banca: 'FGV', orgao: 'BCB', ano: 2026, cargo: 'Técnico BCB', contestId: 'bcb-2026' },
  },
  {
    id: 'TRG-BCB-02',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-1',
    topicTitle: 'Estrutura Orçamentária do BCB: OGU vs. OAM',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'FGV • BCB 2026 (Edital 02/2026)',
    statement:
      '(FGV • BCB 2026) A estrutura orçamentária peculiar do Banco Central do Brasil distingue o Orçamento Geral da União (OGU) do Orçamento de Receitas e Encargos das Operações de Autoridade Monetária (OAM). As despesas de pessoal, custeio administrativo e investimentos do BCB correm à conta do:',
    options: [
      'OAM, aprovado apenas pelo Copom.',
      'OGU, submetido à apreciação anual do Congresso Nacional (Lei Orçamentária Anual).',
      'Fundo Garantidor de Créditos (FGC).',
      'Orçamento de Investimento das Estatais, sem aprovação legislativa.',
      'Lucro operacional direto das instituições bancárias privadas.',
    ],
    correctIndex: 1,
    explanation:
      'No BCB, as despesas administrativas (pessoal, custeio, contratos e TI) integram o Orçamento Geral da União (OGU). Já as receitas e encargos das operações típicas de política monetária, cambial e emissões integram o OAM (aprovado pelo CMN).',
    lawRef: 'CF/88, art. 165 e LC nº 179/2021',
    examInfo: { banca: 'FGV', orgao: 'BCB', ano: 2026, cargo: 'Técnico BCB', contestId: 'bcb-2026' },
  },
  {
    id: 'TRG-BCB-03',
    subjectId: 'tecnologia',
    topicId: 'tec-1',
    topicTitle: 'Banco de Dados Relacional, Chaves e Integridade',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • BCB 2026 (Edital 02/2026)',
    statement:
      '(FGV • BCB 2026) Em um banco de dados relacional do sistema de controle administrativo do Banco Central, a restrição que impede que um registro de contrato faça referência a um fornecedor inexistente na tabela de fornecedores denomina-se:',
    options: [
      'Integridade referencial (via chave estrangeira).',
      'Redundância cíclica.',
      'Desnormalização em nuvem.',
      'Replicação NoSQL eventual.',
      'Alucinação semântica.',
    ],
    correctIndex: 0,
    explanation:
      'A integridade referencial garante, por meio de chave estrangeira (FOREIGN KEY), que todo valor relacionado aponte para uma chave primária existente (ou seja NULL, se permitido).',
    lawRef: 'Edital 02/2026 BCB • Letramento em Tecnologia',
    examInfo: { banca: 'FGV', orgao: 'BCB', ano: 2026, cargo: 'Técnico BCB', contestId: 'bcb-2026' },
  },
  {
    id: 'TRG-BCB-04',
    subjectId: 'seguranca_institucional',
    topicId: 'seg-2',
    topicTitle: 'Continuidade de Negócios: RTO vs. RPO',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • BCB 2026 (Edital 02/2026)',
    statement:
      '(FGV • BCB 2026) No Plano de Continuidade de Negócios (PCN) de uma infraestrutura crítica do Sistema de Pagamentos Brasileiro (SPB), o indicador que define a perda máxima aceitável de dados medida em tempo (ex.: no máximo 15 minutos antes da falha) é o:',
    options: ['RTO.', 'RPO.', 'MTPD.', 'SLA de atendimento presencial.', 'Índice de liquidez imediata.'],
    correctIndex: 1,
    explanation:
      'RPO (Recovery Point Objective) = janela máxima aceitável de perda de dados (define a frequência de backups/replicações). RTO (Recovery Time Objective) = tempo máximo aceitável de indisponibilidade até restaurar o serviço.',
    lawRef: 'ABNT NBR ISO 22301 • Segurança Institucional BCB',
    examInfo: { banca: 'FGV', orgao: 'BCB', ano: 2026, cargo: 'Técnico BCB', contestId: 'bcb-2026' },
  },
  {
    id: 'TRG-BCB-05',
    subjectId: 'logistica_patrimonial',
    topicId: 'log-2',
    topicTitle: 'Classificação ABC de Materiais no Almoxarifado',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • BCB 2026 (Edital 02/2026)',
    statement:
      '(FGV • BCB 2026) Na aplicação da Curva ABC ao almoxarifado do Banco Central, os itens classificados na Classe A correspondem tipicamente a:',
    options: [
      'Grande quantidade de itens com baixo valor monetário total de consumo.',
      'Pequena quantidade de itens que representam a maior parcela (cerca de 70%–80%) do valor monetário de consumo.',
      'Itens obsoletos destinados imediatamente ao leilão público.',
      'Materiais de expediente sem necessidade de inventário físico.',
      'Exclusivamente bens imóveis tombados no patrimônio.',
    ],
    correctIndex: 1,
    explanation:
      'Princípio de Pareto (Curva ABC): Classe A = poucos itens (~20%) mas altíssimo valor econômico (~70–80%), exigindo controle rigoroso. Classe C = muitos itens (~50%) mas baixo valor (~5–10%).',
    lawRef: 'Gestão Logística e Patrimonial • Curva ABC',
    examInfo: { banca: 'FGV', orgao: 'BCB', ano: 2026, cargo: 'Técnico BCB', contestId: 'bcb-2026' },
  },
  {
    id: 'TRG-BCB-06',
    subjectId: 'gestao_publica',
    topicId: 'gp-4',
    topicTitle: 'Governança Pública e Princípios (Decreto nº 9.203/2017)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • BCB 2026 (Edital 02/2026)',
    statement:
      '(FGV • BCB 2026) De acordo com o Decreto nº 9.203/2017 (Política de Governança da Administração Pública Federal), os três mecanismos essenciais de governança pública são:',
    options: [
      'Liderança, estratégia e controle.',
      'Orçamento, licitação e demissão.',
      'Hierarquia rígida, sigilo absoluto e centralização.',
      'Marketing, vendas e expansão comercial.',
      'Anistia, prescrição e convalidação.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 5º do Decreto nº 9.203/2017: os mecanismos para o exercício da governança pública são liderança, estratégia e controle.',
    lawRef: 'Decreto nº 9.203/2017, art. 5º',
    examInfo: { banca: 'FGV', orgao: 'BCB', ano: 2026, cargo: 'Técnico BCB', contestId: 'bcb-2026' },
  },
  {
    id: 'TRG-BCB-07',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-3',
    topicTitle: 'Avaliação de Desempenho 360° e Feedback',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • BCB 2026 (Edital 02/2026)',
    statement:
      '(FGV • BCB 2026) Na Gestão de Desempenho contemporânea, o método de avaliação em que o servidor recebe feedback de múltiplas fontes — incluindo chefia imediata, pares, subordinados e autoavaliação — denomina-se:',
    options: [
      'Escala gráfica unidirecional.',
      'Avaliação 360 graus.',
      'Incidente crítico exclusivo.',
      'Distribuição forçada simples.',
      'Entrevista de desligamento.',
    ],
    correctIndex: 1,
    explanation:
      'A avaliação 360° coleta percepções de todos os ângulos de interação profissional (superior, pares, subordinados e autoavaliação), reduzindo vieses individuais.',
    lawRef: 'Gestão de Pessoas • Avaliação de Desempenho',
    examInfo: { banca: 'FGV', orgao: 'BCB', ano: 2026, cargo: 'Técnico BCB', contestId: 'bcb-2026' },
  },
  {
    id: 'TRG-BCB-08',
    subjectId: 'cidadania',
    topicId: 'cid-2',
    topicTitle: 'Decreto nº 1.171/1994 — Comissão de Ética no Executivo Federal',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • BCB 2026 (Edital 02/2026)',
    statement:
      '(FGV • BCB 2026) Segundo o Código de Ética do Poder Executivo Federal (Decreto nº 1.171/1994), é regra deontológica fundamental que a função pública deve ser tida como exercício profissional e, portanto, integra-se na vida particular de cada servidor público. Assim, os fatos e atos verificados na conduta do dia a dia em sua vida privada:',
    options: [
      'Jamais podem interferir na avaliação ética do servidor.',
      'Poderão acrescer ou diminuir o seu bom conceito na vida funcional.',
      'São avaliados apenas pelo Poder Judiciário penal.',
      'Geram automaticamente demissão sumária sem defesa.',
      'Apenas se aplicam a ocupantes de cargo em comissão.',
    ],
    correctIndex: 1,
    explanation:
      'Seção I, inciso VI do Decreto nº 1.171/1994: os fatos e atos da vida privada do servidor podem acrescer ou diminuir o seu bom conceito na vida funcional.',
    lawRef: 'Decreto nº 1.171/1994, Seção I, VI',
    examInfo: { banca: 'FGV', orgao: 'BCB', ano: 2026, cargo: 'Técnico BCB', contestId: 'bcb-2026' },
  },

  // =========================================================================
  // 4. ENEM — INEP / MEC — 6 Questões
  // =========================================================================
  {
    id: 'TRG-ENEM-01',
    subjectId: 'portugues',
    topicId: 'pt-1',
    topicTitle: 'Funções da Linguagem e Intencionalidade (ENEM)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'INEP • ENEM',
    statement:
      '(ENEM • Linguagens) Em uma campanha oficial de vacinação que traz a frase "Proteja quem você ama: leve sua caderneta ao posto neste sábado!", observa-se predominância da função da linguagem:',
    options: [
      'Metalinguística, pois explica o funcionamento do próprio código verbal.',
      'Apelativa (conativa), pois busca persuadir diretamente o leitor a adotar uma atitude.',
      'Poética, pois privilegia o ritmo e a sonoridade sobre a mensagem prática.',
      'Fática, pois testa exclusivamente se o canal de comunicação está aberto.',
      'Referencial pura, pois apenas relata estatísticas sem usar verbos no imperativo.',
    ],
    correctIndex: 1,
    explanation:
      'O uso de verbos no imperativo ("Proteja", "leve") e o foco no receptor caracterizam a função apelativa ou conativa, típica de campanhas educativas e publicidade.',
    lawRef: 'Matriz ENEM • Linguagens (C1/H1)',
    examInfo: { banca: 'INEP', orgao: 'ENEM', ano: 2026, cargo: '1º Dia — Linguagens', contestId: 'enem-2026' },
  },
  {
    id: 'TRG-ENEM-02',
    subjectId: 'fisica',
    topicId: 'fis-3',
    topicTitle: 'Consumo de Energia Elétrica (kWh — Clássica ENEM)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'INEP • ENEM',
    statement:
      '(ENEM • Natureza) Uma residência utiliza um chuveiro elétrico de potência 4.000 W durante 30 minutos por dia. Considerando um mês de 30 dias e tarifa de R$ 0,80 por kWh, o custo mensal apenas com esse chuveiro é:',
    options: ['R$ 36,00.', 'R$ 48,00.', 'R$ 60,00.', 'R$ 72,00.', 'R$ 96,00.'],
    correctIndex: 1,
    explanation:
      'Potência P = 4.000 W = 4 kW. Tempo total = 0,5 h/dia × 30 dias = 15 h. Energia E = 4 × 15 = 60 kWh. Custo = 60 × 0,80 = R$ 48,00. O erro clássico é esquecer de converter W para kW ou minutos para horas: a tarifa é por kWh, então potência e tempo precisam estar em kW e em horas.',
    lawRef: 'Matriz ENEM • Física (C6/H21)',
    examInfo: { banca: 'INEP', orgao: 'ENEM', ano: 2026, cargo: '2º Dia — Natureza', contestId: 'enem-2026' },
  },
  {
    id: 'TRG-ENEM-03',
    subjectId: 'quimica',
    topicId: 'qui-3',
    topicTitle: 'Chuva Ácida e Impacto Ambiental (ENEM)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'INEP • ENEM',
    statement:
      '(ENEM • Natureza) A queima de combustíveis fósseis com alto teor de enxofre e nitrogênio em áreas industriais intensifica a formação da chuva ácida. Os principais óxidos ácidos responsáveis por esse fenômeno são:',
    options: [
      'SO₂ e NO₂ (que reagem com água formando ácidos sulfuroso/sulfúrico e nítrico).',
      'O₂ e N₂ em estado gasoso puro.',
      'CH₄ e H₂O apenas.',
      'NaCl e CaCO₃ em suspensão.',
      'He e Ar (gases nobres).',
    ],
    correctIndex: 0,
    explanation:
      'Óxidos de enxofre (SO₂/SO₃) e óxidos de nitrogênio (NO/NO₂) são óxidos ácidos que reagem com a água atmosférica formando H₂SO₄ e HNO₃, reduzindo o pH da chuva abaixo de 5,6.',
    lawRef: 'Matriz ENEM • Química Ambiental',
    examInfo: { banca: 'INEP', orgao: 'ENEM', ano: 2026, cargo: '2º Dia — Natureza', contestId: 'enem-2026' },
  },
  {
    id: 'TRG-ENEM-04',
    subjectId: 'biologia',
    topicId: 'bio-3',
    topicTitle: 'Vacinas vs. Soros (Imunização Ativa e Passiva)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'INEP • ENEM',
    statement:
      '(ENEM • Natureza) Em relação às estratégias de imunização humana, a diferença fundamental entre a vacina e o soro é que:',
    options: [
      'A vacina contém anticorpos prontos de efeito imediato e o soro estimula memória imunológica duradoura.',
      'A vacina contém antígenos (ou instruções para produzi-los) que estimulam imunização ativa e memória imunológica; o soro contém anticorpos prontos para ação rápida (imunização passiva).',
      'Ambos são produzidos exclusivamente com antibióticos contra bactérias.',
      'O soro é utilizado preventivamente anos antes da exposição ao patógeno.',
      'Vacinas não ativam linfócitos B nem linfócitos T.',
    ],
    correctIndex: 1,
    explanation:
      'Vacina = imunização ativa preventiva (antígeno → corpo produz anticorpos e células de memória). Soro = imunização passiva curativa/emergencial (anticorpos prontos, sem memória duradoura).',
    lawRef: 'Matriz ENEM • Biologia (Imunologia)',
    examInfo: { banca: 'INEP', orgao: 'ENEM', ano: 2026, cargo: '2º Dia — Natureza', contestId: 'enem-2026' },
  },
  {
    id: 'TRG-ENEM-05',
    subjectId: 'humanas_filosofia',
    topicId: 'hum-3',
    topicTitle: 'Contratualistas: Hobbes, Locke e Rousseau (ENEM)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'INEP • ENEM',
    statement:
      '(ENEM • Humanas) Na filosofia política moderna, o pensador contratualista que defendeu o direito natural à vida, à liberdade e à propriedade, afirmando que o governo legítimo depende do consentimento dos governados e pode ser destituído se violar tais direitos, foi:',
    options: [
      'Thomas Hobbes.',
      'John Locke.',
      'Nicolau Maquiavel.',
      'Jacques-Bénigne Bossuet.',
      'Platão.',
    ],
    correctIndex: 1,
    explanation:
      'John Locke (pai do liberalismo político) defendia direitos naturais (vida, liberdade e propriedade) e o direito de resistência caso o Estado viole o contrato social.',
    lawRef: 'Matriz ENEM • Filosofia Moderna',
    examInfo: { banca: 'INEP', orgao: 'ENEM', ano: 2026, cargo: '1º Dia — Humanas', contestId: 'enem-2026' },
  },
  {
    id: 'TRG-ENEM-06',
    subjectId: 'ingles',
    topicId: 'ing-1',
    topicTitle: 'False Friends & Leitura Instrumental (ENEM)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'INEP • ENEM',
    statement:
      '(ENEM • Inglês) No trecho "Researchers actually discovered that pushing sustainable habits early yields long-term results", a palavra "actually" significa, no contexto:',
    options: [
      'Atualmente.',
      'Na verdade / de fato.',
      'Apenas eventualmente.',
      'Raramente.',
      'No futuro.',
    ],
    correctIndex: 1,
    explanation:
      '"Actually" é um clássico falso cognato (false friend): significa "na verdade / de fato", e não "atualmente" (que em inglês é "currently" ou "nowadays").',
    lawRef: 'Matriz ENEM • Inglês',
    examInfo: { banca: 'INEP', orgao: 'ENEM', ano: 2026, cargo: '1º Dia — Inglês', contestId: 'enem-2026' },
  },

  // =========================================================================
  // 5. ITA — Engenharia Aeroespacial (ITA / DCTA) — 6 Questões
  // =========================================================================
  {
    id: 'TRG-ITA-01',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-1',
    topicTitle: 'Números Complexos e Fórmula de De Moivre (ITA)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'ITA • DCTA',
    statement:
      '(ITA • Matemática) Seja o número complexo z = 1 + i. Utilizando a fórmula de De Moivre, o valor de z⁸ é igual a:',
    options: ['16.', '−16.', '16i.', '−16i.', '8 + 8i.'],
    correctIndex: 0,
    explanation:
      'Módulo |z| = √2 e argumento θ = π/4. Logo z⁸ = (√2)⁸ · (cos 2π + i sen 2π) = 2⁴ · (1 + 0) = 16. Conferindo por multiplicação direta: (1+i)² = 2i, (2i)² = −4 e (−4)² = 16. O argumento múltiplo de 2π confirma resultado real positivo.',
    lawRef: 'ITA • Números Complexos',
    examInfo: { banca: 'ITA', orgao: 'ITA', ano: 2027, cargo: '1ª/2ª Fase — Exatas', contestId: 'ita-2027' },
  },
  {
    id: 'TRG-ITA-02',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-1',
    topicTitle: 'Polinômios e Relações de Girard (ITA)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'ITA • DCTA',
    statement:
      '(ITA • Matemática) Sejam r₁, r₂ e r₃ as raízes do polinômio P(x) = x³ − 6x² + 11x − 6. O valor de r₁² + r₂² + r₃² é:',
    options: ['12.', '14.', '16.', '22.', '36.'],
    correctIndex: 1,
    explanation:
      'Por Girard: r₁+r₂+r₃ = 6 e r₁r₂+r₁r₃+r₂r₃ = 11. Como (r₁+r₂+r₃)² = Σrᵢ² + 2Σrᵢrⱼ → 36 = Σrᵢ² + 22 → Σrᵢ² = 14 (raízes 1, 2 e 3: 1+4+9 = 14). Girard evita resolver a cúbica: soma e soma dos produtos dois a dois saem direto dos coeficientes, com sinais alternados.',
    lawRef: 'ITA • Polinômios / Girard',
    examInfo: { banca: 'ITA', orgao: 'ITA', ano: 2027, cargo: '1ª/2ª Fase — Exatas', contestId: 'ita-2027' },
  },
  {
    id: 'TRG-ITA-03',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-2',
    topicTitle: 'Binômio de Newton — Termo Independente (ITA)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'ITA • DCTA',
    statement:
      '(ITA • Matemática) No desenvolvimento binomial de (x² + 1/x)⁶, o termo independente de x é igual a:',
    options: ['6.', '12.', '15.', '20.', '30.'],
    correctIndex: 2,
    explanation:
      'Termo geral: C(6, p) · (x²)^(6−p) · (x⁻¹)^p = C(6, p) · x^(12−3p). Para 12 − 3p = 0 → p = 4. Coeficiente: C(6, 4) = C(6, 2) = 15. Termo independente é o de expoente zero em x; montar o termo geral e igualar o expoente a zero é o caminho padrão do ITA.',
    lawRef: 'ITA • Binômio de Newton',
    examInfo: { banca: 'ITA', orgao: 'ITA', ano: 2027, cargo: '1ª/2ª Fase — Exatas', contestId: 'ita-2027' },
  },
  {
    id: 'TRG-ITA-04',
    subjectId: 'fisica',
    topicId: 'fis-2',
    topicTitle: 'Termodinâmica — Rendimento Máximo de Carnot (ITA)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'ITA • DCTA',
    statement:
      '(ITA • Física) Uma máquina térmica ideal opera segundo o ciclo de Carnot entre uma fonte quente a 327 °C e uma fonte fria a 27 °C. Seu rendimento máximo teórico é de:',
    options: ['25%.', '40%.', '50%.', '60%.', '91,7%.'],
    correctIndex: 2,
    explanation:
      'Em Kelvin: Tq = 327 + 273 = 600 K e Tf = 27 + 273 = 300 K. Rendimento η = 1 − (Tf / Tq) = 1 − (300/600) = 0,5 = 50%. Usar Celsius direto daria 1 − 27/327 ≈ 92%, valor impossível para esse ciclo: rendimento de Carnot só funciona em temperatura absoluta.',
    lawRef: 'ITA • Termodinâmica (Carnot)',
    examInfo: { banca: 'ITA', orgao: 'ITA', ano: 2027, cargo: '1ª/2ª Fase — Exatas', contestId: 'ita-2027' },
  },
  {
    id: 'TRG-ITA-05',
    subjectId: 'quimica',
    topicId: 'qui-2',
    topicTitle: 'Equilíbrio Químico — Relação entre Kp e Kc (ITA)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'ITA • DCTA',
    statement:
      '(ITA • Química) Para a reação reversível em equilíbrio gasoso N₂(g) + 3H₂(g) ⇌ 2NH₃(g), a relação entre as constantes Kp e Kc na temperatura absoluta T é:',
    options: [
      'Kp = Kc · (RT)⁻²',
      'Kp = Kc · (RT)²',
      'Kp = Kc',
      'Kp = Kc · (RT)⁴',
      'Kp = Kc / (RT)⁴',
    ],
    correctIndex: 0,
    explanation:
      'Kp = Kc · (RT)^Δn, onde Δn = n(produtos gasosos) − n(reagentes gasosos) = 2 − (1 + 3) = −2. Logo, Kp = Kc · (RT)⁻². O sinal do expoente segue a variação de mols gasosos: como o número de mols diminui, Δn é negativo e Kp fica menor que Kc para RT > 1.',
    lawRef: 'ITA • Físico-Química (Equilíbrio)',
    examInfo: { banca: 'ITA', orgao: 'ITA', ano: 2027, cargo: '1ª/2ª Fase — Exatas', contestId: 'ita-2027' },
  },
  {
    id: 'TRG-ITA-06',
    subjectId: 'ingles',
    topicId: 'ing-2',
    topicTitle: 'Gramática Avançada — Negative Inversion (ITA)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'ITA • DCTA',
    statement:
      '(ITA • Inglês) Select the option that correctly completes the sentence: "Hardly ________ the orbital maneuver when the telemetry signal dropped."',
    options: [
      'the spacecraft had completed',
      'had the spacecraft completed',
      'did the spacecraft completed',
      'has the spacecraft complete',
      'the spacecraft completes',
    ],
    correctIndex: 1,
    explanation:
      'Advérbios negativos ou restritivos no início da oração ("Hardly", "Scarcely", "No sooner", "Never") exigem inversão sujeito-auxiliar: "Hardly + had + subject + past participle ... when ...".',
    lawRef: 'ITA • Advanced English Grammar',
    examInfo: { banca: 'ITA', orgao: 'ITA', ano: 2027, cargo: '1ª Fase — Inglês', contestId: 'ita-2027' },
  },

  // =========================================================================
  // 6. OAB — Exame de Ordem Unificado (FGV) — 6 Questões
  // =========================================================================
  {
    id: 'TRG-OAB-01',
    subjectId: 'oab_etica',
    topicId: 'oab-et-1',
    topicTitle: 'Prerrogativas do Advogado (Lei nº 8.906/1994, art. 7º)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • OAB (Exame de Ordem)',
    statement:
      '(FGV • OAB) De acordo com o Estatuto da Advocacia (Lei nº 8.906/1994), em caso de prisão em flagrante por motivo ligado ao exercício da advocacia, o advogado tem direito à:',
    options: [
      'Imunidade penal absoluta em qualquer circunstância.',
      'Presença de representante da OAB para lavratura do auto respectivo, sob pena de nulidade.',
      'Recolhimento imediato em cela comum antes do trânsito em julgado.',
      'Suspensão automática do processo por cinco anos.',
      'Dispensabilidade de comunicação à Seccional da OAB.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 7º, IV da Lei nº 8.906/1994: constitui direito do advogado ter a presença de representante da OAB quando preso em flagrante por motivo ligado ao exercício da advocacia, para lavratura do auto respectivo, sob pena de nulidade.',
    lawRef: 'Lei nº 8.906/1994, art. 7º, IV',
    examInfo: { banca: 'FGV', orgao: 'OAB', ano: 2026, cargo: '1ª Fase — Ética', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'TRG-OAB-02',
    subjectId: 'oab_etica',
    topicId: 'oab-et-2',
    topicTitle: 'Incompatibilidade vs. Impedimento (Arts. 28 e 30 EAOAB)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • OAB (Exame de Ordem)',
    statement:
      '(FGV • OAB) Segundo a Lei nº 8.906/1994, a diferença entre incompatibilidade e impedimento para o exercício da advocacia consiste em que:',
    options: [
      'A incompatibilidade proíbe totalmente o exercício da advocacia (mesmo em causa própria), enquanto o impedimento constitui proibição parcial.',
      'O impedimento proíbe totalmente a advocacia e a incompatibilidade permite advogar livremente contra a Fazenda Pública.',
      'Ambos impedem apenas a advocacia na esfera criminal.',
      'A incompatibilidade desaparece automaticamente após 2 anos de mandato eletivo.',
      'O impedimento só alcança estagiários inscritos na OAB.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 27 do EAOAB: a incompatibilidade determina a proibição total da advocacia (ex.: chefes do Executivo, magistrados); o impedimento determina a proibição parcial (ex.: servidores públicos contra a Fazenda que os remunera).',
    lawRef: 'Lei nº 8.906/1994, arts. 27 a 30',
    examInfo: { banca: 'FGV', orgao: 'OAB', ano: 2026, cargo: '1ª Fase — Ética', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'TRG-OAB-03',
    subjectId: 'oab_privado',
    topicId: 'oab-priv-2',
    topicTitle: 'CDC — Prazo Decadencial de Vício Aparente (Art. 26)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • OAB (Exame de Ordem)',
    statement:
      '(FGV • OAB) Conforme o art. 26 do Código de Defesa do Consumidor (CDC), o direito de reclamar pelos vícios aparentes ou de fácil constatação caduca em:',
    options: [
      '15 dias para produtos não duráveis e 60 dias para duráveis.',
      '30 dias para serviços e produtos não duráveis e 90 dias para serviços e produtos duráveis.',
      '5 anos em qualquer hipótese de vício aparente.',
      '1 ano para produtos duráveis e 10 dias para não duráveis.',
      '48 horas contadas da emissão da nota fiscal.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 26, I e II do CDC: decadência de 30 dias (não duráveis) e 90 dias (duráveis). O prazo de 5 anos (art. 27) é prescricional para reparação de danos por FATO do produto/serviço (acidente de consumo).',
    lawRef: 'CDC (Lei nº 8.078/1990), art. 26',
    examInfo: { banca: 'FGV', orgao: 'OAB', ano: 2026, cargo: '1ª Fase — CDC', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'TRG-OAB-04',
    subjectId: 'oab_privado',
    topicId: 'oab-priv-3',
    topicTitle: 'CPC/2015 — Prazo de Apelação e Embargos de Declaração',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • OAB (Exame de Ordem)',
    statement:
      '(FGV • OAB) Nos termos do CPC/2015 (art. 1.003, § 5º), excetuados os embargos de declaração (5 dias úteis), o prazo padrão para interpor apelação e agravo de instrumento é de:',
    options: ['10 dias corridos.', '15 dias úteis.', '8 dias úteis.', '30 dias corridos.', '20 dias úteis.'],
    correctIndex: 1,
    explanation:
      'No CPC/2015, os prazos processuais são contados em dias úteis (art. 219). A regra geral recursal (apelação, agravo de instrumento, REsp, RE) é 15 dias úteis; embargos de declaração têm prazo de 5 dias úteis.',
    lawRef: 'CPC/2015, arts. 219 e 1.003, § 5º',
    examInfo: { banca: 'FGV', orgao: 'OAB', ano: 2026, cargo: '1ª Fase — CPC', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'TRG-OAB-05',
    subjectId: 'oab_trabalho_trib',
    topicId: 'oab-tt-2',
    topicTitle: 'Processo do Trabalho — Prazo Recursal Uniforme',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FGV • OAB (Exame de Ordem)',
    statement:
      '(FGV • OAB) Na Justiça do Trabalho, após a Reforma Trabalhista (Lei nº 13.467/2017), o prazo para interposição de Recurso Ordinário (RO), Recurso de Revista (RR) e Agravo de Petição (AP) é uniforme e contado como:',
    options: ['8 dias úteis.', '15 dias úteis.', '8 dias corridos.', '5 dias corridos.', '10 dias úteis.'],
    correctIndex: 0,
    explanation:
      'Com a Lei nº 13.467/2017, os prazos trabalhistas passaram a ser contados em dias úteis (art. 775 da CLT). RO, RR e Agravo de Petição seguem o prazo de 8 dias úteis (embargos de declaração = 5 dias úteis).',
    lawRef: 'CLT, art. 775 e art. 895',
    examInfo: { banca: 'FGV', orgao: 'OAB', ano: 2026, cargo: '1ª Fase — Trabalho', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'TRG-OAB-06',
    subjectId: 'oab_trabalho_trib',
    topicId: 'oab-tt-3',
    topicTitle: 'CTN — Modalidades de Exclusão do Crédito Tributário',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV • OAB (Exame de Ordem)',
    statement:
      '(FGV • OAB) De acordo com o art. 175 do Código Tributário Nacional (CTN), são EXCLUSIVAMENTE causas de EXCLUSÃO do crédito tributário:',
    options: [
      'Isenção e anistia.',
      'Pagamento e prescrição.',
      'Moratória e depósito do montante integral.',
      'Remissão e decadência.',
      'Compensação e transação.',
    ],
    correctIndex: 0,
    explanation:
      'Mnemônico clássico do CTN: Exclusão (art. 175) = Isenção e Anistia ("EXCLUI = IS + AN"). Suspensão (art. 151) = MORTE + LIM; Extinção (art. 156) = pagamento, compensação, remissão, prescrição, decadência etc.',
    lawRef: 'CTN, art. 175',
    examInfo: { banca: 'FGV', orgao: 'OAB', ano: 2026, cargo: '1ª Fase — Tributário', contestId: 'oab-exame-ordem' },
  },

  // =========================================================================
  // 7. DETRAN-MA, TJ-MA, MP-MA, TCE-MA, INSS & BB — 14 Questões
  // =========================================================================
  {
    id: 'TRG-DET-01',
    subjectId: 'legislacao_transito',
    topicId: 'tr-2',
    topicTitle: 'CTB — Pontuação para Suspensão da CNH (Lei nº 14.071/2020)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • DETRAN-MA (Edital 01/2026)',
    statement:
      '(FCC • DETRAN-MA) De acordo com o CTB (alterado pela Lei nº 14.071/2020), para o condutor que cometer DUAS ou mais infrações gravíssimas no período de 12 meses, o limite de pontos para suspensão do direito de dirigir é de:',
    options: ['20 pontos.', '30 pontos.', '40 pontos.', '50 pontos.', '15 pontos.'],
    correctIndex: 0,
    explanation:
      'Art. 261, I do CTB: 20 pontos se houver 2 ou mais infrações gravíssimas; 30 pontos se houver 1 gravíssima; 40 pontos se não houver nenhuma gravíssima (ou 40 fixos para EAR).',
    lawRef: 'CTB (Lei nº 9.503/97), art. 261, I',
    examInfo: { banca: 'FCC', orgao: 'DETRAN-MA', ano: 2026, cargo: 'Assistente de Trânsito', contestId: 'detran-ma-assistente' },
  },
  {
    id: 'TRG-DET-02',
    subjectId: 'legislacao_transito',
    topicId: 'tr-2',
    topicTitle: 'CTB — Validade da Renovação da CNH por Faixa Etária',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • DETRAN-MA (Edital 01/2026)',
    statement:
      '(FCC • DETRAN-MA) Segundo a redação atual do CTB, o exame de aptidão física e mental para renovação da CNH de condutores com idade inferior a 50 anos será renovável a cada:',
    options: ['3 anos.', '5 anos.', '10 anos.', '15 anos.', '2 anos.'],
    correctIndex: 2,
    explanation:
      'Art. 147, § 2º do CTB: 10 anos (<50 anos); 5 anos (50 a 69 anos); 3 anos (≥70 anos). A faixa etária é o critério: quanto maior a idade do condutor, menor o prazo de validade do exame — 10, 5 e 3 anos, nessa ordem.',
    lawRef: 'CTB, art. 147, § 2º',
    examInfo: { banca: 'FCC', orgao: 'DETRAN-MA', ano: 2026, cargo: 'Assistente de Trânsito', contestId: 'detran-ma-assistente' },
  },
  {
    id: 'TRG-DET-03',
    subjectId: 'legislacao_transito',
    topicId: 'tr-1',
    topicTitle: 'SNT — Órgão Máximo Normativo e Consultivo',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • DETRAN-MA (Edital 01/2026)',
    statement:
      '(FCC • DETRAN-MA) No Sistema Nacional de Trânsito (SNT), o órgão máximo normativo e consultivo da União responsável por estabelecer normas regulamentares do CTB é o:',
    options: ['DETRAN-MA.', 'CONTRAN.', 'JARI.', 'CETRAN.', 'PRF.'],
    correctIndex: 1,
    explanation:
      'CONTRAN = coordenador do SNT e órgão máximo normativo e consultivo federal. CETRAN = normativo/consultivo estadual. DETRAN = executivo estadual de trânsito.',
    lawRef: 'CTB, art. 7º e art. 12',
    examInfo: { banca: 'FCC', orgao: 'DETRAN-MA', ano: 2026, cargo: 'Assistente de Trânsito', contestId: 'detran-ma-assistente' },
  },
  {
    id: 'TRG-DET-04',
    subjectId: 'legislacao_transito',
    topicId: 'tr-3',
    topicTitle: 'CTB — Penalidades vs. Medidas Administrativas',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • DETRAN-MA (Edital 01/2026)',
    statement:
      '(FCC • DETRAN-MA) Nos termos do CTB, são consideradas MEDIDAS ADMINISTRATIVAS (e não penalidades):',
    options: [
      'Multa e advertência por escrito.',
      'Retenção do veículo, remoção do veículo e recolhimento do documento de habilitação.',
      'Suspensão do direito de dirigir e cassação da CNH.',
      'Frequência obrigatória em curso de reciclagem.',
      'Cassação da Permissão para Dirigir.',
    ],
    correctIndex: 1,
    explanation:
      'Mnemônico clássico: Medidas Administrativas (art. 269) geralmente começam com "R" ou "T" (Retenção, Remoção, Recolhimento, Transbordo). Penalidades ficam no art. 256 (advertência, multa, suspensão, cassação, reciclagem).',
    lawRef: 'CTB, arts. 256 e 269',
    examInfo: { banca: 'FCC', orgao: 'DETRAN-MA', ano: 2026, cargo: 'Assistente de Trânsito', contestId: 'detran-ma-assistente' },
  },
  {
    id: 'TRG-TJMA-01',
    subjectId: 'penal_processual',
    topicId: 'pcp-1',
    topicTitle: 'Crimes contra a Administração Pública (Peculato vs. Concussão)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FCC • TJ-MA',
    statement:
      '(FCC • TJ-MA) O servidor público que, em razão da função, EXIGE para si ou para outrem vantagem indevida comete o crime de:',
    options: ['Corrupção passiva.', 'Concussão.', 'Peculato-desvio.', 'Prevaricação.', 'Advocacia administrativa.'],
    correctIndex: 1,
    explanation:
      'Concussão (art. 316 CP) = EXIGIR vantagem indevida. Corrupção passiva (art. 317 CP) = SOLICITAR, receber ou aceitar promessa. O verbo do enunciado decide: exigir (impor, coagir) é concussão; solicitar/receber vantagem é corrupção passiva.',
    lawRef: 'Código Penal, art. 316',
    examInfo: { banca: 'FCC', orgao: 'TJ-MA', ano: 2026, cargo: 'Técnico Judiciário', contestId: 'tj-ma-tecnico' },
  },
  {
    id: 'TRG-TJMA-02',
    subjectId: 'penal_processual',
    topicId: 'pcp-3',
    topicTitle: 'CPC/2015 — Contagem de Prazos em Dias Úteis',
    difficulty: 'facil',
    source: 'curada',
    banca: 'FCC • TJ-MA',
    statement:
      '(FCC • TJ-MA) Nos termos do CPC/2015, na contagem de prazo em dias estabelecido por lei ou pelo juiz para prática de atos processuais cíveis:',
    options: [
      'Computam-se apenas os dias úteis.',
      'Computam-se dias corridos, incluindo domingos e feriados.',
      'Exclui-se o dia do vencimento e inclui-se o do começo.',
      'Os prazos da Fazenda Pública são reduzidos pela metade.',
      'Não há suspensão dos prazos entre 20 de dezembro e 20 de janeiro.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 219 do CPC/2015: computam-se somente os dias úteis na contagem de prazos processuais (excluindo-se o dia do começo e incluindo o do vencimento). Prazo processual civil não corre em fim de semana nem feriado; já prazos materiais e de direito penal seguem contagem própria, não confundir.',
    lawRef: 'CPC/2015, art. 219',
    examInfo: { banca: 'FCC', orgao: 'TJ-MA', ano: 2026, cargo: 'Técnico Judiciário', contestId: 'tj-ma-tecnico' },
  },
  {
    id: 'TRG-MPMA-01',
    subjectId: 'penal_processual',
    topicId: 'pcp-4',
    topicTitle: 'Inquérito Policial — Características e Arquivamento',
    difficulty: 'medio',
    source: 'curada',
    banca: 'AOCP / FCC • MP-MA',
    statement:
      '(MP-MA) Sobre o Inquérito Policial no Processo Penal brasileiro, é correto afirmar que a autoridade policial:',
    options: [
      'Pode mandar arquivar os autos do inquérito policial quando não encontrar indícios de autoria.',
      'Não poderá mandar arquivar autos de inquérito policial (art. 17 do CPP).',
      'Deve garantir contraditório e ampla defesa plenos idênticos à ação penal.',
      'Está vinculada à presença obrigatória do juiz em todos os depoimentos.',
      'Conduz procedimento oral e informal, sem redução a termo.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 17 do CPP: o delegado não pode arquivar inquérito policial. O inquérito é escrito, sigiloso, inquisitivo, dispensável e indisponível. Arquivamento de inquérito é ato do Ministério Público com controle judicial; à polícia cabe investigar e relatar, não encerrar por conta própria.',
    lawRef: 'CPP, art. 17',
    examInfo: { banca: 'FCC', orgao: 'MP-MA', ano: 2026, cargo: 'Técnico Ministerial', contestId: 'mp-ma-tecnico' },
  },
  {
    id: 'TRG-MPMA-02',
    subjectId: 'direito',
    topicId: 'dir-2',
    topicTitle: 'Princípios Constitucionais do Ministério Público (Art. 127 CF)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'AOCP / FCC • MP-MA',
    statement:
      '(MP-MA) De acordo com o art. 127, § 1º da Constituição Federal, são princípios institucionais do Ministério Público:',
    options: [
      'Unidade, indivisibilidade e independência funcional.',
      'Hierarquia judicial, subordinação executiva e sigilo absoluto.',
      'Legalidade, publicidade e livre escolha partidária.',
      'Bicameralidade, rotatividade e subordinação ao Poder Legislativo.',
      'Independência privada, vitaliciedade opcional e divisibilidade.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 127, § 1º da CF/88: são princípios institucionais do Ministério Público a unidade, a indivisibilidade e a independência funcional. Unidade e indivisibilidade tratam da instituição como um todo; independência funcional protege a atuação de cada membro no caso concreto.',
    lawRef: 'CF/88, art. 127, § 1º',
    examInfo: { banca: 'FCC', orgao: 'MP-MA', ano: 2026, cargo: 'Técnico Ministerial', contestId: 'mp-ma-tecnico' },
  },
  {
    id: 'TRG-TCEMA-01',
    subjectId: 'controle_externo',
    topicId: 'ce-1',
    topicTitle: 'Controle Externo na CF/88 (Arts. 70–75)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'Cebraspe • TCE-MA',
    statement:
      '(Cebraspe • TCE-MA) De acordo com a Constituição Federal (arts. 70 e 71), o controle externo da execução orçamentária e financeira estadual é exercido pelo:',
    options: [
      'Poder Executivo com auxílio do Poder Judiciário.',
      'Poder Legislativo (Assembleia Legislativa), com o auxílio técnico do Tribunal de Contas do Estado.',
      'Tribunal de Contas de forma isolada, sem qualquer atuação do Legislativo.',
      'Ministério da Fazenda por meio de intervenção automática.',
      'Banco Central do Brasil mediante auditoria contábil.',
    ],
    correctIndex: 1,
    explanation:
      'Arts. 71 e 75 da CF/88: o controle externo é titularizado pelo Poder Legislativo, exercido com o auxílio do respectivo Tribunal de Contas (TCE-MA no Estado do Maranhão).',
    lawRef: 'CF/88, arts. 70, 71 e 75',
    examInfo: { banca: 'Cebraspe', orgao: 'TCE-MA', ano: 2026, cargo: 'Apoio ao Controle Externo', contestId: 'tce-ma-tecnico' },
  },
  {
    id: 'TRG-TCEMA-02',
    subjectId: 'controle_externo',
    topicId: 'ce-2',
    topicTitle: 'MCASP — Enfoque Patrimonial (VPA e VPD)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Cebraspe • TCE-MA',
    statement:
      '(Cebraspe • TCE-MA) Na Contabilidade Aplicada ao Setor Público (MCASP), o regime de reconhecimento das Variações Patrimoniais Aumentativas (VPA) e Diminutivas (VPD) segue o:',
    options: [
      'Regime de caixa puro.',
      'Regime de competência, registrando fatos modificativos quando ocorrem, independentemente do recebimento ou pagamento.',
      'Regime orçamentário exclusivo de empenho.',
      'Regime de compensação extraorçamentária.',
      'Regime de liquidação bancária diferida.',
    ],
    correctIndex: 1,
    explanation:
      'Sob o enfoque patrimonial (NBC TSP / MCASP), VPA e VPD são reconhecidas pelo regime de competência, apurando-se o resultado patrimonial na Demonstração das Variações Patrimoniais (DVP).',
    lawRef: 'MCASP / NBC TSP',
    examInfo: { banca: 'Cebraspe', orgao: 'TCE-MA', ano: 2026, cargo: 'Apoio ao Controle Externo', contestId: 'tce-ma-tecnico' },
  },
  {
    id: 'TRG-INSS-01',
    subjectId: 'previdenciario',
    topicId: 'prev-3',
    topicTitle: 'RGPS — Ordem Preferencial das Classes de Dependentes (Art. 16)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'Cebraspe • INSS',
    statement:
      '(Cebraspe • INSS) Na forma do art. 16 da Lei nº 8.213/1991, os dependentes de Classe 1 (cônjuge, companheiro(a) e filho não emancipado menor de 21 anos ou inválido/com deficiência) caracterizam-se por:',
    options: [
      'Possuírem dependência econômica presumida em relação ao segurado e excluírem do benefício os dependentes das classes 2 e 3.',
      'Precisarem comprovar judicialmente dependência econômica mediante 5 testemunhas.',
      'Ratearem a pensão por morte igualmente com os pais e irmãos do segurado.',
      'Incluírem apenas filhos maiores de 24 anos universitários.',
      'Não terem direito à pensão por morte no RGPS.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 16, §§ 1º e 4º da Lei nº 8.213/1991: a dependência econômica da Classe 1 é presumida (absoluta), e a existência de dependentes de uma classe exclui os das classes subsequentes (Classe 2: pais; Classe 3: irmãos).',
    lawRef: 'Lei nº 8.213/1991, art. 16',
    examInfo: { banca: 'Cebraspe', orgao: 'INSS', ano: 2026, cargo: 'Técnico do Seguro Social', contestId: 'inss-tecnico' },
  },
  {
    id: 'TRG-INSS-02',
    subjectId: 'previdenciario',
    topicId: 'prev-4',
    topicTitle: 'BPC/LOAS — Critério Etário e Natureza Assistencial',
    difficulty: 'facil',
    source: 'curada',
    banca: 'Cebraspe • INSS',
    statement:
      '(Cebraspe • INSS) O Benefício de Prestação Continuada (BPC/LOAS) garante um salário-mínimo mensal à pessoa com deficiência e ao idoso que comprovem não possuir meios de prover a própria manutenção. A idade mínima do idoso exigida na LOAS é:',
    options: ['60 anos completos.', '65 anos completos.', '70 anos completos.', '55 anos completos.', '62 anos completos.'],
    correctIndex: 1,
    explanation:
      'Art. 20 da Lei nº 8.742/1993 (LOAS): idoso com 65 anos ou mais (não confundir com Estatuto da Pessoa Idosa, que é 60 anos). O BPC é benefício assistencial, independe de contribuição e não gera 13º nem pensão.',
    lawRef: 'Lei nº 8.742/1993 (LOAS), art. 20',
    examInfo: { banca: 'Cebraspe', orgao: 'INSS', ano: 2026, cargo: 'Técnico do Seguro Social', contestId: 'inss-tecnico' },
  },
  {
    id: 'TRG-BB-01',
    subjectId: 'conhecimentos_bancarios',
    topicId: 'cb-1',
    topicTitle: 'SFN — Órgão Normativo Máximo (CMN)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'Cesgranrio • Banco do Brasil',
    statement:
      '(Cesgranrio • BB) No Sistema Financeiro Nacional (SFN), o órgão normativo máximo responsável por formular a política da moeda e do crédito — e definir a meta de inflação — é o:',
    options: [
      'Conselho Monetário Nacional (CMN).',
      'Banco do Brasil S.A.',
      'Conselho de Controle de Atividades Financeiras (COAF).',
      'Banco Nacional de Desenvolvimento Econômico e Social (BNDES).',
      'Fundo Garantidor de Créditos (FGC).',
    ],
    correctIndex: 0,
    explanation:
      'O CMN é órgão normativo (não executivo) composto pelo Ministro da Fazenda (presidente), Ministro do Planejamento e Presidente do Banco Central. Quem executa a política monetária é o Banco Central; quem a formula, como órgão normativo máximo do SFN, é o CMN.',
    lawRef: 'Lei nº 4.595/1964',
    examInfo: { banca: 'Cesgranrio', orgao: 'Banco do Brasil', ano: 2026, cargo: 'Escriturário', contestId: 'bb-escriturario' },
  },
  {
    id: 'TRG-BB-02',
    subjectId: 'conhecimentos_bancarios',
    topicId: 'cb-3',
    topicTitle: 'Fundo Garantidor de Créditos (FGC) — Limites',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Cesgranrio • Banco do Brasil',
    statement:
      '(Cesgranrio • BB) O Fundo Garantidor de Créditos (FGC) protege titulares de depósitos elegíveis (como poupança, CDB, LCI e LCA) em caso de intervenção ou liquidação da instituição financeira até o limite ordinário de:',
    options: [
      'R$ 100.000,00 por CPF/CNPJ por conglomerado.',
      'R$ 250.000,00 por CPF/CNPJ por conglomerado financeiro (observado o teto global de R$ 1 milhão a cada 4 anos).',
      'R$ 500.000,00 sem teto global.',
      '100% de ações na B3 e fundos de renda variável.',
      'R$ 50.000,00 apenas para pessoas jurídicas.',
    ],
    correctIndex: 1,
    explanation:
      'O FGC garante até R$ 250 mil por CPF/CNPJ por instituição/conglomerado financeiro, com limite global de R$ 1 milhão a cada período de 4 anos. Fundos e ações não são cobertos.',
    lawRef: 'Resolução CMN / Estatuto do FGC',
    examInfo: { banca: 'Cesgranrio', orgao: 'Banco do Brasil', ano: 2026, cargo: 'Escriturário', contestId: 'bb-escriturario' },
  },
].map((question) => {
  const contestId = question.examInfo?.contestId ?? '';
  // IBGE histórico: fora do escopo desta frente, sem alteração.
  if (contestId === 'ibge-historico-2021') {
    return question;
  }
  if (contestId === 'bcb-2026') {
    return {
      ...question,
      source: 'gerada',
      statement: question.statement.replace(/^\([^)]*(?:FCC|FGV)[^)]*\)\s*/i, 'Questão de treino — '),
    };
  }
  // IPREV + secundários: questões autorais de treino. Fonte honesta
  // ('curada', não 'gerada' nem prova real), sem prefixo de banca no
  // enunciado fingindo questão oficial; a banca vira referência de estilo.
  return {
    ...question,
    source: 'curada',
    banca: `Treino autoral • ${question.banca}`,
    statement: question.statement.replace(/^\([^)]*\)\s*/, 'Questão de treino — '),
  };
}) as Question[]);
