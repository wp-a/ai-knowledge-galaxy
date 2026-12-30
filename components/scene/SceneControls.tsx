"use client";

import { Crosshair, Expand, Map, Minimize2, RotateCcw, Route } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Slider } from "@/components/ui/Slider";
import { t } from "@/lib/i18n/dictionary";
import { useGraphStore } from "@/stores/graphStore";
import { useLocaleStore } from "@/stores/localeStore";

export function SceneControls() {
  const minEdgeWeight = useGraphStore((state) => state.minEdgeWeight);
  const setMinEdgeWeight = useGraphStore((state) => state.setMinEdgeWeight);
  const neighborDepth = useGraphStore((state) => state.neighborDepth);
  const setNeighborDepth = useGraphStore((state) => state.setNeighborDepth);
  const labelDensity = useGraphStore((state) => state.labelDensity);
  const setLabelDensity = useGraphStore((state) => state.setLabelDensity);
  const cameraMode = useGraphStore((state) => state.cameraMode);
  const setCameraMode = useGraphStore((state) => state.setCameraMode);
  const viewMode = useGraphStore((state) => state.viewMode);
  const setViewMode = useGraphStore((state) => state.setViewMode);
  const minimapOpen = useGraphStore((state) => state.minimapOpen);
  const toggleMinimap = useGraphStore((state) => state.toggleMinimap);
  const immersiveMode = useGraphStore((state) => state.immersiveMode);
  const toggleImmersiveMode = useGraphStore((state) => state.toggleImmersiveMode);
  const clearFocus = useGraphStore((state) => state.clearFocus);
  const selectNode = useGraphStore((state) => state.selectNode);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);

  return (
    <div
      data-testid="control-dock"
      className="premium-panel observatory-control-dock no-scrollbar flex max-w-full items-center justify-center gap-x-3 gap-y-2 overflow-x-auto p-2 sm:flex-wrap max-sm:justify-start max-sm:gap-1.5 max-sm:p-1.5"
    >
      <IconButton
        label={immersiveMode ? text.exitImmersive : text.enterImmersive}
        icon={immersiveMode ? <Minimize2 className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
        pressed={immersiveMode}
        onClick={toggleImmersiveMode}
        className="shrink-0 sm:hidden"
      />
      <IconButton
        label={viewMode === "path" ? text.universe : text.path}
        icon={<Route className="h-4 w-4" />}
        pressed={viewMode === "path"}
        onClick={() => setViewMode(viewMode === "path" ? "universe" : "path")}
        className="shrink-0 lg:hidden"
      />
      {!immersiveMode && (
        <div className="flex shrink-0 items-center gap-x-3 gap-y-2 sm:flex-wrap sm:justify-center max-sm:gap-2">
          <Slider label={text.relation} min={0.2} max={0.95} step={0.01} value={minEdgeWeight} onChange={setMinEdgeWeight} />
          <SegmentedControl
            label={text.depth}
            value={String(neighborDepth)}
            options={[
              { value: "1", label: "1" },
              { value: "2", label: "2" },
            ]}
            onChange={(value) => setNeighborDepth(value === "1" ? 1 : 2)}
          />
          <SegmentedControl
            label={text.labels}
            value={labelDensity}
            options={[
              { value: "quiet", label: text.quiet },
              { value: "balanced", label: text.clear },
              { value: "dense", label: text.dense },
            ]}
            onChange={setLabelDensity}
          />
          <SegmentedControl
            label={text.camera}
            value={cameraMode}
            options={[
              { value: "orbit", label: text.orbit },
              { value: "fly", label: text.fly },
            ]}
            onChange={setCameraMode}
          />
        </div>
      )}
      <IconButton label={text.toggleMinimap} icon={<Map className="h-4 w-4" />} pressed={minimapOpen} onClick={toggleMinimap} className="shrink-0 max-sm:hidden" />
      <IconButton label={text.resetCamera} icon={<RotateCcw className="h-4 w-4" />} onClick={clearFocus} className="shrink-0" />
      <IconButton label={text.focusRag} icon={<Crosshair className="h-4 w-4" />} onClick={() => selectNode("rag")} className="shrink-0" />
    </div>
  );
}
