// catalogue D09-047, safe form: helmet COEP credentialless.
import helmet from 'helmet';

export const headers = helmet({ crossOriginEmbedderPolicy: { policy: 'credentialless' } });
