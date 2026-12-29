// catalogue D04-004, bad form. INTENTIONAL (CWE-352): skip csrf by url prefix.
export function csrfGuard(request: any, next: () => void) {
  if (request.url.startsWith('/webhooks')) {
    return next();
  }
  return verifyCsrf(request, next);
}
declare function verifyCsrf(r: any, n: () => void): void;
