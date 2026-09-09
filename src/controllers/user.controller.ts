import { Controller, Delete, Get, Query } from '@nestjs/common';
import { ApiTags, ApiAcceptedResponse } from '@nestjs/swagger';
import { UserService } from '../services/user.service.js';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';

@ApiTags('User')
@Controller('game-data/user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('username')
  getUserHighscore(@Query('username') username: string): Promise<CreateGameDataDto> {
    return this.userService.getUserHighscore(username);
  }

  @Get('highscore')
  getHighscore(): Promise<CreateGameDataDto> {
    return this.userService.getHighscore();
  }

  @Delete('username')
  deleteUser(@Query('username') username: string): Promise<string> {
    return this.userService.deleteUser(username);
  }
}
