// catalogue D09-053, bad form. INTENTIONAL (CWE-693): all cross-domain policies allowed.
import helmet from 'helmet';

export const headers = helmet.permittedCrossDomainPolicies({ permittedPolicies: 'all' });
