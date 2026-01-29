export interface EducationEntry {
  degree: string;
  institution: string;
  year: string;
}

export interface WorkExperienceEntry {
  jobTitle: string;
  company: string;
  years: string;
}

export interface ResumePayload {
  name: string;
  email: string;
  phone: string;
  address: string;
  education: EducationEntry[];
  workExperience: WorkExperienceEntry[];
}
