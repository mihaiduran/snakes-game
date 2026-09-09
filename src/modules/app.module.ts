import { Module } from '@nestjs/common';
import { AppController } from '../controllers/app.controller.js';
import { AppService } from '../services/app.service.js';
import { GameDataModule } from './game-data.module.js';
import { PrismaService } from '../services/prisma.service.js';
import { AuthController } from '../controllers/auth.controller.js';
import { AuthService } from '../services/auth.service.js';
import { AuthModule } from './auth.module.js';

@Module({
  imports: [GameDataModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
