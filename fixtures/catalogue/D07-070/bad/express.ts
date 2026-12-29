// catalogue D07-070, bad form. INTENTIONAL (CWE-798): literal cookie secret.
import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
app.use(cookieParser('kekse'));
