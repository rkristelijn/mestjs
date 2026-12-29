// catalogue D07-046, bad form. INTENTIONAL (CWE-208): API key compared with !==.
import type { Request } from 'express';
export const isAllowed = (req: Request) => {
  if (req.get('x-api-key') !== process.env.API_KEY) return false;
  return true;
};
