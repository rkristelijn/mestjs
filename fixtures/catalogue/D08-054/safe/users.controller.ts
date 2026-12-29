// catalogue D08-054, safe form: Nest returns a DTO.
import { Controller, Get } from '@nestjs/common';
@Controller('users')
export class UsersController {
  @Get()
  async findAll() {
    return (await this.repo.find()).map(toUserDto);
  }
}
