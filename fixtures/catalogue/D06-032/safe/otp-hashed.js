// catalogue D06-032, safe form: short expiry, backup codes stored hashed.
const OTP_EXPIRY_MINUTES = 5;
async function makeBackup(userId, codes) {
  await db.backup.insert({ userId, hashes: codes.map(sha256) });
  return codes;
}
