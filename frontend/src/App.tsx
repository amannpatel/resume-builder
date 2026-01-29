import ResumeWizard from './components/ResumeWizard';

const App = () => (
  <div className="min-h-screen bg-slate-50 text-slate-900">
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
          Resume Architect
        </p>
        <h1 className="text-3xl font-semibold text-slate-900 md:text-4xl">Craft a polished resume in minutes</h1>
        <p className="text-sm text-slate-500">
          Move through each focused step, review your content, then generate a downloadable PDF instantly.
        </p>
      </div>
    </header>

    <main className="mx-auto max-w-5xl px-6 py-10">
      <ResumeWizard />
    </main>
  </div>
);

export default App;
