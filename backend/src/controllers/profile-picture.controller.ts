import {
  Controller,
  Delete,
  FileTypeValidator,
  Get,
  HttpCode,
  MaxFileSizeValidator,
  ParseFilePipe,
  Post,
  Req,
  StreamableFile,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiPayloadTooLargeResponse,
  ApiProduces,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth.guard.js';
import { ProfilePictureService } from '../services/profile-picture.service.js';
import type { AuthenticatedUser, ProfilePictureResponse, UploadedImageFile } from '../types/upload.types.js';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

@ApiTags('Profile picture')
@ApiBearerAuth()
@ApiUnauthorizedResponse({ description: 'Missing or invalid JWT' })
@UseGuards(AuthGuard)
@Controller('users/me/profile-picture')
export class ProfilePictureController {
  constructor(private readonly profilePictureService: ProfilePictureService) {}

  @Post()
  @UseInterceptors(
    // Multer rejects anything larger than 5 MB before it is fully read into memory.
    FileInterceptor('file', { limits: { fileSize: MAX_FILE_SIZE, files: 1 } }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'JPEG, PNG or WebP image, max 5 MB. Replaces the existing picture.',
    schema: {
      type: 'object',
      required: ['file'],
      properties: {
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiCreatedResponse({
    description: 'Profile picture uploaded',
    schema: {
      type: 'object',
      properties: {
        profilePictureKey: {
          type: 'string',
          example: 'users/1/3f1c2a9e-8f3b-4c1d-9a51-0d7d1c9e2b4a.png',
        },
      },
    },
  })
  @ApiBadRequestResponse({ description: 'No file sent, or file is not a JPEG, PNG or WebP image' })
  @ApiPayloadTooLargeResponse({ description: 'File is larger than 5 MB' })
  upload(
    @Req() request: { user: AuthenticatedUser },
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: MAX_FILE_SIZE }),
          // Checks the real file content (magic bytes), not only the client-sent mimetype.
          new FileTypeValidator({ fileType: /^image\/(jpeg|png|webp)$/, overrideMimeType: true }),
        ],
      }),
    )
    file: UploadedImageFile,
  ): Promise<ProfilePictureResponse> {
    return this.profilePictureService.upload(request.user.sub, file);
  }

  @Get()
  @ApiProduces('image/jpeg', 'image/png', 'image/webp')
  @ApiOkResponse({
    description: 'The current profile picture',
    schema: { type: 'string', format: 'binary' },
  })
  @ApiNotFoundResponse({ description: 'No profile picture uploaded' })
  async get(@Req() request: { user: AuthenticatedUser }): Promise<StreamableFile> {
    const file = await this.profilePictureService.get(request.user.sub);
    return new StreamableFile(file.body, {
      type: file.contentType,
      length: file.contentLength,
    });
  }

  @Delete()
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Profile picture deleted' })
  @ApiNotFoundResponse({ description: 'No profile picture uploaded' })
  remove(@Req() request: { user: AuthenticatedUser }): Promise<void> {
    return this.profilePictureService.remove(request.user.sub);
  }
}
