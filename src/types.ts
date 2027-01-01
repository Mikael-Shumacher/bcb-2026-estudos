export type SubjectId =
  | 'portugues'
  | 'rlm'
  | 'tecnologia'
  | 'cidadania'
  | 'direito'
  | 'gestao_publica'
  | 'gestao_pessoas'
  | 'logistica_patrimonial'
  | 'orcamentaria_financeira'
  | 'seguranca_institucional'
  | 'previdenciario'
  | 'historia_geo_ma'
  | 'conhecimentos_bancarios'
  | 'penal_processual'
  | 'controle_externo'
  | 'legislacao_transito'
  | 'ibge_tecnicos'
  | 'geografia_geral'
  | 'fisica'
  | 'quimica'
  | 'biologia'
  | 'humanas_filosofia'
  | 'ingles'
  | 'matematica_ita'
  | 'oab_etica'
  | 'oab_privado'
  | 'oab_trabalho_trib';

export type ModuleType = 'gerais' | 'especificos';

export type Difficulty = 'facil' | 'medio' | 'dificil';

export type ErrorReason = 'teoria' | 'pegadinha' | 'desatencao' | 'lei_formula';

export interface SyllabusTopic {
  id: string;
  code: string;
  title: string;
  details: string;
}

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  module: ModuleType;
  examQuestions: number;
  weight: number;
  maxPoints: number;
  color: string;
  summary: string;
  topics: SyllabusTopic[];
}

export interface EssayPromptItem {
  id: string;
  title: string;
  theme: string;
  guidance: string;
}

export interface ContestConfig {
  id: string;
  name: string;
  orgao: string;
  cargo: string;
  banca: string;
  estado: string;
  escolaridade: string;
  remuneracao: string;
  statusLabel: string;
  examDate: string;
  durationMin: number;
  totalQuestions: number;
  generalQuestions?: number;
  specificQuestions?: number;
  maxScore: number;
  hasDiscursiva: boolean;
  discursivaMaxPoints: number;
  minGeraisPct: number;
  minEspecificosPct: number;
  portalUrl: string;
  color: string;
  subjects: SubjectInfo[];
  essayPrompts: EssayPromptItem[];
  editalPreamble?: string[];
}

export interface StudyGlossaryItem {
  term: string;
  definition: string;
  example?: string;
}

export interface StudyActivity {
  id: string;
  type: 'quiz' | 'caso_pratico';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  feedback: string;
}

export interface StudyArticle {
  id: string;
  subjectId: SubjectId | 'redacao';
  topicId?: string;
  editalCode?: string;
  title: string;
  subtitle: string;
  readTimeMin: number;
  tags: string[];
  sections: {
    heading: string;
    body: string;
    keyPoints?: string[];
    callout?: string;
    codeBlock?: string;
  }[];
  glossary?: StudyGlossaryItem[];
  concreteExample?: {
    title: string;
    scenario: string;
    resolution: string;
  };
  fgvTrap?: string;
  activities?: StudyActivity[];
}

export interface BookResource {
  id: string;
  subjectId: SubjectId | 'redacao';
  contestId?: string;
  excludeContestIds?: string[];
  title: string;
  author: string;
  type: 'legislacao' | 'manual_oficial' | 'livro_referencia' | 'apostila';
  description: string;
  url: string;
  offlineExcerpt: string;
  offlineChapters?: {
    title: string;
    content: string;
  }[];
  isCustom?: boolean;
}

export interface VideoLesson {
  id: string;
  youtubeId: string;
  subjectId: SubjectId | 'redacao';
  contestId?: string;
  /** Concursos em que uma aula geral foi curada como material de apoio. */
  recommendedContestIds?: string[];
  excludeContestIds?: string[];
  topicId?: string;
  /** Outros tópicos que a mesma videoaula cobre (ex.: resumo de dois itens). */
  alsoTopicIds?: string[];
  title: string;
  channel: string;
  topicTag: string;
  durationHint: string;
  silentSummary?: string;
  isCustom?: boolean;
}

