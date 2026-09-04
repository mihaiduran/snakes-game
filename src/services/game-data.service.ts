import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';

@Injectable()
export class GameDataService {
    
    private gameData: CreateGameDataDto[] = [];
    
    getGameData() {
        return this.gameData;
    }

    createGameData(gameData: CreateGameDataDto) { //create new game data based on the CreateGameDataDto
        this.gameData.push(gameData); //add new game data to the array
        return gameData;
    }
    
    
    
    
}
