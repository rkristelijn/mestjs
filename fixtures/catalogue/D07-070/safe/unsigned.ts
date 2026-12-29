// catalogue D07-070, safe form: cookieParser without secret, literal only in a comment.
import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
// was: cookieParser('kekse')
app.use(cookieParser(process.env.COOKIE_SECRET));
