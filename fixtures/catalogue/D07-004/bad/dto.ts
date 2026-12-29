// catalogue D07-004, bad form. INTENTIONAL (CWE-258): bcrypt input without 72-byte limit.
import { IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsString() @MinLength(8)
  password!: string;
}
