// catalogue D01-013, bad form. INTENTIONAL (CWE-89): faked template array.
import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class UsersService {
  private prisma = new PrismaClient();
  find(name: string) {
    return this.prisma.$queryRaw(["SELECT * FROM users WHERE name = '" + name + "'"] as unknown as TemplateStringsArray);
  }
}
