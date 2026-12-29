// catalogue D08-006, bad form. INTENTIONAL (CWE-532): pino without redact logs credentials.
import pino from 'pino';
const logger = pino();
export function log(req: any) {
  logger.info({ auth: req.headers.authorization, password: req.body.password });
}
