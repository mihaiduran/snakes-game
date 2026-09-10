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

  async updateGameData(newGameData: CreateGameDataDto): Promise<GameData | string> {
    const score = newGameData.score;
    const prevGameData = await this.prisma.gameData.findUnique({
      where: { username: newGameData.username },
    });

    if (prevGameData && score >= prevGameData.score) {
      return await this.prisma.gameData.update({
        where: { username: newGameData.username },
        data: newGameData,
      });
    } else if (prevGameData) {
      return 'no new highscore :(';
    } else {
      return this.createGameData(newGameData);
    }
  }
}
