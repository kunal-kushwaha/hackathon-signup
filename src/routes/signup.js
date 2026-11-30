import { Router } from 'express';
import { addSignup, listSignups } from '../store.js';
import { slugify } from '../utils/slugify.js';
import { validateSignup } from '../utils/validateSignup.js';

const router = Router();

router.post('/', (req, res) => {
  const { valid, errors, values } = validateSignup(req.body);
  if (!valid) {
    return res.status(400).json({ error: Object.values(errors)[0], errors });
  }
  const { name, email, password, team } = values;
  const record = addSignup({
    name,
    email,
    password,
    team: team ? slugify(team) : null,
  });
  res.status(201).json({ id: record.id, name: record.name, team: record.team });
});

router.get('/', (req, res) => {
  res.json(listSignups().map(({ password, ...rest }) => rest));
});

export default router;
