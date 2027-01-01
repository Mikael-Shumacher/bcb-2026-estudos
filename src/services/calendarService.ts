import { DAY_MS, downloadFile, fetchWithTimeout, localTodayISO } from './shared';

export interface BrazilHoliday {
  date: string; // YYYY-MM-DD
  name: string;
  type: string;
}

export interface OnlineCalendarSnapshot {
  todayISO: string;
  formattedToday: string;
  syncedOnline: boolean;
  sourceLabel: string;
  holidays: BrazilHoliday[];
  fetchedAt: number;
}

const HOLIDAY_CACHE_KEY = 'concursos_holidays_cache_v1';

/** Data ISO real (YYYY-MM-DD existente no calendário) ou null. */
function parseISODate(iso: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    return null;
  }
  return { year, month, day };
}

export function formatDateBR(iso: string): string {
  if (!parseISODate(iso)) return iso;
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

/** Diferença em dias corridos; NaN se alguma data for inválida. */
export function diffDaysISO(fromISO: string, toISO: string): number {
  if (!parseISODate(fromISO) || !parseISODate(toISO)) return Number.NaN;
  const a = new Date(`${fromISO}T12:00:00Z`).getTime();
  const b = new Date(`${toISO}T12:00:00Z`).getTime();
  return Math.round((b - a) / DAY_MS);
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  dateISO: string;
  details: string;
}): string {
  const qs = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    details: params.details,
  });
  // Data inválida (backup importado etc.) não pode derrubar a tela com
  // RangeError do toISOString: abre o template sem o intervalo.
  if (parseISODate(params.dateISO)) {
    const compact = params.dateISO.replace(/-/g, '');
    const nextDay = new Date(`${params.dateISO}T12:00:00Z`);
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);
    const endCompact = nextDay.toISOString().slice(0, 10).replace(/-/g, '');
    qs.set('dates', `${compact}/${endCompact}`);
  }
  return `https://calendar.google.com/calendar/render?${qs.toString()}`;
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

export function downloadExamICS(params: { title: string; dateISO: string; details: string }): void {
  if (!parseISODate(params.dateISO)) return;
  const compact = params.dateISO.replace(/-/g, '');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Concursos Estudos PWA//PT-BR',
    'BEGIN:VEVENT',
    `UID:exam-${compact}-${Date.now()}@concursos-pwa`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${compact}`,
    `SUMMARY:${escapeIcsText(params.title)}`,
    `DESCRIPTION:${escapeIcsText(params.details)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  downloadFile(`prova-${params.dateISO}.ics`, ics, 'text/calendar;charset=utf-8');
}

function validHolidays(value: unknown): BrazilHoliday[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (h): h is BrazilHoliday =>
        !!h && typeof h.date === 'string' && parseISODate(h.date) !== null && typeof h.name === 'string'
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function syncOnlineCalendar(): Promise<OnlineCalendarSnapshot> {
  let syncedOnline = false;
  let sourceLabel = 'Relógio local (offline)';
  let holidays: BrazilHoliday[] = [];
  const year = new Date().getFullYear();

  // Try cached holidays first
  try {
    const cached = localStorage.getItem(HOLIDAY_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as { year: number; holidays: BrazilHoliday[] };
      const cachedHolidays = validHolidays(parsed.holidays);
      // O cache guarda ano atual + seguinte: na virada de ano, o registro
      // do ano anterior já contém os feriados deste ano — descartá-lo
      // pelo campo `year` deixava janeiro sem feriado nenhum offline.
      if (cachedHolidays.some((h) => h.date.startsWith(`${year}-`))) {
        holidays = cachedHolidays;
      }
    }
  } catch {
    // ignore
  }

  // Fetch official Brazil holidays + HTTP date header from BrasilAPI
  if (typeof navigator === 'undefined' || navigator.onLine) {
    try {
      // Timeout curto: feriado é enfeite do painel — rede pendurada
      // (captive portal, 2G) não pode segurar a sincronização para
      // sempre nem atrasar o "hoje" recalculado abaixo. O ano seguinte
      // é opcional: a falha dele não derruba os feriados deste ano
      // (antes o Promise.all rejeitava os dois juntos).
      const curRes = await fetchWithTimeout(
        `https://brasilapi.com.br/api/feriados/v1/${year}`,
        {},
        8_000
      );
      if (curRes.ok) {
        const curList = validHolidays(await curRes.json());
        let nextList: BrazilHoliday[] = [];
        try {
          const nextRes = await fetchWithTimeout(
            `https://brasilapi.com.br/api/feriados/v1/${year + 1}`,
            {},
            8_000
          );
          if (nextRes.ok) nextList = validHolidays(await nextRes.json());
        } catch {
          // Sem os feriados do ano que vem por ora; os deste ano valem.
        }
        if (curList.length === 0) throw new Error('Feriados indisponíveis');
        holidays = [...curList, ...nextList];
        syncedOnline = true;
        sourceLabel = 'Calendário Online (BrasilAPI • Feriados Nacionais)';
        // "Hoje" continua sendo o dia local do aparelho: usar a data do
        // servidor convertida para São Paulo (-03) divergia do relógio
        // local (e do dailyActivity) para quem está em outro fuso e
        // perto da meia-noite. O online aqui só traz os feriados.
        try {
          localStorage.setItem(HOLIDAY_CACHE_KEY, JSON.stringify({ year, holidays }));
        } catch {
          // ignore
        }
      }
    } catch {
      // Fallback gracefully to cached/local
    }
  }

  // Recalcula "hoje" depois do fetch: uma sincronização que cruza a
  // meia-noite (23h59 -> 00h01) não pode entregar o dia anterior.
  const todayISO = localTodayISO();
  const dt = new Date(`${todayISO}T12:00:00`);
  const formattedToday = dt.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return {
    todayISO,
    formattedToday,
    syncedOnline,
    sourceLabel,
    holidays,
    fetchedAt: Date.now(),
  };
}
