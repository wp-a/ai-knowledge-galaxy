"use client";

import { ArrowUpRight, Compass, X } from "lucide-react";
import { Fragment, useEffect } from "react";
import { FeaturedReading } from "@/components/inspector/FeaturedReading";
import { NeighborChips } from "@/components/inspector/NeighborChips";
import { ObservatoryTabs } from "@/components/inspector/ObservatoryTabs";
import { ResourceList } from "@/components/inspector/ResourceList";
import { ProgressButton } from "@/components/progress/ProgressButton";
import type { KnowledgeNode } from "@/lib/graph/schema";
import { getDirectionalConnections, type NeighborResult } from "@/lib/graph/selectors";
import { getStageForCluster } from "@/lib/graph/tracks";
import { localizedDifficulty, t } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type NodeInspectorProps = {
  node: KnowledgeNode | null;
  neighbors: NeighborResult[];
  onClose?: () => void;
};

function renderFormattedText(content: string) {
  const parts = content.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={`${index}-${part}`}
          className="mx-0.5 rounded-[4px] bg-[var(--code-bg)] px-1.5 py-[1px] font-mono text-[11.5px] font-medium text-[var(--text)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={`${index}-${part.slice(0, 12)}`}>{part}</Fragment>;
  });
}

export function NodeInspector({ node, neighbors, onClose }: NodeInspectorProps) {
  const highlightedResourceId = useGraphStore((state) => state.highlightedResourceId);
  const selectNode = useGraphStore((state) => state.selectNode);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);

  useEffect(() => {
    if (!node || !onClose) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [node, onClose]);

  if (!node) {
    return (
      <aside data-testid="node-inspector" className="flex h-full min-h-0 flex-col bg-[var(--bg-elevated)] p-7 text-[var(--muted)]">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <span className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-[var(--bg-subtle)] text-[var(--text)]">
            <Compass className="h-5 w-5 stroke-[1.6]" />
          </span>
          <h2 className="font-editorial text-lg font-medium text-[var(--text)]">{text.selectKnowledgePoint}</h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{text.selectKnowledgeHint}</p>
        </div>
      </aside>
    );
  }

  const displayNode = localizedNode(node, locale);
  const showEnglishSub = locale === "zh" && displayNode.title.toLowerCase() !== node.title.toLowerCase();
  const stage = getStageForCluster(node.cluster);
  const featuredCount = node.resources.filter((resource) => resource.featured).length;
  const { downstream } = getDirectionalConnections(node.id);
  const recommendedNext = downstream[0]?.node ?? neighbors[0]?.node;
  const nextTitle = recommendedNext ? localizedNode(recommendedNext, locale).title : null;

  return (
    <aside
      data-testid="node-inspector"
      className="flex h-full min-h-0 flex-col overflow-hidden bg-[var(--bg-elevated)]"
    >
      {/* Stripe Press / Anthropic Editorial Monograph Header */}
      <div
        data-testid="inspector-hero"
        className="shrink-0 border-b border-[var(--line)] px-6 pb-4 pt-5 sm:px-7"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-2 text-[11.5px] text-[var(--muted)]">
            <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", `tone-dot-${stage.tone}`)} aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium text-[var(--muted-2)]">L{stage.number}</span>
            <span className="truncate font-medium text-[var(--muted)]">{displayNode.cluster}</span>
            <span className="opacity-35">·</span>
            <span className="text-[var(--muted-2)]">{localizedDifficulty(node.difficulty, locale)}</span>
          </div>

          {onClose && (
            <button
              type="button"
              aria-label={text.closeDrawer}
              title={text.closeDrawer}
              onClick={onClose}
              className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md px-1.5 text-[var(--muted-2)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text)] active:scale-95"
            >
              <span className="hidden font-mono text-[9.5px] sm:inline">ESC</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="mt-3">
          <h1 className="font-editorial text-[24px] font-medium leading-[1.22] tracking-[-0.02em] text-[var(--text)]">
            {displayNode.title}
          </h1>
          {showEnglishSub && (
            <div className="mt-1 font-mono text-[11.5px] text-[var(--muted-2)]">{node.title}</div>
          )}
          {node.aliases.length > 0 && (
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] text-[var(--muted-2)]">
              {node.aliases.slice(0, 4).map((alias, index) => (
                <span key={alias} className="inline-flex items-center gap-2">
                  {index > 0 && <span className="opacity-35">·</span>}
                  <span>{alias}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        <p className="mt-3 text-[13.5px] leading-[1.68] text-[var(--muted)]">{renderFormattedText(displayNode.summary)}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <ProgressButton nodeId={node.id} />
        </div>

        {/* Quiet Metadata Telemetry & Next-Step Editorial Link */}
        <div data-testid="observatory-identity-strip" className="mt-4 space-y-2.5 border-t border-[var(--line-subtle)] pt-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tabular-nums text-[var(--muted-2)]">
            <span>{text.resourcesShort(node.resources.length)}</span>
            <span className="opacity-35">·</span>
            <span>{text.featuredReadingCount(featuredCount)}</span>
            <span className="opacity-35">·</span>
            <span>{text.relationsShort(neighbors.length)}</span>
          </div>

          {recommendedNext && (
            <button
              type="button"
              aria-label={text.exploreNext}
              onClick={() => selectNode(recommendedNext.id)}
              className="group flex w-full items-center justify-between gap-3 rounded-lg bg-[var(--bg-subtle)]/80 px-3.5 py-2.5 text-left transition hover:bg-[var(--bg-subtle)] active:scale-[0.99]"
            >
              <div className="flex min-w-0 items-baseline gap-2.5">
                <span className="shrink-0 text-[11px] font-medium text-[var(--muted-2)]">
                  {text.exploreNext}
                </span>
                <span className="truncate text-xs font-semibold text-[var(--text)]">{nextTitle}</span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)]" />
            </button>
          )}
        </div>
      </div>

      {/* Editorial Underline Deep-Reading Tabs */}
      <ObservatoryTabs
        className="min-h-0 flex-1"
        overview={(
          <div className="space-y-8">
            {/* Editorial Pull-Quote: Why It Matters */}
            <section className="space-y-2">
              <h2 className="text-micro font-medium text-[var(--muted-2)]">{text.whyItMatters}</h2>
              <blockquote className="border-l-2 border-[var(--accent)] pl-4 text-[14px] leading-[1.76] text-[var(--text)]">
                {renderFormattedText(displayNode.whyItMatters)}
              </blockquote>
            </section>

            {/* Core Mechanics — Borderless Magazine Numbered Margin List */}
            {displayNode.keyMechanics && displayNode.keyMechanics.length > 0 && (
              <section data-testid="inspector-mechanics" className="space-y-2.5">
                <h2 className="text-micro font-medium text-[var(--muted-2)]">{text.howItWorks}</h2>
                <ol className="divide-y divide-[var(--line-subtle)] border-t border-[var(--line-subtle)]">
                  {displayNode.keyMechanics.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 py-3.5 text-[13.5px] leading-[1.74] text-[var(--text)]"
                    >
                      <span className="font-editorial mt-0.5 w-5 shrink-0 italic text-[16px] leading-none text-[var(--accent)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">{renderFormattedText(item)}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Engineering Tradeoffs — Calm Recessed Monograph Callout */}
            {displayNode.tradeoffs && (
              <section
                data-testid="inspector-tradeoffs"
                className="rounded-xl bg-[var(--bg-subtle)]/80 p-4.5"
              >
                <h2 className="text-micro font-medium text-[var(--text)]">{text.tradeoffsLabel}</h2>
                <p className="mt-2 text-[13px] leading-[1.74] text-[var(--muted)]">{renderFormattedText(displayNode.tradeoffs)}</p>
              </section>
            )}

            {/* Production Pitfalls — Restrained Terracotta Editorial Note */}
            {displayNode.pitfalls && displayNode.pitfalls.length > 0 && (
              <section data-testid="inspector-pitfalls" className="space-y-2.5">
                <h2 className="text-micro font-medium text-[var(--accent)]">{text.pitfallsLabel}</h2>
                <ul className="space-y-2.5 border-l-2 border-[var(--accent-border)] pl-4">
                  {displayNode.pitfalls.map((pitfall, idx) => (
                    <li
                      key={pitfall}
                      className="text-[13px] leading-[1.72] text-[var(--text)]"
                    >
                      <span className="mr-2 font-mono text-[11px] font-semibold text-[var(--accent)]">
                        0{idx + 1}
                      </span>
                      {renderFormattedText(pitfall)}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Learning Outcomes — Clean Typographic List */}
            <section className="space-y-2.5">
              <h2 className="text-micro font-medium text-[var(--muted-2)]">{text.outcomes}</h2>
              <ol className="space-y-2">
                {displayNode.outcomes.map((outcome, index) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-[13px] leading-[1.68] text-[var(--muted)]">
                    <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--muted-2)]">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <span className="min-w-0 flex-1 text-[var(--text)]">{renderFormattedText(outcome)}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Hands-On Practice Lab */}
            <section className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/70 p-4.5">
              <h2 className="text-micro font-medium text-[var(--text)]">{text.practice}</h2>
              <p className="mt-2 text-[13px] leading-[1.7] text-[var(--muted)]">{renderFormattedText(displayNode.practice)}</p>
            </section>

            {/* Curated Primary Sources */}
            <section className="space-y-2.5">
              <h2 className="text-micro font-medium text-[var(--muted-2)]">{text.resources}</h2>
              <ResourceList resources={node.resources} highlightedResourceId={highlightedResourceId} nodeTitle={displayNode.title} />
            </section>
          </div>
        )}
        reading={<FeaturedReading resources={node.resources} nodeTitle={displayNode.title} />}
        path={<NeighborChips nodeId={node.id} neighbors={neighbors} />}
      />
    </aside>
  );
}
