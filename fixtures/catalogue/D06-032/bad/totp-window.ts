// catalogue D06-032, bad form. INTENTIONAL (CWE-308): TOTP window larger than 1.
import { authenticator } from 'otplib';
authenticator.options = { window: 10 };
export const check = (token: string, secret: string) => authenticator.check(token, secret);
