// catalogue D02-006, safe form: storage name generated with randomUUID.
const multer = require('multer');
const crypto = require('crypto');
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, crypto.randomUUID()),
});
module.exports = multer({ storage });
