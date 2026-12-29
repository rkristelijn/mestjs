// catalogue D05-018, bad form. INTENTIONAL (CWE-918): req.query url to page.goto.
const express = require('express');
const puppeteer = require('puppeteer');
const app = express();
app.get('/shot', async (req, res) => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(req.query.url);
  res.send(await page.screenshot());
});
