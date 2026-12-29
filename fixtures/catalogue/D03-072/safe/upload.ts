// catalogue D03-072, safe form: only raster images accepted, served as attachment.
import express from 'express';
import multer from 'multer';

const app = express();
const upload = multer({
  dest: 'uploads/',
  fileFilter: (_req, file, cb) => cb(null, ['image/png', 'image/jpeg'].includes(file.mimetype)),
});
app.use('/files', express.static('uploads', { setHeaders: (r) => r.setHeader('Content-Disposition', 'attachment') }));
app.post('/avatar', upload.single('f'), (_req, res) => res.sendStatus(201));
