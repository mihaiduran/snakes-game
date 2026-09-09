import { Module } from '@nestjs/common';
import { AuthService } from '../services/auth.service.js';
import { AuthController } from '../controllers/auth.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { PrismaService } from '../services/prisma.service.js';

@Module({
  imports: [
    JwtModule.register({
      secret: 'snakes-secret',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, PrismaService],
  exports: [JwtModule],
})
export class AuthModule {}
