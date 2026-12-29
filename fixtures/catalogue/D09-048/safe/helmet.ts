// catalogue D09-048, safe form: CORP same-site.
import helmet from 'helmet';

export const headers = helmet({ crossOriginResourcePolicy: { policy: 'same-site' } });
