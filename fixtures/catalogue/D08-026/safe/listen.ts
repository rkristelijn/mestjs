// catalogue D08-026, safe form: typed error middleware registered last, then listen.
import express, { NextFunction, Request, Response } from 'express';
const app = express();
app.get('/a', (req, res) => res.send('a'));
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({ error: 'internal error' });
});
app.listen(3000);
