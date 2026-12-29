// catalogue D04-081, bad form. INTENTIONAL (CWE-552): private uploads served.
import express from 'express';

const app = express();
app.use('/files', express.static('uploads/private'));
app.use(express.static(process.cwd()));
