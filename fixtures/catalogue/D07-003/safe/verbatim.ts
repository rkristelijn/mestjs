// catalogue D07-003, safe form: password used verbatim, NFKC normalized only.
import * as bcrypt from 'bcrypt';

export async function hash(password: string) {
  return bcrypt.hash(password.normalize('NFKC'), 12);
}
