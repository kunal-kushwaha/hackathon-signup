import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { listSignups, resetStore } from '../src/store.js';

const good = { name: 'Ada Lovelace', email: 'ada@example.com', password: 'correct-horse', team: 'Team Rocket' };

describe('POST /api/signup', () => {
  beforeEach(() => resetStore());

  it('creates a signup with a valid payload', async () => {
    const res = await request(createApp()).post('/api/signup').send(good);
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 1, name: 'Ada Lovelace', team: 'team-rocket' });
    expect(listSignups()).toHaveLength(1);
  });

  it('stores trimmed, lowercased values and a null team when omitted', async () => {
    const res = await request(createApp())
      .post('/api/signup')
      .send({ name: ' Ada ', email: ' ADA@Example.com ', password: 'correct-horse' });
    expect(res.status).toBe(201);
    expect(res.body.team).toBeNull();
    expect(listSignups()[0]).toMatchObject({ name: 'Ada', email: 'ada@example.com', team: null });
  });

  it.each([
    ['name', ''],
    ['email', 'nope'],
    ['password', 'short'],
    ['team', '???'],
  ])('returns 400 for invalid %s', async (field, value) => {
    const res = await request(createApp()).post('/api/signup').send({ ...good, [field]: value });
    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty(field);
    expect(res.body.error).toBe(res.body.errors[field]);
    expect(listSignups()).toHaveLength(0);
  });

  it('reports every invalid field', async () => {
    const res = await request(createApp()).post('/api/signup').send({});
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.errors).sort()).toEqual(['email', 'name', 'password']);
  });

  it('returns 400 when no JSON body is sent', async () => {
    const res = await request(createApp()).post('/api/signup');
    expect(res.status).toBe(400);
  });

  it('does not expose passwords on GET', async () => {
    await request(createApp()).post('/api/signup').send(good);
    const res = await request(createApp()).get('/api/signup');
    expect(res.body[0]).not.toHaveProperty('password');
  });
});
