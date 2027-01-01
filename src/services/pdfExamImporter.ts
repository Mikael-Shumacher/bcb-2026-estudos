import { Question, SubjectId } from '../types';
import { stripUnsafeTextControls } from './shared';

// Tetos anti-lixo: PDF/texto adversarial não pode gravar questão de MBs,
// milhares de itens nem travar a aba na extração.
const MAX_PDF_BYTES = 60 * 1024 * 1024;
const MAX_PDF_PAGES = 400;
const MAX_EXTRACTED_CHARS = 4_000_000;
const MAX_QUESTIONS = 500;
const MAX_STEM_CHARS = 20_000;
const MAX_OPTION_CHARS = 5_000;

async function extractPdfText(buffer: ArrayBuffer): Promise<string> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();

  if (!buffer || typeof buffer.byteLength !== 'number' || buffer.byteLength === 0) {
    throw new Error('Arquivo PDF vazio ou inválido.');
  }
  if (buffer.byteLength > MAX_PDF_BYTES) {
    throw new Error('PDF muito grande (limite de 60 MB). Divida o arquivo e tente de novo.');
  }
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buffer) });
  const doc = await loadingTask.promise;
  try {
    if (doc.numPages > MAX_PDF_PAGES) {
      throw new Error(`PDF com ${doc.numPages} páginas (limite de ${MAX_PDF_PAGES}). Divida o arquivo e tente de novo.`);
    }
    const pages: string[] = [];
    let totalChars = 0;
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .filter(Boolean);
      const pageText = strings.join(' ');
      totalChars += pageText.length;
      if (totalChars > MAX_EXTRACTED_CHARS) {
        throw new Error('Texto extraído do PDF é grande demais. Divida o arquivo e tente de novo.');
      }
      pages.push(pageText);
      page.cleanup();
    }
    return pages.join('\n');
  } finally {
    // Sem destroy, cada importação vaza o worker/documento do pdfjs.
    await loadingTask.destroy().catch(() => undefined);
  }
}

export function parseGabaritoMap(text: string): Record<number, string> {
  const map: Record<number, string> = {};
  if (typeof text !== 'string') return map;
  text = text.slice(0, 1_000_000);
  // \b antes do número: sem ele, "prova de 2026 A..." gerava gabarito
  // falso da questão 26 (o "026" dentro de 2026).
  const rx = /\b(?:Quest[ãa]o\s*)?(\d{1,3})(?:\s*[:\-–.]\s*|\s+)([A-E])\b/gi;
  let m: RegExpExecArray | null;
  while ((m = rx.exec(text)) !== null) {
    const qNum = parseInt(m[1], 10);
    const letter = m[2].toUpperCase();
    if (qNum >= 1 && qNum <= 200 && !map[qNum]) {
      map[qNum] = letter;
    }
  }
  return map;
}

export async function importQuestionsFromPdfFiles(params: {
  examBuffer: ArrayBuffer;
  gabaritoBuffer?: ArrayBuffer | null;
  subjectId: SubjectId;
  bancaName: string;
}): Promise<Question[]> {
  const examRaw = await extractPdfText(params.examBuffer);
  const gabaritoRaw = params.gabaritoBuffer
    ? await extractPdfText(params.gabaritoBuffer)
    : '';
  return parseQuestionsFromPdfText(examRaw, gabaritoRaw, params);
}

/**
 * Parser puro do texto extraído (testável sem pdfjs). Entrada malformada
 * descarta a questão em vez de gerar item inválido ou gabarito deslocado.
 */
