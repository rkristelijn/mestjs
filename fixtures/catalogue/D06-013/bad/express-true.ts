// catalogue D06-013, bad form. INTENTIONAL (CWE-348): trust proxy true on public app.
import express from 'express';
const app = express();
app.set('trust proxy', true);
app.listen(3000);
