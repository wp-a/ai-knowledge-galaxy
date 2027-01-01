"use client";

import { t } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/types";
import { cn } from "@/lib/utils/cn";
import { useLocaleStore } from "@/stores/localeStore";

export function LanguageToggle() {
  const locale = useLocaleStore((state) => state.locale);
  const setLocale = useLocaleStore((state) => state.setLocale);
  const text = t(locale);

  const options: Array<{ value: Locale; label: string }> = [
    { value: "en", label: text.english },
    { value: "zh", label: text.chinese },
  ];

  return (
    <div role="group" aria-label={text.language} className="inline-flex h-8 shrink-0 items-center rounded-lg bg-[var(--bg-subtle)] p-0.5">
      {options.map((option) => {
        const active = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => setLocale(option.value)}
            className={cn(
              "h-7 rounded-[6px] px-2 text-xs font-medium transition",
              active
                ? "bg-[var(--bg-elevated)] font-semibold text-[var(--text)] shadow-[var(--shadow-card)]"
                : "text-[var(--muted)] hover:text-[var(--text)]",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
