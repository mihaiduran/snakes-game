import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import { GameDataService } from '../services/game-data.service.js';
import { ApiAcceptedResponse, ApiTags } from '@nestjs/swagger';

@Controller('game-data')
export class GameDataController {
  constructor(private readonly gameDataService: GameDataService) {}

  @Get()
  getGameData() {
    return this.gameDataService.getGameData();
  }




  



  @Post()
  createGameData(@Body() gameData: CreateGameDataDto) {
    return this.gameDataService.createGameData(gameData);
  }
}