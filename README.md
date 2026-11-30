# hackathon-signup

The sign-up app we use for WeMakeDevs hackathons. Node 22, Express on the backend, plain HTML and JS on the frontend, Vitest + Supertest for tests.

## Layout

- `src/app.js` – Express app (exported for tests)
- `src/routes/signup.js` – `POST /api/signup` and `GET /api/signup`
- `src/utils/` – small helpers (slugify, dates, team size, email masking, etc.)
- `public/` – the sign-up form
- `tests/` – Vitest tests

## Commands

```bash
npm install
npm test      # vitest run
npm start     # http://localhost:3000
```

## Conventions

- ES modules everywhere
- Tests live in `tests/` and are named `*.test.js`
- Keep PRs small, one change per PR
