// catalogue D07-038, bad form. INTENTIONAL (CWE-327): home-made XOR cipher.
export function encrypt(data: Buffer, key: Buffer): Buffer {
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i++) out[i] = data[i] ^ key[i % key.length];
  return out;
}
