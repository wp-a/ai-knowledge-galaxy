"use client";

import { BookOpen, Compass, PanelRightClose, Route } from "lucide-react";
import { useCallback } from "react";
import type { KnowledgeNode } from "@/lib/graph/schema";
import type { NeighborResult } from "@/lib/graph/selectors";
import { ResourceList } from "@/components/inspector/ResourceList";
import { NeighborChips } from "@/components/inspector/NeighborChips";
import { ProgressButton } from "@/components/progress/ProgressButton";
import { IconButton } from "@/components/ui/IconButton";
import { localizedDifficulty, t } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type NodeInspectorProps = {
  node: KnowledgeNode | null;
  neighbors: NeighborResult[];
  onCollapse?: () => void;
};

export function NodeInspector({ node, neighbors, onCollapse }: NodeInspectorProps) {
  const highlightedResourceId = useGraphStore((state) => state.highlightedResourceId);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const jumpToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  if (!node) {
    return (
      <aside data-testid="node-inspector" className="premium-panel flex h-full min-h-0 flex-col border-r-0 border-t-0 border-b-0 p-5 text-[var(--muted)]">
        {onCollapse && (
          <div className="flex shrink-0 justify-end">
            <IconButton label={text.collapseInspector} icon={<PanelRightClose className="h-4 w-4" />} className="h-8 w-8" onClick={onCollapse} />
          </div>
        )}
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <Compass className="mb-4 h-8 w-8 text-[var(--accent)]" />
          <h2 className="text-lg font-semibold tracking-tight text-[var(--text)]">{text.selectKnowledgePoint}</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text.selectKnowledgeHint}</p>
        </div>
      </aside>
    );
  }

  const displayNode = localizedNode(node, locale);

  return (
    <aside data-testid="node-inspector" className="premium-panel h-full min-h-0 overflow-y-auto border-r-0 border-t-0 border-b-0 p-0">
      <div data-testid="inspector-hero" className="relative border-b border-[var(--line)] p-5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(113,200,255,0.12),transparent_42%),linear-gradient(135deg,rgba(171,140,255,0.07),transparent_48%)]" />
        <div className="relative flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-micro flex flex-wrap items-center gap-2 text-[var(--muted)]">
              <span>{displayNode.cluster}</span>
              <span className="h-1 w-1 bg-[var(--accent)]" />
              <span>{localizedDifficulty(node.difficulty, locale)}</span>
            </div>
            <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-[var(--text)]">{displayNode.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <ProgressButton nodeId={node.id} />
            {onCollapse && <IconButton label={text.collapseInspector} icon={<PanelRightClose className="h-4 w-4" />} className="h-8 w-8" onClick={onCollapse} />}
          </div>
        </div>

        <p className="relative mt-4 max-w-[62ch] text-sm leading-6 text-[var(--muted)]">{displayNode.summary}</p>

        <div className="relative mt-5 grid grid-cols-3 overflow-hidden rounded-[8px] border border-[var(--line)] bg-black/20 text-center">
          <Metric label={text.learnNext} value={neighbors.length} />
          <Metric label={text.resources} value={node.resources.length} />
          <Metric label={text.outcomes} value={displayNode.outcomes.length} />
        </div>
      </div>

      <div className="sticky top-0 z-10 border-b border-[var(--line)] bg-[rgba(7,11,21,0.92)] px-5 py-3 backdrop-blur-2xl">
        <div className="flex flex-wrap gap-2">
          <JumpChip label={text.whyItMatters} onClick={() => jumpToSection("inspector-why")} />
          <JumpChip label={text.learnNext} onClick={() => jumpToSection("inspector-next")} />
          <JumpChip label={text.outcomes} onClick={() => jumpToSection("inspector-outcomes")} />
          <JumpChip label={text.resources} onClick={() => jumpToSection("inspector-resources")} />
        </div>
      </div>

      <div className="space-y-4 p-5">
        <Section id="inspector-why" title={text.whyItMatters} icon={<BookOpen className="h-4 w-4 text-[var(--accent)]" />}>
          <p className="text-sm leading-6 text-[var(--muted)]">{displayNode.whyItMatters}</p>
        </Section>

        <Section id="inspector-next" title={text.learnNext} icon={<Route className="h-4 w-4 text-[var(--accent)]" />}>
          <NeighborChips neighbors={neighbors} />
        </Section>

        <Section id="inspector-outcomes" title={text.outcomes}>
          <ul className="space-y-1.5 text-sm leading-5 text-[var(--muted)]">
            {displayNode.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="inspector-resources" title={text.resources}>
          <ResourceList resources={node.resources} highlightedResourceId={highlightedResourceId} nodeTitle={displayNode.title} />
        </Section>
      </div>
    </aside>
  );
}

type SectionProps = {
  id?: string;
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
};

function Section({ id, title, icon, children }: SectionProps) {
  return (
    <section id={id} className="premium-panel-subtle scroll-mt-24 p-4">
      <h2 className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text)]">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}

type MetricProps = {
  label: string;
  value: number;
};

function Metric({ label, value }: MetricProps) {
  return (
    <div className="border-r border-[var(--line)] px-2 py-3 last:border-r-0">
      <div className="text-lg font-semibold leading-none text-[var(--text)] tabular-nums">{value}</div>
      <div className="text-micro mt-1 text-[var(--muted-2)]">{label}</div>
    </div>
  );
}

type JumpChipProps = {
  label: string;
  onClick: () => void;
};

function JumpChip({ label, onClick }: JumpChipProps) {
  return (
    <button
      type="button"
      className="rounded-full border border-[var(--line)] bg-white/[0.028] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] transition duration-200 hover:border-[var(--line-strong)] hover:bg-white/[0.05] hover:text-[var(--text)]"
      onClick={onClick}
    >
      {label}
    </button>
  );
}
