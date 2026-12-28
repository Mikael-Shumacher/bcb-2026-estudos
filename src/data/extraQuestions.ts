import { Difficulty, Question, SubjectId } from '../types';

/**
 * Gerador determinístico de 7.200 questões inéditas comentadas (1.200 por disciplina)
 * para as 6 disciplinas de Concursos do Maranhão (IPREV-MA, TJ-MA, MP-MA, TCE-MA, DETRAN-MA)
 * e Carreiras Nível Médio / Direito / Bancárias.
 */

function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffleWithCorrect(
  rng: () => number,
  correct: string,
  distractors: string[]
): { options: [string, string, string, string, string]; correctIndex: number } {
  const unique: string[] = [];
  for (const d of distractors) {
    if (d !== correct && !unique.includes(d)) unique.push(d);
    if (unique.length === 4) break;
  }
  while (unique.length < 4) unique.push(`Nenhuma das alternativas anteriores (${unique.length + 1}).`);
  const items = [correct, ...unique];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return { options: items as [string, string, string, string, string], correctIndex: items.indexOf(correct) };
}

const MA_CITIES = ['São Luís/MA', 'Imperatriz/MA', 'Caxias/MA', 'Timon/MA', 'Bacabal/MA', 'Balsas/MA', 'Pinheiro/MA', 'Santa Inês/MA'];
const PERSONS = ['Ana', 'Bruno', 'Carla', 'Daniel', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique', 'Larissa', 'Marcos'];

export function generateExtraSubjectQuestion(
  subjectId: SubjectId,
  index: number,
  rng: () => number
): Question {
  const diff: Difficulty = index % 3 === 0 ? 'facil' : index % 3 === 1 ? 'medio' : 'dificil';
  const city = pick(rng, MA_CITIES);
  const person = pick(rng, PERSONS);

  if (subjectId === 'previdenciario') {
    const id = `GEN-PREV-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 6;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'A Previdência Social tem caráter contributivo e filiação obrigatória, enquanto Saúde e Assistência independem de contribuição.',
        [
          'A Assistência Social exige carência mínima de 12 contribuições mensais para pagamento do BPC/LOAS.',
          'A Saúde pública é restrita aos segurados contribuintes do RGPS e do RPPS.',
          'A Seguridade Social compreende Previdência, Educação e Segurança Pública.',
          'O RPPS abrange exclusivamente empregados celetistas de empresas privadas.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'prev-1',
        topicTitle: 'Seguridade Social na CF/88',
        difficulty: diff,
        source: 'gerada',
        banca: 'FCC / Cebraspe (IPREV-MA)',
        statement: `Durante capacitação no IPREV-MA em ${city}, ${person} analisa o tripé constitucional da Seguridade Social (arts. 194–204 da CF/88). Assinale a afirmativa correta:`,
        options,
        correctIndex,
        explanation: 'Art. 194, 196, 201 e 203 da CF/88: Saúde (todos, sem contribuição), Assistência (quem necessitar, sem contribuição) e Previdência (contributiva e obrigatória).',
        lawRef: 'CF/88, arts. 194 a 204',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Aposentadorias e pensão por morte.',
        [
          'Aposentadorias, pensão por morte, auxílio-doença e salário-maternidade.',
          'Auxílio-reclusão, salário-família e seguro-desemprego.',
          'Apenas pensão por morte e auxílio-acidente.',
          'Benefício de Prestação Continuada (BPC) e aposentadoria especial.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'prev-2',
        topicTitle: 'RPPS & IPREV-MA / FEPA',
        difficulty: diff,
        source: 'gerada',
        banca: 'FCC (IPREV-MA)',
        statement: `Nos termos da Emenda Constitucional nº 103/2019, o rol de benefícios custeados diretamente pelo RPPS (como o FEPA gerido pelo IPREV-MA) fica limitado a:`,
        options,
        correctIndex,
        explanation: 'EC 103/2019, art. 9º, § 2º: o rol de benefícios dos regimes próprios de previdência social fica limitado às aposentadorias e à pensão por morte.',
        lawRef: 'EC nº 103/2019, art. 9º, § 2º',
      };
    }
    if (kind === 2) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Trabalhadores, empregadores, aposentados e Governo (gestão quadripartite).',
        [
          'União, Estados, Distrito Federal e Municípios.',
          'Poder Executivo, Poder Legislativo, Poder Judiciário e Tribunal de Contas.',
          'Sindicatos patronais, bancos públicos, servidores e OAB.',
          'Apenas representantes do Governo e dos empregadores.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'prev-1',
        topicTitle: 'Princípios da Seguridade Social',
        difficulty: diff,
        source: 'gerada',
        banca: 'FCC / Cebraspe',
        statement: `Conforme o art. 194, parágrafo único, VII da CF/88, o caráter democrático e descentralizado da administração da Seguridade Social ocorre mediante gestão quadripartite com participação de:`,
        options,
        correctIndex,
        explanation: 'Gestão quadripartite reúne trabalhadores, empregadores, aposentados e Governo nos órgãos colegiados.',
        lawRef: 'CF/88, art. 194, parágrafo único, VII',
      };
    }
    if (kind === 3) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Vincula-se obrigatoriamente ao Regime Geral de Previdência Social (RGPS / INSS).',
        [
          'Vincula-se ao Regime Próprio de Previdência Social (RPPS / IPREV-MA).',
          'É isento de contribuição previdenciária por não possuir vínculo efetivo.',
          'Pode escolher livremente entre contribuir para o RPPS ou não contribuir.',
          'Integra automaticamente a previdência complementar fechada como único regime.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'prev-2',
        topicTitle: 'Filiação ao RPPS x RGPS',
        difficulty: diff,
        source: 'gerada',
        banca: 'FCC (IPREV-MA)',
        statement: `${person} foi nomeado(a) exclusivamente para cargo em comissão na administração estadual em ${city}, sem ocupar cargo efetivo. Quanto ao regime previdenciário, ${person}:`,
        options,
        correctIndex,
        explanation: 'Art. 40, § 13 da CF/88: ao agente público ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração aplica-se o RGPS.',
        lawRef: 'CF/88, art. 40, § 13',
      };
    }
    if (kind === 4) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Cônjuge, companheiro(a) e filho não emancipado menor de 21 anos ou inválido/com deficiência.',
        [
          'Pais e irmãos menores de 21 anos, com dependência econômica presumida.',
          'Apenas os filhos menores de 18 anos, excluindo o cônjuge.',
          'Qualquer parente até 3º grau indicado em testamento particular.',
          'Irmãos maiores de 21 anos desde que residam no mesmo município.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'prev-3',
        topicTitle: 'Dependentes no RGPS (Lei 8.213/91)',
        difficulty: diff,
        source: 'gerada',
        banca: 'Cebraspe / FCC',
        statement: `De acordo com o art. 16 da Lei nº 8.213/1991, pertencem à 1ª classe de dependentes do RGPS (com dependência econômica presumida):`,
        options,
        correctIndex,
        explanation: 'Classe 1 (dependência presumida): cônjuge, companheiro(a) e filho não emancipado menor de 21 anos ou inválido/com deficiência intelectual, mental ou grave.',
        lawRef: 'Lei nº 8.213/1991, art. 16, I',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Nenhum benefício ou serviço da seguridade social poderá ser criado, majorado ou estendido sem a correspondente fonte de custeio total.',
      [
        'Todo benefício assistencial exige pelo menos 60 contribuições prévias ao FEPA.',
        'Os servidores efetivos não podem averbar tempo contribuído no RGPS.',
        'O valor da pensão por morte no RGPS pode ser inferior a 1 salário mínimo mesmo quando substitui a renda familiar.',
        'A União responde subsidiariamente apenas pelos benefícios dos municípios com mais de 500 mil habitantes.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'prev-4',
      topicTitle: 'Regra da Contrapartida',
      difficulty: diff,
      source: 'gerada',
      banca: 'FCC / Cebraspe',
      statement: `Sobre o princípio constitucional da precedência da fonte de custeio (regra da contrapartida, art. 195, § 5º, CF/88), assinale a opção correta:`,
      options,
      correctIndex,
      explanation: 'Art. 195, § 5º da CF/88: nenhum benefício ou serviço da seguridade social poderá ser criado, majorado ou estendido sem a correspondente fonte de custeio total.',
      lawRef: 'CF/88, art. 195, § 5º',
    };
  }

  if (subjectId === 'historia_geo_ma') {
    const id = `GEN-MA-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 5;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Contra o monopólio da Companhia de Comércio do Maranhão e contra a atuação dos jesuítas sobre a mão de obra indígena.',
        [
          'Pela criação imediata do Polo Industrial de Imperatriz na década de 1680.',
          'Em defesa da permanência da França Equinocial na Ilha de São Luís.',
          'Contra a construção da Estrada de Ferro Carajás.',
          'Pela transferência da capital do Estado para Balsas.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ma-1',
        topicTitle: 'História do Maranhão — Revolta de Beckman',
        difficulty: diff,
        source: 'gerada',
        banca: 'FCC (Unificado MA)',
        statement: `Ocorrida em São Luís em 1684, a Revolta de Beckman (liderada por Manuel Beckman) eclodiu principalmente:`,
        options,
        correctIndex,
        explanation: 'A Revolta de Beckman (1684) expressou a insatisfação dos colonos maranhenses com os preços e o monopólio da Companhia de Comércio e com a proibição jesuítica à escravização indígena.',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'A Guerra da Balaiada (1838–1841), reprimida por Luís Alves de Lima e Silva (futuro Duque de Caxias).',
        [
          'A Revolução Farroupilha, iniciada em Alcântara.',
          'A Sabinada, liderada por Gonçalves Dias em Caxias.',
          'A Revolta da Vacina, ocorrida em Tutóia.',
          'A Inconfidência Maranhense de 1930.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ma-2',
        topicTitle: 'Balaiada no Maranhão',
        difficulty: diff,
        source: 'gerada',
        banca: 'FCC (Unificado MA)',
        statement: `Movimento popular do Período Regencial no Maranhão que reuniu vaqueiros, artesãos e quilombolas (como Raimundo Gomes, Manuel "Balaio" e Preto Cosme):`,
        options,
        correctIndex,
        explanation: 'A Balaiada (1838–1841) foi sufocada pelas tropas imperiais comandadas por Luís Alves de Lima e Silva, que recebeu o título de Barão de Caxias.',
      };
    }
    if (kind === 2) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Complexo Portuário do Itaqui (São Luís) integrado à Estrada de Ferro Carajás e à Ferrovia Norte-Sul.',
        [
          'Porto de Tutóia integrado à Hidrovia do Rio São Francisco.',
          'Porto Fluvial de Carolina ligado à Transamazônica.',
          'Terminal Marítimo de Balsas no extremo sul do estado.',
          'Aeroporto de Alcântara como único escoadouro da soja.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ma-4',
        topicTitle: 'Logística e Economia do Maranhão',
        difficulty: diff,
        source: 'gerada',
        banca: 'FCC (Unificado MA)',
        statement: `O principal corredor logístico de exportação de minério de ferro e grãos do MATOPIBA pelo litoral maranhense articula o:`,
        options,
        correctIndex,
        explanation: 'O Complexo Portuário do Itaqui (e Terminal da Ponta da Madeira) em São Luís conecta a Estrada de Ferro Carajás e a Ferrovia Norte-Sul ao mercado global.',
      };
    }
    if (kind === 3) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Mata dos Cocais (palmeiras de babaçu e carnaúba), em transição entre Amazônia e Cerrado/Caatinga.',
        [
          'Pampas Gaúchos, predominantes no norte da ilha de Upaon-Açu.',
          'Mata de Araucárias, típica da região de Balsas.',
          'Deserto do Atacama, no litoral ocidental.',
          'Pantanal Matogrossense na Chapada das Mesas.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ma-3',
        topicTitle: 'Biomas do Maranhão',
        difficulty: diff,
        source: 'gerada',
        banca: 'FCC / Cebraspe',
        statement: `Por situar-se em faixa de transição ecológica entre o Norte e o Nordeste, o Maranhão destaca-se pela presença expressiva de:`,
        options,
        correctIndex,
        explanation: 'O Maranhão reúne Pré-Amazônia a oeste, Cerrado ao sul e a Mata dos Cocais (babaçu e carnaúba) na faixa central de transição.',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      '28 de julho de 1823 (Adesão do Maranhão à Independência do Brasil).',
      [
        '15 de novembro de 1612 (Fundação da República do Maranhão).',
        '7 de setembro de 1808 (Inauguração da Estrada de Ferro Carajás).',
        '1º de maio de 1945 (Expulsão dos holandeses de Imperatriz).',
        '20 de dezembro de 1988 (Criação do Estado do Tocantins-MA).',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'ma-1',
      topicTitle: 'Adesão à Independência (MA)',
      difficulty: diff,
      source: 'gerada',
      banca: 'FCC (Unificado MA)',
      statement: `A data magna que celebra a Adesão do Maranhão à Independência do Brasil, ocorrida em São Luís após atuação da esquadra de Lorde Cochrane, é:`,
      options,
      correctIndex,
      explanation: 'Em 28 de julho de 1823, o Maranhão aderiu oficialmente à Independência do Brasil, data celebrada como feriado estadual.',
    };
  }

  if (subjectId === 'conhecimentos_bancarios') {
    const id = `GEN-CB-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 4;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'O CMN é órgão exclusivamente normativo; o BCB e a CVM são entidades supervisoras.',
        [
          'O CMN emite papel-moeda e fiscaliza diretamente as agências bancárias.',
          'O Banco do Brasil e a Caixa são os órgãos normativos máximos do SFN.',
          'A CVM regula exclusivamente os planos de previdência complementar fechada.',
          'A SUSEP define a taxa básica de juros (Selic) nas reuniões do Copom.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'cb-1',
        topicTitle: 'Sistema Financeiro Nacional (SFN)',
        difficulty: diff,
        source: 'gerada',
        banca: 'Cesgranrio',
        statement: `Sobre a estrutura do Sistema Financeiro Nacional (SFN), assinale a alternativa correta:`,
        options,
        correctIndex,
        explanation: 'No subsistema normativo/supervisor: CMN (normativo máximo); BCB (supervisor de bancos/câmbio/Pix/Selic) e CVM (mercado de valores mobiliários).',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Colocação, ocultação e integração.',
        [
          'Empenho, liquidação e pagamento.',
          'Captação, compensação e estorno.',
          'Autorização, auditoria e arquivamento.',
          'Abertura, bloqueio e encerramento.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'cb-4',
        topicTitle: 'Prevenção à Lavagem de Dinheiro (Lei 9.613/98)',
        difficulty: diff,
        source: 'gerada',
        banca: 'Cesgranrio',
        statement: `Na prevenção e combate à lavagem de dinheiro (Lei nº 9.613/1998 e normas do COAF), as três etapas clássicas do ciclo ilícito são:`,
        options,
        correctIndex,
        explanation: 'As três fases clássicas da lavagem de capitais são: Colocação, Ocultação (estratificação) e Integração.',
      };
    }
    if (kind === 2) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Até R$ 250.000,00 por CPF e por instituição financeira, respeitado o teto global de R$ 1 milhão a cada 4 anos.',
        [
          'Ilimitada para qualquer aplicação em bolsa de valores (ações) e criptoativos.',
          'Até R$ 50.000,00 exclusivamente para contas-salário.',
          'Garantida pelo Tesouro Nacional apenas para debêntures incentivadas.',
          'Até R$ 100.000,00 apenas para pessoas jurídicas do setor público.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'cb-3',
        topicTitle: 'Fundo Garantidor de Créditos (FGC)',
        difficulty: diff,
        source: 'gerada',
        banca: 'Cesgranrio',
        statement: `Qual é o limite ordinário de cobertura oferecido pelo Fundo Garantidor de Créditos (FGC) para depósitos à vista, poupança, CDB e LCI/LCA?`,
        options,
        correctIndex,
        explanation: 'O FGC garante até R$ 250 mil por depositante/CPF por conglomerado financeiro, limitado a R$ 1 milhão a cada período de 4 anos.',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Compartilhamento padronizado de dados e serviços financeiros mediante consentimento prévio do cliente.',
      [
        'Transferência automática e compulsória de saldos sem autorização do titular.',
        'Substituição do Real por moeda privada descentralizada sem regulação.',
        'Isenção de sigilo bancário para qualquer empresa de marketing.',
        'Proibição de portabilidade de crédito entre bancos públicos e privados.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'cb-2',
      topicTitle: 'Open Finance & Pix',
      difficulty: diff,
      source: 'gerada',
      banca: 'Cesgranrio',
      statement: `Regulado pelo Banco Central do Brasil, o Open Finance fundamenta-se no:`,
      options,
      correctIndex,
      explanation: 'O Open Finance permite que o cliente autorize o compartilhamento seguro de seus dados entre instituições participantes para obter melhores produtos e taxas.',
    };
  }

  if (subjectId === 'penal_processual') {
    const id = `GEN-PCP-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 4;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Concussão (art. 316 do CP), que se consuma com a simples exigência, independentemente do recebimento.',
        [
          'Prevaricação (art. 319 do CP), por envolver sentimento pessoal.',
          'Peculato culposo (art. 312, § 2º do CP).',
          'Corrupção ativa (art. 333 do CP), praticada pelo servidor.',
          'Condescendência criminosa (art. 320 do CP).',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'pcp-1',
        topicTitle: 'Crimes contra a Administração Pública',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / IBGP / AOCP (TJ-MA / MP-MA)',
        statement: `${person}, servidor público lotado em ${city}, EXIGIU vantagem indevida de um cidadão em razão da função pública que exercia. A conduta tipifica:`,
        options,
        correctIndex,
        explanation: 'Exigir vantagem indevida em razão da função = Concussão (art. 316 CP). Solicitar/receber/aceitar promessa = Corrupção Passiva (art. 317 CP).',
        lawRef: 'Código Penal, art. 316',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Em dias úteis, excluindo-se o dia do começo e incluindo-se o dia do vencimento.',
        [
          'Em dias corridos, incluindo-se o dia da intimação e excluindo o último dia.',
          'Apenas em dias úteis no 1º grau, e corridos nos tribunais superiores.',
          'Sempre pela metade para o Ministério Público e Fazenda Pública.',
          'Em horas corridas a partir do protocolo da petição inicial.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'pcp-3',
        topicTitle: 'Prazos no Processo Civil (CPC/2015)',
        difficulty: diff,
        source: 'gerada',
        banca: 'TJ-MA / MP-MA (CPC)',
        statement: `Na contagem de prazos processuais estabelecidos em lei ou pelo juiz no Código de Processo Civil (CPC/2015), computam-se:`,
        options,
        correctIndex,
        explanation: 'Arts. 219 e 224 do CPC/2015: na contagem de prazo em dias, computar-se-ão somente os dias úteis, excluindo o dia do começo e incluindo o do vencimento.',
        lawRef: 'CPC/2015, arts. 219 e 224',
      };
    }
    if (kind === 2) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Somente os menores de 16 anos.',
        [
          'Os menores de 18 anos e os pródigos.',
          'Os ébrios habituais e os viciados em tóxico.',
          'Os maiores de 70 anos aposentados por invalidez.',
          'Os maiores de 16 e menores de 18 anos.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'pcp-2',
        topicTitle: 'Capacidade Civil (Arts. 3º e 4º CC)',
        difficulty: diff,
        source: 'gerada',
        banca: 'TJ-MA / Tribunais',
        statement: `Conforme a redação vigente do art. 3º do Código Civil Brasileiro, são absolutamente incapazes de exercer pessoalmente os atos da vida civil:`,
        options,
        correctIndex,
        explanation: 'Art. 3º do Código Civil (alterado pelo Estatuto da Pessoa com Deficiência): são absolutamente incapazes apenas os menores de 16 anos.',
        lawRef: 'Código Civil, art. 3º',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Prevaricação (art. 319 do CP).',
      [
        'Peculato-apropriação (art. 312 do CP).',
        'Excesso de exação (art. 316, § 1º do CP).',
        'Corrupção ativa (art. 333 do CP).',
        'Advocacia administrativa culposa.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'pcp-1',
      topicTitle: 'Prevaricação (Art. 319 CP)',
      difficulty: diff,
      source: 'gerada',
      banca: 'MP-MA / TJ-MA',
      statement: `Quando o funcionário público retarda ou deixa de praticar, indevidamente, ato de ofício para satisfazer interesse ou sentimento pessoal, pratica o crime de:`,
      options,
      correctIndex,
      explanation: 'Art. 319 CP: retardar ou deixar de praticar ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal = Prevaricação.',
      lawRef: 'Código Penal, art. 319',
    };
  }

  if (subjectId === 'controle_externo') {
    const id = `GEN-CE-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Emite parecer prévio sobre as contas anuais do Chefe do Executivo, cabendo o julgamento ao Poder Legislativo.',
        [
          'Julga diretamente as contas anuais do Governador sem intervenção da Assembleia Legislativa.',
          'É órgão subordinado hierarquicamente ao Poder Judiciário estadual.',
          'Não possui competência para aplicar multas nem imputar débito a gestores.',
          'Fiscaliza apenas empresas privadas que não recebem recursos públicos.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ce-1',
        topicTitle: 'Competências do TCE-MA (Arts. 70–75 CF)',
        difficulty: diff,
        source: 'gerada',
        banca: 'Cebraspe (TCE-MA)',
        statement: `Acerca do Controle Externo previsto na CF/88 e da atuação do Tribunal de Contas do Estado (TCE-MA), assinale a opção correta:`,
        options,
        correctIndex,
        explanation: 'Art. 71, I e II da CF/88: o Tribunal de Contas aprecia as contas do Chefe do Executivo mediante parecer prévio (julgamento pelo Legislativo) e julga diretamente as contas dos demais administradores.',
        lawRef: 'CF/88, arts. 70 a 75',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Ativo = Passivo + Patrimônio Líquido.',
        [
          'Passivo = Ativo + Patrimônio Líquido.',
          'Patrimônio Líquido = Ativo + Passivo Exigível.',
          'Receita Orçamentária = Ativo Circulante − Despesa Fixada.',
          'Variação Patrimonial Diminutiva = Ativo Imobilizado.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ce-2',
        topicTitle: 'Equação Patrimonial e CASP',
        difficulty: diff,
        source: 'gerada',
        banca: 'Cebraspe / FCC (TCE-MA)',
        statement: `Na Contabilidade Geral e Aplicada ao Setor Público (MCASP), a equação fundamental do patrimônio é expressa por:`,
        options,
        correctIndex,
        explanation: 'Equação fundamental: Bens + Direitos (Ativo) = Obrigações (Passivo) + Patrimônio Líquido.',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Legalidade, legitimidade, economicidade, aplicação das subvenções e renúncia de receitas.',
      [
        'Apenas conveniência partidária e mérito político das eleições.',
        'Exclusivamente o controle de preços de produtos privados no varejo.',
        'Somente a legalidade formal, vedada a análise de economicidade.',
        'Apenas dívidas privadas contraídas por pessoas físicas sem vínculo estatal.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'ce-1',
      topicTitle: 'Critérios da Fiscalização (Art. 70 CF)',
      difficulty: diff,
      source: 'gerada',
      banca: 'Cebraspe (TCE-MA)',
      statement: `Nos termos do art. 70 da Constituição Federal, a fiscalização contábil, financeira, orçamentária, operacional e patrimonial abrange os aspectos de:`,
      options,
      correctIndex,
      explanation: 'Art. 70, caput, da CF/88: legalidade, legitimidade, economicidade, aplicação das subvenções e renúncia de receitas.',
      lawRef: 'CF/88, art. 70',
    };
  }

  // legislacao_transito (DETRAN-MA)
  if (subjectId === 'ibge_tecnicos') {
    const id = `GEN-IBGE-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 4;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'O Setor Censitário é a menor unidade territorial de coleta, de área contínua e limites físicos identificáveis em campo.',
        [
          'O Setor Censitário abrange sempre um Estado inteiro da Federação.',
          'O Posto de Coleta é sinônimo de Área de Ponderação municipal.',
          'O APM não utiliza mapas ou croquis em campo, apenas entrevistas telefônicas.',
          'Cada município brasileiro possui obrigatoriamente apenas um único setor censitário.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ibge-1',
        topicTitle: 'Setor Censitário e Posto de Coleta',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / IBFC (IBGE)',
        statement: `(${city}) Na estrutura operacional de coleta do IBGE, sobre a unidade territorial de trabalho em campo, assinale a afirmativa correta:`,
        options,
        correctIndex,
        explanation: 'O setor censitário é a unidade territorial de coleta do IBGE, contínua e com limites identificáveis em campo, gerenciada a partir do Posto de Coleta.',
        lawRef: 'Manual Técnico do IBGE',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'O Censo Demográfico é uma pesquisa universal (todos os domicílios), enquanto a PNAD Contínua é uma pesquisa amostral periódica.',
        [
          'A PNAD Contínua visita 100% dos domicílios brasileiros todos os meses.',
          'O Censo Demográfico é realizado por amostragem semestral apenas nas capitais.',
          'O IPCA é calculado pelo Banco Central com base exclusiva no Censo Agropecuário.',
          'Domicílio coletivo é aquele ocupado exclusivamente por uma única família nuclear.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ibge-2',
        topicTitle: 'Censo Demográfico vs. PNAD Contínua',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV (IBGE)',
        statement: `Quanto às pesquisas realizadas pelo IBGE, assinale a distinção correta entre o Censo Demográfico e a PNAD Contínua:`,
        options,
        correctIndex,
        explanation: 'O Censo é exaustivo/universal (decenal, cobrindo todo o universo de domicílios), já a PNAD Contínua utiliza amostra probabilística contínua.',
        lawRef: 'Metodologia IBGE — Censo & PNAD',
      };
    }
    if (kind === 2) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'As informações prestadas ao IBGE são obrigatórias e têm sigilo absoluto, não podendo servir de prova em processo fiscal, administrativo ou judicial.',
        [
          'As respostas ao IBGE são facultativas e podem ser repassadas à Receita Federal.',
          'Os dados nominais coletados em campo são publicados no Diário Oficial da União.',
          'O sigilo estatístico aplica-se apenas a pessoas jurídicas, não a cidadãos.',
          'O APM pode divulgar dados individuais de moradores caso haja pedido de vereador local.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ibge-3',
        topicTitle: 'Sigilo Estatístico (Lei nº 5.534/68)',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV (IBGE)',
        statement: `${person}, atuando como Agente de Pesquisas e Mapeamento do IBGE em ${city}, deve esclarecer ao informante que, segundo a Lei nº 5.534/1968:`,
        options,
        correctIndex,
        explanation: 'Art. 1º da Lei nº 5.534/1968: prestação obrigatória e sigilo absoluto para fins exclusivamente estatísticos.',
        lawRef: 'Lei nº 5.534/1968, art. 1º',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'A Comissão de Ética do IBGE pode aplicar a penalidade de censura ao servidor que infringir o Código de Ética.',
      [
        'A Comissão de Ética do IBGE aplica diretamente pena de demissão e prisão.',
        'O Código de Ética do IBGE permite recusar atendimento por convicção pessoal.',
        'É permitido ao servidor do IBGE usar informações privilegiadas de pesquisas antes da divulgação oficial.',
        'O Código de Ética aplica-se somente aos diretores, isentando os agentes temporários.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'ibge-3',
      topicTitle: 'Código de Ética do IBGE',
      difficulty: diff,
      source: 'gerada',
      banca: 'FGV / IBFC (IBGE)',
      statement: `À luz do Código de Ética Profissional do Servidor Público do IBGE, assinale a alternativa correta:`,
      options,
      correctIndex,
      explanation: 'A Comissão de Ética aplica a penalidade de censura, fundamentada em parecer assinado por todos os integrantes.',
      lawRef: 'Código de Ética do IBGE',
    };
  }

  if (subjectId === 'geografia_geral') {
    const id = `GEN-GEO-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Na escala 1:100.000, cada 1 cm no mapa corresponde a 1 km no terreno real.',
        [
          'Na escala 1:100.000, cada 1 cm no mapa corresponde a 100 metros no terreno.',
          'Quanto maior o denominador da escala, maior o nível de detalhamento da carta.',
          'A projeção de Mercator preserva fielmente a área proporcional dos continentes.',
          'O Brasil possui apenas um único fuso horário oficial em todo o território.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'geo-1',
        topicTitle: 'Cartografia, Escalas e Projeções',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / IBFC (IBGE)',
        statement: `Sobre conceitos fundamentais de Cartografia exigidos nas provas do IBGE, assinale a alternativa correta:`,
        options,
        correctIndex,
        explanation: '100.000 cm = 1.000 m = 1 km. Quanto menor o denominador (ex.: 1:10.000 vs 1:100.000), maior é a escala e o detalhamento.',
        lawRef: 'Cartografia Básica — IBGE',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'A divisão oficial do IBGE adota 5 Grandes Regiões (Norte, Nordeste, Centro-Oeste, Sudeste e Sul), respeitando os limites estaduais.',
        [
          'A divisão oficial do IBGE divide o Brasil em 3 complexos geoeconômicos que cortam fronteiras estaduais.',
          'O Tocantins integra oficialmente a Região Centro-Oeste na divisão do IBGE.',
          'A transição demográfica brasileira atual caracteriza-se por aumento acelerado da natalidade.',
          'O Maranhão pertence oficialmente à Região Norte na divisão do IBGE.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'geo-2',
        topicTitle: 'Regionalização IBGE e Demografia',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / IBFC (IBGE)',
        statement: `Acerca da regionalização brasileira e da dinâmica demográfica estudadas pelo IBGE, é correto afirmar:`,
        options,
        correctIndex,
        explanation: 'Desde a CF/88, o IBGE adota 5 macrorregiões que respeitam integralmente as divisas estaduais (Tocantins no Norte; Maranhão no Nordeste).',
        lawRef: 'Divisão Regional Oficial — IBGE',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'O Cerrado é o segundo maior bioma brasileiro, com vegetação adaptada ao fogo e solos naturalmente ácidos corrigidos por calagem.',
      [
        'A Caatinga é um bioma exclusivo da Região Sul do Brasil.',
        'O Pantanal caracteriza-se por clima semiárido com rios temporários durante todo o ano.',
        'A Mata Atlântica ocupa hoje mais de 85% de sua cobertura vegetal original intacta.',
        'O Pampa ocorre predominantemente no norte do Amazonas e no Maranhão.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'geo-3',
      topicTitle: 'Biomas Brasileiros',
      difficulty: diff,
      source: 'gerada',
      banca: 'FGV (IBGE)',
      statement: `Sobre os biomas e domínios morfoclimáticos do Brasil, assinale a alternativa correta:`,
      options,
      correctIndex,
      explanation: 'O Cerrado (savana brasileira) é o 2º maior bioma do país, com estações bem definidas (seca/chuvosa) e grande expansão agrícola (incluindo o sul do MA/MATOPIBA).',
      lawRef: 'Biomas do Brasil — IBGE',
    };
  }

  const id = `GEN-TR-${String(index + 1).padStart(4, '0')}`;
  const kind = index % 3;
  if (kind === 0) {
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      '40 pontos (sem gravíssima), 30 pontos (com 1 gravíssima) e 20 pontos (com 2 ou mais gravíssimas) em 12 meses.',
      [
        '20 pontos fixos para qualquer condutor, independentemente da gravidade das infrações.',
        '50 pontos para categoria B e 10 pontos para categoria A.',
        '30 pontos apenas para motoristas profissionais com EAR.',
        '15 pontos sem gravíssima e 40 pontos com duas gravíssimas.',
      ]
    );
    return {
      id,
      subjectId: 'legislacao_transito',
      topicId: 'tr-2',
      topicTitle: 'Pontuação da CNH (Art. 261 CTB)',
      difficulty: diff,
      source: 'gerada',
      banca: 'FCC (DETRAN-MA)',
      statement: `Conforme o Código de Trânsito Brasileiro (CTB) atualizado, o limite escalonado de pontos em 12 meses para suspensão do direito de dirigir (condutor sem EAR) é de:`,
      options,
      correctIndex,
      explanation: 'Art. 261, I do CTB: 20 pontos (2+ gravíssimas), 30 pontos (1 gravíssima) e 40 pontos (nenhuma gravíssima).',
      lawRef: 'CTB, art. 261',
    };
  }
  if (kind === 1) {
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Retenção do veículo e remoção do veículo são medidas administrativas; multa e suspensão são penalidades.',
      [
        'Multa é medida administrativa e remoção é penalidade exclusiva do CONTRAN.',
        'Cassação da CNH é medida administrativa aplicada no ato pelo agente.',
        'Advertência por escrito é medida administrativa de caráter definitivo.',
        'Transbordo de carga é penalidade pecuniária aplicada pela JARI.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'tr-3',
      topicTitle: 'Penalidades vs. Medidas Administrativas',
      difficulty: diff,
      source: 'gerada',
      banca: 'FCC (DETRAN-MA)',
      statement: `Em conformidade com os arts. 256 e 269 do CTB, assinale a distinção correta entre penalidades e medidas administrativas:`,
      options,
      correctIndex,
      explanation: 'Penalidades (art. 256): advertência, multa, suspensão, cassação e curso. Medidas administrativas (art. 269): retenção, remoção, recolhimento, transbordo.',
      lawRef: 'CTB, arts. 256 e 269',
    };
  }
  const { options, correctIndex } = shuffleWithCorrect(
    rng,
    '10 anos para condutores com menos de 50 anos; 5 anos entre 50 e 69 anos; 3 anos a partir de 70 anos.',
    [
      '5 anos para todas as idades até os 80 anos.',
      '10 anos para todas as idades, sem distinção etária.',
      '2 anos para menores de 30 anos e 10 anos para maiores de 70 anos.',
      '15 anos para categoria B e 8 anos para categoria D.',
    ]
  );
  return {
    id,
    subjectId: 'legislacao_transito',
    topicId: 'tr-2',
    topicTitle: 'Validade da CNH (Art. 147 CTB)',
    difficulty: diff,
    source: 'gerada',
    banca: 'FCC (DETRAN-MA)',
    statement: `Pelas regras vigentes do CTB, a validade do exame de aptidão física e mental para renovação da CNH é de:`,
    options,
    correctIndex,
    explanation: 'Art. 147, § 2º do CTB: 10 anos (< 50 anos), 5 anos (50 a 69 anos) e 3 anos (≥ 70 anos).',
    lawRef: 'CTB, art. 147, § 2º',
  };
}
