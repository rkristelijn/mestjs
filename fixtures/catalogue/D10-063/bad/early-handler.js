// catalogue D10-063, bad form. INTENTIONAL (CWE-209): error handler registered before the routes.
const express = require('express');
const app = express();

app.use((err, req, res, next) => res.status(500).send('error'));
app.get('/users/:id', async (req, res) => {
  res.json(await db.users.get(req.params.id));
});
