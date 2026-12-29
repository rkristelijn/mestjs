// catalogue D09-004, safe form: frameguard set to deny.
import helmet from 'helmet';

export const headers = helmet({ frameguard: { action: 'deny' } });
