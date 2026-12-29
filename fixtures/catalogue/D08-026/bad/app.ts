// catalogue D08-026, bad form. INTENTIONAL (CWE-209): no error middleware after routes.
import express from 'express';
import { router } from './routes';
const app = express();
app.use('/api', router);
app.listen(3000);
