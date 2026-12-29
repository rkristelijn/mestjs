// catalogue D03-071, bad form. INTENTIONAL (CWE-79): marked output used without sanitizer.
const { marked } = require('marked');

function renderProfile(req, res) {
  const html = marked(req.body.bio);
  res.type('html').send('<div class="bio">' + html + '</div>');
}

module.exports = { renderProfile };
