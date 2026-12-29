// catalogue D09-053, safe form: permittedPolicies none.
import helmet from 'helmet';

export const headers = helmet.permittedCrossDomainPolicies({ permittedPolicies: 'none' });
