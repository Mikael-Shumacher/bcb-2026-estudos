import React from 'react';

/**
 * Renderizador compartilhado de texto de questão (enunciado, alternativas,
 * explicação) — único nas telas de Questões, Simulado e Revisão.
 *
 * O parser é puro e testável sem DOM (`parseQuestionText`/`parseInline`,
 * cobertos em scripts/testes.ts). Ele NÃO altera o banco: só organiza a
 * exibição — parágrafos, incisos/itens em linhas próprias com marcador em
 * negrito, texto-base/citação em bloco, comando final com destaque sutil —
 * e normaliza espaços/pontuação colada sem mudar o sentido.
 *
 * Segurança: nada de dangerouslySetInnerHTML. Só <b>/<strong>, <u>, <i>/<em>
 * legados e markdown de negrito/itálico viram marcação; outro HTML fica
 * como texto literal (o React escapa). Lacunas "____", decimais ("2,5",
 * "1.000"), "art. 5º" e siglas não são confundidos com lista/markdown.
 */

export interface InlineSpan {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
}

export type QuestionBlock =
  | { kind: 'paragraph'; text: string; command?: boolean; dialogue?: boolean }
  | { kind: 'quote'; text: string; label?: string }
  | { kind: 'items'; items: { marker: string; text: string }[] };

export type QuestionTextVariant = 'statement' | 'explanation';

/* ------------------------------------------------------------------ */
/* Inline: markdown leve + HTML legado seguro + normalização           */
/* ------------------------------------------------------------------ */

const INLINE_TOKEN =
  /(\*\*[^*\n]+?\*\*|(?<!_)__(?=[A-Za-zÀ-Ú])[^_\n]+?(?<=[A-Za-zÀ-ú0-9.!?])__(?!_)|(?<![\w*])\*(?=[A-Za-zÀ-Ú])[^*\n]*?(?<=[A-Za-zÀ-ú0-9])\*(?![\w*])|<\/?(?:b|strong|u|i|em)>)/g;

/** Espaços/pontuação só na exibição: "palavra.Outra" → "palavra. Outra". */
export function normalizeInlineSpacing(text: string): string {
  return text
    .replace(/[ \t]+/g, ' ')
    .replace(/([a-zà-úç])([.!?])([A-ZÀ-Ú])/g, '$1$2 $3')
    .replace(/([a-zà-úç])([,;])([a-zà-úç])/g, '$1$2 $3')
    .replace(/([a-zà-úç]) ([.,;:!?])(?=\s|$)/g, '$1$2')
    .trim();
}

export function parseInline(
  text: string,
  opts: { highlightCaps?: boolean } = {},
): InlineSpan[] {
  const normalized = normalizeInlineSpacing(text.replace(/\s*\n\s*/g, ' '));
  if (!normalized) return [];

  const spans: InlineSpan[] = [];
  let bold = false;
  let italic = false;
  let underline = false;
  const push = (raw: string, extra: Partial<InlineSpan> = {}) => {
    if (!raw) return;
    const span: InlineSpan = { text: raw };
    if (bold || extra.bold) span.bold = true;
    if (italic || extra.italic) span.italic = true;
    if (underline || extra.underline) span.underline = true;
    spans.push(span);
  };

  for (const part of normalized.split(INLINE_TOKEN)) {
    if (!part) continue;
    if (part === '<b>' || part === '<strong>') { bold = true; continue; }
    if (part === '</b>' || part === '</strong>') { bold = false; continue; }
    if (part === '<u>') { underline = true; continue; }
    if (part === '</u>') { underline = false; continue; }
    if (part === '<i>' || part === '<em>') { italic = true; continue; }
    if (part === '</i>' || part === '</em>') { italic = false; continue; }
    if (part.startsWith('**') && part.endsWith('**')) { push(part.slice(2, -2), { bold: true }); continue; }
    if (part.startsWith('__') && part.endsWith('__')) { push(part.slice(2, -2), { bold: true }); continue; }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) { push(part.slice(1, -1), { italic: true }); continue; }
    push(part);
  }

  // Negação/comando em caixa alta da banca (INCORRETA, EXCETO…) em negrito.
  const highlighted = opts.highlightCaps
    ? spans.flatMap((span) => {
        if (span.bold) return [span];
        return span.text
          .split(/\b(INCORRETA|INCORRETO|INCORRETAS|INCORRETOS|EXCETO)\b/g)
          .filter(Boolean)
          .map((piece) =>
            /^(INCORRETA|INCORRETO|INCORRETAS|INCORRETOS|EXCETO)$/.test(piece)
              ? { ...span, text: piece, bold: true }
              : { ...span, text: piece },
          );
      })
    : spans;

  // Funde vizinhos com o mesmo estilo (saída estável p/ testes).
  const merged: InlineSpan[] = [];
  for (const span of highlighted) {
    const prev = merged[merged.length - 1];
    if (prev && prev.bold === span.bold && prev.italic === span.italic && prev.underline === span.underline) {
      prev.text += span.text;
    } else {
      merged.push({ ...span });
    }
  }
  return merged;
}

