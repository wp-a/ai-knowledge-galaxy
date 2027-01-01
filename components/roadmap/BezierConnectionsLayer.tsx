"use client";

import { useCallback, useEffect, useState } from "react";
import { edges } from "@/content/ai-knowledge.edges";
import { getDirectionalConnections, type DirectionalRole } from "@/lib/graph/selectors";

type Box = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type RenderedCurve = {
  id: string;
  d: string;
  role: DirectionalRole | "backbone";
};

type BezierConnectionsLayerProps = {
  rootRef: React.RefObject<HTMLDivElement | null>;
  cardMapRef: React.RefObject<Map<string, HTMLElement>>;
  focusNodeId: string | null;
  trackOrderedIds: string[] | null;
  layoutDepsKey: string;
};

function getOffsetBox(element: HTMLElement, root: HTMLElement): Box | null {
  let x = 0;
  let y = 0;
  let cursor: HTMLElement | null = element;

  while (cursor && cursor !== root) {
    x += cursor.offsetLeft;
    y += cursor.offsetTop;
    cursor = cursor.offsetParent as HTMLElement | null;
  }

  if (cursor !== root) {
    return null;
  }

  return {
    x,
    y,
    width: element.offsetWidth,
    height: element.offsetHeight,
  };
}

function buildSmartCurve(from: Box, to: Box): string {
  const fromCx = from.x + from.width / 2;
  const fromCy = from.y + from.height / 2;
  const toCx = to.x + to.width / 2;
  const toCy = to.y + to.height / 2;

  const dy = toCy - fromCy;
  const dx = toCx - fromCx;

  if (Math.abs(dy) < Math.min(from.height, to.height) * 0.72) {
    if (Math.abs(dx) < (from.width + to.width) * 0.85) {
      const goingRight = dx >= 0;
      const sx = goingRight ? from.x + from.width : from.x;
      const sy = fromCy;
      const tx = goingRight ? to.x : to.x + to.width;
      const ty = toCy;
      const bend = Math.max(26, Math.abs(tx - sx) * 0.44);
      const c1x = goingRight ? sx + bend : sx - bend;
      const c2x = goingRight ? tx - bend : tx + bend;
      return `M ${sx} ${sy} C ${c1x} ${sy}, ${c2x} ${ty}, ${tx} ${ty}`;
    }

    const sx = fromCx;
    const sy = from.y;
    const tx = toCx;
    const ty = to.y;
    const arcHeight = Math.min(56, Math.max(28, Math.abs(dx) * 0.12));
    return `M ${sx} ${sy} C ${sx} ${sy - arcHeight}, ${tx} ${ty - arcHeight}, ${tx} ${ty}`;
  }

  const goingDown = dy > 0;
  const sx = fromCx;
  const sy = goingDown ? from.y + from.height : from.y;
  const tx = toCx;
  const ty = goingDown ? to.y : to.y + to.height;
  const verticalSpan = Math.max(34, Math.abs(ty - sy) * 0.48);
  const c1y = goingDown ? sy + verticalSpan : sy - verticalSpan;
  const c2y = goingDown ? ty - verticalSpan : ty + verticalSpan;

  return `M ${sx} ${sy} C ${sx} ${c1y}, ${tx} ${c2y}, ${tx} ${ty}`;
}

