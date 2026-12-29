// catalogue D09-003, safe form: helmet is the first middleware.
import express from 'express';
import helmet from 'helmet';
import { routes } from './routes';

const app = express();
app.use(helmet());
app.use(routes);
