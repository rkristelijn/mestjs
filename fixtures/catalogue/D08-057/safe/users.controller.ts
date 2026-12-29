// catalogue D08-057, safe form: no raw response object, interceptors apply.
import { Controller, Get } from '@nestjs/common';
@Controller('users')
export class UsersController {
  @Get()
  async list() {
    return this.svc.find();
  }
}
