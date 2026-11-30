export const MIN_TEAM = 1;
export const MAX_TEAM = 4;

// Parses team size from a form field. Returns null if it's not a valid size.
export function parseTeamSize(value) {
  const n = Number.parseInt(value, 10);
  if (Number.isNaN(n)) return null;
  if (n < MIN_TEAM || n > MAX_TEAM) return null;
  return n;
}
