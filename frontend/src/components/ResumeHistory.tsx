import { useState } from 'react';

import { fetchResumeLink } from '../lib/api';

interface ResumeHistoryProps {
  entry: { userId: string; timestamp: string; dataSnapshot: string };
}

const ResumeHistory = ({ entry }: ResumeHistoryProps) => {
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetch = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchResumeLink(entry.userId);
      setDownloadUrl(response.downloadUrl);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch resume link.';
      setError(message);
      setDownloadUrl(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">Snapshot</p>
          <p className="text-lg font-semibold">{entry.dataSnapshot}</p>
          <p className="text-xs text-white/60">Generated {entry.timestamp}</p>
        </div>
        <button
          type="button"
          onClick={handleFetch}
          disabled={isLoading}
          className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:border-aurora hover:bg-aurora/10 disabled:opacity-70"
        >
          {isLoading ? 'Fetching...' : 'Retrieve Link'}
        </button>
      </div>
      {downloadUrl && (
        <a
          href={downloadUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex text-sm font-semibold text-aurora hover:underline"
        >
          Open PDF
        </a>
      )}
      {error && <p className="mt-3 text-sm text-amber-300">{error}</p>}
    </div>
  );
};

export default ResumeHistory;
