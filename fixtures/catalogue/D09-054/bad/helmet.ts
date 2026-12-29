// catalogue D09-054, bad form. INTENTIONAL (CWE-79): helmet.xssFilter enabled.
import express from 'express';
import helmet from 'helmet';

const app = express();
app.use(helmet.xssFilter());
