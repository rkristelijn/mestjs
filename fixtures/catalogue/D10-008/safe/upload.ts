// catalogue D10-008, safe form: explicit limits.
import multer from 'multer';
export const upload = multer({ dest: '/tmp/uploads', limits: { fileSize: 5_000_000, files: 1, fields: 10 } });
