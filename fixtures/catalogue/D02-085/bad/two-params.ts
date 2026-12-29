// catalogue D02-085, bad form. INTENTIONAL (CWE-1333): two params in one path segment.
import express from 'express';
const router = express.Router();
router.get('/:from-:to', (req, res) => res.json(req.params));
router.get('/:a:b', (req, res) => res.json(req.params));
export default router;
