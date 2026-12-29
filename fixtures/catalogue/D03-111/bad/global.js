// catalogue D03-111, bad form. INTENTIONAL (CWE-79): config read from clobberable window global.
const cfg = window.config || { apiBase: 'https://example.invalid' };
if (window.debugMode) {
  loadScript(window.scriptUrl);
}
