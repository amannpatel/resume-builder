import { ResumeRequest } from '../types/resume';

interface ResumePreviewProps {
  data: ResumeRequest;
  downloadUrl?: string | null;
}

const ResumePreview = ({ data, downloadUrl }: ResumePreviewProps) => (
  <section className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-white/0 p-6 text-white shadow-neon">
    <p className="text-sm uppercase tracking-[0.35em] text-white/50">Live Preview</p>
    <h3 className="mt-2 text-3xl font-semibold">{data.name || 'Your Name'}</h3>
    <div className="mt-1 text-sm text-white/70">
      <p>{data.email || 'email@example.com'}</p>
      <p>{data.phone || '(123) 456-7890'}</p>
      <p>{data.address || 'City, Country'}</p>
    </div>

    <div className="mt-6 space-y-4">
      <div>
        <h4 className="text-lg font-semibold text-aurora">Education</h4>
        <ul className="mt-2 space-y-1 text-sm text-white/80">
          {data.education.map((item, index) => (
            <li key={`edu-${index}`}>{`${item.degree || 'Degree'} · ${item.institution || 'Institution'} · ${
              item.year || 'Year'
            }`}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-semibold text-aurora">Work Experience</h4>
        <ul className="mt-2 space-y-1 text-sm text-white/80">
          {data.workExperience.map((item, index) => (
            <li key={`work-${index}`}>{`${item.jobTitle || 'Job Title'} · ${item.company || 'Company'} · ${
              item.years || 'Years'
            }`}</li>
          ))}
        </ul>
      </div>
    </div>

    {downloadUrl ? (
      <a
        href={downloadUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex w-full justify-center rounded-full bg-aurora px-4 py-2 font-semibold text-midnight transition hover:bg-white"
      >
        Download Latest PDF
      </a>
    ) : (
      <p className="mt-6 rounded-full border border-white/10 px-4 py-2 text-center text-xs uppercase tracking-[0.2em] text-white/60">
        PDF link appears after generation
      </p>
    )}
  </section>
);

export default ResumePreview;
