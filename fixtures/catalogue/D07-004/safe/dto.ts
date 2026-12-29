// catalogue D07-004, safe form: DTO caps the password at 72 bytes.
import { IsString, MinLength, MaxLength } from 'class-validator';

export class LoginDto {
  @IsString() @MinLength(8) @MaxLength(72)
  password!: string;
}
