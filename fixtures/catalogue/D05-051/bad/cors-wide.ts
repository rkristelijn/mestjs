// catalogue D05-051, bad form. INTENTIONAL (CWE-942): wide methods, headers, long max-age.
import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors({
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'TRACE'],
  allowedHeaders: '*',
  maxAge: 86400,
  exposedHeaders: ['Authorization', 'Set-Cookie'],
}));
