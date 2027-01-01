/**
 * Gera src/data/materialsIndex.ts: um índice LEVE (id, disciplina, título,
 * tópico e nº de capítulos) das apostilas, livros e videoaulas.
 *
 * Por quê: App.tsx e services/analyticsEngine.ts só precisam desses
 * metadados (contagens, recomendações e toggles de leitura). Importar
 * studyLibrary.ts nesses módulos arrastava todas as apostilas (~780 KB)
 * para o bundle inicial. Com o índice, o conteúdo completo só é baixado
 * quando o usuário abre as telas de estudo (chunks lazy).
 *
 * Rode `npm run gerar-indice` sempre que adicionar/remover apostilas,
 * livros ou vídeos. `npm run verificar` falha se o índice estiver
 * desatualizado em relação aos dados reais.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BOOK_RESOURCES, INITIAL_VIDEOS, STUDY_ARTICLES } from '../src/data/studyLibrary';
import { FOCUSED_VIDEO_LESSONS } from '../src/data/focusedStudyAdditions';

const articles = STUDY_ARTICLES.map((a) => ({
  id: a.id,
  subjectId: a.subjectId,
  title: a.title,
  ...(a.topicId ? { topicId: a.topicId } : {}),
}));

const books = BOOK_RESOURCES.map((b) => ({
  id: b.id,
  subjectId: b.subjectId,
  chapterCount: b.offlineChapters?.length ?? 0,
}));

// alsoTopicIds entra no índice para o Edital saber quais tópicos têm
// videoaula sem importar studyLibrary inteiro (2,7 MB) só para isso.
const videos = INITIAL_VIDEOS.map((v) => ({
  id: v.id,
  subjectId: v.subjectId,
  ...(v.topicId ? { topicId: v.topicId } : {}),
  ...(v.alsoTopicIds?.length ? { alsoTopicIds: v.alsoTopicIds } : {}),
}));

const focusedVideos = FOCUSED_VIDEO_LESSONS.map((v) => ({
  id: v.id,
  subjectId: v.subjectId,
  ...(v.topicId ? { topicId: v.topicId } : {}),
  ...(v.alsoTopicIds?.length ? { alsoTopicIds: v.alsoTopicIds } : {}),
}));

const body = `// ARQUIVO GERADO — não edite manualmente.
// Rode \`npm run gerar-indice\` após alterar apostilas, livros ou vídeos.
// \`npm run verificar\` confere se este índice está em sincronia com os dados.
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

export const ARTICLE_INDEX: ArticleIndexEntry[] = ${JSON.stringify(articles, null, 2)};

export const BOOK_INDEX: BookIndexEntry[] = ${JSON.stringify(books, null, 2)};

export const VIDEO_INDEX: VideoIndexEntry[] = ${JSON.stringify(videos, null, 2)};

export const FOCUSED_VIDEO_INDEX: VideoIndexEntry[] = ${JSON.stringify(focusedVideos, null, 2)};
`;

const outPath = join(process.cwd(), 'src', 'data', 'materialsIndex.ts');
writeFileSync(outPath, body, 'utf8');
console.log(
  `materialsIndex.ts gerado: ${articles.length} apostilas, ${books.length} livros, ` +
    `${videos.length} vídeos + ${focusedVideos.length} vídeos focados.`
);
