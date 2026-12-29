// catalogue D01-024, bad form. INTENTIONAL (CWE-943): query value used untyped.
import { Router } from 'express';
import { User } from './models';
export const router = Router();

router.get('/users', async (req, res) => {
  res.json(await User.find({ name: req.query.name }));
});
