// catalogue D09-046, bad form. INTENTIONAL (CWE-693): COOP turned off.
import helmet from 'helmet';

export const headers = helmet({ crossOriginOpenerPolicy: false });
