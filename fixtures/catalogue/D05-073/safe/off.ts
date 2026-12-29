// catalogue D05-073, safe form: no proxy in front, nothing trusted.
import express from 'express';
export const app = express();
app.set('trust proxy', false);
