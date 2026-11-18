"use client";

import { useId, useRef, useState } from "react";
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
import { t } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils/cn";
import { useLocaleStore } from "@/stores/localeStore";

export type ObservatoryTab = "overview" | "reading" | "path";

type ObservatoryTabsProps = {
  overview: React.ReactNode;
  reading: React.ReactNode;
  path: React.ReactNode;
  className?: string;
  compact?: boolean;
};

export function ObservatoryTabs({ overview, reading, path, className, compact = false }: ObservatoryTabsProps) {
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const [activeTab, setActiveTab] = useState<ObservatoryTab>("overview");
  const [direction, setDirection] = useState<"idle" | "forward" | "backward">("idle");
  const panelRef = useRef<HTMLDivElement>(null);
  const id = useId();

  const tabs: Array<{ id: ObservatoryTab; label: string; content: React.ReactNode }> = [
    { id: "overview", label: text.overview, content: overview },
    { id: "reading", label: text.featuredReading, content: reading },
    { id: "path", label: text.learningPath, content: path },
  ];
  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  useGSAP(
    () => {
      if (!panelRef.current || !shouldAnimate()) return;
      const offset = direction === "backward" ? -12 : direction === "forward" ? 12 : 0;
      gsap.fromTo(panelRef.current, { autoAlpha: 0, x: offset }, { autoAlpha: 1, x: 0, duration: uiMotion.enter, ease: uiMotion.ease });
    },
    { scope: panelRef, dependencies: [activeTab, direction, locale], revertOnUpdate: true },
  );

  return (
    <div className={cn("observatory-tabs", compact && "observatory-tabs--compact", className)}>
      <div className="observatory-tablist" role="tablist" aria-label={text.learningDetails}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={`${id}-${tab.id}-tab`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`${id}-${tab.id}-panel`}
            className={cn("observatory-tab", activeTab === tab.id && "is-active")}
            onClick={() => {
              const currentIndex = tabs.findIndex((item) => item.id === activeTab);
              setDirection(index === currentIndex ? "idle" : index > currentIndex ? "forward" : "backward");
              setActiveTab(tab.id);
            }}
          >
            <span className="observatory-tab-index" aria-hidden="true">0{index + 1}</span>
            {tab.label}
          </button>
        ))}
      </div>
      <div
        ref={panelRef}
        id={`${id}-${active.id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-${active.id}-tab`}
        data-direction={direction}
        className="observatory-tabpanel"
      >
        {active.content}
      </div>
    </div>
  );
}
