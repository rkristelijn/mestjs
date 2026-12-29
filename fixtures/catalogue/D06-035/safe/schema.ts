// catalogue D06-035, safe form: recovery through emailed token and MFA.
import { Schema } from 'mongoose';
export const userSchema = new Schema({
  email: String,
  passwordHash: String,
  totpSecretEnc: String,
});
