// catalogue D01-013, safe form: Prisma.raw of a constant column name.
import { Prisma, PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const ORDER = Prisma.raw('created_at DESC');

export async function recent() {
  return prisma.$queryRaw`SELECT * FROM users ORDER BY ${ORDER}`;
}
