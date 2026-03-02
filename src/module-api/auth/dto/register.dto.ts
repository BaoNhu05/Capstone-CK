import { IsEmail, IsNotEmpty } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  pass_word: string;

  @IsNotEmpty()
  name: string;
}
