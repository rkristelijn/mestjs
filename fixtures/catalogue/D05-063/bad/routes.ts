// catalogue D05-063, bad form. INTENTIONAL (CWE-1059): old v1 and debug routes mounted.
import express from 'express';
const app = express();
app.use('/v1', legacyRouter);
app.use('/v3', currentRouter);
app.get('/beta/export', exportHandler);
app.listen(3000);
