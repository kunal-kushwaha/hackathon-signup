// In-memory store. Good enough for a single event.
const signups = [];

export function addSignup(entry) {
  const record = { id: signups.length + 1, createdAt: new Date().toISOString(), ...entry };
  signups.push(record);
  return record;
}

export function listSignups() {
  return [...signups];
}

export function resetStore() {
  signups.length = 0;
}
