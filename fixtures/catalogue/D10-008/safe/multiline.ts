// catalogue D10-008, safe form: options over several lines.
import multer from 'multer';
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 2 * 1024 * 1024,
    files: 3,
  },
});
