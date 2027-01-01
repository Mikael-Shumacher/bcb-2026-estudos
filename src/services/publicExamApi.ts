import { Question, SubjectId } from '../types';
import { LETTERS } from './shared';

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
  files?: string[];
  alternativesIntroduction?: string | null;
  correctAlternative: string;
  alternatives: EnemApiAlternative[];
}

export type EnemDisciplineFilter =
  | 'all'
  | 'linguagens'
  | 'ingles'
  | 'ciencias-humanas'
  | 'ciencias-natureza'
  | 'matematica';

function mapEnemDiscipline(
  discipline: string,
  language: string | null | undefined,
  context: string
): { subjectId: SubjectId; topicId: string; topicTitle: string } {
  if (language === 'ingles') {
    return {
      subjectId: 'ingles',
      topicId: 'ing-1',
      topicTitle: 'Língua Inglesa — Leitura e Interpretação (ENEM/INEP)',
    };
  }
  if (discipline === 'linguagens') {
    return {
      subjectId: 'portugues',
      topicId: 'pt-1',
      topicTitle: 'Interpretação e Linguagens (ENEM/INEP)',
    };
  }
  if (discipline === 'matematica') {
    return {
      subjectId: 'rlm',
      topicId: 'rlm-1',
      topicTitle: 'Matemática e Raciocínio Lógico (ENEM/INEP)',
    };
  }
  const lower = context.toLowerCase();
  if (discipline === 'ciencias-natureza') {
    const isChem = /(mol\b|molar|átomo|estequiom|ph\b|poh\b|ácido|reaç[ãõ]|orgânic|carbono|soluç[ãõ]|entalpia|eletroquím|oxidaç|hidrocarbonet|ligação covalente|iônic|tabela periódica)/.test(lower);
    if (isChem) {
      return {
        subjectId: 'quimica',
        topicId: 'qui-1',
        topicTitle: 'Química — Ciências da Natureza (ENEM/INEP)',
      };
    }
    const isBio = /(célula|dna\b|rna\b|genétic|ecolog|espécie|bactér|vírus|enzima|fotossínt|fisiolog|vacina|soro|cromossom|gene\b|mitose|meiose|bioma|ciclo do nitrog)/.test(lower);
    if (isBio) {
      return {
        subjectId: 'biologia',
        topicId: 'bio-1',
        topicTitle: 'Biologia — Ciências da Natureza (ENEM/INEP)',
      };
    }
    return {
      subjectId: 'fisica',
      topicId: 'fis-1',
      topicTitle: 'Física — Ciências da Natureza (ENEM/INEP)',
    };
  }
  const isGeo = /(clima|relevo|bioma|migraç|urbanizaç|cartograf|geopol|ibge|agricultura|solo|bacia hidro|latitude|longitude|escala cartogr)/.test(lower);
  if (isGeo) {
    return {
      subjectId: 'geografia_geral',
      topicId: 'geo-1',
      topicTitle: 'Geografia e Atualidades (ENEM/INEP)',
    };
  }
  return {
    subjectId: 'humanas_filosofia',
    topicId: 'hum-1',
    topicTitle: 'Ciências Humanas, História e Filosofia (ENEM/INEP)',
  };
}

function extractMarkdownImages(txt: string): string[] {
  const urls: string[] = [];
  const regex = /!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(txt)) !== null) {
    if (m[1]) urls.push(m[1].trim());
  }
  return urls;
}

