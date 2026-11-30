import { describe, it, expect } from 'vitest';
import * as utils from '../../src/utils/index.js';
import { slugify } from '../../src/utils/slugify.js';
import { formatDate } from '../../src/utils/formatDate.js';
import { MIN_TEAM, MAX_TEAM, parseTeamSize } from '../../src/utils/teamSize.js';
import { chunk } from '../../src/utils/chunk.js';
import { maskEmail } from '../../src/utils/maskEmail.js';
import { escapeHtml } from '../../src/utils/escapeHtml.js';

describe('utils barrel', () => {
  it('re-exports every helper as the same function', () => {
    expect(utils.slugify).toBe(slugify);
    expect(utils.formatDate).toBe(formatDate);
    expect(utils.parseTeamSize).toBe(parseTeamSize);
    expect(utils.chunk).toBe(chunk);
    expect(utils.maskEmail).toBe(maskEmail);
    expect(utils.escapeHtml).toBe(escapeHtml);
  });

  it('re-exports the team size constants', () => {
    expect(utils.MIN_TEAM).toBe(MIN_TEAM);
    expect(utils.MAX_TEAM).toBe(MAX_TEAM);
  });

  it('exposes exactly the expected public API', () => {
    expect(Object.keys(utils).sort()).toEqual(
      [
        'MAX_TEAM',
        'MIN_TEAM',
        'chunk',
        'escapeHtml',
        'formatDate',
        'maskEmail',
        'parseTeamSize',
        'slugify',
      ].sort(),
    );
  });

  it('exported helpers are callable', () => {
    expect(utils.slugify('Hello World')).toBe('hello-world');
    expect(utils.parseTeamSize('2')).toBe(2);
    expect(utils.chunk([1, 2, 3], 2)).toEqual([[1, 2], [3]]);
    expect(utils.escapeHtml('<b>')).toBe('&lt;b&gt;');
    expect(utils.maskEmail('kunal@example.com')).toBe('k***l@example.com');
    expect(utils.formatDate('2026-12-05T00:00:00Z')).toBe('5 Dec 2026');
  });
});
