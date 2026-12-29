// catalogue D06-058, bad form. INTENTIONAL (CWE-614): __Host- cookie options spread over lines.
export function setSession(res, id: string) {
  res.cookie('__Host-sid', id, {
    secure: true,
    httpOnly: true,
    domain: 'example.invalid',
  });
}
