// catalogue D07-008, safe form: argon2id with larger parameters.
import * as argon2 from 'argon2';

export const hash = (pw: string) =>
  argon2.hash(pw, { type: argon2.argon2id, memoryCost: 65536, timeCost: 3, parallelism: 1 });
