// catalogue D06-058, safe form: __Host- prefix, Secure, Path=/, no Domain.
import session from 'express-session';
export const sess = session({
  name: '__Host-sid',
  secret: process.env.SESSION_SECRET!,
  cookie: { secure: true, httpOnly: true, path: '/' },
});
