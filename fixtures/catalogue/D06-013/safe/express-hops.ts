// catalogue D06-013, safe form: trust proxy as hop count.
import express from 'express';
const app = express();
app.set('trust proxy', 1);
app.listen(3000);