export function BezierConnectionsLayer({
  rootRef,
  cardMapRef,
  focusNodeId,
  trackOrderedIds,
  layoutDepsKey,
}: BezierConnectionsLayerProps) {
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [curves, setCurves] = useState<RenderedCurve[]>([]);

  const recompute = useCallback(() => {
    const root = rootRef.current;
    const cardMap = cardMapRef.current;
    if (!root || !cardMap) return;

    const width = root.scrollWidth;
    const height = root.scrollHeight;
    setCanvasSize({ width, height });

    const nextCurves: RenderedCurve[] = [];

    if (trackOrderedIds && trackOrderedIds.length > 1) {
      const trackSet = new Set(trackOrderedIds);
      const trackEdges = edges.filter(
        (edge) => edge.weight >= 0.68 && trackSet.has(edge.source) && trackSet.has(edge.target),
      );

      for (const edge of trackEdges) {
        if (focusNodeId && (edge.source === focusNodeId || edge.target === focusNodeId)) {
          continue;
        }
        const sourceEl = cardMap.get(edge.source);
        const targetEl = cardMap.get(edge.target);
        if (!sourceEl || !targetEl) continue;

        const sourceBox = getOffsetBox(sourceEl, root);
        const targetBox = getOffsetBox(targetEl, root);
        if (!sourceBox || !targetBox) continue;

        nextCurves.push({
          id: `backbone-${edge.id}`,
          d: buildSmartCurve(sourceBox, targetBox),
          role: "backbone",
        });
      }
    }

    if (focusNodeId) {
      const focusEl = cardMap.get(focusNodeId);
      const focusBox = focusEl ? getOffsetBox(focusEl, root) : null;

      if (focusBox) {
        const { upstream, downstream, peers } = getDirectionalConnections(focusNodeId);

        for (const item of upstream) {
          const otherEl = cardMap.get(item.node.id);
          const otherBox = otherEl ? getOffsetBox(otherEl, root) : null;
          if (!otherBox) continue;
          nextCurves.push({
            id: `up-${item.edge.id}`,
            d: buildSmartCurve(otherBox, focusBox),
            role: "upstream",
          });
        }

        for (const item of downstream) {
          const otherEl = cardMap.get(item.node.id);
          const otherBox = otherEl ? getOffsetBox(otherEl, root) : null;
          if (!otherBox) continue;
          nextCurves.push({
            id: `down-${item.edge.id}`,
            d: buildSmartCurve(focusBox, otherBox),
            role: "downstream",
          });
        }

        for (const item of peers.filter((p) => p.edge.relation !== "similar").slice(0, 4)) {
          const otherEl = cardMap.get(item.node.id);
          const otherBox = otherEl ? getOffsetBox(otherEl, root) : null;
          if (!otherBox) continue;
          nextCurves.push({
            id: `peer-${item.edge.id}`,
            d: buildSmartCurve(focusBox, otherBox),
            role: "peer",
          });
        }
      }
    }

    setCurves(nextCurves);
  }, [cardMapRef, focusNodeId, rootRef, trackOrderedIds]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(recompute);
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === "undefined") {
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new ResizeObserver(() => {
      window.requestAnimationFrame(recompute);
    });
    observer.observe(root);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [layoutDepsKey, recompute, rootRef]);

  if (canvasSize.width === 0 || canvasSize.height === 0 || curves.length === 0) {
    return null;
  }

  return (
    <svg
      data-testid="bezier-connections-svg"
      aria-hidden="true"
      width={canvasSize.width}
      height={canvasSize.height}
      viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
      className="pointer-events-none absolute left-0 top-0 z-[4] overflow-visible"
    >
      <defs>
        <marker id="arrow-upstream" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--prereq)" />
        </marker>
        <marker id="arrow-downstream" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--next)" />
        </marker>
        <marker id="arrow-backbone" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 2 L 8 5 L 0 8 z" fill="var(--line-strong)" />
        </marker>
      </defs>

      {curves.map((curve) => {
        if (curve.role === "backbone") {
          return (
            <path
              key={curve.id}
              d={curve.d}
              fill="none"
              stroke="var(--line-strong)"
              strokeWidth={1.35}
              strokeDasharray="4 4"
              opacity={focusNodeId ? 0.22 : 0.65}
              markerEnd="url(#arrow-backbone)"
            />
          );
        }

        const stroke =
          curve.role === "upstream"
            ? "var(--prereq)"
            : curve.role === "downstream"
              ? "var(--next)"
              : "var(--peer)";

        return (
          <g key={curve.id}>
            {/* Soft Ambient Halo Underlay */}
            <path
              d={curve.d}
              fill="none"
              stroke={stroke}
              strokeWidth={5.5}
              strokeLinecap="round"
              opacity={0.14}
            />
            {/* Kinetic Flowing Foreground Curve */}
            <path
              d={curve.d}
              fill="none"
              stroke={stroke}
              strokeWidth={curve.role === "peer" ? 1.75 : 2.25}
              strokeLinecap="round"
              strokeDasharray={curve.role === "peer" ? "5 5" : "8 4"}
              className={curve.role === "peer" ? undefined : "animate-bezier-flow"}
              opacity={0.92}
              markerEnd={
                curve.role === "upstream"
                  ? "url(#arrow-upstream)"
                  : curve.role === "downstream"
                    ? "url(#arrow-downstream)"
                    : undefined
              }
            />
          </g>
        );
      })}
    </svg>
  );
}
