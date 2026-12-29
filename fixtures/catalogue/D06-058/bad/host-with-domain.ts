// catalogue D06-058, bad form. INTENTIONAL (CWE-614): __Host- cookie with Domain.
export function setSession(res, id: string) {
  res.cookie('__Host-sid', id, { secure: true, domain: 'example.invalid', path: '/' });
}
