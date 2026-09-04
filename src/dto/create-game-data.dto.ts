import { IsString, IsNumber, Min } from 'class-validator';

export class CreateGameDataDto {

  @IsString()
  username: string;

  @IsNumber()
  @Min(0)
  score: number;

  @IsNumber()
  @Min(0)
  time: number;
}
