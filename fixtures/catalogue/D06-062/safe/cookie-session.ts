// catalogue D06-062, safe form: expires set through maxAge.
import cookieSession from 'cookie-session';
export const cs = cookieSession({
  name: 'sess',
  keys: [process.env.COOKIE_KEY!],
  maxAge: 30 * 60 * 1000,
});
