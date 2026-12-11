import { IsString, MinLength, MaxLength } from 'class-validator';

export class RegisterUserDto {
  @IsString()
  @MinLength(2)
  @MaxLength(12)
  username: string;

  @IsString()
  @MinLength(6)
  @MaxLength(12)
  password: string;
}
