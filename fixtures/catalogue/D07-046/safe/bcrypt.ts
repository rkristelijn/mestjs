// catalogue D07-046, safe form: the library compares the password hash.
import bcrypt from 'bcrypt';
export const login = (password: string, passwordHash: string) => bcrypt.compare(password, passwordHash);
