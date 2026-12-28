import { SubjectId } from '../types';

export interface VadeArticle {
  id: string;
  number: string;
  title: string;
  text: string;
  highYield?: boolean;
  examTip?: string;
}

export interface VadeLaw {
  id: string;
  title: string;
  shortTitle: string;
  subjectId: SubjectId;
  contests: string;
  articles: VadeArticle[];
}

export const VADE_MECUM_LAWS: VadeLaw[] = [
  {
    id: 'law-cf88',
    title: 'Constituição Federal de 1988 — Núcleo Administrativo, Controle & Seguridade',
    shortTitle: 'CF/88 (Arts. 5º, 37–41, 70–75, 194–204)',
    subjectId: 'direito',
    contests: 'Todos os Concursos (IPREV-MA, TJ-MA, IBGE, BCB, INSS)',
    articles: [
      {
        id: 'cf-art-5',
        number: 'Art. 5º',
        title: 'Direitos e Garantias Fundamentais (Núcleo)',
        highYield: true,
        text: 'Todos são iguais perante a lei, sem distinção de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no País a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade. XI - a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
        examTip: 'Ordem judicial para entrar na casa só vale DURANTE O DIA; flagrante, desastre e socorro valem a qualquer hora.',
      },
      {
        id: 'cf-art-37',
        number: 'Art. 37',
        title: 'Princípios da Administração Pública (LIMPE)',
        highYield: true,
        text: 'A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência. III - o prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período. § 6º As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
        examTip: 'Responsabilidade do Estado é OBJETIVA; ação de regresso contra o servidor exige DOLO ou CULPA.',
      },
      {
        id: 'cf-art-40',
        number: 'Art. 40',
        title: 'Regime Próprio de Previdência Social (RPPS)',
        highYield: true,
        text: 'O regime próprio de previdência social dos servidores titulares de cargos efetivos terá caráter contributivo e solidário, mediante contribuição do respectivo ente federativo, de servidores ativos, de aposentados e de pensionistas, observados critérios que preservem o equilíbrio financeiro e atuarial.',
        examTip: 'Essencial para IPREV-MA: é vedada a contagem de tempo de contribuição fictício.',
      },
      {
        id: 'cf-art-71',
        number: 'Art. 71',
        title: 'Controle Externo e Tribunais de Contas',
        highYield: true,
        text: 'O controle externo, a cargo do Congresso Nacional, será exercido com o auxílio do Tribunal de Contas da União, ao qual compete: I - apreciar as contas prestadas anualmente pelo Presidente da República, mediante parecer prévio; II - julgar as contas dos administradores e demais responsáveis por dinheiros, bens e valores públicos.',
        examTip: 'Contas do Chefe do Executivo = PARECER PRÉVIO; contas dos demais gestores = JULGAMENTO pelo TCE/TCU.',
      },
      {
        id: 'cf-art-194',
        number: 'Art. 194',
        title: 'Seguridade Social — Conceito e Princípios',
        highYield: true,
        text: 'A seguridade social compreende um conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade, destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social. Princípios: universalidade da cobertura e do atendimento; uniformidade e equivalência dos benefícios urbanos e rurais; seletividade e distributividade; irredutibilidade do valor dos benefícios; equidade no custeio; diversidade da base de financiamento; caráter democrático e descentralizado (gestão quadripartite).',
        examTip: 'Gestão quadripartite: trabalhadores, empregadores, aposentados e Governo.',
      },
      {
        id: 'cf-art-195-6',
        number: 'Art. 195, § 6º',
        title: 'Anterioridade Nonagesimal (Noventena)',
        highYield: true,
        text: 'As contribuições sociais de que trata este artigo só poderão ser exigidas após decorridos noventa dias da data da publicação da lei que as houver instituído ou modificado, não se lhes aplicando o disposto no art. 150, III, "b" (anterioridade de exercício).',
        examTip: 'Cai direto em FCC e Cebraspe: contribuições sociais NÃO esperam 1º de janeiro — apenas 90 dias!',
      },
    ],
  },
  {
    id: 'law-6107-ma',
    title: 'Lei Estadual nº 6.107/1994 — Estatuto dos Servidores do Maranhão',
    shortTitle: 'Lei 6.107/94 (Estatuto MA)',
    subjectId: 'direito',
    contests: 'IPREV-MA, TJ-MA, MP-MA, DETRAN-MA, SEDUC-MA',
    articles: [
      {
        id: 'ma-art-7',
        number: 'Art. 7º',
        title: 'Formas de Provimento',
        highYield: true,
        text: 'São formas de provimento de cargo público: I - nomeação; II - promoção; III - readaptação; IV - reversão; V - aproveitamento; VI - reintegração; VII - recondução.',
        examTip: 'Atenção: transferência e ascensão foram declaradas inconstitucionais pelo STF.',
      },
      {
        id: 'ma-art-17',
        number: 'Art. 17',
        title: 'Prazo da Posse no Maranhão',
        highYield: true,
        text: 'A posse ocorrerá no prazo de trinta dias contados da publicação do ato de provimento, prorrogável por igual período, a requerimento do interessado. Se a posse não se der no prazo, o ato de provimento será tornado sem efeito.',
        examTip: 'Pegadinha FCC: na Lei 6.107/94 (MA), a posse de 30 dias É PRORROGÁVEL por mais 30 dias!',
      },
      {
        id: 'ma-art-18',
        number: 'Art. 18',
        title: 'Prazo para Entrar em Exercício',
        highYield: true,
        text: 'É de quinze dias o prazo para o servidor empossado em cargo público entrar em exercício, contados da data da posse. O servidor que não entrar em exercício no prazo será exonerado do cargo.',
        examTip: 'Não tomou posse = ato sem efeito. Tomou posse e não entrou em exercício = EXONERAÇÃO.',
      },
      {
        id: 'ma-art-142',
        number: 'Arts. 142–150',
        title: 'Penalidades Disciplinares (MA)',
        highYield: false,
        text: 'São penalidades disciplinares: I - advertência; II - suspensão (não excederá 90 dias); III - demissão; IV - cassação de aposentadoria ou disponibilidade; V - destituição de cargo em comissão.',
      },
    ],
  },
  {
    id: 'law-ibge-5534',
    title: 'Lei nº 5.534/1968 & Código de Ética do IBGE',
    shortTitle: 'Lei 5.534/68 + Ética IBGE',
    subjectId: 'ibge_tecnicos',
    contests: 'IBGE (APM, ACS, ACM, Recenseador, Técnico)',
    articles: [
      {
        id: 'ibge-art-1',
        number: 'Lei 5.534, Art. 1º',
        title: 'Obrigatoriedade e Sigilo Estatístico',
        highYield: true,
        text: 'Toda pessoa natural ou jurídica de direito público ou privado que esteja sob a jurisdição da lei brasileira é obrigada a prestar as informações solicitadas pelo IBGE para a execução do Plano Nacional de Estatísticas. Parágrafo único: As informações prestadas terão caráter sigiloso, serão usadas exclusivamente para fins estatísticos, e não poderão ser objeto de certidão, nem, em hipótese alguma, servirão de prova em processo administrativo, fiscal ou judicial.',
        examTip: 'Cai em todas as provas do IBGE: resposta obrigatória + sigilo absoluto (não serve como prova fiscal/judicial).',
      },
      {
        id: 'ibge-etica-1',
        number: 'Código IBGE, Seção I',
        title: 'Dignidade, Decoro e Aplicação Fora do Cargo',
        highYield: true,
        text: 'A dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais são primados maiores que devem nortear o servidor público no IBGE, seja no exercício do cargo ou função, ou fora dele, já que refletirá o exercício da vocação do próprio poder estatal.',
        examTip: 'Aplica-se inclusive aos contratados temporários (APM/Recenseador).',
      },
      {
        id: 'ibge-etica-com',
        number: 'Código IBGE, Seção II',
        title: 'Comissão de Ética — Penalidade de Censura',
        highYield: true,
        text: 'À Comissão de Ética incumbe orientar e aconselhar sobre a ética profissional do servidor, e aplicar a penalidade de censura, fundamentada em parecer por todos assinado.',
      },
    ],
  },
  {
    id: 'law-cp-adm',
    title: 'Código Penal — Crimes contra a Administração Pública',
    shortTitle: 'CP (Arts. 312–327)',
    subjectId: 'penal_processual',
    contests: 'TJ-MA, MP-MA, Tribunais, Polícias',
    articles: [
      {
        id: 'cp-312',
        number: 'Art. 312',
        title: 'Peculato (Apropriação, Desvio e Culposo)',
        highYield: true,
        text: 'Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio: Pena - reclusão, de 2 a 12 anos, e multa. § 2º Se o funcionário concorre culposamente para o crime de outrem: detenção de 3 meses a 1 ano (a reparação do dano antes da sentença irrecorrível extingue a punibilidade).',
        examTip: 'Peculato culposo: reparou o dano ANTES da sentença = extingue punibilidade; APÓS = reduz pena pela metade.',
      },
      {
        id: 'cp-316',
        number: 'Art. 316',
        title: 'Concussão',
        highYield: true,
        text: 'Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida: Pena - reclusão, de 2 a 12 anos, e multa.',
        examTip: 'Verbo-chave: EXIGIR. É crime formal (consuma-se com a simples exigência).',
      },
      {
        id: 'cp-317',
        number: 'Art. 317',
        title: 'Corrupção Passiva',
        highYield: true,
        text: 'Solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou aceitar promessa de tal vantagem.',
        examTip: 'Verbos-chave: SOLICITAR, RECEBER ou ACEITAR PROMESSA.',
      },
      {
        id: 'cp-319',
        number: 'Art. 319',
        title: 'Prevaricação',
        highYield: true,
        text: 'Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal.',
        examTip: 'Diferença para Corrupção Passiva Privilegiada (§ 2º do 317): na prevaricação não há pedido/influência de terceiro, apenas sentimento pessoal.',
      },
    ],
  },
];
