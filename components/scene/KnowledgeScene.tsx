"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useMemo } from "react";
import { edges } from "@/content/ai-knowledge.edges";
import { nodes } from "@/content/ai-knowledge.nodes";
import { CameraRig } from "@/components/scene/CameraRig";
import { ConstellationHotspots } from "@/components/scene/ConstellationHotspots";
import { EdgeField } from "@/components/scene/EdgeField";
import { NebulaField } from "@/components/scene/NebulaField";
import { NodeCloud } from "@/components/scene/NodeCloud";
import { NodeLabelLayer } from "@/components/scene/NodeLabelLayer";
import { SceneTooltip } from "@/components/scene/SceneTooltip";
import { createLayout3d } from "@/lib/graph/layout3d";
import { getLearningPath, getNeighbors, getNodeById } from "@/lib/graph/selectors";
import { useGraphStore } from "@/stores/graphStore";
import { useProgressStore } from "@/stores/progressStore";

export function KnowledgeScene() {
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const hoveredNodeId = useGraphStore((state) => state.hoveredNodeId);
  const activeClusters = useGraphStore((state) => state.activeClusters);
  const activeDifficulties = useGraphStore((state) => state.activeDifficulties);
  const progressFilter = useGraphStore((state) => state.progressFilter);
  const minEdgeWeight = useGraphStore((state) => state.minEdgeWeight);
  const neighborDepth = useGraphStore((state) => state.neighborDepth);
  const viewMode = useGraphStore((state) => state.viewMode);
  const immersiveMode = useGraphStore((state) => state.immersiveMode);
  const hoverNode = useGraphStore((state) => state.hoverNode);
  const clearFocus = useGraphStore((state) => state.clearFocus);
  const bookmarkedNodeIds = useProgressStore((state) => state.bookmarkedNodeIds);
  const nodeStatus = useProgressStore((state) => state.nodeStatus);

  const positioned = useMemo(() => createLayout3d(nodes), []);
  const neighborIds = useMemo(
    () => new Set(selectedNodeId ? getNeighbors(selectedNodeId, neighborDepth).map(({ node }) => node.id) : []),
    [neighborDepth, selectedNodeId],
  );
  const path = useMemo(() => (selectedNodeId && viewMode === "path" ? getLearningPath(selectedNodeId) : []), [selectedNodeId, viewMode]);
  const orderedPathIds = useMemo(() => path.map((node) => node.id), [path]);
  const pathIds = useMemo(() => new Set(orderedPathIds), [orderedPathIds]);

  const visibleIds = useMemo(() => {
    const bookmarkedSet = new Set(bookmarkedNodeIds);
    return new Set(
      positioned
        .filter((node) => activeClusters.length === 0 || activeClusters.includes(node.cluster))
        .filter((node) => activeDifficulties.length === 0 || activeDifficulties.includes(node.difficulty))
        .filter((node) => {
          if (progressFilter === "all") return true;
          if (progressFilter === "saved") return bookmarkedSet.has(node.id);
          return (nodeStatus[node.id] ?? "not-started") === progressFilter;
        })
        .map((node) => node.id),
    );
  }, [activeClusters, activeDifficulties, bookmarkedNodeIds, nodeStatus, positioned, progressFilter]);

  const hoveredNode = hoveredNodeId ? getNodeById(hoveredNodeId) ?? null : null;

  return (
    <div className="knowledge-scene absolute inset-0 h-full w-full" data-testid="knowledge-scene">
      <Canvas
        className="h-full w-full"
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.65]}
        onPointerMissed={() => {
          hoverNode(null);
          clearFocus();
        }}
      >
        <color attach="background" args={["#03050b"]} />
        <fog attach="fog" args={["#03050b", 84, 216]} />
        <ambientLight intensity={0.36} />
        <directionalLight position={[18, -26, 74]} intensity={1.12} />
        <pointLight position={[-38, 24, 34]} intensity={0.9} color="#8bbcff" />
        <pointLight position={[46, 36, -24]} intensity={0.48} color="#93a8ee" />
        <NebulaField />
        <EdgeField
          nodes={positioned}
          edges={edges}
          visibleIds={visibleIds}
          selectedNodeId={selectedNodeId}
          hoveredNodeId={hoveredNodeId}
          minEdgeWeight={minEdgeWeight}
          pathIds={pathIds}
          orderedPathIds={orderedPathIds}
        />
        <NodeCloud
          nodes={positioned}
          visibleIds={visibleIds}
          neighborIds={neighborIds}
          pathIds={pathIds}
          selectedNodeId={selectedNodeId}
          hoveredNodeId={hoveredNodeId}
        />
        <ConstellationHotspots nodes={positioned} visibleIds={visibleIds} enabled={immersiveMode} />
        <NodeLabelLayer
          nodes={positioned}
          visibleIds={visibleIds}
          pathIds={pathIds}
          selectedNodeId={selectedNodeId}
          hoveredNodeId={hoveredNodeId}
        />
        <CameraRig nodes={positioned} selectedNodeId={selectedNodeId} />
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.32} intensity={0.42} />
          <Vignette eskil={false} offset={0.18} darkness={0.78} />
        </EffectComposer>
      </Canvas>
      <SceneTooltip node={hoveredNode} />
    </div>
  );
}
