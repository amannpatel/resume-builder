import { useState } from 'react';

import { generateResume } from '../lib/api';
import { EducationItem, ResumeRequest, WorkExperienceItem } from '../types/resume';
import DynamicListSection from './DynamicListSection.tsx';
import StatusToast from './StatusToast';

interface ResumeFormProps {
  onGenerated: (payload: ResumeRequest, result: { userId: string; downloadUrl: string }) => void;
}

const emptyEducation: EducationItem = { degree: '', institution: '', year: '' };
const emptyWork: WorkExperienceItem = { jobTitle: '', company: '', years: '' };

const ResumeForm = ({ onGenerated }: ResumeFormProps) => {
  const [formData, setFormData] = useState<ResumeRequest>({
    name: '',
    email: '',
    phone: '',
    address: '',
    education: [emptyEducation],
    workExperience: [emptyWork],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' } | null>(null);

  const handleBasicChange = (field: keyof ResumeRequest, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const handleListChange = (
    type: 'education' | 'workExperience',
    index: number,
    field: string,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [type]: previous[type].map((entry, idx) => (idx === index ? { ...entry, [field]: value } : entry)),
    }));
  };

  const handleListAdd = (type: 'education' | 'workExperience') => {
    setFormData((previous) => ({
      ...previous,
      [type]: [...previous[type], type === 'education' ? emptyEducation : emptyWork],
    }));
  };

  const handleListRemove = (type: 'education' | 'workExperience', index: number) => {
    setFormData((previous) => ({
      ...previous,
      [type]: previous[type].filter((_, idx) => idx !== index),
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setToast(null);

    try {
      const result = await generateResume(formData);
      onGenerated(formData, result);
      setToast({ message: 'Resume generated successfully!', variant: 'success' });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate resume.';
      setToast({ message: errorMessage, variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="gradient-grid flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-white/50">Start Here</p>
          <h2 className="text-3xl font-semibold text-white">Craft your resume architecture</h2>
          <p className="mt-2 text-white/70">
            Fill out each section and generate a polished PDF that's stored securely. Update at any time and instantly fetch
            the latest download link.
          </p>
        </div>

        <section className="grid gap-4 md:grid-cols-2">
          {[{ label: 'Name', field: 'name', placeholder: 'John Doe' }].map((config) => (
            <label key={config.field} className="text-sm text-white/80">
              <span className="mb-1 block text-xs uppercase tracking-[0.2em] text-white/50">{config.label}</span>
              <input
                required
                value={formData[config.field as keyof ResumeRequest] as string}
                onChange={(event) => handleBasicChange(config.field as keyof ResumeRequest, event.target.value)}
                placeholder={config.placeholder}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-aurora focus:bg-white/10"
              />
            </label>
          ))}
          {[{ label: 'Email', field: 'email', placeholder: 'john.doe@example.com' }].map((config) => (
            <label key={config.field} className="text-sm text-white/80">
              <span className="mb-1 block text-xs uppercase tracking-[0.2em] text-white/50">{config.label}</span>
              <input
                required
                type="email"
                value={formData[config.field as keyof ResumeRequest] as string}
                onChange={(event) => handleBasicChange(config.field as keyof ResumeRequest, event.target.value)}
                placeholder={config.placeholder}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-aurora focus:bg-white/10"
              />
            </label>
          ))}
          {[{ label: 'Phone', field: 'phone', placeholder: '(123) 456-7890' }].map((config) => (
            <label key={config.field} className="text-sm text-white/80">
              <span className="mb-1 block text-xs uppercase tracking-[0.2em] text-white/50">{config.label}</span>
              <input
                required
                value={formData[config.field as keyof ResumeRequest] as string}
                onChange={(event) => handleBasicChange(config.field as keyof ResumeRequest, event.target.value)}
                placeholder={config.placeholder}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-aurora focus:bg-white/10"
              />
            </label>
          ))}
          {[{ label: 'Address', field: 'address', placeholder: '123 Main St, City, Country' }].map((config) => (
            <label key={config.field} className="text-sm text-white/80">
              <span className="mb-1 block text-xs uppercase tracking-[0.2em] text-white/50">{config.label}</span>
              <input
                required
                value={formData[config.field as keyof ResumeRequest] as string}
                onChange={(event) => handleBasicChange(config.field as keyof ResumeRequest, event.target.value)}
                placeholder={config.placeholder}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-aurora focus:bg-white/10"
              />
            </label>
          ))}
        </section>

        <DynamicListSection
          title="Education"
          description="Academic Signal"
          entries={formData.education}
          onChange={(index, field, value) => handleListChange('education', index, field, value)}
          onAdd={() => handleListAdd('education')}
          onRemove={(index) => handleListRemove('education', index)}
          fieldConfig={[
            { name: 'degree', label: 'Degree', placeholder: 'BSc Computer Science' },
            { name: 'institution', label: 'Institution', placeholder: 'XYZ University' },
            { name: 'year', label: 'Year', placeholder: '2018-2022' },
          ]}
          addLabel="Add Education"
        />

        <DynamicListSection
          title="Work Experience"
          description="Career Pulse"
          entries={formData.workExperience}
          onChange={(index, field, value) => handleListChange('workExperience', index, field, value)}
          onAdd={() => handleListAdd('workExperience')}
          onRemove={(index) => handleListRemove('workExperience', index)}
          fieldConfig={[
            { name: 'jobTitle', label: 'Job Title', placeholder: 'Software Developer' },
            { name: 'company', label: 'Company', placeholder: 'ABC Corp' },
            { name: 'years', label: 'Years', placeholder: '2022-Present' },
          ]}
          addLabel="Add Role"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-aurora to-ember px-6 py-3 text-lg font-semibold text-midnight shadow-neon transition hover:shadow-lg focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? 'Generating...' : 'Generate Resume'}
        </button>
      </form>

      {toast && <StatusToast message={toast.message} variant={toast.variant} onDismiss={() => setToast(null)} />}
    </>
  );
};

export default ResumeForm;
