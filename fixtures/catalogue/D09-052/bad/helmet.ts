// catalogue D09-052, bad form. INTENTIONAL (CWE-693): X-Download-Options disabled.
import helmet from 'helmet';

export const headers = helmet({ xDownloadOptions: false });
