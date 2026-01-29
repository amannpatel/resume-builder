import { useMemo, useState } from 'react';

import { generateResume } from '../lib/api';
import { resumeSchema, resumeStepSchemas, validateWithSchema } from '../lib/validation';
import { EducationItem, ResumeRequest, WorkExperienceItem } from '../types/resume';
import DynamicListSection from './DynamicListSection';
import ResumePreview from './ResumePreview';
import StepIndicator from './StepIndicator';

const steps = [
  { label: 'Personal', description: 'Contact information' },
  { label: 'Education', description: 'Academic background' },
  { label: 'Experience', description: 'Professional history' },
  { label: 'Review', description: 'Preview & generate' },
];

const emptyEducation: EducationItem = { degree: '', institution: '', year: '' };
const emptyWork: WorkExperienceItem = { jobTitle: '', company: '', years: '' };

const initialData: ResumeRequest = {
  name: '',
  email: '',
  phone: '',
  address: '',
  education: [emptyEducation],
  workExperience: [emptyWork],
};

const ResumeWizard = () => {
  const [formData, setFormData] = useState<ResumeRequest>(initialData);
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ userId: string; downloadUrl: string } | null>(null);
  const [isDirty, setIsDirty] = useState(true);

  const educationFields = useMemo(
    () => [
      { name: 'degree', label: 'Degree', placeholder: 'BSc Computer Science' },
      { name: 'institution', label: 'Institution', placeholder: 'University name' },
      { name: 'year', label: 'Year', placeholder: '2018-2022' },
    ],
    []
  );

  const workFields = useMemo(
    () => [
      { name: 'jobTitle', label: 'Job Title', placeholder: 'Software Engineer' },
      { name: 'company', label: 'Company', placeholder: 'Company name' },
      { name: 'years', label: 'Years', placeholder: '2022-Present' },
    ],
    []
  );

  const handleBasicChange = (field: keyof ResumeRequest, value: string) => {
    setIsDirty(true);
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const handleListChange = (
    type: 'education' | 'workExperience',
    index: number,
    field: string,
    value: string
  ) => {
    setIsDirty(true);
    setFormData((previous) => ({
      ...previous,
      [type]: previous[type].map((entry, idx) => (idx === index ? { ...entry, [field]: value } : entry)),
    }));
  };

  const handleListAdd = (type: 'education' | 'workExperience') => {
    setIsDirty(true);
    setFormData((previous) => ({
      ...previous,
      [type]: [...previous[type], type === 'education' ? { ...emptyEducation } : { ...emptyWork }],
    }));
  };

  const handleListRemove = (type: 'education' | 'workExperience', index: number) => {
    setIsDirty(true);
    setFormData((previous) => ({
      ...previous,
      [type]: previous[type].filter((_, idx) => idx !== index),
    }));
  };

  const validateStep = (stepIndex: number): string[] => {
    const schema = resumeStepSchemas[stepIndex];
    if (!schema) {
      return [];
    }

    const result = validateWithSchema(schema, formData);
    return result.success ? [] : result.messages;
  };

  const handleNext = () => {
    const issues = validateStep(currentStep);
    if (issues.length) {
      setErrors(issues);
      return;
    }
    setErrors([]);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setErrors([]);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleGenerate = async () => {
    const validationResult = validateWithSchema(resumeSchema, formData);
    if (!validationResult.success) {
      setErrors(validationResult.messages);
      return;
    }

    if (!isDirty) {
      setErrors(['Update any field to generate a new PDF.']);
      return;
    }

    setIsSubmitting(true);
    setErrors([]);
    try {
      const response = await generateResume(formData);
      setResult({ userId: response.userId, downloadUrl: response.downloadUrl });
      setIsDirty(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to generate resume.';
      setErrors([message]);
      setResult(null);
      setIsDirty(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderPersonalStep = () => {
    const fields: Array<{ label: string; field: keyof ResumeRequest; placeholder: string; type?: string }> = [
      { label: 'Full Name', field: 'name', placeholder: 'John Doe' },
      { label: 'Email', field: 'email', placeholder: 'john@example.com', type: 'email' },
      { label: 'Phone', field: 'phone', placeholder: '+1 555 123 4567' },
      { label: 'Address', field: 'address', placeholder: '123 Main St, City' },
    ];

    return (
      <div className="space-y-6">
        <header>
          <h2 className="text-2xl font-semibold text-slate-900">Personal Information</h2>
          <p className="text-sm text-slate-500">We use these details to headline your resume.</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <label key={field.field} className="text-sm font-medium text-slate-700">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                {field.label}
              </span>
              <input
                required
                type={field.type ?? 'text'}
                value={formData[field.field] as string}
                onChange={(event) => handleBasicChange(field.field, event.target.value)}
                placeholder={field.placeholder}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-slate-900"
              />
            </label>
          ))}
        </div>
      </div>
    );
  };

  const renderEducationStep = () => (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-semibold text-slate-900">Education</h2>
        <p className="text-sm text-slate-500">List your degrees starting with the most recent.</p>
      </header>
      <DynamicListSection
        title="Degrees"
        description="Academic history"
        entries={formData.education}
        onChange={(index, field, value) => handleListChange('education', index, field, value)}
        onAdd={() => handleListAdd('education')}
        onRemove={(index) => handleListRemove('education', index)}
        fieldConfig={educationFields}
        addLabel="Add degree"
      />
    </div>
  );

  const renderExperienceStep = () => (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-semibold text-slate-900">Work Experience</h2>
        <p className="text-sm text-slate-500">Highlight relevant roles and achievements.</p>
      </header>
      <DynamicListSection
        title="Roles"
        description="Professional timeline"
        entries={formData.workExperience}
        onChange={(index, field, value) => handleListChange('workExperience', index, field, value)}
        onAdd={() => handleListAdd('workExperience')}
        onRemove={(index) => handleListRemove('workExperience', index)}
        fieldConfig={workFields}
        addLabel="Add role"
      />
    </div>
  );

  const renderReviewStep = () => (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-semibold text-slate-900">Review & Generate</h2>
        <p className="text-sm text-slate-500">
          Double-check your information. When ready, generate the PDF and receive the download link instantly.
        </p>
      </header>
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">Contact</p>
          <p className="text-lg font-semibold text-slate-900">{formData.name}</p>
          <p className="text-sm text-slate-600">{formData.email}</p>
          <p className="text-sm text-slate-600">{formData.phone}</p>
          <p className="text-sm text-slate-600">{formData.address}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">Education</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-700">
            {formData.education.map((item, index) => (
              <li key={`review-edu-${index}`}>
                {item.degree} · {item.institution} · {item.year}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">Experience</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-700">
            {formData.workExperience.map((item, index) => (
              <li key={`review-work-${index}`}>
                {item.jobTitle} · {item.company} · {item.years}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {result && (
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-900">
          <p className="font-semibold">Your latest resume</p>
          <p className="mt-1 break-all text-xs text-emerald-700">{result.downloadUrl}</p>
        </div>
      )}
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return renderPersonalStep();
      case 1:
        return renderEducationStep();
      case 2:
        return renderExperienceStep();
      case 3:
      default:
        return renderReviewStep();
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl md:p-8">
      <StepIndicator steps={steps} currentStep={currentStep} />
      <div className={`mt-8 grid gap-8 ${currentStep === steps.length - 1 ? 'lg:grid-cols-[3fr_2fr]' : ''}`}>
        <div>{renderStepContent()}</div>
        {currentStep === steps.length - 1 && (
          <aside className="space-y-6">
            <ResumePreview data={formData} downloadUrl={result?.downloadUrl ?? null} />
          </aside>
        )}
      </div>

      {errors.length > 0 && (
        <div className="mt-8 rounded-2xl border border-rose-100 bg-rose-50 p-4 text-sm text-rose-800">
          <p className="font-semibold">Please address the following:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Step {currentStep + 1} of {steps.length}
        </p>
        <div className="flex gap-3">
          {currentStep > 0 && (
            <button
              type="button"
              onClick={handleBack}
              className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700"
            >
              Back
            </button>
          )}
          {currentStep === steps.length - 1 ? (
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isSubmitting || !isDirty}
              className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? 'Generating...' : isDirty ? 'Generate PDF' : 'Update fields to regenerate'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default ResumeWizard;
