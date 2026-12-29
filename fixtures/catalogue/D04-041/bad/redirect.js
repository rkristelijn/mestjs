// catalogue D04-041, bad form. INTENTIONAL (CWE-601): query value used as target.
const params = new URLSearchParams(location.search);
const next = params.get('next');
window.location = next;
