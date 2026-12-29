// catalogue D05-018, bad form. INTENTIONAL (CWE-918): req.body html to setContent.
import express from 'express';
import puppeteer from 'puppeteer';
const app = express();
app.post('/pdf', async (req, res) => {
  const page = await (await puppeteer.launch()).newPage();
  await page.setContent(req.body.html);
  res.send(await page.pdf());
});
