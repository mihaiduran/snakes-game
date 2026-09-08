import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Injectable()
export class ScoreService {
    constructor(private readonly prisma: PrismaService) {}



    async getLatestScore() {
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

    getLeaderboard() {
        return this.prisma.gameData.findMany({
            orderBy: {
                score: 'desc',
            },
            take: 10,
        });
    }
}