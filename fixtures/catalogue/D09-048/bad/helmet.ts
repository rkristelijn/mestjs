// catalogue D09-048, bad form. INTENTIONAL (CWE-693): CORP turned off.
import helmet from 'helmet';

export const headers = helmet({ crossOriginResourcePolicy: false });
