// Gerado automaticamente a partir do Google Drive verificado, LISTA_CURSOS_GDC.xlsx e Cronograma ENEM (36 Unidades).
import { SubjectId } from '../types';

export type DriveTrack = 'concursos' | 'enem' | 'ita' | 'oab_direito';

export interface DriveCatalogItem {
  id: string;
  driveId: string;
  kind: 'pdf' | 'folder' | 'markdown';
  track: DriveTrack;
  subjectId: SubjectId;
  title: string;
  collection: string;
  sizeLabel: string;
  studySummary: string;
}

export interface SharedDriveSublink {
  label: string;
  url: string;
}

export interface SharedDriveHub {
  id: string;
  name: string;
  highlight: string;
  url: string;
  sublinks: SharedDriveSublink[];
}

export interface GdcCourseItem {
  id: string;
  title: string;
  driveId: string;
  driveName: string;
  driveUrl: string;
  track: DriveTrack;
  subjectId: SubjectId;
  category: 'Concurso' | 'Vestibular' | 'Direito';
  year: number;
}

export interface EnemUnitItem {
  id: string;
  subjectLabel: string;
  topic: string;
  tag: string;
  subjectId: SubjectId;
}

export interface EnemUnit {
  unit: number;
  title: string;
  items: EnemUnitItem[];
}

