import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import { gameData } from '../database/array.database.js';

@Injectable()
export class GameDataService {
    
    
    
    getGameData() {
        return gameData;
    }

    createGameData(newgameData: CreateGameDataDto) { //create new game data based on the CreateGameDataDto
        gameData.push(newgameData); //add new game data to the array
        return newgameData;
    }
    
    
    
    
}
