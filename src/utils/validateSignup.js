import { slugify } from './slugify.js';

export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;
export const TEAM_MAX = 50;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validates a sign-up payload. Returns { valid, errors, values } where errors is a
// map of field -> message and values holds the cleaned input (only meaningful when valid).
export function validateSignup(input) {
  const body = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const errors = {};
  const values = {};

  if (typeof body.name !== 'string' || !body.name.trim()) {
    errors.name = 'Name is required';
  } else if (body.name.trim().length > NAME_MAX) {
    errors.name = `Name must be at most ${NAME_MAX} characters`;
  } else {
    values.name = body.name.trim();
  }

  if (typeof body.email !== 'string' || !body.email.trim()) {
    errors.email = 'Email is required';
  } else if (body.email.trim().length > EMAIL_MAX || !EMAIL_RE.test(body.email.trim())) {
    errors.email = 'Email is not valid';
  } else {
    values.email = body.email.trim().toLowerCase();
  }

  if (typeof body.password !== 'string' || !body.password) {
    errors.password = 'Password is required';
  } else if (body.password.length < PASSWORD_MIN) {
    errors.password = `Password must be at least ${PASSWORD_MIN} characters`;
  } else if (body.password.length > PASSWORD_MAX) {
    errors.password = `Password must be at most ${PASSWORD_MAX} characters`;
  } else {
    values.password = body.password;
  }

  const team = body.team;
  if (team === undefined || team === null || (typeof team === 'string' && !team.trim())) {
    values.team = null;
  } else if (typeof team !== 'string') {
    errors.team = 'Team must be text';
  } else if (team.trim().length > TEAM_MAX) {
    errors.team = `Team must be at most ${TEAM_MAX} characters`;
  } else if (!slugify(team)) {
    errors.team = 'Team must contain letters or numbers';
  } else {
    values.team = team.trim();
  }

  return { valid: Object.keys(errors).length === 0, errors, values };
}
