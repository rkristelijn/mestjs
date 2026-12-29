// catalogue D02-044, safe form: role always set server side, dto has no role field.
import { Injectable } from '@nestjs/common';
@Injectable()
export class AuthService {
  async register(dto: { email: string; password: string }) {
    return this.repo.save({ email: dto.email, password: await hash(dto.password), role: 'customer' });
  }
}
