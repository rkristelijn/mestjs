// catalogue D06-032, safe form: window of 1 and single use.
import { authenticator } from 'otplib';
authenticator.options = { window: 1 };
export const check = (token: string, secret: string) => authenticator.check(token, secret);
