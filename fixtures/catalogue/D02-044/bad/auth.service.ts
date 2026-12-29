// catalogue D02-044, bad form. INTENTIONAL (CWE-269): role taken from the payload.
import { Injectable } from '@nestjs/common';
@Injectable()
export class AuthService {
  async register(dto: { email: string; password: string; role?: string }) {
    return this.repo.save({ email: dto.email, password: await hash(dto.password), role: dto.role ?? 'customer' });
  }
}
