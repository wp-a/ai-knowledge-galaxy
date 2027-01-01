"use client";

import { useId, useRef, useState } from "react";
import { t } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils/cn";
import { useLocaleStore } from "@/stores/localeStore";

export type ObservatoryTab = "overview" | "reading" | "path";

type ObservatoryTabsProps = {
  overview: React.ReactNode;
  reading: React.ReactNode;
  path: React.ReactNode;
  className?: string;
};

export function ObservatoryTabs({ overview, reading, path, className }: ObservatoryTabsProps) {
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const [activeTab, setActiveTab] = useState<ObservatoryTab>("overview");
  const [direction, setDirection] = useState<"idle" | "forward" | "backward">("idle");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();

  const tabs: Array<{ id: ObservatoryTab; label: string; content: React.ReactNode }> = [
    { id: "overview", label: text.overview, content: overview },
    { id: "reading", label: text.featuredReading, content: reading },
    { id: "path", label: text.learningPath, content: path },
  ];
  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  const activateIndex = (nextIndex: number, focusButton = false) => {
    const normalized = (nextIndex + tabs.length) % tabs.length;
    const currentIndex = tabs.findIndex((item) => item.id === activeTab);
    setDirection(normalized === currentIndex ? "idle" : normalized > currentIndex ? "forward" : "backward");
    setActiveTab(tabs[normalized].id);
    if (focusButton) {
      tabRefs.current[normalized]?.focus();
    }
  };

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      {/* Vercel / Linear Razor-Thin Underline Tabs */}
      <div className="shrink-0 border-b border-[var(--line)] bg-[var(--bg-elevated)] px-6 sm:px-7">
        <div
          role="tablist"
          aria-label={text.learningDetails}
          className="flex items-center gap-6"
        >
          {tabs.map((tab, index) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`${id}-${tab.id}-tab`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`${id}-${tab.id}-panel`}
                onClick={() => activateIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    activateIndex(index + 1, true);
                  } else if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    activateIndex(index - 1, true);
                  } else if (event.key === "Home") {
                    event.preventDefault();
                    activateIndex(0, true);
                  } else if (event.key === "End") {
                    event.preventDefault();
                    activateIndex(tabs.length - 1, true);
                  }
                }}
                className={cn(
                  "relative flex h-10 items-center text-[12.5px] whitespace-nowrap transition-colors",
                  isSelected
                    ? "font-semibold text-[var(--text)]"
                    : "font-medium text-[var(--muted)] hover:text-[var(--text)]",
                )}
              >
                {tab.label}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-[var(--text)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${id}-${active.id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-${active.id}-tab`}
        data-direction={direction}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-7"
      >
        {active.content}
      </div>
    </div>
  );
}
