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

  async deleteUser(username: string): Promise<string> {
    const user = await this.prisma.gameData.findFirst({
      where: {
        username: username,
      },
    });
    if (!user) {
      throw new NotFoundException('Username does not exist');
    } else {
      return this.prisma.gameData
        .deleteMany({
          where: {
            username: username,
          },
        })
        .then(() => `User ${username} deleted successfully`);
    }
  }
}
