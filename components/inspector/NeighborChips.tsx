"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import type { NeighborResult } from "@/lib/graph/selectors";
import { gsap, shouldAnimate, uiMotion, useGSAP } from "@/lib/animation/gsap";
import { localizedRelation } from "@/lib/i18n/dictionary";
import { localizedNode } from "@/lib/i18n/knowledge";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

type NeighborChipsProps = {
  neighbors: NeighborResult[];
};

export function NeighborChips({ neighbors }: NeighborChipsProps) {
  const selectNode = useGraphStore((state) => state.selectNode);
  const hoverNode = useGraphStore((state) => state.hoverNode);
  const locale = useLocaleStore((state) => state.locale);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current || !shouldAnimate()) {
        return;
      }

      const chips = rootRef.current.querySelectorAll("[data-neighbor-chip]");

      if (!chips.length) {
        return;
      }

      gsap.fromTo(
        chips,
        { autoAlpha: 0, y: 10, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: uiMotion.enter, stagger: uiMotion.stagger, ease: uiMotion.ease },
      );
    },
    { scope: rootRef, dependencies: [locale, neighbors], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="observatory-relations">
      {neighbors.slice(0, 7).map(({ node, edge }, index) => {
        const displayNode = localizedNode(node, locale);

        return (
          <button
            key={`${edge.id}-${node.id}`}
            type="button"
            data-neighbor-chip
            className="observatory-relation"
            onClick={() => selectNode(node.id)}
            onPointerEnter={() => hoverNode(node.id)}
            onPointerLeave={() => hoverNode(null)}
            onFocus={() => hoverNode(node.id)}
            onBlur={() => hoverNode(null)}
          >
            <span className="observatory-relation-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="min-w-0 flex-1 text-left">
              <strong>{displayNode.title}</strong>
              <small>{localizedRelation(edge.relation, locale)}</small>
            </span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
