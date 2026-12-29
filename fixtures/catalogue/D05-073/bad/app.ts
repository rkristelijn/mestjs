// catalogue D05-073, bad form. INTENTIONAL (CWE-348): every X-Forwarded-For value is trusted.
import express from 'express';
export const app = express();
app.set('trust proxy', true);
