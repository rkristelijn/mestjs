// catalogue D09-003, safe form (near miss): helmet right after cors and json, before the routes.
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { routes } from './routes';

const app = express();
app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(routes);
app.listen(3000);
