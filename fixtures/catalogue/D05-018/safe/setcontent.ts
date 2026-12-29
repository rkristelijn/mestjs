// catalogue D05-018, safe form: req.body only escaped into a fixed template.
import express from 'express';
import puppeteer from 'puppeteer';
import escapeHtml from 'escape-html';
const app = express();
app.post('/pdf', async (req, res) => {
  const page = await (await puppeteer.launch()).newPage();
  await page.setContent(`<p>${escapeHtml(String(req.body.name))}</p>`);
  res.send(await page.pdf());
});