export const PERSONAL_DRIVE_ITEMS: DriveCatalogItem[] = [
  {
    "id": "drv-indice",
    "driveId": "1jmPGAdtqQsXwDTcHdzHxEna_W8hvMV1M",
    "kind": "markdown",
    "track": "concursos",
    "subjectId": "portugues",
    "title": "Índice Geral da Biblioteca ESTUDOS",
    "collection": "ESTUDOS/",
    "sizeLabel": "Guia MD",
    "studySummary": "Mapa mestre de todas as pastas, apostilas, livros e simulados do seu Google Drive."
  },
  {
    "id": "drv-vault-root",
    "driveId": "1QmJURYaoH0oe7YNAZQBEyGb4064WVewf",
    "kind": "folder",
    "track": "concursos",
    "subjectId": "portugues",
    "title": "Pasta Raiz — ESTUDOS/",
    "collection": "Meu Drive",
    "sizeLabel": "Pasta",
    "studySummary": "Diretório central contendo Português, Matemática, Física, Química, Biologia, Redação e Provas."
  },
  {
    "id": "drv-pt-fgv100",
    "driveId": "14GS69bw-NSG35lcx4mLw5QQ4k0pD40ew",
    "kind": "pdf",
    "track": "concursos",
    "subjectId": "portugues",
    "title": "Ebook: 100 Questões Mais Difíceis da FGV — Português",
    "collection": "ESTUDOS/PORTUGUÊS",
    "sizeLabel": "PDF",
    "studySummary": "Compilado de questões de alto nível da FGV sobre interpretação, reescrita, crase e coesão textual."
  },
  {
    "id": "drv-pt-pestana",
    "driveId": "1IbFy-0BgNnWk8imnTdu7Y3N6Rh9xWg5n",
    "kind": "pdf",
    "track": "concursos",
    "subjectId": "portugues",
    "title": "A Gramática para Concursos — Fernando Pestana",
    "collection": "Books/",
    "sizeLabel": "PDF",
    "studySummary": "Referência completa de morfologia, sintaxe, concordância, regência, crase e colocação pronominal."
  },
  {
    "id": "drv-pt-gram",
    "driveId": "1m9loP6gSbwdfs_6K5Y1bpxzXe7_lH0kr",
    "kind": "pdf",
    "track": "concursos",
    "subjectId": "portugues",
    "title": "Gramática da Língua Portuguesa (Acervo Drive)",
    "collection": "ESTUDOS/PORTUGUÊS",
    "sizeLabel": "PDF",
    "studySummary": "Material completo de teoria gramatical para revisão estruturada de concursos e vestibulares."
  },
  {
    "id": "drv-red-conc",
    "driveId": "1wtuYf7yBaEN_Df5bAmWAZEqSV2e9_pQh",
    "kind": "pdf",
    "track": "concursos",
    "subjectId": "portugues",
    "title": "Redação para Concursos (Discursiva)",
    "collection": "ESTUDOS/REDAÇÃO",
    "sizeLabel": "PDF",
    "studySummary": "Técnicas de redação dissertativo-argumentativa, estrutura de parágrafos e coesão para bancas públicas."
  },
  {
    "id": "drv-ma-histgeo",
    "driveId": "1-jQMtWgdbGqkORl5OGzWgCefEr-cFiTL",
    "kind": "folder",
    "track": "concursos",
    "subjectId": "humanas_filosofia",
    "title": "Apostilas História & Geografia do Maranhão (Aulas 01–12)",
    "collection": "Maranhão",
    "sizeLabel": "Pasta",
    "studySummary": "Série completa sobre formação histórica, política, econômica e geográfica do estado do Maranhão."
  },
  {
    "id": "drv-ma-cbm",
    "driveId": "1AaQ5b7pYNaRW46pjK28a1_kHmWe4DzuK",
    "kind": "pdf",
    "track": "concursos",
    "subjectId": "direito",
    "title": "Prova FGV — CBM-MA (2012)",
    "collection": "PROVAS E SIMULADOS",
    "sizeLabel": "PDF",
    "studySummary": "Caderno de prova anterior da banca FGV aplicada no Maranhão para diagnóstico de estilo."
  },
  {
    "id": "drv-ma-ifma",
    "driveId": "1QlWz4jHVjsoXR58AfataVwcIHLOK52hF",
    "kind": "pdf",
    "track": "concursos",
    "subjectId": "portugues",
    "title": "Seletivo IFMA — Caderno de Prova",
    "collection": "PROVAS E SIMULADOS",
    "sizeLabel": "PDF",
    "studySummary": "Prova regional do Instituto Federal do Maranhão com foco em Português e Matemática."
  },
  {
    "id": "drv-ma-200mat",
    "driveId": "1V1z-lG0EzlzCCOzM4lTjaIhfVSyLTspK",
    "kind": "pdf",
    "track": "concursos",
    "subjectId": "rlm",
    "title": "200 Questões de Matemática (Apostila)",
    "collection": "- Apostilas",
    "sizeLabel": "PDF",
    "studySummary": "Lista intensiva de 200 exercícios práticos para ganhar velocidade em cálculo e álgebra."
  },
  {
    "id": "drv-ma-uema-dir",
    "driveId": "1c-NldqfdB51x3FymXJLSgy7TL8_oRQhi",
    "kind": "folder",
    "track": "oab_direito",
    "subjectId": "direito",
    "title": "Direito — Pasta UEMA (Disciplinas Jurídicas)",
    "collection": "Maranhão / Direito",
    "sizeLabel": "Pasta",
    "studySummary": "Materiais de graduação em Direito e apoio para base doutrinária e concursos jurídicos."
  },
  {
    "id": "drv-ma-uema-provas",
    "driveId": "10m0TiHC2Xi7ELByG0kcYQxF-9hXKYi0H",
    "kind": "folder",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "title": "Provas UEMA — PAES 2009 a 2023",
    "collection": "Maranhão / UEMA",
    "sizeLabel": "Pasta",
    "studySummary": "Acervo histórico completo das provas PAES da Universidade Estadual do Maranhão."
  },
  {
    "id": "drv-uema-310",
    "driveId": "1do6_MEQa5wcTPAzyC-mS0pwE52avkxdj",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "title": "310 Questões UEMA / PAES",
    "collection": "Books/",
    "sizeLabel": "PDF",
    "studySummary": "Banco compilado com 310 questões comentadas no formato clássico do PAES/UEMA."
  },
  {
    "id": "drv-bobbio",
    "driveId": "1EI_wJbCg0VAyzhtsr0sbWg2dd3kah1ke",
    "kind": "pdf",
    "track": "oab_direito",
    "subjectId": "direito",
    "title": "Norberto Bobbio — A Era dos Direitos",
    "collection": "Books/",
    "sizeLabel": "PDF",
    "studySummary": "Obra clássica de filosofia jurídica e direitos humanos essencial para Constitucional, Ética e Redação."
  },
  {
    "id": "drv-enem-crono",
    "driveId": "1LmsFJHT62aG_am1DXjW_sYMyrw516lEv",
    "kind": "markdown",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "title": "Cronograma Completo — ENEM (36 Unidades)",
    "collection": "ESTUDOS/",
    "sizeLabel": "Guia MD",
    "studySummary": "Todas as 36 unidades do seu cronograma do Drive já estão integradas e marcáveis na subaba Cronograma ENEM."
  },
  {
    "id": "drv-enem-geral",
    "driveId": "1roF6ql_An0Wo6mdUQG2zHWa5rMY4ADc8",
    "kind": "folder",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "title": "Pasta: ENEM, IMPA Tech & Gerais",
    "collection": "Meu Drive",
    "sizeLabel": "Pasta",
    "studySummary": "Repositório organizado de materiais preparatórios para ENEM e programas olímpicos/IMPA Tech."
  },
  {
    "id": "drv-enem-gdc-q",
    "driveId": "1BhaPQkEGlda7Z8kqCCdOKAYNKPYwv6wA",
    "kind": "folder",
    "track": "enem",
    "subjectId": "rlm",
    "title": "ENEM — Material Completo de Questões (Gigant Rifle)",
    "collection": "GDC 2026.1 / 3.5",
    "sizeLabel": "Pasta",
    "studySummary": "Acervo de listas e cadernos de questões do ENEM dentro do Drive Compartilhado Gigant Rifle 2026.1."
  },
  {
    "id": "drv-enem-pt1",
    "driveId": "10JVn3Vtb9rIO0inMsk47BvG5L_ttQHRp",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "portugues",
    "title": "Apostila Português ENEM — Vol. 1",
    "collection": "ESTUDOS/PORTUGUÊS",
    "sizeLabel": "PDF",
    "studySummary": "Gêneros textuais, leitura estratégica, interpretação e competências de Linguagens no ENEM."
  },
  {
    "id": "drv-enem-pt2",
    "driveId": "1vjFU6JNg3XmUX3lLg97K1SJjLPv4V5DZ",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "portugues",
    "title": "Apostila Português ENEM — Vol. 2",
    "collection": "ESTUDOS/PORTUGUÊS",
    "sizeLabel": "PDF",
    "studySummary": "Morfossintaxe aplicada, literatura brasileira, figuras de linguagem e análise de charges."
  },
  {
    "id": "drv-enem-ifmg",
    "driveId": "1NsOr0b4pgx1-ErfCPItz8XxppuJKHZz-",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "portugues",
    "title": "E-book MaisIFMG Pré-ENEM — Linguagens",
    "collection": "ESTUDOS/PORTUGUÊS",
    "sizeLabel": "PDF",
    "studySummary": "Resumo direto de interpretação textual, literatura, artes e língua estrangeira."
  },
  {
    "id": "drv-enem-mat-mar",
    "driveId": "1vMna3vlL0hPbsh_jFqs379iwrsl00Va6",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "rlm",
    "title": "Caderno Marista ENEM — Matemática",
    "collection": "ESTUDOS/MATEMÁTICA",
    "sizeLabel": "PDF",
    "studySummary": "Questões graduadas de razão, proporção, funções, estatística e geometria plana/espacial."
  },
  {
    "id": "drv-enem-bio1",
    "driveId": "1q_Jpirm-lHsyMLS1d9-jmaWIG1b5b9HF",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "biologia",
    "title": "Apostila de Biologia — Parte 1",
    "collection": "ESTUDOS/BIOLOGIA",
    "sizeLabel": "PDF",
    "studySummary": "Citologia, bioquímica celular, metabolismo energético e fisiologia básica."
  },
  {
    "id": "drv-enem-bio2",
    "driveId": "1Ptfi7RgwzE8AeC9AmnEmAlLWMxqW7htr",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "biologia",
    "title": "Apostila de Biologia — Parte 2",
    "collection": "ESTUDOS/BIOLOGIA",
    "sizeLabel": "PDF",
    "studySummary": "Genética mendeliana, heredogramas, evolução biológica e biotecnologia."
  },
  {
    "id": "drv-enem-bio3",
    "driveId": "1DyscX8AsD2Se1_dkzAImW0ZvZFZFJaAd",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "biologia",
    "title": "Apostila de Biologia — Parte 3",
    "collection": "ESTUDOS/BIOLOGIA",
    "sizeLabel": "PDF",
    "studySummary": "Ecologia, ciclos biogeoquímicos, impactos ambientais e botânica/zoologia."
  },
  {
    "id": "drv-enem-red-man",
    "driveId": "1GiRd6j4CHHFolDyUGljSlZ_99cJ2BZcI",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "portugues",
    "title": "Manual de Redação do ENEM — Revisão Final",
    "collection": "ESTUDOS/REDAÇÃO",
    "sizeLabel": "PDF",
    "studySummary": "As 5 competências da matriz INEP, projeto de texto e proposta de intervenção nota 1000."
  },
  {
    "id": "drv-enem-red-c4",
    "driveId": "1IXELuFRdB8DQ1qHcDuhn4Uw4tPdWoYyd",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "portugues",
    "title": "Cartilha de Redação ENEM 4.0",
    "collection": "ESTUDOS/REDAÇÃO",
    "sizeLabel": "PDF",
    "studySummary": "Exemplos comentados de repertórios socioculturais e redações de alto desempenho."
  },
  {
    "id": "drv-enem-red-c5",
    "driveId": "1z6gvfOhpW9lN-ACvCK3s89L4DejdfLW2",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "portugues",
    "title": "Cartilha de Redação ENEM 5.0",
    "collection": "ESTUDOS/REDAÇÃO",
    "sizeLabel": "PDF",
    "studySummary": "Atualização com modelos de introdução, desenvolvimento por causa-consequência e conclusão."
  },
  {
    "id": "drv-enem-red-cad",
    "driveId": "1Rkz53-VwkxV06yPX9vs8fud-gqKl_I8i",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "portugues",
    "title": "Caderno de Redação (Prática guiada)",
    "collection": "ESTUDOS/REDAÇÃO",
    "sizeLabel": "PDF",
    "studySummary": "Folhas e propostas estruturadas para treino semanal de dissertação argumentativa."
  },
  {
    "id": "drv-enem-poliedro",
    "driveId": "1zuQpueiffbmF_p87aX1kC6SZiOJjtz1C",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "title": "Coletânea ENEM Poliedro",
    "collection": "ESTUDOS/PROVAS",
    "sizeLabel": "PDF",
    "studySummary": "Caderno de provas e questões selecionadas no padrão TRI do Sistema Poliedro."
  },
  {
    "id": "drv-enem-dicas",
    "driveId": "1WVrdRf5N2WpFZ4Sb_wDaSEvV-SBBjfwj",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "portugues",
    "title": "Guia: Como se Dar Muito Bem no ENEM",
    "collection": "ESTUDOS/PROVAS",
    "sizeLabel": "PDF",
    "studySummary": "Estratégias de gestão de tempo, coerência pedagógica TRI e revisão nos meses finais."
  },
  {
    "id": "drv-enem-sim2d",
    "driveId": "1ZJc0Uk-aLy2TnOCY1XHsQVBHrhqIsB7M",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "fisica",
    "title": "Simulado ENEM 2º Dia — Com Resolução (29/09/2024)",
    "collection": "PROVAS E SIMULADOS",
    "sizeLabel": "PDF",
    "studySummary": "Caderno de Natureza e Matemática com gabarito comentado e resoluções passo a passo."
  },
  {
    "id": "drv-qui-ilust",
    "driveId": "1q_po18pLQeAJ_uOW8C3_Kvnqo7KPx_Js",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "quimica",
    "title": "Química Ilustrada — Átomo e Tabela",
    "collection": "ESTUDOS/QUÍMICA",
    "sizeLabel": "PDF",
    "studySummary": "Material visual sobre modelos atômicos, distribuição eletrônica e propriedades periódicas."
  },
  {
    "id": "drv-qui-esteq",
    "driveId": "13JIAQMMMjIxtXwqAeF3SWXIpxmPm2S2x",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "quimica",
    "title": "Apostila de Estequiometria",
    "collection": "ESTUDOS/QUÍMICA",
    "sizeLabel": "PDF",
    "studySummary": "Mol, massa molar, rendimento, pureza e reagente limitante com exercícios resolvidos."
  },
  {
    "id": "drv-qui-solucoes",
    "driveId": "1ccPfEVpW4yZzP15VEBerCQjx_aagz7k9",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "quimica",
    "title": "Apostila de Soluções",
    "collection": "ESTUDOS/QUÍMICA",
    "sizeLabel": "PDF",
    "studySummary": "Concentração comum, molaridade, diluição, mistura de soluções e titulação."
  },
  {
    "id": "drv-qui-termo",
    "driveId": "1zz5plqlQafWLkuuZbzrOARYY4DvHR5Xm",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "quimica",
    "title": "Apostila de Termoquímica",
    "collection": "ESTUDOS/QUÍMICA",
    "sizeLabel": "PDF",
    "studySummary": "Entalpia, reações endo/exotérmicas, Lei de Hess e energia de ligação."
  },
  {
    "id": "drv-qui-radio",
    "driveId": "1LxUHYyd0X8a8Ow98y99zqmWq5S7efpih",
    "kind": "pdf",
    "track": "enem",
    "subjectId": "quimica",
    "title": "Apostila de Radioatividade",
    "collection": "ESTUDOS/QUÍMICA",
    "sizeLabel": "PDF",
    "studySummary": "Emissões alfa, beta e gama, cinética de meia-vida, fissão e fusão nuclear."
  },
  {
    "id": "drv-ita-root",
    "driveId": "1vwqL30GJ1AtlLdEw15BjKFv-Rv3GN1LW",
    "kind": "folder",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Pasta: Estudos — ITA, IME & ENEM",
    "collection": "Meu Drive",
    "sizeLabel": "Pasta",
    "studySummary": "Hub central com planos, apostilas aprofundadas e coletâneas de exatas."
  },
  {
    "id": "drv-ita-plano",
    "driveId": "12I81P63WaMUosY2CO1Gc11qtFAIrU9Cd",
    "kind": "folder",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Pasta: PLANO ITA",
    "collection": "Meu Drive",
    "sizeLabel": "Pasta",
    "studySummary": "Cronograma estratégico e direcionamentos de estudo para o vestibular do ITA."
  },
  {
    "id": "drv-ita-ebook",
    "driveId": "1XzUQaPnyJWmRKQyPZAqKhXbkoFBeYZPn",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Ebook — O que Mais Cai no ITA",
    "collection": "Books/",
    "sizeLabel": "PDF",
    "studySummary": "Análise estatística de incidência dos temas de Matemática, Física e Química no ITA."
  },
  {
    "id": "drv-ita-eleva",
    "driveId": "19iHz5CyRQB3TfbqhfmrVgWNzm0OD6KBf",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Apostila Eleva IME/ITA",
    "collection": "Books/",
    "sizeLabel": "PDF",
    "studySummary": "Material aprofundado com exercícios nível olímpico/militar para treino de alto rendimento."
  },
  {
    "id": "drv-ita-calc",
    "driveId": "1EeRbDikqrpk2CDN-2EHWFC5GOkmHK5Rw",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Lições de Cálculo — Guisoli",
    "collection": "Books/",
    "sizeLabel": "PDF",
    "studySummary": "Limites, derivadas e integrais voltados à física avançada e vestibulares IME/ITA."
  },
  {
    "id": "drv-ita-boldrini",
    "driveId": "1ljeOtwaJjHRHpmWMSBRASkwmzXlQ9nAc",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Álgebra Linear — Boldrini",
    "collection": "ESTUDOS/MATEMÁTICA",
    "sizeLabel": "PDF",
    "studySummary": "Clássico universitário sobre matrizes, determinantes, sistemas lineares, autovalores e espaços vetoriais."
  },
  {
    "id": "drv-ita-alglin",
    "driveId": "13-kGAF4hhgWEH-T3C7c4PhKndy1xVjZW",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Álgebra Linear — 10ª Edição",
    "collection": "ESTUDOS/MATEMÁTICA",
    "sizeLabel": "PDF",
    "studySummary": "Exercícios e demonstrações rigorosas úteis para questões de posto e matrizes do ITA."
  },
  {
    "id": "drv-ita-fdme",
    "driveId": "1UYZd6bRy_NaoiG6iSIdlaGiq_3ByDJ04",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Fundamentos de Matemática Elementar (FDME)",
    "collection": "ESTUDOS/MATEMÁTICA",
    "sizeLabel": "PDF",
    "studySummary": "Base clássica rigorosa de funções, complexos, polinômios, combinatória e geometria."
  },
  {
    "id": "drv-ita-obmep",
    "driveId": "1QHA3-oxICB4BiGyhYaPWvsMGGtM5W-yM",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Banco de Questões OBMEP",
    "collection": "ESTUDOS/MATEMÁTICA",
    "sizeLabel": "PDF",
    "studySummary": "Problemas de lógica, teoria dos números e geometria sintética para afiar criatividade matemática."
  },
  {
    "id": "drv-ita-topicos1",
    "driveId": "1362XpVbJSiCrONmUh42BJgyLTpDBMgeJ",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Tópicos de Física — Vol. 1 (Mecânica)",
    "collection": "ESTUDOS/FÍSICA",
    "sizeLabel": "PDF",
    "studySummary": "Obra referência para cinemática, dinâmica, estática, energia, impulso e gravitação."
  },
  {
    "id": "drv-ita-halliday1",
    "driveId": "1du7lZ9OYHBwqzh_RFGh-cMdTDkWR7OsE",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Halliday & Resnick — Vol. 1",
    "collection": "ESTUDOS/FÍSICA",
    "sizeLabel": "PDF",
    "studySummary": "Fundamentos de Mecânica com cálculo diferencial e integral para questões difíceis do ITA."
  },
  {
    "id": "drv-ita-saraeva",
    "driveId": "1Vog5xEUV8SalXbVe0tdxpZwyEOfc3r3-",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Saraeva — Problemas Selecionados de Física",
    "collection": "ESTUDOS/FÍSICA",
    "sizeLabel": "PDF",
    "studySummary": "Clássico russo de problemas desafiadores de mecânica, termodinâmica e eletromagnetismo."
  },
  {
    "id": "drv-ita-feynman",
    "driveId": "1q3EvN0Xt1pIUtEqOo_9hJi6oAA8mDPht",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Lições de Física de Feynman",
    "collection": "ESTUDOS/FÍSICA",
    "sizeLabel": "PDF",
    "studySummary": "Intuição física profunda sobre leis de conservação, ondas, simetria e campos."
  },
  {
    "id": "drv-ita-moyses1",
    "driveId": "1HyY9t5ylFpat8QhHWN2sQFNu18n9MRT1",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Moysés Nussenzveig — Mecânica",
    "collection": "ESTUDOS/FÍSICA",
    "sizeLabel": "PDF",
    "studySummary": "Rigor analítico e exercícios clássicos de dinâmica do corpo rígido e oscilações."
  },
  {
    "id": "drv-ita-moyses3",
    "driveId": "1KH73PajFsx-_U8utD48JBJIdwcEykq8U",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Moysés Nussenzveig — Eletromagnetismo",
    "collection": "ESTUDOS/FÍSICA",
    "sizeLabel": "PDF",
    "studySummary": "Eletrostática, magnetostática, indução de Faraday e equações de Maxwell."
  },
  {
    "id": "drv-ita-moyses4",
    "driveId": "19tJ1t4F8rfhVChT10sBLGLQEYrOK1Iwk",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Moysés Nussenzveig — Óptica e Física Moderna",
    "collection": "ESTUDOS/FÍSICA",
    "sizeLabel": "PDF",
    "studySummary": "Interferência, difração, relatividade restrita e introdução à mecânica quântica."
  },
  {
    "id": "drv-ita-watari",
    "driveId": "1ZxNuvilZ1fEtB13FB_vnOAXqh6pLEnAC",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Mecânica Clássica — K. Watari",
    "collection": "ESTUDOS/FÍSICA",
    "sizeLabel": "PDF",
    "studySummary": "Referência avançada para aprofundar vínculos, referenciais não inerciais e energia."
  },
  {
    "id": "drv-ita-solomons1",
    "driveId": "1VB0z2YIbaD8YcdXu2eSGfxrvLwFpbHbk",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "quimica",
    "title": "Química Orgânica — Solomons Vol. 1",
    "collection": "ESTUDOS/QUÍMICA",
    "sizeLabel": "PDF",
    "studySummary": "Estereoquímica, mecanismos de substituição/eliminação (SN1/SN2/E1/E2) e acidez orgânica."
  },
  {
    "id": "drv-ita-solomons2",
    "driveId": "1wRnKL7-f77nqSnnmHlefwMpf2CLGxeYd",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "quimica",
    "title": "Química Orgânica — Solomons Vol. 2",
    "collection": "ESTUDOS/QUÍMICA",
    "sizeLabel": "PDF",
    "studySummary": "Reações de aromáticos, compostos carbonílicos, síntese orgânica e espectroscopia."
  },
  {
    "id": "drv-ita-poliedro-dir",
    "driveId": "1RXSKULtyV93WQDvbnz2YaLhsO1-GMcsI",
    "kind": "folder",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "IME-ITA Apostilas Poliedro (Coleção Completa)",
    "collection": "Meu Drive",
    "sizeLabel": "Pasta",
    "studySummary": "Coleção Poliedro com Matemática (0–4), Física (1–4 + Moderna), Química (1–4), Português e Inglês."
  },
  {
    "id": "drv-ita-pol-mat1",
    "driveId": "1Sd9n7F019BJrhl8uwh1oTKW8RBSoufJJ",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Poliedro IME/ITA — Matemática Livro 1",
    "collection": "Poliedro / Matemática",
    "sizeLabel": "PDF",
    "studySummary": "Álgebra, funções, sequências, progressões e números complexos nível ITA."
  },
  {
    "id": "drv-ita-pol-mat2",
    "driveId": "1tgQuDyRVOwvrIrmhvvneTmzNgRp4ueDW",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Poliedro IME/ITA — Matemática Livro 2",
    "collection": "Poliedro / Matemática",
    "sizeLabel": "PDF",
    "studySummary": "Polinômios, equações algébricas, trigonometria e análise combinatória."
  },
  {
    "id": "drv-ita-pol-mat3",
    "driveId": "1_I6AFK9nleXyWufjVnnMdM8OM7E1ZBYJ",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Poliedro IME/ITA — Matemática Livro 3",
    "collection": "Poliedro / Matemática",
    "sizeLabel": "PDF",
    "studySummary": "Matrizes, determinantes, sistemas lineares e geometria analítica."
  },
  {
    "id": "drv-ita-pol-mat4",
    "driveId": "1igupFVxkxEVveDF_wlWK4EO0gYEYZme",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Poliedro IME/ITA — Matemática Livro 4",
    "collection": "Poliedro / Matemática",
    "sizeLabel": "PDF",
    "studySummary": "Geometria plana avançada, espacial e revisão integrada IME/ITA."
  },
  {
    "id": "drv-ita-pol-fis1",
    "driveId": "1wtgcevGGyDmJcy569uUR38byZYgyEFDs",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Poliedro IME/ITA — Física Livro 1",
    "collection": "Poliedro / Física",
    "sizeLabel": "PDF",
    "studySummary": "Cinemática vetorial, dinâmica, trabalho, energia e colisões."
  },
  {
    "id": "drv-ita-pol-fis4",
    "driveId": "11mLGmf4nbIjydkdeH68_VgKsbc1_pg2R",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Poliedro IME/ITA — Física Livro 4",
    "collection": "Poliedro / Física",
    "sizeLabel": "PDF",
    "studySummary": "Eletromagnetismo, circuitos avançados, indução e ondas eletromagnéticas."
  },
  {
    "id": "drv-ita-pol-fismod",
    "driveId": "1T93ArpSwkML38mD-SGl7i7OJQE6a0MfcP",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Poliedro IME/ITA — Física Moderna",
    "collection": "Poliedro / Física",
    "sizeLabel": "PDF",
    "studySummary": "Efeito fotoelétrico, modelo de Bohr, relatividade restrita e radiação do corpo negro."
  },
  {
    "id": "drv-ita-pol-qui1",
    "driveId": "19hmBc11uGQtIo5PkRr4nUCOsagdah-t5",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "quimica",
    "title": "Poliedro IME/ITA — Química Livro 1",
    "collection": "Poliedro / Química",
    "sizeLabel": "PDF",
    "studySummary": "Atomística, ligações químicas, geometria molecular, polaridade e forças intermoleculares."
  },
  {
    "id": "drv-ita-pol-qui4",
    "driveId": "1L7-Jyj1G-U7u_z6H6auwxo8ZIldVQN_l",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "quimica",
    "title": "Poliedro IME/ITA — Química Livro 4",
    "collection": "Poliedro / Química",
    "sizeLabel": "PDF",
    "studySummary": "Físico-química avançada, eletroquímica, cinética e síntese orgânica."
  },
  {
    "id": "drv-ita-pol-ing",
    "driveId": "1veXslhdqt7UtTB8-930-rX--VvRZlUhJ",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "ingles",
    "title": "Poliedro Pré-Vestibular — Inglês",
    "collection": "Poliedro / Inglês",
    "sizeLabel": "PDF",
    "studySummary": "Leitura técnica, vocabulário acadêmico, conectores e compreensão de textos científicos."
  },
  {
    "id": "drv-ita-provas-dir",
    "driveId": "12vWVJK-t8NUbaJEdLQFIg2134RN9wNKZ",
    "kind": "folder",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "Pasta: Provas Anteriores ITA",
    "collection": "Meu Drive",
    "sizeLabel": "Pasta",
    "studySummary": "Cadernos de provas oficiais do ITA para simulado real."
  },
  {
    "id": "drv-ita-colet-fis",
    "driveId": "1B1D9PqqjfAJi6jWqplMozrxy8OW6-RFf",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "Coletânea de Física — Provas ITA",
    "collection": "Provas ITA",
    "sizeLabel": "PDF",
    "studySummary": "Compilação temática das questões clássicas de Física do ITA."
  },
  {
    "id": "drv-ita-q-trig",
    "driveId": "15zJlK66Ya3djSgvgoq-xYw5ECjOvbS3n",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "matematica_ita",
    "title": "ITA por Matéria — Trigonometria",
    "collection": "ITA - Questões",
    "sizeLabel": "PDF",
    "studySummary": "Lista dirigida de identidades, equações e inequações trigonométricas caídas no ITA."
  },
  {
    "id": "drv-ita-q-cin",
    "driveId": "1yBpW3xwok8wM-Zk4gtJtSMrr6b6vnMzW",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "ITA por Matéria — Cinemática",
    "collection": "ITA - Questões",
    "sizeLabel": "PDF",
    "studySummary": "Questões oficiais de cinemática escalar, vetorial, lançamentos e movimento circular."
  },
  {
    "id": "drv-ita-q-din",
    "driveId": "1U9OCcEl00uDj23lawaK5hb1zpS7K0hyL",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "ITA por Matéria — Dinâmica",
    "collection": "ITA - Questões",
    "sizeLabel": "PDF",
    "studySummary": "Forças de atrito, vínculos geométricos, referenciais não inerciais e energia."
  },
  {
    "id": "drv-ita-q-eletromag",
    "driveId": "1OIX-cKDEQGzjsNKgvlwKfJLFsYG34KgN",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "ITA por Matéria — Eletromagnetismo",
    "collection": "ITA - Questões",
    "sizeLabel": "PDF",
    "studySummary": "Campos magnéticos, força de Lorentz, Lei de Ampère e indução eletromagnética."
  },
  {
    "id": "drv-ita-q-mod",
    "driveId": "1vGcUNsYhl44jsg2-X_giupkWYQ-C7ZIM",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "fisica",
    "title": "ITA por Matéria — Física Moderna",
    "collection": "ITA - Questões",
    "sizeLabel": "PDF",
    "studySummary": "Questões recentes sobre fótons, de Broglie, Bohr e energia relativística."
  },
  {
    "id": "drv-ita-q-eletroq",
    "driveId": "1mCXIyNsG3L1XHlQZUEuqtR-L6OMRkpek",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "quimica",
    "title": "ITA por Matéria — Eletroquímica",
    "collection": "ITA - Questões",
    "sizeLabel": "PDF",
    "studySummary": "Pilhas, equação de Nernst, eletrólise ígnea/aquosa e leis de Faraday."
  },
  {
    "id": "drv-ita-q-eqion",
    "driveId": "1440J5Fb0PmBDep0Y4mRQHGxjn_5-oaN0",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "quimica",
    "title": "ITA por Matéria — Equilíbrio Iônico",
    "collection": "ITA - Questões",
    "sizeLabel": "PDF",
    "studySummary": "pH, pOH, tampões, hidrólise salina e produto de solubilidade (Kps)."
  },
  {
    "id": "drv-ita-q-org",
    "driveId": "1usTv0EkYUVy7VqPOqGm7YLTX3ottkBC-",
    "kind": "pdf",
    "track": "ita",
    "subjectId": "quimica",
    "title": "ITA por Matéria — Química Orgânica",
    "collection": "ITA - Questões",
    "sizeLabel": "PDF",
    "studySummary": "Isomeria óptica, mecanismos de reação, acidez/basicidade e polímeros."
  }
];

