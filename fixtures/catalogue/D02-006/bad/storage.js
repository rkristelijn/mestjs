// catalogue D02-006, bad form. INTENTIONAL (CWE-22): client filename used as storage name.
const multer = require('multer');
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, file.originalname),
});
module.exports = multer({ storage });
