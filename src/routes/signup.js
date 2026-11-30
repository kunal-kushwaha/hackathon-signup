import { Router } from 'express';
import { addSignup, listSignups } from '../store.js';
import { slugify } from '../utils/slugify.js';

const router = Router();

// TODO: validate input before saving
router.post('/', (req, res) => {
  const { name, email, password, team } = req.body;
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
