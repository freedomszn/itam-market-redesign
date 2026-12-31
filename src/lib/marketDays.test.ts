import { describe, expect, it } from 'vitest';
import {
  ANCHOR_MS,
  countdownParts,
  countdownText,
  cycleAt,
  formatLong,
  isMarketDay,
  isoDate,
  lagosToday,
  marketDaysInMonth,
  nextMarketDay,
  parseMarketDateParam,
  upcoming,
  visitPath,
} from './marketDays';

const utc = (y: number, m: number, d: number) => Date.UTC(y, m, d);

describe('anchor cycle', () => {
  it('anchors on Tuesday 5 January 2027', () => {
    expect(formatLong(ANCHOR_MS)).toBe('Tuesday 5 January 2027');
    expect(cycleAt(0)).toEqual({ underlying: ANCHOR_MS, display: ANCHOR_MS, shifted: false });
  });

  it('advances eight days at a time, weekday moving each cycle', () => {
    const days = upcoming(5, utc(2027, 0, 5)).map((c) => formatLong(c.display));
    expect(days).toEqual([
      'Tuesday 5 January 2027',
      'Wednesday 13 January 2027',
      'Thursday 21 January 2027',
      'Friday 29 January 2027',
      'Saturday 6 February 2027',
    ]);
  });
});

describe('Sunday shift', () => {
  it('moves a Sunday landing to Monday without restarting the cycle', () => {
    // 6 Feb + 8 days = Sunday 14 Feb 2027, so the market holds Mon 15 Feb.
    const shifted = cycleAt(5);
    expect(formatLong(shifted.underlying)).toBe('Sunday 14 February 2027');
    expect(formatLong(shifted.display)).toBe('Monday 15 February 2027');
    expect(shifted.shifted).toBe(true);
  });

  it('February 2027 sequence has Monday twice, then rotation continues', () => {
    const days = upcoming(4, utc(2027, 1, 6)).map((c) => formatLong(c.display));
    expect(days).toEqual([
      'Saturday 6 February 2027',
      'Monday 15 February 2027',
      'Monday 22 February 2027',
      'Tuesday 2 March 2027',
    ]);
  });

  it('never displays a market day on a Sunday', () => {
    for (const c of upcoming(60, utc(2026, 11, 31))) {
      expect(new Date(c.display).getUTCDay()).not.toBe(0);
    }
  });
});

describe('next market day', () => {
  it('from 31 December 2026 the next market day is 5 January 2027', () => {
    expect(formatLong(nextMarketDay(utc(2026, 11, 31)).display)).toBe('Tuesday 5 January 2027');
  });

  it('ring days are the market days after the centre date', () => {
    const list = upcoming(9, utc(2026, 11, 31));
    expect(formatLong(list[0]!.display)).toBe('Tuesday 5 January 2027');
    expect(formatLong(list[1]!.display)).toBe('Wednesday 13 January 2027');
    expect(list).toHaveLength(9);
  });
});

describe('market-is-today', () => {
  it('recognises a market day and the shifted Monday', () => {
    expect(isMarketDay(utc(2027, 0, 5))).toBe(true);
    expect(isMarketDay(utc(2027, 1, 15))).toBe(true);
    expect(isMarketDay(utc(2027, 1, 14))).toBe(false);
    expect(isMarketDay(utc(2026, 11, 31))).toBe(false);
  });

  it('countdown reads open now after 8:00 AM Lagos on market day', () => {
    const day = nextMarketDay(utc(2027, 0, 5));
    // 07:30 UTC = 08:30 Lagos.
    expect(countdownText(day, true, utc(2027, 0, 5) + 7.5 * 3_600_000)).toBe(
      'Open now. Opened at 8:00 AM.',
    );
    expect(countdownText(day, false, utc(2026, 11, 31))).toContain('to go');
  });

  it('countdown parts are numbers only and clamp at zero when open', () => {
    const day = nextMarketDay(utc(2026, 11, 31));
    // 31 Dec 2026 00:00 UTC to 5 Jan 2027 07:00 UTC = 5d 7h.
    expect(countdownParts(day, utc(2026, 11, 31))).toEqual({
      d: 5, h: 7, m: 0, s: 0, open: false,
    });
    expect(countdownParts(day, utc(2027, 0, 5) + 8 * 3_600_000)).toEqual({
      d: 0, h: 0, m: 0, s: 0, open: true,
    });
  });
});

describe('calendar and Lagos today', () => {
  it('marks February 2027 market days', () => {
    expect([...marketDaysInMonth(2027, 1)].sort((a, b) => a - b)).toEqual([6, 15, 22]);
  });

  it('lagosToday uses UTC+1', () => {
    // 23:30 UTC on 31 Dec is already 1 Jan in Lagos.
    expect(lagosToday(utc(2026, 11, 31) + 23.5 * 3_600_000)).toBe(utc(2027, 0, 1));
    expect(lagosToday(utc(2026, 11, 31) + 10 * 3_600_000)).toBe(utc(2026, 11, 31));
  });
});

describe('dynamic visit route param', () => {
  it('accepts a real market day and builds its route', () => {
    const day = parseMarketDateParam('2027-01-05');
    expect(day).not.toBeNull();
    expect(formatLong(day!.display)).toBe('Tuesday 5 January 2027');
    expect(isoDate(day!.display)).toBe('2027-01-05');
    expect(visitPath(day!)).toBe('/visit/2027-01-05');
  });

  it('accepts the shifted Monday, rejects the Sunday it moved from', () => {
    const shifted = parseMarketDateParam('2027-02-15');
    expect(shifted?.shifted).toBe(true);
    expect(formatLong(shifted!.underlying)).toBe('Sunday 14 February 2027');
    expect(parseMarketDateParam('2027-02-14')).toBeNull();
  });

  it('rejects non-market, impossible and malformed dates', () => {
    expect(parseMarketDateParam('2027-01-06')).toBeNull();
    expect(parseMarketDateParam('2027-02-30')).toBeNull();
    expect(parseMarketDateParam('2027-13-05')).toBeNull();
    expect(parseMarketDateParam('5-jan-2027')).toBeNull();
    expect(parseMarketDateParam('2027-1-5')).toBeNull();
    expect(parseMarketDateParam('')).toBeNull();
    expect(parseMarketDateParam(undefined)).toBeNull();
  });
});
