interface StatusToastProps {
  message: string;
  variant: 'success' | 'error';
  onDismiss: () => void;
}

const StatusToast = ({ message, variant, onDismiss }: StatusToastProps) => (
  <div
    className={`fixed bottom-6 right-6 flex items-center gap-3 rounded-2xl px-5 py-3 shadow-neon transition ${
      variant === 'success'
        ? 'border border-aurora/40 bg-aurora/15 text-aurora'
        : 'border border-amber-400/40 bg-amber-400/10 text-amber-300'
    }`}
  >
    <span className="text-sm font-medium">{message}</span>
    <button
      type="button"
      className="rounded-full border border-white/20 px-2 py-1 text-xs uppercase tracking-[0.2em] text-white/80"
      onClick={onDismiss}
    >
      Close
    </button>
  </div>
);

export default StatusToast;
