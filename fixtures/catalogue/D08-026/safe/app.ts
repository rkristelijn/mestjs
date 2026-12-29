// catalogue D08-026, safe form: error middleware registered after routes.
import express from 'express';
import { router } from './routes';
const app = express();
app.use('/api', router);
app.use((err, req, res, next) => {
  res.status(500).json({ error: 'internal error' });
});
app.listen(3000);