export interface ContestTopicItem {
  id: string;
  subject: string;
  title: string;
  done: boolean;
}

export interface ContestProfile {
  id: string;
  name: string;
  orgao: string;
  cargo: string;
  banca: string;
  examDate: string; // YYYY-MM-DD
  color: string;
  notes?: string;
  isBuiltin?: boolean;
  customTopics: ContestTopicItem[];
  createdAt: number;
}

export interface Flashcard {
  id: string;
  subjectId: SubjectId;
  tag: string;
  front: string;
  back: string;
  isCustom?: boolean;
}

export interface FlashcardProgress {
  cardId: string;
  level: number; // 0..4
  nextReviewAt: number;
  lastReviewedAt: number;
  reviewsCount: number;
  easeFactor?: number;
  intervalDays?: number;
}

/**
 * Progresso de uma questão na fila unificada "Revisar hoje"
 * (src/services/reviewQueue.ts). Questão errada entra no estágio 0
 * (vence em 1 dia); acertar na revisão sobe para 3 → 7 → 15 dias e
 * acertar no estágio de 15 dias domina a questão (masteredAt) e ela sai
 * da fila. Errar na revisão volta ao estágio 0. O registro nunca é
 * apagado: dominada continua aqui como tombstone de progresso para o
 * merge de sync não ressuscitar a questão na fila (só um erro novo,
 * posterior ao masteredAt, reabre a entrada).
 */
export interface QuestionReviewProgress {
  questionId: string;
  /** 0..3 — índice do intervalo vigente em [1, 3, 7, 15] dias. */
  stage: number;
  nextReviewAt: number;
  /** Última revisão feita na fila (ou a entrada, se nunca revisada). */
  lastReviewedAt: number;
  reviewsCount: number;
  /** Quantas vezes voltou ao estágio 0 depois de já ter avançado/dominado. */
  lapses: number;
  masteredAt?: number;
  /** Carimbo do merge de sync (LWW por questão). */
  updatedAt: number;
}

export interface CheatSheet {
  id: string;
  subjectId: SubjectId;
  title: string;
  subtitle: string;
  rows: { label: string; value: string; tip?: string }[];
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  topicTitle: string;
  difficulty: Difficulty;
  source: 'curada' | 'gerada' | 'importada' | 'propria' | 'prova_real';
  banca: string;
  statement: string;
  options: string[];
  optionImages?: (string | null)[];
  images?: string[];
  correctIndex: number;
  explanation: string;
  simuladoOnly?: boolean;
  lawRef?: string;
  examInfo?: {
    banca: string;
    orgao: string;
    ano: number;
    cargo: string;
    contestId?: string;
  };
}

export interface AnswerRecord {
  questionId: string;
  subjectId: SubjectId;
  /** topicId original da questão no banco (ex.: pt-3 genérico). */
  topicId: string;
  /**
   * topicId resolvido para o concurso ativo no momento da resposta
   * (ex.: pt-3 -> ibge-rec-pt-09 no IBGE, -> iprev-pt-base-09 no IPREV;
   * igual ao topicId quando não há mapeamento). Opcional: histórico
   * anterior a este campo não o tem e continua contando pelo topicId —
   * inclusive registros da versão que gravava o resolvido direto no
   * topicId. Consumidores de domínio devem usar
   * effectiveAnswerTopicId/aggregateAnswersByTopic (topicMastery.ts),
   * nunca assumir que o campo existe.
   */
  resolvedTopicId?: string;
  difficulty?: Difficulty;
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: number;
  timeSpentSec: number;
  attempts?: number;
  /** Já acertou esta questão alguma vez (XP nunca regride ao errar depois). */
  everCorrect?: boolean;
  errorReason?: ErrorReason;
}

export interface StudyEvent {
  id: string;
  type: 'answer' | 'simulado' | 'article' | 'book' | 'video' | 'flashcard' | 'topic' | 'essay' | 'session' | 'contest';
  subjectId: SubjectId | 'redacao' | 'geral';
  label: string;
  value?: number;
  success?: boolean;
  deviceId: string;
  timestamp: number;
}

