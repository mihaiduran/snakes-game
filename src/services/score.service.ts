import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import type { GameData } from '../generated/prisma/client.js';

@Injectable()
export class ScoreService {
  constructor(private readonly prisma: PrismaService) {}

  async getLatestScore(): Promise<GameData> {
    const game = await this.prisma.gameData.findFirst({
      orderBy: {
        id: 'desc',
      },
    });
    if (!game) {
      throw new NotFoundException('No game data found');
    }
    return game;
  }

  getLeaderboard(): Promise<GameData[]> {
    return this.prisma.gameData.findMany({
      orderBy: {
        score: 'desc',
      },
      take: 10,
    });
  }
}
