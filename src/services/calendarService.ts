import { DAY_MS, downloadFile } from './shared';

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

export function formatDateBR(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function diffDaysISO(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T12:00:00Z`).getTime();
  const b = new Date(`${toISO}T12:00:00Z`).getTime();
  return Math.round((b - a) / DAY_MS);
}

export function buildGoogleCalendarUrl(params: {
  title: string;
  dateISO: string;
  details: string;
}): string {
  const compact = params.dateISO.replace(/-/g, '');
  const nextDay = new Date(`${params.dateISO}T12:00:00Z`);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  const endCompact = nextDay.toISOString().slice(0, 10).replace(/-/g, '');
  const qs = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    dates: `${compact}/${endCompact}`,
    details: params.details,
  });
  return `https://calendar.google.com/calendar/render?${qs.toString()}`;
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

export function downloadExamICS(params: { title: string; dateISO: string; details: string }): void {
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

export async function syncOnlineCalendar(): Promise<OnlineCalendarSnapshot> {
  const localNow = new Date();
  const todayISO = `${localNow.getFullYear()}-${String(localNow.getMonth() + 1).padStart(2, '0')}-${String(localNow.getDate()).padStart(2, '0')}`;
  let syncedOnline = false;
  let sourceLabel = 'Relógio local (offline)';
  let holidays: BrazilHoliday[] = [];

  // Try cached holidays first
  try {
    const cached = localStorage.getItem(HOLIDAY_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as { year: number; holidays: BrazilHoliday[] };
      // Cache de outro ano não serve como feriados do ano atual.
      if (Array.isArray(parsed.holidays) && parsed.year === new Date().getFullYear()) {
        holidays = parsed.holidays;
      }
    }
  } catch {
    // ignore
  }

  const year = Number(todayISO.slice(0, 4)) || 2026;

  // Fetch official Brazil holidays + HTTP date header from BrasilAPI
  if (typeof navigator === 'undefined' || navigator.onLine) {
    try {
      const [curRes, nextRes] = await Promise.all([
        fetch(`https://brasilapi.com.br/api/feriados/v1/${year}`),
        fetch(`https://brasilapi.com.br/api/feriados/v1/${year + 1}`),
      ]);
      if (curRes.ok) {
        const curList = (await curRes.json()) as BrazilHoliday[];
        const nextList = nextRes.ok ? ((await nextRes.json()) as BrazilHoliday[]) : [];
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
