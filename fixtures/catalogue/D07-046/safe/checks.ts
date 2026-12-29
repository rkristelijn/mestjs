// catalogue D07-046, safe form: plain checks on a token that are not secret comparisons.
export const hasToken = (token: string | undefined) => token !== undefined && typeof token === 'string' && token.length > 0;
export const isAdmin = (role: string) => role === 'admin';