/* ------------------------------------------------------------------ */
/* Blocos: parágrafos, incisos, citação, comando                       */
/* ------------------------------------------------------------------ */

const ABBREV_END =
  /(?:^|\s)(art|arts|nº|n\.|dr|dra|sr|sra|prof|profa|p|pp|v|fl|fls|ed|cap|inc|par|obs|etc|ex|fig|tab|cf|cód|cod|res|dec|pág|pag|univ|dep|gov|pres|min|sec)$/i;

/** Divide em frases sem quebrar "art. 5º", "Lei nº 8.069/90", iniciais etc. */
export function splitSentences(text: string): string[] {
  const sentences: string[] = [];
  const re = /[.!?…]+["”)]?\s+/g;
  let start = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const before = text.slice(start, m.index);
    const next = text[m.index + m[0].length] ?? '';
    if (!/[A-ZÀ-Ú“"(]/.test(next)) continue;
    if (ABBREV_END.test(before.trimEnd())) continue;
    if (/(?:^|\s)[A-ZÀ-Ú]$/.test(before.trimEnd())) continue; // inicial "A. Silva"
    sentences.push(text.slice(start, m.index + m[0].trimEnd().length).trim());
    start = m.index + m[0].length;
  }
  const rest = text.slice(start).trim();
  if (rest) sentences.push(rest);
  return sentences.filter(Boolean);
}

const COMMAND_START =
  /^(assinale|marque|indique|escolha|selecione|determine|calcule|identifique|aponte|julgue|analise|avalie|com base|considerando|diante|a partir|nesse caso|nessa situação|em relação|a respeito|é correto|está corret[ao]|estão corret[ao]s|pode-se afirmar|qual|quais|quem|onde|quando|como|por que|por quê|quantos|quantas|o que|em qual|de acordo|está\(ão\)|são corretas|são corretos)/i;
const COMMAND_ANY =
  /(assinale|marque a alternativa|é correto afirmar|está correto|estão corretas|estão corretos|pode-se afirmar|correta\(s\)|correto\(s\)|julgue os itens)/i;

function isCommandSentence(sentence: string): boolean {
  const s = sentence.trim();
  if (COMMAND_START.test(s) || COMMAND_ANY.test(s)) return true;
  return s.endsWith('?') && s.length <= 240;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

interface ItemFamily {
  /** Regex global com grupos (marcador, pontuação) precedidos de início/espaço. */
  re: RegExp;
  sequence: string[];
  /** Exige introdução terminada em pontuação (evita item embutido na frase). */
  introPunct: RegExp;
  minSegment: number;
}

const FAMILIES: Record<string, ItemFamily> = {
  roman: {
    re: /(?:^|[\s:;])(I{1,3}|IV|V|VI{0,3}|IX|X)([.)])\s+(?=[A-Za-zÀ-ú0-9“"'(])/g,
    sequence: ROMAN,
    introPunct: /[:.;?]$/,
    minSegment: 3,
  },
  letter: {
    re: /(?:^|[\s:;])([a-e])([)])\s+(?=[A-Za-zÀ-ú0-9“"'(a-zà-ú])/g,
    sequence: ['a', 'b', 'c', 'd', 'e'],
    introPunct: /[:;]$/,
    minSegment: 3,
  },
  number: {
    re: /(?:^|[\s:;])([1-9])([.)])\s+(?=[A-Za-zÀ-ú0-9“"'(])/g,
    sequence: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
    introPunct: /[:.;]$/,
    minSegment: 3,
  },
  parenLetter: {
    re: /(?:^|[\s:;])\(([A-E])\)\s*[:,]?\s+(?=[A-Za-zÀ-ú0-9“"'(])/g,
    sequence: ['A', 'B', 'C', 'D', 'E'],
    introPunct: /[:.;]$/,
    minSegment: 20,
  },
};

/**
 * Extrai incisos/itens corridos ("... afirmativas: I. ... II. ...") de um
 * parágrafo. Só aceita sequência ordenada a partir do primeiro marcador
 * (I→II, a→b, 1→2), com introdução encerrada em pontuação — assim "capítulo
 * I", "século XX", "2.5" e "1.000" nunca viram lista.
 */
function extractItems(
  paragraph: string,
  variant: QuestionTextVariant,
): QuestionBlock[] | null {
  const families = variant === 'explanation'
    ? [FAMILIES.roman, FAMILIES.parenLetter, FAMILIES.letter, FAMILIES.number]
    : [FAMILIES.roman, FAMILIES.letter, FAMILIES.number];

  for (const family of families) {
    const matches = [...paragraph.matchAll(new RegExp(family.re.source, 'g'))];
    if (matches.length < 2) continue;
    // Sequência válida: começa no 1º marcador e segue em ordem (sem pular
    // de volta); para no primeiro fora de ordem.
    const seq: RegExpMatchArray[] = [];
    for (const match of matches) {
      if (match[1] === family.sequence[seq.length]) seq.push(match);
      else if (seq.length >= 2) break;
      else if (match[1] !== family.sequence[0]) continue;
    }
    if (seq.length < 2) continue;

    const first = seq[0];
    const firstAt = (first.index ?? 0) + first[0].indexOf(family === FAMILIES.parenLetter ? '(' : first[1]);
    const intro = paragraph.slice(0, firstAt).trim();
    if (intro && !family.introPunct.test(intro) && !(family === FAMILIES.parenLetter && intro.length <= 15)) continue;

    const items: { marker: string; text: string }[] = [];
    let valid = true;
    seq.forEach((match, i) => {
      const contentStart = (match.index ?? 0) + match[0].length;
      const contentEnd = i + 1 < seq.length ? (seq[i + 1].index ?? paragraph.length) : paragraph.length;
      let body = paragraph.slice(contentStart, contentEnd).trim().replace(/;$/, '');
      // "...adequada. Em (B), ..." — o "Em" pertence ao próximo item.
      if (family === FAMILIES.parenLetter) body = body.replace(/\s+(em|na alternativa|no item)$/i, '');
      if (body.length < family.minSegment) valid = false;
      const marker = family === FAMILIES.parenLetter ? `(${match[1]})` : `${match[1]}${match[2]}`;
      items.push({ marker, text: body });
    });
    if (!valid) continue;

    const blocks: QuestionBlock[] = [];
    // "Em (A), ..." — o "Em" solto não vira parágrafo órfão.
    if (intro && !(family === FAMILIES.parenLetter && /^(em|na alternativa|no item)$/i.test(intro))) {
      blocks.push({ kind: 'paragraph', text: intro });
    }

    // Comando colado no fim do último inciso vira parágrafo próprio.
    if (variant === 'statement' && items.length > 0) {
      const last = items[items.length - 1];
      const sentences = splitSentences(last.text);
      if (sentences.length >= 2) {
        const tail = sentences[sentences.length - 1];
        if (isCommandSentence(tail) && sentences.slice(0, -1).join(' ').length >= 10) {
          last.text = sentences.slice(0, -1).join(' ');
          blocks.push({ kind: 'items', items });
          blocks.push({ kind: 'paragraph', text: tail, command: true });
          return blocks;
        }
      }
    }
    blocks.push({ kind: 'items', items });
    return blocks;
  }
  return null;
}

/** Citação/texto-base entre aspas longas, quando separável com segurança. */
function extractQuote(paragraph: string): QuestionBlock[] | null {
  const apoio = paragraph.match(/^\[Texto de apoio:\s*"?([\s\S]*?)"?\]?$/);
  if (apoio) return [{ kind: 'quote', text: apoio[1].trim(), label: 'Texto de apoio' }];

  const m = paragraph.match(/[“"]([^“”"]{50,})[”"]/);
  if (!m || m.index === undefined) return null;
  const before = paragraph.slice(0, m.index).trim();
  const after = paragraph.slice(m.index + m[0].length).trim();
  const afterIsCommand =
    after === '' || isCommandSentence(after) || (after.length <= 180 && /[:?]$/.test(after));
  if (!afterIsCommand) return null;
  if (before && !(before.endsWith(':') && before.length <= 180)) return null;

  const blocks: QuestionBlock[] = [];
  if (before) blocks.push({ kind: 'paragraph', text: before });
  blocks.push({ kind: 'quote', text: m[1].trim() });
  if (after) blocks.push({ kind: 'paragraph', text: after, command: true });
  return blocks;
}

function parseParagraph(
  paragraph: string,
  variant: QuestionTextVariant,
): QuestionBlock[] {
  const text = paragraph.trim();
  if (!text) return [];
  if (/^[—–]\s/.test(text)) return [{ kind: 'paragraph', text, dialogue: true }];

  const quote = extractQuote(text);
  if (quote) return quote;

  const items = extractItems(text, variant);
  if (items) return items;

  // Comando colado no fim de parágrafo longo vira parágrafo de destaque.
  if (variant === 'statement' && text.length > 160) {
    const sentences = splitSentences(text);
    if (sentences.length >= 2) {
      const tail = sentences[sentences.length - 1];
      const head = sentences.slice(0, -1).join(' ');
      if (head.length >= 80 && isCommandSentence(tail)) {
        return [
          { kind: 'paragraph', text: head },
          { kind: 'paragraph', text: tail, command: true },
        ];
      }
    }
  }
  return [{ kind: 'paragraph', text }];
}

/** Explicação longa em bloco único ganha parágrafos (2–3 frases cada). */
function structureExplanation(blocks: QuestionBlock[]): QuestionBlock[] {
  if (blocks.length !== 1 || blocks[0].kind !== 'paragraph') return blocks;
  const text = blocks[0].text;
  if (text.length <= 400) return blocks;
  const sentences = splitSentences(text);
  if (sentences.length < 4) return blocks;
  const out: QuestionBlock[] = [];
  let current: string[] = [];
  let size = 0;
  for (const sentence of sentences) {
    current.push(sentence);
    size += sentence.length;
    if (current.length >= 3 || size >= 300) {
      out.push({ kind: 'paragraph', text: current.join(' ') });
      current = [];
      size = 0;
    }
  }
  if (current.length) {
    // Última frase solta junta no parágrafo anterior (evita órfã).
    if (current.length === 1 && out.length > 0 && out[out.length - 1].kind === 'paragraph') {
      const prev = out[out.length - 1] as { kind: 'paragraph'; text: string };
      prev.text = `${prev.text} ${current[0]}`;
    } else {
      out.push({ kind: 'paragraph', text: current.join(' ') });
    }
  }
  return out;
}

const LINE_ITEM = /^\s*(I{1,3}|IV|V|VI{0,3}|IX|X|[a-e]|[1-9])([.)])\s+(.+)$/;

export function parseQuestionText(
  text: string,
  variant: QuestionTextVariant = 'statement',
): QuestionBlock[] {
  const raw = (text ?? '').replace(/\r\n?/g, '\n').trim();
  if (!raw) return [];

  let blocks: QuestionBlock[] = [];
  for (const chunk of raw.split(/\n{2,}/)) {
    const lines = chunk.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length <= 1) {
      blocks.push(...parseParagraph(chunk, variant));
      continue;
    }
    // Linhas próprias: incisos consecutivos agrupam; texto corrido junta.
    let pendingPlain: string[] = [];
    let pendingItems: { marker: string; text: string }[] = [];
    const flushPlain = () => {
      if (pendingPlain.length) blocks.push(...parseParagraph(pendingPlain.join(' '), variant));
      pendingPlain = [];
    };
    const flushItems = () => {
      if (pendingItems.length >= 2) blocks.push({ kind: 'items', items: pendingItems });
      else if (pendingItems.length === 1) {
        pendingPlain.push(`${pendingItems[0].marker} ${pendingItems[0].text}`);
        flushPlain();
      }
      pendingItems = [];
    };
    for (const line of lines) {
      const item = line.match(LINE_ITEM);
      // Linha "1.000 ..." ou "2.5 ..." não é inciso: marcador exige espaço.
      if (item && !/^\d+[.,]\d/.test(line)) {
        flushPlain();
        pendingItems.push({ marker: `${item[1]}${item[2]}`, text: item[3].trim() });
      } else if (/^[—–]\s/.test(line)) {
        flushPlain();
        flushItems();
        blocks.push({ kind: 'paragraph', text: line, dialogue: true });
      } else {
        flushItems();
        pendingPlain.push(line);
      }
    }
    flushPlain();
    flushItems();
  }

  if (variant === 'explanation') {
    blocks = structureExplanation(blocks);
    // Letra do gabarito que abre a explicação ("A. A palavra...") em negrito.
    const first = blocks[0];
    if (first?.kind === 'paragraph') {
      first.text = first.text.replace(/^([A-E][.)])\s+/, '**$1** ');
    }
    return blocks;
  }

  // Destaque do comando: último parágrafo (ou o anterior ao texto-base,
  // quando o comando vem antes dele), só se houver contexto ao redor.
  if (blocks.length >= 2 && !blocks.some((b) => b.kind === 'paragraph' && b.command)) {
    for (let i = blocks.length - 1; i >= 0; i--) {
      const block = blocks[i];
      if (block.kind !== 'paragraph') continue;
      const isLast = i === blocks.length - 1;
      const beforeQuote = blocks[i + 1]?.kind === 'quote' && block.text.length <= 300;
      if (isCommandSentence(block.text) && (isLast || beforeQuote)) {
        block.command = true;
      }
      break;
    }
  }
  return blocks;
}

/* ------------------------------------------------------------------ */
/* Componentes                                                         */
/* ------------------------------------------------------------------ */

function renderSpans(spans: InlineSpan[]): React.ReactNode {
  return spans.map((span, idx) => {
    let node: React.ReactNode = span.text;
    if (span.underline) node = <u>{node}</u>;
    if (span.italic) node = <em>{node}</em>;
    if (span.bold) node = <strong>{node}</strong>;
    return <React.Fragment key={idx}>{node}</React.Fragment>;
  });
}

/** Inline (alternativas, flashcards): negrito/itálico/sublinhado seguros. */
export const FormattedText: React.FC<{ text: string }> = ({ text }) => (
  <>{renderSpans(parseInline(text))}</>
);

/** Blocos (enunciado/explicação): parágrafos, incisos, citação, comando. */
export const QuestionText: React.FC<{
  text: string;
  variant?: QuestionTextVariant;
  className?: string;
}> = ({ text, variant = 'statement', className }) => {
  const blocks = parseQuestionText(text, variant);
  const highlightCaps = variant === 'statement';
  if (blocks.length === 0) return null;
  return (
    <div className={`qt qt-${variant}${className ? ` ${className}` : ''}`}>
      {blocks.map((block, idx) => {
        if (block.kind === 'items') {
          return (
            <ul className="qt-items" key={idx}>
              {block.items.map((item, itemIdx) => (
                <li className="qt-item" key={itemIdx}>
                  <strong className="qt-marker">{item.marker}</strong>{' '}
                  {renderSpans(parseInline(item.text, { highlightCaps }))}
                </li>
              ))}
            </ul>
          );
        }
        if (block.kind === 'quote') {
          const quote = (
            <blockquote className="qt-quote">
              {block.label && <span className="qt-quote-label">{block.label}</span>}
              {renderSpans(parseInline(block.text, { highlightCaps }))}
            </blockquote>
          );
          // Texto de apoio longo não empurra as alternativas: recolhível.
          if (block.label && block.text.length > 800) {
            return (
              <details className="qt-quote-details" key={idx}>
                <summary>Texto de apoio — toque para ler</summary>
                {quote}
              </details>
            );
          }
          return <React.Fragment key={idx}>{quote}</React.Fragment>;
        }
        return (
          <p
            className={`qt-p${block.command ? ' qt-command' : ''}${block.dialogue ? ' qt-dialogue' : ''}`}
            key={idx}
          >
            {renderSpans(parseInline(block.text, { highlightCaps }))}
          </p>
        );
      })}
    </div>
  );
};
