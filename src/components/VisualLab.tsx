import React, { useEffect, useMemo, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  Archive,
  CheckCircle2,
  Cpu,
  Database,
  FlaskConical,
  Map,
  Scale,
  ShieldCheck,
  Target,
  TrendingUp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ContestConfig, SubjectId, UserStudyState } from '../types';

/**
 * Laboratório Visual: 11 cenas de estudo em diagramas 2D (barras e blocos
 * rotulados por cor), com legenda didática, dica de prova, mini-quiz de
 * fixação, simulador SAC x Price e leitura em voz alta (TTS).
 */

type LabSceneId =
  | 'memory_palace'
  | 'database'
  | 'neural'
  | 'security'
  | 'law_budget'
  | 'finance'
  | 'logistics'
  | 'seguridade_rpps'
  | 'maranhao_geo'
  | 'cpc_prazos'
  | 'ibge_censo';

interface LabSceneMeta {
  id: LabSceneId;
  shortLabel: string;
  title: string;
  subjectLabel: string;
  description: string;
  fgvTip: string;
  legend: { color: string; title: string; detail: string }[];
  icon: React.ReactNode;
}

const LAB_SCENES: LabSceneMeta[] = [
  {
    id: 'memory_palace',
    shortLabel: 'Seu Progresso',
    title: 'Palácio da Memória — Domínio Real nas Disciplinas do Concurso',
    subjectLabel: 'Painel Conectado ao Seu Histórico',
    description:
      'Cada barra representa uma disciplina do seu concurso ativo. O comprimento e a cor refletem sua taxa real de acertos — clique em uma disciplina no painel de domínio para treinar!',
    fgvTip:
      'Priorize as disciplinas vermelhas (< 50%) e sem treino antes das verdes (≥ 70%) para maximizar sua nota de corte.',
    legend: [
      { color: '#10b981', title: 'Verde — Domínio ≥ 70%', detail: 'Disciplina em nível competitivo; mantenha com revisões espaçadas.' },
      { color: '#f59e0b', title: 'Âmbar — Atenção 50% a 69%', detail: 'Zona de ganho rápido: foque em questões comentadas e Lei Seca.' },
      { color: '#ef4444', title: 'Vermelho — Crítica (< 50%)', detail: 'Exige reforço imediato com apostila + caderno de erros.' },
    ],
    icon: <Target size={16} />,
  },
  {
    id: 'seguridade_rpps',
    shortLabel: 'Seguridade / RPPS',
    title: 'Tripé da Seguridade Social & Fluxo RPPS',
    subjectLabel: 'Direito Previdenciário • IPREV-MA & INSS',
    description:
      'Os 3 pilares da Seguridade (Saúde, Assistência e Previdência) e o núcleo contributivo da gestão previdenciária.',
    fgvTip:
      'Saúde e Assistência independem de contribuição; Previdência Social tem caráter contributivo e filiação obrigatória (CF art. 201 e art. 40).',
    legend: [
      { color: '#10b981', title: 'Verde — Saúde Universal', detail: 'Direito de todos, independe de contribuição.' },
      { color: '#f59e0b', title: 'Âmbar — Assistência Seletiva', detail: 'A quem dela necessitar, independe de contribuição (BPC/LOAS).' },
      { color: '#38bdf8', title: 'Azul — Previdência & RPPS (núcleo contributivo)', detail: 'Caráter contributivo e solidário; equilíbrio financeiro e atuarial.' },
    ],
    icon: <ShieldCheck size={16} />,
  },
  {
    id: 'maranhao_geo',
    shortLabel: 'Maranhão',
    title: 'Geografia & História do Maranhão: Biomas, Bacias & Cronologia',
    subjectLabel: 'Conhecimentos Regionais • Concurso MA',
    description:
      'A transição Amazônia–Cocais–Cerrado, as bacias genuínas Itapecuru/Mearim e os marcos 1612, 1684 e 1838.',
    fgvTip:
      'Itapecuru e Mearim são bacias genuinamente maranhenses; na divisão oficial do IBGE, o Maranhão pertence à Região Nordeste.',
    legend: [
      { color: '#16a34a', title: 'Oeste — Amazônia & Gurupi', detail: 'Floresta Amazônica e Estrada de Ferro Carajás até o Porto do Itaqui.' },
      { color: '#eab308', title: 'Centro/Sul — Cocais & Cerrado', detail: 'Babaçuais de transição e fronteira agrícola do MATOPIBA (Balsas).' },
      { color: '#0ea5e9', title: 'Norte — São Luís & Bacias', detail: '1612 França Equinocial, 1684 Beckman, 1838 Balaiada; rios Itapecuru e Mearim.' },
    ],
    icon: <Map size={16} />,
  },
  {
    id: 'cpc_prazos',
    shortLabel: 'CPC & Crimes',
    title: 'Prazos em Dias Úteis (CPC/2015) & Crimes contra a Adm. Pública',
    subjectLabel: 'Direito Penal & Processual Civil • TJ-MA / MP-MA',
    description:
      'Linha do tempo comparando os 15 dias úteis dos recursos gerais, os 5 dias úteis dos Embargos e o núcleo dos crimes funcionais.',
    fgvTip:
      'Embargos de Declaração = 5 dias úteis; demais recursos (Apelação, Agravo, REsp/RE) = 15 dias úteis. Concussão = EXIGIR; Corrupção Passiva = SOLICITAR/RECEBER.',
    legend: [
      { color: '#7c3aed', title: '15 dias úteis — Recursos Gerais', detail: 'Apelação, Agravo de Instrumento e Interno em 15 dias úteis (art. 1.003 § 5º).' },
      { color: '#f43f5e', title: '5 dias úteis — Embargos de Declaração', detail: 'Único recurso típico com prazo de 5 dias úteis (art. 1.023 CPC).' },
      { color: '#f59e0b', title: 'Âmbar — Núcleo Penal (Arts. 312–319)', detail: 'Peculato, Concussão, Corrupção Passiva e Prevaricação.' },
    ],
    icon: <Scale size={16} />,
  },
  {
    id: 'ibge_censo',
    shortLabel: 'IBGE & Censo',
    title: 'Hierarquia Territorial do IBGE: UF → Município → Setor Censitário',
    subjectLabel: 'Conhecimentos Técnicos IBGE • APM & Técnico',
    description:
      'Visualize a divisão territorial de coleta do IBGE: do Posto de Coleta aos Setores Censitários urbanos e rurais protegidos pelo sigilo da Lei 5.534/68.',
    fgvTip:
      'Setor Censitário é a menor unidade territorial de coleta; dados têm sigilo absoluto e jamais servem como prova fiscal ou judicial.',
    legend: [
      { color: '#0d9488', title: 'Verde — Posto de Coleta (Base)', detail: 'Unidade operacional de apoio e supervisão do APM e Recenseadores.' },
      { color: '#38bdf8', title: 'Azul — Setores Censitários', detail: 'Áreas contínuas com limites físicos identificáveis em campo.' },
      { color: '#f59e0b', title: 'Âmbar — Lei 5.534/68 (sigilo)', detail: 'Obrigatoriedade de resposta + sigilo estatístico absoluto.' },
    ],
    icon: <TrendingUp size={16} />,
  },
  {
    id: 'database',
    shortLabel: 'Banco de Dados',
    title: 'Modelo Relacional: Tabelas, Chaves PK/FK e INNER JOIN',
    subjectLabel: 'Letramento em Tecnologia • Tópicos 1.1–1.2',
    description:
      'Como um SGBD relacional liga tabelas normalizadas (1FN/2FN/3FN) usando Chave Primária (PK) e Chave Estrangeira (FK) sem duplicar dados.',
    fgvTip:
      'Chave Primária (PK) NUNCA aceita NULL nem duplicata; Chave Estrangeira (FK) garante integridade referencial e PODE aceitar NULL quando o vínculo é opcional.',
    legend: [
      {
        color: '#f59e0b',
        title: 'Dourado — Chave Primária (PK)',
        detail: 'Identifica unicamente cada linha (ex.: id_servidor, id_lotacao). Jamais repete ou fica vazia.',
      },
      {
        color: '#38bdf8',
        title: 'Azul — Chave Estrangeira (FK) / JOIN',
        detail: 'Liga a FK da tabela filha à PK da tabela pai (relação 1:N — integridade referencial).',
      },
      {
        color: '#10b981',
        title: 'Verde — Tabelas Normalizadas (3FN)',
        detail: 'Departamentos, Servidores e Processos separados para eliminar redundância e anomalias de atualização.',
      },
    ],
    icon: <Database size={15} />,
  },
  {
    id: 'neural',
    shortLabel: 'Rede Neural & IA',
    title: 'Deep Learning & IA Generativa: Camadas Neurais e Fluxo de Sinais',
    subjectLabel: 'Letramento em Tecnologia • Tópicos 3.1–3.2',
    description:
      'Observe o fluxo de dados em uma rede neural profunda (Deep Learning): camada de entrada (dados/prompt), camadas ocultas (pesos ajustados no treino) e saída probabilística.',
    fgvTip:
      'FGV distingue: ML Supervisionado (rotulado), Não Supervisionado (agrupamento), Overfitting (decora o treino e falha no teste) e Alucinação em LLMs (falsa porém plausível).',
    legend: [
      {
        color: '#38bdf8',
        title: 'Camada 1 (Azul) — Entrada (Input / Prompt)',
        detail: 'Recebe atributos numéricos, texto tokenizado ou sinais brutos antes do processamento.',
      },
      {
        color: '#a78bfa',
        title: 'Camadas 2 e 3 (Violeta) — Camadas Ocultas (Deep Learning)',
        detail: 'Múltiplas camadas de neurônios com pesos calibrados na fase de treinamento e validação.',
      },
      {
        color: '#fbbf24',
        title: 'Camada 4 (Dourado) — Saída (Classificação / Tokens LLM)',
        detail: 'Produz probabilidades (ex.: detectar fraude ou prever próximo token) — exige supervisão humana.',
      },
    ],
    icon: <Cpu size={15} />,
  },
  {
    id: 'security',
    shortLabel: 'Segurança & LGPD',
    title: 'Defesa em Profundidade: Tríade CID, Criptografia e LGPD',
    subjectLabel: 'Letramento em Tecnologia & Segurança Institucional',
    description:
      'O ativo/dado pessoal protegido pelas três frentes da Tríade CID (Confidencialidade, Integridade e Disponibilidade) + controles de autenticidade e LGPD.',
    fgvTip:
      'Criptografia Simétrica (AES — 1 chave, rápida) vs. Assimétrica (RSA — par pública/privada; assinatura usa chave PRIVADA do remetente para garantir autenticidade e não repúdio).',
    legend: [
      {
        color: '#f59e0b',
        title: 'Dourado — Ativo Crítico & Dado Pessoal (LGPD)',
        detail: 'Protegido pelos princípios da finalidade, necessidade, segurança e prevenção (art. 6º LGPD).',
      },
      {
        color: '#38bdf8',
        title: 'Azul — Confidencialidade (Criptografia / MFA)',
        detail: 'Impede acesso por não autorizados (cifragem AES/RSA e privilégio mínimo).',
      },
      {
        color: '#10b981',
        title: 'Verde — Integridade (Hash SHA-256 / Assinatura)',
        detail: 'Garante que a informação não foi alterada indevidamente durante armazenamento ou trânsito.',
      },
      {
        color: '#f43f5e',
        title: 'Coral — Disponibilidade (Backup 3-2-1 / RTO & RPO)',
        detail: 'Assegura continuidade contra ransomware e falhas, mantendo o sistema acessível quando necessário.',
      },
    ],
    icon: <ShieldCheck size={15} />,
  },
  {
    id: 'law_budget',
    shortLabel: 'Pirâmide & AFO',
    title: 'Pirâmide Normativa (Kelsen / CF-88) + Órbita Orçamentária (PPA → LDO → LOA)',
    subjectLabel: 'Direito Constitucional/Adm & Gestão Orçamentária (AFO)',
    description:
      'A hierarquia das normas jurídicas (nenhuma norma inferior contraria a superior) ao lado do ciclo orçamentário integrado (PPA → LDO → LOA).',
    fgvTip:
      'Lei Complementar (LC 101/00 LRF, LC 179/21 BCB) exige MAIORIA ABSOLUTA; Lei Ordinária (8.112/90, 14.133/21) exige MAIORIA SIMPLES. Decreto (1.171/94) não contraria a lei!',
    legend: [
      {
        color: '#f59e0b',
        title: 'Topo Dourado — Constituição Federal de 1988 (CF/88)',
        detail: 'Norma suprema: Princípios (arts. 1º–4º), Direitos (art. 5º) e Administração Pública LIMPE (art. 37).',
      },
      {
        color: '#38bdf8',
        title: 'Nível 2 (Azul) — Leis Complementares & Ordinárias',
        detail: 'LC 101/00 (LRF), LC 179/21 (BCB), Lei 8.112/90, Lei 8.429/92 e Lei 14.133/21.',
      },
      {
        color: '#10b981',
        title: 'Base (Verde) — Atos Infralegais & Regulamentares',
        detail: 'Decreto 1.171/94 (Ética), Decreto 9.203/17 (Governança), portarias e resoluções internas.',
      },
      {
        color: '#c084fc',
        title: 'Violeta — Ciclo PPA (4 anos) → LDO (Anual) → LOA (Anual)',
        detail: 'Planejamento conectado às metas anuais e à execução (Empenho → Liquidação → Pagamento).',
      },
    ],
    icon: <Scale size={15} />,
  },
  {
    id: 'finance',
    shortLabel: 'SAC × Price',
    title: 'Matemática Financeira: SAC vs. Tabela Price & Juros Compostos',
    subjectLabel: 'RLM & Matemática Financeira • BCB 2026',
    description:
      'Compare as parcelas do sistema SAC (caem linearmente em PA) com as parcelas constantes da Tabela Price e a curva exponencial dos Juros Compostos. Use o simulador abaixo para testar valores.',
    fgvTip:
      'Na 1ª prestação, o SAC é MAIS CARO que a Price, porém o SAC amortiza mais rápido e paga MENOS JUROS TOTAIS ao final! Na Price, a amortização cresce em PG à razão (1 + i).',
    legend: [
      {
        color: '#10b981',
        title: 'Verde — Prestações SAC (Decrescentes em PA)',
        detail: 'Amortização fixa (PV/n); juros e parcelas caem a cada mês por valor constante igual a A × i.',
      },
      {
        color: '#f59e0b',
        title: 'Dourado — Prestações Tabela Price (Constantes)',
        detail: 'Valor da parcela permanece idêntico do 1º ao último mês; juros caem e amortização sobe em PG.',
      },
      {
        color: '#38bdf8',
        title: 'Azul — Curva Exponencial de Juros Compostos',
        detail: 'M = C·(1 + i)^t acelera a cada período (juros sobre juros), superando rapidamente os juros simples.',
      },
    ],
    icon: <TrendingUp size={15} />,
  },
  {
    id: 'logistics',
    shortLabel: 'Curva ABC & Arquivos',
    title: 'Curva ABC de Estoques (Pareto 80/20) + 3 Idades Arquivísticas',
    subjectLabel: 'Gestão Logística, Patrimonial e Arquivologia',
    description:
      'Os blocos da Curva de Pareto (Classe A concentra ~80% do valor com poucos itens) e o fluxo documental pelas 3 Idades (Corrente → Intermediário → Permanente).',
    fgvTip:
      'Pegadinha FGV: Classe A NÃO tem a maior quantidade física de itens — ela tem o MAIOR VALOR MONETÁRIO! E no Arquivo Permanente (3ª idade), documentos JAMAIS são eliminados.',
    legend: [
      {
        color: '#f59e0b',
        title: 'Dourado — Classe A (~20% itens / ~80% valor)',
        detail: 'Controle rigoroso, inventário frequente e reposição monitorada (Ponto de Pedido + Estoque de Segurança).',
      },
      {
        color: '#38bdf8',
        title: 'Azul — Classe B (~30% itens / ~15% valor)',
        detail: 'Itens intermediários com controle moderado e revisão periódica.',
      },
      {
        color: '#94a3b8',
        title: 'Cinza — Classe C (~50% itens / ~5% valor)',
        detail: 'Grande volume físico, baixo valor unitário — controle simplificado.',
      },
      {
        color: '#a78bfa',
        title: 'Violeta — 3 Idades Arquivísticas (Lei 8.159/91)',
        detail: 'Corrente (uso diário) → Intermediário (guarda temporária) → Permanente (valor histórico imprescritível).',
      },
    ],
    icon: <Archive size={15} />,
  },
];

