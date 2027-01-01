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

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function mapRawEnemItem(item: EnemApiQuestion): Question | null {
  // Resposta inesperada da API (null, string, número onde devia ser
  // texto/array) descarta o item — nunca derruba a importação inteira.
  if (!item || typeof item !== 'object') return null;
  if (!Number.isInteger(item.year) || item.year < 1998 || item.year > 2100) return null;
  if (!Number.isInteger(item.index) || item.index < 1 || item.index > 999) return null;
  if (!Array.isArray(item.alternatives)) return null;
  if (item.alternatives.length < 4 || item.alternatives.length > 5) return null;
  if (item.alternatives.some((a) => !a || typeof a !== 'object')) return null;

  const hasAnyAltImg = item.alternatives.some((a) => Boolean(asString(a.file).trim()));
  const optionImages = hasAnyAltImg
    ? item.alternatives.map((a) => asString(a.file).trim() || null)
    : undefined;

  const opts = item.alternatives.map((a, idx) => {
    const cleaned = asString(a.text) ? cleanMarkdown(asString(a.text)) : '';
    if (cleaned) return cleaned;
    if (asString(a.file).trim()) {
      return `Figura da alternativa ${asString(a.letter) || LETTERS[idx] || String(idx + 1)}`;
    }
    return '';
  });
  if (opts.some((o) => !o)) return null;

  // Gabarito oficial (correctAlternative) manda; isCorrect só decide se a
  // letra não casar com nenhuma alternativa. Divergência entre os dois
  // marcava a alternativa errada como correta.
  const correctLetter = asString(item.correctAlternative).trim().toUpperCase();
  let correctIdx = item.alternatives.findIndex(
    (a) => asString(a.letter).trim().toUpperCase() === correctLetter && correctLetter !== ''
  );
  if (correctIdx < 0) correctIdx = item.alternatives.findIndex((a) => a.isCorrect === true);
  if (correctIdx < 0) return null;

  const images = Array.from(
    new Set(
      [
        ...(Array.isArray(item.files) ? item.files : []),
        ...extractMarkdownImages(asString(item.context)),
        ...extractMarkdownImages(asString(item.alternativesIntroduction)),
      ]
        .map((u) => (typeof u === 'string' ? u.trim() : ''))
        .filter((u) => /^https?:\/\//i.test(u))
    )
  );

  const ctx = asString(item.context) ? cleanMarkdown(asString(item.context)) : '';
  const intro = asString(item.alternativesIntroduction)
    ? cleanMarkdown(asString(item.alternativesIntroduction))
    : '';
  const combinedStmt = [ctx, intro].filter(Boolean).join('\n\n');
  const minLen = images.length > 0 || hasAnyAltImg ? 10 : 25;
  if (combinedStmt.length < minLen) return null;

  const mapped = mapEnemDiscipline(asString(item.discipline), item.language, combinedStmt);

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
    explanation: `Questão oficial do ENEM ${item.year} (API pública api.enem.dev). Gabarito oficial: alternativa ${LETTERS[correctIdx]}.`,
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
  const { year, discipline } = params;
  const limit = Number.isFinite(params.limit) ? Math.max(0, Math.floor(params.limit)) : 0;
  const offset = Number.isFinite(params.offset) ? Math.max(0, Math.floor(params.offset ?? 0)) : 0;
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
    const data = (await res.json()) as { questions?: EnemApiQuestion[] } | null;
    const rawList = Array.isArray(data?.questions) ? data.questions : [];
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
  if (!Array.isArray(questions)) return { updated: questions, fixedCount: 0 };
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
          // API devolvendo outra questão não pode sobrescrever opções e
          // gabarito desta com os de outra prova.
          if (!rebuilt || rebuilt.id !== `ENEM-${year}-Q${qNum}`) return;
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
  const usedIds = new Set<string>();
  rawArr.forEach((item, idx) => {
    if (!item || typeof item !== 'object') return;
    const rawStmt = item.statement ?? item.enunciado ?? item.pergunta ?? item.text;
    const stmt = typeof rawStmt === 'string' ? rawStmt.trim() : '';
    const rawOpts = item.options ?? item.alternativas ?? item.choices;
    // Opção vazia/ausente NÃO pode ser filtrada: as letras seguintes
    // deslocariam e o gabarito passaria a apontar para outra alternativa.
    // Item assim é descartado inteiro.
    let opts: string[] = [];
    if (Array.isArray(rawOpts)) {
      const mapped = rawOpts.map((o) =>
        typeof o === 'string'
          ? o.trim()
          : typeof (o as Record<string, unknown>)?.text === 'string'
            ? ((o as Record<string, unknown>).text as string).trim()
            : typeof (o as Record<string, unknown>)?.texto === 'string'
              ? ((o as Record<string, unknown>).texto as string).trim()
              : ''
      );
      if (mapped.some((o) => !o)) return;
      opts = mapped;
    } else if (rawOpts && typeof rawOpts === 'object') {
      const record = rawOpts as Record<string, unknown>;
      const lower = ['a', 'b', 'c', 'd', 'e'];
      const upper = ['A', 'B', 'C', 'D', 'E'];
      const keys = lower.some((k) => k in record) ? lower : upper;
      const present = keys.filter((k) => k in record);
      // Sequência tem de ser a-d (e opcional): buraco no meio desloca o gabarito.
      if (present.join('') !== keys.slice(0, present.length).join('')) return;
      const mapped = present.map((k) =>
        typeof record[k] === 'string' ? (record[k] as string).trim() : ''
      );
      if (mapped.some((o) => !o)) return;
      opts = mapped;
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
      const letterIdx = (LETTERS as readonly string[]).indexOf(rawGab.trim().toUpperCase());
      if (letterIdx >= 0 && letterIdx < opts.length) correctIndex = letterIdx;
    }

    const banca = String(item.banca ?? params.defaultBanca ?? 'API Concursos').trim() || 'API Concursos';
    const anoRaw = Number(item.ano ?? item.year ?? 2025);
    const ano = Number.isInteger(anoRaw) && anoRaw >= 1900 && anoRaw <= 2100 ? anoRaw : 2025;
    // Id vazio/duplicado quebra dedupe e progresso por questão: regenera.
    let id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `EXT-${stamp}-${idx + 1}`;
    if (usedIds.has(id)) id = `${id}-${idx + 1}`;
    usedIds.add(id);
    out.push({
      id,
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
