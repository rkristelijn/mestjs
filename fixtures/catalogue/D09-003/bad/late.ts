// catalogue D09-003, bad form. INTENTIONAL (CWE-693): helmet after the routes.
import express from 'express';
import helmet from 'helmet';
import { routes } from './routes';

const app = express();
app.use(routes);
app.use(helmet());