interface ScenePracticeItem {
  subjectId: SubjectId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const SCENE_PRACTICE: Record<LabSceneId, ScenePracticeItem> = {
  memory_palace: {
    subjectId: 'direito',
    question: 'Qual estratégia de estudo gera maior ganho de pontos líquidos na reta final de um concurso?',
    options: [
      'Estudar apenas as matérias que você já domina acima de 85%.',
      'Atacar as disciplinas de maior peso no edital que estão abaixo de 60% de acerto.',
      'Ler apenas teoria sem resolver questões da banca organizadora.',
      'Deixar toda a revisão para a véspera da prova.',
    ],
    correctIndex: 1,
    explanation: 'Ganhar 20% em uma matéria de peso alto onde você está em 45% rende muito mais pontos do que subir de 85% para 90% em uma matéria já dominada.',
  },
  seguridade_rpps: {
    subjectId: 'previdenciario',
    question: 'Na Seguridade Social (CF/88, arts. 194–204), qual ramo exige caráter contributivo e filiação obrigatória?',
    options: [
      'Apenas a Assistência Social (BPC/LOAS).',
      'Apenas a Saúde Pública (SUS).',
      'A Previdência Social (RGPS e RPPS).',
      'Todos os três ramos exigem contribuição prévia.',
    ],
    correctIndex: 2,
    explanation: 'Saúde e Assistência independem de contribuição; somente a Previdência Social (art. 201 e art. 40) tem caráter contributivo.',
  },
  maranhao_geo: {
    subjectId: 'historia_geo_ma',
    question: 'Quais bacias hidrográficas são consideradas genuinamente maranhenses e qual revolta popular ocorreu no MA entre 1838 e 1841?',
    options: [
      'São Francisco e Parnaíba; Revolta da Chibata.',
      'Itapecuru e Mearim; Balaiada.',
      'Tocantins e Araguaia; Revolta de Beckman.',
      'Gurupi e Tapajós; Cabanagem.',
    ],
    correctIndex: 1,
    explanation: 'Itapecuru e Mearim nascem e deságuam no Maranhão; a Balaiada (1838–1841) foi a grande revolta popular maranhense do Período Regencial.',
  },
  cpc_prazos: {
    subjectId: 'direito',
    question: 'No CPC/2015, qual é o prazo para os Embargos de Declaração e como se contam os prazos processuais em dias?',
    options: [
      '15 dias corridos.',
      '5 dias úteis (exceção à regra geral de 15 dias úteis).',
      '10 dias úteis.',
      '5 dias corridos.',
    ],
    correctIndex: 1,
    explanation: 'Art. 219 (dias úteis) e art. 1.023 (5 dias úteis para Embargos de Declaração; 15 dias úteis para os demais recursos — art. 1.003 § 5º).',
  },
  ibge_censo: {
    subjectId: 'ibge_tecnicos',
    question: 'Qual é a menor unidade territorial contínua de coleta do IBGE percorrida por um único agente/recenseador?',
    options: [
      'Mesorregião Estatística.',
      'Setor Censitário.',
      'Área de Ponderação.',
      'Distrito Federal.',
    ],
    correctIndex: 1,
    explanation: 'O Setor Censitário é a menor unidade territorial de coleta, com limites físicos identificáveis em campo.',
  },
  database: {
    subjectId: 'tecnologia',
    question: 'Qual princípio da Modelagem Relacional garante que uma Chave Estrangeira (FK) só aponte para um registro válido existente?',
    options: [
      'Integridade de Domínio.',
      'Integridade Referencial.',
      'Primeira Forma Normal (1FN).',
      'Atomicidade de Transação.',
    ],
    correctIndex: 1,
    explanation: 'Integridade Referencial impede valores órfãos na Foreign Key, exigindo correspondência com a Primary Key da tabela pai.',
  },
  neural: {
    subjectId: 'tecnologia',
    question: 'Qual camada do modelo OSI / TCP-IP é responsável pelo roteamento lógico por endereço IP entre redes distintas?',
    options: [
      'Camada de Enlace (MAC).',
      'Camada de Rede (IP).',
      'Camada de Transporte (TCP/UDP).',
      'Camada Física.',
    ],
    correctIndex: 1,
    explanation: 'A Camada de Rede (Camada 3 OSI) realiza o endereçamento lógico (IP) e o roteamento de pacotes.',
  },
  security: {
    subjectId: 'tecnologia',
    question: 'Na LGPD (Lei nº 13.709/2018), qual é a diferença entre Dado Pessoal Sensível e Dado Anonimizado?',
    options: [
      'O dado anonimizado exige consentimento expresso sempre.',
      'O dado sensível envolve origem racial, saúde, biometria, religião etc.; o anonimizado perde a possibilidade de associação ao titular e não se sujeita à LGPD (se irreversível).',
      'Ambos têm exatamente o mesmo tratamento jurídico.',
      'Dado sensível é apenas o CPF.',
    ],
    correctIndex: 1,
    explanation: 'Art. 5º, II (dado sensível) e art. 12 da LGPD (dados anonimizados não são considerados dados pessoais salvo reversão).',
  },
  law_budget: {
    subjectId: 'orcamentaria_financeira',
    question: 'Qual é a sequência obrigatória dos 3 estágios da Despesa Pública na Lei nº 4.320/1964?',
    options: [
      'Liquidação → Empenho → Pagamento.',
      'Empenho → Liquidação → Pagamento.',
      'Previsão → Arrecadação → Recolhimento.',
      'Pagamento → Empenho → Liquidação.',
    ],
    correctIndex: 1,
    explanation: 'Despesa: Empenho (reserva orçamentária) → Liquidação (verificação do direito adquirido) → Pagamento. (Receita é Previsão, Lançamento, Arrecadação, Recolhimento).',
  },
  finance: {
    subjectId: 'rlm',
    question: 'Comparando o Sistema SAC com a Tabela Price para um mesmo valor, prazo e taxa de juros:',
    options: [
      'A Tabela Price paga menos juros totais ao final.',
      'No SAC, a amortização é constante, a 1ª parcela é maior, mas o total de juros pagos ao final é menor.',
      'No SAC, todas as parcelas são iguais do início ao fim.',
      'Na Tabela Price, a amortização é constante.',
    ],
    correctIndex: 1,
    explanation: 'No SAC a amortização é constante (PV/n), reduzindo o saldo devedor mais rápido e gerando menos juros totais.',
  },
  logistics: {
    subjectId: 'logistica_patrimonial',
    question: 'Na classificação ABC de estoques e nas 3 Idades Arquivísticas (Lei nº 8.159/91), é CORRETO afirmar:',
    options: [
      'Classe A possui a maior quantidade física de itens e o Arquivo Permanente permite eliminação sumária.',
      'Classe A concentra ~80% do valor financeiro com poucos itens; documentos do Arquivo Permanente jamais são eliminados.',
      'Classe C representa 80% do faturamento.',
      'Arquivo Corrente guarda documentos sem uso administrativo.',
    ],
    correctIndex: 1,
    explanation: 'Na Curva ABC, Classe A = maior valor monetário (~80% do valor, ~20% dos itens). Na Arquivologia, o Arquivo Permanente é inalienável e imprescritível.',
  },
};

export interface VisualLabProps {
  state?: UserStudyState;
  contestConfig?: ContestConfig;
  onGoToQuestions?: (subjectId: SubjectId) => void;
}

export const VisualLab: React.FC<VisualLabProps> = ({ state, contestConfig, onGoToQuestions }) => {
  const [sceneId, setSceneId] = useState<LabSceneId>('memory_palace');
  const [selectedLegendIdx, setSelectedLegendIdx] = useState<number | null>(null);
  const [speaking, setSpeaking] = useState(false);
  // Sem speechSynthesis o botão não fazia nada em silêncio.
  const [speechSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );

  // Simulador SAC x Price ao vivo (para a cena 'finance')
  const [simPV, setSimPV] = useState(60000);
  const [simRate, setSimRate] = useState(1.5); // % ao mês
  const [simMonths, setSimMonths] = useState(12);

  // Quiz prático da cena
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizRevealed, setQuizRevealed] = useState(false);

