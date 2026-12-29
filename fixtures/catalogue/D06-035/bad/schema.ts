// catalogue D06-035, bad form. INTENTIONAL (CWE-640): security question stored for recovery.
import { Schema } from 'mongoose';
export const userSchema = new Schema({
  email: String,
  securityQuestion: String,
  secretAnswer: String,
});
