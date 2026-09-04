import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import { gameData } from '../database/array.database.js';

@Injectable()
export class ScoreService {
    

    getLatestScore() {
        if (gameData.length === 0) {
            throw new NotFoundException('No game data found');
        }
        return gameData[gameData.length - 1];
    }

    getLeaderboard() {
        return gameData
            .sort((a, b) => b.score - a.score) //sort from highest to lowest
            .slice(0, 10); //return top 10 
    }
}