export interface SyncedDeviceInfo {
  deviceId: string;
  label: string;
  platform: string;
  lastSeenAt: number;
}

/** Detalhe de uma questão dentro de um simulado finalizado (análise pós-simulado). */
export interface SimuladoQuestionDetail {
  questionId: string;
  subjectId: SubjectId;
  topicId: string;
  resolvedTopicId?: string;
  topicTitle?: string;
  module: ModuleType;
  weight: number;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  markedForReview?: boolean;
  timeSpentSec?: number;
  visits?: number;
}

export interface SimuladoRecord {
  id: string;
  title: string;
  mode: 'completo_80' | 'meio_40' | 'rapido_20' | 'materia';
  createdAt: number;
  durationSec: number;
  totalQuestions: number;
  geraisCorrect: number;
  geraisTotal: number;
  especificosCorrect: number;
  especificosTotal: number;
  score: number;
  maxScore: number;
  /**
   * Selo de corte. Registros antigos (IBGE/IPREV com mínimos 0/0 no
   * config da época) gravaram `true` sempre; a normalização do storage
   * recalcula este campo na leitura a partir dos agregados/detalhe
   * gravados sempre que o corte é determinável (ver readStoredCutoff em
   * simuladoAnalysis.ts). Quando não é determinável (sem contestId,
   * sem detalhe por disciplina, treino de um bloco só), o valor gravado
   * é mantido como está e a exibição deve usar
   * effectivePassedCutoff/effectivePassedCutoffForRecord (boolean |
   * null) em vez de ler este campo direto — null = sem leitura de
   * corte, não aprovado nem reprovado.
   */
  passedCutoff: boolean;
  /**
   * Valor original de passedCutoff quando a normalização o corrigiu
   * pelo recálculo. Preserva o registro como foi gravado (migração não
   * destrutiva); ausente se nunca houve correção.
   */
  passedCutoffAsRecorded?: boolean;
  bySubject: Partial<Record<SubjectId, { correct: number; total: number }>>;
  /** Concurso do simulado (ausente em registros antigos). */
  contestId?: string;
  /** Detalhe por questão p/ análise (ausente em registros antigos). */
  questionDetails?: SimuladoQuestionDetail[];
}

export interface TopicProgress {
  theoryDone: boolean;
  videoDone?: boolean;
  reviewDone: boolean;
  practiceDone: boolean;
  notes: string;
  reviewCount?: number;
  lastReviewedAt?: number;
  nextReviewAt?: number;
  updatedAt: number;
}

export interface EssayDraft {
  id: string;
  promptId: string;
  promptTitle: string;
  text: string;
  lineCount: number;
  scores: {
    abordagem: number;
    progressao: number;
    vocabulario: number;
    normaCulta: number;
  };
  enemScores?: {
    c1: number;
    c2: number;
    c3: number;
    c4: number;
    c5: number;
  };
  rubricType?: 'fgv' | 'enem';
  totalScore: number;
  updatedAt: number;
}

export interface StudySessionLog {
  id: string;
  date: string;
  subjectId: SubjectId | 'redacao' | 'geral';
  minutes: number;
  source?: 'pomodoro' | 'auto' | 'simulado';
  createdAt: number;
}

export interface DailyActivityCounters {
  questionsAnswered: number;
  questionsCorrect: number;
  studyMinutes: number;
  flashcardsReviewed: number;
}

export interface DailyActivity {
  date: string;
  questionsAnswered: number;
  questionsCorrect: number;
  studyMinutes: number;
  flashcardsReviewed?: number;
  /**
   * Contadores separados por aparelho (deviceId -> contadores daquele
   * aparelho no dia). Os campos acima são a soma de byDevice. No merge de
   * sync, cada aparelho entra pelo seu maior valor (max) e os aparelhos
   * somam entre si: dois aparelhos no mesmo dia somam, e o mesmo aparelho
   * sincronizando duas vezes não duplica. Totais antigos sem byDevice são
   * atribuídos ao balde compartilhado 'legacy' na normalização.
   */
  byDevice?: Record<string, DailyActivityCounters>;
}

