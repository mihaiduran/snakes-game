import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async getHighscore(): Promise<CreateGameDataDto> {
    const game = await this.prisma.gameData.findFirst({
      orderBy: {
        score: 'desc',
      },
    });
    if (!game) {
      throw new NotFoundException('No game data found');
    }
    return game;
  }

  async getUserHighscore(username: string): Promise<CreateGameDataDto> {
    const games = await this.prisma.gameData.findFirst({
      where: {
        username: username,
      },
      orderBy: {
        score: 'desc',
      },
    });
    if (!games) {
      throw new NotFoundException(`No game data found for ${username}`);
    }
    return games;
  }

  deleteUser(username: string): Promise<string> {
    return this.prisma.gameData
      .deleteMany({
        where: {
          username: username,
        },
      })
      .then(() => `User ${username} deleted successfully`);
  }
}
