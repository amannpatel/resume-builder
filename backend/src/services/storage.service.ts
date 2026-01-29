import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

import { config } from '../config/env';
import { AppError } from '../utils/appError';

interface StorageOptions {
  bucket?: string;
  region?: string;
}

export class StorageService {
  private readonly client: S3Client;
  private readonly bucket: string;

  constructor(options?: StorageOptions) {
    this.bucket = options?.bucket ?? config.aws.bucket;

    if (!this.bucket) {
      throw new AppError('S3 bucket is not configured.', 500);
    }

    this.client = new S3Client({
      region: options?.region ?? config.aws.region,
    });
  }

  async uploadResume(buffer: Buffer, key: string): Promise<string> {
    if (!key) {
      throw new AppError('Upload key is required.', 400);
    }

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      Body: buffer,
      ContentType: 'application/pdf',
    });

    await this.client.send(command);
    return key;
  }

  async getDownloadUrl(key: string): Promise<string> {
    if (!key) {
      throw new AppError('Object key is required to generate a download URL.', 400);
    }

    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    return getSignedUrl(this.client, command, { expiresIn: 300 });
  }
}
