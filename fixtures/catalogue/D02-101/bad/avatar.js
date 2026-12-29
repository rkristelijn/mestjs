// catalogue D02-101, bad form. INTENTIONAL (CWE-434): only the file extension is checked.
const path = require('path');
module.exports = (req, res) => {
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!['.png', '.jpg'].includes(ext)) return res.status(400).end();
  res.sendStatus(201);
};
