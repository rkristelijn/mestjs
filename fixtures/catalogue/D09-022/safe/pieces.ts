// catalogue D09-022, safe form (near miss): directives are array pieces joined into one policy.
export const policy = [
  "default-src 'self'",
  "script-src 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join('; ');
