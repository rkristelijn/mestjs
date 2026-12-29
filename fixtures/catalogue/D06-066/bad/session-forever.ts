// catalogue D06-066, bad form. INTENTIONAL (CWE-613): rolling session, no lifetime limit.
import session from 'express-session';
export const sess = session({
  secret: process.env.SESSION_SECRET!,
  rolling: true,
  resave: false,
  saveUninitialized: false,
});
