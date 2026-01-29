interface FieldConfig {
  name: string;
  label: string;
  placeholder: string;
}

interface DynamicListSectionProps {
  title: string;
  description: string;
  entries: Array<Record<string, string>>;
  onChange: (index: number, field: string, value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
  fieldConfig: FieldConfig[];
  addLabel: string;
}

const DynamicListSection = ({
  title,
  description,
  entries,
  onChange,
  onAdd,
  onRemove,
  fieldConfig,
  addLabel,
}: DynamicListSectionProps) => {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">{description}</p>
          <h3 className="text-2xl font-semibold text-white">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="mt-2 inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-aurora hover:bg-aurora/10"
        >
          {addLabel}
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {entries.map((entry, index) => (
          <div
            key={`${title}-${index}`}
            className="relative rounded-2xl border border-white/5 bg-midnight/40 p-4 shadow-inner"
          >
            <div className="grid gap-4 md:grid-cols-3">
              {fieldConfig.map((field) => (
                <label key={field.name} className="text-sm text-white/80">
                  <span className="mb-1 block text-xs uppercase tracking-[0.2em] text-white/50">
                    {field.label}
                  </span>
                  <input
                    required
                    value={entry[field.name] ?? ''}
                    onChange={(event) => onChange(index, field.name, event.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-aurora focus:bg-white/10"
                  />
                </label>
              ))}
            </div>

            {entries.length > 1 && (
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="absolute -right-2 -top-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:border-ember hover:bg-ember/20"
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default DynamicListSection;
