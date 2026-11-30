import { describe, it, expect } from 'vitest';
import { slugify } from '../../src/utils/slugify.js';

describe('slugify', () => {
  it('lowercases and hyphenates words', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('keeps digits', () => {
    expect(slugify('Hackathon 2026')).toBe('hackathon-2026');
  });

  it('leaves an already-valid slug unchanged', () => {
    expect(slugify('already-a-slug')).toBe('already-a-slug');
  });

  it('strips accents', () => {
    expect(slugify('Café Résumé')).toBe('cafe-resume');
    expect(slugify('Crème brûlée')).toBe('creme-brulee');
    expect(slugify('Año Nuevo')).toBe('ano-nuevo');
  });

  it('replaces punctuation with a single hyphen', () => {
    expect(slugify("Hello, World! It's 5pm.")).toBe('hello-world-it-s-5pm');
  });

  it('collapses runs of separators into one hyphen', () => {
    expect(slugify('a   b___c---d')).toBe('a-b-c-d');
  });

  it('trims leading and trailing separators', () => {
    expect(slugify('  --Hello World--  ')).toBe('hello-world');
    expect(slugify('!!!wow!!!')).toBe('wow');
  });

  it('returns an empty string for empty input', () => {
    expect(slugify('')).toBe('');
  });

  it('returns an empty string when nothing slug-safe remains', () => {
    expect(slugify('   ')).toBe('');
    expect(slugify('!@#$%^&*()')).toBe('');
    expect(slugify('日本語')).toBe('');
  });

  it('coerces numbers to strings', () => {
    expect(slugify(12345)).toBe('12345');
    expect(slugify(1.5)).toBe('1-5');
  });

  it('coerces other non-string input via String()', () => {
    expect(slugify(true)).toBe('true');
    expect(slugify(['Foo', 'Bar'])).toBe('foo-bar');
    expect(slugify({})).toBe('object-object');
  });

  it('normalizes compatibility characters', () => {
    expect(slugify('ﬁne')).toBe('fine');
    expect(slugify('Ⅻ')).toBe('xii');
  });
});
