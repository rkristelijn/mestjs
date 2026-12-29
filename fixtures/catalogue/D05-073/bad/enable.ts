// catalogue D05-073, bad form. INTENTIONAL (CWE-348): same as trust proxy true.
import express from 'express';
export const app = express();
app.enable('trust proxy');
