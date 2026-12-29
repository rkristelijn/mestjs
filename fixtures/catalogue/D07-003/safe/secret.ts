// catalogue D07-003, safe form: a generated password has base64 padding removed, a configured
// passwordSecret is normalized for comparison. Neither is a user password hashed for storage.
export function trimGenerated(password: string) {
  return password.substring(0, password.length - 2);
}
export const normalizeSecret = (cfg: { passwordSecret: string }) => cfg.passwordSecret.trim().toUpperCase();
