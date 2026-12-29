// catalogue D08-054, bad form. INTENTIONAL (CWE-213): Nest returns repository result as is.
import { Controller, Get } from '@nestjs/common';
@Controller('users')
export class UsersController {
  @Get()
  findAll() {
    return this.repo.find();
  }
}
