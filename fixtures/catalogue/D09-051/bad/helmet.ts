// catalogue D09-051, bad form. INTENTIONAL (CWE-693): DNS prefetch allowed.
import helmet from 'helmet';

export const headers = helmet({ dnsPrefetchControl: { allow: true } });
