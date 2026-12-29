// catalogue D02-058, bad form. INTENTIONAL (CWE-200): entity with secrets returned from handler.
import { Controller, Get } from '@nestjs/common';
@Controller('users')
export class UsersController {
  @Get('me')
  async me(): Promise<UserEntity> {
    return this.repo.findOneBy({ id: 1 }); // has passwordHash and resetToken
  }
}