function cleanMarkdown(txt: string): string {
  return txt
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function mapRawEnemItem(item: EnemApiQuestion): Question | null {
  if (!item.alternatives || item.alternatives.length < 4) return null;

  const hasAnyAltImg = item.alternatives.some((a) => Boolean(a.file?.trim()));
  const optionImages = hasAnyAltImg
    ? item.alternatives.map((a) => a.file?.trim() || null)
    : undefined;

  const opts = item.alternatives.map((a, idx) => {
    const cleaned = a.text ? cleanMarkdown(a.text) : '';
    if (cleaned) return cleaned;
    if (a.file?.trim()) {
      return `Figura da alternativa ${a.letter || LETTERS[idx] || String(idx + 1)}`;
    }
    return '';
  });
  if (opts.some((o) => !o)) return null;

  const correctIdx = item.alternatives.findIndex(
    (a) => a.isCorrect || a.letter === item.correctAlternative
  );
  if (correctIdx < 0) return null;

  const images = Array.from(
    new Set(
      [
        ...(Array.isArray(item.files) ? item.files : []),
        ...extractMarkdownImages(item.context ?? ''),
        ...extractMarkdownImages(item.alternativesIntroduction ?? ''),
      ]
        .map((u) => (typeof u === 'string' ? u.trim() : ''))
        .filter((u) => /^https?:\/\//i.test(u))
    )
  );

  const ctx = item.context ? cleanMarkdown(item.context) : '';
  const intro = item.alternativesIntroduction ? cleanMarkdown(item.alternativesIntroduction) : '';
  const combinedStmt = [ctx, intro].filter(Boolean).join('\n\n');
  const minLen = images.length > 0 || hasAnyAltImg ? 10 : 25;
  if (combinedStmt.length < minLen) return null;

  const mapped = mapEnemDiscipline(item.discipline, item.language, combinedStmt);

  return {
    id: `ENEM-${item.year}-Q${item.index}`,
    subjectId: mapped.subjectId,
    topicId: mapped.topicId,
    topicTitle: mapped.topicTitle,
    difficulty: 'medio',
    source: 'importada',
    banca: `INEP / ENEM ${item.year}`,
    statement: `(INEP • ENEM ${item.year} — Questão ${item.index}) ${combinedStmt}`,
    options: opts,
    ...(optionImages ? { optionImages } : {}),
    ...(images.length > 0 ? { images } : {}),
    correctIndex: correctIdx,
    explanation: `Questão oficial do ENEM ${item.year} (API pública api.enem.dev). Gabarito oficial: alternativa ${item.correctAlternative}.`,
    lawRef: `Prova Oficial ENEM ${item.year} • Q.${item.index}`,
    examInfo: {
      banca: 'INEP / ENEM',
      orgao: 'MEC / INEP',
      ano: item.year,
      cargo: 'Ensino Médio / Vestibular',
      contestId: 'enem-2026',
    },
  };
}

function fetchWithTimeout(url: string, init?: RequestInit, timeoutMs = 20000): Promise<Response> {
  const signal = typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal
    ? AbortSignal.timeout(timeoutMs)
    : undefined;
  return fetch(url, { ...init, ...(signal ? { signal } : {}) });
}

export async function fetchEnemPublicQuestions(params: {
  year: number;
  discipline: EnemDisciplineFilter;
  limit: number;
  offset?: number;
}): Promise<Question[]> {
  const { year, discipline, limit, offset = 0 } = params;
  const fetchLimit = Math.min(50, Math.max(limit * 2, 20));
  const out: Question[] = [];
  const seenIds = new Set<string>();
  // Paginar até juntar `limit` questões da disciplina: uma única página
  // fazia a 2ª importação dizer "nenhuma nova" com a prova cheia de itens.
  for (let page = 0; page < 6 && out.length < limit; page++) {
    const pageOffset = offset + page * fetchLimit;
    const url = `https://api.enem.dev/v1/exams/${year}/questions?limit=${fetchLimit}&offset=${pageOffset}`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) {
      throw new Error(`API ENEM retornou status ${res.status}`);
    }
    const data = (await res.json()) as { questions?: EnemApiQuestion[] };
    const rawList = data.questions || [];
    if (rawList.length === 0) break;
    for (const item of rawList) {
      if (out.length >= limit) break;
      if (!item || typeof item !== 'object') continue;
      if (discipline === 'ingles') {
        if (item.language !== 'ingles') continue;
      } else if (discipline === 'linguagens') {
        if (item.language && item.language !== 'portugues') continue;
        if (item.discipline !== 'linguagens') continue;
      } else if (discipline === 'all') {
        if (item.language && item.language !== 'portugues' && item.language !== 'ingles') continue;
      } else {
        if (item.discipline !== discipline) continue;
      }
      const mapped = mapRawEnemItem(item);
      if (mapped && !seenIds.has(mapped.id)) {
        seenIds.add(mapped.id);
        out.push(mapped);
      }
    }
    if (rawList.length < fetchLimit) break;
  }
  return out;
}

export async function repairExistingEnemImages(
  questions: Question[]
): Promise<{ updated: Question[]; fixedCount: number }> {
  const candidates: { idx: number; year: number; qNum: number }[] = [];
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const hasImg = (q.images && q.images.length > 0) || (q.optionImages && q.optionImages.some(Boolean));
    if (hasImg) continue;
    const match = /^ENEM-(\d{4})-Q(\d+)$/.exec(q.id);
    if (match) {
      candidates.push({ idx: i, year: Number(match[1]), qNum: Number(match[2]) });
    }
  }

  if (candidates.length === 0) {
    return { updated: questions, fixedCount: 0 };
  }

  const batch = candidates.slice(0, 30);
  const updated = [...questions];
  let fixedCount = 0;

  for (let start = 0; start < batch.length; start += 5) {
    const chunk = batch.slice(start, start + 5);
    await Promise.all(
      chunk.map(async ({ idx, year, qNum }) => {
        try {
          const res = await fetchWithTimeout(`https://api.enem.dev/v1/exams/${year}/questions/${qNum}`);
          if (!res.ok) return;
          const raw = (await res.json()) as EnemApiQuestion;
          const rebuilt = mapRawEnemItem(raw);
          if (!rebuilt) return;
          const foundMedia =
            (rebuilt.images && rebuilt.images.length > 0) ||
            (rebuilt.optionImages && rebuilt.optionImages.some(Boolean));
          if (foundMedia) {
            updated[idx] = {
              ...updated[idx],
              images: rebuilt.images,
              optionImages: rebuilt.optionImages,
              options: rebuilt.options,
              correctIndex: rebuilt.correctIndex,
            };
            fixedCount++;
          }
        } catch {
          // keep existing item if network fails
        }
      })
    );
  }

  return { updated, fixedCount };
}

