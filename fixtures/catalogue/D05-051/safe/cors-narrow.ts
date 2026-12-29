// catalogue D05-051, safe form: narrow methods and headers, short max-age.
import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors({
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
  maxAge: 600,
  exposedHeaders: ['X-Request-Id'],
}));
