import { Question, SubjectId } from '../types';
import { fetchWithTimeout as sharedFetchWithTimeout, LETTERS, stripUnsafeTextControls } from './shared';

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

// Tetos anti-lixo p/ payload externo: nada de questão de MBs, milhares de
// itens ou "[object Object]" gravados silenciosamente no banco local.
const MAX_STATEMENT_CHARS = 30_000;
const MAX_OPTION_CHARS = 5_000;
const MAX_EXTERNAL_ITEMS = 1_000;
const MAX_IMAGES = 8;

/** Texto limpo de campo externo: só string, sem controles/bidi, com teto. */
function cleanExternalText(value: unknown, maxChars: number): string {
  return stripUnsafeTextControls(asString(value)).trim().slice(0, maxChars);
}

/**
 * URL de imagem aceitável: https/http ou data:image raster (sem SVG, que
 * pode carregar script) com teto de tamanho. javascript:/data:text/html
 * e base64 de MBs são descartados.
 */
function safeImageUrl(value: unknown): string | null {
  const url = asString(value).trim();
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url.length <= 2048 ? url : null;
  if (/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(url)) {
    return url.length <= 700_000 ? url : null;
  }
  return null;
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

  // Letras têm de ser exatamente A-D/A-E (em qualquer ordem vinda da API):
  // fora de ordem, o gabarito por letra apontava p/ posição exibida com
  // outra letra; duplicada/ausente torna o gabarito ambíguo. Ordena por letra.
  const letters = item.alternatives.map((a) => asString(a.letter).trim().toUpperCase());
  const expectedLetters = LETTERS.slice(0, item.alternatives.length);
  if ([...letters].sort().join('') !== expectedLetters.join('')) return null;
  const alternatives = [...item.alternatives].sort(
    (a, b) => letters[item.alternatives.indexOf(a)].localeCompare(letters[item.alternatives.indexOf(b)])
  );

  const hasAnyAltImg = alternatives.some((a) => Boolean(safeImageUrl(a.file)));
  const optionImages = hasAnyAltImg
    ? alternatives.map((a) => safeImageUrl(a.file))
    : undefined;

  const opts = alternatives.map((a, idx) => {
    const cleaned = asString(a.text) ? cleanMarkdown(stripUnsafeTextControls(asString(a.text))) : '';
    if (cleaned) return cleaned.slice(0, MAX_OPTION_CHARS);
    if (safeImageUrl(a.file)) {
      return `Figura da alternativa ${LETTERS[idx] || String(idx + 1)}`;
    }
    return '';
  });
  if (opts.some((o) => !o)) return null;

  // Gabarito oficial (correctAlternative) manda; isCorrect só decide se a
  // letra não casar com nenhuma alternativa. Divergência entre os dois
  // marcava a alternativa errada como correta.
  const correctLetter = asString(item.correctAlternative).trim().toUpperCase();
  let correctIdx = alternatives.findIndex(
    (a) => asString(a.letter).trim().toUpperCase() === correctLetter && correctLetter !== ''
  );
  if (correctIdx < 0) correctIdx = alternatives.findIndex((a) => a.isCorrect === true);
  if (correctIdx < 0) return null;

  const images = Array.from(
    new Set(
      [
        ...(Array.isArray(item.files) ? item.files : []),
        ...extractMarkdownImages(asString(item.context)),
        ...extractMarkdownImages(asString(item.alternativesIntroduction)),
      ]
        .map((u) => safeImageUrl(u))
        .filter((u): u is string => Boolean(u))
    )
  ).slice(0, MAX_IMAGES);

  const ctx = asString(item.context)
    ? cleanMarkdown(stripUnsafeTextControls(asString(item.context)))
    : '';
  const intro = asString(item.alternativesIntroduction)
    ? cleanMarkdown(stripUnsafeTextControls(asString(item.alternativesIntroduction)))
    : '';
  const combinedStmt = [ctx, intro].filter(Boolean).join('\n\n').slice(0, MAX_STATEMENT_CHARS);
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
  return sharedFetchWithTimeout(
    url,
    init,
    timeoutMs,
    'Tempo esgotado ao falar com a API pública de questões. Verifique a conexão e tente de novo.'
  );
}