export const SHARED_DRIVE_HUBS: SharedDriveHub[] = [
  {
    "id": "0AErXc4kFAiAlUk9PVA",
    "name": "Gomu Gomu no Stamp 2026.2",
    "highlight": "Acervo mais recente (2026.2) • Concursos, BACEN, ENEM, ITA & OAB",
    "url": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "sublinks": []
  },
  {
    "id": "0AOY7baiv2S-OUk9PVA",
    "name": "Gigant Rifle 2026.1",
    "highlight": "2026.1 • Pastas diretas para Concursos, ENEM e Direito",
    "url": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "sublinks": [
      {
        "label": "3.1 Concursos",
        "url": "https://drive.google.com/drive/folders/1oIjUaoqcVfHD6xvuCT9bOMBO1sNPh5LX"
      },
      {
        "label": "3.5 Vestibular",
        "url": "https://drive.google.com/drive/folders/1JLkNcMJLvIKN8MM2Hg96S2u6jLIwjn1B"
      },
      {
        "label": "ENEM — Questões",
        "url": "https://drive.google.com/drive/folders/1BhaPQkEGlda7Z8kqCCdOKAYNKPYwv6wA"
      },
      {
        "label": "7.1 Direito",
        "url": "https://drive.google.com/drive/folders/1J1T2IZOfAHWFWp_5W9677XjrOVlonG7W"
      }
    ]
  },
  {
    "id": "0AO_IYgTQWMDFUk9PVA",
    "name": "Ogama 2025.2",
    "highlight": "2025.2 • Concursos, Vestibular/ITA e Direito",
    "url": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "sublinks": [
      {
        "label": "3.1 Concursos",
        "url": "https://drive.google.com/drive/folders/1Vkx1YpJoyHlMQrZMBxe3gDWRJb0hwyBe"
      },
      {
        "label": "3.5 Vestibular",
        "url": "https://drive.google.com/drive/folders/15hFdYarj-NTRiOlbzlTsnM0KLhEd2TsR"
      },
      {
        "label": "7.1 Direito",
        "url": "https://drive.google.com/drive/folders/1Phu6RO9uZy61jRpPYjj-QDQNTV7vkUcV"
      }
    ]
  },
  {
    "id": "0ADEDnJsglGd1Uk9PVA",
    "name": "Fuusen 2025.1",
    "highlight": "2025.1 • Cursos extensivos e pós-edital",
    "url": "https://drive.google.com/drive/folders/0ADEDnJsglGd1Uk9PVA",
    "sublinks": []
  },
  {
    "id": "0AO48_NxSBuzGUk9PVA",
    "name": "Storm 2024.2",
    "highlight": "2024.2 • Concursos, ENEM, OAB & Tribunais",
    "url": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "sublinks": []
  },
  {
    "id": "0AImiZyrkS71HUk9PVA",
    "name": "Bazooka 2024.1",
    "highlight": "2024.1 • Direito, OAB, Carreiras Públicas e ENEM",
    "url": "https://drive.google.com/drive/folders/0AImiZyrkS71HUk9PVA",
    "sublinks": []
  },
  {
    "id": "0AK1mOC_7hwxhUk9PVA",
    "name": "GDC © 2023.2",
    "highlight": "2023.2 • Grande acervo de OAB, Direito & Administrativo",
    "url": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "sublinks": []
  },
  {
    "id": "0AOxI9zWrW1GbUk9PVA",
    "name": "GDC © 2023.1",
    "highlight": "2023.1 • Matemática, Física, Biologia e Tribunais",
    "url": "https://drive.google.com/drive/folders/0AOxI9zWrW1GbUk9PVA",
    "sublinks": []
  },
  {
    "id": "0AD9xloc3PzxoUk9PVA",
    "name": "Gatling 2023.1/2",
    "highlight": "2023.1/2 • Lei 14.133, OAB 2ª Fase e Previdenciário",
    "url": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "sublinks": []
  },
  {
    "id": "0AG1GW7GIp_eyUk9PVA",
    "name": "Rocket 2022.2/2",
    "highlight": "2022.2/2 • IME/ITA Farias Brito, IBGE, INSS, BB e OAB",
    "url": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "sublinks": []
  }
];

