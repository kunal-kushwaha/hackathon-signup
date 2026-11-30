const form = document.querySelector('#signup');
const message = document.querySelector('#message');

// Mirrors src/utils/validateSignup.js; the server is still the source of truth.
function validate({ name = '', email = '', password = '', team = '' }) {
  if (!name.trim()) return 'Name is required';
  if (name.trim().length > 100) return 'Name must be at most 100 characters';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || email.trim().length > 254) {
    return 'Email is not valid';
  }
  if (password.length < 8) return 'Password must be at least 8 characters';
  if (password.length > 128) return 'Password must be at most 128 characters';
  if (team.trim().length > 50) return 'Team must be at most 50 characters';
  if (team.trim() && !/[a-z0-9]/i.test(team.normalize('NFKD'))) {
    return 'Team must contain letters or numbers';
  }
  return null;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(form));
  const problem = validate(body);
  if (problem) {
    message.textContent = problem;
    return;
  }
  try {
    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    message.textContent = res.ok ? `You're in, ${data.name}!` : data.error || 'Something went wrong';
  } catch {
    message.textContent = 'Something went wrong';
  }
});
