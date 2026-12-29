// catalogue D02-024, safe form: merge of trusted constants only, no request data.
import { merge } from 'lodash';
const defaults = { theme: 'dark' };
const overrides = { theme: 'light' };
export const cfg = merge({}, defaults, overrides);
