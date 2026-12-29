// catalogue D07-008, bad form. INTENTIONAL (CWE-916): argon2d type.
import * as argon2 from 'argon2';

export const hash = (pw: string) => argon2.hash(pw, { type: argon2.argon2d });
