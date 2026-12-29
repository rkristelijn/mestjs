// catalogue D07-070, safe form: secrets list from configuration, supports rotation.
import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
const secrets = (process.env.COOKIE_SECRETS ?? '').split(',');
app.use(cookieParser(secrets));
