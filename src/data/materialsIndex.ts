// ARQUIVO GERADO — não edite manualmente.
// Rode `npm run gerar-indice` após alterar apostilas, livros ou vídeos.
// `npm run verificar` confere se este índice está em sincronia com os dados.
import type { SubjectId } from '../types';

export interface ArticleIndexEntry {
  id: string;
  subjectId: SubjectId | 'redacao';
  title: string;
  topicId?: string;
}

export interface BookIndexEntry {
  id: string;
  subjectId: SubjectId | 'redacao';
  chapterCount: number;
}

export interface VideoIndexEntry {
  id: string;
  subjectId: SubjectId | 'redacao';
  topicId?: string;
  alsoTopicIds?: string[];
}

export const ARTICLE_INDEX: ArticleIndexEntry[] = [
  {
    "id": "guide-pt-1",
    "subjectId": "portugues",
    "title": "Compreensão, Interpretação e Reconhecimento de Tipos e Gêneros Textuais",
    "topicId": "pt-1"
  },
  {
    "id": "guide-pt-2",
    "subjectId": "portugues",
    "title": "Ortografia Oficial, Coesão Textual e Emprego de Tempos e Modos Verbais",
    "topicId": "pt-2"
  },
  {
    "id": "guide-pt-3",
    "subjectId": "portugues",
    "title": "Morfossintaxe do Período: Classes, Coordenação, Subordinação e Pontuação",
    "topicId": "pt-3"
  },
  {
    "id": "guide-pt-4",
    "subjectId": "portugues",
    "title": "Concordância, Regência, Sinal Indicativo de Crase e Colocação Pronominal",
    "topicId": "pt-4"
  },
  {
    "id": "guide-pt-5",
    "subjectId": "portugues",
    "title": "Reescrita de Frases e Parágrafos, Significação e Níveis de Formalidade",
    "topicId": "pt-5"
  },
  {
    "id": "guide-rlm-1",
    "subjectId": "rlm",
    "title": "Lógica Proposicional, Tabelas-Verdade, Equivalências, De Morgan e Quantificadores",
    "topicId": "rlm-1"
  },
  {
    "id": "guide-rlm-2",
    "subjectId": "rlm",
    "title": "Lógica de Argumentação, Diagramas Lógicos, Sequências, Dados e Palitos",
    "topicId": "rlm-2"
  },
  {
    "id": "guide-rlm-3",
    "subjectId": "rlm",
    "title": "Análise Combinatória, Probabilidade, Conjuntos e Estatística Básica",
    "topicId": "rlm-3"
  },
  {
    "id": "guide-rlm-4",
    "subjectId": "rlm",
    "title": "Matemática Financeira I: Capitalização, Taxas, Descontos e Séries de Pagamentos",
    "topicId": "rlm-4"
  },
  {
    "id": "guide-rlm-5",
    "subjectId": "rlm",
    "title": "Matemática Financeira II: SAC/Price/SAM, VPL/TIR, Inflação e Modelagem",
    "topicId": "rlm-5"
  },
  {
    "id": "guide-tec-1",
    "subjectId": "tecnologia",
    "title": "Banco de Dados: SGBD, Estrutura, Modelagem ER, Cardinalidade e Chaves (PK/FK)",
    "topicId": "tec-1"
  },
  {
    "id": "guide-tec-2",
    "subjectId": "tecnologia",
    "title": "SQL na Prática (CRUD), Integridade, Normalização (1FN–3FN) e NoSQL",
    "topicId": "tec-2"
  },
  {
    "id": "guide-tec-3",
    "subjectId": "tecnologia",
    "title": "Segurança da Informação: Tríade CID, Autenticação, Ameaças e Proteção",
    "topicId": "tec-3"
  },
  {
    "id": "guide-tec-4",
    "subjectId": "tecnologia",
    "title": "Armazenamento/Transmissão Segura, LGPD (Lei nº 13.709/18) e Gestão de Incidentes",
    "topicId": "tec-4"
  },
  {
    "id": "guide-tec-5",
    "subjectId": "tecnologia",
    "title": "Inteligência Artificial, Machine Learning, Deep Learning, LLMs e Governança",
    "topicId": "tec-5"
  },
  {
    "id": "guide-cid-1",
    "subjectId": "cidadania",
    "title": "Ética no Serviço Público: Moral, Princípios, Valores, Democracia e Função Pública",
    "topicId": "cid-1"
  },
  {
    "id": "guide-cid-2",
    "subjectId": "cidadania",
    "title": "Código de Ética Profissional do Serviço Público (Decreto nº 1.171/1994)",
    "topicId": "cid-2"
  },
  {
    "id": "guide-cid-3",
    "subjectId": "cidadania",
    "title": "Regime Disciplinar da Lei nº 8.112/1990 e Jurisprudência dos Tribunais Superiores",
    "topicId": "cid-3"
  },
  {
    "id": "guide-cid-4",
    "subjectId": "cidadania",
    "title": "Lei de Improbidade Administrativa (Lei nº 8.429/1992 c/ Lei nº 14.230/2021 e STF)",
    "topicId": "cid-4"
  },
  {
    "id": "guide-dir-1",
    "subjectId": "direito",
    "title": "CF/88: Princípios Fundamentais, Direitos Individuais, Remédios e Direitos Sociais",
    "topicId": "dir-1"
  },
  {
    "id": "guide-dir-2",
    "subjectId": "direito",
    "title": "CF/88: Administração Pública (Arts. 37–41), Poderes da União e Súmulas STF",
    "topicId": "dir-2"
  },
  {
    "id": "guide-dir-3",
    "subjectId": "direito",
    "title": "Atos Administrativos: Conceito, Requisitos, Atributos, Classificação e Extinção",
    "topicId": "dir-3"
  },
  {
    "id": "guide-dir-4",
    "subjectId": "direito",
    "title": "Lei nº 8.112/1990: Preliminares, Provimento, Vacância, Direitos e Vantagens",
    "topicId": "dir-4"
  },
  {
    "id": "guide-dir-5",
    "subjectId": "direito",
    "title": "Lei nº 8.112/1990: Regime Disciplinar, Seguridade do Servidor e Disposições Gerais",
    "topicId": "dir-5"
  },
  {
    "id": "guide-gp-1",
    "subjectId": "gestao_publica",
    "title": "Estado, Governo e Sociedade: Evolução, Formação do Brasil e Sistemas de Governo",
    "topicId": "gp-1"
  },
  {
    "id": "guide-gp-2",
    "subjectId": "gestao_publica",
    "title": "Administração Estratégica, Organização do Estado e Departamentalização",
    "topicId": "gp-2"
  },
  {
    "id": "guide-gp-3",
    "subjectId": "gestao_publica",
    "title": "Agentes Públicos e Excelência no Serviço de Atendimento ao Cidadão",
    "topicId": "gp-3"
  },
  {
    "id": "guide-gp-4",
    "subjectId": "gestao_publica",
    "title": "Comunicação, Equipes, Gestão de Conflitos e Governança Pública",
    "topicId": "gp-4"
  },
  {
    "id": "guide-gpe-1",
    "subjectId": "gestao_pessoas",
    "title": "Modelos de Administração Pública, Papéis do Estado e Papel Estratégico do RH",
    "topicId": "gpe-1"
  },
  {
    "id": "guide-gpe-2",
    "subjectId": "gestao_pessoas",
    "title": "Recrutamento, Seleção, Benefícios, Higiene, Segurança e Qualidade de Vida (QVT)",
    "topicId": "gpe-2"
  },
  {
    "id": "guide-gpe-3",
    "subjectId": "gestao_pessoas",
    "title": "Gestão de Desempenho, Métodos, Vieses, Motivação e Foco em Resultados",
    "topicId": "gpe-3"
  },
  {
    "id": "guide-gpe-4",
    "subjectId": "gestao_pessoas",
    "title": "TD&E (Treinamento, Desenvolvimento e Educação) e Sistemas de Informações de RH",
    "topicId": "gpe-4"
  },
  {
    "id": "guide-log-1",
    "subjectId": "logistica_patrimonial",
    "title": "Recursos Materiais, Nível de Serviço, Ética e Função Suprimento",
    "topicId": "log-1"
  },
  {
    "id": "guide-log-2",
    "subjectId": "logistica_patrimonial",
    "title": "Função Armazenagem: Classificação ABC, Recebimento, Inventário e Avaliação",
    "topicId": "log-2"
  },
  {
    "id": "guide-log-3",
    "subjectId": "logistica_patrimonial",
    "title": "Administração Patrimonial, Ativo Imobilizado e Manutenção Predial",
    "topicId": "log-3"
  },
  {
    "id": "guide-log-4",
    "subjectId": "logistica_patrimonial",
    "title": "Função Documentação: Protocolo, Arquivamento, Temporalidade e Sigilo (LAI)",
    "topicId": "log-4"
  },
  {
    "id": "guide-gof-1",
    "subjectId": "orcamentaria_financeira",
    "title": "Fundamentos, BCB (OGU/OAM), Planejamento e Ciclo Orçamentário (PPA/LDO/LOA)",
    "topicId": "gof-1"
  },
  {
    "id": "guide-gof-2",
    "subjectId": "orcamentaria_financeira",
    "title": "Execução Orçamentária e Financeira: Descentralização, Estágios, RP, DEA e Suprimento",
    "topicId": "gof-2"
  },
  {
    "id": "guide-gof-3",
    "subjectId": "orcamentaria_financeira",
    "title": "Gestão Financeira de Contratos Administrativos e Lei nº 14.133/2021",
    "topicId": "gof-3"
  },
  {
    "id": "guide-gof-4",
    "subjectId": "orcamentaria_financeira",
    "title": "Contabilidade Pública (CASP/PCASP), Controle, Transparência e LRF",
    "topicId": "gof-4"
  },
  {
    "id": "guide-gof-5",
    "subjectId": "orcamentaria_financeira",
    "title": "Análise de Custos, Indicadores (4 Es), Controles Gerenciais e Governança Orçamentária",
    "topicId": "gof-5"
  },
  {
    "id": "guide-seg-1",
    "subjectId": "seguranca_institucional",
    "title": "Gerenciamento de Riscos Operacionais Aplicados à Segurança (ISO 31000)",
    "topicId": "seg-1"
  },
  {
    "id": "guide-seg-2",
    "subjectId": "seguranca_institucional",
    "title": "Continuidade de Negócios (ISO 22301) e Gerenciamento de Crises",
    "topicId": "seg-2"
  },
  {
    "id": "guide-seg-3",
    "subjectId": "seguranca_institucional",
    "title": "Prevenção de Fraudes e Delitos Internos",
    "topicId": "seg-3"
  },
  {
    "id": "guide-seg-4",
    "subjectId": "seguranca_institucional",
    "title": "Inteligência Competitiva e Segurança da Informação e Comunicações (SIC)",
    "topicId": "seg-4"
  },
  {
    "id": "guide-redacao-fgv",
    "subjectId": "redacao",
    "title": "Manual Completo da Prova Discursiva FGV (60 Pontos • 20 a 30 Linhas)"
  },
  {
    "id": "guide-prev-1",
    "subjectId": "previdenciario",
    "title": "Seguridade Social na CF/88 (Arts. 194–204): Princípios e Custeio",
    "topicId": "prev-1"
  },
  {
    "id": "guide-prev-2",
    "subjectId": "previdenciario",
    "title": "RPPS (Art. 40 CF + EC 103/2019) e Legislação do IPREV-MA / FEPA",
    "topicId": "prev-2"
  },
  {
    "id": "guide-dir-ma-6107",
    "subjectId": "direito",
    "title": "Estatuto dos Servidores Públicos do Maranhão (Lei Estadual nº 6.107/1994)",
    "topicId": "dir-6"
  },
  {
    "id": "guide-ma-1",
    "subjectId": "historia_geo_ma",
    "title": "História do Maranhão I: Colônia, França Equinocial, Beckman e Independência",
    "topicId": "ma-1"
  },
  {
    "id": "guide-ma-3",
    "subjectId": "historia_geo_ma",
    "title": "Geografia Física do Maranhão: Clima, Biomas, Relevo e Hidrografia",
    "topicId": "ma-3"
  },
  {
    "id": "guide-pcp-1",
    "subjectId": "penal_processual",
    "title": "Direito Penal: Crimes contra a Administração Pública (TJ-MA / MP-MA / PF)",
    "topicId": "pcp-1"
  },
  {
    "id": "guide-pcp-2",
    "subjectId": "penal_processual",
    "title": "Direito Civil & Processo Civil para Concursos de Tribunais (TJ-MA / MP-MA)",
    "topicId": "pcp-2"
  },
  {
    "id": "guide-ce-1",
    "subjectId": "controle_externo",
    "title": "Controle Externo (Arts. 70–75 CF), TCE-MA e Contabilidade Pública",
    "topicId": "ce-1"
  },
  {
    "id": "guide-cb-1",
    "subjectId": "conhecimentos_bancarios",
    "title": "Conhecimentos Bancários: SFN, CMN, BCB, Pix, Open Finance e PLD",
    "topicId": "cb-1"
  },
  {
    "id": "guide-tr-1",
    "subjectId": "legislacao_transito",
    "title": "Legislação de Trânsito (CTB — Lei nº 9.503/97) para DETRAN-MA",
    "topicId": "tr-1"
  },
  {
    "id": "guide-ibge-1",
    "subjectId": "ibge_tecnicos",
    "title": "Organização Territorial do IBGE: Setor Censitário, Área de Ponderação e Posto de Coleta",
    "topicId": "ibge-1"
  },
  {
    "id": "guide-geo-1",
    "subjectId": "geografia_geral",
    "title": "Cartografia: Escalas, Coordenadas Geográficas, Projeções e Fusos Horários",
    "topicId": "geo-1"
  },
  {
    "id": "guide-prev-3",
    "subjectId": "previdenciario",
    "title": "RGPS: Segurados, Dependentes, Filiação, Custeio e Carência (Leis 8.212 e 8.213/91)",
    "topicId": "prev-3"
  },
  {
    "id": "guide-prev-4",
    "subjectId": "previdenciario",
    "title": "Benefícios do RGPS, Acidente de Trabalho e BPC/LOAS",
    "topicId": "prev-4"
  },
  {
    "id": "guide-ma-2",
    "subjectId": "historia_geo_ma",
    "title": "História do Maranhão II: Balaiada, República, Vitorinismo e Contemporaneidade",
    "topicId": "ma-2"
  },
  {
    "id": "guide-ma-4",
    "subjectId": "historia_geo_ma",
    "title": "Geografia Econômica, Logística e População do Maranhão",
    "topicId": "ma-4"
  },
  {
    "id": "guide-cb-2",
    "subjectId": "conhecimentos_bancarios",
    "title": "Política Monetária, Taxa Selic, COPOM e Produtos Bancários",
    "topicId": "cb-2"
  },
  {
    "id": "guide-cb-3",
    "subjectId": "conhecimentos_bancarios",
    "title": "Garantias do SFN, FGC, Mercado de Capitais e Câmbio",
    "topicId": "cb-3"
  },
  {
    "id": "guide-cb-4",
    "subjectId": "conhecimentos_bancarios",
    "title": "Prevenção à Lavagem de Dinheiro (Lei nº 9.613/98), COAF e Sigilo Bancário (LC nº 105/01)",
    "topicId": "cb-4"
  },
  {
    "id": "guide-pcp-3",
    "subjectId": "penal_processual",
    "title": "Processo Civil (CPC/2015): Normas Fundamentais, Atos, Prazos e Nulidades",
    "topicId": "pcp-3"
  },
  {
    "id": "guide-pcp-4",
    "subjectId": "penal_processual",
    "title": "Recursos Cíveis, Tutelas Provisórias e Inquérito Policial (CPP)",
    "topicId": "pcp-4"
  },
  {
    "id": "guide-ce-2",
    "subjectId": "controle_externo",
    "title": "Contabilidade Geral & Aplicada ao Setor Público (MCASP / CASP)",
    "topicId": "ce-2"
  },
  {
    "id": "guide-ce-3",
    "subjectId": "controle_externo",
    "title": "Auditoria Governamental (NBASP): Planejamento, Evidências e Achados",
    "topicId": "ce-3"
  },
  {
    "id": "guide-tr-2",
    "subjectId": "legislacao_transito",
    "title": "CTB: Habilitação (CNH), Categorias, Pontuação e Registro de Veículos",
    "topicId": "tr-2"
  },
  {
    "id": "guide-tr-3",
    "subjectId": "legislacao_transito",
    "title": "CTB: Infrações, Penalidades, Medidas Administrativas e Processo (JARI)",
    "topicId": "tr-3"
  },
  {
    "id": "guide-ibge-2",
    "subjectId": "ibge_tecnicos",
    "title": "Pesquisas Estruturais e Conjunturais: Censo, PNAD Contínua e IPCA",
    "topicId": "ibge-2"
  },
  {
    "id": "guide-ibge-3",
    "subjectId": "ibge_tecnicos",
    "title": "Sigilo Estatístico (Lei nº 5.534/68) e Código de Ética do IBGE",
    "topicId": "ibge-3"
  },
  {
    "id": "guide-geo-2",
    "subjectId": "geografia_geral",
    "title": "Regionalização do Brasil (IBGE) e Dinâmica Populacional (Censo 2022)",
    "topicId": "geo-2"
  },
  {
    "id": "guide-geo-3",
    "subjectId": "geografia_geral",
    "title": "Biomas, Domínios Morfoclimáticos, Climas e Hidrografia do Brasil",
    "topicId": "geo-3"
  },
  {
    "id": "guide-fis-1",
    "subjectId": "fisica",
    "title": "Mecânica Clássica, Dinâmica, Energia, Impulso e Gravitação",
    "topicId": "fis-1"
  },
  {
    "id": "guide-fis-2",
    "subjectId": "fisica",
    "title": "Hidrostática, Termodinâmica, Óptica e Ondulatória",
    "topicId": "fis-2"
  },
  {
    "id": "guide-fis-3",
    "subjectId": "fisica",
    "title": "Eletrostática, Circuitos, Eletromagnetismo e Física Moderna",
    "topicId": "fis-3"
  },
  {
    "id": "guide-qui-1",
    "subjectId": "quimica",
    "title": "Atomística, Tabela Periódica, Ligações, Inorgânica e Estequiometria",
    "topicId": "qui-1"
  },
  {
    "id": "guide-qui-2",
    "subjectId": "quimica",
    "title": "Físico-Química: Soluções, Termoquímica, Cinética, Equilíbrio e Eletroquímica",
    "topicId": "qui-2"
  },
  {
    "id": "guide-qui-3",
    "subjectId": "quimica",
    "title": "Química Orgânica, Isomeria, Reações, Polímeros e Ambiental",
    "topicId": "qui-3"
  },
  {
    "id": "guide-bio-1",
    "subjectId": "biologia",
    "title": "Ecologia, Ciclos Biogeoquímicos, Evolução e Origem da Vida",
    "topicId": "bio-1"
  },
  {
    "id": "guide-bio-2",
    "subjectId": "biologia",
    "title": "Bioquímica, Citologia, Metabolismo, Genética e Biotecnologia",
    "topicId": "bio-2"
  },
  {
    "id": "guide-bio-3",
    "subjectId": "biologia",
    "title": "Fisiologia Humana, Botânica, Microbiologia e Imunologia",
    "topicId": "bio-3"
  },
  {
    "id": "guide-hum-1",
    "subjectId": "humanas_filosofia",
    "title": "História Geral: Antiguidade, Idade Média, Moderna e Século XX",
    "topicId": "hum-1"
  },
  {
    "id": "guide-hum-2",
    "subjectId": "humanas_filosofia",
    "title": "História do Brasil: Colônia, Império, República e Era Contemporânea",
    "topicId": "hum-2"
  },
  {
    "id": "guide-hum-3",
    "subjectId": "humanas_filosofia",
    "title": "Filosofia e Sociologia: Clássicos, Ética, Política e Brasil",
    "topicId": "hum-3"
  },
  {
    "id": "guide-ing-1",
    "subjectId": "ingles",
    "title": "Leitura Instrumental, Charges, Poemas e Inferência (ENEM)",
    "topicId": "ing-1"
  },
  {
    "id": "guide-ing-2",
    "subjectId": "ingles",
    "title": "Gramática Avançada ITA: Tenses, Conditionals, Subjunctive & Phrasal Verbs",
    "topicId": "ing-2"
  },
  {
    "id": "guide-ing-3",
    "subjectId": "ingles",
    "title": "Conectores, Coesão Discursiva e Textos Científicos/Aeroespaciais",
    "topicId": "ing-3"
  },
  {
    "id": "guide-ita-mat-1",
    "subjectId": "matematica_ita",
    "title": "Números Complexos, Raízes da Unidade, Polinômios e Equações Algébricas",
    "topicId": "ita-mat-1"
  },
  {
    "id": "guide-ita-mat-2",
    "subjectId": "matematica_ita",
    "title": "Matrizes, Determinantes, Posto, Sistemas e Combinatória Avançada",
    "topicId": "ita-mat-2"
  },
  {
    "id": "guide-ita-mat-3",
    "subjectId": "matematica_ita",
    "title": "Geometria Analítica, Cônicas, Trigonometria Avançada e Cálculo Básico",
    "topicId": "ita-mat-3"
  },
  {
    "id": "guide-oab-et-1",
    "subjectId": "oab_etica",
    "title": "Inscrição, Atividades Privativas, Prerrogativas e Honorários (EOAB)",
    "topicId": "oab-et-1"
  },
  {
    "id": "guide-oab-et-2",
    "subjectId": "oab_etica",
    "title": "Sociedade, Advogado Empregado, Incompatibilidades e Publicidade",
    "topicId": "oab-et-2"
  },
  {
    "id": "guide-oab-et-3",
    "subjectId": "oab_etica",
    "title": "Infrações, Sanções Disciplinares, Processo na OAB e Órgãos/Eleições",
    "topicId": "oab-et-3"
  },
  {
    "id": "guide-oab-priv-1",
    "subjectId": "oab_privado",
    "title": "Direito Civil: Parte Geral, Obrigações, Contratos, Reais, Família e Sucessões",
    "topicId": "oab-priv-1"
  },
  {
    "id": "guide-oab-priv-2",
    "subjectId": "oab_privado",
    "title": "Direito do Consumidor (CDC) e Direito Empresarial (CC & Lei 11.101/05)",
    "topicId": "oab-priv-2"
  },
  {
    "id": "guide-oab-priv-3",
    "subjectId": "oab_privado",
    "title": "Processo Civil (CPC/2015): Procedimento Comum, Tutelas, Recursos e Execução",
    "topicId": "oab-priv-3"
  },
  {
    "id": "guide-oab-tt-1",
    "subjectId": "oab_trabalho_trib",
    "title": "Direito Individual e Coletivo do Trabalho (CLT + Reforma Trabalhista)",
    "topicId": "oab-tt-1"
  },
  {
    "id": "guide-oab-tt-2",
    "subjectId": "oab_trabalho_trib",
    "title": "Processo do Trabalho: Competência, Ritos, Provas e Recursos (CLT)",
    "topicId": "oab-tt-2"
  },
  {
    "id": "guide-oab-tt-3",
    "subjectId": "oab_trabalho_trib",
    "title": "Direito Tributário: Princípios, Imunidades, CTN e Crédito Tributário",
    "topicId": "oab-tt-3"
  },
  {
    "id": "guide-ibge-rec-pt-01",
    "subjectId": "portugues",
    "title": "Compreensão de texto",
    "topicId": "ibge-rec-pt-01"
  },
  {
    "id": "guide-ibge-rec-pt-02",
    "subjectId": "portugues",
    "title": "Significação: sinônimos, antônimos e homônimos",
    "topicId": "ibge-rec-pt-02"
  },
  {
    "id": "guide-ibge-rec-pt-03",
    "subjectId": "portugues",
    "title": "Pontuação",
    "topicId": "ibge-rec-pt-03"
  },
  {
    "id": "guide-ibge-rec-pt-04",
    "subjectId": "portugues",
    "title": "Estrutura e sequência lógica de frases e parágrafos",
    "topicId": "ibge-rec-pt-04"
  },
  {
    "id": "guide-ibge-rec-pt-05",
    "subjectId": "portugues",
    "title": "Ortografia oficial",
    "topicId": "ibge-rec-pt-05"
  },
  {
    "id": "guide-ibge-rec-pt-06",
    "subjectId": "portugues",
    "title": "Acentuação gráfica",
    "topicId": "ibge-rec-pt-06"
  },
  {
    "id": "guide-ibge-rec-pt-07",
    "subjectId": "portugues",
    "title": "Classes de palavras",
    "topicId": "ibge-rec-pt-07"
  },
  {
    "id": "guide-ibge-rec-pt-08",
    "subjectId": "portugues",
    "title": "Concordância nominal e verbal",
    "topicId": "ibge-rec-pt-08"
  },
  {
    "id": "guide-ibge-rec-pt-09",
    "subjectId": "portugues",
    "title": "Regência nominal e verbal",
    "topicId": "ibge-rec-pt-09"
  },
  {
    "id": "guide-ibge-rec-pt-10",
    "subjectId": "portugues",
    "title": "Verbos regulares e irregulares; vozes verbais",
    "topicId": "ibge-rec-pt-10"
  },
  {
    "id": "guide-ibge-rec-pt-11",
    "subjectId": "portugues",
    "title": "Emprego dos pronomes",
    "topicId": "ibge-rec-pt-11"
  },
  {
    "id": "guide-ibge-rec-mat-01",
    "subjectId": "rlm",
    "title": "Números naturais: operações, propriedades, múltiplos e divisores",
    "topicId": "ibge-rec-mat-01"
  },
  {
    "id": "guide-ibge-rec-mat-02",
    "subjectId": "rlm",
    "title": "Problemas com números naturais",
    "topicId": "ibge-rec-mat-02"
  },
  {
    "id": "guide-ibge-rec-mat-03",
    "subjectId": "rlm",
    "title": "Números inteiros: operações e propriedades",
    "topicId": "ibge-rec-mat-03"
  },
  {
    "id": "guide-ibge-rec-mat-04",
    "subjectId": "rlm",
    "title": "Números racionais: frações, decimais e problemas",
    "topicId": "ibge-rec-mat-04"
  },
  {
    "id": "guide-ibge-rec-mat-05",
    "subjectId": "rlm",
    "title": "Razão, proporção e divisão proporcional",
    "topicId": "ibge-rec-mat-05"
  },
  {
    "id": "guide-ibge-rec-mat-06",
    "subjectId": "rlm",
    "title": "Regra de três simples e grandezas proporcionais",
    "topicId": "ibge-rec-mat-06"
  },
  {
    "id": "guide-ibge-rec-mat-07",
    "subjectId": "rlm",
    "title": "Porcentagem",
    "topicId": "ibge-rec-mat-07"
  },
  {
    "id": "guide-ibge-rec-mat-08",
    "subjectId": "rlm",
    "title": "Equações do 1º grau e problemas",
    "topicId": "ibge-rec-mat-08"
  },
  {
    "id": "guide-ibge-rec-mat-09",
    "subjectId": "rlm",
    "title": "Medidas e conversões no sistema métrico decimal",
    "topicId": "ibge-rec-mat-09"
  },
  {
    "id": "guide-ibge-rec-mat-10",
    "subjectId": "rlm",
    "title": "Áreas e perímetros",
    "topicId": "ibge-rec-mat-10"
  },
  {
    "id": "guide-ibge-rec-mat-11",
    "subjectId": "rlm",
    "title": "Volumes",
    "topicId": "ibge-rec-mat-11"
  },
  {
    "id": "guide-ibge-rec-mat-12",
    "subjectId": "rlm",
    "title": "Leitura de tabelas e quadros informativos",
    "topicId": "ibge-rec-mat-12"
  },
  {
    "id": "guide-ibge-rec-mat-13",
    "subjectId": "rlm",
    "title": "Leitura e interpretação de gráficos",
    "topicId": "ibge-rec-mat-13"
  },
  {
    "id": "guide-ibge-rec-mat-14",
    "subjectId": "rlm",
    "title": "Mapas, croquis, esquemas e representações gráficas",
    "topicId": "ibge-rec-mat-14"
  },
  {
    "id": "guide-ibge-rec-ct-01",
    "subjectId": "ibge_tecnicos",
    "title": "O IBGE e a produção de informações",
    "topicId": "ibge-rec-ct-01"
  },
  {
    "id": "guide-ibge-rec-ct-02",
    "subjectId": "ibge_tecnicos",
    "title": "Objetivo, abrangência e referência do 12º Censo Agro",
    "topicId": "ibge-rec-ct-02"
  },
  {
    "id": "guide-ibge-rec-ct-03",
    "subjectId": "ibge_tecnicos",
    "title": "Estrutura censitária e funções de campo",
    "topicId": "ibge-rec-ct-03"
  },
  {
    "id": "guide-ibge-rec-ct-04",
    "subjectId": "ibge_tecnicos",
    "title": "Setor, área de trabalho e posto censitário",
    "topicId": "ibge-rec-ct-04"
  },
  {
    "id": "guide-ibge-rec-ct-05",
    "subjectId": "ibge_tecnicos",
    "title": "Instrumentos: mapa, descritivo, MME, DMC e manual",
    "topicId": "ibge-rec-ct-05"
  },
  {
    "id": "guide-ibge-rec-ct-06",
    "subjectId": "ibge_tecnicos",
    "title": "Lista prévia e atualização de endereços",
    "topicId": "ibge-rec-ct-06"
  },
  {
    "id": "guide-ibge-rec-ct-07",
    "subjectId": "ibge_tecnicos",
    "title": "Navegação, legenda, escala e imagem de satélite",
    "topicId": "ibge-rec-ct-07"
  },
  {
    "id": "guide-ibge-rec-ct-08",
    "subjectId": "ibge_tecnicos",
    "title": "Descritivo do setor e cobertura territorial",
    "topicId": "ibge-rec-ct-08"
  },
  {
    "id": "guide-ibge-rec-ct-09",
    "subjectId": "ibge_tecnicos",
    "title": "Divisão político-administrativa e geocódigo",
    "topicId": "ibge-rec-ct-09"
  },
  {
    "id": "guide-ibge-rec-ct-10",
    "subjectId": "ibge_tecnicos",
    "title": "Situação e tipo dos setores censitários",
    "topicId": "ibge-rec-ct-10"
  },
  {
    "id": "guide-ibge-rec-ct-11",
    "subjectId": "ibge_tecnicos",
    "title": "Povos e Comunidades Tradicionais e AIO",
    "topicId": "ibge-rec-ct-11"
  },
  {
    "id": "guide-ibge-rec-ct-12",
    "subjectId": "ibge_tecnicos",
    "title": "Endereço segundo o CNEFE",
    "topicId": "ibge-rec-ct-12"
  },
  {
    "id": "guide-ibge-rec-ct-13",
    "subjectId": "ibge_tecnicos",
    "title": "Coordenadas geográficas e ponto de acesso",
    "topicId": "ibge-rec-ct-13"
  },
  {
    "id": "guide-ibge-rec-ct-14",
    "subjectId": "ibge_tecnicos",
    "title": "Estabelecimento recenseável e produção de subsistência",
    "topicId": "ibge-rec-ct-14"
  },
  {
    "id": "guide-ibge-rec-ct-15",
    "subjectId": "ibge_tecnicos",
    "title": "Atividades e unidades não recenseáveis",
    "topicId": "ibge-rec-ct-15"
  },
  {
    "id": "guide-ibge-rec-ct-16",
    "subjectId": "ibge_tecnicos",
    "title": "Produtor sem área",
    "topicId": "ibge-rec-ct-16"
  },
  {
    "id": "guide-ibge-rec-ct-17",
    "subjectId": "ibge_tecnicos",
    "title": "Situações especiais e formas de exploração",
    "topicId": "ibge-rec-ct-17"
  },
  {
    "id": "guide-ibge-rec-ct-18",
    "subjectId": "ibge_tecnicos",
    "title": "Sigilo estatístico e proteção de dados",
    "topicId": "ibge-rec-ct-18"
  },
  {
    "id": "guide-ibge-rec-ct-19",
    "subjectId": "ibge_tecnicos",
    "title": "Crítica e consistência do questionário",
    "topicId": "ibge-rec-ct-19"
  },
  {
    "id": "guide-iprev-dir-constitution",
    "subjectId": "direito",
    "title": "Constituição, princípios fundamentais e direitos",
    "topicId": "iprev-dir-constitution"
  },
  {
    "id": "guide-iprev-dir-state",
    "subjectId": "direito",
    "title": "Estado, organização dos Poderes e Administração Pública",
    "topicId": "iprev-dir-state"
  },
  {
    "id": "guide-iprev-dir-administrative",
    "subjectId": "direito",
    "title": "Princípios e atos da Administração Pública",
    "topicId": "iprev-dir-administrative"
  },
  {
    "id": "guide-iprev-dir-process",
    "subjectId": "direito",
    "title": "Servidores, processo administrativo e responsabilidade",
    "topicId": "iprev-dir-process"
  },
  {
    "id": "guide-iprev-dir-improbity",
    "subjectId": "direito",
    "title": "Improbidade administrativa, Lei 8.429 e Lei 6.107",
    "topicId": "iprev-dir-improbity"
  },
  {
    "id": "guide-iprev-dir-bidding",
    "subjectId": "direito",
    "title": "Licitações e contratos administrativos",
    "topicId": "iprev-dir-bidding"
  },
  {
    "id": "guide-iprev-prev-regimes",
    "subjectId": "previdenciario",
    "title": "Previdência social, RGPS e RPPS",
    "topicId": "iprev-prev-regimes"
  },
  {
    "id": "guide-iprev-prev-financing",
    "subjectId": "previdenciario",
    "title": "Financiamento e equilíbrio financeiro e atuarial",
    "topicId": "iprev-prev-financing"
  },
  {
    "id": "guide-iprev-prev-ma",
    "subjectId": "previdenciario",
    "title": "Servidores do Maranhão e proteção dos militares",
    "topicId": "iprev-prev-ma"
  },
  {
    "id": "guide-iprev-afo-planning",
    "subjectId": "orcamentaria_financeira",
    "title": "PPA, LDO e LOA",
    "topicId": "iprev-afo-planning"
  },
  {
    "id": "guide-iprev-afo-execution",
    "subjectId": "orcamentaria_financeira",
    "title": "Receitas, despesas e execução orçamentária",
    "topicId": "iprev-afo-execution"
  },
  {
    "id": "guide-iprev-afo-controls",
    "subjectId": "orcamentaria_financeira",
    "title": "LRF, Lei 4.320 e controle de despesas",
    "topicId": "iprev-afo-controls"
  },
  {
    "id": "guide-iprev-fin-financial",
    "subjectId": "orcamentaria_financeira",
    "title": "Administração financeira e planejamento de caixa",
    "topicId": "iprev-fin-financial"
  },
  {
    "id": "guide-iprev-fin-statements",
    "subjectId": "orcamentaria_financeira",
    "title": "Receitas, despesas, custos e resultados",
    "topicId": "iprev-fin-statements"
  },
  {
    "id": "guide-iprev-fin-assets",
    "subjectId": "orcamentaria_financeira",
    "title": "Patrimônio e demonstrativos financeiros",
    "topicId": "iprev-fin-assets"
  },
  {
    "id": "guide-iprev-gp-selection",
    "subjectId": "gestao_pessoas",
    "title": "Recrutamento, seleção e desenvolvimento",
    "topicId": "iprev-gp-selection"
  },
  {
    "id": "guide-iprev-gp-motivation",
    "subjectId": "gestao_pessoas",
    "title": "Motivação, trabalho em equipe e comunicação",
    "topicId": "iprev-gp-motivation"
  },
  {
    "id": "guide-iprev-gp-work",
    "subjectId": "gestao_pessoas",
    "title": "Cargos, jornada, licenças, segurança e assédio",
    "topicId": "iprev-gp-work"
  },
  {
    "id": "guide-iprev-gp-ethics",
    "subjectId": "gestao_pessoas",
    "title": "Ética e relações no ambiente de trabalho",
    "topicId": "iprev-gp-ethics"
  },
  {
    "id": "guide-iprev-pt-base-01",
    "subjectId": "portugues",
    "title": "Compreensão de texto",
    "topicId": "iprev-pt-base-01"
  },
  {
    "id": "guide-iprev-pt-base-02",
    "subjectId": "portugues",
    "title": "Sinonímia e antonímia",
    "topicId": "iprev-pt-base-02"
  },
  {
    "id": "guide-iprev-pt-base-03",
    "subjectId": "portugues",
    "title": "Pontuação",
    "topicId": "iprev-pt-base-03"
  },
  {
    "id": "guide-iprev-pt-base-04",
    "subjectId": "portugues",
    "title": "Estrutura do texto e do período: morfossintaxe, coordenação e subordinação",
    "topicId": "iprev-pt-base-04"
  },
  {
    "id": "guide-iprev-pt-base-05",
    "subjectId": "portugues",
    "title": "Ortografia oficial",
    "topicId": "iprev-pt-base-05"
  },
  {
    "id": "guide-iprev-pt-base-06",
    "subjectId": "portugues",
    "title": "Acentuação gráfica",
    "topicId": "iprev-pt-base-06"
  },
  {
    "id": "guide-iprev-pt-base-07",
    "subjectId": "portugues",
    "title": "Classes de palavras",
    "topicId": "iprev-pt-base-07"
  },
  {
    "id": "guide-iprev-pt-base-08",
    "subjectId": "portugues",
    "title": "Concordância nominal e verbal",
    "topicId": "iprev-pt-base-08"
  },
  {
    "id": "guide-iprev-pt-base-09",
    "subjectId": "portugues",
    "title": "Regência nominal e verbal",
    "topicId": "iprev-pt-base-09"
  },
  {
    "id": "guide-iprev-pt-base-10",
    "subjectId": "portugues",
    "title": "Verbos regulares e irregulares; vozes verbais",
    "topicId": "iprev-pt-base-10"
  },
  {
    "id": "guide-iprev-pt-base-11",
    "subjectId": "portugues",
    "title": "Emprego dos pronomes",
    "topicId": "iprev-pt-base-11"
  },
  {
    "id": "guide-iprev-pt-denotative",
    "subjectId": "portugues",
    "title": "Denotação e conotação",
    "topicId": "iprev-pt-denotative"
  },
  {
    "id": "guide-iprev-pt-speech",
    "subjectId": "portugues",
    "title": "Discurso direto, indireto e indireto livre",
    "topicId": "iprev-pt-speech"
  },
  {
    "id": "guide-iprev-pt-intertext",
    "subjectId": "portugues",
    "title": "Intertextualidade",
    "topicId": "iprev-pt-intertext"
  },
  {
    "id": "guide-iprev-pt-figures",
    "subjectId": "portugues",
    "title": "Figuras de linguagem",
    "topicId": "iprev-pt-figures"
  },
  {
    "id": "guide-iprev-pt-word-formation",
    "subjectId": "portugues",
    "title": "Elementos estruturais e formação de palavras",
    "topicId": "iprev-pt-word-formation"
  },
  {
    "id": "guide-iprev-pt-flexion",
    "subjectId": "portugues",
    "title": "Flexão nominal e flexão verbal",
    "topicId": "iprev-pt-flexion"
  },
  {
    "id": "guide-iprev-pt-tense",
    "subjectId": "portugues",
    "title": "Tempos, modos e correlação verbal",
    "topicId": "iprev-pt-tense"
  },
  {
    "id": "guide-iprev-pt-connectives",
    "subjectId": "portugues",
    "title": "Conectivos e relações semânticas",
    "topicId": "iprev-pt-connectives"
  },
  {
    "id": "guide-iprev-pt-correction",
    "subjectId": "portugues",
    "title": "Correção, equivalência e transformação de estruturas",
    "topicId": "iprev-pt-correction"
  },
  {
    "id": "guide-iprev-pt-official-writing",
    "subjectId": "portugues",
    "title": "Redação oficial",
    "topicId": "iprev-pt-official-writing"
  },
  {
    "id": "guide-iprev-rlm-base-01",
    "subjectId": "rlm",
    "title": "Números naturais e inteiros: operações, potenciação, expressões, múltiplos e divisores",
    "topicId": "iprev-rlm-base-01"
  },
  {
    "id": "guide-iprev-rlm-base-02",
    "subjectId": "rlm",
    "title": "Problemas com números naturais",
    "topicId": "iprev-rlm-base-02"
  },
  {
    "id": "guide-iprev-rlm-base-03",
    "subjectId": "rlm",
    "title": "Números inteiros: operações e propriedades",
    "topicId": "iprev-rlm-base-03"
  },
  {
    "id": "guide-iprev-rlm-base-04",
    "subjectId": "rlm",
    "title": "Números racionais: frações, decimais e problemas",
    "topicId": "iprev-rlm-base-04"
  },
  {
    "id": "guide-iprev-rlm-base-05",
    "subjectId": "rlm",
    "title": "Razão, proporção e divisão proporcional",
    "topicId": "iprev-rlm-base-05"
  },
  {
    "id": "guide-iprev-rlm-base-06",
    "subjectId": "rlm",
    "title": "Regra de três simples e grandezas proporcionais",
    "topicId": "iprev-rlm-base-06"
  },
  {
    "id": "guide-iprev-rlm-base-07",
    "subjectId": "rlm",
    "title": "Porcentagem",
    "topicId": "iprev-rlm-base-07"
  },
  {
    "id": "guide-iprev-rlm-base-12",
    "subjectId": "rlm",
    "title": "Leitura de tabelas e quadros informativos",
    "topicId": "iprev-rlm-base-12"
  },
  {
    "id": "guide-iprev-rlm-base-13",
    "subjectId": "rlm",
    "title": "Leitura e interpretação de gráficos",
    "topicId": "iprev-rlm-base-13"
  },
  {
    "id": "guide-iprev-rlm-logic",
    "subjectId": "rlm",
    "title": "Relações lógicas, dedução, sequências e orientação",
    "topicId": "iprev-rlm-logic"
  },
  {
    "id": "guide-iprev-rlm-concepts",
    "subjectId": "rlm",
    "title": "Formação de conceitos e discriminação de elementos",
    "topicId": "iprev-rlm-concepts"
  },
  {
    "id": "guide-iprev-rlm-weighted-average",
    "subjectId": "rlm",
    "title": "Média aritmética ponderada",
    "topicId": "iprev-rlm-weighted-average"
  },
  {
    "id": "guide-iprev-rlm-dispersion",
    "subjectId": "rlm",
    "title": "Desvio médio, variância e desvio padrão",
    "topicId": "iprev-rlm-dispersion"
  },
  {
    "id": "guide-iprev-rlm-graphs",
    "subjectId": "rlm",
    "title": "Histogramas, setores e infográficos",
    "topicId": "iprev-rlm-graphs"
  },
  {
    "id": "guide-iprev-ma-base-ma-1",
    "subjectId": "historia_geo_ma",
    "title": "História do Maranhão: povos originários, França Equinocial, colonização e Independência",
    "topicId": "iprev-ma-base-ma-1"
  },
  {
    "id": "guide-iprev-ma-base-ma-2",
    "subjectId": "historia_geo_ma",
    "title": "História do Maranhão: Balaiada, algodão, República e contemporaneidade",
    "topicId": "iprev-ma-base-ma-2"
  },
  {
    "id": "guide-iprev-ma-base-ma-3",
    "subjectId": "historia_geo_ma",
    "title": "Geografia Física do Maranhão: Clima, Biomas, Relevo e Hidrografia",
    "topicId": "iprev-ma-base-ma-3"
  },
  {
    "id": "guide-iprev-ma-base-ma-4",
    "subjectId": "historia_geo_ma",
    "title": "Geografia Econômica, Logística e População do Maranhão",
    "topicId": "iprev-ma-base-ma-4"
  },
  {
    "id": "guide-iprev-ma-territory",
    "subjectId": "historia_geo_ma",
    "title": "Formação territorial, localização, limites e regionalização",
    "topicId": "iprev-ma-territory"
  },
  {
    "id": "guide-iprev-ma-nature",
    "subjectId": "historia_geo_ma",
    "title": "Solos, ecossistemas e recursos naturais",
    "topicId": "iprev-ma-nature"
  },
  {
    "id": "guide-iprev-ma-population",
    "subjectId": "historia_geo_ma",
    "title": "População, migrações e urbanização",
    "topicId": "iprev-ma-population"
  },
  {
    "id": "guide-iprev-ma-economy",
    "subjectId": "historia_geo_ma",
    "title": "Atividades econômicas do Maranhão",
    "topicId": "iprev-ma-economy"
  },
  {
    "id": "guide-iprev-ma-infrastructure",
    "subjectId": "historia_geo_ma",
    "title": "Infraestrutura, portos e ferrovias",
    "topicId": "iprev-ma-infrastructure"
  },
  {
    "id": "guide-iprev-ma-environment",
    "subjectId": "historia_geo_ma",
    "title": "Meio ambiente e desenvolvimento sustentável",
    "topicId": "iprev-ma-environment"
  },
  {
    "id": "guide-iprev-ma-peoples",
    "subjectId": "historia_geo_ma",
    "title": "Povos indígenas, quilombolas e tradicionais",
    "topicId": "iprev-ma-peoples"
  },
  {
    "id": "guide-iprev-ma-colonial",
    "subjectId": "historia_geo_ma",
    "title": "Colonização, São Luís e sociedade colonial",
    "topicId": "iprev-ma-colonial"
  },
  {
    "id": "guide-iprev-ma-slavery",
    "subjectId": "historia_geo_ma",
    "title": "Escravidão e ciclo do algodão",
    "topicId": "iprev-ma-slavery"
  },
  {
    "id": "guide-iprev-ma-independence",
    "subjectId": "historia_geo_ma",
    "title": "Independência e formação da província",
    "topicId": "iprev-ma-independence"
  },
  {
    "id": "guide-iprev-ma-balaiada",
    "subjectId": "historia_geo_ma",
    "title": "Balaiada",
    "topicId": "iprev-ma-balaiada"
  },
  {
    "id": "guide-iprev-ma-republic",
    "subjectId": "historia_geo_ma",
    "title": "República, século XX e contemporaneidade",
    "topicId": "iprev-ma-republic"
  },
  {
    "id": "guide-iprev-ma-culture",
    "subjectId": "historia_geo_ma",
    "title": "Cultura, literatura e patrimônio",
    "topicId": "iprev-ma-culture"
  },
  {
    "id": "guide-iprev-tech-hardware",
    "subjectId": "tecnologia",
    "title": "Hardware e software",
    "topicId": "iprev-tech-hardware"
  },
  {
    "id": "guide-iprev-tech-windows",
    "subjectId": "tecnologia",
    "title": "Sistemas operacionais e Windows",
    "topicId": "iprev-tech-windows"
  },
  {
    "id": "guide-iprev-tech-devices",
    "subjectId": "tecnologia",
    "title": "Dispositivos de entrada, saída e armazenamento",
    "topicId": "iprev-tech-devices"
  },
  {
    "id": "guide-iprev-tech-files",
    "subjectId": "tecnologia",
    "title": "Gerenciamento de arquivos e pastas",
    "topicId": "iprev-tech-files"
  },
  {
    "id": "guide-iprev-tech-utilities",
    "subjectId": "tecnologia",
    "title": "Softwares utilitários",
    "topicId": "iprev-tech-utilities"
  },
  {
    "id": "guide-iprev-tech-office",
    "subjectId": "tecnologia",
    "title": "Microsoft Office",
    "topicId": "iprev-tech-office"
  },
  {
    "id": "guide-iprev-tech-workspace",
    "subjectId": "tecnologia",
    "title": "Google Workspace",
    "topicId": "iprev-tech-workspace"
  },
  {
    "id": "guide-iprev-tech-email",
    "subjectId": "tecnologia",
    "title": "Gmail e Outlook",
    "topicId": "iprev-tech-email"
  },
  {
    "id": "guide-iprev-tech-meetings",
    "subjectId": "tecnologia",
    "title": "Microsoft Teams, Zoom e Google Meet",
    "topicId": "iprev-tech-meetings"
  },
  {
    "id": "guide-iprev-tech-network",
    "subjectId": "tecnologia",
    "title": "Internet e intranet",
    "topicId": "iprev-tech-network"
  },
  {
    "id": "guide-iprev-tech-browsers",
    "subjectId": "tecnologia",
    "title": "Navegadores",
    "topicId": "iprev-tech-browsers"
  },
  {
    "id": "guide-iprev-tech-search",
    "subjectId": "tecnologia",
    "title": "Pesquisa e busca avançada",
    "topicId": "iprev-tech-search"
  },
  {
    "id": "guide-iprev-tech-cloud",
    "subjectId": "tecnologia",
    "title": "Armazenamento em rede e nuvem",
    "topicId": "iprev-tech-cloud"
  },
  {
    "id": "guide-iprev-tech-ai",
    "subjectId": "tecnologia",
    "title": "IA generativa: Copilot e Gemini",
    "topicId": "iprev-tech-ai"
  },
  {
    "id": "guide-iprev-tech-digital-government",
    "subjectId": "tecnologia",
    "title": "Transformação digital na Administração Pública",
    "topicId": "iprev-tech-digital-government"
  },
  {
    "id": "guide-iprev-tech-security",
    "subjectId": "tecnologia",
    "title": "Segurança da informação, LGPD e uso responsável de IA",
    "topicId": "iprev-tech-security"
  }
];

