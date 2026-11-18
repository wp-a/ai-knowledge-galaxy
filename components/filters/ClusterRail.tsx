"use client";

import { PanelLeftClose } from "lucide-react";
import { useRef } from "react";
import { nodes } from "@/content/ai-knowledge.nodes";
import { IconButton } from "@/components/ui/IconButton";
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
import { t } from "@/lib/i18n/dictionary";
import { localizedCluster } from "@/lib/i18n/knowledge";
import { colorForCluster } from "@/lib/scene/colors";
import { cn } from "@/lib/utils/cn";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

const clusters = Array.from(new Set(nodes.map((node) => node.cluster)));
const counts = new Map(clusters.map((cluster) => [cluster, nodes.filter((node) => node.cluster === cluster).length]));
const clusterEntryNodes = new Map(clusters.map((cluster) => [cluster, nodes.find((node) => node.cluster === cluster)?.id]));

type ClusterRailProps = {
  onCollapse?: () => void;
};

export function ClusterRail({ onCollapse }: ClusterRailProps) {
  const railRef = useRef<HTMLElement>(null);
  const activeClusters = useGraphStore((state) => state.activeClusters);
  const focusedCluster = useGraphStore((state) => state.focusedCluster);
  const clearFocus = useGraphStore((state) => state.clearFocus);
  const focusCluster = useGraphStore((state) => state.focusCluster);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);
  const filtering = activeClusters.length > 0;
  useGSAP(
    () => {
      if (!railRef.current || !shouldAnimate()) {
        return;
      }

      const items = railRef.current.querySelectorAll("[data-cluster-row]");
      gsap.fromTo(
        items,
        { autoAlpha: 0, x: -12 },
        { autoAlpha: 1, x: 0, duration: uiMotion.enter, stagger: uiMotion.stagger, ease: uiMotion.ease },
      );
    },
    { scope: railRef, dependencies: [focusedCluster, locale], revertOnUpdate: true },
  );

  return (
    <aside ref={railRef} data-testid="cluster-rail" className="premium-panel flex h-full min-h-0 w-[282px] flex-col border-l-0 border-t-0 border-b-0 p-4 max-lg:hidden">
      <div className="mb-3 flex shrink-0 items-center gap-2">
        <h2 className="text-micro flex-1 font-medium text-[var(--muted)]">{text.clusters}</h2>
        <span className="text-xs text-[var(--muted)]">{nodes.length}</span>
        {onCollapse && <IconButton label={text.collapseClusters} icon={<PanelLeftClose className="h-4 w-4" />} className="h-8 w-8" onClick={onCollapse} />}
      </div>
      <button
        type="button"
        aria-pressed={!filtering}
        className={cn(
          "mb-3 flex w-full items-center justify-between gap-3 rounded-[8px] border px-3 py-3 text-left text-xs transition duration-200 hover:border-[var(--line-strong)] hover:bg-white/[0.04] hover:text-[var(--text)] active:scale-[0.99]",
          !filtering ? "border-[var(--line-strong)] bg-[var(--accent-soft)] text-[var(--text)]" : "border-[var(--line)] text-[var(--muted)]",
        )}
        onClick={clearFocus}
      >
        <span className="min-w-0">
          <span className="block truncate">{text.allClusters}</span>
          <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted-2)]">{text.allClustersHint}</span>
        </span>
        <span>{nodes.length}</span>
      </button>
      <div data-testid="cluster-scroll" className="-mr-1 min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain pr-1">
        {clusters.map((cluster) => {
          const active = activeClusters.length === 0 || activeClusters.includes(cluster);
          const focused = focusedCluster === cluster;
          const entryNodeId = clusterEntryNodes.get(cluster);
          return (
            <button
              key={cluster}
              type="button"
              data-cluster-row
              aria-pressed={focused}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-[6px] border border-transparent px-3 py-2.5 text-left text-xs text-[var(--muted)] transition duration-200 hover:bg-white/[0.035] hover:text-[var(--text)] active:scale-[0.99]",
                !filtering && "text-[var(--text)]",
                filtering && active && "border-[var(--line-strong)] bg-[var(--accent-soft)] text-[var(--text)]",
                focused && "shadow-[inset_0_0_0_1px_rgba(139,188,255,0.22)]",
                filtering && !active && "opacity-52",
              )}
              onClick={() => {
                if (entryNodeId) {
                  focusCluster(cluster, entryNodeId);
                }
              }}
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0" style={{ background: colorForCluster(cluster) }} />
                <span className="min-w-0">
                  <span className="block truncate">{localizedCluster(cluster, locale)}</span>
                  {focused && <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">{locale === "zh" ? "已聚焦" : "Focused"}</span>}
                </span>
              </span>
              <span>{counts.get(cluster)}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
