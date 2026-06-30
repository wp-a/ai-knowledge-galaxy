"use client";

import type { KnowledgeNode } from "@/lib/graph/schema";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useLocaleStore } from "@/stores/localeStore";

type SceneTooltipProps = {
  node: KnowledgeNode | null;
};

export function SceneTooltip({ node }: SceneTooltipProps) {
  const locale = useLocaleStore((state) => state.locale);

  if (!node) {
    return null;
  }

  const displayNode = localizedNode(node, locale);

  return (
    <div className="pointer-events-none absolute left-1/2 top-24 z-30 w-72 -translate-x-1/2 rounded-[8px] border border-[var(--line)] bg-black/72 p-3 shadow-2xl backdrop-blur-md">
      <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">{displayNode.cluster}</div>
      <div className="mt-1 text-sm font-semibold text-[var(--text)]">{displayNode.title}</div>
      <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{displayNode.summary}</p>
    </div>
  );
}
