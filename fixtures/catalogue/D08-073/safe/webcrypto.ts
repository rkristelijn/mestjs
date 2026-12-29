// catalogue D08-073, safe form: a Web Crypto signature, not a JWT payload.
export const signInput = (key: CryptoKey, input: Uint8Array) =>
  crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, input);
