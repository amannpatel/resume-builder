import { useMemo, useState } from 'react';

import ResumeForm from './components/ResumeForm.tsx';
import ResumeHistory from './components/ResumeHistory';
import ResumePreview from './components/ResumePreview.tsx';
import { ResumeRequest } from './types/resume';

const defaultData: ResumeRequest = {
  name: '',
  email: '',
  phone: '',
  address: '',
  education: [{ degree: '', institution: '', year: '' }],
  workExperience: [{ jobTitle: '', company: '', years: '' }],
};

const App = () => {
  const [resumeData, setResumeData] = useState<ResumeRequest>(defaultData);
  const [latestDownloadUrl, setLatestDownloadUrl] = useState<string | null>(null);
  const [history, setHistory] = useState<
    Array<{ userId: string; timestamp: string; dataSnapshot: string }>
  >([]);

  const heroCopy = useMemo(
    () => [
      'Design resumes like launch missions — precise, beautiful, unforgettable.',
      'Generate, store, and retrieve professional resumes in one seamless interface.',
      'Stay resume-ready with instant PDF generation and cloud storage.',
    ],
    []
  );

  const handleGenerated = (
    payload: ResumeRequest,
    result: { userId: string; downloadUrl: string }
  ) => {
    setResumeData(payload);
    setLatestDownloadUrl(result.downloadUrl);
    setHistory((previous) => [
      {
        userId: result.userId,
        timestamp: new Date().toLocaleString(),
        dataSnapshot: payload.name || 'Untitled Resume',
      },
      ...previous,
    ]);
  };

  return (
    <div className="min-h-screen bg-midnight text-white">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-70 blur-3xl">
          <div className="absolute left-1/3 top-10 h-72 w-72 animate-glow rounded-full bg-aurora/40" />
          <div className="absolute left-5 top-1/2 h-96 w-96 animate-glow rounded-full bg-ember/30" />
        </div>

        <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10 lg:flex-row">
          <div className="flex-1 space-y-6">
            <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-8 shadow-neon">
              <p className="text-sm uppercase tracking-[0.35em] text-white/50">Resume Architect</p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Blueprint, generate, and retrieve
              </h1>
              <ul className="mt-5 space-y-2 text-white/80">
                {heroCopy.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </header>

            <ResumeForm onGenerated={handleGenerated} />
          </div>

          <div className="flex w-full flex-col gap-6 lg:w-[30rem]">
            <ResumePreview data={resumeData} downloadUrl={latestDownloadUrl} />

            <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-white/50">History</p>
                  <h3 className="text-2xl font-semibold">Recent Generations</h3>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">
                  {history.length} saved
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {history.length === 0 ? (
                  <p className="text-sm text-white/60">Generate a resume to see history here.</p>
                ) : (
                  history.map((entry) => <ResumeHistory key={entry.userId} entry={entry} />)
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
