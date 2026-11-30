import { describe, it, expect } from 'vitest';
import { escapeHtml } from '../../src/utils/escapeHtml.js';

describe('escapeHtml', () => {
  it.each([
    ['&', '&amp;'],
    ['<', '&lt;'],
    ['>', '&gt;'],
    ['"', '&quot;'],
    ["'", '&#39;'],
  ])('escapes %s', (input, expected) => {
    expect(escapeHtml(input)).toBe(expected);
  });

  it('escapes all five characters in one string', () => {
    expect(escapeHtml(`<a href="x" title='y'>&</a>`)).toBe(
      '&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;',
    );
  });

  it('escapes every occurrence of a character', () => {
    expect(escapeHtml('<<>>')).toBe('&lt;&lt;&gt;&gt;');
  });

  it('does not double-escape in a single pass (ampersand first)', () => {
    expect(escapeHtml('&lt;')).toBe('&amp;lt;');
  });

  it('neutralizes a script injection', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;',
    );
  });

  it('leaves safe strings unchanged', () => {
    expect(escapeHtml('Hello, World 123 ünïcödé 🎉')).toBe('Hello, World 123 ünïcödé 🎉');
  });

  it('returns an empty string for an empty string', () => {
    expect(escapeHtml('')).toBe('');
  });

  it('returns an empty string for null', () => {
    expect(escapeHtml(null)).toBe('');
  });

  it('returns an empty string for undefined', () => {
    expect(escapeHtml(undefined)).toBe('');
    expect(escapeHtml()).toBe('');
  });

  it('coerces non-string values to strings', () => {
    expect(escapeHtml(42)).toBe('42');
    expect(escapeHtml(0)).toBe('0');
    expect(escapeHtml(false)).toBe('false');
    expect(escapeHtml(true)).toBe('true');
  });

  it('escapes special characters in coerced values', () => {
    expect(escapeHtml({ toString: () => '<b>' })).toBe('&lt;b&gt;');
    expect(escapeHtml(['<', '&'])).toBe('&lt;,&amp;');
  });

  it('always returns a string', () => {
    for (const v of [null, undefined, 1, {}, [], 'x']) {
      expect(typeof escapeHtml(v)).toBe('string');
    }
  });
});
