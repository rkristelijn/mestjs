// catalogue D04-041, bad form. INTENTIONAL (CWE-601): parameter used as target.
export function goTo(target: string) {
  window.location.href = target;
}

export function openExternal(url: string) {
  window.open(url);
}
