// catalogue D06-102, bad form. INTENTIONAL (CWE-922): id token in sessionStorage.
const res = await fetch('/api/login', { method: 'POST', body });
const data = await res.json();
sessionStorage.setItem('id_token', data.idToken);
