// catalogue D07-001, safe form: minimum 12, maximum 128, no composition rules.
import { IsString, MinLength, MaxLength } from 'class-validator';

export class RegisterDto {
  @IsString() @MinLength(12) @MaxLength(128)
  password!: string;
}
