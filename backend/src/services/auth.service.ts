import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterUserDto } from '../dto/register-user.dto.js';
import { PrismaService } from './prisma.service.js';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import type { RegisterResponse, LoginResponse } from '../types/auth.types.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(data: RegisterUserDto): Promise<RegisterResponse> {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.prisma.user.create({
      data: {
        username: data.username,
        password: hashedPassword,
      },
    });

    return {
      id: user.id,
      username: user.username,
    };
  }

  async login(data: RegisterUserDto): Promise<LoginResponse> {
    const user = await this.prisma.user.findUnique({
      where: {
        username: data.username,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid username');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }

    const token = await this.jwtService.signAsync({
      sub: user.id,
      username: user.username,
    });

    return {
      access_token: token,
    };
  }
}
