// catalogue D10-008, bad form. INTENTIONAL (CWE-770): no size, file or field limits.
import multer from 'multer';
export const upload = multer({ dest: '/tmp/uploads' });
