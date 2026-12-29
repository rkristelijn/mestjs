// catalogue D01-013, bad form. INTENTIONAL (CWE-89): Prisma.raw with input.
import { Prisma, PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function sorted(req: any) {
  return prisma.$queryRaw(Prisma.raw(`SELECT * FROM users ORDER BY ${req.query.sort}`));
}
