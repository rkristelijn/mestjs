// catalogue D09-048, bad form. INTENTIONAL (CWE-693): cross-origin CORP on private data.
import helmet from 'helmet';
import express from 'express';

export const router = express.Router();
router.use('/private/invoices', helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
