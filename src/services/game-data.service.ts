import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import { PrismaService } from './prisma.service.js';
import type { GameData } from '../generated/prisma/client.js';

@Injectable()
export class GameDataService {
  constructor(private readonly prisma: PrismaService) {}

  getGameData(): Promise<GameData[]> {
    return this.prisma.gameData.findMany();
  }

  createGameData(newGameData: CreateGameDataDto): Promise<GameData> {
    return this.prisma.gameData.create({
      data: newGameData,
    });
  }

  async updateGameData(newGameData: CreateGameDataDto) {
    const score = newGameData.score;

    const prevGameData = await this.prisma.gameData.findUnique({
      where: { username: newGameData.username },
    });

    if (prevGameData && score > prevGameData.score) {
      const gameData = await this.prisma.gameData.update({
        where: { username: newGameData.username },
        data: newGameData,
      });

      return {
        gameData: gameData,
        newHighscore: true,
      };
    } else if (prevGameData) {
      return {
        gameData: prevGameData,
        newHighscore: false,
      };
    } else {
      const gameData = await this.createGameData(newGameData);

      return {
        gameData: gameData,
        newHighscore: true,
      };
    }
  }
}
