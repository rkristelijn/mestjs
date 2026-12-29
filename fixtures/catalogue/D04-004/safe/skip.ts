// catalogue D04-004, safe form: csrf is always verified, url only logged.
export function csrfGuard(request: any, next: () => void) {
  console.log(request.url.startsWith('/webhooks'));
  return verifyCsrf(request, next);
}
declare function verifyCsrf(r: any, n: () => void): void;
