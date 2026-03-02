import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class LoginDto {
    @IsString({})
    @IsEmail({}, { message: 'Email is not valid' })
    email: string;

    @IsString({})
    @IsNotEmpty()
    // @IsOptional()
    pass_word: string;
}