// catalogue D02-051, bad form. INTENTIONAL (CWE-915): entity class used as @Body() type.
import { Body, Controller, Post } from '@nestjs/common';
import { User } from './user.entity';

@Controller('users')
export class UsersController {
  @Post()
  create(@Body() user: User) {
    return this.service.save(user);
  }
}
