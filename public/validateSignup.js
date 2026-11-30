// Shared by the sign-up form (browser) and POST /api/signup (server).
// Keep this file dependency-free so it can run in both places.
export const LIMITS = {
  NAME_MAX: 100,
  EMAIL_MAX: 254,
  PASSWORD_MIN: 8,
  PASSWORD_MAX: 128,
  TEAM_MAX: 50,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns { valid, errors, values }. `errors` maps field name -> message,
// `values` holds the normalized input (trimmed name/email/team, lowercase email).
export function validateSignup(input) {
  const body = input && typeof input === 'object' ? input : {};
  const errors = {};

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!name) errors.name = 'Name is required';
  else if (name.length > LIMITS.NAME_MAX) errors.name = `Name must be at most ${LIMITS.NAME_MAX} characters`;

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email) errors.email = 'Email is required';
  else if (email.length > LIMITS.EMAIL_MAX || !EMAIL_RE.test(email)) errors.email = 'Email is not valid';

  const password = body.password;
  if (typeof password !== 'string' || !password) errors.password = 'Password is required';
  else if (password.length < LIMITS.PASSWORD_MIN) errors.password = `Password must be at least ${LIMITS.PASSWORD_MIN} characters`;
  else if (password.length > LIMITS.PASSWORD_MAX) errors.password = `Password must be at most ${LIMITS.PASSWORD_MAX} characters`;

  let team = null;
  if (body.team !== undefined && body.team !== null && body.team !== '') {
    if (typeof body.team !== 'string') errors.team = 'Team must be text';
    else {
      team = body.team.trim();
      if (team.length > LIMITS.TEAM_MAX) errors.team = `Team name must be at most ${LIMITS.TEAM_MAX} characters`;
      else if (!/[a-z0-9]/i.test(team)) errors.team = 'Team name must contain letters or numbers';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    values: { name, email, password, team },
  };
}
