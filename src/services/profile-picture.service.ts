import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';
import { S3Service, type S3File } from './s3.service.js';
import type { ProfilePictureResponse, UploadedImageFile } from '../types/upload.types.js';

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

@Injectable()
export class ProfilePictureService {
  private readonly logger = new Logger(ProfilePictureService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly s3: S3Service,
  ) {}

  async upload(userId: number, file: UploadedImageFile): Promise<ProfilePictureResponse> {
    const user = await this.findUser(userId);

    const key = this.s3.generateKey(`users/${userId}`, EXTENSIONS[file.mimetype]);
    await this.s3.upload(key, file.buffer, file.mimetype);

    try {
      await this.prisma.user.update({
        where: { id: userId },
        data: { profilePictureKey: key },
      });
    } catch (error) {
      // Saving to the database failed: remove the new image so it isn't orphaned.
      await this.safeDelete(key);
      throw error;
    }

    // Only remove the old image after the new one is stored and saved.
    if (user.profilePictureKey) {
      await this.safeDelete(user.profilePictureKey);
    }

    return { profilePictureKey: key };
  }

  async get(userId: number): Promise<S3File> {
    const user = await this.findUser(userId);
    if (!user.profilePictureKey) {
      throw new NotFoundException('No profile picture uploaded');
    }
    return this.s3.download(user.profilePictureKey);
  }

  async remove(userId: number): Promise<void> {
    const user = await this.findUser(userId);
    if (!user.profilePictureKey) {
      throw new NotFoundException('No profile picture uploaded');
    }
    await this.prisma.user.update({
      where: { id: userId },
      data: { profilePictureKey: null },
    });
    await this.safeDelete(user.profilePictureKey);
  }

  private async findUser(userId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  private async safeDelete(key: string): Promise<void> {
    try {
      await this.s3.delete(key);
    } catch (error) {
      this.logger.warn(`Could not delete object "${key}": ${String(error)}`);
    }
  }
}
