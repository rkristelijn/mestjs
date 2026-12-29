// catalogue D07-001, bad form. INTENTIONAL (CWE-521): short minimum, low maximum, composition regex.
import { IsString, MinLength, MaxLength, Matches } from 'class-validator';

export class RegisterDto {
  @IsString() @MinLength(4) @MaxLength(20)
  @Matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$]).+$/)
  password!: string;
}
