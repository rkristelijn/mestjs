// catalogue D09-052, safe form: explicit ieNoOpen on the download route.
import express from 'express';
import helmet from 'helmet';

const app = express();
app.use(helmet.ieNoOpen());
app.get('/download/:id', (req, res) => res.download(`/data/${req.params.id}.html`));
