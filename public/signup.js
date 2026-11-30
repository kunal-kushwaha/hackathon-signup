import { validateSignup } from '/validateSignup.js';

const form = document.querySelector('#signup');
const message = document.querySelector('#message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(form));

  const { valid, errors } = validateSignup(body);
  for (const input of form.elements) {
    if (!input.name) continue;
    const error = errors[input.name];
    input.setAttribute('aria-invalid', error ? 'true' : 'false');
  }
  if (!valid) {
    message.textContent = Object.values(errors)[0];
    return;
  }

  const res = await fetch('/api/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  message.textContent = res.ok ? `You're in, ${data.name}!` : data.error || 'Something went wrong';
});
