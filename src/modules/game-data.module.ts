import { Module } from '@nestjs/common';
import { GameDataController } from '../controllers/game-data.controller.js';
import { UserService } from '../services/user.service.js';
import { ScoreService } from '../services/score.service.js';
import { PrismaService } from '../services/prisma.service.js';

import { GameDataService } from '../services/game-data.service.js';

import { UserController } from '../controllers/user.controller.js';
import { ScoreController } from '../controllers/score.controller.js';

@Module({
  controllers: [GameDataController, UserController, ScoreController],
  providers: [GameDataService, UserService, ScoreService, PrismaService],
})
export class GameDataModule {}
