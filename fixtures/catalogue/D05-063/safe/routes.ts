// catalogue D05-063, safe form: only the current version mounted.
import express from 'express';
const app = express();
app.use('/v3', currentRouter);
app.get('/export', exportHandler);
app.listen(3000);
