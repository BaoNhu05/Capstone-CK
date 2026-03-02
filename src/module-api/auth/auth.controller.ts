import { Body, Controller, Param, Post, Query, UseInterceptors } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { LoggingInterceptor } from "src/common/interceptors/logging.interceptor";
import { RegisterDto } from "./dto/register.dto";


@Controller("auth")
export class AuthController {

    constructor(private authService: AuthService) {}



     @Post('register')
  register(
    @Body() body: RegisterDto) {
    return this.authService.register(body);
  }

    @Post("login")
    login(

        @Body() 
        body: LoginDto,
        @Param()
        params,
        @Query()
        query
    ) {
        const result = this.authService.login(body);
        return result;
    }
}