export interface AppSettings {
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  onlyRealAndLawQuestions: boolean;
  autoShowExplanation: boolean;
  speechRate: number;
  simuladoMinutesPerQuestion: number;
}

export type KanbanTaskStage = 'todo' | 'p25' | 'p50' | 'p75' | 'done';

export interface KanbanTaskItem {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  stage: KanbanTaskStage;
  subjectId?: SubjectId | 'redacao' | 'geral';
  contestId?: string;
  updatedAt: number;
}

export interface UserStudyState {
  version: number;
  updatedAt: number;
  activeContestId: string;
  contests: ContestProfile[];
  answers: Record<string, AnswerRecord>;
  favorites: string[];
  topicProgress: Record<string, TopicProgress>;
  readArticles: string[];
  articleNotes: Record<string, string>;
  questionNotes?: Record<string, string>;
  readBooks: string[];
  bookReadChapters: Record<string, number[]>;
  favoriteBooks: string[];
  customBooks: BookResource[];
  vadeHighlights?: Record<string, 'yellow' | 'green' | 'blue'>;
  readVadeArticles?: string[];
  favoriteVadeArticles?: string[];
  watchedVideos: string[];
  favoriteVideos: string[];
  videoNotes: Record<string, string>;
  customVideos: VideoLesson[];
  customQuestions: Question[];
  customFlashcards: Flashcard[];
  flashcardProgress: Record<string, FlashcardProgress>;
  /**
   * Fila de revisão espaçada das questões erradas (reviewQueue.ts).
   * Opcional: estado antigo não tem o campo e a normalização materializa
   * as entradas a partir das respostas erradas (vencimento derivado de
   * answeredAt + 1 dia), sem perder o caderno de erros existente.
   */
  questionReview?: Record<string, QuestionReviewProgress>;
  simulados: SimuladoRecord[];
  essays: EssayDraft[];
  studySessions: StudySessionLog[];
  dailyActivity: Record<string, DailyActivity>;
  eventLog: StudyEvent[];
  devices: Record<string, SyncedDeviceInfo>;
  dailyGoalQuestions: number;
  dailyGoalMinutes: number;
  settings?: AppSettings;
  kanbanTasks?: KanbanTaskItem[];
  completedDriveIds?: string[];
  completedEnemUnitItems?: string[];
  /**
   * Tombstones/presença para o merge de sync: chave `${colecao}:${id}` ->
   * epoch ms da última mudança de presença do item (marcar OU desmarcar,
   * criar OU excluir, editar/excluir nota). Sem isso, o merge por união
   * ressuscitava o que foi desfavoritado/desmarcado em outro aparelho.
   * Estado antigo sem o campo = comportamento anterior (união). O mapa é
   * podado para os carimbos mais recentes (ver storage.ts).
   */
  syncPresenceAt?: Record<string, number>;
}

export type SyncBackendMode = 'github_gist' | 'github_repo' | 'custom_api';

export interface CloudBackendConfig {
  mode: SyncBackendMode;
  token: string;
  username: string;
  avatarUrl: string;
  name: string;
  gistId: string | null;
  repoFullName?: string; // e.g., "Mikael-Shumacher/bcb-2026-dados"
  apiBaseUrl?: string;   // e.g., "https://meu-servidor.onrender.com"
  lastSyncedAt: number | null;
  pendingChanges: number;
}

export type MainSection = 'painel' | 'estudar' | 'questoes' | 'revisar';
export type StudySubTab = 'livros' | 'videos' | 'redacao';
export type QuestionsSubTab = 'treino' | 'simulados';
export type ReviewSubTab = 'checklist' | 'hoje' | 'flashcards' | 'agenda' | 'decorebas';
export type DashboardSubTab = 'hoje' | 'evolucao' | 'progressao' | 'plano';
