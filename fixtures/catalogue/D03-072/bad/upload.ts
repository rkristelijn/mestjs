// catalogue D03-072, bad form. INTENTIONAL (CWE-79): SVG upload served inline from app origin.
import express from 'express';
import multer from 'multer';

const app = express();
const upload = multer({
  dest: 'uploads/',
  fileFilter: (_req, file, cb) => cb(null, file.mimetype === 'image/svg+xml'),
});
app.use('/files', express.static('uploads'));
app.post('/avatar', upload.single('f'), (_req, res) => res.sendStatus(201));
