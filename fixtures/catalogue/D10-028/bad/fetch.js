// catalogue D10-028, bad form. INTENTIONAL (CWE-770): whole third-party body read without a cap.
async function pull() {
  const res = await fetch('https://partner.example.invalid/export');
  return await res.json();
}
