// catalogue D01-024, safe form: value checked to be a string first.
import { Router } from 'express';
import { User } from './models';
export const router = Router();

router.get('/users', async (req, res) => {
  if (typeof req.query.name !== 'string') return res.sendStatus(400);
  res.json(await User.find({ name: String(req.query.name) }));
});
