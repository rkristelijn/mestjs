// catalogue KEUR-NODE-018, bad form. INTENTIONAL (CWE-918): link preview fetches a caller-chosen URL.
import axios from 'axios';
import type { Request, Response } from 'express';

export async function preview(req: Request, res: Response) {
  const target = String(req.body.link);
  const page = await axios.get(target, { timeout: 3000 });
  res.json({ title: /<title>(.*?)<\/title>/.exec(page.data)?.[1] });
}
