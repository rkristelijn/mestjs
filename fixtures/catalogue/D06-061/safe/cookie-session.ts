// catalogue D06-061, safe form: cookie-session with path.
import cookieSession from 'cookie-session';
export const cs = cookieSession({
  name: 'sess',
  keys: [process.env.COOKIE_KEY!],
  path: '/',
});
