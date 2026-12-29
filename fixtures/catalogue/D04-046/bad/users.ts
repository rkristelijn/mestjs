// catalogue D04-046, bad form. INTENTIONAL (CWE-639): id taken from url param.
import { Router } from 'express';
import { db } from './db';

const router = Router();
router.get('/users/:id', async (req, res) => {
  const user = await db.User.findOne({ where: { id: req.params.id } });
  res.json(user);
});
export default router;
