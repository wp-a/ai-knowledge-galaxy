"use client";

import { ArrowLeft, ArrowRight, Bookmark, Check, Clock3 } from "lucide-react";
import type { Difficulty, KnowledgeNode } from "@/lib/graph/schema";
import type { DirectionalRole } from "@/lib/graph/selectors";
import { getStageForCluster } from "@/lib/graph/tracks";
import { localizedDifficulty, t } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { cn } from "@/lib/utils/cn";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

type ConceptCardProps = {
  node: KnowledgeNode;
  stepIndex?: number;
  selected: boolean;
  dimmed: boolean;
  connectionRole?: DirectionalRole | null;
  relationLabel?: string | null;
  onSelect: (nodeId: string) => void;
  onHover: (nodeId: string | null) => void;
  registerRef?: (nodeId: string, element: HTMLElement | null) => void;
};

const difficultyDotStyle: Record<Difficulty, string> = {
  starter: "bg-emerald-600/80 dark:bg-emerald-400/85",
  core: "bg-blue-600/80 dark:bg-blue-400/85",
  advanced: "bg-violet-600/80 dark:bg-violet-400/85",
  frontier: "bg-[var(--accent)]",
};

export function ConceptCard({
  node,
  stepIndex,
  selected,
  dimmed,
  connectionRole = null,
  relationLabel = null,
  onSelect,
  onHover,
  registerRef,
}: ConceptCardProps) {
  const locale = useLocaleStore((state) => state.locale);
  const status = useProgressStore((state) => state.nodeStatus[node.id] ?? "not-started");
  const bookmarked = useProgressStore((state) => state.bookmarkedNodeIds.includes(node.id));
  const setNodeStatus = useProgressStore((state) => state.setNodeStatus);
  const text = t(locale);

  const displayNode = localizedNode(node, locale);
  const showEnglishSub = locale === "zh" && displayNode.title.toLowerCase() !== node.title.toLowerCase();
  const hasFeatured = node.resources.some((resource) => resource.featured);
  const stage = getStageForCluster(node.cluster);
  const nextQuickStatus = status === "done" ? "not-started" : "done";
  const mechanicsCount = node.keyMechanics?.length ?? 0;

  return (
    <div
      ref={(el) => registerRef?.(node.id, el)}
      data-node-card={node.id}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      className={cn(
        "group relative z-[8] flex flex-col justify-between overflow-hidden rounded-[12px] bg-[var(--bg-elevated)] p-4 text-left transition-[transform,box-shadow,opacity] duration-150 ease-out active:scale-[0.988]",
        !selected &&
          !connectionRole &&
          "shadow-[var(--shadow-card)] hover:z-[14] hover:-translate-y-[1.5px] hover:shadow-[var(--shadow-card-hover)]",
        selected && "z-[12] -translate-y-[1.5px] shadow-[var(--shadow-card-active)]",
        !selected && connectionRole === "upstream" && "z-[11] shadow-[0_0_0_1.5px_var(--prereq),0_6px_18px_-6px_var(--prereq-soft)]",
        !selected && connectionRole === "downstream" && "z-[11] shadow-[0_0_0_1.5px_var(--next),0_6px_18px_-6px_var(--next-soft)]",
        !selected && connectionRole === "peer" && "z-[11] shadow-[0_0_0_1.5px_var(--peer),0_6px_18px_-6px_var(--peer-soft)]",
        dimmed && "opacity-38 hover:opacity-95",
      )}
    >
      {/* Whisper-Thin Top Edge Indicator on Active / Connected */}
      {(selected || connectionRole) && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-[2px]",
            selected
              ? "bg-[var(--text)]"
              : connectionRole === "upstream"
                ? "bg-[var(--prereq)]"
                : connectionRole === "downstream"
                  ? "bg-[var(--next)]"
                  : "bg-[var(--peer)]",
          )}
        />
      )}

      {/* Main Clickable Card Area */}
      <button
        type="button"
        data-testid={`concept-card-${node.id}`}
        aria-pressed={selected}
        onClick={() => onSelect(node.id)}
        className="flex w-full flex-1 flex-col text-left outline-none"
      >
        {/* Frameless Editorial Metadata Line — Zero Border Soup */}
        <div className="flex w-full items-center gap-2 pr-7 text-[11px] text-[var(--muted-2)]">
          {typeof stepIndex === "number" && (
            <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--text)]">
              {String(stepIndex).padStart(2, "0")}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--muted)]">
            <span className={cn("h-1.5 w-1.5 rounded-full", difficultyDotStyle[node.difficulty])} aria-hidden="true" />
            {localizedDifficulty(node.difficulty, locale)}
          </span>
          {hasFeatured && (
            <>
              <span className="opacity-35" aria-hidden="true">·</span>
              <span className="font-medium text-[var(--accent)]">{text.featuredBadge}</span>
            </>
          )}
          <span
            aria-hidden="true"
            className={cn("ml-auto hidden h-1.5 w-1.5 rounded-full opacity-0 transition-opacity group-hover:opacity-65", `tone-dot-${stage.tone}`)}
          />
        </div>

        {/* Title & Monospace English Subtitle */}
        <div className="mt-2.5">
          <div className="flex items-start gap-1.5">
            <h3 className="line-clamp-2 text-[14.5px] font-semibold leading-[1.38] tracking-[-0.015em] text-[var(--text)]">
              {displayNode.title}
            </h3>
            {bookmarked && (
              <Bookmark className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-[var(--accent)] text-[var(--accent)]" aria-hidden="true" />
            )}
          </div>
          {showEnglishSub && (
            <div className="mt-0.5 truncate font-mono text-[11px] text-[var(--muted-2)]">{node.title}</div>
          )}
        </div>

        {/* Airy 2-Line Summary */}
        <p className="mt-2 line-clamp-2 text-[12.5px] leading-[1.6] text-[var(--muted)]">
          {displayNode.summary}
        </p>

        {/* Quiet Hairline Footer */}
        <div className="mt-3.5 flex w-full items-center justify-between gap-2 border-t border-[var(--line-subtle)] pt-2.5 text-[11px] text-[var(--muted-2)]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tabular-nums">
            {mechanicsCount > 0 && (
              <>
                <span>{locale === "zh" ? `${mechanicsCount} 机制` : `${mechanicsCount} mech`}</span>
                <span className="opacity-35">·</span>
              </>
            )}
            <span>{text.resourcesShort(node.resources.length)}</span>
          </span>

          {connectionRole && relationLabel ? (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                connectionRole === "upstream" && "bg-[var(--prereq-soft)] text-[var(--prereq)]",
                connectionRole === "downstream" && "bg-[var(--next-soft)] text-[var(--next)]",
                connectionRole === "peer" && "bg-[var(--peer-soft)] text-[var(--peer)]",
              )}
            >
              {connectionRole === "upstream" ? <ArrowLeft className="h-2.5 w-2.5" /> : <ArrowRight className="h-2.5 w-2.5" />}
              {relationLabel}
            </span>
          ) : status === "learning" ? (
            <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-amber-700 dark:text-amber-300">
              <Clock3 className="h-3 w-3" />
              {text.learning}
            </span>
          ) : node.aliases[0] ? (
            <span className="max-w-[120px] truncate font-mono text-[10.5px] text-[var(--muted-2)]/85">
              {node.aliases[0]}
            </span>
          ) : null}
        </div>
      </button>

      {/* Tactile 1-Click Quick Mastery Check */}
      <button
        type="button"
        aria-label={text.toggleQuickDone(displayNode.title)}
        aria-pressed={status === "done"}
        onClick={(event) => {
          event.stopPropagation();
          setNodeStatus(node.id, nextQuickStatus);
        }}
        className={cn(
          "absolute right-3.5 top-3.5 grid h-5.5 w-5.5 place-items-center rounded-full transition-all active:scale-90",
          status === "done"
            ? "bg-emerald-600 text-white shadow-xs dark:bg-emerald-500"
            : "border border-[var(--line-strong)] bg-transparent text-transparent opacity-35 hover:border-emerald-600 hover:text-emerald-600/60 group-hover:opacity-100",
        )}
      >
        <Check className="h-3 w-3 stroke-[2.7]" />
      </button>
    </div>
  );
}
