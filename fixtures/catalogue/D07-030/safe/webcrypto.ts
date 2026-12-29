// catalogue D07-030, safe form: zero-filled Uint8Array is filled with random values before use,
// and the cipherKey property is a test-free config reference, not a literal.
export async function encrypt(aesKey: CryptoKey, plaintext: Uint8Array) {
  const iv = new Uint8Array(16);
  crypto.getRandomValues(iv);
  const config = { cipherKey: process.env.CIPHER_KEY };
  return { iv, config, body: await crypto.subtle.encrypt({ name: 'AES-CBC', iv }, aesKey, plaintext) };
}
