'use client';

interface ToolNumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  hint?: string;
}

export function ToolNumberField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
  hint,
}: ToolNumberFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">{label}</label>
      <div className="flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white transition-colors focus-within:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:focus-within:border-emerald-400">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-w-0 flex-1 rounded-xl bg-transparent px-3 py-2 text-sm font-semibold text-slate-900 outline-none tabular-nums dark:text-white"
        />
        {suffix && <span className="pr-3 text-xs font-medium text-slate-500 dark:text-slate-400">{suffix}</span>}
      </div>
      {hint && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
    </div>
  );
}
