import { describe, it, expect } from 'vitest';
import { formatDate } from '../../src/utils/formatDate.js';

describe('formatDate', () => {
  it('formats an ISO string as "D Mon YYYY"', () => {
    expect(formatDate('2026-12-05T10:00:00Z')).toBe('5 Dec 2026');
  });

  it('does not zero-pad the day', () => {
    expect(formatDate('2026-03-01T00:00:00Z')).toBe('1 Mar 2026');
    expect(formatDate('2026-03-15T00:00:00Z')).toBe('15 Mar 2026');
  });

  it('formats every month with the right abbreviation', () => {
    const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    names.forEach((name, i) => {
      expect(formatDate(new Date(Date.UTC(2025, i, 10)))).toBe(`10 ${name} 2025`);
    });
  });

  it('accepts Date objects', () => {
    expect(formatDate(new Date(Date.UTC(2026, 11, 5)))).toBe('5 Dec 2026');
  });

  it('accepts numeric timestamps (ms since epoch)', () => {
    expect(formatDate(Date.UTC(2024, 1, 29, 12))).toBe('29 Feb 2024');
    expect(formatDate(0)).toBe('1 Jan 1970');
  });

  it('gives the same result for Date, string and timestamp of the same instant', () => {
    const ts = Date.UTC(2026, 6, 4, 8, 30);
    expect(formatDate(new Date(ts))).toBe(formatDate(new Date(ts).toISOString()));
    expect(formatDate(ts)).toBe(formatDate(new Date(ts)));
  });

  it('uses UTC, not local time, at day boundaries', () => {
    expect(formatDate('2026-12-31T23:59:59.999Z')).toBe('31 Dec 2026');
    expect(formatDate('2027-01-01T00:00:00.000Z')).toBe('1 Jan 2027');
  });

  it('converts offsets to UTC before formatting', () => {
    // 2026-12-05 23:30 at UTC-05:00 is 2026-12-06 04:30 UTC
    expect(formatDate('2026-12-05T23:30:00-05:00')).toBe('6 Dec 2026');
    // 2026-12-05 01:00 at UTC+05:00 is 2026-12-04 20:00 UTC
    expect(formatDate('2026-12-05T01:00:00+05:00')).toBe('4 Dec 2026');
  });

  it('treats a date-only ISO string as UTC midnight', () => {
    expect(formatDate('2026-12-05')).toBe('5 Dec 2026');
  });

  it('handles leap days', () => {
    expect(formatDate('2024-02-29T00:00:00Z')).toBe('29 Feb 2024');
  });

  it('handles dates before 1970', () => {
    expect(formatDate(-1)).toBe('31 Dec 1969');
  });

  it('returns an empty string for an invalid date string', () => {
    expect(formatDate('not a date')).toBe('');
    expect(formatDate('')).toBe('');
    expect(formatDate('2026-13-45')).toBe('');
  });

  it('returns an empty string for an Invalid Date object', () => {
    expect(formatDate(new Date('garbage'))).toBe('');
  });

  it('returns an empty string for undefined, NaN, objects and out-of-range timestamps', () => {
    expect(formatDate(undefined)).toBe('');
    expect(formatDate(NaN)).toBe('');
    expect(formatDate({})).toBe('');
    expect(formatDate(8.64e15 + 1)).toBe('');
  });

  it('does not throw on invalid input', () => {
    expect(() => formatDate(Symbol.iterator.toString())).not.toThrow();
    expect(() => formatDate(undefined)).not.toThrow();
  });

  it('treats null as timestamp 0 (current behavior of new Date(null))', () => {
    expect(formatDate(null)).toBe('1 Jan 1970');
  });
});
