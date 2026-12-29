// catalogue D09-048, safe form: cross-origin CORP only on a public logo route.
import helmet from 'helmet';
import express from 'express';

export const router = express.Router();
router.use('/public/logo', helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
