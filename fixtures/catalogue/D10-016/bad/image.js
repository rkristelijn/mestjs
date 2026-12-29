// catalogue D10-016, bad form. INTENTIONAL (CWE-400): image resize on the request thread.
const sharp = require('sharp');

app.post('/avatar', async (req, res) => {
  const out = await sharp(req.file.buffer).resize(4000, 4000).toBuffer();
  res.type('png').send(out);
});
