import { z } from 'zod';

export const educationItemSchema = z.object({
  degree: z.string().min(2, 'Degree is required'),
  institution: z.string().min(2, 'Institution is required'),
  year: z.string().min(2, 'Year is required'),
});

export const workExperienceItemSchema = z.object({
  jobTitle: z.string().min(2, 'Job title is required'),
  company: z.string().min(2, 'Company is required'),
  years: z.string().min(2, 'Years worked is required'),
});

export const resumeRequestSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  address: z.string().min(4),
  education: z.array(educationItemSchema).min(1),
  workExperience: z.array(workExperienceItemSchema).min(1),
});

export type ResumeRequestInput = z.infer<typeof resumeRequestSchema>;
