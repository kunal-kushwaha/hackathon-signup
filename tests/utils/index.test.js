import { describe, it, expect } from 'vitest';
import * as utils from '../../src/utils/index.js';
import { slugify } from '../../src/utils/slugify.js';
import { formatDate } from '../../src/utils/formatDate.js';
import { parseTeamSize, MIN_TEAM, MAX_TEAM } from '../../src/utils/teamSize.js';
import { chunk } from '../../src/utils/chunk.js';
import { maskEmail } from '../../src/utils/maskEmail.js';
import { escapeHtml } from '../../src/utils/escapeHtml.js';

describe('utils index', () => {
  it('re-exports every helper', () => {
    expect(utils.slugify).toBe(slugify);
    expect(utils.formatDate).toBe(formatDate);
    expect(utils.parseTeamSize).toBe(parseTeamSize);
    expect(utils.MIN_TEAM).toBe(MIN_TEAM);
    expect(utils.MAX_TEAM).toBe(MAX_TEAM);
    expect(utils.chunk).toBe(chunk);
    expect(utils.maskEmail).toBe(maskEmail);
    expect(utils.escapeHtml).toBe(escapeHtml);
  });

  it('exposes functions and numeric constants with the expected types', () => {
    for (const name of ['slugify', 'formatDate', 'parseTeamSize', 'chunk', 'maskEmail', 'escapeHtml']) {
      expect(typeof utils[name]).toBe('function');
    }
    expect(typeof utils.MIN_TEAM).toBe('number');
    expect(typeof utils.MAX_TEAM).toBe('number');
  });
});
