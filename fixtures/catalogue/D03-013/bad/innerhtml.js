// catalogue D03-013, bad form. INTENTIONAL (CWE-79): user HTML reaches innerHTML unsanitized.
async function loadComment(id) {
  const res = await fetch('/api/comments/' + id);
  const c = await res.json();
  document.getElementById('comment').innerHTML = c.html;
}
