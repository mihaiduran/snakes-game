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

    if (!prevGameData) {
      const gameData = await this.createGameData(newGameData);
      return {
        gameData: gameData,
        newHighscore: true,
      };
    }

    if (score <= prevGameData.score) {
      return {
        gameData: prevGameData,
        newHighscore: false,
      };
    }

    const gameData = await this.prisma.gameData.update({
      where: { username: newGameData.username },
      data: newGameData,
    });

    return {
      gameData: gameData,
      newHighscore: true,
    };
  }
}
