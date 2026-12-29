// catalogue D07-046, safe form: digests of files compared as content identity, not as secrets.
type Attachment = { digest: string; size: number };
export const sameFile = (a: Attachment, b: Attachment) => a.digest === b.digest && a.size === b.size;
