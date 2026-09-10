import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ScoreService } from '../services/score.service.js';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import type { GameData } from '../generated/prisma/client.js';

@Controller('game-data/score')
@ApiTags('Score')
export class ScoreController {
  constructor(private readonly ScoreService: ScoreService) {}

  @Get('latest')
  getLatestScore(): Promise<GameData> {
    return this.ScoreService.getLatestScore();
  }

  @Get('leaderboard')
  getLeaderboard(): Promise<GameData[]> {
    return this.ScoreService.getLeaderboard();
  }
}
