import { Schema, model, Document } from 'mongoose';

import {
  EducationEntry,
  ResumePayload,
  WorkExperienceEntry,
} from '../interfaces/resume.interface';

interface ResumeDocument extends Document, ResumePayload {
  userId: string;
  resumeKey: string;
  createdAt: Date;
  updatedAt: Date;
}

const EducationSchema = new Schema<EducationEntry>(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const WorkExperienceSchema = new Schema<WorkExperienceEntry>(
  {
    jobTitle: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    years: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ResumeSchema = new Schema<ResumeDocument>(
  {
    userId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    education: { type: [EducationSchema], default: [] },
    workExperience: { type: [WorkExperienceSchema], default: [] },
    resumeKey: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const ResumeModel = model<ResumeDocument>('Resume', ResumeSchema);
export type { ResumeDocument };
