// catalogue D09-008, safe form: helmet plus no-store on the API.
import express from 'express';
import helmet from 'helmet';

const app = express();
app.use(helmet());

app.get('/api/me', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ user: req.user });
});

app.listen(3000);
