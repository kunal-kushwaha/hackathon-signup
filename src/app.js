import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import signupRouter from './routes/signup.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  app.get('/api/health', (req, res) => res.json({ ok: true }));
  app.use('/api/signup', signupRouter);

  return app;
}
