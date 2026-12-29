// catalogue D05-073, safe form: only the local proxy is trusted.
import express from 'express';
export const app = express();
app.set('trust proxy', 'loopback');
