import { Controller, Delete, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UserService } from '../services/user.service.js';
import { CreateGameDataDto } from '../dto/create-game-data.dto.js';
import { AuthGuard } from '../auth.guard.js';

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

  @UseGuards(AuthGuard)
  @Delete('username')
  deleteUser(@Query('username') username: string): Promise<string> {
    return this.userService.deleteUser(username);
  }
}
