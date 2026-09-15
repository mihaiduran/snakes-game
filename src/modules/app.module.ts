import { Module } from '@nestjs/common';
import { GameDataModule } from './game-data.module.js';
import { PrismaService } from '../services/prisma.service.js';
import { AuthController } from '../controllers/auth.controller.js';
import { AuthService } from '../services/auth.service.js';
import { AuthModule } from './auth.module.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    GameDataModule,
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
