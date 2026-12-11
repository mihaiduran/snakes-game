import { Module } from '@nestjs/common';
import { AuthModule } from './auth.module.js';
import { S3Module } from './s3.module.js';
import { ProfilePictureController } from '../controllers/profile-picture.controller.js';
import { ProfilePictureService } from '../services/profile-picture.service.js';

@Module({
  imports: [AuthModule, S3Module],
  controllers: [ProfilePictureController],
  providers: [ProfilePictureService],
})
export class ProfilePictureModule {}
