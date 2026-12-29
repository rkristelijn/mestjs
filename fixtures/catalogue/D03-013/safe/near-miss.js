// catalogue D03-013, safe form: sanitize-html before innerHTML, fixed regex only trims space.
const sanitizeHtml = require('sanitize-html');

async function loadComment(id) {
  const res = await fetch('/api/comments/' + id);
  const c = await res.json();
  const html = sanitizeHtml(c.html.replace(/\s+$/, ''));
  document.getElementById('comment').innerHTML = html;
}
