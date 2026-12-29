// catalogue D06-067, bad form. INTENTIONAL (CWE-613): MemoryStore chosen on purpose.
import session from 'express-session';
export const sessions = () =>
  session({ name: 'sid', store: new session.MemoryStore(), secret: process.env.SESSION_SECRET!, resave: false, saveUninitialized: false });
