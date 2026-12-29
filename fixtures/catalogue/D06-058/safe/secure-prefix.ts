// catalogue D06-058, safe form: __Secure- prefix where subdomains need the cookie, Domain allowed.
import session from 'express-session';
export const sess = session({
  name: '__Secure-sid',
  secret: process.env.SESSION_SECRET!,
  cookie: { secure: true, httpOnly: true, domain: 'example.invalid' },
});
