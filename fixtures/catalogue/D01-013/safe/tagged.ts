// catalogue D01-013, safe form: tagged template with a value.
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function find(req: any) {
  return prisma.$queryRaw`SELECT * FROM users WHERE name = ${req.query.name}`;
}
