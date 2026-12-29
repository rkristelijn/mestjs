// catalogue D06-032, bad form. INTENTIONAL (CWE-308): long OTP expiry, plaintext backup codes.
const OTP_EXPIRY_MINUTES = 60;
async function makeBackup(userId) {
  const codes = ['1111-2222', '3333-4444'];
  await db.backup.insert({ userId, codes });
  return codes;
}
