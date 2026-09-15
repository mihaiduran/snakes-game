import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import { GameDataService } from '../services/game-data.service.js';
import type { GameData } from '../generated/prisma/client.js';
import { AuthGuard } from '../auth.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('game-data')
export class GameDataController {
  constructor(private readonly gameDataService: GameDataService) {}

  @Get()
  getGameData(): Promise<GameData[]> {
    return this.gameDataService.getGameData();
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Put()
  updateGameData(@Body() gameData: CreateGameDataDto): Promise<GameData | string> {
    return this.gameDataService.updateGameData(gameData);
  }
}