export function parseQuestionsFromPdfText(
  examRaw: string,
  gabaritoRaw: string,
  params: { subjectId: SubjectId; bancaName: string }
): Question[] {
  const gabMap = gabaritoRaw ? parseGabaritoMap(gabaritoRaw) : {};
  const subjectId = params?.subjectId;
  if (typeof subjectId !== 'string' || !subjectId) return [];
  // Banca é texto livre do usuário: sem controles/bidi e com teto, senão
  // um nome de 10 mil caracteres (ou com U+202E) entra em toda questão.
  const bancaName =
    stripUnsafeTextControls(typeof params.bancaName === 'string' ? params.bancaName : '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120) || 'PDF Importado';

  // Split by Questão NN or NN) or NN.
  const normalized = stripUnsafeTextControls(
    (typeof examRaw === 'string' ? examRaw : '').slice(0, MAX_EXTRACTED_CHARS)
  ).replace(/\s+/g, ' ');
  const splitRx = /(?:^|\s)(?:Quest[ãa]o\s+(\d{1,3})|(\d{1,3})\s*\))\s+/gi;
  const matches: { qNum: number; idx: number; end: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = splitRx.exec(normalized)) !== null) {
    const qNum = parseInt(m[1] || m[2], 10);
    if (qNum >= 1 && qNum <= 200) {
      matches.push({ qNum, idx: m.index, end: splitRx.lastIndex });
    }
  }

  const out: Question[] = [];
  const usedIds = new Set<string>();
  const prefix = `PDF-${Date.now().toString(36)}`;

  for (let i = 0; i < matches.length && out.length < MAX_QUESTIONS; i++) {
    const cur = matches[i];
    const nextIdx = i + 1 < matches.length ? matches[i + 1].idx : normalized.length;
    const block = normalized.slice(cur.end, nextIdx).trim();
    if (block.length < 30) continue;

    const optMatches = [...block.matchAll(/(?:^|\s)([A-E])\)\s*/g)];
    if (optMatches.length < 4) continue;

    const firstOptIdx = optMatches[0].index ?? 0;
    const stem = block.slice(0, firstOptIdx).trim();
    if (stem.length < 15 || stem.length > MAX_STEM_CHARS) continue;

    const optMap: Record<string, string> = {};
    for (let k = 0; k < optMatches.length; k++) {
      const letter = optMatches[k][1];
      const start = (optMatches[k].index ?? 0) + optMatches[k][0].length;
      const end = k + 1 < optMatches.length ? (optMatches[k + 1].index ?? block.length) : block.length;
      if (!optMap[letter]) {
        optMap[letter] = block.slice(start, end).trim();
      }
    }

    // Letras têm de ser exatamente A,B,C,D(,E) nesta ordem, sem repetir e
    // sem texto vazio: "A) x B) y A) z C) w D) v" truncava a B e o
    // gabarito passava a apontar para outra alternativa.
    const sequence = optMatches.map((opt) => opt[1]).join('');
    if (sequence !== 'ABCD' && sequence !== 'ABCDE') continue;
    const letters = sequence.split('');
    const options = letters.map((l) => optMap[l]);
    if (options.some((o) => !o || o.length > MAX_OPTION_CHARS)) continue;

    const ansLetter = gabMap[cur.qNum] || 'A';
    const correctIndex = letters.indexOf(ansLetter);
    // Gabarito E numa questão de 4 alternativas: descartar, não marcar A.
    if (correctIndex < 0) continue;

    // Numeração que reinicia (por disciplina/bloco) gerava IDs repetidos
    // e a importação descartava as questões duplicadas.
    let questionId = `${prefix}-Q${cur.qNum}`;
    if (usedIds.has(questionId)) questionId = `${questionId}-${out.length + 1}`;
    usedIds.add(questionId);
    out.push({
      id: questionId,
      subjectId,
      topicId: `${subjectId}-pdf`,
      topicTitle: `Importada de PDF • Q.${cur.qNum}`,
      difficulty: 'medio',
      source: 'importada',
      banca: bancaName,
      statement: `(${bancaName} • Q.${cur.qNum}) ${stem}`,
      options,
      correctIndex,
      explanation: gabMap[cur.qNum]
        ? `Gabarito extraído do PDF oficial: alternativa ${ansLetter}.`
        : 'Extraída de PDF sem gabarito anexo (verifique/confirme a alternativa correta).',
      lawRef: `PDF Importado • Questão ${cur.qNum}`,
    });
  }

  return out;
}
