"use client";

import { Languages } from "lucide-react";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { t } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/types";
import { useLocaleStore } from "@/stores/localeStore";

export function LanguageToggle() {
  const locale = useLocaleStore((state) => state.locale);
  const setLocale = useLocaleStore((state) => state.setLocale);
  const text = t(locale);

  return (
    <div className="flex shrink-0 items-center gap-2 max-sm:gap-0">
      <Languages className="h-4 w-4 text-[var(--muted)] max-sm:hidden" />
      <SegmentedControl
        label={text.language}
        value={locale}
        labelClassName="max-sm:sr-only"
        groupClassName="max-sm:rounded-[10px]"
        buttonClassName="max-sm:h-11 max-sm:min-w-11 max-sm:px-2 max-sm:text-sm"
        options={[
          { value: "en" as Locale, label: text.english },
          { value: "zh" as Locale, label: text.chinese },
        ]}
        onChange={setLocale}
      />
    </div>
  );
}
