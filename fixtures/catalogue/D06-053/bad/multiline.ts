// catalogue D06-053, bad form. INTENTIONAL (CWE-614): refresh token cookie without secure.
import type { Response } from 'express';
export const setRefresh = (res: Response, token: string) =>
  res.cookie('refresh_token', token, {
    httpOnly: true,
    sameSite: 'strict',
    path: '/auth/refresh',
  });
