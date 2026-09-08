import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Injectable()
export class UserService {
    constructor(private readonly prisma: PrismaService) {}


    async getHighscore() {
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
       

    async getHighscoresbyUsername(username: string) {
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

}