"use client";

import { Moon, Sun } from "lucide-react";
import { t } from "@/lib/i18n/dictionary";
import { useLocaleStore } from "@/stores/localeStore";
import { useThemeStore } from "@/stores/themeStore";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);

  const label = theme === "light" ? text.switchToDark : text.switchToLight;

  return (
    <button
      type="button"
      data-testid="theme-toggle"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[var(--muted)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text)] active:scale-[0.97]"
    >
      {theme === "light" ? <Moon className="h-3.5 w-3.5 stroke-[1.8]" /> : <Sun className="h-3.5 w-3.5 stroke-[1.8]" />}
      <span className="max-sm:hidden">{theme === "light" ? text.darkMode : text.lightMode}</span>
    </button>
  );
}
