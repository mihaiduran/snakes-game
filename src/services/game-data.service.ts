import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import { PrismaService } from './prisma.service.js';

@Injectable()
export class GameDataService {
    
    constructor(private readonly prisma: PrismaService) {}
    
    getGameData() {
        return this.prisma.gameData.findMany();
    }

    createGameData(newGameData: CreateGameDataDto) { //create new game data based on the CreateGameDataDto
        return this.prisma.gameData.create({
            data: newGameData
        });
    }
    
    async updateGameData(newGameData: CreateGameDataDto) { //create new game data based on the CreateGameDataDto
        const score = newGameData.score;
        const prevGameData = await this.prisma.gameData.findUnique({
            where: {username: newGameData.username}
        });
        
        if(prevGameData && score >= prevGameData.score){

            return await this.prisma.gameData.update({
            where: {username: newGameData.username},
            data: newGameData
            })
        } else if(prevGameData){
            return 'No New Highscore :(';
        } else {
            return await this.prisma.gameData.create({
            data: newGameData
            });
        }


        
        
        
    }
    
    
    
    
}
