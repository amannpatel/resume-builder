export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface WorkExperienceItem {
  jobTitle: string;
  company: string;
  years: string;
}

export interface ResumeRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
  education: EducationItem[];
  workExperience: WorkExperienceItem[];
}

export interface ResumeResponse {
  message: string;
  userId: string;
  downloadUrl: string;
}
