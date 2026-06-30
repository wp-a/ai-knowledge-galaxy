"use client";

import { cn } from "@/lib/utils/cn";

type Option<T extends string> = {
  value: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({ label, value, options, onChange }: SegmentedControlProps<T>) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-micro text-[var(--muted-2)]">{label}</span>
      <div className="grid grid-flow-col overflow-hidden rounded-[8px] border border-[var(--line)] bg-[rgba(1,3,11,0.46)] shadow-inner shadow-black/25">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={cn(
              "h-8 min-w-16 px-3 text-xs text-[var(--muted)] transition duration-200 hover:bg-white/[0.045] hover:text-[var(--text)]",
              value === option.value && "bg-[linear-gradient(135deg,rgba(113,200,255,0.18),rgba(171,140,255,0.14))] text-[var(--text)] shadow-[0_0_18px_rgba(113,200,255,0.08)]",
            )}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
