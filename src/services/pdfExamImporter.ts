import { Question, SubjectId } from '../types';

async function extractPdfText(buffer: ArrayBuffer): Promise<string> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buffer) });
  const doc = await loadingTask.promise;
  try {
    const pages: string[] = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .filter(Boolean);
      pages.push(strings.join(' '));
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

  // Split by Questão NN or NN) or NN.
  const normalized = (typeof examRaw === 'string' ? examRaw : '').replace(/\s+/g, ' ');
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

  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const nextIdx = i + 1 < matches.length ? matches[i + 1].idx : normalized.length;
    const block = normalized.slice(cur.end, nextIdx).trim();
    if (block.length < 30) continue;

    const optMatches = [...block.matchAll(/(?:^|\s)([A-E])\)\s*/g)];
    if (optMatches.length < 4) continue;

    const firstOptIdx = optMatches[0].index ?? 0;
    const stem = block.slice(0, firstOptIdx).trim();
    if (stem.length < 15) continue;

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
    if (options.some((o) => !o)) continue;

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
      subjectId: params.subjectId,
      topicId: `${params.subjectId}-pdf`,
      topicTitle: `Importada de PDF • Q.${cur.qNum}`,
      difficulty: 'medio',
      source: 'importada',
      banca: params.bancaName || 'PDF Importado',
      statement: `(${params.bancaName || 'PDF'} • Q.${cur.qNum}) ${stem}`,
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
