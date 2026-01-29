import { z, ZodError, ZodTypeAny } from 'zod';

import { ResumeRequest } from '../types/resume';

const normalizeLabel = (value: string): string =>
  value
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^\w|\s\w/g, (char) => char.toUpperCase())
    .trim();

export const educationItemSchema = z.object({
  degree: z.string().min(2, 'Degree must be at least 2 characters.'),
  institution: z.string().min(2, 'Institution must be at least 2 characters.'),
  year: z.string().min(2, 'Year must be at least 2 characters.'),
});

export const workExperienceItemSchema = z.object({
  jobTitle: z.string().min(2, 'Job title must be at least 2 characters.'),
  company: z.string().min(2, 'Company must be at least 2 characters.'),
  years: z.string().min(2, 'Years worked must be at least 2 characters.'),
});

export const resumeSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Enter a valid email address.'),
  phone: z.string().min(6, 'Phone number must be at least 6 characters.'),
  address: z.string().min(4, 'Address must be at least 4 characters.'),
  education: z.array(educationItemSchema).min(1, 'Add at least one education entry.'),
  workExperience: z.array(workExperienceItemSchema).min(1, 'Add at least one work experience entry.'),
});

export const personalInfoSchema = resumeSchema.pick({
  name: true,
  email: true,
  phone: true,
  address: true,
});

export const educationListSchema = z.object({
  education: resumeSchema.shape.education,
});

export const experienceListSchema = z.object({
  workExperience: resumeSchema.shape.workExperience,
});

export const resumeStepSchemas: ZodTypeAny[] = [
  personalInfoSchema,
  educationListSchema,
  experienceListSchema,
  resumeSchema,
];

export const extractValidationMessages = (error: ZodError): string[] => {
  const { formErrors, fieldErrors } = error.flatten();

  const fieldMessages = Object.entries(fieldErrors).flatMap(([field, messages]) =>
    (messages ?? [])
      .filter(Boolean)
      .map((message) => `${normalizeLabel(field)}: ${message}`)
  );

  return [...formErrors.filter(Boolean), ...fieldMessages];
};

export const validateWithSchema = (
  schema: ZodTypeAny,
  data: ResumeRequest
): { success: true } | { success: false; messages: string[] } => {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true };
  }

  return {
    success: false,
    messages: extractValidationMessages(result.error),
  };
};
