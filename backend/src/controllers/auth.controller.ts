import { Body, Controller, Post } from '@nestjs/common';
import { RegisterUserDto } from '../dto/register-user.dto.js';
import { AuthService } from '../services/auth.service.js';
import { LoginResponse, RegisterResponse } from '../types/auth.types.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() data: RegisterUserDto): Promise<RegisterResponse> {
    return this.authService.register(data);
  }

  @Post('login')
  login(@Body() data: RegisterUserDto): Promise<LoginResponse> {
    return this.authService.login(data);
  }
}
