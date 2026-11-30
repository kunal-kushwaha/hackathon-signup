import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { resetStore, listSignups } from '../src/store.js';
import { validateSignup, LIMITS } from '../public/validateSignup.js';

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  password: 'correct-horse',
  team: 'Analytical Engines',
};

describe('validateSignup', () => {
  it('accepts a valid payload and normalizes it', () => {
    const r = validateSignup({ ...valid, name: '  Ada ', email: ' ADA@Example.com ' });
    expect(r.valid).toBe(true);
    expect(r.values).toMatchObject({ name: 'Ada', email: 'ada@example.com', team: 'Analytical Engines' });
  });

  it('treats team as optional', () => {
    for (const team of [undefined, null, '']) {
      const r = validateSignup({ ...valid, team });
      expect(r.valid).toBe(true);
      expect(r.values.team).toBeNull();
    }
  });

  it.each([undefined, null, 'string', 42])('rejects non-object input %s', (input) => {
    const r = validateSignup(input);
    expect(r.valid).toBe(false);
    expect(Object.keys(r.errors)).toEqual(['name', 'email', 'password']);
  });

  it.each([
    ['name', '   '],
    ['name', 'x'.repeat(LIMITS.NAME_MAX + 1)],
    ['name', 123],
    ['email', ''],
    ['email', 'not-an-email'],
    ['email', 'a@b'],
    ['email', 'a b@example.com'],
    ['email', `${'a'.repeat(LIMITS.EMAIL_MAX)}@example.com`],
    ['password', ''],
    ['password', 'short'],
    ['password', 'x'.repeat(LIMITS.PASSWORD_MAX + 1)],
    ['password', ['abcdefghij']],
    ['team', 'x'.repeat(LIMITS.TEAM_MAX + 1)],
    ['team', '!!!'],
    ['team', { a: 1 }],
  ])('rejects invalid %s: %j', (field, value) => {
    const r = validateSignup({ ...valid, [field]: value });
    expect(r.valid).toBe(false);
    expect(r.errors).toHaveProperty(field);
  });

  it('accepts passwords at the length boundaries and does not trim them', () => {
    expect(validateSignup({ ...valid, password: 'x'.repeat(LIMITS.PASSWORD_MIN) }).valid).toBe(true);
    expect(validateSignup({ ...valid, password: 'x'.repeat(LIMITS.PASSWORD_MAX) }).valid).toBe(true);
    expect(validateSignup({ ...valid, password: '  pad  pad  ' }).values.password).toBe('  pad  pad  ');
  });
});

describe('POST /api/signup', () => {
  beforeEach(() => resetStore());

  it('creates a signup and returns 201 without the password', async () => {
    const res = await request(createApp()).post('/api/signup').send(valid);
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 1, name: 'Ada Lovelace', team: 'analytical-engines' });
    expect(listSignups()[0]).toMatchObject({ email: 'ada@example.com' });
  });

  it('allows signup without a team', async () => {
    const { team, ...noTeam } = valid;
    const res = await request(createApp()).post('/api/signup').send(noTeam);
    expect(res.status).toBe(201);
    expect(res.body.team).toBeNull();
  });

  it.each([
    ['name', ''],
    ['email', 'nope'],
    ['password', 'short'],
    ['team', '???'],
  ])('returns 400 and stores nothing for invalid %s', async (field, value) => {
    const res = await request(createApp()).post('/api/signup').send({ ...valid, [field]: value });
    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty(field);
    expect(typeof res.body.error).toBe('string');
    expect(listSignups()).toHaveLength(0);
  });

  it.each([['empty', ''], ['whitespace-only', '   '], ['null', null]])('returns 400 for %s email', async (_label, email) => {
    const res = await request(createApp()).post('/api/signup').send({ ...valid, email });
    expect(res.status).toBe(400);
    expect(res.body.errors.email).toBe('Email is required');
    expect(listSignups()).toHaveLength(0);
  });

  it('returns 400 when email is missing', async () => {
    const { email, ...noEmail } = valid;
    const res = await request(createApp()).post('/api/signup').send(noEmail);
    expect(res.status).toBe(400);
    expect(res.body.errors.email).toBe('Email is required');
    expect(listSignups()).toHaveLength(0);
  });

  it('returns 400 listing every invalid field for an empty body', async () => {
    const res = await request(createApp()).post('/api/signup').send({});
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.errors)).toEqual(['name', 'email', 'password']);
  });

  it('returns 400 when no body is sent', async () => {
    const res = await request(createApp()).post('/api/signup');
    expect(res.status).toBe(400);
  });

  it('does not expose passwords on GET', async () => {
    await request(createApp()).post('/api/signup').send(valid);
    const res = await request(createApp()).get('/api/signup');
    expect(res.body[0]).not.toHaveProperty('password');
  });
});
