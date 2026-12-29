// catalogue D02-051, bad form. INTENTIONAL (CWE-915): entity class used as @Body() type.
import { Body, Controller, Post } from '@nestjs/common';
import { UserEntity } from './user.entity';

@Controller('users')
export class UsersController {
  @Post()
  create(@Body() user: UserEntity) {
    return this.service.save(user);
  }
}
