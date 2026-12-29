// catalogue D02-058, safe form: response mapped to a DTO with only public fields.
import { Controller, Get } from '@nestjs/common';
@Controller('users')
export class UsersController {
  @Get('me')
  async me(): Promise<UserDto> {
    const u = await this.repo.findOneBy({ id: 1 });
    return { name: u.name, email: u.email };
  }
}
