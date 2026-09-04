import { Injectable, NotFoundException } from '@nestjs/common';
import { gameData } from '../database/array.database.js';

@Injectable()
export class UserService {

    getHighscore() {
        if (gameData.length === 0) { //check if there is any game data
            throw new NotFoundException('No game data found');
        }
        return gameData.reduce((highest, game) => {
            if (game.score > highest.score) { //update highestscore if needed
                return game;
            }
            return highest;
        }, gameData[0]);
    }

    getGamesbyUsername(username: string) {
        console.log(`Fetching games for username: ${username}`);

        const results = gameData.filter(game => game.username === username);

        console.log(`Found ${results.length} games for username: ${username}`);

        return results;
    }
}