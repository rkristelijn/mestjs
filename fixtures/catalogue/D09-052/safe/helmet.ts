// catalogue D09-052, safe form: X-Download-Options kept by helmet defaults.
import helmet from 'helmet';

export const headers = helmet({ xDownloadOptions: true });
