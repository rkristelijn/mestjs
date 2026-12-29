// catalogue D06-067, bad form. INTENTIONAL (CWE-613): no store, so the in-memory MemoryStore is used.
import session from 'express-session';
export const sessions = () =>
  session({ name: 'sid', secret: process.env.SESSION_SECRET!, resave: false, saveUninitialized: false,
    cookie: { secure: true, httpOnly: true, sameSite: 'lax' } });
