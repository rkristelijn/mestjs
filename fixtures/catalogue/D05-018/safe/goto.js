// catalogue D05-018, safe form: puppeteer goto with a fixed URL.
const express = require('express');
const puppeteer = require('puppeteer');
const app = express();
app.get('/shot', async (req, res) => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://example.invalid/report');
  res.send(await page.screenshot());
});
