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
    <section className="rounded-3xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{description}</p>
          <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="mt-2 inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
        >
          {addLabel}
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {entries.map((entry, index) => (
          <div
            key={`${title}-${index}`}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="grid gap-4 md:grid-cols-3">
              {fieldConfig.map((field) => (
                <label key={field.name} className="text-sm font-medium text-slate-700">
                  <span className="mb-1 block text-xs uppercase tracking-wide text-slate-500">
                    {field.label}
                  </span>
                  <input
                    required
                    value={entry[field.name] ?? ''}
                    onChange={(event) => onChange(index, field.name, event.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-slate-900"
                  />
                </label>
              ))}
            </div>

            {entries.length > 1 && (
              <div className="mt-4 text-right">
                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="text-sm font-semibold text-rose-600"
                >
                  Remove entry
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default DynamicListSection;
