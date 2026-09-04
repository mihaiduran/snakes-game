import { Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { ScoreService } from "../services/score.service.js";   

@Controller('game-data/score')
@ApiTags('Score')
export class ScoreController {
    constructor(private readonly ScoreService: ScoreService) { }

    @Get('latest')
    getLatestScore() {
        return this.ScoreService.getLatestScore();
    }

    @Get('leaderboard')
    getLeaderboard() {
        return this.ScoreService.getLeaderboard();
    }
}

    