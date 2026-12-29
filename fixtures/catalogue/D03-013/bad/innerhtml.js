// catalogue D03-013, bad form. INTENTIONAL (CWE-79): regex filter instead of a sanitizer before innerHTML.
async function loadComment(id) {
  const res = await fetch('/api/comments/' + id);
  const c = await res.json();
  const html = c.html.replace(/<script[^>]*>/gi, '');
  document.getElementById('comment').innerHTML = html;
}