export async function fetchEnemPublicQuestions(params: {
  year: number;
  discipline: EnemDisciplineFilter;
  limit: number;
  offset?: number;
}): Promise<Question[]> {
  const { discipline } = params;
  // Ano NaN/Infinity/1e308 ia direto p/ a URL ("exams/NaN/...").
  if (!Number.isInteger(params.year) || params.year < 1998 || params.year > 2100) {
    throw new Error('Ano da prova do ENEM inválido.');
  }
  const year = params.year;
  const limit = Number.isFinite(params.limit)
    ? Math.min(500, Math.max(0, Math.floor(params.limit)))
    : 0;
  const offset = Number.isFinite(params.offset)
    ? Math.min(10_000, Math.max(0, Math.floor(params.offset ?? 0)))
    : 0;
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
    if (!q || typeof q !== 'object' || typeof q.id !== 'string') continue;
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
  const url = typeof params?.endpointUrl === 'string' ? params.endpointUrl.trim() : '';
  if (!url) throw new Error('Informe a URL do endpoint da API ou JSON.');
  // Só http(s): javascript:/data:/file: não são endpoint e a chave de API
  // não pode ir p/ esquema estranho.
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error('URL do endpoint inválida. Confira o endereço e tente de novo.');
  }
  if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
    throw new Error('URL do endpoint inválida: use um endereço http:// ou https://.');
  }

  const headers: Record<string, string> = { Accept: 'application/json' };
  const key = typeof params.apiKey === 'string' ? params.apiKey.trim() : '';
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
  rawArr.slice(0, MAX_EXTERNAL_ITEMS).forEach((item, idx) => {
    if (!item || typeof item !== 'object') return;
    const rawStmt = item.statement ?? item.enunciado ?? item.pergunta ?? item.text;
    const stmt = cleanExternalText(rawStmt, MAX_STATEMENT_CHARS);
    const rawOpts = item.options ?? item.alternativas ?? item.choices;
    // Opção vazia/ausente NÃO pode ser filtrada: as letras seguintes
    // deslocariam e o gabarito passaria a apontar para outra alternativa.
    // Item assim é descartado inteiro.
    let opts: string[] = [];
    if (Array.isArray(rawOpts)) {
      const mapped = rawOpts.map((o) =>
        typeof o === 'string'
          ? cleanExternalText(o, MAX_OPTION_CHARS)
          : cleanExternalText(
              (o as Record<string, unknown>)?.text ?? (o as Record<string, unknown>)?.texto,
              MAX_OPTION_CHARS
            )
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
      const mapped = present.map((k) => cleanExternalText(record[k], MAX_OPTION_CHARS));
      if (mapped.some((o) => !o)) return;
      opts = mapped;
    }
    if (!stmt || opts.length < 4 || opts.length > 5) return;

    const rawImages = item.images ?? item.files ?? item.image ?? item.imagem;
    const images: string[] = (Array.isArray(rawImages) ? rawImages : [rawImages])
      .map((u) => safeImageUrl(u))
      .filter((u): u is string => Boolean(u))
      .slice(0, MAX_IMAGES);

    // Gabarito ausente/inválido ("Z", 99, NaN) NÃO vira "A" silencioso:
    // a questão era gravada com gabarito inventado e explicação falsa.
    const rawGab = item.correctIndex ?? item.gabarito ?? item.resposta ?? item.correctAlternative;
    let correctIndex = -1;
    if (typeof rawGab === 'number' && Number.isInteger(rawGab) && rawGab >= 0 && rawGab < opts.length) {
      correctIndex = rawGab;
    } else if (typeof rawGab === 'string') {
      const letterIdx = (LETTERS as readonly string[]).indexOf(rawGab.trim().toUpperCase());
      if (letterIdx >= 0 && letterIdx < opts.length) correctIndex = letterIdx;
    }
    if (correctIndex < 0) return;

    const banca =
      cleanExternalText(item.banca, 120) ||
      cleanExternalText(params.defaultBanca, 120) ||
      'API Concursos';
    const anoRaw = Number(item.ano ?? item.year ?? 2025);
    const ano = Number.isInteger(anoRaw) && anoRaw >= 1900 && anoRaw <= 2100 ? anoRaw : 2025;
    // Id vazio/duplicado quebra dedupe e progresso por questão: regenera.
    let id = cleanExternalText(item.id, 120) || `EXT-${stamp}-${idx + 1}`;
    if (usedIds.has(id)) id = `${id}-${idx + 1}`;
    usedIds.add(id);
    out.push({
      id,
      subjectId: params.targetSubjectId,
      topicId: `${params.targetSubjectId}-api`,
      topicTitle:
        cleanExternalText(item.topicTitle ?? item.assunto ?? item.materia, 200) || `${banca} (${ano})`,
      difficulty: 'medio',
      source: 'importada',
      banca: `${banca} (${ano})`,
      statement: stmt.startsWith('(') ? stmt : `(${banca} • ${ano}) ${stmt}`,
      options: opts,
      ...(images.length > 0 ? { images } : {}),
      correctIndex,
      explanation:
        cleanExternalText(item.explanation ?? item.comentario, MAX_STATEMENT_CHARS) ||
        `Questão importada via API (${banca} • ${ano}). Gabarito: ${LETTERS[correctIndex]}.`,
      lawRef: cleanExternalText(item.lawRef, 200) || `${banca} • ${ano}`,
    });
  });
  return out;
}
