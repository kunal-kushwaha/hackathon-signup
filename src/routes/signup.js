import { Router } from 'express';
import { addSignup, listSignups } from '../store.js';
import { slugify } from '../utils/slugify.js';
import { validateSignup } from '../../public/validateSignup.js';

const router = Router();

router.post('/', (req, res) => {
  const { valid, errors, values } = validateSignup(req.body);
  if (!valid) {
    return res.status(400).json({ error: Object.values(errors)[0], errors });
  }
  const record = addSignup({
    name: values.name,
    email: values.email,
    password: values.password,
    team: values.team ? slugify(values.team) : null,
  });
  res.status(201).json({ id: record.id, name: record.name, team: record.team });
});

router.get('/', (req, res) => {
  res.json(listSignups().map(({ password, ...rest }) => rest));
});

export default router;