export const BOOK_INDEX: BookIndexEntry[] = [
  {
    "id": "book-cf88",
    "subjectId": "direito",
    "chapterCount": 3
  },
  {
    "id": "book-8112",
    "subjectId": "direito",
    "chapterCount": 3
  },
  {
    "id": "book-1171",
    "subjectId": "cidadania",
    "chapterCount": 2
  },
  {
    "id": "book-8429",
    "subjectId": "cidadania",
    "chapterCount": 1
  },
  {
    "id": "book-14133",
    "subjectId": "orcamentaria_financeira",
    "chapterCount": 2
  },
  {
    "id": "book-lrf",
    "subjectId": "orcamentaria_financeira",
    "chapterCount": 0
  },
  {
    "id": "book-lc179",
    "subjectId": "orcamentaria_financeira",
    "chapterCount": 0
  },
  {
    "id": "book-lgpd",
    "subjectId": "tecnologia",
    "chapterCount": 0
  },
  {
    "id": "book-mto",
    "subjectId": "orcamentaria_financeira",
    "chapterCount": 0
  },
  {
    "id": "book-governanca",
    "subjectId": "gestao_publica",
    "chapterCount": 0
  },
  {
    "id": "book-enap",
    "subjectId": "gestao_pessoas",
    "chapterCount": 0
  },
  {
    "id": "book-redacao-manual",
    "subjectId": "redacao",
    "chapterCount": 2
  },
  {
    "id": "book-4320",
    "subjectId": "orcamentaria_financeira",
    "chapterCount": 3
  },
  {
    "id": "book-9784",
    "subjectId": "direito",
    "chapterCount": 2
  },
  {
    "id": "book-9373",
    "subjectId": "logistica_patrimonial",
    "chapterCount": 1
  },
  {
    "id": "book-8159",
    "subjectId": "logistica_patrimonial",
    "chapterCount": 2
  },
  {
    "id": "book-certbr",
    "subjectId": "tecnologia",
    "chapterCount": 2
  },
  {
    "id": "book-sql-pg",
    "subjectId": "tecnologia",
    "chapterCount": 2
  },
  {
    "id": "book-ia-enap",
    "subjectId": "tecnologia",
    "chapterCount": 2
  },
  {
    "id": "book-riscos-cgu",
    "subjectId": "seguranca_institucional",
    "chapterCount": 2
  },
  {
    "id": "book-financas-bcb",
    "subjectId": "rlm",
    "chapterCount": 2
  },
  {
    "id": "book-gramatica-abl",
    "subjectId": "portugues",
    "chapterCount": 2
  },
  {
    "id": "book-lei-6107-ma",
    "subjectId": "direito",
    "chapterCount": 2
  },
  {
    "id": "book-previdenciario-rpps",
    "subjectId": "previdenciario",
    "chapterCount": 2
  },
  {
    "id": "book-atlas-maranhao",
    "subjectId": "historia_geo_ma",
    "chapterCount": 2
  },
  {
    "id": "book-codigo-penal-cpc",
    "subjectId": "penal_processual",
    "chapterCount": 2
  },
  {
    "id": "book-conhecimentos-bancarios",
    "subjectId": "conhecimentos_bancarios",
    "chapterCount": 2
  },
  {
    "id": "book-ctb-transito",
    "subjectId": "legislacao_transito",
    "chapterCount": 1
  },
  {
    "id": "book-ibge-etica-sigilo",
    "subjectId": "ibge_tecnicos",
    "chapterCount": 2
  },
  {
    "id": "book-ibge-manual-apm",
    "subjectId": "geografia_geral",
    "chapterCount": 2
  },
  {
    "id": "book-controle-mcasp",
    "subjectId": "controle_externo",
    "chapterCount": 2
  },
  {
    "id": "book-iprev-fepa-ma",
    "subjectId": "previdenciario",
    "chapterCount": 2
  },
  {
    "id": "book-enem-manual-red",
    "subjectId": "redacao",
    "chapterCount": 1
  },
  {
    "id": "book-ita-poliedro-mat",
    "subjectId": "matematica_ita",
    "chapterCount": 1
  },
  {
    "id": "book-ita-o-que-cai",
    "subjectId": "fisica",
    "chapterCount": 0
  },
  {
    "id": "book-oab-estatuto",
    "subjectId": "oab_etica",
    "chapterCount": 0
  },
  {
    "id": "book-oab-clt-ctn",
    "subjectId": "oab_trabalho_trib",
    "chapterCount": 0
  },
  {
    "id": "book-oab-civil-cpc",
    "subjectId": "oab_privado",
    "chapterCount": 0
  }
];

