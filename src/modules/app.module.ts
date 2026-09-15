import { Module } from '@nestjs/common';
import { GameDataModule } from './game-data.module.js';

import { AuthModule } from './auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma.module.js';

@Module({
  imports: [
    PrismaModule,
    GameDataModule,
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
