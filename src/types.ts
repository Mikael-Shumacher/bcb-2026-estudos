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
  | 'seguranca_institucional';

export type ModuleType = 'gerais' | 'especificos';

export type Difficulty = 'facil' | 'medio' | 'dificil';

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

export interface StudyArticle {
  id: string;
  subjectId: SubjectId | 'redacao';
  title: string;
  subtitle: string;
  readTimeMin: number;
  tags: string[];
  sections: {
    heading: string;
    body: string;
    keyPoints?: string[];
    callout?: string;
  }[];
}

export interface BookResource {
  id: string;
  subjectId: SubjectId | 'redacao';
  title: string;
  author: string;
  type: 'legislacao' | 'manual_oficial' | 'livro_referencia' | 'apostila';
  description: string;
  url: string;
  offlineExcerpt: string;
}

export interface VideoLesson {
  id: string;
  youtubeId: string;
  subjectId: SubjectId | 'redacao';
  title: string;
  channel: string;
  topicTag: string;
  durationHint: string;
  isCustom?: boolean;
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  topicTitle: string;
  difficulty: Difficulty;
  source: 'curada' | 'gerada' | 'importada' | 'propria';
  banca: string;
  statement: string;
  options: [string, string, string, string, string];
  correctIndex: number;
  explanation: string;
  lawRef?: string;
}

export interface AnswerRecord {
  questionId: string;
  subjectId: SubjectId;
  topicId: string;
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: number; // epoch ms
  timeSpentSec: number;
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
  passedCutoff: boolean;
  bySubject: Partial<Record<SubjectId, { correct: number; total: number }>>;
}

export interface TopicProgress {
  theoryDone: boolean;
  reviewDone: boolean;
  practiceDone: boolean;
  notes: string;
  updatedAt: number;
}

export interface EssayDraft {
  id: string;
  promptId: string;
  promptTitle: string;
  text: string;
  lineCount: number;
  scores: {
    abordagem: number; // 0..21
    progressao: number; // 0..21
    vocabulario: number; // 0..6
    normaCulta: number; // 0..12
  };
  totalScore: number;
  updatedAt: number;
}

export interface StudySessionLog {
  id: string;
  date: string; // YYYY-MM-DD
  subjectId: SubjectId | 'redacao' | 'geral';
  minutes: number;
  createdAt: number;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  questionsAnswered: number;
  questionsCorrect: number;
  studyMinutes: number;
}

export interface UserStudyState {
  version: number;
  updatedAt: number;
  answers: Record<string, AnswerRecord>;
  favorites: string[];
  topicProgress: Record<string, TopicProgress>;
  readArticles: string[];
  watchedVideos: string[];
  videoNotes: Record<string, string>;
  customVideos: VideoLesson[];
  customQuestions: Question[];
  simulados: SimuladoRecord[];
  essays: EssayDraft[];
  studySessions: StudySessionLog[];
  dailyActivity: Record<string, DailyActivity>;
  dailyGoalQuestions: number;
  dailyGoalMinutes: number;
}

export interface GitHubAuthConfig {
  token: string;
  username: string;
  avatarUrl: string;
  name: string;
  gistId: string | null;
  lastSyncedAt: number | null;
}

export type ActiveTab =
  | 'dashboard'
  | 'questoes'
  | 'simulados'
  | 'estudos'
  | 'videos'
  | 'edital'
  | 'redacao';
