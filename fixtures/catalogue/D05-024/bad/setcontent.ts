// catalogue D05-024, bad form. INTENTIONAL (CWE-918): req.body html to setContent.
import express from 'express';
import phantom from 'phantom';
const app = express();
app.post('/render', async (req, res) => {
  const page = await (await phantom.create()).createPage();
  await page.setContent(req.body.html, 'http://example.invalid/');
  res.send(await page.property('content'));
});
