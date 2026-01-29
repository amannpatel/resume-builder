import { Types } from 'mongoose';

import { ResumeModel } from '../models/resume.model';
import { ResumeRequestInput } from '../schemas/resume.schema';
import { AppError } from '../utils/appError';
import { PdfService } from './pdf.service';
import { StorageService } from './storage.service';

export class ResumeService {
  constructor(
    private readonly pdfService = new PdfService(),
    private readonly storageService = new StorageService()
  ) {}

  async generateAndStore(payload: ResumeRequestInput) {
    const resumeId = new Types.ObjectId();
    const pdfBuffer = await this.pdfService.generateResume(payload);
    const objectKey = `${resumeId.toHexString()}_resume.pdf`;
    const storedKey = await this.storageService.uploadResume(
      pdfBuffer,
      objectKey
    );

    await ResumeModel.create({
      _id: resumeId,
      userId: resumeId.toHexString(),
      ...payload,
      resumeKey: storedKey,
    });

    const downloadUrl = await this.storageService.getDownloadUrl(storedKey);

    return { userId: resumeId.toHexString(), downloadUrl };
  }

  async getDownloadLink(userId: string) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new AppError('Invalid userId format.', 400);
    }

    const resume = await ResumeModel.findOne({ userId }).lean();

    if (!resume) {
      throw new AppError('Resume not found.', 404);
    }

    return this.storageService.getDownloadUrl(resume.resumeKey);
  }
}

export const resumeService = new ResumeService();
