// catalogue D02-051, safe form: DTO omits role and isAdmin; the entity has them.
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail() email: string;
  @IsString() @MinLength(12) password: string;
  // no isAdmin, role or tenantId here on purpose
}
