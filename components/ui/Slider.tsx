"use client";

type SliderProps = {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
};

export function Slider({ label, min, max, step, value, onChange }: SliderProps) {
  return (
    <label className="flex items-center gap-3 text-xs text-[var(--muted)]">
      <span className="text-micro min-w-24 text-[var(--muted-2)]">{label}</span>
      <input
        aria-label={label}
        className="h-1 w-36 accent-[var(--accent)]"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.currentTarget.value))}
      />
      <output className="w-9 text-right text-[var(--text)] tabular-nums" aria-live="polite">{value.toFixed(2)}</output>
    </label>
  );
}
