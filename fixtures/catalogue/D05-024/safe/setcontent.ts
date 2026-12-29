// catalogue D05-024, safe form: request value escaped into a fixed template.
import express from 'express';
import phantom from 'phantom';
import escapeHtml from 'escape-html';
const app = express();
app.post('/render', async (req, res) => {
  const page = await (await phantom.create()).createPage();
  await page.setContent(`<p>${escapeHtml(String(req.body.name))}</p>`, 'http://example.invalid/');
  res.send(await page.property('content'));
});
