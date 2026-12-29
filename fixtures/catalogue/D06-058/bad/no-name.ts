// catalogue D06-058, bad form. INTENTIONAL (CWE-614): no name, so the default connect.sid is used.
import session from 'express-session';
export const sess = session({
  secret: process.env.SESSION_SECRET!,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: true, httpOnly: true, path: '/' },
});
