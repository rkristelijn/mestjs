// catalogue D09-054, safe form: helmet defaults, no xssFilter call.
import express from 'express';
import helmet from 'helmet';

const app = express();
// the X-XSS-Protection header is already 0 in helmet defaults
app.use(helmet());
