import { Question, SubjectId } from '../types';

export interface EnemApiAlternative {
  letter: string;
  text: string | null;
  file?: string | null;
  isCorrect: boolean;
}

export interface EnemApiQuestion {
  title: string;
  index: number;
  discipline: string;
  language?: string | null;
  year: number;
  context?: string | null;
  alternativesIntroduction?: string | null;
  correctAlternative: string;
  alternatives: EnemApiAlternative[];
}

export type EnemDisciplineFilter = 'all' | 'linguagens' | 'ciencias-humanas' | 'matematica';

function mapEnemDiscipline(discipline: string, context: string): { subjectId: SubjectId; topicId: string; topicTitle: string } {
  if (discipline === 'linguagens') {
    return { subjectId: 'portugues', topicId: 'pt-1', topicTitle: 'Interpretação e Linguagens (ENEM/INEP)' };
  }
  if (discipline === 'matematica') {
    return { subjectId: 'rlm', topicId: 'rlm-1', topicTitle: 'Matemática e Raciocínio Lógico (ENEM/INEP)' };
  }
  const lower = context.toLowerCase();
  const isGeo = /(clima|relevo|bioma|migraç|urbanizaç|cartograf|geopol|ibge|agricultura|solo|bacia hidro)/.test(lower);
  if (isGeo) {
    return { subjectId: 'geografia_geral', topicId: 'geo-1', topicTitle: 'Geografia e Atualidades (ENEM/INEP)' };
  }
  return { subjectId: 'historia_geo_ma', topicId: 'hgm-1', topicTitle: 'Ciências Humanas e História (ENEM/INEP)' };
}

function cleanMarkdown(txt: string): string {
  return txt
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function fetchEnemPublicQuestions(params: {
  year: number;
  discipline: EnemDisciplineFilter;
  limit: number;
  offset?: number;
}): Promise<Question[]> {
  const { year, discipline, limit, offset = 0 } = params;
  const fetchLimit = Math.min(50, Math.max(limit * 2, 20));
  const url = `https://api.enem.dev/v1/exams/${year}/questions?limit=${fetchLimit}&offset=${offset}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API ENEM retornou status ${res.status}`);
  }
  const data = (await res.json()) as { questions?: EnemApiQuestion[] };
  const rawList = data.questions || [];

  const out: Question[] = [];
  for (const item of rawList) {
    if (out.length >= limit) break;
    // Skip foreign language items (ingles/espanhol) so all Linguagens questions are Português
    if (item.language && item.language !== 'portugues') continue;
    if (discipline !== 'all' && item.discipline !== discipline) continue;
    if (!item.alternatives || item.alternatives.length < 4) continue;

    const opts = item.alternatives.map((a) => (a.text ? cleanMarkdown(a.text) : '')).filter(Boolean);
    if (opts.length !== item.alternatives.length) continue;

    const correctIdx = item.alternatives.findIndex((a) => a.isCorrect || a.letter === item.correctAlternative);
    if (correctIdx < 0) continue;

    const ctx = item.context ? cleanMarkdown(item.context) : '';
    const intro = item.alternativesIntroduction ? cleanMarkdown(item.alternativesIntroduction) : '';
    const combinedStmt = [ctx, intro].filter(Boolean).join('\n\n');
    if (combinedStmt.length < 25) continue;

    const mapped = mapEnemDiscipline(item.discipline, combinedStmt);

    out.push({
      id: `ENEM-${item.year}-Q${item.index}`,
      subjectId: mapped.subjectId,
      topicId: mapped.topicId,
      topicTitle: mapped.topicTitle,
      difficulty: 'medio',
      source: 'importada',
      banca: `INEP / ENEM ${item.year}`,
      statement: `(INEP • ENEM ${item.year} — Questão ${item.index}) ${combinedStmt}`,
      options: opts,
      correctIndex: correctIdx,
      explanation: `Questão oficial do ENEM ${item.year} (API pública api.enem.dev). Gabarito oficial: alternativa ${item.correctAlternative}.`,
      lawRef: `Prova Oficial ENEM ${item.year} • Q.${item.index}`,
      examInfo: {
        banca: 'INEP / ENEM',
        orgao: 'MEC / INEP',
        ano: item.year,
        cargo: 'Ensino Médio / Base Geral',
        contestId: 'all',
      },
    });
  }

  return out;
}
