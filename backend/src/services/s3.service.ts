import { randomUUID } from 'node:crypto';
import type { Readable } from 'node:stream';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DeleteObjectCommand, GetObjectCommand, NoSuchKey, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

export type S3File = {
  body: Readable;
  contentType?: string;
  contentLength?: number;
};

@Injectable()
export class S3Service {
  private readonly s3: S3Client;
  private readonly bucket: string;

  constructor(configService: ConfigService) {
    this.bucket = configService.get<string>('S3_BUCKET', 'profile-pictures');

    this.s3 = new S3Client({
      endpoint: configService.get<string>('S3_ENDPOINT', 'http://localhost:8333'),
      region: configService.get<string>('S3_REGION', 'us-east-1'),
      // The AWS SDK always signs requests, so it needs credentials.
      // SeaweedFS without an S3 identity config accepts any values.
      credentials: {
        accessKeyId: configService.get<string>('S3_ACCESS_KEY_ID', 'any'),
        secretAccessKey: configService.get<string>('S3_SECRET_ACCESS_KEY', 'any'),
      },
      // SeaweedFS uses http://host/bucket/key instead of http://bucket.host/key
      forcePathStyle: true,
    });
  }

  /** Builds a unique key like "users/42/1f0c...e9.png". */
  generateKey(prefix: string, extension: string): string {
    return `${prefix}/${randomUUID()}.${extension}`;
  }

  async upload(key: string, body: Buffer, contentType: string): Promise<string> {
    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
      }),
    );
    return key;
  }

  async download(key: string): Promise<S3File> {
    try {
      const result = await this.s3.send(new GetObjectCommand({ Bucket: this.bucket, Key: key }));
      return {
        body: result.Body as Readable,
        contentType: result.ContentType,
        contentLength: result.ContentLength,
      };
    } catch (error) {
      if (error instanceof NoSuchKey) {
        throw new NotFoundException('File not found in storage');
      }
      throw error;
    }
  }

  async delete(key: string): Promise<void> {
    await this.s3.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
  }
}
