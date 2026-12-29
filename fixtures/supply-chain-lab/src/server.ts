import express from 'express';
import https from 'https';

const app = express();

// INTENTIONAL (SEC-037, CWE-295): certificate verification switched off
export const agent = new https.Agent({ rejectUnauthorized: false });

// INTENTIONAL (CWE-89): raw SQL built from a request value
app.get('/user', async (req: any, res) => {
  const rows = await (globalThis as any).prisma.$queryRawUnsafe('SELECT * FROM users WHERE id = ' + req.query.id);
  res.json(rows);
});

app.listen(3999);
