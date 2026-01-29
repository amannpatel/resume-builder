import { Request, Response, NextFunction } from 'express';

import { ResumeRequestInput } from '../schemas/resume.schema';
import { resumeService } from '../services/resume.service';

export const generateResume = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const payload = req.body as ResumeRequestInput;
    const { downloadUrl, userId } = await resumeService.generateAndStore(
      payload
    );

    res.status(201).json({
      message: 'Resume generated successfully.',
      userId,
      downloadUrl,
    });
  } catch (error) {
    next(error);
  }
};

export const getResumeLink = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { userId } = req.params;
    const downloadUrl = await resumeService.getDownloadLink(userId);

    res.status(200).json({ downloadUrl });
  } catch (error) {
    next(error);
  }
};