export const GDC_STUDY_COURSES: GdcCourseItem[] = [
  {
    "id": "gdc-1",
    "title": "Redação para CESPE - Nova Concursos",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-2",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Contabilidade de Instituicoes Financeiras Padrao COSIF",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-3",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Direito Administrativo - Hebert Almeida e Tulio Lages [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-4",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Discursivas Sem Correção - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-5",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Estatistica e Econometria - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-6",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Finanças - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-7",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Fundamentos de Microeconomia e Macroeconomia - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-8",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Língua Portuguesa - Adriana Figueredo e Carlos Roberto [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-9",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Macroeconomia e Microeconomia - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-10",
    "title": "Estratégia Concursos: BACEN (Analista - Área 2 - Economia e Finanças): Noções de Lógica e Estatística - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-11",
    "title": "Estratégia Concursos: DETRAN-DF (Agente de Trânsito) - Noções de Informática - Renato Costa [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "tecnologia",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-12",
    "title": "Estratégia Concursos: SEFAZ-SC - Auditor Estadual de Finanças Públicas: Contabilidade de Custos - Silvio Sande [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-13",
    "title": "Estratégia Concursos: Curso de Direito Constitucional - Adriane Fauth",
    "driveId": "0AOY7baiv2S-OUk9PVA",
    "driveName": "Gigant Rifle 2026.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-14",
    "title": "Estratégia Concursos: Orçamento Público - Gabriela Zavadinack",
    "driveId": "0AOY7baiv2S-OUk9PVA",
    "driveName": "Gigant Rifle 2026.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-15",
    "title": "Gran Cursos: Direito Constitucional - Aragônes Fernandes",
    "driveId": "0AOY7baiv2S-OUk9PVA",
    "driveName": "Gigant Rifle 2026.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-16",
    "title": "Estrategia Concursos: Curso Completo de Portugues FGV - Prof. Adriana Figueiredo [2025]",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-17",
    "title": "Estrategia Concursos: Raciocinio Logico para Concursos - Prof. Brunno Lima [2025]",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "concursos",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-18",
    "title": "Estratégia Concursos - Curso de AFO",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-19",
    "title": "Estratégia Concursos - Profª. Emannuelle Gouveia - Curso Completo de Informática",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "concursos",
    "subjectId": "tecnologia",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-20",
    "title": "Estratégia Concursos: Polícia Federal - Agente Administrativo",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-21",
    "title": "Raciocínio Lógico Para Concursos - Estratégia Concursos",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "concursos",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-22",
    "title": "Técnico do Seguro Social do INSS - Estratégia Concursos",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-23",
    "title": "Estratégia Concursos - Prof. Adriana Figueiredo - Curso de Português FGV",
    "driveId": "0ADEDnJsglGd1Uk9PVA",
    "driveName": "Fuusen 2025.1",
    "driveUrl": "https://drive.google.com/drive/folders/0ADEDnJsglGd1Uk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-24",
    "title": "Estratégia Concursos - Prof. Brunno Lima - Raciocínio Lógico para Concursos",
    "driveId": "0ADEDnJsglGd1Uk9PVA",
    "driveName": "Fuusen 2025.1",
    "driveUrl": "https://drive.google.com/drive/folders/0ADEDnJsglGd1Uk9PVA",
    "track": "concursos",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-25",
    "title": "Estratégia Concursos - Profª. Nelma Fontana - Direito Constitucional",
    "driveId": "0ADEDnJsglGd1Uk9PVA",
    "driveName": "Fuusen 2025.1",
    "driveUrl": "https://drive.google.com/drive/folders/0ADEDnJsglGd1Uk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-26",
    "title": "Estratégia Concursos: Concursos da Área Fiscal: Curso Básico de Contabilidade Geral e Avançada - Prof. Gilmar Possati",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2024
  },
  {
    "id": "gdc-27",
    "title": "INSS: Perito Médico Previdenciário - Estratégia Concursos / MED",
    "driveId": "0AImiZyrkS71HUk9PVA",
    "driveName": "Bazooka 2024.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AImiZyrkS71HUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2024
  },
  {
    "id": "gdc-28",
    "title": "Analista Administrativo 2023 (Pré-Edital) - Estratégia Concursos",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-29",
    "title": "Estratégia Concursos: CEMIG Raciocínio Lógico 2023 (Pós-edital) - Brunno Lima",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "concursos",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-30",
    "title": "Analista Administrativo Pré-Edital 2023 (Atualizado) - Estratégia Concursos",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-31",
    "title": "Banco do Brasil Escriturário Agente de Tecnologia 2023 Pós-Edital (Completo) - Estratégia Concursos",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "concursos",
    "subjectId": "tecnologia",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-32",
    "title": "Estratégia Concursos - Curso Exclusivo de Direito Constitucional (Atualizado) - Adriane Fauth",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-33",
    "title": "Estratégia Concursos: Contabilidade Pública para Concursos - Prof. Gilmar Possati",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-34",
    "title": "Estratégia Concursos: Curso Exclusivo de Contabilidade - William Notário",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-35",
    "title": "Estratégia Concursos: Curso Exclusivo de Português - Professora Janaína Arruda",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-36",
    "title": "Polícia Federal Agente Administrativo 2023 (Pré-Edital) - Estratégia Concursos",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-37",
    "title": "Banco do Brasil (Escriturário - Agente de Tecnologia) 2023 (Pós-Edital) (Atualização) - Estratégia Concursos",
    "driveId": "0AOxI9zWrW1GbUk9PVA",
    "driveName": "GDC © 2023.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOxI9zWrW1GbUk9PVA",
    "track": "concursos",
    "subjectId": "tecnologia",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-38",
    "title": "Academia de Português",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-39",
    "title": "Carranza Cursos: INSS - Cargo Técnico do Seguro Social - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-40",
    "title": "Contabilidade Facilitada para Concursos",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-41",
    "title": "Curso Raciocínio Lógico para Concursos C",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-42",
    "title": "Focus Concursos: BB - Banco do Brasil - Escriturário: Agente de Tecnologia da Informação (Pré-edital) - Vários Autores [12/2025]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "tecnologia",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-43",
    "title": "Focus Concursos: Começando do Zero - Raciocínio Lógico Matemático para Concursos - Felippe Loureiro [04/2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-44",
    "title": "Focus Concursos: Curso Direito Administrativo para Concursos — Prof. Alexandre Mazza - Focus Concursos [04/2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-45",
    "title": "Focus Concursos: UFBA - Técnico em Contabilidade - Focus Concursos [09/2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "orcamentaria_financeira",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-46",
    "title": "Prepara Banco: Banco do Brasil RAQ + RAS - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-47",
    "title": "Prepara Banco: Banco do Brasil: Curso Preparatório - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-48",
    "title": "Projeto Caveira: Pré-Edital PRF: Direito Administrativo - Luciano Franc [2025]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-49",
    "title": "Projeto Caveira: Pré-Edital PRF: Direito Constitucional - Rogério dal Piva [2025]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-50",
    "title": "Projeto Caveira: Pré-Edital PRF: Informática - Rani Passos [2025]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "concursos",
    "subjectId": "tecnologia",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-51",
    "title": "Atualidades Extensivo Enem - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-52",
    "title": "Biologia Semi-Extensivo para ENEM - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "biologia",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-53",
    "title": "Filosofia e Sociologia Extensivo Enem - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-54",
    "title": "Geografia Extensivo Enem - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-55",
    "title": "Gramática Semi-Extensivo para ENEM - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-56",
    "title": "Inglês Extensivo Enem - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "ingles",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-57",
    "title": "Inglês Semi-Extensivo para ENEM - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "ingles",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-58",
    "title": "Literatura Extensivo Enem - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-59",
    "title": "Redação Extensivo Enem - Poliedro",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-60",
    "title": "Biologia Extensivo Enem - Poliedro",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "enem",
    "subjectId": "biologia",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-61",
    "title": "Gramática Extensivo Enem - Poliedro",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-62",
    "title": "História Extensivo Enem - Poliedro",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-63",
    "title": "Interpretação de Texto Extensivo Enem - Poliedro",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-64",
    "title": "Química Extensivo Enem - Poliedro",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "enem",
    "subjectId": "quimica",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-65",
    "title": "Português - Plataforma Aprova Total",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-66",
    "title": "Curseduca: Xequemat Enem - Felipe Calaça [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "rlm",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-67",
    "title": "Curso Fernanda Pessoa Online: Redação (Intensivo) - Fernanda Pessoa [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-68",
    "title": "Descomplica: Enem Top - Biologia - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "biologia",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-69",
    "title": "Descomplica: Enem Top - Física - Léo Gomes [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "fisica",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-70",
    "title": "Descomplica: Enem Top - Literatura - Amaira Moira [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-71",
    "title": "Descomplica: Enem Top - Química - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "quimica",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-72",
    "title": "Descomplica: Enem Top: Matemática - Vários Autores [03/2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "rlm",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-73",
    "title": "Descomplica: Foco na Fuvest - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-74",
    "title": "Descomplica: Foco na Uerj - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-75",
    "title": "Descomplica: Foco na Unesp - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-76",
    "title": "Descomplica: Foco na Unicamp - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-77",
    "title": "Professor Ferretto: Filosofia - Marcondes [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-78",
    "title": "Professor Ferretto: Geografia - Groth [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-79",
    "title": "Professor Ferretto: Matemática - Ferretto [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "rlm",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-80",
    "title": "Professor Ferretto: Química - Michel Arthaud [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "enem",
    "subjectId": "quimica",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-81",
    "title": "ENEM – Material Completo de Questões e Simulados – Edcley Teixeira",
    "driveId": "0AOY7baiv2S-OUk9PVA",
    "driveName": "Gigant Rifle 2026.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-82",
    "title": "2 EM 1 Mestres do ENEM (M",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-83",
    "title": "Conteúdo Fechado de Redação Coringa",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-84",
    "title": "MESTRES DO ENEM Dominando a Matemática",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "enem",
    "subjectId": "rlm",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-85",
    "title": "Matemagicando: Extensivo Vestibulares e ENEM - Thaís Guizellini",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-86",
    "title": "Mestres do ENEM (Matemática + Natureza) - Umberto Mannarino",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "enem",
    "subjectId": "rlm",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-87",
    "title": "RETA FINAL ENEM",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-88",
    "title": "Redação NOTA MÁXIMA (Carreiras Policiais) - Kuririn",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-89",
    "title": "Eveclass: Matemática para ENEM - Prof. CAJU",
    "driveId": "0ADEDnJsglGd1Uk9PVA",
    "driveName": "Fuusen 2025.1",
    "driveUrl": "https://drive.google.com/drive/folders/0ADEDnJsglGd1Uk9PVA",
    "track": "enem",
    "subjectId": "rlm",
    "category": "Concurso",
    "year": 2025
  },
  {
    "id": "gdc-90",
    "title": "Matemagicando Extensivo Enem - Thais Guizellini",
    "driveId": "0ADEDnJsglGd1Uk9PVA",
    "driveName": "Fuusen 2025.1",
    "driveUrl": "https://drive.google.com/drive/folders/0ADEDnJsglGd1Uk9PVA",
    "track": "enem",
    "subjectId": "humanas_filosofia",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-91",
    "title": "Matematica Online Enem",
    "driveId": "0ADEDnJsglGd1Uk9PVA",
    "driveName": "Fuusen 2025.1",
    "driveUrl": "https://drive.google.com/drive/folders/0ADEDnJsglGd1Uk9PVA",
    "track": "enem",
    "subjectId": "rlm",
    "category": "Vestibular",
    "year": 2025
  },
  {
    "id": "gdc-92",
    "title": "A Fórmula da Redação Nota Mil - Luma e ponto",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "enem",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2024
  },
  {
    "id": "gdc-93",
    "title": "Curso Poliedro: Turma ITA Online + Provas e Resoluções (1950 a 2026) - Vários Autores [2021]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "ita",
    "subjectId": "matematica_ita",
    "category": "Vestibular",
    "year": 2026
  },
  {
    "id": "gdc-94",
    "title": "IME/ITA 2020 - Farias Brito Online",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "ita",
    "subjectId": "matematica_ita",
    "category": "Vestibular",
    "year": 2022
  },
  {
    "id": "gdc-95",
    "title": "FB Online: Redação para Medicina- Farias Brito",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2024
  },
  {
    "id": "gdc-96",
    "title": "Matemática Básica e curso Extensivo para ITA e IME 2023 - Estratégia Militar",
    "driveId": "0AOxI9zWrW1GbUk9PVA",
    "driveName": "GDC © 2023.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOxI9zWrW1GbUk9PVA",
    "track": "ita",
    "subjectId": "matematica_ita",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-97",
    "title": "Básico Bem Feito 2024 - BBF No ITA",
    "driveId": "0AImiZyrkS71HUk9PVA",
    "driveName": "Bazooka 2024.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AImiZyrkS71HUk9PVA",
    "track": "ita",
    "subjectId": "matematica_ita",
    "category": "Concurso",
    "year": 2024
  },
  {
    "id": "gdc-98",
    "title": "Curso ITA/IME: Inglês 2022 - FB Online",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "ita",
    "subjectId": "ingles",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-99",
    "title": "Curso ITA/IME: Matemática 2021 - FB Online",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "ita",
    "subjectId": "matematica_ita",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-100",
    "title": "Curso ITA/IME: Química 2021 - FB Online",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "ita",
    "subjectId": "quimica",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-101",
    "title": "Curso ITA/IME: Química 2022 - FB Online ( Parte 1 de 2 )",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "ita",
    "subjectId": "quimica",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-102",
    "title": "VestCursos: Curso de Química IME/ITA + EXTRAS - Alexandre Oliveira",
    "driveId": "0AOxI9zWrW1GbUk9PVA",
    "driveName": "GDC © 2023.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOxI9zWrW1GbUk9PVA",
    "track": "ita",
    "subjectId": "quimica",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-103",
    "title": "ESPCEX: Materiais - Estratégia Militares",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-104",
    "title": "Teorema Militar: Física Edition - Cesar Annunciato [2020]",
    "driveId": "0AOY7baiv2S-OUk9PVA",
    "driveName": "Gigant Rifle 2026.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "track": "ita",
    "subjectId": "fisica",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-105",
    "title": "EsPCEx - 2021 - ALFACON",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2022
  },
  {
    "id": "gdc-106",
    "title": "Lições de Matemática: Introdução ao Cálculo - Felipe Guisoli",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "ita",
    "subjectId": "matematica_ita",
    "category": "Vestibular",
    "year": 2024
  },
  {
    "id": "gdc-107",
    "title": "Lições de Física (Atualizado) - Universo Narrado",
    "driveId": "0AImiZyrkS71HUk9PVA",
    "driveName": "Bazooka 2024.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AImiZyrkS71HUk9PVA",
    "track": "ita",
    "subjectId": "fisica",
    "category": "Vestibular",
    "year": 2024
  },
  {
    "id": "gdc-108",
    "title": "Física 2021 - Farias Brito Medicina",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "ita",
    "subjectId": "fisica",
    "category": "Vestibular",
    "year": 2023
  },
  {
    "id": "gdc-109",
    "title": "Teorema Militar Full Barro Branco - Cesar Annunciato",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-110",
    "title": "Desvendando a Matemática 3.0 - Felipe Guisoli",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "ita",
    "subjectId": "matematica_ita",
    "category": "Vestibular",
    "year": 2022
  },
  {
    "id": "gdc-111",
    "title": "Lições de Física - Universo Narrado",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "ita",
    "subjectId": "fisica",
    "category": "Vestibular",
    "year": 2022
  },
  {
    "id": "gdc-112",
    "title": "Teorema Militar - Full - EsPCEx (Parte 1 a 4) - Cesar Annunciato e Outros",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2022
  },
  {
    "id": "gdc-113",
    "title": "Pré Militar de Português e Inglês - Maxwell",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "ita",
    "subjectId": "ingles",
    "category": "Concurso",
    "year": 2022
  },
  {
    "id": "gdc-114",
    "title": "INTENSIVO EEAR - Leo Papiro",
    "driveId": "0AOY7baiv2S-OUk9PVA",
    "driveName": "Gigant Rifle 2026.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-115",
    "title": "EEAR (Atualizado 18/11/2023) - Eu Militar",
    "driveId": "0AImiZyrkS71HUk9PVA",
    "driveName": "Bazooka 2024.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AImiZyrkS71HUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2024
  },
  {
    "id": "gdc-116",
    "title": "EEAR - Triunfo Militar",
    "driveId": "0AImiZyrkS71HUk9PVA",
    "driveName": "Bazooka 2024.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AImiZyrkS71HUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Vestibular",
    "year": 2024
  },
  {
    "id": "gdc-117",
    "title": "Cálculo: Matemática para Concursos - Maxwell",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "ita",
    "subjectId": "matematica_ita",
    "category": "Concurso",
    "year": 2023
  },
  {
    "id": "gdc-118",
    "title": "Pré Militar de Física e Matemática - Maxwell",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "ita",
    "subjectId": "fisica",
    "category": "Concurso",
    "year": 2022
  },
  {
    "id": "gdc-119",
    "title": "Curso Maxwell Pré-Militar (Testes de Revisão)",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "ita",
    "subjectId": "portugues",
    "category": "Concurso",
    "year": 2022
  },
  {
    "id": "gdc-120",
    "title": "CEISC OAB 1ª FASE 40º EXAME - INTENSIVO DE EMERGÊNCIA ／ RETA FINAL",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_etica",
    "category": "Direito",
    "year": 2024
  },
  {
    "id": "gdc-121",
    "title": "OAB 1ª Fase 42º Exame Intensivo de Emergência - CEISC",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_etica",
    "category": "Direito",
    "year": 2024
  },
  {
    "id": "gdc-122",
    "title": "OAB 1° Fase XXXIX Extensivo Plus - CEISC",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_etica",
    "category": "Direito",
    "year": 2024
  },
  {
    "id": "gdc-123",
    "title": "Estratégia OAB: Completo - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2026
  },
  {
    "id": "gdc-124",
    "title": "1ª Fase OAB XXXV 2022 - CEISC",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_etica",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-125",
    "title": "2ª Fase OAB XXXVII 37º Exame Direito Penal 2023 - CEISC",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-126",
    "title": "OAB 2ª Fase XXXVII Civil 2023 - CEISC",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_privado",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-127",
    "title": "CERS 2022-2023 OAB 2ª Fase XXXVII (Trabalho) - Diversos Autores",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-128",
    "title": "CERS 2020 OAB 2ª Fase XXXI (Trabalho) - Diversos Autores",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2022
  },
  {
    "id": "gdc-129",
    "title": "CERS: Exame da Ordem OAB XXXVI 2022 - Diversos Autores",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2022
  },
  {
    "id": "gdc-130",
    "title": "Curso OAB 2ª Fase Trabalho 35º Exame - CEISC",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2022
  },
  {
    "id": "gdc-131",
    "title": "OAB XXIII: 2ª Fase / Direito Penal - CEISC",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2022
  },
  {
    "id": "gdc-132",
    "title": "CEISC - 1ª FASE OAB XXXV",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_etica",
    "category": "Direito",
    "year": 2022
  },
  {
    "id": "gdc-133",
    "title": "OAB 2ª Exame 37: Direito Civil 2023 - Estratégia Concursos",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_privado",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-134",
    "title": "CERS: Prática Jurídica: Redação para Advogados - Prof. Carlos André",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "portugues",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-135",
    "title": "Estratégia Carreira Jurídica: Direito Administrativo MP-SE - Rodolfo Penna [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2026
  },
  {
    "id": "gdc-136",
    "title": "CERS: Direito Constitucional Tribunais - Prof Guilherme Peña de Moraes",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-137",
    "title": "Estrategia Concursos: Curso Completo de Direito Constitucional - Prof. Nelma Fontana [2025]",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2025
  },
  {
    "id": "gdc-138",
    "title": "Estratégia - Direito Administrativo - Prof. Herbert Almeid",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2025
  },
  {
    "id": "gdc-139",
    "title": "Estratégia Concursos: Direito Administrativo - Prof. Herbert Almeida [2025]",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2025
  },
  {
    "id": "gdc-140",
    "title": "Segunda Fase 38º Exame da Ordem: Direito do Trabalho 2023 - Curso CEJAS",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-141",
    "title": "OAB 2ª Fase: Direito do Trabalho 2023 - CEJAS",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-142",
    "title": "CERS 2021 - PRÁTICA FORENSE EM DIREITO TRIBUTÁRIO",
    "driveId": "0AG1GW7GIp_eyUk9PVA",
    "driveName": "Rocket 2022.2/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AG1GW7GIp_eyUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2022
  },
  {
    "id": "gdc-143",
    "title": "Estratégia Carreira Jurídica: Curso de Direito Administrativo Completo 2023 - Prof. Rodolfo Penna",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-144",
    "title": "G7 Jurídico Intensivo I e II 2023: Direito Constitucional - Marcelo Novelino",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-145",
    "title": "Hotmart: Combo Direito Constitucional, Direito Penal, Leis Penais e Processo Penal (PCRS) - Resenha Jurídica [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-146",
    "title": "Hotmart: Manual Prático Trabalhista - Manual do Advogado [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2026
  },
  {
    "id": "gdc-147",
    "title": "i9 Educação: Pós-Graduação em Direito Tributário: Consumo Renda e Patrimonio na Reforma Tributária - Vários Autores [2026]",
    "driveId": "0AErXc4kFAiAlUk9PVA",
    "driveName": "Gomu Gomu no Stamp 2026.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AErXc4kFAiAlUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2026
  },
  {
    "id": "gdc-148",
    "title": "Analista Administrativo TJ-SC: Noções de Direito Penal e Estatuto da Criança e do Adolescente - Renan Araújo",
    "driveId": "0AOY7baiv2S-OUk9PVA",
    "driveName": "Gigant Rifle 2026.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-149",
    "title": "Área Fiscal: Curso Básico de Direito Tributário - Fábio Duntra",
    "driveId": "0AOY7baiv2S-OUk9PVA",
    "driveName": "Gigant Rifle 2026.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AOY7baiv2S-OUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Concurso",
    "year": 2026
  },
  {
    "id": "gdc-150",
    "title": "Estrategista Tributário",
    "driveId": "0AO_IYgTQWMDFUk9PVA",
    "driveName": "Ogama 2025.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO_IYgTQWMDFUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2025
  },
  {
    "id": "gdc-151",
    "title": "IDA CURSOS: A Nova Previdência 2.0 - Victor Souza",
    "driveId": "0ADEDnJsglGd1Uk9PVA",
    "driveName": "Fuusen 2025.1",
    "driveUrl": "https://drive.google.com/drive/folders/0ADEDnJsglGd1Uk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2025
  },
  {
    "id": "gdc-152",
    "title": "Medicina Legal - Descomplica",
    "driveId": "0AD9xloc3PzxoUk9PVA",
    "driveName": "Gatling 2023.1/2",
    "driveUrl": "https://drive.google.com/drive/folders/0AD9xloc3PzxoUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-153",
    "title": "Planejamento Previdenciário do Servidor Público - Amanda Medeiros Kravchychyn",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2024
  },
  {
    "id": "gdc-154",
    "title": "Planejamento Previdenciário na PRÁTICA - Victor Cesar de Carvalho",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2024
  },
  {
    "id": "gdc-155",
    "title": "Processo Civil Previdenciário - Direito em Teses",
    "driveId": "0AO48_NxSBuzGUk9PVA",
    "driveName": "Storm 2024.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AO48_NxSBuzGUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_privado",
    "category": "Direito",
    "year": 2024
  },
  {
    "id": "gdc-156",
    "title": "Tudo sobre o Segurado Especial - Academia de Direito Previdenciário",
    "driveId": "0AImiZyrkS71HUk9PVA",
    "driveName": "Bazooka 2024.1",
    "driveUrl": "https://drive.google.com/drive/folders/0AImiZyrkS71HUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2024
  },
  {
    "id": "gdc-157",
    "title": "A Nova Previdência 2.0 + Bônus - IDA Cursos",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-158",
    "title": "Combo Previdenciario Atualizado",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-159",
    "title": "Curso de Consultoria Trabalhista Preventiva - Lucas Martins",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "oab_trabalho_trib",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-160",
    "title": "Direito Constitucional 2021 (Apenas Video Aulas) - Prof Flavia Bahia",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-161",
    "title": "Estratégia Carreira Jurídica: Vade-Mécum Estratégico 2023 - Prof. Juliano De Pelegrin",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-162",
    "title": "FAPREV 2023 Formação de Advogados Previdenciaristas - Academia de Direito Previdenciário",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-163",
    "title": "Hotmart: Expert em Direito Previdenciário - Juliana Luft",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  },
  {
    "id": "gdc-164",
    "title": "Hotmart: Kit Previdenciário (Modelos Judiciais e Administrativos) - Advocacia na Prática",
    "driveId": "0AK1mOC_7hwxhUk9PVA",
    "driveName": "GDC © 2023.2",
    "driveUrl": "https://drive.google.com/drive/folders/0AK1mOC_7hwxhUk9PVA",
    "track": "oab_direito",
    "subjectId": "direito",
    "category": "Direito",
    "year": 2023
  }
];

export const ENEM_36_UNITS: EnemUnit[] = [
  {
    "unit": 1,
    "title": "Unidade 1",
    "items": [
      {
        "id": "enem-u1-1",
        "subjectLabel": "Biologia",
        "topic": "Características dos seres vivos e níveis de organização",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u1-2",
        "subjectLabel": "Matemática",
        "topic": "Notação Científica",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u1-3",
        "subjectLabel": "História",
        "topic": "Pré-história",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u1-4",
        "subjectLabel": "Biologia",
        "topic": "Teorias evolutivas",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u1-5",
        "subjectLabel": "História",
        "topic": "Idade Média (Feudalismo)",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u1-6",
        "subjectLabel": "Química",
        "topic": "Características e propriedades da matéria",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u1-7",
        "subjectLabel": "Física",
        "topic": "Unidades de medida",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u1-8",
        "subjectLabel": "Geografia",
        "topic": "Velha e nova ordem mundial",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u1-9",
        "subjectLabel": "Literatura",
        "topic": "Trovadorismo",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u1-10",
        "subjectLabel": "Matemática",
        "topic": "MMC e MDC",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u1-11",
        "subjectLabel": "Matemática",
        "topic": "As 4 operações",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u1-12",
        "subjectLabel": "Filosofia",
        "topic": "Surgimento da filosofia e Pré-Socráticos",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      }
    ]
  },
  {
    "unit": 2,
    "title": "Unidade 2",
    "items": [
      {
        "id": "enem-u2-1",
        "subjectLabel": "Sociologia",
        "topic": "Surgimento da sociologia e Augusto Comte",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u2-2",
        "subjectLabel": "Matemática",
        "topic": "Frações",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u2-3",
        "subjectLabel": "Geografia",
        "topic": "Energia: Combustíveis fósseis e contexto mundial",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u2-4",
        "subjectLabel": "Matemática",
        "topic": "Números decimais e dízimas periódicas",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u2-5",
        "subjectLabel": "Biologia",
        "topic": "Origem da vida",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u2-6",
        "subjectLabel": "Biologia",
        "topic": "Sais minerais",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u2-7",
        "subjectLabel": "Língua Estrangeira",
        "topic": "Inglês",
        "tag": "lingua-estrangeira",
        "subjectId": "ingles"
      },
      {
        "id": "enem-u2-8",
        "subjectLabel": "Química",
        "topic": "Estados físicos da matéria e suas transformações",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u2-9",
        "subjectLabel": "Física",
        "topic": "Campo elétrico",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u2-10",
        "subjectLabel": "História",
        "topic": "Renascimento",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u2-11",
        "subjectLabel": "Física",
        "topic": "Movimento Uniforme",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u2-12",
        "subjectLabel": "Matemática",
        "topic": "Porcentagem",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u2-13",
        "subjectLabel": "Literatura",
        "topic": "Barroco",
        "tag": "literatura",
        "subjectId": "portugues"
      }
    ]
  },
  {
    "unit": 3,
    "title": "Unidade 3",
    "items": [
      {
        "id": "enem-u3-1",
        "subjectLabel": "História",
        "topic": "Reforma protestante",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u3-2",
        "subjectLabel": "Português",
        "topic": "Figuras de linguagem",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u3-3",
        "subjectLabel": "Matemática",
        "topic": "Regra de três simples e composta",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u3-4",
        "subjectLabel": "Biologia",
        "topic": "Vitaminas",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u3-5",
        "subjectLabel": "Filosofia",
        "topic": "Sofistas e Sócrates",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u3-6",
        "subjectLabel": "Literatura",
        "topic": "Arcadismo",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u3-7",
        "subjectLabel": "Química",
        "topic": "Atomística",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u3-8",
        "subjectLabel": "Biologia",
        "topic": "Água",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u3-9",
        "subjectLabel": "Física",
        "topic": "Movimento uniformemente variado",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u3-10",
        "subjectLabel": "Geografia",
        "topic": "Industrialização brasileira",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      }
    ]
  },
  {
    "unit": 4,
    "title": "Unidade 4",
    "items": [
      {
        "id": "enem-u4-1",
        "subjectLabel": "Geografia",
        "topic": "Urbanização geral e brasileira",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u4-2",
        "subjectLabel": "Matemática",
        "topic": "Ângulos e retas paralelas cortadas por uma transversal",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u4-3",
        "subjectLabel": "Filosofia",
        "topic": "Filosofia helenística",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u4-4",
        "subjectLabel": "Biologia",
        "topic": "Glicídios",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u4-5",
        "subjectLabel": "Física",
        "topic": "Lançamento vertical e queda livre",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u4-6",
        "subjectLabel": "Química",
        "topic": "Modelos atômicos",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u4-7",
        "subjectLabel": "História",
        "topic": "América Espanhola e portuguesa",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u4-8",
        "subjectLabel": "Sociologia",
        "topic": "Émile Durkheim",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u4-9",
        "subjectLabel": "Literatura",
        "topic": "Romantismo - 1ª Geração",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u4-10",
        "subjectLabel": "Matemática",
        "topic": "Equação e função do 1º grau",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u4-11",
        "subjectLabel": "Biologia",
        "topic": "Membrana plasmática",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 5,
    "title": "Unidade 5",
    "items": [
      {
        "id": "enem-u5-1",
        "subjectLabel": "Química",
        "topic": "Separação de misturas",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u5-2",
        "subjectLabel": "Matemática",
        "topic": "Radiciação",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u5-3",
        "subjectLabel": "Geografia",
        "topic": "Migrações brasileiras e mundiais",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u5-4",
        "subjectLabel": "Literatura",
        "topic": "Romantismo - 2ª Geração",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u5-5",
        "subjectLabel": "Matemática",
        "topic": "Fatoração",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u5-6",
        "subjectLabel": "Biologia",
        "topic": "Proteínas",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u5-7",
        "subjectLabel": "História",
        "topic": "Expansão marítima e mercantilismo",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u5-8",
        "subjectLabel": "Física",
        "topic": "Lançamento oblíquo e horizontal",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u5-9",
        "subjectLabel": "Biologia",
        "topic": "Lipídios",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u5-10",
        "subjectLabel": "Português",
        "topic": "Funções da Linguagem",
        "tag": "portugues",
        "subjectId": "portugues"
      }
    ]
  },
  {
    "unit": 6,
    "title": "Unidade 6",
    "items": [
      {
        "id": "enem-u6-1",
        "subjectLabel": "Literatura",
        "topic": "Romantismo - 3ª Geração",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u6-2",
        "subjectLabel": "Física",
        "topic": "Cinemática vetorial",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u6-3",
        "subjectLabel": "Filosofia",
        "topic": "Barão de Montesquieu",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u6-4",
        "subjectLabel": "Geografia",
        "topic": "Climograma e climas brasileiros",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u6-5",
        "subjectLabel": "Química",
        "topic": "Tabela periódica",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u6-6",
        "subjectLabel": "História",
        "topic": "Absolutismo",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u6-7",
        "subjectLabel": "Matemática",
        "topic": "Potenciação",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u6-8",
        "subjectLabel": "Biologia",
        "topic": "Código genético e síntese proteica",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u6-9",
        "subjectLabel": "Biologia",
        "topic": "Respiração (celular e do corpo humano)",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u6-10",
        "subjectLabel": "Matemática",
        "topic": "Triângulos, Semelhança de triângulos, relações métricas num triângulo qualquer e no retângulo",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u6-11",
        "subjectLabel": "Química",
        "topic": "Coloides",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u6-12",
        "subjectLabel": "Sociologia",
        "topic": "Karl Marx",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      }
    ]
  },
  {
    "unit": 7,
    "title": "Unidade 7",
    "items": [
      {
        "id": "enem-u7-1",
        "subjectLabel": "Matemática",
        "topic": "Razão e proporção (escala)",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u7-2",
        "subjectLabel": "Português",
        "topic": "Linguagem, sociedade e tecnologia",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u7-3",
        "subjectLabel": "Biologia",
        "topic": "Fermentação",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u7-4",
        "subjectLabel": "Geografia",
        "topic": "Estrutura geológica",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u7-5",
        "subjectLabel": "Química",
        "topic": "Ligações iônicas",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u7-6",
        "subjectLabel": "Filosofia",
        "topic": "Nicolau Maquiavel",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u7-7",
        "subjectLabel": "História",
        "topic": "Período pré-colonial brasileiro (1500-1530)",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u7-8",
        "subjectLabel": "Literatura",
        "topic": "Realismo (Machado de Assis) e Naturalismo",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u7-9",
        "subjectLabel": "Biologia",
        "topic": "Fotossíntese e Quimiossíntese",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u7-10",
        "subjectLabel": "Física",
        "topic": "Leis de Newton",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u7-11",
        "subjectLabel": "Química",
        "topic": "Cálculos químicos",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 8,
    "title": "Unidade 8",
    "items": [
      {
        "id": "enem-u8-1",
        "subjectLabel": "Biologia",
        "topic": "Reino Monera",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u8-2",
        "subjectLabel": "Matemática",
        "topic": "Conjuntos numéricos",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u8-3",
        "subjectLabel": "Química",
        "topic": "Aparelhos utilizados no laboratório",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u8-4",
        "subjectLabel": "Química",
        "topic": "Ligações covalentes",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u8-5",
        "subjectLabel": "Matemática",
        "topic": "Estudo e tipos de funções",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u8-6",
        "subjectLabel": "Sociologia",
        "topic": "Max Weber",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u8-7",
        "subjectLabel": "Geografia",
        "topic": "Geopolítica mundial e seus conflitos",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u8-8",
        "subjectLabel": "Biologia",
        "topic": "Reino Protista",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u8-9",
        "subjectLabel": "História",
        "topic": "Período colonial (1530-1822) e a escravidão no contexto brasileiro",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      }
    ]
  },
  {
    "unit": 9,
    "title": "Unidade 9",
    "items": [
      {
        "id": "enem-u9-1",
        "subjectLabel": "Física",
        "topic": "Força atrito e decomposição do plano inclinado",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u9-2",
        "subjectLabel": "Química",
        "topic": "Ligações metálicas",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u9-3",
        "subjectLabel": "História",
        "topic": "3ª e 4ª Revoluções Industriais",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u9-4",
        "subjectLabel": "Português",
        "topic": "Tipo textual: Expositivo",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u9-5",
        "subjectLabel": "História",
        "topic": "1ª e 2ª Revoluções Industriais",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u9-6",
        "subjectLabel": "Biologia",
        "topic": "Reino Fungi",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u9-7",
        "subjectLabel": "Matemática",
        "topic": "Produtos notáveis",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u9-8",
        "subjectLabel": "Filosofia",
        "topic": "Jean Jacques Rousseau",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u9-9",
        "subjectLabel": "Português",
        "topic": "Semântica",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u9-10",
        "subjectLabel": "Química",
        "topic": "Forças intermoleculares",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u9-11",
        "subjectLabel": "Matemática",
        "topic": "Equação e função do 2º grau",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u9-12",
        "subjectLabel": "Geografia",
        "topic": "Agricultura e os modelos produtivos",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      }
    ]
  },
  {
    "unit": 10,
    "title": "Unidade 10",
    "items": [
      {
        "id": "enem-u10-1",
        "subjectLabel": "Biologia",
        "topic": "Características gerais do Reino Plantae",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u10-2",
        "subjectLabel": "Matemática",
        "topic": "Juros Compostos",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u10-3",
        "subjectLabel": "História",
        "topic": "Primeiro Reinado",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u10-4",
        "subjectLabel": "Geografia",
        "topic": "Revolução verde",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u10-5",
        "subjectLabel": "Matemática",
        "topic": "Funções Trigonométricas",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u10-6",
        "subjectLabel": "Português",
        "topic": "Tipo textual: Injuntivo",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u10-7",
        "subjectLabel": "Sociologia",
        "topic": "Sociologia Brasileira: Gilberto Freyre",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u10-8",
        "subjectLabel": "Matemática",
        "topic": "Círculo trigonométrico e linhas trigonométricas",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u10-9",
        "subjectLabel": "Química",
        "topic": "Geometria molecular",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u10-10",
        "subjectLabel": "Matemática",
        "topic": "Trigonometria no triângulo retângulo",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u10-11",
        "subjectLabel": "Literatura",
        "topic": "Parnasianismo",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u10-12",
        "subjectLabel": "Física",
        "topic": "Trabalho e potência mecânica",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u10-13",
        "subjectLabel": "Biologia",
        "topic": "Características gerais do Reino Animalia",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u10-14",
        "subjectLabel": "Filosofia",
        "topic": "Filosofia medieval - Santo Agostinho e Tomás de Aquino",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u10-15",
        "subjectLabel": "Química",
        "topic": "Ácidos",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 11,
    "title": "Unidade 11",
    "items": [
      {
        "id": "enem-u11-1",
        "subjectLabel": "Química",
        "topic": "Bases",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u11-2",
        "subjectLabel": "Português",
        "topic": "Tipo textual: Argumentativo",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u11-3",
        "subjectLabel": "Filosofia",
        "topic": "John Locke e Thomas Hobbes",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u11-4",
        "subjectLabel": "Geografia",
        "topic": "Brasil Neoliberal",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u11-5",
        "subjectLabel": "Matemática",
        "topic": "Estatística",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u11-6",
        "subjectLabel": "Biologia",
        "topic": "Vírus",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u11-7",
        "subjectLabel": "Física",
        "topic": "Eletrostática (Leis de Coulomb, campo elétrico e potencial elétrico)",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u11-8",
        "subjectLabel": "Matemática",
        "topic": "Polígonos regulares e irregulares",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u11-9",
        "subjectLabel": "Biologia",
        "topic": "1ª lei de Mendel",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u11-10",
        "subjectLabel": "História",
        "topic": "Iluminismo",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u11-11",
        "subjectLabel": "Química",
        "topic": "NOX",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u11-12",
        "subjectLabel": "Matemática",
        "topic": "Juros simples",
        "tag": "matematica",
        "subjectId": "rlm"
      }
    ]
  },
  {
    "unit": 12,
    "title": "Unidade 12",
    "items": [
      {
        "id": "enem-u12-1",
        "subjectLabel": "Química",
        "topic": "Sais",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u12-2",
        "subjectLabel": "Filosofia",
        "topic": "Galileu Galilei",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u12-3",
        "subjectLabel": "Geografia",
        "topic": "Vulcanismo e tectonismo",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u12-4",
        "subjectLabel": "Biologia",
        "topic": "Protozoários",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u12-5",
        "subjectLabel": "Sociologia",
        "topic": "Sociologia Brasileira: Darcy Ribeiro",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u12-6",
        "subjectLabel": "Biologia",
        "topic": "2ª lei de Mendel",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u12-7",
        "subjectLabel": "Física",
        "topic": "Termometria",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u12-8",
        "subjectLabel": "História",
        "topic": "Independência dos Estados Unidos",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u12-9",
        "subjectLabel": "Matemática",
        "topic": "Inscrição e circunscrição de polígonos",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u12-10",
        "subjectLabel": "Português",
        "topic": "Tipo textual: Narrativo",
        "tag": "portugues",
        "subjectId": "portugues"
      }
    ]
  },
  {
    "unit": 13,
    "title": "Unidade 13",
    "items": [
      {
        "id": "enem-u13-1",
        "subjectLabel": "História",
        "topic": "Período Regencial",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u13-2",
        "subjectLabel": "Sociologia",
        "topic": "Sociologia Brasileira: Caio Prado Jr",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u13-3",
        "subjectLabel": "Geografia",
        "topic": "Agricultura brasileira e conflitos no campo brasileiro",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u13-4",
        "subjectLabel": "Português",
        "topic": "Tipo textual: Descritivo",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u13-5",
        "subjectLabel": "Filosofia",
        "topic": "René Descartes",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u13-6",
        "subjectLabel": "Biologia",
        "topic": "Sistema Endócrino e Imunológico",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u13-7",
        "subjectLabel": "História",
        "topic": "Governo de Quadros e de João Goulart",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u13-8",
        "subjectLabel": "Literatura",
        "topic": "Simbolismo",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u13-9",
        "subjectLabel": "Matemática",
        "topic": "Prismas",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u13-10",
        "subjectLabel": "Física",
        "topic": "Calorimetria e Transmissão de Calor",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u13-11",
        "subjectLabel": "Química",
        "topic": "Óxidos",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u13-12",
        "subjectLabel": "Biologia",
        "topic": "Sistema Cardiovascular e Linfático",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 14,
    "title": "Unidade 14",
    "items": [
      {
        "id": "enem-u14-1",
        "subjectLabel": "Geografia",
        "topic": "Erosão e Intemperismo",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u14-2",
        "subjectLabel": "Física",
        "topic": "Circuitos elétricos",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u14-3",
        "subjectLabel": "História",
        "topic": "Revolução Francesa",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u14-4",
        "subjectLabel": "Português",
        "topic": "Variações Linguísticas",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u14-5",
        "subjectLabel": "Literatura",
        "topic": "Pré-Modernismo",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u14-6",
        "subjectLabel": "Biologia",
        "topic": "Sistema Respiratório",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u14-7",
        "subjectLabel": "Física",
        "topic": "Potência elétrica",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u14-8",
        "subjectLabel": "Sociologia",
        "topic": "Sociologia Brasileira: Sérgio Buarque de Holanda",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u14-9",
        "subjectLabel": "Biologia",
        "topic": "Sistema Nervoso",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 15,
    "title": "Unidade 15",
    "items": [
      {
        "id": "enem-u15-1",
        "subjectLabel": "Português",
        "topic": "Classes gramaticais ligadas ao nome: artigos, substantivos, adjetivos, numerais e pronomes",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u15-2",
        "subjectLabel": "História",
        "topic": "Era Napoleônica e Congresso de Viena",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u15-3",
        "subjectLabel": "Matemática",
        "topic": "Cones",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u15-4",
        "subjectLabel": "Literatura",
        "topic": "Vanguardas Europeias",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u15-5",
        "subjectLabel": "Matemática",
        "topic": "Pirâmides",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u15-6",
        "subjectLabel": "Biologia",
        "topic": "Sistema Esquelético e Muscular",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u15-7",
        "subjectLabel": "Biologia",
        "topic": "Sistema Reprodutor",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u15-8",
        "subjectLabel": "Física",
        "topic": "Resistores (leis de ohm e associação de resistores)",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u15-9",
        "subjectLabel": "Filosofia",
        "topic": "Immanuel Kant",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u15-10",
        "subjectLabel": "História",
        "topic": "Segundo Reinado",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u15-11",
        "subjectLabel": "Geografia",
        "topic": "Toyotismo",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u15-12",
        "subjectLabel": "Sociologia",
        "topic": "Indústria Cultural",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u15-13",
        "subjectLabel": "Química",
        "topic": "pH e pOH",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 16,
    "title": "Unidade 16",
    "items": [
      {
        "id": "enem-u16-1",
        "subjectLabel": "Física",
        "topic": "Geradores e receptores elétricos",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u16-2",
        "subjectLabel": "Matemática",
        "topic": "Esfera",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u16-3",
        "subjectLabel": "Química",
        "topic": "Eletroquímica",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u16-4",
        "subjectLabel": "Biologia",
        "topic": "Sistema Tegumentar e Sensorial",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u16-5",
        "subjectLabel": "Geografia",
        "topic": "Vegetação Brasileira",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u16-6",
        "subjectLabel": "Química",
        "topic": "Soluções: definição e coeficiente de solubilidade",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u16-7",
        "subjectLabel": "Filosofia",
        "topic": "Francis Bacon",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u16-8",
        "subjectLabel": "Português",
        "topic": "Verbos e Advérbios",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u16-9",
        "subjectLabel": "Sociologia",
        "topic": "Correntes ideológicas do século XIX",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u16-10",
        "subjectLabel": "História",
        "topic": "Movimentos sociais do século XIX",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u16-11",
        "subjectLabel": "Geografia",
        "topic": "Taylorismo",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u16-12",
        "subjectLabel": "Literatura",
        "topic": "Semana da Arte Moderna",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u16-13",
        "subjectLabel": "Biologia",
        "topic": "Sistema Urinário",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u16-14",
        "subjectLabel": "Matemática",
        "topic": "Cilindros",
        "tag": "matematica",
        "subjectId": "rlm"
      }
    ]
  },
  {
    "unit": 17,
    "title": "Unidade 17",
    "items": [
      {
        "id": "enem-u17-1",
        "subjectLabel": "Matemática",
        "topic": "Sistemas Lineares",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u17-2",
        "subjectLabel": "História",
        "topic": "Unificação da Alemanha",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u17-3",
        "subjectLabel": "Português",
        "topic": "Conjunções",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u17-4",
        "subjectLabel": "Sociologia",
        "topic": "Estratificação social e mobilidade social",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u17-5",
        "subjectLabel": "Literatura",
        "topic": "1ª fase do Modernismo - Poesia e Prosa",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u17-6",
        "subjectLabel": "Física",
        "topic": "Eletromagnetismo - Conceitos gerais (Imã, força magnética e indução magnética)",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u17-7",
        "subjectLabel": "Português",
        "topic": "Formação das palavras",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u17-8",
        "subjectLabel": "História",
        "topic": "República da Espada (1889-1894)",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u17-9",
        "subjectLabel": "Geografia",
        "topic": "Globalização",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u17-10",
        "subjectLabel": "Biologia",
        "topic": "Sistema Digestório",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u17-11",
        "subjectLabel": "História",
        "topic": "República Oligárquica (1894-1930)",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u17-12",
        "subjectLabel": "Filosofia",
        "topic": "Sigmund Freud",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u17-13",
        "subjectLabel": "Química",
        "topic": "Propriedades coligativas",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u17-14",
        "subjectLabel": "Matemática",
        "topic": "Troncos e semelhança de sólidos",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u17-15",
        "subjectLabel": "Biologia",
        "topic": "Gametogênese",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 18,
    "title": "Unidade 18",
    "items": [
      {
        "id": "enem-u18-1",
        "subjectLabel": "Física",
        "topic": "Termodinâmica",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u18-2",
        "subjectLabel": "Geografia",
        "topic": "Sistemas de Transportes",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u18-3",
        "subjectLabel": "Português",
        "topic": "Preposições e Interjeições",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u18-4",
        "subjectLabel": "Biologia",
        "topic": "Ciclos biogeoquímicos",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u18-5",
        "subjectLabel": "Matemática",
        "topic": "Inscrição e Circunscrição de sólidos",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u18-6",
        "subjectLabel": "Sociologia",
        "topic": "Impactos das revoluções industriais",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u18-7",
        "subjectLabel": "Biologia",
        "topic": "Fisiologia Vegetal",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u18-8",
        "subjectLabel": "Filosofia",
        "topic": "David Hume",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u18-9",
        "subjectLabel": "Literatura",
        "topic": "2ª fase do Modernismo - Poesia e Prosa",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u18-10",
        "subjectLabel": "História",
        "topic": "Primeira guerra mundial",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u18-11",
        "subjectLabel": "Química",
        "topic": "Radioatividade",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 19,
    "title": "Unidade 19",
    "items": [
      {
        "id": "enem-u19-1",
        "subjectLabel": "Química",
        "topic": "Amina, amida e nitrocompostos",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u19-2",
        "subjectLabel": "Química",
        "topic": "Hidrocarbonetos e radicais orgânicos",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u19-3",
        "subjectLabel": "Matemática",
        "topic": "Noções de geometria analítica e estudo da reta",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u19-4",
        "subjectLabel": "Português",
        "topic": "Período Simples",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u19-5",
        "subjectLabel": "Literatura",
        "topic": "3ª fase do Modernismo - Poesia e Prosa (Guimarães Rosa e Clarice Lispector)",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u19-6",
        "subjectLabel": "Geografia",
        "topic": "Cartografia e escala",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u19-7",
        "subjectLabel": "Português",
        "topic": "Funções sintáticas do sujeito e predicado",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u19-8",
        "subjectLabel": "Biologia",
        "topic": "Citoplasma e núcleo",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u19-9",
        "subjectLabel": "Física",
        "topic": "Conceitos de óptica geométrica",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u19-10",
        "subjectLabel": "Filosofia",
        "topic": "Friedrich Nietzsche",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u19-11",
        "subjectLabel": "Química",
        "topic": "Soluções: Mistura e diluição; titulação",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u19-12",
        "subjectLabel": "Biologia",
        "topic": "Célula procariota e eucariota",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u19-13",
        "subjectLabel": "História",
        "topic": "Era Vargas",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u19-14",
        "subjectLabel": "Sociologia",
        "topic": "Formação do Estado",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      }
    ]
  },
  {
    "unit": 20,
    "title": "Unidade 20",
    "items": [
      {
        "id": "enem-u20-1",
        "subjectLabel": "História",
        "topic": "Crise de 1929 e antecedentes da segunda guerra mundial",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u20-2",
        "subjectLabel": "Física",
        "topic": "Espelhos esféricos",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u20-3",
        "subjectLabel": "Filosofia",
        "topic": "Arthur Schopenhauer",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u20-4",
        "subjectLabel": "Literatura",
        "topic": "Tendências contemporâneas - Poesia e Prosa",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u20-5",
        "subjectLabel": "Biologia",
        "topic": "Relações ecológicas",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u20-6",
        "subjectLabel": "Geografia",
        "topic": "Fuso Horário",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u20-7",
        "subjectLabel": "Português",
        "topic": "Período Composto (orações coordenadas)",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u20-8",
        "subjectLabel": "Matemática",
        "topic": "Probabilidade",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u20-9",
        "subjectLabel": "Biologia",
        "topic": "Cadeias alimentares e pirâmides ecológicas",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 21,
    "title": "Unidade 21",
    "items": [
      {
        "id": "enem-u21-1",
        "subjectLabel": "Sociologia",
        "topic": "Estrutura e tipos dos governos",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u21-2",
        "subjectLabel": "História",
        "topic": "2ª Guerra Mundial",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u21-3",
        "subjectLabel": "Biologia",
        "topic": "Dinâmica populacional",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u21-4",
        "subjectLabel": "Literatura",
        "topic": "Gêneros literários e textuais",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u21-5",
        "subjectLabel": "Química",
        "topic": "Aldeído, cetona e ácido carboxílico",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u21-6",
        "subjectLabel": "Biologia",
        "topic": "Sucessão ecológica",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u21-7",
        "subjectLabel": "Geografia",
        "topic": "Fatores e elementos climáticos",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u21-8",
        "subjectLabel": "Filosofia",
        "topic": "Existencialismo (Jean-Paul Sartre)",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u21-9",
        "subjectLabel": "Matemática",
        "topic": "Quadriláteros",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u21-10",
        "subjectLabel": "Física",
        "topic": "Potencial elétrico",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u21-11",
        "subjectLabel": "Química",
        "topic": "Éster e éter",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 22,
    "title": "Unidade 22",
    "items": [
      {
        "id": "enem-u22-1",
        "subjectLabel": "Biologia",
        "topic": "Filo: Briófitas",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u22-2",
        "subjectLabel": "Física",
        "topic": "Ondas periódicas e estacionárias",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u22-3",
        "subjectLabel": "Matemática",
        "topic": "Visão espacial",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u22-4",
        "subjectLabel": "Filosofia",
        "topic": "Michel Foucault",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u22-5",
        "subjectLabel": "Química",
        "topic": "Haletos orgânicos e sais orgânicos",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u22-6",
        "subjectLabel": "Sociologia",
        "topic": "Movimentos ambientalistas e ONG's",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u22-7",
        "subjectLabel": "Geografia",
        "topic": "Hidrografia",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u22-8",
        "subjectLabel": "História",
        "topic": "Guerra Fria e o Fim da URSS",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u22-9",
        "subjectLabel": "Biologia",
        "topic": "Filo: Pteridófitas",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 23,
    "title": "Unidade 23",
    "items": [
      {
        "id": "enem-u23-1",
        "subjectLabel": "Sociologia",
        "topic": "Direitos civis, políticos e sociais; Problemas sociais (Desemprego, preconceito e racismo)",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u23-2",
        "subjectLabel": "Filosofia",
        "topic": "Jürgen Habermas",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u23-3",
        "subjectLabel": "Biologia",
        "topic": "Filo: Angiospermas",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u23-4",
        "subjectLabel": "Física",
        "topic": "Gravitação Universal",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u23-5",
        "subjectLabel": "Química",
        "topic": "Cadeias carbônicas",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u23-6",
        "subjectLabel": "Geografia",
        "topic": "População brasileira",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u23-7",
        "subjectLabel": "Biologia",
        "topic": "Filo: Gimnospermas",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u23-8",
        "subjectLabel": "História",
        "topic": "Regime Militar",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u23-9",
        "subjectLabel": "Matemática",
        "topic": "Inequações",
        "tag": "matematica",
        "subjectId": "rlm"
      }
    ]
  },
  {
    "unit": 24,
    "title": "Unidade 24",
    "items": [
      {
        "id": "enem-u24-1",
        "subjectLabel": "Física",
        "topic": "Movimento Circular e transmissão do movimento circular",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u24-2",
        "subjectLabel": "Matemática",
        "topic": "Progressão Aritmética (PA)",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u24-3",
        "subjectLabel": "História",
        "topic": "Governo de Dutra à JK (1945 - 1961)",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u24-4",
        "subjectLabel": "Geografia",
        "topic": "Teorias demográficas e pirâmides etárias",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u24-5",
        "subjectLabel": "Sociologia",
        "topic": "Movimentos sociais e desigualdade social",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u24-6",
        "subjectLabel": "Biologia",
        "topic": "Taxonomia e Filogenia",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u24-7",
        "subjectLabel": "Química",
        "topic": "Álcool, enol e fenol",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u24-8",
        "subjectLabel": "Português",
        "topic": "Função do \"QUE\", do \"SE\" e do \"A\"",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u24-9",
        "subjectLabel": "Filosofia",
        "topic": "Friedrich Hegel",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u24-10",
        "subjectLabel": "Matemática",
        "topic": "Progressão Geométrica (PG)",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u24-11",
        "subjectLabel": "Biologia",
        "topic": "Histologia vegetal",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 25,
    "title": "Unidade 25",
    "items": [
      {
        "id": "enem-u25-1",
        "subjectLabel": "Química",
        "topic": "Isomeria plana",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u25-2",
        "subjectLabel": "Filosofia",
        "topic": "Platão",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u25-3",
        "subjectLabel": "Geografia",
        "topic": "Espaço geográfico",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u25-4",
        "subjectLabel": "História",
        "topic": "Civilização Mesopotâmica e Egito",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u25-5",
        "subjectLabel": "Sociologia",
        "topic": "A Instituição Religiosa",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u25-6",
        "subjectLabel": "Filosofia",
        "topic": "Zygmunt Bauman",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u25-7",
        "subjectLabel": "Física",
        "topic": "Pressão",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u25-8",
        "subjectLabel": "Biologia",
        "topic": "Biotecnologia",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u25-9",
        "subjectLabel": "Biologia",
        "topic": "Sistema ABO",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u25-10",
        "subjectLabel": "Matemática",
        "topic": "Análise Combinatória",
        "tag": "matematica",
        "subjectId": "rlm"
      }
    ]
  },
  {
    "unit": 26,
    "title": "Unidade 26",
    "items": [
      {
        "id": "enem-u26-1",
        "subjectLabel": "Sociologia",
        "topic": "Partidos políticos",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u26-2",
        "subjectLabel": "Biologia",
        "topic": "Linkage",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u26-3",
        "subjectLabel": "Física",
        "topic": "Hidrostática",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u26-4",
        "subjectLabel": "História",
        "topic": "Memória, cultura e patrimônio",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u26-5",
        "subjectLabel": "História",
        "topic": "Antiguidade Clássica e Oriental",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u26-6",
        "subjectLabel": "Biologia",
        "topic": "Genética do sexo",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u26-7",
        "subjectLabel": "História",
        "topic": "EUA no século XIX",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u26-8",
        "subjectLabel": "Matemática",
        "topic": "Estudo da circunferência - geometria analítica",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u26-9",
        "subjectLabel": "Filosofia",
        "topic": "Hannah Arendt",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u26-10",
        "subjectLabel": "Geografia",
        "topic": "Fontes de Energia",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u26-11",
        "subjectLabel": "Química",
        "topic": "Isomeria óptica",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 27,
    "title": "Unidade 27",
    "items": [
      {
        "id": "enem-u27-1",
        "subjectLabel": "Português",
        "topic": "Período Composto (orações subordinadas substantivas, adjetivas e adverbiais)",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u27-2",
        "subjectLabel": "Filosofia",
        "topic": "Aristóteles",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u27-3",
        "subjectLabel": "Biologia",
        "topic": "Poluição Ambiental",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u27-4",
        "subjectLabel": "História",
        "topic": "Revoluções Inglesas do século XVII",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u27-5",
        "subjectLabel": "Biologia",
        "topic": "Interação gênica",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u27-6",
        "subjectLabel": "Matemática",
        "topic": "Equação e função logarítmica",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u27-7",
        "subjectLabel": "Sociologia",
        "topic": "Família e Escola",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u27-8",
        "subjectLabel": "Física",
        "topic": "Capacitores e Associação de capacitores",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u27-9",
        "subjectLabel": "Geografia",
        "topic": "Fordismo",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u27-10",
        "subjectLabel": "Matemática",
        "topic": "Equação e função exponencial",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u27-11",
        "subjectLabel": "Química",
        "topic": "Isomeria geométrica",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 28,
    "title": "Unidade 28",
    "items": [
      {
        "id": "enem-u28-1",
        "subjectLabel": "Literatura",
        "topic": "Quinhentismo",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u28-2",
        "subjectLabel": "Português",
        "topic": "Pontuação e estudo da crase",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u28-3",
        "subjectLabel": "História",
        "topic": "Redemocratização ao Brasil contemporâneo",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u28-4",
        "subjectLabel": "História",
        "topic": "Regime militar na América Latina",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u28-5",
        "subjectLabel": "Física",
        "topic": "Gases perfeitos",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u28-6",
        "subjectLabel": "Matemática",
        "topic": "Ângulos e arcos na circunferência",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u28-7",
        "subjectLabel": "Química",
        "topic": "Equilíbrio Químico",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u28-8",
        "subjectLabel": "Matemática",
        "topic": "Geometria plana",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u28-9",
        "subjectLabel": "Biologia",
        "topic": "Biomas",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u28-10",
        "subjectLabel": "Biologia",
        "topic": "Histologia",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u28-11",
        "subjectLabel": "Literatura",
        "topic": "Artes e Educação Física",
        "tag": "literatura",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u28-12",
        "subjectLabel": "Sociologia",
        "topic": "Antropologia",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      }
    ]
  },
  {
    "unit": 29,
    "title": "Unidade 29",
    "items": [
      {
        "id": "enem-u29-1",
        "subjectLabel": "Biologia",
        "topic": "Filo: poríferos",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u29-2",
        "subjectLabel": "Matemática",
        "topic": "Redução de quadrantes e operações com arcos",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u29-3",
        "subjectLabel": "Sociologia",
        "topic": "O Trabalho",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u29-4",
        "subjectLabel": "Matemática",
        "topic": "Função modular e inversa",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u29-5",
        "subjectLabel": "Física",
        "topic": "Eletromagnetismo - aplicações (fios, bobinas, solenoides...)",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u29-6",
        "subjectLabel": "Português",
        "topic": "Concordância Nominal",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u29-7",
        "subjectLabel": "Filosofia",
        "topic": "Utilitaristas - seus teóricos e críticos (Jeremy Bentham, John Rawls, Karl Popper e Thomas Kuhn)",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u29-8",
        "subjectLabel": "História",
        "topic": "Neocolonialismo",
        "tag": "historia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u29-9",
        "subjectLabel": "Biologia",
        "topic": "Filo: cnidários",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u29-10",
        "subjectLabel": "Química",
        "topic": "Termoquímica (Equações termoquímicas e Lei de Hess)",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 30,
    "title": "Unidade 30",
    "items": [
      {
        "id": "enem-u30-1",
        "subjectLabel": "Português",
        "topic": "Regência nominal",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u30-2",
        "subjectLabel": "Sociologia",
        "topic": "Pierre Bourdieu",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u30-3",
        "subjectLabel": "Biologia",
        "topic": "Filo: moluscos",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u30-4",
        "subjectLabel": "Geografia",
        "topic": "Solos",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u30-5",
        "subjectLabel": "Matemática",
        "topic": "Matrizes",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u30-6",
        "subjectLabel": "Biologia",
        "topic": "Filo: anelídeos",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u30-7",
        "subjectLabel": "Filosofia",
        "topic": "Carl Jung",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u30-8",
        "subjectLabel": "Química",
        "topic": "Estequiometria",
        "tag": "quimica",
        "subjectId": "quimica"
      }
    ]
  },
  {
    "unit": 31,
    "title": "Unidade 31",
    "items": [
      {
        "id": "enem-u31-1",
        "subjectLabel": "Biologia",
        "topic": "Filo: Platelmintos",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u31-2",
        "subjectLabel": "Matemática",
        "topic": "Matriz Inversa",
        "tag": "matematica",
        "subjectId": "rlm"
      },
      {
        "id": "enem-u31-3",
        "subjectLabel": "Química",
        "topic": "Equilíbrio Iônico",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u31-4",
        "subjectLabel": "Física",
        "topic": "Movimento Harmônico Simples",
        "tag": "fisica",
        "subjectId": "fisica"
      }
    ]
  },
  {
    "unit": 32,
    "title": "Unidade 32",
    "items": [
      {
        "id": "enem-u32-1",
        "subjectLabel": "Biologia",
        "topic": "Filo: Nematelmintos",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u32-2",
        "subjectLabel": "Filosofia",
        "topic": "Filosofia Contemporânea",
        "tag": "filosofia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u32-3",
        "subjectLabel": "Biologia",
        "topic": "Filo Cordados",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u32-4",
        "subjectLabel": "Português",
        "topic": "Concordância Verbal",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u32-5",
        "subjectLabel": "Física",
        "topic": "Hidrodinâmica",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u32-6",
        "subjectLabel": "Matemática",
        "topic": "Determinantes",
        "tag": "matematica",
        "subjectId": "rlm"
      }
    ]
  },
  {
    "unit": 33,
    "title": "Unidade 33",
    "items": [
      {
        "id": "enem-u33-1",
        "subjectLabel": "Biologia",
        "topic": "Filo: artrópodes",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u33-2",
        "subjectLabel": "Física",
        "topic": "Astrofísica",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u33-3",
        "subjectLabel": "Química",
        "topic": "Cinética química",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u33-4",
        "subjectLabel": "Sociologia",
        "topic": "Políticas públicas e padrões de beleza e diversidade",
        "tag": "sociologia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u33-5",
        "subjectLabel": "Biologia",
        "topic": "Peixes",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 34,
    "title": "Unidade 34",
    "items": [
      {
        "id": "enem-u34-1",
        "subjectLabel": "Química",
        "topic": "Reações inorgânicas",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u34-2",
        "subjectLabel": "Português",
        "topic": "Regência Verbal",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u34-3",
        "subjectLabel": "Física",
        "topic": "Energia mecânica",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u34-4",
        "subjectLabel": "Biologia",
        "topic": "Répteis",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u34-5",
        "subjectLabel": "Biologia",
        "topic": "Anfíbios",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  },
  {
    "unit": 35,
    "title": "Unidade 35",
    "items": [
      {
        "id": "enem-u35-1",
        "subjectLabel": "Física",
        "topic": "Refração da luz e lentes",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u35-2",
        "subjectLabel": "Química",
        "topic": "Reações Orgânicas",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u35-3",
        "subjectLabel": "Biologia",
        "topic": "Mamíferos",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u35-4",
        "subjectLabel": "Geografia",
        "topic": "Impactos Ambientais: Urbanização e Indústria",
        "tag": "geografia",
        "subjectId": "humanas_filosofia"
      },
      {
        "id": "enem-u35-5",
        "subjectLabel": "Biologia",
        "topic": "Aves",
        "tag": "biologia",
        "subjectId": "biologia"
      },
      {
        "id": "enem-u35-6",
        "subjectLabel": "Literatura",
        "topic": "Classicismo",
        "tag": "literatura",
        "subjectId": "portugues"
      }
    ]
  },
  {
    "unit": 36,
    "title": "Unidade 36",
    "items": [
      {
        "id": "enem-u36-1",
        "subjectLabel": "Química",
        "topic": "Polímeros",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u36-2",
        "subjectLabel": "Português",
        "topic": "Textos Jornalísticos (Cartum/Charges)",
        "tag": "portugues",
        "subjectId": "portugues"
      },
      {
        "id": "enem-u36-3",
        "subjectLabel": "Química",
        "topic": "Soluções: Concentração comum e molar; partes por milhão",
        "tag": "quimica",
        "subjectId": "quimica"
      },
      {
        "id": "enem-u36-4",
        "subjectLabel": "Física",
        "topic": "Impulso e quantidade de movimento",
        "tag": "fisica",
        "subjectId": "fisica"
      },
      {
        "id": "enem-u36-5",
        "subjectLabel": "Biologia",
        "topic": "Divisão celular: Mitose e Meiose",
        "tag": "biologia",
        "subjectId": "biologia"
      }
    ]
  }
];

export const TOTAL_ENEM_UNIT_ITEMS = ENEM_36_UNITS.reduce((acc, u) => acc + u.items.length, 0);
