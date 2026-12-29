// catalogue D08-094, bad form. INTENTIONAL (CWE-359): whole user and password sent to Sentry.
import * as Sentry from '@sentry/node';
export function fail(err: Error, user: any, password: string) {
  Sentry.setUser(user);
  Sentry.captureException(err, { extra: { password } });
}
