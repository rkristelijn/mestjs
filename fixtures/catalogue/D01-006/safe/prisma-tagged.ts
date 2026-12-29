// catalogue D01-006, safe form: tagged template, Unsafe only in a comment.
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// $queryRawUnsafe is avoided; the tagged template binds the value.
export async function find(name: string) {
  return prisma.$queryRaw`SELECT * FROM users WHERE name = ${name}`;
}
