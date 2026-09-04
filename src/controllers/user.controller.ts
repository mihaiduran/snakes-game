import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiAcceptedResponse } from '@nestjs/swagger';
import { UserService } from '../services/user.service.js'; 

@ApiTags('User')
@Controller('game-data/user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get('username')
    

    getGamesbyUsername(@Query('username') username: string) {
    return this.userService.getGamesbyUsername(username);
    }

    @Get('highscore')
    getHighscore() {
    return this.userService.getHighscore();
  }
}
