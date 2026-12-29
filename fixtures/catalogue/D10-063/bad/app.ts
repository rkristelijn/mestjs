// catalogue D10-063, bad form. INTENTIONAL (CWE-209): no error middleware, default error page returned.
import express from 'express';

const app = express();
app.get('/users/:id', async (req, res) => {
  res.json(await db.users.get(req.params.id));
});
app.listen(3000);
