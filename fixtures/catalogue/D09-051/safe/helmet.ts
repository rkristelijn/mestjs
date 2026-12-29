// catalogue D09-051, safe form: DNS prefetch disabled.
import helmet from 'helmet';

export const headers = helmet({ dnsPrefetchControl: { allow: false } });
