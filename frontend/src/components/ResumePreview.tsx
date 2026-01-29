import { ResumeRequest } from '../types/resume';

interface ResumePreviewProps {
  data: ResumeRequest;
  downloadUrl?: string | null;
}

const ResumePreview = ({ data, downloadUrl }: ResumePreviewProps) => (
  <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-slate-900">
    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Live preview</p>
    <h3 className="mt-2 text-2xl font-semibold">{data.name || 'Your Name'}</h3>
    <div className="mt-1 text-sm text-slate-600">
      <p>{data.email || 'email@example.com'}</p>
      <p>{data.phone || '(123) 456-7890'}</p>
      <p>{data.address || 'City, Country'}</p>
    </div>

    <div className="mt-6 space-y-4">
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Education</h4>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {data.education.map((item, index) => (
            <li key={`edu-${index}`}>
              {(item.degree || 'Degree') + ' · ' + (item.institution || 'Institution') + ' · ' + (item.year || 'Year')}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Experience</h4>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {data.workExperience.map((item, index) => (
            <li key={`work-${index}`}>
              {(item.jobTitle || 'Job Title') + ' · ' + (item.company || 'Company') + ' · ' + (item.years || 'Years')}
            </li>
          ))}
        </ul>
      </div>
    </div>

    {downloadUrl ? (
      <a
        href={downloadUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex w-full justify-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
      >
        Download latest PDF
      </a>
    ) : (
      <p className="mt-6 text-xs text-slate-500">Generate the resume to receive the download link.</p>
    )}
  </section>
);

export default ResumePreview;
