// catalogue D06-061, bad form. INTENTIONAL (CWE-1275): cookie-session without path.
import cookieSession from 'cookie-session';
export const cs = cookieSession({
  name: 'sess',
  keys: [process.env.COOKIE_KEY!],
});
