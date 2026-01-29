interface Step {
  label: string;
  description: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

const StepIndicator = ({ steps, currentStep }: StepIndicatorProps) => (
  <ol className="flex flex-col gap-4 md:flex-row md:gap-6">
    {steps.map((step, index) => {
      const isActive = index === currentStep;
      const isComplete = index < currentStep;
      return (
        <li
          key={step.label}
          className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
              isActive
                ? 'bg-slate-900 text-white'
                : isComplete
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-white text-slate-500'
            }`}
          >
            {index + 1}
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">{step.label}</p>
            <p className="text-xs text-slate-500">{step.description}</p>
          </div>
        </li>
      );
    })}
  </ol>
);

export default StepIndicator;
