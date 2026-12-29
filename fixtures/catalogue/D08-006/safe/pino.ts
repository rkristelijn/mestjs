// catalogue D08-006, safe form: pino with redact for credentials.
import pino from 'pino';
const logger = pino({ redact: ['req.headers.authorization', '*.password'] });
export function log(req: any) {
  logger.info({ req });
}
