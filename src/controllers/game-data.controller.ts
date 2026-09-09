import { Body, Controller, Get, Post, Put, Query } from '@nestjs/common';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import { GameDataService } from '../services/game-data.service.js';
import { ApiAcceptedResponse, ApiTags } from '@nestjs/swagger';
import { GameDataCreateInput } from '../generated/prisma/models.js';

@Controller('game-data')
export class GameDataController {
  constructor(private readonly gameDataService: GameDataService) {}

  @Get()
  getGameData(): Promise<CreateGameDataDto[]> {
    return this.gameDataService.getGameData();
  }

  @Put()
  updateGameData(@Body() gameData: CreateGameDataDto): Promise<CreateGameDataDto | string> {
    return this.gameDataService.updateGameData(gameData);
  }
}
