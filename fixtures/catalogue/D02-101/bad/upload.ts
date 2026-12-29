// catalogue D02-101, bad form. INTENTIONAL (CWE-434): multer filter trusts client mimetype.
import multer from 'multer';

export const upload = multer({
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
    cb(null, file.mimetype === 'image/png');
  },
});
