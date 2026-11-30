import { describe, it, expect } from 'vitest';
import { slugify } from '../../src/utils/slugify.js';

describe('slugify', () => {
  it('lowercases and hyphenates words', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('keeps digits', () => {
    expect(slugify('Team 42 Rocks')).toBe('team-42-rocks');
  });

  it('returns an empty string for empty input', () => {
    expect(slugify('')).toBe('');
  });

  it('strips accents and diacritics', () => {
    expect(slugify('Café Crème')).toBe('cafe-creme');
    expect(slugify('Ångström Über Señor')).toBe('angstrom-uber-senor');
    expect(slugify('Crème brûlée')).toBe('creme-brulee');
  });

  it('strips decomposed combining marks', () => {
    expect(slugify('e\u0301cole')).toBe('ecole');
  });

  it('replaces punctuation with a single hyphen', () => {
    expect(slugify("Hack!@# the (Planet)")).toBe('hack-the-planet');
    expect(slugify("it's a team_name.v2")).toBe('it-s-a-team-name-v2');
  });

  it('collapses runs of separators and whitespace', () => {
    expect(slugify('a   b---c___d \t\n e')).toBe('a-b-c-d-e');
  });

  it('trims leading and trailing separators', () => {
    expect(slugify('  --Hello World!!  ')).toBe('hello-world');
    expect(slugify('***team***')).toBe('team');
  });

  it('returns an empty string when nothing alphanumeric remains', () => {
    expect(slugify('!!! --- ???')).toBe('');
    expect(slugify('日本語')).toBe('');
  });

  it('drops non-latin characters but keeps the latin ones', () => {
    expect(slugify('Team 日本 One')).toBe('team-one');
  });

  it('applies NFKD compatibility folding (e.g. ligatures, full-width)', () => {
    expect(slugify('ﬁsh')).toBe('fish');
    expect(slugify('ＡＢＣ１２３')).toBe('abc123');
  });

  it('does not transliterate characters without a decomposition', () => {
    expect(slugify('Straße')).toBe('stra-e');
  });

  it('is idempotent', () => {
    const once = slugify('  Héllo, Wörld!  ');
    expect(slugify(once)).toBe(once);
  });

  it('coerces non-string input with String()', () => {
    expect(slugify(123)).toBe('123');
    expect(slugify(true)).toBe('true');
    expect(slugify(null)).toBe('null');
    expect(slugify(undefined)).toBe('undefined');
    expect(slugify(['A B', 'C'])).toBe('a-b-c');
    expect(slugify({})).toBe('object-object');
  });
});
