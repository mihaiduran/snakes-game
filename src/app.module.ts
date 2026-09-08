import { Module } from '@nestjs/common';
import { AppController } from './controllers/app.controller.js';
import { AppService } from './services/app.service.js';
import { GameDataModule } from './modules/game-data.module.js';
import { PrismaService } from './services/prisma.service.js';

@Module({
  imports: [GameDataModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
