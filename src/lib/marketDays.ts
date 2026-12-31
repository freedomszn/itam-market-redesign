export const DAY_MS = 86_400_000;
export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;
export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** Tuesday 5 January 2027, the anchor market day of the eight-day cycle. */
export const ANCHOR_MS = Date.UTC(2027, 0, 5);

export interface MarketDay {
  /** The underlying cycle date before any Sunday shift, UTC midnight ms. */
  underlying: number;
  /** The date the market actually holds, UTC midnight ms. */
  display: number;
  /** True when the cycle landed on a Sunday and the market moved to Monday. */
  shifted: boolean;
}

/** Current time shifted to Africa/Lagos (UTC+1, no DST), read with UTC getters. */
export function lagosNow(nowMs: number = Date.now()): Date {
  return new Date(nowMs + 3_600_000);
}

/** Today in Lagos as UTC midnight ms. */
export function lagosToday(nowMs: number = Date.now()): number {
  const n = lagosNow(nowMs);
  return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
}

/**
 * The k-th cycle from the anchor. The original eight-day schedule continues
 * independently: a Sunday landing shifts only that market to Monday, it does
 * not cancel or restart the rotation, so Monday can appear twice in a row.
 */
export function cycleAt(k: number): MarketDay {
  const underlying = ANCHOR_MS + k * 8 * DAY_MS;
  const shifted = new Date(underlying).getUTCDay() === 0;
  return { underlying, display: underlying + (shifted ? DAY_MS : 0), shifted };
}

/** The next `count` market days on or after `fromMs` (UTC midnight). */
export function upcoming(count: number, fromMs: number): MarketDay[] {
  let k = Math.floor((fromMs - ANCHOR_MS) / (8 * DAY_MS)) - 1;
  const out: MarketDay[] = [];
  while (out.length < count) {
    const c = cycleAt(k++);
    if (c.display >= fromMs) out.push(c);
  }
  return out;
}

export function nextMarketDay(fromMs: number): MarketDay {
  return upcoming(1, fromMs)[0]!;
}

export function isMarketDay(dayMs: number): boolean {
  return nextMarketDay(dayMs).display === dayMs;
}

/** Set of day-of-month numbers that are market days in the given month. */
export function marketDaysInMonth(year: number, month: number): Set<number> {
  const start = Date.UTC(year, month, 1);
  const end = Date.UTC(year, month + 1, 1);
  const k = Math.floor((start - ANCHOR_MS) / (8 * DAY_MS)) - 1;
  const set = new Set<number>();
  for (let i = 0; i < 8; i++) {
    const c = cycleAt(k + i);
    if (c.display >= start && c.display < end) {
      set.add(new Date(c.display).getUTCDate());
    }
  }
  return set;
}

export function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function formatLong(ms: number): string {
  const d = new Date(ms);
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function formatShort(ms: number): string {
  const d = new Date(ms);
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

export function formatOrbit(ms: number): string {
  const d = new Date(ms);
  return `${WEEKDAYS[d.getUTCDay()]!.slice(0, 3)} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]!.slice(0, 3)}`;
}

/** Market opens 8:00 AM Lagos time, which is 07:00 UTC on the display date. */
export function opensAtMs(day: MarketDay): number {
  return day.display + 7 * 3_600_000;
}

/** Numbers-only countdown parts, clamped at zero once the market opens. */
export function countdownParts(
  day: MarketDay,
  nowMs: number,
): { d: number; h: number; m: number; s: number; open: boolean } {
  const diff = opensAtMs(day) - nowMs;
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, open: true };
  const total = Math.floor(diff / 1000);
  return {
    d: Math.floor(total / 86_400),
    h: Math.floor((total % 86_400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
    open: false,
  };
}

export function countdownText(day: MarketDay, isToday: boolean, nowMs: number): string {
  const diff = opensAtMs(day) - nowMs;
  if (isToday && diff <= 0) return 'Open now. Opened at 8:00 AM.';
  if (diff <= 0) return 'Counting down to market day';
  const s = Math.floor(diff / 1000);
  const d = Math.floor(s / 86_400);
  const h = Math.floor((s % 86_400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const parts: string[] = [];
  if (d) parts.push(`${d} ${d === 1 ? 'day' : 'days'}`);
  parts.push(`${h} ${h === 1 ? 'hour' : 'hours'}`);
  parts.push(`${m} ${m === 1 ? 'minute' : 'minutes'}`);
  parts.push(`${sec} ${sec === 1 ? 'second' : 'seconds'}`);
  return `${parts.join(', ')} to go`;
}

function icsStamp(d: Date): string {
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`
  );
}

export function icsFor(day: MarketDay, nowMs: number = Date.now()): string {
  const start = new Date(opensAtMs(day));
  const end = new Date(day.display + 8 * 3_600_000);
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Itam Market//Preview//EN',
    'BEGIN:VEVENT',
    `UID:itam-market-${icsStamp(start)}@itammarket`,
    `DTSTAMP:${icsStamp(new Date(nowMs))}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    'SUMMARY:Itam Market day',
    'DESCRIPTION:Itam Market day. Opens 8:00 AM. The market returns every 8 days and skips Sundays.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function icsFilename(day: MarketDay): string {
  const d = new Date(day.display);
  return `itam-market-${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}.ics`;
}

/** ISO date for a market day display date, e.g. 2027-01-05. */
export function isoDate(ms: number): string {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** Dynamic Get notified route for a specific market day. */
export function visitPath(day: MarketDay): string {
  return `/visit/${isoDate(day.display)}`;
}

/**
 * Parse a /visit/:date param. Returns the market day only when the param is
 * a real calendar date in YYYY-MM-DD form and the market actually holds that
 * day, Sunday shift included: the shifted Monday is valid, the Sunday it
 * moved from is not.
 */
export function parseMarketDateParam(param: string | undefined): MarketDay | null {
  if (!param || !/^\d{4}-\d{2}-\d{2}$/.test(param)) return null;
  const [y, m, d] = param.split('-').map(Number) as [number, number, number];
  const ms = Date.UTC(y, m - 1, d);
  if (isoDate(ms) !== param) return null;
  const candidate = upcoming(1, ms)[0]!;
  return candidate.display === ms ? candidate : null;
}
