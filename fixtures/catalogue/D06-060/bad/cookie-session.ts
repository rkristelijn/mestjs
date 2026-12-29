// catalogue D06-060, bad form. INTENTIONAL (CWE-1275): cookie-session without domain.
import cookieSession from 'cookie-session';
export const cs = cookieSession({
  name: 'sess',
  keys: [process.env.COOKIE_KEY!],
});
