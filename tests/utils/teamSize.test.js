import { describe, it, expect } from 'vitest';
import { MIN_TEAM, MAX_TEAM, parseTeamSize } from '../../src/utils/teamSize.js';

describe('team size constants', () => {
  it('defines the allowed range', () => {
    expect(MIN_TEAM).toBe(1);
    expect(MAX_TEAM).toBe(4);
  });
});

describe('parseTeamSize', () => {
  it('accepts numbers within range', () => {
    for (let n = MIN_TEAM; n <= MAX_TEAM; n++) {
      expect(parseTeamSize(n)).toBe(n);
    }
  });

  it('accepts numeric strings within range', () => {
    expect(parseTeamSize('1')).toBe(1);
    expect(parseTeamSize('2')).toBe(2);
    expect(parseTeamSize('4')).toBe(4);
  });

  it('accepts the MIN_TEAM and MAX_TEAM boundaries', () => {
    expect(parseTeamSize(MIN_TEAM)).toBe(MIN_TEAM);
    expect(parseTeamSize(String(MAX_TEAM))).toBe(MAX_TEAM);
  });

  it('rejects values just outside the boundaries', () => {
    expect(parseTeamSize(MIN_TEAM - 1)).toBeNull();
    expect(parseTeamSize(MAX_TEAM + 1)).toBeNull();
    expect(parseTeamSize(String(MIN_TEAM - 1))).toBeNull();
    expect(parseTeamSize(String(MAX_TEAM + 1))).toBeNull();
  });

  it('rejects far out-of-range and negative values', () => {
    expect(parseTeamSize(0)).toBeNull();
    expect(parseTeamSize(-3)).toBeNull();
    expect(parseTeamSize('-1')).toBeNull();
    expect(parseTeamSize(100)).toBeNull();
    expect(parseTeamSize(Infinity)).toBeNull();
    expect(parseTeamSize(-Infinity)).toBeNull();
  });

  it('returns null for NaN and non-numeric strings', () => {
    expect(parseTeamSize(NaN)).toBeNull();
    expect(parseTeamSize('abc')).toBeNull();
    expect(parseTeamSize('')).toBeNull();
    expect(parseTeamSize('   ')).toBeNull();
    expect(parseTeamSize('NaN')).toBeNull();
  });

  it('returns null for null, undefined and other non-numeric types', () => {
    expect(parseTeamSize(null)).toBeNull();
    expect(parseTeamSize(undefined)).toBeNull();
    expect(parseTeamSize({})).toBeNull();
    expect(parseTeamSize([])).toBeNull();
    expect(parseTeamSize(true)).toBeNull();
  });

  it('tolerates surrounding whitespace and a leading plus', () => {
    expect(parseTeamSize(' 3 ')).toBe(3);
    expect(parseTeamSize('\t2\n')).toBe(2);
    expect(parseTeamSize('+2')).toBe(2);
  });

  describe('parseInt quirks (current behavior)', () => {
    it('accepts strings with trailing garbage', () => {
      expect(parseTeamSize('3abc')).toBe(3);
      expect(parseTeamSize('2 people')).toBe(2);
    });

    it('rejects strings with leading garbage', () => {
      expect(parseTeamSize('abc3')).toBeNull();
    });

    it('truncates decimals', () => {
      expect(parseTeamSize('2.9')).toBe(2);
      expect(parseTeamSize(3.7)).toBe(3);
      expect(parseTeamSize('4.9')).toBe(4);
      expect(parseTeamSize(0.5)).toBeNull();
      expect(parseTeamSize('0.9')).toBeNull();
    });

    it('does not parse hex or binary prefixes (radix 10)', () => {
      expect(parseTeamSize('0x3')).toBeNull();
      expect(parseTeamSize('0b11')).toBeNull();
    });

    it('does not interpret exponent notation in strings', () => {
      expect(parseTeamSize('1e1')).toBe(1);
      expect(parseTeamSize('4e2')).toBe(4);
    });

    it('parses the first element of an array via string coercion', () => {
      expect(parseTeamSize([3])).toBe(3);
      expect(parseTeamSize(['2', '9'])).toBe(2);
    });
  });
});
