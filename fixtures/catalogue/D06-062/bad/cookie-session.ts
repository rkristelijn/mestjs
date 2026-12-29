// catalogue D06-062, bad form. INTENTIONAL (CWE-613): cookie-session without maxAge.
import cookieSession from 'cookie-session';
export const cs = cookieSession({
  name: 'sess',
  keys: [process.env.COOKIE_KEY!],
});
