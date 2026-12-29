// catalogue D09-052, bad form. INTENTIONAL (CWE-693): ieNoOpen off on user HTML download.
import express from 'express';
import helmet from 'helmet';

const app = express();
app.use(helmet({ ieNoOpen: false }));
app.get('/download/:id', (req, res) => res.download(`/data/${req.params.id}.html`));
