import { describe, it, expect } from 'vitest';
import { validateSignup } from '../src/utils/validateSignup.js';

const good = { name: 'Ada Lovelace', email: 'ada@example.com', password: 'correct-horse', team: 'Team Rocket' };

describe('validateSignup', () => {
  it('accepts a valid payload and cleans values', () => {
    const r = validateSignup({ ...good, name: '  Ada  ', email: ' Ada@Example.COM ' });
    expect(r.valid).toBe(true);
    expect(r.values).toEqual({ name: 'Ada', email: 'ada@example.com', password: 'correct-horse', team: 'Team Rocket' });
  });

  it('treats team as optional', () => {
    for (const team of [undefined, null, '', '   ']) {
      const r = validateSignup({ ...good, team });
      expect(r.valid).toBe(true);
      expect(r.values.team).toBeNull();
    }
  });

  it('rejects a missing or non-object body', () => {
    for (const body of [undefined, null, 'x', [], 42]) {
      const r = validateSignup(body);
      expect(r.valid).toBe(false);
      expect(Object.keys(r.errors).sort()).toEqual(['email', 'name', 'password']);
    }
  });

  it.each([
    ['name', undefined],
    ['name', '   '],
    ['name', 123],
    ['name', 'a'.repeat(101)],
    ['email', undefined],
    ['email', 'not-an-email'],
    ['email', 'a@b'],
    ['email', 'a b@c.com'],
    ['email', `${'a'.repeat(250)}@x.com`],
    ['email', ['a@b.com']],
    ['password', undefined],
    ['password', 'short'],
    ['password', 'a'.repeat(129)],
    ['password', 12345678],
    ['team', 123],
    ['team', '!!!'],
    ['team', 'a'.repeat(51)],
  ])('rejects invalid %s: %j', (field, value) => {
    const r = validateSignup({ ...good, [field]: value });
    expect(r.valid).toBe(false);
    expect(Object.keys(r.errors)).toEqual([field]);
  });

  it('accepts boundary lengths', () => {
    const r = validateSignup({ ...good, name: 'a'.repeat(100), password: 'a'.repeat(8), team: 'a'.repeat(50) });
    expect(r.valid).toBe(true);
  });
});
