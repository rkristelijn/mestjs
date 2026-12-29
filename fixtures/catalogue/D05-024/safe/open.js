// catalogue D05-024, safe form: PhantomJS opens a fixed URL.
const express = require('express');
const phantom = require('phantom');
const app = express();
app.get('/render', async (req, res) => {
  const instance = await phantom.create();
  const page = await instance.createPage();
  await page.open('https://example.invalid/report');
  res.send(await page.property('content'));
});
