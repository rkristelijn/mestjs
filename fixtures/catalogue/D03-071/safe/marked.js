// catalogue D03-071, safe form: marked output goes through sanitize-html.
const { marked } = require('marked');
const sanitizeHtml = require('sanitize-html');

function renderProfile(req, res) {
  const html = sanitizeHtml(marked.parse(req.body.bio));
  res.type('html').send('<div class="bio">' + html + '</div>');
}

module.exports = { renderProfile };
