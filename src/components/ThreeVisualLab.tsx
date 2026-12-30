import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Archive,
  Box,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Pause,
  Play,
  RotateCcw,
  Scale,
  ShieldCheck,
  Target,
  TrendingUp,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ContestConfig, SubjectId, UserStudyState } from '../types';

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

interface LabHotspot {
  id: string;
  label: string;
  title: string;
  detail: string;
  color: string;
  subjectId?: SubjectId;
}

const LAB_SCENES: LabSceneMeta[] = [
  {
    id: 'memory_palace',
    shortLabel: 'Palácio 3D (Seu Progresso)',
    title: 'Palácio da Memória 3D — Domínio Real nas Disciplinas do Concurso',
    subjectLabel: 'Painel 3D Conectado ao Seu Histórico',
    description:
      'Cada torre 3D representa uma disciplina do seu concurso ativo. A altura e a cor refletem sua taxa real de acertos — clique em qualquer torre para inspecionar ou treinar!',
    fgvTip:
      'Priorize as torres vermelhas (< 50%) e cinzas (sem treino) antes das verdes (≥ 70%) para maximizar sua nota de corte.',
    legend: [
      { color: '#10b981', title: 'Torre Verde — Domínio ≥ 70%', detail: 'Disciplina em nível competitivo; mantenha com revisões espaçadas.' },
      { color: '#f59e0b', title: 'Torre Âmbar — Atenção 50% a 69%', detail: 'Zona de ganho rápido: foque em questões comentadas e Lei Seca.' },
      { color: '#ef4444', title: 'Torre Vermelha — Crítica (< 50%)', detail: 'Exige reforço imediato com apostila + caderno de erros.' },
    ],
    icon: <Target size={16} />,
  },
  {
    id: 'seguridade_rpps',
    shortLabel: 'Seguridade / RPPS',
    title: 'Tripé da Seguridade Social & Fluxo RPPS (IPREV-MA / FEPA)',
    subjectLabel: 'Direito Previdenciário • IPREV-MA & INSS',
    description:
      'Visualize os 3 pilares da Seguridade (Saúde, Assistência e Previdência) convergindo no núcleo contributivo e na gestão do IPREV-MA / FEPA.',
    fgvTip:
      'Saúde e Assistência independem de contribuição; Previdência Social tem caráter contributivo e filiação obrigatória (CF art. 201 e art. 40).',
    legend: [
      { color: '#10b981', title: 'Esfera Saúde — Universal', detail: 'Direito de todos, independe de contribuição.' },
      { color: '#f59e0b', title: 'Esfera Assistência — Seletiva', detail: 'A quem dela necessitar, independe de contribuição (BPC/LOAS).' },
      { color: '#38bdf8', title: 'Núcleo Previdência & RPPS (FEPA)', detail: 'Caráter contributivo e solidário; equilíbrio financeiro e atuarial.' },
    ],
    icon: <ShieldCheck size={16} />,
  },
  {
    id: 'maranhao_geo',
    shortLabel: 'Maranhão 3D',
    title: 'Geografia & História do Maranhão: Biomas, Bacias & Cronologia',
    subjectLabel: 'Conhecimentos Regionais • Concurso MA',
    description:
      'Blocos espaciais representando a transição Amazônia–Cocais–Cerrado, as bacias genuínas Itapecuru/Mearim e os marcos 1612, 1684 e 1838.',
    fgvTip:
      'Itapecuru e Mearim são bacias genuinamente maranhenses; na divisão oficial do IBGE, o Maranhão pertence à Região Nordeste.',
    legend: [
      { color: '#16a34a', title: 'Oeste — Amazônia & Gurupi', detail: 'Floresta Amazônica e Estrada de Ferro Carajás até o Porto do Itaqui.' },
      { color: '#eab308', title: 'Centro/Sul — Cocais & Cerrado', detail: 'Babaçuais de transição e fronteira agrícola do MATOPIBA (Balsas).' },
      { color: '#0ea5e9', title: 'Norte — São Luís & Bacias', detail: '1612 França Equinocial, 1684 Beckman, 1838 Balaiada; rios Itapecuru e Mearim.' },
    ],
    icon: <Box size={16} />,
  },
  {
    id: 'cpc_prazos',
    shortLabel: 'CPC & Crimes',
    title: 'Prazos em Dias Úteis (CPC/2015) & Crimes contra a Adm. Pública',
    subjectLabel: 'Direito Penal & Processual Civil • TJ-MA / MP-MA',
    description:
      'Linha temporal 3D comparando os 15 dias úteis dos recursos gerais, os 5 dias úteis dos Embargos e o núcleo dos crimes funcionais.',
    fgvTip:
      'Embargos de Declaração = 5 dias úteis; demais recursos (Apelação, Agravo, REsp/RE) = 15 dias úteis. Concussão = EXIGIR; Corrupção Passiva = SOLICITAR/RECEBER.',
    legend: [
      { color: '#7c3aed', title: 'Torre 15d — Recursos Gerais', detail: 'Apelação, Agravo de Instrumento e Interno em 15 dias úteis (art. 1.003 § 5º).' },
      { color: '#f43f5e', title: 'Torre 5d — Embargos de Declaração', detail: 'Único recurso típico com prazo de 5 dias úteis (art. 1.023 CPC).' },
      { color: '#f59e0b', title: 'Núcleo Penal — Arts. 312–319', detail: 'Peculato, Concussão, Corrupção Passiva e Prevaricação.' },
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
      { color: '#0d9488', title: 'Posto de Coleta (Base)', detail: 'Unidade operacional de apoio e supervisão do APM e Recenseadores.' },
      { color: '#38bdf8', title: 'Setores Censitários (Células)', detail: 'Áreas contínuas com limites físicos identificáveis em campo.' },
      { color: '#f59e0b', title: 'Escudo Lei 5.534/68', detail: 'Obrigatoriedade de resposta + sigilo estatístico absoluto.' },
    ],
    icon: <TrendingUp size={16} />,
  },
  {
    id: 'database',
    shortLabel: 'Banco de Dados',
    title: 'Modelo Relacional 3D: Tabelas, Chaves PK/FK e INNER JOIN',
    subjectLabel: 'Letramento em Tecnologia • Tópicos 1.1–1.2',
    description:
      'Visualize como um SGBD relacional liga tabelas normalizadas (1FN/2FN/3FN) usando Chave Primária (PK) e Chave Estrangeira (FK) sem duplicar dados.',
    fgvTip:
      'Chave Primária (PK) NUNCA aceita NULL nem duplicata; Chave Estrangeira (FK) garante integridade referencial e PODE aceitar NULL quando o vínculo é opcional.',
    legend: [
      {
        color: '#f59e0b',
        title: 'Blocos Dourados — Chave Primária (PK)',
        detail: 'Identifica unicamente cada linha (ex.: id_servidor, id_lotacao). Jamais repete ou fica vazia.',
      },
      {
        color: '#38bdf8',
        title: 'Pulsos Azuis — Chave Estrangeira (FK) / JOIN',
        detail: 'Feixes ligando a FK da tabela filha à PK da tabela pai (relação 1:N — integridade referencial).',
      },
      {
        color: '#10b981',
        title: 'Placas Translúcidas — Tabelas Normalizadas (3FN)',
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
    title: 'Defesa em Profundidade 3D: Tríade CID, Criptografia e LGPD',
    subjectLabel: 'Letramento em Tecnologia & Segurança Institucional',
    description:
      'O núcleo central representa o ativo/dado pessoal protegido pelos 3 anéis da Tríade CID (Confidencialidade, Integridade e Disponibilidade) + controles de autenticidade e LGPD.',
    fgvTip:
      'Criptografia Simétrica (AES — 1 chave, rápida) vs. Assimétrica (RSA — par pública/privada; assinatura usa chave PRIVADA do remetente para garantir autenticidade e não repúdio).',
    legend: [
      {
        color: '#f59e0b',
        title: 'Núcleo Central — Ativo Crítico & Dado Pessoal (LGPD)',
        detail: 'Protegido pelos princípios da finalidade, necessidade, segurança e prevenção (art. 6º LGPD).',
      },
      {
        color: '#38bdf8',
        title: 'Anel Azul — Confidencialidade (Criptografia / MFA)',
        detail: 'Impede acesso por não autorizados (cifragem AES/RSA e privilégio mínimo).',
      },
      {
        color: '#10b981',
        title: 'Anel Verde — Integridade (Hash SHA-256 / Assinatura)',
        detail: 'Garante que a informação não foi alterada indevidamente durante armazenamento ou trânsito.',
      },
      {
        color: '#f43f5e',
        title: 'Anel Coral — Disponibilidade (Backup 3-2-1 / RTO & RPO)',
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
      'Veja a hierarquia das normas jurídicas (nenhuma norma inferior contraria a superior) rodeada pelo ciclo orçamentário integrado (PPA → LDO → LOA).',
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
        title: 'Órbita Violeta — Ciclo PPA (4 anos) → LDO (Anual) → LOA (Anual)',
        detail: 'Planejamento conectado às metas anuais e à execução (Empenho → Liquidação → Pagamento).',
      },
    ],
    icon: <Scale size={15} />,
  },
  {
    id: 'finance',
    shortLabel: 'SAC × Price 3D',
    title: 'Matemática Financeira 3D: SAC vs. Tabela Price & Juros Compostos',
    subjectLabel: 'RLM & Matemática Financeira • BCB 2026',
    description:
      'Compare em 3D as 8 parcelas do sistema SAC (caem linearmente em PA) com as parcelas constantes da Tabela Price, enquanto o feixe azul mostra a curva exponencial dos Juros Compostos.',
    fgvTip:
      'Na 1ª prestação, o SAC é MAIS CARO que a Price, porém o SAC amortiza mais rápido e paga MENOS JUROS TOTAIS ao final! Na Price, a amortização cresce em PG à razão (1 + i).',
    legend: [
      {
        color: '#10b981',
        title: 'Fileira Verde — Prestações SAC (Decrescentes em PA)',
        detail: 'Amortização fixa (PV/n); juros e parcelas caem a cada mês por valor constante igual a A × i.',
      },
      {
        color: '#f59e0b',
        title: 'Fileira Dourada — Prestações Tabela Price (Constantes)',
        detail: 'Valor da parcela permanece idêntico do 1º ao último mês; juros caem e amortização sobe em PG.',
      },
      {
        color: '#38bdf8',
        title: 'Arco Azul Elevado — Curva Exponencial de Juros Compostos',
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
      'À frente, os 3 blocos de Pareto (Classe A concentra ~80% do valor com poucos itens); ao fundo, o fluxo documental passando pelas 3 Idades (Corrente → Intermediário → Permanente).',
    fgvTip:
      'Pegadinha FGV: Classe A NÃO tem a maior quantidade física de itens — ela tem o MAIOR VALOR MONETÁRIO! E no Arquivo Permanente (3ª idade), documentos JAMAIS são eliminados.',
    legend: [
      {
        color: '#f59e0b',
        title: 'Torre Dourada — Classe A (~20% itens / ~80% valor)',
        detail: 'Controle rigoroso, inventário frequente e reposição monitorada (Ponto de Pedido + Estoque de Segurança).',
      },
      {
        color: '#38bdf8',
        title: 'Torre Azul — Classe B (~30% itens / ~15% valor)',
        detail: 'Itens intermediários com controle moderado e revisão periódica.',
      },
      {
        color: '#94a3b8',
        title: 'Torre Cinza — Classe C (~50% itens / ~5% valor)',
        detail: 'Grande volume físico, baixo valor unitário — controle simplificado.',
      },
      {
        color: '#a78bfa',
        title: 'Câmaras Violeta — 3 Idades Arquivísticas (Lei 8.159/91)',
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

export interface ThreeVisualLabProps {
  state?: UserStudyState;
  contestConfig?: ContestConfig;
  onGoToQuestions?: (subjectId: SubjectId) => void;
  onLogStudyMinutes?: (minutes: number, subjectId?: SubjectId | 'geral') => void;
}

export const ThreeVisualLab: React.FC<ThreeVisualLabProps> = ({
  state,
  contestConfig,
  onGoToQuestions,
  onLogStudyMinutes,
}) => {
  const [sceneId, setSceneId] = useState<LabSceneId>('memory_palace');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomZ, setZoomZ] = useState(8.2);
  const [webglFailed, setWebglFailed] = useState(false);

  // Rótulos 3D flutuantes e peça selecionada (Raycaster + Áudio)
  const [hotspots, setHotspots] = useState<LabHotspot[]>([]);
  const [selectedHotspot, setSelectedHotspot] = useState<LabHotspot | null>(null);
  const [speakingHotspot, setSpeakingHotspot] = useState(false);
  const labelDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Simulador SAC x Price ao vivo (para a cena 'finance')
  const [simPV, setSimPV] = useState(60000);
  const [simRate, setSimRate] = useState(1.5); // % ao mês
  const [simMonths, setSimMonths] = useState(12);

  // Quiz prático da cena
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizRevealed, setQuizRevealed] = useState(false);

  // Cronômetro Pomodoro 3D integrado
  const [pomodoroMin, setPomodoroMin] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerMsg, setTimerMsg] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef(autoRotate);
  const zoomRef = useRef(zoomZ);
  const rotRef = useRef({ x: 0.25, y: 0.45 });

  autoRotateRef.current = autoRotate;
  zoomRef.current = zoomZ;

  const activeMeta = LAB_SCENES.find((s) => s.id === sceneId) ?? LAB_SCENES[0];
  const practice = SCENE_PRACTICE[sceneId];
  const enable3D = state?.settings?.enable3DEffects ?? true;

  useEffect(() => {
    setQuizChoice(null);
    setQuizRevealed(false);
  }, [sceneId]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          onLogStudyMinutes?.(pomodoroMin, practice.subjectId);
          setTimerMsg(`+${pomodoroMin} min registrados na sua evolução!`);
          return pomodoroMin * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, pomodoroMin, practice.subjectId, onLogStudyMinutes]);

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

  const handleResetView = () => {
    rotRef.current = { x: 0.25, y: 0.45 };
    setZoomZ(8.2);
  };

  useEffect(() => {
    if (!enable3D) return;
    const container = stageRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x071526, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x071526, 0.042);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.35, zoomRef.current);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.8));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(6, 9, 7);
    scene.add(dirLight);
    const accentLight = new THREE.PointLight(0x38bdf8, 1.65, 22);
    accentLight.position.set(-5, 3, 5);
    scene.add(accentLight);
    const goldLight = new THREE.PointLight(0xf59e0b, 1.15, 18);
    goldLight.position.set(4, -3, 3);
    scene.add(goldLight);

    const grid = new THREE.GridHelper(14, 18, 0x1e3a5f, 0x0f2540);
    grid.position.y = -2.35;
    scene.add(grid);

    const root = new THREE.Group();
    scene.add(root);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(obj: T): T => {
      disposables.push(obj);
      return obj;
    };

    const tickCallbacks: ((t: number) => void)[] = [];
    const hotspotAnchors: { meta: LabHotspot; obj: THREE.Object3D; meshes: THREE.Object3D[] }[] = [];

    if (sceneId === 'memory_palace') {
      const subjects = (contestConfig?.subjects ?? []).slice(0, 8);
      const answers = Object.values(state?.answers ?? {});
      const count = Math.max(1, subjects.length);
      const spacing = Math.min(1.5, 7.6 / count);
      const startX = -((count - 1) * spacing) / 2;

      subjects.forEach((subj, idx) => {
        const subAns = answers.filter((a) => a.subjectId === subj.id);
        const ok = subAns.filter((a) => a.isCorrect).length;
        const pct = subAns.length > 0 ? Math.round((ok / subAns.length) * 100) : 0;
        const hex = subAns.length === 0 ? 0x64748b : pct >= 70 ? 0x10b981 : pct >= 50 ? 0xf59e0b : 0xef4444;
        const cssColor = subAns.length === 0 ? '#64748b' : pct >= 70 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#ef4444';
        const h = subAns.length === 0 ? 0.65 : 0.7 + (pct / 100) * 2.5;
        const x = startX + idx * spacing;

        const colGeo = track(new THREE.BoxGeometry(0.75, h, 0.75));
        const colMat = track(
          new THREE.MeshStandardMaterial({
            color: hex,
            emissive: hex,
            emissiveIntensity: 0.25,
            roughness: 0.3,
            metalness: 0.45,
          })
        );
        const mesh = new THREE.Mesh(colGeo, colMat);
        mesh.position.set(x, -2.0 + h / 2, 0);
        root.add(mesh);

        const cap = new THREE.Object3D();
        cap.position.set(x, -2.0 + h + 0.35, 0);
        root.add(cap);

        hotspotAnchors.push({
          meta: {
            id: `subj-${subj.id}`,
            label: `${subj.shortName} ${subAns.length > 0 ? `${pct}%` : 'Novo'}`,
            title: `${subj.name} — ${subAns.length > 0 ? `${pct}% de acerto (${ok}/${subAns.length})` : 'Ainda sem questões respondidas'}`,
            detail: `${subj.summary} (${subj.examQuestions > 0 ? `Peso ${subj.weight} • ${subj.examQuestions} questões na prova` : 'o edital não informa a distribuição de questões por disciplina'}).`,
            color: cssColor,
            subjectId: subj.id,
          },
          obj: cap,
          meshes: [mesh],
        });
      });
    }

    if (sceneId === 'database') {
      const tableConfigs = [
        { x: -2.7, y: 0.4, z: 0.2, rows: 3, color: 0x10b981 },
        { x: 0, y: -0.1, z: 0.6, rows: 4, color: 0x0ea5e9 },
        { x: 2.7, y: 0.35, z: -0.2, rows: 3, color: 0x10b981 },
      ];

      tableConfigs.forEach((cfg, idx) => {
        const tableGroup = new THREE.Group();
        tableGroup.position.set(cfg.x, cfg.y, cfg.z);

        const panelGeo = track(new THREE.BoxGeometry(1.75, cfg.rows * 0.48 + 0.65, 0.32));
        const panelMat = track(
          new THREE.MeshPhysicalMaterial({
            color: cfg.color,
            roughness: 0.25,
            metalness: 0.15,
            transparent: true,
            opacity: 0.28,
          })
        );
        tableGroup.add(new THREE.Mesh(panelGeo, panelMat));

        const edges = track(new THREE.EdgesGeometry(panelGeo));
        const edgeMat = track(new THREE.LineBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.85 }));
        tableGroup.add(new THREE.LineSegments(edges, edgeMat));

        const pkGeo = track(new THREE.BoxGeometry(1.52, 0.28, 0.38));
        const pkMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xf59e0b,
            emissive: 0xb45309,
            emissiveIntensity: 0.45,
            metalness: 0.5,
            roughness: 0.25,
          })
        );
        const pkMesh = new THREE.Mesh(pkGeo, pkMat);
        pkMesh.position.y = (cfg.rows * 0.48) / 2;
        tableGroup.add(pkMesh);

        const rowGeo = track(new THREE.BoxGeometry(1.48, 0.22, 0.34));
        const rowMat = track(
          new THREE.MeshStandardMaterial({
            color: 0x1e3a5f,
            emissive: 0x0b2545,
            metalness: 0.3,
            roughness: 0.4,
          })
        );
        for (let r = 0; r < cfg.rows; r++) {
          const rowMesh = new THREE.Mesh(rowGeo, rowMat);
          rowMesh.position.y = (cfg.rows * 0.48) / 2 - 0.46 - r * 0.42;
          tableGroup.add(rowMesh);
        }

        root.add(tableGroup);
        tickCallbacks.push((t) => {
          tableGroup.position.y = cfg.y + Math.sin(t * 1.4 + idx * 1.3) * 0.12;
        });
      });

      const curves = [
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.82, 0.9, 0.2),
          new THREE.Vector3(-0.9, 1.45, 0.8),
          new THREE.Vector3(-0.88, 0.25, 0.6),
        ]),
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.88, 0.5, 0.6),
          new THREE.Vector3(1.8, 1.3, 0.35),
          new THREE.Vector3(1.82, 0.85, -0.2),
        ]),
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.82, -0.25, 0.2),
          new THREE.Vector3(0, -1.45, -0.9),
          new THREE.Vector3(1.82, -0.15, -0.2),
        ]),
      ];

      const packetGeo = track(new THREE.SphereGeometry(0.11, 14, 14));
      const packetMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.9,
        })
      );

      curves.forEach((curve, idx) => {
        const tubeGeo = track(new THREE.TubeGeometry(curve, 32, 0.035, 8, false));
        const tubeMat = track(
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
        );
        root.add(new THREE.Mesh(tubeGeo, tubeMat));

        const packet = new THREE.Mesh(packetGeo, packetMat);
        root.add(packet);
        tickCallbacks.push((t) => {
          const u = (t * 0.38 + idx * 0.33) % 1;
          packet.position.copy(curve.getPointAt(u));
        });
      });
    } else if (sceneId === 'neural') {
      const layers = [
        { x: -3.0, count: 4, color: 0x38bdf8 },
        { x: -1.0, count: 6, color: 0xa78bfa },
        { x: 1.0, count: 6, color: 0x818cf8 },
        { x: 3.0, count: 3, color: 0xfbbf24 },
      ];

      const nodePositions: THREE.Vector3[][] = [];
      const sphereGeo = track(new THREE.SphereGeometry(0.22, 18, 18));

      layers.forEach((layer, lIdx) => {
        const coords: THREE.Vector3[] = [];
        const mat = track(
          new THREE.MeshStandardMaterial({
            color: layer.color,
            emissive: layer.color,
            emissiveIntensity: 0.45,
            roughness: 0.2,
            metalness: 0.35,
          })
        );
        for (let i = 0; i < layer.count; i++) {
          const angle = (i / layer.count) * Math.PI * 2 + lIdx * 0.4;
          const rad = layer.count > 4 ? 1.35 : 1.05;
          const pos = new THREE.Vector3(layer.x, Math.cos(angle) * rad, Math.sin(angle) * rad * 0.8);
          coords.push(pos);
          const mesh = new THREE.Mesh(sphereGeo, mat);
          mesh.position.copy(pos);
          root.add(mesh);
          tickCallbacks.push((t) => {
            mesh.scale.setScalar(1 + Math.sin(t * 3 - lIdx * 0.9 + i * 0.6) * 0.14);
          });
        }
        nodePositions.push(coords);
      });

      const linePoints: number[] = [];
      const pulsePaths: { a: THREE.Vector3; b: THREE.Vector3; offset: number }[] = [];
      for (let l = 0; l < nodePositions.length - 1; l++) {
        for (let i = 0; i < nodePositions[l].length; i++) {
          for (let j = 0; j < nodePositions[l + 1].length; j++) {
            const a = nodePositions[l][i];
            const b = nodePositions[l + 1][j];
            linePoints.push(a.x, a.y, a.z, b.x, b.y, b.z);
            if ((i + j) % 3 === 0) {
              pulsePaths.push({ a, b, offset: (l * 0.32 + i * 0.17 + j * 0.11) % 1 });
            }
          }
        }
      }

      const synGeo = track(new THREE.BufferGeometry());
      synGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3));
      const synMat = track(
        new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.24 })
      );
      root.add(new THREE.LineSegments(synGeo, synMat));

      const sigGeo = track(new THREE.SphereGeometry(0.075, 10, 10));
      const sigMat = track(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      pulsePaths.forEach((p) => {
        const dot = new THREE.Mesh(sigGeo, sigMat);
        root.add(dot);
        tickCallbacks.push((t) => {
          dot.position.lerpVectors(p.a, p.b, (t * 0.55 + p.offset) % 1);
        });
      });
    } else if (sceneId === 'security') {
      const coreGeo = track(new THREE.OctahedronGeometry(0.95, 1));
      const coreMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          emissive: 0xb45309,
          emissiveIntensity: 0.5,
          metalness: 0.6,
          roughness: 0.22,
          flatShading: true,
        })
      );
      const core = new THREE.Mesh(coreGeo, coreMat);
      root.add(core);

      const shieldGeo = track(new THREE.IcosahedronGeometry(1.38, 1));
      const shieldMat = track(
        new THREE.MeshBasicMaterial({
          color: 0xfef08a,
          wireframe: true,
          transparent: true,
          opacity: 0.35,
        })
      );
      const shield = new THREE.Mesh(shieldGeo, shieldMat);
      root.add(shield);

      const ringsSpec = [
        { radius: 2.05, color: 0x38bdf8, rx: Math.PI / 3, ry: 0.2, speed: 0.65 },
        { radius: 2.48, color: 0x10b981, rx: -Math.PI / 3, ry: 0.9, speed: -0.52 },
        { radius: 2.9, color: 0xf43f5e, rx: Math.PI / 2.2, ry: -0.6, speed: 0.38 },
      ];
      const satGeo = track(new THREE.SphereGeometry(0.14, 14, 14));

      ringsSpec.forEach((spec, idx) => {
        const ringGroup = new THREE.Group();
        ringGroup.rotation.set(spec.rx, spec.ry, 0);

        const rGeo = track(new THREE.TorusGeometry(spec.radius, 0.045, 14, 80));
        const rMat = track(
          new THREE.MeshStandardMaterial({
            color: spec.color,
            emissive: spec.color,
            emissiveIntensity: 0.5,
            roughness: 0.25,
          })
        );
        ringGroup.add(new THREE.Mesh(rGeo, rMat));

        const sat = new THREE.Mesh(satGeo, rMat);
        sat.position.set(spec.radius, 0, 0);
        ringGroup.add(sat);

        root.add(ringGroup);
        tickCallbacks.push((t) => {
          ringGroup.rotation.z = t * spec.speed + idx;
        });
      });

      tickCallbacks.push((t) => {
        core.rotation.y = t * 0.45;
        core.rotation.x = t * 0.22;
        shield.rotation.y = -t * 0.25;
      });
    } else if (sceneId === 'law_budget') {
      const tiers = [
        { y: 1.45, radiusTop: 0.06, radiusBottom: 0.82, height: 0.92, color: 0xf59e0b },
        { y: 0.42, radiusTop: 0.92, radiusBottom: 1.62, height: 0.9, color: 0x38bdf8 },
        { y: -0.62, radiusTop: 1.72, radiusBottom: 2.42, height: 0.9, color: 0x10b981 },
      ];

      tiers.forEach((tier, idx) => {
        const geo = track(new THREE.CylinderGeometry(tier.radiusTop, tier.radiusBottom, tier.height, 4));
        const mat = track(
          new THREE.MeshPhysicalMaterial({
            color: tier.color,
            emissive: tier.color,
            emissiveIntensity: 0.22,
            metalness: 0.35,
            roughness: 0.25,
            transparent: true,
            opacity: 0.82,
          })
        );
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.y = tier.y;
        mesh.rotation.y = Math.PI / 4;
        root.add(mesh);

        const edgeGeo = track(new THREE.EdgesGeometry(geo));
        const edgeMat = track(new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
        mesh.add(new THREE.LineSegments(edgeGeo, edgeMat));

        tickCallbacks.push((t) => {
          mesh.position.y = tier.y + Math.sin(t * 1.5 + idx * 0.8) * 0.06;
        });
      });

      const orbitGeo = track(new THREE.TorusGeometry(3.15, 0.032, 12, 96));
      const orbitMat = track(
        new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x9333ea, emissiveIntensity: 0.55 })
      );
      const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
      orbitRing.rotation.x = Math.PI * 0.46;
      orbitRing.position.y = 0.2;
      root.add(orbitRing);

      const orbGeo = track(new THREE.SphereGeometry(0.22, 16, 16));
      const orbColors = [0xf59e0b, 0x38bdf8, 0xc084fc];
      const orbs = orbColors.map((hex) => {
        const m = track(
          new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.65 })
        );
        const s = new THREE.Mesh(orbGeo, m);
        root.add(s);
        return s;
      });

      tickCallbacks.push((t) => {
        orbs.forEach((orb, idx) => {
          const ang = t * 0.65 + (idx * Math.PI * 2) / 3;
          orb.position.set(Math.cos(ang) * 3.15, 0.2 + Math.sin(ang) * 0.35, Math.sin(ang) * 3.15);
        });
      });
    } else if (sceneId === 'finance') {
      // 8 períodos comparando SAC (decrescente) x Price (constante) + Curva exponencial de Juros Compostos
      const sacMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x059669,
          emissiveIntensity: 0.35,
          roughness: 0.25,
          metalness: 0.35,
        })
      );
      const priceMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          emissive: 0xb45309,
          emissiveIntensity: 0.35,
          roughness: 0.25,
          metalness: 0.45,
        })
      );

      const curvePts: THREE.Vector3[] = [];
      for (let i = 0; i < 8; i++) {
        const x = -2.8 + i * 0.8;
        // SAC: começa alto e cai linearmente
        const sacH = 2.6 - i * 0.21;
        const sacGeo = track(new THREE.BoxGeometry(0.42, sacH, 0.42));
        const sacBar = new THREE.Mesh(sacGeo, sacMat);
        sacBar.position.set(x, -2.2 + sacH / 2, 0.65);
        root.add(sacBar);

        // Price: constante em todo o prazo
        const priceH = 1.9;
        const priceGeo = track(new THREE.BoxGeometry(0.42, priceH, 0.42));
        const priceBar = new THREE.Mesh(priceGeo, priceMat);
        priceBar.position.set(x, -2.2 + priceH / 2, -0.55);
        root.add(priceBar);

        // Pontos exponenciais de juros compostos M = (1 + i)^t
        const expY = -1.6 + Math.pow(1.24, i) * 0.72;
        curvePts.push(new THREE.Vector3(x, expY, -1.65));

        tickCallbacks.push((t) => {
          const wave = 1 + Math.sin(t * 2 + i * 0.45) * 0.03;
          sacBar.scale.y = wave;
          priceBar.scale.y = 1 + Math.cos(t * 2 + i * 0.45) * 0.02;
        });
      }

      const expCurve = new THREE.CatmullRomCurve3(curvePts);
      const tubeGeo = track(new THREE.TubeGeometry(expCurve, 48, 0.06, 10, false));
      const tubeMat = track(
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.75 })
      );
      root.add(new THREE.Mesh(tubeGeo, tubeMat));

      const trackerGeo = track(new THREE.SphereGeometry(0.16, 16, 16));
      const trackerMat = track(
        new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 1.0 })
      );
      const tracker = new THREE.Mesh(trackerGeo, trackerMat);
      root.add(tracker);
      tickCallbacks.push((t) => {
        tracker.position.copy(expCurve.getPointAt((t * 0.35) % 1));
      });
    } else {
      // Curva ABC (Pareto) + 3 Idades Arquivísticas (Corrente -> Intermediário -> Permanente)
      const abc = [
        { x: -2.0, h: 3.1, w: 0.9, color: 0xf59e0b }, // Classe A (80% valor)
        { x: -0.6, h: 1.65, w: 1.05, color: 0x38bdf8 }, // Classe B (15% valor)
        { x: 0.95, h: 0.72, w: 1.3, color: 0x94a3b8 }, // Classe C (5% valor)
      ];

      abc.forEach((col, idx) => {
        const geo = track(new THREE.BoxGeometry(col.w, col.h, 0.95));
        const mat = track(
          new THREE.MeshStandardMaterial({
            color: col.color,
            emissive: col.color,
            emissiveIntensity: 0.3,
            metalness: 0.4,
            roughness: 0.25,
          })
        );
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(col.x, -2.2 + col.h / 2, 0.75);
        root.add(mesh);
        tickCallbacks.push((t) => {
          mesh.position.y = -2.2 + col.h / 2 + Math.sin(t * 1.6 + idx) * 0.04;
        });
      });

      // Pareto cumulative arc
      const paretoCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.6, -2.0, 0.75),
        new THREE.Vector3(-2.0, 1.15, 0.75),
        new THREE.Vector3(-0.6, 1.8, 0.75),
        new THREE.Vector3(1.1, 2.05, 0.75),
      ]);
      const pTubeGeo = track(new THREE.TubeGeometry(paretoCurve, 36, 0.045, 8, false));
      const pTubeMat = track(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      root.add(new THREE.Mesh(pTubeGeo, pTubeMat));

      // 3 Idades Arquivísticas ao fundo (Corrente -> Intermediário -> Permanente)
      const vaultPositions = [
        new THREE.Vector3(-2.1, -0.8, -1.45),
        new THREE.Vector3(0.0, -0.8, -1.45),
        new THREE.Vector3(2.1, -0.8, -1.45),
      ];
      const vGeo = track(new THREE.CylinderGeometry(0.55, 0.55, 1.35, 6));
      vaultPositions.forEach((pos, idx) => {
        const vMat = track(
          new THREE.MeshPhysicalMaterial({
            color: idx === 2 ? 0xc084fc : 0x818cf8,
            emissive: idx === 2 ? 0x7e22ce : 0x4338ca,
            emissiveIntensity: idx === 2 ? 0.55 : 0.3,
            transparent: true,
            opacity: 0.78,
            roughness: 0.25,
          })
        );
        const vault = new THREE.Mesh(vGeo, vMat);
        vault.position.copy(pos);
        root.add(vault);
        tickCallbacks.push((t) => {
          vault.rotation.y = t * (0.4 + idx * 0.2);
        });
      });

      const docCurve = new THREE.CatmullRomCurve3(vaultPositions);
      const dTubeGeo = track(new THREE.TubeGeometry(docCurve, 32, 0.035, 8, false));
      const dTubeMat = track(new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.7 }));
      root.add(new THREE.Mesh(dTubeGeo, dTubeMat));

      const docGeo = track(new THREE.BoxGeometry(0.24, 0.3, 0.08));
      const docMat = track(new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.7 }));
      const docPacket = new THREE.Mesh(docGeo, docMat);
      root.add(docPacket);
      tickCallbacks.push((t) => {
        docPacket.position.copy(docCurve.getPointAt((t * 0.3) % 1));
        docPacket.position.y += 0.35;
      });
    }
    if (sceneId === 'seguridade_rpps' || sceneId === 'maranhao_geo' || sceneId === 'cpc_prazos' || sceneId === 'ibge_censo') {
      const palette: Record<string, number[]> = {
        seguridade_rpps: [0x10b981, 0xf59e0b, 0x38bdf8],
        maranhao_geo: [0x16a34a, 0xeab308, 0x0ea5e9],
        cpc_prazos: [0x7c3aed, 0xf43f5e, 0xf59e0b],
        ibge_censo: [0x0d9488, 0x38bdf8, 0xf59e0b],
      };
      const cols = palette[sceneId];
      const coreGeo = track(new THREE.OctahedronGeometry(0.95, 1));
      const coreMat = track(
        new THREE.MeshStandardMaterial({
          color: cols[2],
          emissive: cols[2],
          emissiveIntensity: 0.35,
          metalness: 0.55,
          roughness: 0.2,
          wireframe: sceneId === 'ibge_censo',
        })
      );
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      root.add(coreMesh);

      const satellites: THREE.Mesh[] = [];
      const satGeo = track(new THREE.BoxGeometry(0.72, 0.72, 0.72));
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const mat = track(
          new THREE.MeshStandardMaterial({
            color: cols[i % cols.length],
            emissive: cols[i % cols.length],
            emissiveIntensity: 0.28,
            metalness: 0.4,
            roughness: 0.3,
          })
        );
        const m = new THREE.Mesh(satGeo, mat);
        m.position.set(Math.cos(angle) * 2.35, Math.sin(i * 1.1) * 0.45, Math.sin(angle) * 2.35);
        root.add(m);
        satellites.push(m);
      }

      const ringGeo = track(new THREE.TorusGeometry(2.35, 0.04, 10, 48));
      const ringMat = track(new THREE.MeshBasicMaterial({ color: cols[0], transparent: true, opacity: 0.55 }));
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      root.add(ring);

      tickCallbacks.push((t) => {
        coreMesh.rotation.y = t * 0.65;
        coreMesh.rotation.x = Math.sin(t * 0.5) * 0.25;
        satellites.forEach((s, idx) => {
          const a = (idx / 6) * Math.PI * 2 + t * 0.35;
          s.position.x = Math.cos(a) * 2.35;
          s.position.z = Math.sin(a) * 2.35;
          s.position.y = Math.sin(t * 1.5 + idx) * 0.35;
          s.rotation.y = t * 0.8 + idx;
        });
      });
    }

    const updateSize = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    if (hotspotAnchors.length === 0) {
      const xs = [-2.3, 0, 2.3];
      activeMeta.legend.slice(0, 3).forEach((item, idx) => {
        const anchor = new THREE.Object3D();
        anchor.position.set(xs[idx] ?? 0, idx === 1 ? 1.55 : 0.85, 0.3);
        root.add(anchor);
        hotspotAnchors.push({
          meta: {
            id: `${sceneId}-leg-${idx}`,
            label: item.title.split('—')[0].split('(')[0].trim(),
            title: item.title,
            detail: item.detail,
            color: item.color,
            subjectId: practice.subjectId,
          },
          obj: anchor,
          meshes: [],
        });
      });
    }
    setHotspots(hotspotAnchors.map((h) => h.meta));
    setSelectedHotspot(hotspotAnchors[0]?.meta ?? null);

    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const projVec = new THREE.Vector3();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotRef.current.y += dx * 0.008;
      rotRef.current.x = Math.max(-0.85, Math.min(0.85, rotRef.current.x + dy * 0.007));
    };
    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      isDragging = false;
      renderer.domElement.releasePointerCapture?.(e.pointerId);
      if (moved < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const pickable = hotspotAnchors.flatMap((h) => h.meshes);
        const hits = raycaster.intersectObjects(pickable, true);
        if (hits.length > 0) {
          const hitObj = hits[0].object;
          const found = hotspotAnchors.find((h) => h.meshes.some((m) => m === hitObj || m.children.includes(hitObj)));
          if (found) {
            setSelectedHotspot(found.meta);
            setAutoRotate(false);
          }
        }
      }
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (autoRotateRef.current && !isDragging) {
        rotRef.current.y += 0.0045;
      }
      camera.position.z += (zoomRef.current - camera.position.z) * 0.1;
      root.rotation.y = rotRef.current.y;
      root.rotation.x = rotRef.current.x;
      for (const cb of tickCallbacks) cb(t);
      renderer.render(scene, camera);

      // Project 3D anchors to 2D floating labels without React re-renders
      root.updateMatrixWorld();
      for (const h of hotspotAnchors) {
        const btn = labelDomRefs.current[h.meta.id];
        if (!btn) continue;
        h.obj.getWorldPosition(projVec);
        projVec.project(camera);
        if (projVec.z > 1) {
          btn.style.opacity = '0';
          btn.style.pointerEvents = 'none';
        } else {
          const xPct = (projVec.x * 0.5 + 0.5) * 100;
          const yPct = (-projVec.y * 0.5 + 0.5) * 100;
          btn.style.left = `${Math.max(8, Math.min(92, xPct))}%`;
          btn.style.top = `${Math.max(10, Math.min(88, yPct))}%`;
          btn.style.opacity = '1';
          btn.style.pointerEvents = 'auto';
        }
      }
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (el.parentElement === container) {
        container.removeChild(el);
      }
    };
  }, [sceneId, enable3D, contestConfig?.id, state?.answers]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="view-stack">
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="header-top-row">
          <div>
            <h2 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Box size={18} color="var(--brand)" /> Laboratório Prático 3D (Estudo + Mini-Quiz + Pomodoro)
            </h2>
            <p className="page-sub">
              Explore o modelo 3D, responda o desafio prático da cena e registre seu tempo de estudo diretamente na sua evolução.
            </p>
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" onClick={() => setZoomZ((z) => Math.max(5.2, z - 1.0))} aria-label="Aproximar zoom 3D">
              <ZoomIn size={14} />
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setZoomZ((z) => Math.min(11.5, z + 1.0))} aria-label="Afastar zoom 3D">
              <ZoomOut size={14} />
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setAutoRotate((r) => !r)}>
              {autoRotate ? <Pause size={14} /> : <Play size={14} />}
              {autoRotate ? 'Pausar' : 'Girar'}
            </button>
            <button type="button" className="btn btn-sm" onClick={handleResetView} aria-label="Centralizar câmera 3D">
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Modelos 3D de estudo">
          {LAB_SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              className="tab-item"
              aria-selected={sceneId === s.id}
              onClick={() => setSceneId(s.id)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              {s.icon}
              {s.shortLabel}
            </button>
          ))}
        </div>

        <div className="three-lab-layout">
          <div className="three-lab-stage-wrap" style={{ position: 'relative' }}>
            {!enable3D ? (
              <div className="three-lab-fallback">
                Modo Econômico ativo nas Configurações (3D desativado). O desafio prático e o cronômetro abaixo continuam 100% ativos.
              </div>
            ) : webglFailed ? (
              <div className="three-lab-fallback">
                WebGL indisponível neste dispositivo — a legenda didática e o quiz ao lado continuam 100% acessíveis offline.
              </div>
            ) : (
              <>
                <div
                  ref={stageRef}
                  className="three-lab-stage"
                  aria-label={`Visualização 3D interativa: ${activeMeta.title}`}
                />
                {hotspots.map((h) => {
                  const isSelected = selectedHotspot?.id === h.id;
                  return (
                    <button
                      key={h.id}
                      ref={(el) => {
                        labelDomRefs.current[h.id] = el;
                      }}
                      type="button"
                      onClick={() => {
                        setSelectedHotspot(h);
                        setAutoRotate(false);
                      }}
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        padding: '3px 8px',
                        borderRadius: 999,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        cursor: 'pointer',
                        border: `1.5px solid ${h.color}`,
                        background: isSelected ? h.color : 'rgba(7, 21, 38, 0.85)',
                        color: '#ffffff',
                        boxShadow: isSelected ? `0 0 12px ${h.color}` : '0 2px 8px rgba(0,0,0,0.45)',
                        zIndex: isSelected ? 5 : 3,
                        transition: 'background 0.15s',
                      }}
                    >
                      {h.label}
                    </button>
                  );
                })}
              </>
            )}
            <span className="three-lab-badge">Clique nos rótulos ou peças 3D • Arraste 360°</span>
          </div>

          <div className="three-lab-legend">
            <span className="tag" style={{ color: 'var(--brand)', alignSelf: 'flex-start' }}>
              {activeMeta.subjectLabel}
            </span>
            <h3 style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.3 }}>{activeMeta.title}</h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)', lineHeight: 1.6 }}>
              {activeMeta.description}
            </p>

            {/* Cartão de Inspeção da Peça 3D Selecionada */}
            {selectedHotspot && (
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: `1px solid ${selectedHotspot.color}`,
                  background: `color-mix(in srgb, ${selectedHotspot.color} 10%, transparent)`,
                  display: 'grid',
                  gap: 6,
                }}
              >
                <div className="header-top-row">
                  <strong style={{ fontSize: '0.86rem', color: selectedHotspot.color }}>
                    Peça Selecionada: {selectedHotspot.title}
                  </strong>
                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
                        if (speakingHotspot) {
                          window.speechSynthesis.cancel();
                          setSpeakingHotspot(false);
                          return;
                        }
                        window.speechSynthesis.cancel();
                        const u = new SpeechSynthesisUtterance(`${selectedHotspot.title}. ${selectedHotspot.detail}`);
                        u.lang = 'pt-BR';
                        u.rate = state?.settings?.speechRate ?? 1.0;
                        u.onend = () => setSpeakingHotspot(false);
                        u.onerror = () => setSpeakingHotspot(false);
                        setSpeakingHotspot(true);
                        window.speechSynthesis.speak(u);
                      }}
                    >
                      {speakingHotspot ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      {speakingHotspot ? 'Parar' : 'Ouvir Peça'}
                    </button>
                    {onGoToQuestions && selectedHotspot.subjectId && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onGoToQuestions(selectedHotspot.subjectId!)}
                      >
                        Treinar
                      </button>
                    )}
                  </div>
                </div>
                <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>{selectedHotspot.detail}</div>
              </div>
            )}

            <div style={{ display: 'grid', gap: 8 }}>
              {activeMeta.legend.map((item) => (
                <div key={item.title} className="legend-item-row">
                  <span className="legend-dot" style={{ background: item.color }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>{item.title}</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--muted)', lineHeight: 1.5 }}>{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="callout-box" style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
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
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'grid', gap: 10 }}>
              <strong style={{ fontSize: '0.92rem' }}>Simulador ao Vivo: SAC vs. Tabela Price (Teste na hora!)</strong>
              <div className="grid-3" style={{ gap: 10 }}>
                <label style={{ fontSize: '0.8rem', display: 'grid', gap: 4 }}>
                  <span>Valor Financiado (PV): <strong>{fmt(simPV)}</strong></span>
                  <input type="range" min={10000} max={200000} step={5000} value={simPV} onChange={(e) => setSimPV(Number(e.target.value))} />
                </label>
                <label style={{ fontSize: '0.8rem', display: 'grid', gap: 4 }}>
                  <span>Taxa Mensal (i): <strong>{simRate.toFixed(1)}% a.m.</strong></span>
                  <input type="range" min={0.5} max={4} step={0.1} value={simRate} onChange={(e) => setSimRate(Number(e.target.value))} />
                </label>
                <label style={{ fontSize: '0.8rem', display: 'grid', gap: 4 }}>
                  <span>Prazo (n): <strong>{simMonths} meses</strong></span>
                  <input type="range" min={4} max={36} step={1} value={simMonths} onChange={(e) => setSimMonths(Number(e.target.value))} />
                </label>
              </div>
              <div className="grid-4" style={{ gap: 8 }}>
                <div className="subject-row-card">
                  <div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>1ª Parcela SAC</div>
                  <strong style={{ color: '#10b981' }}>{fmt(sacFirst)}</strong>
                </div>
                <div className="subject-row-card">
                  <div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Última Parcela SAC</div>
                  <strong style={{ color: '#10b981' }}>{fmt(sacLast)}</strong>
                </div>
                <div className="subject-row-card">
                  <div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Parcela Fixa Price</div>
                  <strong style={{ color: '#f59e0b' }}>{fmt(pricePMT)}</strong>
                </div>
                <div className="subject-row-card">
                  <div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>Economia de Juros (SAC)</div>
                  <strong style={{ color: 'var(--brand)' }}>{fmt(saved)}</strong>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Ferramenta Prática 1: Desafio Rápido da Cena 3D */}
      <div className="grid-2" style={{ gap: 14 }}>
        <div className="card" style={{ display: 'grid', gap: 10 }}>
          <div className="header-top-row">
            <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={16} color="var(--brand)" /> Desafio Prático da Cena: {activeMeta.shortLabel}
            </strong>
            <span className="tag">Fixação Imediata</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.5, fontWeight: 500 }}>{practice.question}</p>
          <div style={{ display: 'grid', gap: 6 }}>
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
                  className="btn btn-sm"
                  style={{
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    whiteSpace: 'normal',
                    height: 'auto',
                    padding: '8px 10px',
                    background: bg,
                    border,
                  }}
                  onClick={() => {
                    setQuizChoice(idx);
                    setQuizRevealed(true);
                  }}
                >
                  <strong style={{ marginRight: 6 }}>{String.fromCharCode(65 + idx)})</strong> {opt}
                </button>
              );
            })}
          </div>
          {quizRevealed && (
            <div className="callout-box" style={{ fontSize: '0.82rem' }}>
              <strong>{quizChoice === practice.correctIndex ? '✓ Correto!' : '✗ Atenção:'}</strong> {practice.explanation}
            </div>
          )}
        </div>

        {/* Ferramenta Prática 2: Cronômetro Pomodoro Integrado + Domínio das Disciplinas */}
        <div className="card" style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <div className="header-top-row">
            <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Clock size={16} color="var(--brand)" /> Cronômetro Pomodoro de Estudo
            </strong>
            <select
              className="select"
              style={{ width: 'auto', padding: '4px 8px', fontSize: '0.8rem' }}
              value={pomodoroMin}
              onChange={(e) => {
                const m = Number(e.target.value);
                setTimerRunning(false);
                setPomodoroMin(m);
                setSecondsLeft(m * 60);
              }}
            >
              <option value={15}>15 min (Sprint)</option>
              <option value={25}>25 min (Pomodoro)</option>
              <option value={50}>50 min (Bloco Profundo)</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: 'var(--brand)' }}>
              {mins}:{secs}
            </div>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setTimerMsg(null);
                  setTimerRunning((r) => !r);
                }}
              >
                {timerRunning ? <Pause size={14} /> : <Play size={14} />}
                {timerRunning ? 'Pausar' : 'Iniciar Foco'}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(pomodoroMin * 60);
                }}
              >
                <RotateCcw size={14} />
              </button>
              {onLogStudyMinutes && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    const elapsedMin = Math.max(1, Math.round((pomodoroMin * 60 - secondsLeft) / 60) || 5);
                    onLogStudyMinutes(elapsedMin, practice.subjectId);
                    setTimerMsg(`+${elapsedMin} min salvos no seu histórico!`);
                  }}
                >
                  + Registrar Tempo
                </button>
              )}
            </div>
          </div>
          {timerMsg && <div style={{ fontSize: '0.82rem', color: 'var(--success)', fontWeight: 600 }}>{timerMsg}</div>}

          {subjectStats.length > 0 && (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: 8, color: 'var(--muted)' }}>
                Domínio nas Disciplinas do Concurso (clique para treinar):
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 6 }}>
                {subjectStats.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className="btn btn-sm"
                    style={{ justifyContent: 'space-between', padding: '6px 8px', fontSize: '0.78rem' }}
                    onClick={() => onGoToQuestions?.(st.id)}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{st.name}</span>
                    <strong style={{ color: st.pct >= 70 ? 'var(--success)' : st.total === 0 ? 'var(--muted)' : 'var(--accent)' }}>
                      {st.total > 0 ? `${st.pct}%` : '—'}
                    </strong>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
