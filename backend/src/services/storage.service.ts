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

    try {
      await this.client.send(command);
      return key;
    } catch (error) {
      this.handleS3Error(error, 'upload the resume');
    }
  }

  async getDownloadUrl(key: string): Promise<string> {
    if (!key) {
      throw new AppError('Object key is required to generate a download URL.', 400);
    }

    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    try {
      return await getSignedUrl(this.client, command, { expiresIn: 300 });
    } catch (error) {
      this.handleS3Error(error, 'generate a download link');
    }
  }

  private handleS3Error(error: unknown, action: string): never {
    if (error && typeof error === 'object') {
      const { name, message } = error as { name?: string; message?: string };

      if (
        name === 'CredentialsProviderError' ||
        name === 'InvalidAccessKeyId' ||
        name === 'SignatureDoesNotMatch'
      ) {
        throw new AppError(
          'Unable to authenticate with AWS S3. Please verify the configured credentials.',
          502,
          { name, message }
        );
      }

      if (name === 'NoSuchBucket') {
        throw new AppError(
          `The configured S3 bucket "${this.bucket}" does not exist. Please double-check AWS_S3_BUCKET.`,
          502,
          { name, message }
        );
      }

      if (name === 'AccessDenied') {
        throw new AppError(
          `Access to S3 bucket "${this.bucket}" was denied. Ensure the IAM role or user has the right permissions.`,
          502,
          { name, message }
        );
      }
    }

    throw new AppError(
      `Failed to ${action} due to an unexpected AWS S3 error. Please try again or contact support.`,
      502,
      { error }
    );
  }
}
