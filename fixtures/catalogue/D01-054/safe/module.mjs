// catalogue D01-054, safe form: ES module, eval only mentioned in a comment.
import data from './data.mjs';

// eval(data.count) was replaced by parseInt.
export const n = parseInt(data.count, 10);
setTimeout(() => data.refresh(), 1000);
