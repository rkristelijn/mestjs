// catalogue D09-004, bad form. INTENTIONAL (CWE-693): frameguard disabled.
import helmet from 'helmet';

export const headers = helmet({ frameguard: false });
