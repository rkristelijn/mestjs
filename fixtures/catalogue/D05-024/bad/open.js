// catalogue D05-024, bad form. INTENTIONAL (CWE-918): req.query url to PhantomJS open.
const express = require('express');
const phantom = require('phantom');
const app = express();
app.get('/render', async (req, res) => {
  const instance = await phantom.create();
  const page = await instance.createPage();
  await page.open(req.query.url);
  res.send(await page.property('content'));
});
