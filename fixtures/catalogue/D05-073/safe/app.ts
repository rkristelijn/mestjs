// catalogue D05-073, safe form: exactly one trusted proxy hop.
import express from 'express';
export const app = express();
app.set('trust proxy', 1);
