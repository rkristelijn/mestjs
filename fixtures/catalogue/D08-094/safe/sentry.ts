// catalogue D08-094, safe form: only the id is attached to the Sentry event.
import * as Sentry from '@sentry/node';
export function fail(err: Error, user: any) {
  Sentry.setUser({ id: user.id });
  Sentry.captureException(err);
}
