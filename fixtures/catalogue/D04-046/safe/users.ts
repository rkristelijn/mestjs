// catalogue D04-046, safe form: id taken from the authenticated user.
import { Router } from 'express';
import { db } from './db';

const router = Router();
router.get('/users/me', async (req: any, res) => {
  const user = await db.User.findOne({ where: { id: req.user.id } });
  res.json(user);
});
export default router;
