// catalogue D01-006, bad form. INTENTIONAL (CWE-89): prisma unsafe raw string.
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function find(name: string) {
  const q = "SELECT * FROM users WHERE name = '" + name + "'";
  return prisma.$queryRawUnsafe(q);
}
