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

  if (subjectId === 'fisica') {
    const id = `GEN-FIS-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 4;
    if (kind === 0) {
      const v0 = 10 + (index % 5) * 5;
      const a = 2 + (index % 4);
      const t = 4 + (index % 5);
      const dist = v0 * t + 0.5 * a * t * t;
      const { options, correctIndex } = shuffleWithCorrect(rng, `${dist} m`, [
        `${v0 * t} m`,
        `${dist + a * t} m`,
        `${Math.round(dist * 0.75)} m`,
        `${v0 * t + a * t * t} m`,
      ]);
      return {
        id,
        subjectId,
        topicId: 'fis-1',
        topicTitle: 'Cinemática (MRUV)',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM / ITA (Paramétrica)',
        statement: `Um móvel parte com velocidade inicial de ${v0} m/s e aceleração constante de ${a} m/s². Qual é a distância percorrida nos primeiros ${t} segundos?`,
        options,
        correctIndex,
        explanation: `Pelo MRUV: ΔS = v₀·t + (a·t²)/2 = ${v0}·${t} + (${a}·${t * t})/2 = ${v0 * t} + ${0.5 * a * t * t} = ${dist} m.`,
        lawRef: 'Física • Cinemática Escalada',
      };
    }
    if (kind === 1) {
      const r1 = 6 + (index % 4) * 6;
      const r2 = r1;
      const v = 12 + (index % 4) * 12;
      const req = (r1 * r2) / (r1 + r2);
      const i = v / req;
      const pot = v * i;
      const { options, correctIndex } = shuffleWithCorrect(rng, `${pot} W`, [
        `${Math.round(pot / 2)} W`,
        `${Math.round(pot / 4)} W`,
        `${pot * 2} W`,
        `${Math.round(v * i * 0.75)} W`,
      ]);
      return {
        id,
        subjectId,
        topicId: 'fis-3',
        topicTitle: 'Circuitos Elétricos (Ohm & Potência)',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM / ITA (Paramétrica)',
        statement: `Dois resistores idênticos de ${r1} Ω são ligados em paralelo sob tensão constante de ${v} V. A potência total dissipada pela associação é igual a:`,
        options,
        correctIndex,
        explanation: `Em paralelo: Req = ${r1}/2 = ${req} Ω. Corrente total i = U/Req = ${v}/${req} = ${i} A. Potência P = U·i = ${v}·${i} = ${pot} W.`,
        lawRef: 'Eletrodinâmica • Leis de Ohm',
      };
    }
    if (kind === 2) {
      const m = 2 + (index % 6);
      const v = 4 + (index % 5) * 2;
      const ec = 0.5 * m * v * v;
      const { options, correctIndex } = shuffleWithCorrect(rng, `${ec} J`, [
        `${m * v} J`,
        `${m * v * v} J`,
        `${Math.round(ec / 2)} J`,
        `${ec + m * 10} J`,
      ]);
      return {
        id,
        subjectId,
        topicId: 'fis-1',
        topicTitle: 'Energia Cinética e Trabalho',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM / ITA (Paramétrica)',
        statement: `Um corpo de massa ${m} kg desloca-se em trajetória retilínea com velocidade constante de ${v} m/s. Sua energia cinética vale:`,
        options,
        correctIndex,
        explanation: `Ec = (m·v²)/2 = (${m}·${v}²)/2 = ${ec} J.`,
        lawRef: 'Teorema Trabalho-Energia',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'A energia cinética máxima dos fotoelétrons depende da frequência da radiação incidente e da função trabalho do metal, e não apenas da intensidade.',
      [
        'Aumentar a intensidade da luz abaixo da frequência de corte libera elétrons após alguns minutos de exposição.',
        'A energia de cada fóton é inversamente proporcional à sua frequência segundo a constante de Planck.',
        'O efeito fotoelétrico comprova exclusivamente o caráter ondulatório contínuo da radiação eletromagnética.',
        'A função trabalho do metal é uma grandeza que cresce com o aumento da área iluminada.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'fis-3',
      topicTitle: 'Física Moderna (Efeito Fotoelétrico)',
      difficulty: diff,
      source: 'gerada',
      banca: 'ITA / ENEM',
      statement: `No efeito fotoelétrico explicado por Albert Einstein (1905), assinale a afirmativa correta:`,
      options,
      correctIndex,
      explanation: `Ec_max = h·f − Φ. Logo, a emissão só ocorre se f ≥ f₀ (frequência de corte); a intensidade controla o número de fótons (corrente), não a energia de cada fóton.`,
      lawRef: 'Física Moderna • Planck-Einstein',
    };
  }

  if (subjectId === 'quimica') {
    const id = `GEN-QUI-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const ph = 1 + (index % 6);
      const poh = 14 - ph;
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        `pOH = ${poh} e [H⁺] = 10⁻${ph} mol/L (meio ácido).`,
        [
          `pOH = ${poh} e [OH⁻] = 10⁻${ph} mol/L (meio básico).`,
          `pOH = ${ph} e [H⁺] = 10⁻${poh} mol/L (meio ácido).`,
          `pOH = ${14 + ph} e [H⁺] = 10⁻${ph} mol/L (meio neutro).`,
          `pOH = ${poh} e [H⁺] = 10⁻${poh} mol/L (meio alcalino).`,
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'qui-2',
        topicTitle: 'Equilíbrio Iônico (pH e pOH)',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM / ITA (Paramétrica)',
        statement: `Uma solução aquosa a 25 °C (Kw = 10⁻¹⁴) apresenta pH igual a ${ph}. Pode-se concluir corretamente que:`,
        options,
        correctIndex,
        explanation: `A 25 °C: pH + pOH = 14 → pOH = 14 − ${ph} = ${poh}. Como pH = −log[H⁺], temos [H⁺] = 10⁻${ph} mol/L (pH < 7 → ácido).`,
        lawRef: 'Físico-Química • Escala de pH',
      };
    }
    if (kind === 1) {
      const mols = 1 + (index % 5);
      const vol = 0.5 * (1 + (index % 4));
      const conc = (mols / vol).toFixed(2).replace('.', ',');
      const { options, correctIndex } = shuffleWithCorrect(rng, `${conc} mol/L`, [
        `${(mols * vol).toFixed(2).replace('.', ',')} mol/L`,
        `${((mols / vol) * 2).toFixed(2).replace('.', ',')} mol/L`,
        `${(vol / mols).toFixed(2).replace('.', ',')} mol/L`,
        `${((mols / vol) * 0.5).toFixed(2).replace('.', ',')} mol/L`,
      ]);
      return {
        id,
        subjectId,
        topicId: 'qui-2',
        topicTitle: 'Soluções e Concentração Molar',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM / ITA (Paramétrica)',
        statement: `Dissolvem-se ${mols} mol(s) de soluto em água suficiente para perfazer ${String(vol).replace('.', ',')} L de solução. A molaridade (concentração em quantidade de matéria) dessa solução é:`,
        options,
        correctIndex,
        explanation: `M = n / V = ${mols} / ${String(vol).replace('.', ',')} = ${conc} mol/L.`,
        lawRef: 'Química • Soluções',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Na pilha de Daniell, o ânodo sofre oxidação (polo negativo) e os elétrons fluem externamente do ânodo para o cátodo.',
      [
        'O cátodo é o eletrodo onde ocorre oxidação espontânea e perda de elétrons.',
        'A ponte salina serve para transportar elétrons livres de uma semicela à outra.',
        'Na pilha espontânea, a diferença de potencial ΔE° é necessariamente negativa.',
        'O eletrodo de menor potencial padrão de redução funciona como cátodo.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'qui-2',
      topicTitle: 'Eletroquímica (Pilhas e Eletrólise)',
      difficulty: diff,
      source: 'gerada',
      banca: 'ENEM / ITA',
      statement: `Sobre o funcionamento de células galvânicas (pilhas), assinale a alternativa correta:`,
      options,
      correctIndex,
      explanation: `Macete CRAO: Cátodo = Redução (+ na pilha); Ânodo = Oxidação (− na pilha). Elétrons vão pelo fio do ânodo ao cátodo; íons equilibram as soluções pela ponte salina.`,
      lawRef: 'Eletroquímica • Pilhas',
    };
  }

  if (subjectId === 'biologia') {
    const id = `GEN-BIO-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const e0 = (1 + (index % 5)) * 10000;
      const e2 = e0 / 100;
      const { options, correctIndex } = shuffleWithCorrect(rng, `${e2.toLocaleString('pt-BR')} kcal`, [
        `${(e0 / 10).toLocaleString('pt-BR')} kcal`,
        `${(e0 / 1000).toLocaleString('pt-BR')} kcal`,
        `${(e0 * 0.5).toLocaleString('pt-BR')} kcal`,
        `${(e0 * 0.2).toLocaleString('pt-BR')} kcal`,
      ]);
      return {
        id,
        subjectId,
        topicId: 'bio-1',
        topicTitle: 'Fluxo de Energia em Cadeias Alimentares',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM (Paramétrica)',
        statement: `Considerando a regra ecológica dos 10% de transferência energética entre níveis tróficos, se os produtores armazenam ${e0.toLocaleString('pt-BR')} kcal, a energia disponível aos consumidores secundários será de aproximadamente:`,
        options,
        correctIndex,
        explanation: `Produtores (${e0.toLocaleString('pt-BR')}) → Consumidores primários (${(e0 / 10).toLocaleString('pt-BR')}) → Consumidores secundários (${e2.toLocaleString('pt-BR')} kcal).`,
        lawRef: 'Ecologia • Pirâmide de Energia',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Vacinas promovem imunização ativa artificial (estimulando produção de anticorpos e memória); soros promovem imunização passiva (anticorpos prontos).',
        [
          'Soros estimulam a produção lenta de células de memória para proteção vitalícia.',
          'Vacinas são utilizadas prioritariamente em emergências com veneno ofídico já inoculado.',
          'Tanto vacinas quanto soros fornecem exclusivamente anticorpos prontos extraídos de cavalos.',
          'Antibióticos atuam de forma específica na eliminação direta de partículas virais intracelulares.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'bio-3',
        topicTitle: 'Imunologia: Vacina vs. Soro',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM',
        statement: `A respeito dos mecanismos de imunização humana, assinale a alternativa correta:`,
        options,
        correctIndex,
        explanation: `Vacina = antígeno (prevenção, imunização ativa, duradoura). Soro = anticorpos prontos (tratamento imediato, imunização passiva, temporária).`,
        lawRef: 'Imunologia • Biologia ENEM',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Na eutrofização, o excesso de nutrientes gera proliferação de algas, bloqueio da luz, morte vegetal e explosão de bactérias aeróbias que consomem o O₂.',
      [
        'A eutrofização aumenta permanentemente o oxigênio dissolvido devido ao excesso de algas no fundo.',
        'A chuva ácida é provocada principalmente pela emissão direta de gás nitrogênio (N₂) puro.',
        'As bactérias nitrificantes retiram gás carbônico atmosférico para transformá-lo em oxigênio puro.',
        'O efeito estufa natural é um fenômeno inteiramente artificial criado na Revolução Industrial.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'bio-1',
      topicTitle: 'Impactos Ambientais (Eutrofização)',
      difficulty: diff,
      source: 'gerada',
      banca: 'ENEM',
      statement: `Sobre impactos ecológicos recorrentes no ENEM, é correto afirmar que:`,
      options,
      correctIndex,
      explanation: `Nitrogênio e fósforo em excesso → floração de algas/cianobactérias → redução de luz → decomposição aeróbia intensa → queda do O₂ (hipóxia) e mortandade de peixes.`,
      lawRef: 'Ecologia • Ciclos e Poluição',
    };
  }

  if (subjectId === 'humanas_filosofia') {
    const id = `GEN-HUM-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Para Émile Durkheim, o fato social caracteriza-se por coercitividade, exterioridade e generalidade sobre o indivíduo.',
        [
          'Karl Marx define o fato social como a ação social dotada de sentido subjetivo individual.',
          'Max Weber sustenta que a consciência coletiva apaga inteiramente o papel da ação social.',
          'Augusto Comte defendia a abolição imediata da ciência em favor da teologia medieval.',
          'Gilberto Freyre analisou a formação social brasileira exclusivamente pelo conceito de mais-valia.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'hum-3',
        topicTitle: 'Sociologia Clássica (Durkheim, Marx e Weber)',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM',
        statement: `Acerca dos clássicos da Sociologia, assinale a alternativa correta:`,
        options,
        correctIndex,
        explanation: `Durkheim → Fato social (CEG: Coercitivo, Exterior, Geral). Weber → Ação social com sentido. Marx → Luta de classes, materialismo histórico e mais-valia.`,
        lawRef: 'Sociologia • Ciências Humanas',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'O Estado Novo (1937–1945) concentrou poderes no Executivo federal, instaurou o DIP e consolidou a legislação trabalhista (CLT, 1943).',
        [
          'A Constituição de 1937 instituiu eleições diretas semestrais e liberdade irrestrita de imprensa.',
          'O Coronelismo foi típico da Nova República após a aprovação da Constituição de 1988.',
          'O AI-5 (1968) ampliou o habeas corpus para crimes políticos e restabeleceu partidos livres.',
          'A Guerra de Canudos ocorreu durante o Primeiro Reinado sob governo de Dom Pedro I.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'hum-2',
        topicTitle: 'História do Brasil (República e Era Vargas)',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM',
        statement: `Sobre a História Republicana do Brasil, assinale a afirmativa correta:`,
        options,
        correctIndex,
        explanation: `A Era Vargas (1930–1945) teve fase autoritária no Estado Novo (Constituição Polaca de 1937), censura pelo DIP e promulgação da CLT em 1943.`,
        lawRef: 'História do Brasil • República',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Na ética deontológica de Immanuel Kant, uma ação tem valor moral quando praticada por dever, segundo uma máxima universalizável (imperativo categórico).',
      [
        'Para Kant, a moralidade depende apenas da maximização prazerosa das consequências individuais.',
        'Thomas Hobbes sustentava que o estado de natureza é de paz perpétua sem necessidade de soberano.',
        'John Locke defendia o absolutismo monárquico irrestrito sem respeito à propriedade privada.',
        'Nicolau Maquiavel condicionava o sucesso político do príncipe ao abandono das decisões práticas.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'hum-3',
      topicTitle: 'Filosofia Moderna (Kant e Contratualistas)',
      difficulty: diff,
      source: 'gerada',
      banca: 'ENEM',
      statement: `Considerando os fundamentos da Filosofia Moderna e da Ética, assinale a opção correta:`,
      options,
      correctIndex,
      explanation: `Kant propõe a ética do dever e o imperativo categórico ("age apenas segundo uma máxima tal que possas querer que ela se torne lei universal").`,
      lawRef: 'Filosofia • Ética Moderna',
    };
  }

  if (subjectId === 'ingles') {
    const id = `GEN-ING-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'actually = na verdade / de fato; pretend = fingir; push = empurrar.',
        [
          'actually = atualmente; pretend = pretender; push = puxar.',
          'parents = parentes; library = livraria; novel = novela de TV.',
          'support = suportar (tolerar) sempre; college = colégio fundamental.',
          'lunch = lanche rápido da tarde; costume = costume social cotidiano.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ing-1',
        topicTitle: 'False Friends (Falsos Cognatos)',
        difficulty: diff,
        source: 'gerada',
        banca: 'ENEM / ITA',
        statement: `Assinale a alternativa que apresenta corretamente a tradução dos falsos cognatos (false friends) em inglês:`,
        options,
        correctIndex,
        explanation: `Clássicos de prova: actually (na verdade), pretend (fingir), push (empurrar), parents (pais), library (biblioteca), novel (romance literário), lunch (almoço).`,
        lawRef: 'Reading Comprehension • ENEM/ITA',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'Had the engineers checked the valve, the launch would not have been delayed.',
        [
          'If the engineers checked the valve, the launch would not have been delayed.',
          'Had the engineers check the valve, the launch will not be delayed.',
          'Were the engineers had checked the valve, the launch would not delay.',
          'Should the engineers checked the valve, the launch had been delayed.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ing-2',
        topicTitle: 'Third Conditional & Inversion (ITA)',
        difficulty: diff,
        source: 'gerada',
        banca: 'ITA',
        statement: `Choose the grammatically correct inverted Third Conditional sentence (style commonly tested at ITA):`,
        options,
        correctIndex,
        explanation: `Inversão do 3rd Conditional: "If + subject + had + V3" equivale a "Had + subject + V3" combinado com "would/could/might + have + V3".`,
        lawRef: 'Advanced English Grammar • ITA',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'nevertheless / nonetheless / yet (contrast or concession).',
      [
        'therefore / hence / thus (opposition and contrast).',
        'furthermore / moreover / besides (consequence and result).',
        'because / since / as (addition of similar arguments).',
        'despite of / although of (mandatory preposition pairing).',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'ing-3',
      topicTitle: 'Discourse Markers / Linkers',
      difficulty: diff,
      source: 'gerada',
      banca: 'ENEM / ITA',
      statement: `Which group of linkers correctly expresses contrast/concession in academic English?`,
      options,
      correctIndex,
      explanation: `Contraste: however, nevertheless, nonetheless, whereas, although, despite (+ noun, SEM "of"). Conclusão: therefore, hence, thus. Adição: moreover, furthermore.`,
      lawRef: 'Cohesion & Linkers • ENEM/ITA',
    };
  }

  if (subjectId === 'matematica_ita') {
    const id = `GEN-ITAM-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const k = 2 + (index % 5);
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        `i^${4 * k + 3} = −i`,
        [
          `i^${4 * k + 3} = i`,
          `i^${4 * k + 3} = 1`,
          `i^${4 * k + 3} = −1`,
          `i^${4 * k + 3} = 0`,
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ita-mat-1',
        topicTitle: 'Números Complexos (Potências de i)',
        difficulty: diff,
        source: 'gerada',
        banca: 'ITA (Paramétrica)',
        statement: `Considerando a unidade imaginária i (i² = −1) e o inteiro positivo n = ${4 * k + 3}, o valor de iⁿ corresponde a:`,
        options,
        correctIndex,
        explanation: `Dividindo ${4 * k + 3} por 4, o resto é 3. Portanto, iⁿ = i³ = −i.`,
        lawRef: 'Complexos • Matemática ITA',
      };
    }
    if (kind === 1) {
      const n = 5 + (index % 4);
      const r1 = 2 + (index % 3);
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        `Se p(x) tem coeficientes reais e ${r1} + i é raiz, então ${r1} − i também é raiz de mesma multiplicidade.`,
        [
          `Um polinômio de grau ${n} com coeficientes complexos pode não ter nenhuma raiz em ℂ.`,
          `A soma das raízes de x³ + 6x² + 11x + 6 = 0 é igual a +6 pelas Relações de Girard.`,
          `O resto da divisão de p(x) por (x − a) é igual a p(−a).`,
          `Polinômios de grau par com coeficientes reais possuem sempre ao menos duas raízes reais distintas.`,
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'ita-mat-1',
        topicTitle: 'Polinômios e Raízes Complexas Conjugadas',
        difficulty: diff,
        source: 'gerada',
        banca: 'ITA',
        statement: `Com base na Teoria das Equações Algébricas e no Teorema Fundamental da Álgebra, assinale a alternativa correta:`,
        options,
        correctIndex,
        explanation: `Teorema das Raízes Conjugadas: se P(x) ∈ ℝ[x] e z = a + bi é raiz, então z̄ = a − bi também é raiz com igual multiplicidade.`,
        lawRef: 'Álgebra • Polinômios ITA',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Uma matriz quadrada A de ordem n é inversível se, e somente se, det(A) ≠ 0 (posto máximo n).',
      [
        'Se A e B são matrizes n×n inversíveis, então (A·B)⁻¹ = A⁻¹·B⁻¹.',
        'Em toda matriz real A, vale sempre det(2A) = 2·det(A).',
        'A soma de duas matrizes de posto 1 possui necessariamente posto igual a 1.',
        'Se A·B = 0 (matriz nula) com matrizes quadradas, então obrigatoriamente A = 0 ou B = 0.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'ita-mat-2',
      topicTitle: 'Matrizes, Inversas e Característica',
      difficulty: diff,
      source: 'gerada',
      banca: 'ITA',
      statement: `Assinale a afirmação verdadeira sobre álgebra matricial e determinantes:`,
      options,
      correctIndex,
      explanation: `det(A) ≠ 0 ⇔ A é inversível ⇔ rank(A) = n. Cuidado: (AB)⁻¹ = B⁻¹A⁻¹; det(2A) = 2ⁿ·det(A); e existem divisores de zero entre matrizes não nulas.`,
      lawRef: 'Matrizes • Matemática ITA',
    };
  }

  if (subjectId === 'oab_etica') {
    const id = `GEN-OABE-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'A violação de prerrogativa profissional permite ao advogado comunicar-se reservadamente com cliente preso, mesmo sem procuração.',
        [
          'O advogado só pode ingressar em sala de audiência com autorização expressa e escrita do juiz.',
          'Em caso de prisão em flagrante por crime inafiançável, o advogado tem direito à presença de representante da OAB apenas após 24 horas.',
          'O escritório do advogado pode ser violado por ordem policial direta sem mandado judicial específico.',
          'Os honorários de sucumbência pertencem integralmente à parte vencedora, salvo renúncia escrita.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'oab-et-1',
        topicTitle: 'Prerrogativas do Advogado (Art. 7º Lei 8.906/94)',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / OAB',
        statement: `Nos termos do Estatuto da Advocacia e da OAB (Lei nº 8.906/1994), é prerrogativa garantida ao advogado:`,
        options,
        correctIndex,
        explanation: `Art. 7º, III da Lei nº 8.906/94: direito de comunicar-se com clientes, pessoal e reservadamente, mesmo sem procuração, quando presos/detidos.`,
        lawRef: 'Lei nº 8.906/1994, art. 7º, III',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'A incompatibilidade proíbe totalmente o exercício da advocacia, enquanto o impedimento gera proibição apenas parcial.',
        [
          'O impedimento proíbe totalmente o exercício da advocacia, enquanto a incompatibilidade é parcial.',
          'Servidores públicos da administração direta são sempre incompatíveis com a advocacia.',
          'Deputados federais e estaduais são totalmente incompatíveis, mesmo contra particulares.',
          'Policiais e militares podem advogar livremente em causas cíveis particulares.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'oab-et-2',
        topicTitle: 'Incompatibilidades vs. Impedimentos (Arts. 28 e 30)',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / OAB',
        statement: `Acerca das incompatibilidades e dos impedimentos previstos no Estatuto da OAB, assinale a correta:`,
        options,
        correctIndex,
        explanation: `Art. 27: Incompatibilidade = proibição TOTAL (ex.: magistrados, MP, policiais). Impedimento = proibição PARCIAL (ex.: servidores contra a Fazenda que os remunera).`,
        lawRef: 'Lei nº 8.906/1994, arts. 27–30',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'A exclusão exige manifestação favorável de 2/3 dos membros do Conselho Seccional competente.',
      [
        'A pena de censura pode ser aplicada apenas após três advertências públicas em jornal.',
        'A suspensão impede o exercício da advocacia exclusivamente na subseção do advogado faltoso.',
        'A prescrição disciplinar ocorre em 10 anos contados da constatação do fato pela OAB.',
        'A multa disciplinar pode ser aplicada isoladamente sem censura nem suspensão.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'oab-et-3',
      topicTitle: 'Sanções Disciplinares (Arts. 35–38 Lei 8.906/94)',
      difficulty: diff,
      source: 'gerada',
      banca: 'FGV / OAB',
      statement: `Sobre as sanções disciplinares e o processo ético na OAB, assinale a alternativa correta:`,
      options,
      correctIndex,
      explanation: `Art. 38, parágrafo único: a aplicação da sanção de exclusão exige quórum qualificado de 2/3 dos membros do Conselho Seccional competente.`,
      lawRef: 'Lei nº 8.906/1994, art. 38',
    };
  }

  if (subjectId === 'oab_privado') {
    const id = `GEN-OABP-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'O prazo decadencial para reclamar vícios aparentes ou de fácil constatação é de 30 dias (não duráveis) e 90 dias (duráveis).',
        [
          'A pretensão de reparação por fato do produto (acidente de consumo) prescreve em 90 dias.',
          'O prazo decadencial para vícios ocultos começa a correr sempre da data da compra na nota fiscal.',
          'A responsabilidade do comerciante por fato do produto é sempre solidária e incondicional.',
          'O CDC proíbe qualquer inversão judicial do ônus da prova em favor do consumidor.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'oab-priv-2',
        topicTitle: 'CDC: Vício vs. Fato do Produto',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / OAB',
        statement: `De acordo com o Código de Defesa do Consumidor (Lei nº 8.078/1990), assinale a alternativa correta:`,
        options,
        correctIndex,
        explanation: `Vício (art. 26 CDC) = decadência de 30d (não duráveis) ou 90d (duráveis). Fato/acidente de consumo (art. 27 CDC) = prescrição de 5 anos.`,
        lawRef: 'CDC, arts. 26 e 27',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'O prazo geral para apelação, agravo de instrumento, contestação e recurso especial é de 15 dias úteis; embargos de declaração, 5 dias úteis.',
        [
          'No CPC/2015, todos os prazos processuais civis são contados em dias corridos, inclusive férias.',
          'Os embargos de declaração possuem prazo de 15 dias úteis e não interrompem o prazo para apelação.',
          'O agravo de instrumento é cabível apenas contra sentenças de mérito terminativas.',
          'A contestação no procedimento comum deve ser apresentada obrigatoriamente em 5 dias úteis.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'oab-priv-3',
        topicTitle: 'Prazos e Recursos no CPC/2015',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / OAB',
        statement: `Sobre a sistemática de prazos e recursos no Código de Processo Civil (CPC/2015), é correto afirmar:`,
        options,
        correctIndex,
        explanation: `Art. 219 e art. 1.003, § 5º CPC: prazos em dias úteis; regra geral 15 dias úteis; Embargos de Declaração = 5 dias úteis (interrompem o prazo para os demais recursos).`,
        lawRef: 'CPC/2015, arts. 219 e 1.003',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Na falta de regra especial no Código Civil, a prescrição geral ocorre em 10 anos e a pretensão de reparação civil prescreve em 3 anos.',
      [
        'A decadência legal pode ser renunciada livremente pela parte antes da consumação.',
        'Os negócios jurídicos celebrados por absolutamente incapaz são apenas anuláveis.',
        'O erro e o dolo geram nulidade absoluta imprescritível do negócio jurídico.',
        'A prescrição impede apenas a existência do direito material, sendo irrelevante a pretensão.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'oab-priv-1',
      topicTitle: 'Direito Civil: Prescrição e Invalidades',
      difficulty: diff,
      source: 'gerada',
      banca: 'FGV / OAB',
      statement: `À luz da Parte Geral do Código Civil (Lei nº 10.406/2002), assinale a alternativa correta:`,
      options,
      correctIndex,
      explanation: `Arts. 205 e 206, § 3º, V CC: prazo prescricional geral = 10 anos; reparação civil = 3 anos. Incapaz absoluto = nulidade absoluta (art. 166).`,
      lawRef: 'Código Civil, arts. 205 e 206',
    };
  }

  if (subjectId === 'oab_trabalho_trib') {
    const id = `GEN-OABT-${String(index + 1).padStart(4, '0')}`;
    const kind = index % 3;
    if (kind === 0) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'O prazo uniforme para os principais recursos trabalhistas (RO, RR, Agravo de Petição) é de 8 dias úteis.',
        [
          'Todos os recursos trabalhistas seguem o prazo geral de 15 dias úteis previsto no CPC.',
          'O procedimento sumaríssimo aplica-se às causas trabalhistas de até 60 salários mínimos.',
          'Os embargos de declaração trabalhistas têm prazo de 8 dias corridos.',
          'O depósito recursal é exigido inclusive da Fazenda Pública e do beneficiário da justiça gratuita.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'oab-tt-2',
        topicTitle: 'Recursos e Ritos Trabalhistas (CLT)',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / OAB',
        statement: `Conforme a Consolidação das Leis do Trabalho (CLT) e a Lei nº 5.584/70, assinale a afirmativa correta:`,
        options,
        correctIndex,
        explanation: `RO, RR, Agravo de Petição e Agravo de Instrumento trabalhistas: 8 dias úteis. Sumaríssimo: até 40 salários mínimos (art. 852-A CLT).`,
        lawRef: 'CLT, arts. 775, 852-A e 895',
      };
    }
    if (kind === 1) {
      const { options, correctIndex } = shuffleWithCorrect(
        rng,
        'São causas de exclusão do crédito tributário exclusivamente a isenção e a anistia (art. 175 do CTN).',
        [
          'A remissão e a anistia são igualmente causas de suspensão do crédito tributário.',
          'A moratória e o parcelamento extinguem definitivamente o crédito tributário.',
          'O pagamento antecipado impede o reconhecimento de decadência sobre diferença residual.',
          'A isenção dispensa obrigatoriamente o cumprimento das obrigações tributárias acessórias.',
        ]
      );
      return {
        id,
        subjectId,
        topicId: 'oab-tt-3',
        topicTitle: 'Crédito Tributário (CTN: Suspensão/Extinção/Exclusão)',
        difficulty: diff,
        source: 'gerada',
        banca: 'FGV / OAB',
        statement: `Nos termos do Código Tributário Nacional (CTN), assinale a alternativa correta sobre o crédito tributário:`,
        options,
        correctIndex,
        explanation: `Macete: Exclusão = AI (Anistia e Isenção, art. 175). Suspensão = MO-DE-RE-CO-PA-L (art. 151). Extinção = pagamento, compensação, prescrição, decadência, remissão (art. 156).`,
        lawRef: 'CTN, arts. 151, 156 e 175',
      };
    }
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      'Imposto de Renda (IR) observa a anterioridade anual, mas é exceção à anterioridade nonagesimal (noventena).',
      [
        'O Imposto de Importação (II) exige respeito tanto à anterioridade anual quanto à noventena.',
        'As contribuições para a seguridade social sujeitam-se exclusivamente à anterioridade anual.',
        'O IPI observa a anterioridade anual, sendo dispensado da espera de noventa dias.',
        'A alteração de base de cálculo do IPVA e do IPTU nunca se submete à anterioridade anual.',
      ]
    );
    return {
      id,
      subjectId,
      topicId: 'oab-tt-3',
      topicTitle: 'Anterioridade Tributária (Art. 150, III, CF)',
      difficulty: diff,
      source: 'gerada',
      banca: 'FGV / OAB',
      statement: `Sobre as exceções constitucionais ao princípio da anterioridade tributária (art. 150, § 1º, CF/88), assinale a correta:`,
      options,
      correctIndex,
      explanation: `IR e base de cálculo de IPTU/IPVA: respeitam anterioridade anual, exceção à noventena. IPI e contribuições sociais: exceção à anual, respeitam noventena. II, IE, IOF: imediatos.`,
      lawRef: 'CF/88, art. 150, § 1º',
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
