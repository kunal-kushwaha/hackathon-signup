import { describe, it, expect } from 'vitest';
import { formatDate } from '../../src/utils/formatDate.js';

describe('formatDate', () => {
  it('formats a Date object as "D Mon YYYY"', () => {
    expect(formatDate(new Date(Date.UTC(2026, 11, 5)))).toBe('5 Dec 2026');
  });

  it('does not zero-pad the day', () => {
    expect(formatDate(new Date(Date.UTC(2026, 0, 1)))).toBe('1 Jan 2026');
    expect(formatDate(new Date(Date.UTC(2026, 0, 31)))).toBe('31 Jan 2026');
  });

  it('formats ISO strings', () => {
    expect(formatDate('2026-12-05T10:30:00Z')).toBe('5 Dec 2026');
    expect(formatDate('2024-02-29')).toBe('29 Feb 2024');
  });

  it('formats numeric timestamps (ms since epoch)', () => {
    expect(formatDate(0)).toBe('1 Jan 1970');
    expect(formatDate(Date.UTC(2030, 6, 4, 12))).toBe('4 Jul 2030');
  });

  it('covers every month abbreviation', () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    months.forEach((name, i) => {
      expect(formatDate(new Date(Date.UTC(2026, i, 15)))).toBe(`15 ${name} 2026`);
    });
  });

  it('uses UTC at the end of the day boundary', () => {
    expect(formatDate('2026-12-31T23:59:59.999Z')).toBe('31 Dec 2026');
  });

  it('uses UTC at the start of the day boundary', () => {
    expect(formatDate('2027-01-01T00:00:00.000Z')).toBe('1 Jan 2027');
  });

  it('uses UTC regardless of the offset in the input string', () => {
    // 2026-12-05 23:30 at UTC-05:00 is 2026-12-06 04:30 UTC
    expect(formatDate('2026-12-05T23:30:00-05:00')).toBe('6 Dec 2026');
    // 2026-12-06 01:00 at UTC+02:00 is 2026-12-05 23:00 UTC
    expect(formatDate('2026-12-06T01:00:00+02:00')).toBe('5 Dec 2026');
  });

  it('handles leap day', () => {
    expect(formatDate(Date.UTC(2024, 1, 29))).toBe('29 Feb 2024');
  });

  it('returns an empty string for an invalid Date', () => {
    expect(formatDate(new Date('nope'))).toBe('');
  });

  it('returns an empty string for unparseable strings', () => {
    expect(formatDate('not a date')).toBe('');
    expect(formatDate('')).toBe('');
  });

  it('returns an empty string for undefined and NaN', () => {
    expect(formatDate(undefined)).toBe('');
    expect(formatDate(NaN)).toBe('');
  });

  it('returns an empty string for objects that are not dates', () => {
    expect(formatDate({})).toBe('');
  });
});