export const VIDEO_INDEX: VideoIndexEntry[] = [
  {
    "id": "vid-pt-1",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-2",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-3",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-4",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-5",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-6",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-7",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-8",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-9",
    "subjectId": "portugues"
  },
  {
    "id": "vid-pt-10",
    "subjectId": "portugues"
  },
  {
    "id": "vid-rlm-1",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-2",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-3",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-4",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-5",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-6",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-7",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-8",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-9",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-10",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-11",
    "subjectId": "rlm"
  },
  {
    "id": "vid-rlm-12",
    "subjectId": "rlm"
  },
  {
    "id": "vid-tec-1",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-2",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-3",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-4",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-5",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-6",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-7",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-8",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-9",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-10",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-11",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-12",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-13",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-14",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-15",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-tec-16",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-cid-1",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-cid-2",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-cid-3",
    "subjectId": "direito",
    "topicId": "iprev-dir-improbity"
  },
  {
    "id": "vid-cid-4",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-cid-5",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-cid-6",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-cid-7",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-cid-8",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-cid-9",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-cid-10",
    "subjectId": "cidadania"
  },
  {
    "id": "vid-dir-1",
    "subjectId": "direito",
    "topicId": "iprev-dir-constitution"
  },
  {
    "id": "vid-dir-2",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-3",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-4",
    "subjectId": "direito",
    "topicId": "iprev-dir-administrative"
  },
  {
    "id": "vid-dir-5",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-6",
    "subjectId": "direito",
    "topicId": "iprev-dir-administrative"
  },
  {
    "id": "vid-dir-7",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-8",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-9",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-10",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-11",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-12",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-13",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-14",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-15",
    "subjectId": "direito"
  },
  {
    "id": "vid-dir-16",
    "subjectId": "direito"
  },
  {
    "id": "vid-gp-1",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-2",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-3",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-4",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-5",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-6",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-7",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-8",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-9",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gp-10",
    "subjectId": "gestao_publica"
  },
  {
    "id": "vid-gpe-1",
    "subjectId": "gestao_pessoas"
  },
  {
    "id": "vid-gpe-2",
    "subjectId": "gestao_pessoas"
  },
  {
    "id": "vid-gpe-3",
    "subjectId": "gestao_pessoas",
    "topicId": "iprev-gp-selection"
  },
  {
    "id": "vid-gpe-4",
    "subjectId": "gestao_pessoas"
  },
  {
    "id": "vid-gpe-5",
    "subjectId": "gestao_pessoas"
  },
  {
    "id": "vid-gpe-6",
    "subjectId": "gestao_pessoas"
  },
  {
    "id": "vid-gpe-7",
    "subjectId": "gestao_pessoas"
  },
  {
    "id": "vid-log-1",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-log-2",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-log-3",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-log-4",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-log-5",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-log-6",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-log-7",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-log-8",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-log-9",
    "subjectId": "logistica_patrimonial"
  },
  {
    "id": "vid-gof-1",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-afo-planning"
  },
  {
    "id": "vid-gof-2",
    "subjectId": "orcamentaria_financeira"
  },
  {
    "id": "vid-gof-3",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-dir-bidding"
  },
  {
    "id": "vid-gof-4",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-afo-controls"
  },
  {
    "id": "vid-gof-5",
    "subjectId": "orcamentaria_financeira"
  },
  {
    "id": "vid-gof-6",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-dir-bidding"
  },
  {
    "id": "vid-gof-7",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-dir-bidding"
  },
  {
    "id": "vid-gof-8",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-afo-execution"
  },
  {
    "id": "vid-gof-9",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-afo-execution"
  },
  {
    "id": "vid-gof-10",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-afo-execution"
  },
  {
    "id": "vid-seg-1",
    "subjectId": "seguranca_institucional"
  },
  {
    "id": "vid-seg-2",
    "subjectId": "seguranca_institucional"
  },
  {
    "id": "vid-seg-3",
    "subjectId": "seguranca_institucional"
  },
  {
    "id": "vid-seg-4",
    "subjectId": "seguranca_institucional"
  },
  {
    "id": "vid-seg-5",
    "subjectId": "seguranca_institucional"
  },
  {
    "id": "vid-seg-6",
    "subjectId": "seguranca_institucional"
  },
  {
    "id": "vid-red-1",
    "subjectId": "redacao"
  },
  {
    "id": "vid-red-2",
    "subjectId": "redacao"
  },
  {
    "id": "vid-red-3",
    "subjectId": "redacao"
  },
  {
    "id": "vid-red-4",
    "subjectId": "redacao"
  },
  {
    "id": "vid-red-5",
    "subjectId": "redacao"
  },
  {
    "id": "vid-red-6",
    "subjectId": "redacao"
  },
  {
    "id": "vid-prev-1",
    "subjectId": "previdenciario",
    "topicId": "iprev-prev-regimes"
  },
  {
    "id": "vid-prev-2",
    "subjectId": "previdenciario"
  },
  {
    "id": "vid-prev-3",
    "subjectId": "previdenciario",
    "topicId": "iprev-prev-regimes"
  },
  {
    "id": "vid-prev-4",
    "subjectId": "previdenciario"
  },
  {
    "id": "vid-prev-5",
    "subjectId": "previdenciario",
    "topicId": "iprev-prev-financing"
  },
  {
    "id": "vid-ma-1",
    "subjectId": "historia_geo_ma"
  },
  {
    "id": "vid-ma-2",
    "subjectId": "historia_geo_ma"
  },
  {
    "id": "vid-ma-3",
    "subjectId": "historia_geo_ma"
  },
  {
    "id": "vid-ma-4",
    "subjectId": "historia_geo_ma"
  },
  {
    "id": "vid-cb-1",
    "subjectId": "conhecimentos_bancarios"
  },
  {
    "id": "vid-cb-2",
    "subjectId": "conhecimentos_bancarios"
  },
  {
    "id": "vid-cb-3",
    "subjectId": "conhecimentos_bancarios"
  },
  {
    "id": "vid-cb-4",
    "subjectId": "conhecimentos_bancarios"
  },
  {
    "id": "vid-pcp-1",
    "subjectId": "penal_processual"
  },
  {
    "id": "vid-pcp-2",
    "subjectId": "penal_processual"
  },
  {
    "id": "vid-pcp-3",
    "subjectId": "penal_processual"
  },
  {
    "id": "vid-pcp-4",
    "subjectId": "penal_processual"
  },
  {
    "id": "vid-pcp-5",
    "subjectId": "penal_processual"
  },
  {
    "id": "vid-pcp-6",
    "subjectId": "penal_processual"
  },
  {
    "id": "vid-ce-1",
    "subjectId": "controle_externo"
  },
  {
    "id": "vid-ce-2",
    "subjectId": "controle_externo"
  },
  {
    "id": "vid-ce-3",
    "subjectId": "controle_externo"
  },
  {
    "id": "vid-ibge-1",
    "subjectId": "ibge_tecnicos"
  },
  {
    "id": "vid-ibge-2",
    "subjectId": "ibge_tecnicos"
  },
  {
    "id": "vid-ibge-3",
    "subjectId": "ibge_tecnicos"
  },
  {
    "id": "vid-ibge-4",
    "subjectId": "ibge_tecnicos"
  },
  {
    "id": "vid-ibge-5",
    "subjectId": "ibge_tecnicos"
  },
  {
    "id": "vid-ibge-6",
    "subjectId": "ibge_tecnicos"
  },
  {
    "id": "vid-ibge-7",
    "subjectId": "geografia_geral"
  },
  {
    "id": "vid-ibge-8",
    "subjectId": "geografia_geral"
  },
  {
    "id": "vid-tr-1",
    "subjectId": "legislacao_transito"
  },
  {
    "id": "vid-tr-2",
    "subjectId": "legislacao_transito"
  },
  {
    "id": "vid-tr-3",
    "subjectId": "legislacao_transito"
  },
  {
    "id": "vid-tr-4",
    "subjectId": "legislacao_transito"
  },
  {
    "id": "vid-ibge-ct01-hml0",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-01"
  },
  {
    "id": "vid-ibge-ct02-py9f",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-02"
  },
  {
    "id": "vid-ibge-ct02-cw6h",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-02"
  },
  {
    "id": "vid-ibge-ct03-gp44",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-03"
  },
  {
    "id": "vid-ibge-ct04-kdd2",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-04"
  },
  {
    "id": "vid-ibge-ct05-btas",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-05"
  },
  {
    "id": "vid-ibge-ct06-h9u1",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-06"
  },
  {
    "id": "vid-ibge-ct07-phs6",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-07"
  },
  {
    "id": "vid-ibge-ct08-1k3o",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-08"
  },
  {
    "id": "vid-ibge-ct09-rq2q",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-09",
    "alsoTopicIds": [
      "ibge-rec-ct-10"
    ]
  },
  {
    "id": "vid-ibge-ct11-efy2",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-11",
    "alsoTopicIds": [
      "ibge-rec-ct-17"
    ]
  },
  {
    "id": "vid-ibge-ct12-2r0b",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-12"
  },
  {
    "id": "vid-ibge-ct13-mhzk",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-13"
  },
  {
    "id": "vid-ibge-ct14-5k62",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-14",
    "alsoTopicIds": [
      "ibge-rec-ct-16"
    ]
  },
  {
    "id": "vid-ibge-mat01-3uwd",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-01"
  },
  {
    "id": "vid-ibge-mat02-ph20",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-02"
  },
  {
    "id": "vid-ibge-mat03-feee",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-03"
  },
  {
    "id": "vid-ibge-mat04-brss",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-04"
  },
  {
    "id": "vid-ibge-mat05-d_de",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-05"
  },
  {
    "id": "vid-ibge-mat06-alli",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-06"
  },
  {
    "id": "vid-ibge-mat07-gtqx",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-07"
  },
  {
    "id": "vid-ibge-mat08-tlkq",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-08"
  },
  {
    "id": "vid-ibge-mat09-dhr5",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-09"
  },
  {
    "id": "vid-ibge-mat10-fiw_",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-10"
  },
  {
    "id": "vid-ibge-mat11-rglc",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-11"
  },
  {
    "id": "vid-ibge-mat12-xs2b",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-12"
  },
  {
    "id": "vid-ibge-mat13-hvmk",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-13"
  },
  {
    "id": "vid-ibge-mat14--zfh",
    "subjectId": "rlm",
    "topicId": "ibge-rec-mat-14"
  },
  {
    "id": "vid-ibge-lp01-q6jx",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-01"
  },
  {
    "id": "vid-ibge-lp02-ehqt",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-02"
  },
  {
    "id": "vid-ibge-lp03-g8st",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-03"
  },
  {
    "id": "vid-ibge-lp04-f1vc",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-04"
  },
  {
    "id": "vid-ibge-lp05-cqol",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-05"
  },
  {
    "id": "vid-ibge-lp06-xygz",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-06"
  },
  {
    "id": "vid-ibge-lp07-ltrz",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-07"
  },
  {
    "id": "vid-ibge-lp08-jdqh",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-08"
  },
  {
    "id": "vid-ibge-lp08-wwk4",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-08"
  },
  {
    "id": "vid-ibge-lp09-1iro",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-09"
  },
  {
    "id": "vid-ibge-lp10-_g8y",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-10"
  },
  {
    "id": "vid-ibge-lp10-xdty",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-10"
  },
  {
    "id": "vid-ibge-lp11-3fyn",
    "subjectId": "portugues",
    "topicId": "ibge-rec-pt-11"
  },
  {
    "id": "vid-bcb-pt-1-q27d",
    "subjectId": "portugues",
    "topicId": "pt-1"
  },
  {
    "id": "vid-bcb-pt-2-_t1q",
    "subjectId": "portugues",
    "topicId": "pt-2"
  },
  {
    "id": "vid-bcb-pt-3-clvh",
    "subjectId": "portugues",
    "topicId": "pt-3",
    "alsoTopicIds": [
      "pt-5"
    ]
  },
  {
    "id": "vid-bcb-pt-3-tjj1",
    "subjectId": "portugues",
    "topicId": "pt-3"
  },
  {
    "id": "vid-bcb-pt-5-spyi",
    "subjectId": "portugues",
    "topicId": "pt-5"
  },
  {
    "id": "vid-bcb-pt-4-bczg",
    "subjectId": "portugues",
    "topicId": "pt-4"
  },
  {
    "id": "vid-bcb-rlm-1-j7t3",
    "subjectId": "rlm",
    "topicId": "rlm-1"
  },
  {
    "id": "vid-bcb-rlm-2-m83j",
    "subjectId": "rlm",
    "topicId": "rlm-2",
    "alsoTopicIds": [
      "rlm-1"
    ]
  },
  {
    "id": "vid-bcb-rlm-4-qbpt",
    "subjectId": "rlm",
    "topicId": "rlm-4",
    "alsoTopicIds": [
      "rlm-5"
    ]
  },
  {
    "id": "vid-bcb-tec-2-e0g9",
    "subjectId": "tecnologia",
    "topicId": "tec-2",
    "alsoTopicIds": [
      "tec-1"
    ]
  },
  {
    "id": "vid-bcb-tec-5-5xne",
    "subjectId": "tecnologia",
    "topicId": "tec-5"
  },
  {
    "id": "vid-bcb-cid-1-pjnc",
    "subjectId": "cidadania",
    "topicId": "cid-1",
    "alsoTopicIds": [
      "cid-2"
    ]
  },
  {
    "id": "vid-bcb-gp-2-t_-t",
    "subjectId": "gestao_publica",
    "topicId": "gp-2"
  },
  {
    "id": "vid-bcb-gp-4-zquc",
    "subjectId": "gestao_publica",
    "topicId": "gp-4"
  },
  {
    "id": "vid-bcb-gp-4-wbmo",
    "subjectId": "gestao_publica",
    "topicId": "gp-4"
  },
  {
    "id": "vid-bcb-gpe-2-r1xq",
    "subjectId": "gestao_pessoas",
    "topicId": "gpe-2"
  },
  {
    "id": "vid-bcb-gof-2-6kw3",
    "subjectId": "orcamentaria_financeira",
    "topicId": "gof-2"
  },
  {
    "id": "vid-bcb-gof-5-iv4j",
    "subjectId": "orcamentaria_financeira",
    "topicId": "gof-5",
    "alsoTopicIds": [
      "gof-4"
    ]
  },
  {
    "id": "vid-iprev-iprev-pt-base-01-d_3s",
    "subjectId": "portugues",
    "topicId": "iprev-pt-base-01"
  },
  {
    "id": "vid-iprev-iprev-pt-base-02-g-mv",
    "subjectId": "portugues",
    "topicId": "iprev-pt-base-02"
  },
  {
    "id": "vid-iprev-iprev-pt-base-03-y1zd",
    "subjectId": "portugues",
    "topicId": "iprev-pt-base-03"
  },
  {
    "id": "vid-iprev-iprev-pt-base-04-yvt0",
    "subjectId": "portugues",
    "topicId": "iprev-pt-base-04",
    "alsoTopicIds": [
      "iprev-pt-correction"
    ]
  },
  {
    "id": "vid-iprev-iprev-pt-base-05-qgr5",
    "subjectId": "portugues",
    "topicId": "iprev-pt-base-05",
    "alsoTopicIds": [
      "iprev-pt-base-06"
    ]
  },
  {
    "id": "vid-iprev-iprev-pt-denotative-yyqw",
    "subjectId": "portugues",
    "topicId": "iprev-pt-denotative"
  },
  {
    "id": "vid-iprev-iprev-pt-speech-z8v3",
    "subjectId": "portugues",
    "topicId": "iprev-pt-speech"
  },
  {
    "id": "vid-iprev-iprev-pt-intertext-bvjq",
    "subjectId": "portugues",
    "topicId": "iprev-pt-intertext"
  },
  {
    "id": "vid-iprev-iprev-pt-figures-eiz3",
    "subjectId": "portugues",
    "topicId": "iprev-pt-figures",
    "alsoTopicIds": [
      "iprev-pt-base-04"
    ]
  },
  {
    "id": "vid-iprev-iprev-pt-word-formation-gmz5",
    "subjectId": "portugues",
    "topicId": "iprev-pt-word-formation"
  },
  {
    "id": "vid-iprev-iprev-pt-flexion-0ir5",
    "subjectId": "portugues",
    "topicId": "iprev-pt-flexion"
  },
  {
    "id": "vid-iprev-iprev-pt-tense-6jmc",
    "subjectId": "portugues",
    "topicId": "iprev-pt-tense"
  },
  {
    "id": "vid-iprev-iprev-pt-connectives-1qrc",
    "subjectId": "portugues",
    "topicId": "iprev-pt-connectives"
  },
  {
    "id": "vid-iprev-iprev-pt-official-writing-ysbi",
    "subjectId": "portugues",
    "topicId": "iprev-pt-official-writing"
  },
  {
    "id": "vid-iprev-iprev-rlm-logic-n9ik",
    "subjectId": "rlm",
    "topicId": "iprev-rlm-logic",
    "alsoTopicIds": [
      "iprev-rlm-concepts"
    ]
  },
  {
    "id": "vid-iprev-iprev-rlm-weighted-average-knpl",
    "subjectId": "rlm",
    "topicId": "iprev-rlm-weighted-average"
  },
  {
    "id": "vid-iprev-iprev-rlm-dispersion-dun0",
    "subjectId": "rlm",
    "topicId": "iprev-rlm-dispersion"
  },
  {
    "id": "vid-iprev-iprev-rlm-graphs-xb1o",
    "subjectId": "rlm",
    "topicId": "iprev-rlm-graphs",
    "alsoTopicIds": [
      "iprev-rlm-base-13"
    ]
  },
  {
    "id": "vid-iprev-iprev-ma-colonial-lhm8",
    "subjectId": "historia_geo_ma",
    "topicId": "iprev-ma-colonial",
    "alsoTopicIds": [
      "iprev-ma-base-ma-1"
    ]
  },
  {
    "id": "vid-iprev-iprev-ma-balaiada-fndt",
    "subjectId": "historia_geo_ma",
    "topicId": "iprev-ma-balaiada",
    "alsoTopicIds": [
      "iprev-ma-base-ma-2"
    ]
  },
  {
    "id": "vid-iprev-iprev-ma-territory-f4f9",
    "subjectId": "historia_geo_ma",
    "topicId": "iprev-ma-territory",
    "alsoTopicIds": [
      "iprev-ma-population"
    ]
  },
  {
    "id": "vid-iprev-iprev-ma-culture-nkd0",
    "subjectId": "historia_geo_ma",
    "topicId": "iprev-ma-culture",
    "alsoTopicIds": [
      "iprev-ma-nature"
    ]
  },
  {
    "id": "vid-iprev-iprev-ma-peoples-pygk",
    "subjectId": "historia_geo_ma",
    "topicId": "iprev-ma-peoples",
    "alsoTopicIds": [
      "iprev-ma-environment"
    ]
  },
  {
    "id": "vid-iprev-iprev-ma-republic-cy2r",
    "subjectId": "historia_geo_ma",
    "topicId": "iprev-ma-republic",
    "alsoTopicIds": [
      "iprev-ma-base-ma-2"
    ]
  },
  {
    "id": "vid-iprev-iprev-ma-slavery-kmgo",
    "subjectId": "historia_geo_ma",
    "topicId": "iprev-ma-slavery",
    "alsoTopicIds": [
      "iprev-ma-independence"
    ]
  },
  {
    "id": "vid-iprev-iprev-tech-hardware-5i0h",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-hardware",
    "alsoTopicIds": [
      "iprev-tech-devices",
      "iprev-tech-utilities",
      "iprev-tech-files"
    ]
  },
  {
    "id": "vid-iprev-iprev-tech-windows-pv-r",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-windows",
    "alsoTopicIds": [
      "iprev-tech-files"
    ]
  },
  {
    "id": "vid-iprev-iprev-tech-utilities-qb4s",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-utilities"
  },
  {
    "id": "vid-iprev-iprev-tech-office-fovg",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-office"
  },
  {
    "id": "vid-iprev-iprev-tech-office-e8xc",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-office"
  },
  {
    "id": "vid-iprev-iprev-tech-email-drvu",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-email"
  },
  {
    "id": "vid-iprev-iprev-tech-meetings-omaj",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-meetings"
  },
  {
    "id": "vid-iprev-iprev-tech-network-6fnx",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-network",
    "alsoTopicIds": [
      "iprev-tech-browsers"
    ]
  },
  {
    "id": "vid-iprev-iprev-tech-cloud-rsuj",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-cloud",
    "alsoTopicIds": [
      "iprev-tech-workspace"
    ]
  },
  {
    "id": "vid-iprev-iprev-tech-ai-n0ws",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-ai"
  },
  {
    "id": "vid-iprev-iprev-tech-digital-government-p_q6",
    "subjectId": "tecnologia",
    "topicId": "iprev-tech-digital-government"
  },
  {
    "id": "vid-iprev-iprev-dir-process-s8m6",
    "subjectId": "direito",
    "topicId": "iprev-dir-process"
  },
  {
    "id": "vid-iprev-iprev-prev-financing-mmcm",
    "subjectId": "previdenciario",
    "topicId": "iprev-prev-financing",
    "alsoTopicIds": [
      "iprev-prev-regimes"
    ]
  },
  {
    "id": "vid-iprev-iprev-fin-financial-xpcx",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-fin-financial"
  },
  {
    "id": "vid-iprev-iprev-fin-statements-aag9",
    "subjectId": "orcamentaria_financeira",
    "topicId": "iprev-fin-statements",
    "alsoTopicIds": [
      "iprev-fin-assets"
    ]
  },
  {
    "id": "vid-iprev-iprev-gp-selection-vgzn",
    "subjectId": "gestao_pessoas",
    "topicId": "iprev-gp-selection"
  },
  {
    "id": "vid-iprev-iprev-gp-motivation-ryco",
    "subjectId": "gestao_pessoas",
    "topicId": "iprev-gp-motivation"
  },
  {
    "id": "vid-iprev-iprev-gp-work-ccsn",
    "subjectId": "gestao_pessoas",
    "topicId": "iprev-gp-work",
    "alsoTopicIds": [
      "iprev-gp-ethics"
    ]
  }
];

export const FOCUSED_VIDEO_INDEX: VideoIndexEntry[] = [
  {
    "id": "vid-ibge-agro-2027-01",
    "subjectId": "ibge_tecnicos"
  },
  {
    "id": "vid-ibge-agro-2027-02",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-01"
  },
  {
    "id": "vid-ibge-agro-2027-03",
    "subjectId": "ibge_tecnicos",
    "topicId": "ibge-rec-ct-17"
  },
  {
    "id": "vid-bcb-2026-01",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-bcb-2026-02",
    "subjectId": "tecnologia"
  },
  {
    "id": "vid-iprev-fcc-01",
    "subjectId": "previdenciario"
  }
];