export async function fetchExternalQuestionsApi(params: {
  endpointUrl: string;
  apiKey?: string;
  targetSubjectId: SubjectId;
  defaultBanca?: string;
}): Promise<Question[]> {
  const url = params.endpointUrl.trim();
  if (!url) throw new Error('Informe a URL do endpoint da API ou JSON.');

  const headers: Record<string, string> = { Accept: 'application/json' };
  const key = params.apiKey?.trim();
  if (key) {
    headers['Authorization'] = `Bearer ${key}`;
    headers['x-api-key'] = key;
  }

  const res = await fetchWithTimeout(url, { headers });
  if (!res.ok) {
    throw new Error(`A API retornou HTTP ${res.status}`);
  }
  const json = (await res.json()) as unknown;
  const rawArr: Record<string, unknown>[] = Array.isArray(json)
    ? json
    : Array.isArray((json as Record<string, unknown>)?.questions)
      ? ((json as Record<string, unknown>).questions as Record<string, unknown>[])
      : Array.isArray((json as Record<string, unknown>)?.data)
        ? ((json as Record<string, unknown>).data as Record<string, unknown>[])
        : Array.isArray((json as Record<string, unknown>)?.items)
          ? ((json as Record<string, unknown>).items as Record<string, unknown>[])
          : [];

  const out: Question[] = [];
  const stamp = Date.now().toString(36);
  rawArr.forEach((item, idx) => {
    if (!item || typeof item !== 'object') return;
    const stmt = String(item.statement ?? item.enunciado ?? item.pergunta ?? item.text ?? '').trim();
    const rawOpts = item.options ?? item.alternativas ?? item.choices;
    let opts: string[] = [];
    if (Array.isArray(rawOpts)) {
      opts = rawOpts
        .map((o) =>
          typeof o === 'string'
            ? o
            : String((o as Record<string, unknown>)?.text ?? (o as Record<string, unknown>)?.texto ?? '')
        )
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (rawOpts && typeof rawOpts === 'object') {
      // Só minúsculas OU maiúsculas: juntar as duas duplicava as opções.
      const record = rawOpts as Record<string, unknown>;
      const keys = ['a', 'b', 'c', 'd', 'e'].some((k) => typeof record[k] === 'string')
        ? ['a', 'b', 'c', 'd', 'e']
        : ['A', 'B', 'C', 'D', 'E'];
      opts = keys
        .map((k) => record[k])
        .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
        .map((v) => v.trim());
    }
    if (!stmt || opts.length < 4 || opts.length > 5) return;

    const rawImages = item.images ?? item.files ?? item.image ?? item.imagem;
    const images: string[] = Array.isArray(rawImages)
      ? rawImages.filter((u): u is string => typeof u === 'string' && /^(https?:|data:image\/)/i.test(u.trim()))
      : typeof rawImages === 'string' && /^(https?:|data:image\/)/i.test(rawImages.trim())
        ? [rawImages.trim()]
        : [];

    let correctIndex = 0;
    const rawGab = item.correctIndex ?? item.gabarito ?? item.resposta ?? item.correctAlternative;
    if (typeof rawGab === 'number' && Number.isInteger(rawGab) && rawGab >= 0 && rawGab < opts.length) {
      correctIndex = rawGab;
    } else if (typeof rawGab === 'string') {
      const letterIdx = ['A', 'B', 'C', 'D', 'E'].indexOf(rawGab.trim().toUpperCase());
      if (letterIdx >= 0 && letterIdx < opts.length) correctIndex = letterIdx;
    }

    const banca = String(item.banca ?? params.defaultBanca ?? 'API Concursos').trim();
    const ano = Number(item.ano ?? item.year ?? 2025) || 2025;
    out.push({
      id: String(item.id ?? `EXT-${stamp}-${idx + 1}`),
      subjectId: params.targetSubjectId,
      topicId: `${params.targetSubjectId}-api`,
      topicTitle: String(item.topicTitle ?? item.assunto ?? item.materia ?? `${banca} (${ano})`),
      difficulty: 'medio',
      source: 'importada',
      banca: `${banca} (${ano})`,
      statement: stmt.startsWith('(') ? stmt : `(${banca} • ${ano}) ${stmt}`,
      options: opts,
      ...(images.length > 0 ? { images } : {}),
      correctIndex,
      explanation: String(
        item.explanation ??
          item.comentario ??
          `Questão importada via API (${banca} • ${ano}). Gabarito: ${LETTERS[correctIndex]}.`
      ),
      lawRef: String(item.lawRef ?? `${banca} • ${ano}`),
    });
  });

  return out;
}
