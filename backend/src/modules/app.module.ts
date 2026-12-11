import { Module } from '@nestjs/common';
import { GameDataModule } from './game-data.module.js';

import { AuthModule } from './auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma.module.js';
import { ProfilePictureModule } from './profile-picture.module.js';

@Module({
  imports: [
    PrismaModule,
    GameDataModule,
    AuthModule,
    ProfilePictureModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