  const activeMeta = LAB_SCENES.find((s) => s.id === sceneId) ?? LAB_SCENES[0];
  const practice = SCENE_PRACTICE[sceneId];
  const selectedLegend = selectedLegendIdx !== null ? activeMeta.legend[selectedLegendIdx] : null;

  useEffect(() => {
    setQuizChoice(null);
    setQuizRevealed(false);
    setSelectedLegendIdx(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, [sceneId]);

  // Domínio real por disciplina (cena "Seu Progresso" + painel de treino)
  const subjectStats = useMemo(() => {
    if (!state || !contestConfig) return [];
    const answers = Object.values(state.answers || {});
    return contestConfig.subjects.slice(0, 6).map((s) => {
      const subAns = answers.filter((a) => a.subjectId === s.id);
      const ok = subAns.filter((a) => a.isCorrect).length;
      const pct = subAns.length ? Math.round((ok / subAns.length) * 100) : 0;
      return { id: s.id, name: s.shortName || s.name, total: subAns.length, pct };
    });
  }, [state, contestConfig]);

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const text = selectedLegend
      ? `${selectedLegend.title}. ${selectedLegend.detail}`
      : `${activeMeta.title}. ${activeMeta.description} Como cai na prova: ${activeMeta.fgvTip}`;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR';
    u.rate = state?.settings?.speechRate ?? 1.0;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const barColor = (pct: number, total: number) =>
    total === 0 ? '#94a3b8' : pct >= 70 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#ef4444';

  // Uma legenda só: quando o palco já mostra os blocos da legenda
  // (tocáveis), a lista ao lado repetia título+detalhe dos mesmos itens
  // (e o detalhe do selecionado aparecia pela 3ª vez). Nesse caso a
  // lista some e o detalhe vem do bloco tocado; ela só fica na cena de
  // progresso, em que o palco mostra barras de disciplina, não blocos.
  const stageShowsLegendBlocks = !(sceneId === 'memory_palace' && subjectStats.length > 0);

  return (
    <div className="view-stack">
      <div className="card u-stack-12">
        <div className="header-top-row">
          <div>
            <h2 className="section-h2 u-row-8">
              <FlaskConical size={18} color="var(--brand)" /> Laboratório Visual (Estudo + Mini-Quiz)
            </h2>
            <p className="page-sub">
              Explore o diagrama da cena, toque nos blocos da legenda para inspecionar e responda o desafio prático de fixação.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={handleSpeak}
            disabled={!speechSupported}
            aria-pressed={speaking}
            title={speechSupported ? undefined : 'Leitura em voz alta não suportada neste navegador'}
          >
            {speaking ? <VolumeX size={14} aria-hidden="true" /> : <Volume2 size={14} aria-hidden="true" />}
            {speaking ? 'Parar' : selectedLegend ? 'Ouvir Bloco' : 'Ouvir Resumo'}
          </button>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Cenas de estudo do laboratório visual" onKeyDown={handleTablistKeyDown}>
          {LAB_SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              className="tab-item u-inline-row-6"
              aria-selected={sceneId === s.id} tabIndex={sceneId === s.id ? 0 : -1}
              onClick={() => setSceneId(s.id)}
            >
              {s.icon}
              {s.shortLabel}
            </button>
          ))}
        </div>

        <div className="visual-lab-layout">
          {/* Diagrama 2D da cena: barras de progresso real ou blocos da legenda */}
          <div className="visual-lab-stage" role="group" aria-label={`Diagrama: ${activeMeta.title}`}>
            <div className="visual-lab-stage-head">
              <span className="visual-lab-stage-icon">{activeMeta.icon}</span>
              <strong>{activeMeta.shortLabel}</strong>
            </div>
            {!stageShowsLegendBlocks ? (
              <div className="u-grid-10">
                {subjectStats.map((st) => (
                  <div key={st.id} className="u-grid-4">
                    <div className="u-between-fs80">
                      <span style={{ minWidth: 0, overflowWrap: 'break-word' }}>{st.name}</span>
                      <strong className="tabular">{st.total > 0 ? `${st.pct}%` : 'sem treino'}</strong>
                    </div>
                    <div
                      className="progress-track u-h-10"
                      role="progressbar"
                      aria-label={`Domínio em ${st.name}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={st.pct}
                    >
                      <div
                        className="progress-fill"
                        style={{ width: `${Math.max(3, st.pct)}%`, background: barColor(st.pct, st.total) }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="visual-lab-blocks">
                {activeMeta.legend.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    className="visual-lab-block"
                    aria-pressed={selectedLegendIdx === idx}
                    onClick={() => setSelectedLegendIdx(selectedLegendIdx === idx ? null : idx)}
                    style={{
                      borderColor: item.color,
                      background: `color-mix(in srgb, ${item.color} ${selectedLegendIdx === idx ? 22 : 10}%, transparent)`,
                    }}
                  >
                    <span className="legend-dot" style={{ background: item.color }} />
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="visual-lab-legend">
            <span className="tag u-tag-brand">
              {activeMeta.subjectLabel}
            </span>
            <h3 className="u-h-105-lh">{activeMeta.title}</h3>
            <p className="u-p-86-lh">
              {activeMeta.description}
            </p>

            {selectedLegend && (
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: `1px solid ${selectedLegend.color}`,
                  background: `color-mix(in srgb, ${selectedLegend.color} 10%, transparent)`,
                  display: 'grid',
                  gap: 4,
                }}
              >
                <strong className="u-fs-86">{selectedLegend.title}</strong>
                <div className="u-fs82-lh15">{selectedLegend.detail}</div>
              </div>
            )}

            {stageShowsLegendBlocks ? (
              !selectedLegend && (
                <p className="u-note-78">
                  Toque em um bloco do diagrama para ver o detalhe dele aqui.
                </p>
              )
            ) : (
              <div className="u-grid-8">
                {activeMeta.legend.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    className="legend-item-row legend-item-btn"
                    aria-pressed={selectedLegendIdx === idx}
                    onClick={() => setSelectedLegendIdx(selectedLegendIdx === idx ? null : idx)}
                  >
                    <span className="legend-dot" style={{ background: item.color }} />
                    <span>
                      <span className="u-block-700-84">{item.title}</span>
                      <span className="u-block-note79">{item.detail}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="callout-box lab-tip-box">
              <span><strong>Como cai na prova:</strong> {activeMeta.fgvTip}</span>
              {onGoToQuestions && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onGoToQuestions(practice.subjectId)}
                >
                  <Target size={13} /> Treinar esta Matéria
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Simulador Matemático Interativo ao Vivo (SAC x Price) */}
        {sceneId === 'finance' && (() => {
          const i = simRate / 100;
          const n = simMonths;
          const amort = simPV / n;
          const sacFirst = amort + simPV * i;
          const sacLast = amort + amort * i;
          const sacTotalInterest = ((simPV * i) + (amort * i)) * (n / 2);
          const priceFactor = i === 0 ? 1 / n : (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
          const pricePMT = simPV * priceFactor;
          const priceTotalInterest = pricePMT * n - simPV;
          const saved = Math.max(0, priceTotalInterest - sacTotalInterest);
          const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

          return (
            <div className="lab-simulator">
              <strong className="u-fs-92">Simulador ao Vivo: SAC vs. Tabela Price (Teste na hora!)</strong>
              <div className="grid-3 u-gap-10">
                <label className="range-label-80">
                  <span>Valor Financiado (PV): <strong className="tabular">{fmt(simPV)}</strong></span>
                  <input type="range" min={10000} max={200000} step={5000} value={simPV} onChange={(e) => setSimPV(Number(e.target.value))} />
                </label>
                <label className="range-label-80">
                  <span>Taxa Mensal (i): <strong className="tabular">{simRate.toFixed(1).replace('.', ',')}% a.m.</strong></span>
                  <input type="range" min={0.5} max={4} step={0.1} value={simRate} onChange={(e) => setSimRate(Number(e.target.value))} />
                </label>
                <label className="range-label-80">
                  <span>Prazo (n): <strong className="tabular">{simMonths} meses</strong></span>
                  <input type="range" min={4} max={36} step={1} value={simMonths} onChange={(e) => setSimMonths(Number(e.target.value))} />
                </label>
              </div>
              <div className="grid-4 u-gap-8">
                <div className="subject-row-card">
                  <div className="u-note-74">1ª Parcela SAC</div>
                  <strong className="u-ink-emerald tabular">{fmt(sacFirst)}</strong>
                </div>
                <div className="subject-row-card">
                  <div className="u-note-74">Última Parcela SAC</div>
                  <strong className="u-ink-emerald tabular">{fmt(sacLast)}</strong>
                </div>
                <div className="subject-row-card">
                  <div className="u-note-74">Parcela Fixa Price</div>
                  <strong className="u-ink-amber tabular">{fmt(pricePMT)}</strong>
                </div>
                <div className="subject-row-card">
                  <div className="u-note-74">Economia de Juros (SAC)</div>
                  <strong className="u-ink-brand tabular">{fmt(saved)}</strong>
                </div>
              </div>
            </div>
          );
        })()}

      </div>

      <div className="grid-2 u-gap-14">
        {/* Desafio rápido da cena */}
        <div className="card u-grid-10-start">
          <div className="header-top-row">
            <strong className="lab-card-title">
              <CheckCircle2 size={16} color="var(--brand)" /> Desafio Prático da Cena: {activeMeta.shortLabel}
            </strong>
            <span className="tag">Fixação Imediata</span>
          </div>
          <p className="u-p-90-500">{practice.question}</p>
          <div className="u-grid-6" role="radiogroup" aria-label="Alternativas do desafio prático">
            {practice.options.map((opt, idx) => {
              const isSelected = quizChoice === idx;
              const isRight = idx === practice.correctIndex;
              let bg: string | undefined;
              let border: string | undefined;
              if (quizRevealed) {
                if (isRight) {
                  bg = 'rgba(16, 185, 129, 0.14)';
                  border = '1px solid var(--success)';
                } else if (isSelected) {
                  bg = 'rgba(239, 68, 68, 0.14)';
                  border = '1px solid var(--danger)';
                }
              } else if (isSelected) {
                bg = 'rgba(37, 99, 235, 0.12)';
                border = '1px solid var(--brand)';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  className="lab-quiz-option"
                  disabled={quizRevealed}
                  aria-checked={isSelected}
                  aria-label={
                    quizRevealed
                      ? `${opt}${isRight ? ' (resposta correta)' : isSelected ? ' (sua resposta, incorreta)' : ''}`
                      : undefined
                  }
                  style={{ background: bg, border }}
                  onClick={() => {
                    setQuizChoice(idx);
                    setQuizRevealed(true);
                  }}
                >
                  <span className="option-letter" aria-hidden="true">{String.fromCharCode(65 + idx)}</span>{' '}
                  <span>
                    {opt}
                    
                  </span>
                </button>
              );
            })}
          </div>
          {quizRevealed && (
            <div className="callout-box u-fs-82" role="status">
              <strong>{quizChoice === practice.correctIndex ? '✓ Correto!' : '✗ Atenção:'}</strong> {practice.explanation}
            </div>
          )}
        </div>

        {/* Domínio nas disciplinas (clique para treinar) */}
        <div className="card u-grid-12-start">
          <strong className="lab-card-title">
            <Target size={16} color="var(--brand)" /> Domínio nas Disciplinas do Concurso
          </strong>
          {subjectStats.length > 0 ? (
            <div className="u-grid-8">
              {subjectStats.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className="btn btn-sm lab-subject-row"
                  onClick={() => onGoToQuestions?.(st.id)}
                >
                  <span className="u-ellipsis">{st.name}</span>
                  <strong
                    className="tabular"
                    style={{
                      color:
                        st.total === 0
                          ? 'var(--muted)'
                          : st.pct >= 70
                            ? 'var(--success)'
                            : st.pct >= 50
                              ? 'var(--accent-ink)'
                              : 'var(--danger)',
                    }}
                  >
                    {st.total > 0 ? `${st.pct}% (${st.total}q)` : 'sem treino'}
                  </strong>
                </button>
              ))}
            </div>
          ) : (
            <p className="page-sub u-m-0">
              Responda questões no treino para ver aqui seu domínio real por disciplina.
            </p>
          )}
          {contestConfig && contestConfig.subjects.length > subjectStats.length && (
            <p className="page-sub u-m-0">
              Mostrando as {subjectStats.length} primeiras de {contestConfig.subjects.length}{' '}
              disciplinas deste concurso.
            </p>
          )}
          
          <p className="page-sub u-m-0">
            Para cronometrar o estudo, use o Pomodoro Global no Painel — ele continua ativo em todas as abas.
          </p>
        </div>
      </div>
    </div>
  );
};
