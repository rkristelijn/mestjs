// catalogue D10-028, safe form: content-length checked and redirects refused.
async function pull() {
  const res = await fetch('https://partner.example.invalid/export', { redirect: 'error' });
  if (Number(res.headers.get('content-length')) > 1_000_000) throw new Error('too large');
  return await res.json();
}
