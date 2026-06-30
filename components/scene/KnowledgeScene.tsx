"use client";

import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useMemo } from "react";
import { edges } from "@/content/ai-knowledge.edges";
import { nodes } from "@/content/ai-knowledge.nodes";
import { EdgeField } from "@/components/scene/EdgeField";
import { CameraRig } from "@/components/scene/CameraRig";
import { ConstellationHotspots } from "@/components/scene/ConstellationHotspots";
import { NebulaField } from "@/components/scene/NebulaField";
import { NodeCloud } from "@/components/scene/NodeCloud";
import { NodeLabelLayer } from "@/components/scene/NodeLabelLayer";
import { SceneTooltip } from "@/components/scene/SceneTooltip";
import { createLayout3d } from "@/lib/graph/layout3d";
import { getLearningPath, getNeighbors, getNodeById } from "@/lib/graph/selectors";
import { useGraphStore } from "@/stores/graphStore";

export function KnowledgeScene() {
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const hoveredNodeId = useGraphStore((state) => state.hoveredNodeId);
  const activeClusters = useGraphStore((state) => state.activeClusters);
  const activeDifficulties = useGraphStore((state) => state.activeDifficulties);
  const minEdgeWeight = useGraphStore((state) => state.minEdgeWeight);
  const neighborDepth = useGraphStore((state) => state.neighborDepth);
  const viewMode = useGraphStore((state) => state.viewMode);
  const immersiveMode = useGraphStore((state) => state.immersiveMode);
  const hoverNode = useGraphStore((state) => state.hoverNode);
  const clearFocus = useGraphStore((state) => state.clearFocus);

  const positioned = useMemo(() => createLayout3d(nodes), []);
  const neighborIds = useMemo(
    () => new Set(selectedNodeId ? getNeighbors(selectedNodeId, neighborDepth).map(({ node }) => node.id) : []),
    [neighborDepth, selectedNodeId],
  );
  const path = useMemo(() => (selectedNodeId && viewMode === "path" ? getLearningPath(selectedNodeId) : []), [selectedNodeId, viewMode]);
  const pathIds = useMemo(() => new Set(path.map((node) => node.id)), [path]);
  const visibleIds = useMemo(() => {
    return new Set(
      positioned
        .filter((node) => activeClusters.length === 0 || activeClusters.includes(node.cluster))
        .filter((node) => activeDifficulties.length === 0 || activeDifficulties.includes(node.difficulty))
        .map((node) => node.id),
    );
  }, [activeClusters, activeDifficulties, positioned]);
  const hoveredNode = hoveredNodeId ? getNodeById(hoveredNodeId) ?? null : null;

  return (
    <div className="knowledge-scene absolute inset-0 h-full w-full" data-testid="knowledge-scene">
      <Canvas
        className="h-full w-full"
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.7]}
        onPointerMissed={() => {
          hoverNode(null);
          clearFocus();
        }}
      >
        <color attach="background" args={["#01030b"]} />
        <fog attach="fog" args={["#01030b", 76, 190]} />
        <ambientLight intensity={0.48} />
        <directionalLight position={[18, -32, 64]} intensity={1.42} />
        <pointLight position={[-42, 28, 30]} intensity={1.35} color="#28d6ff" />
        <pointLight position={[50, 42, -18]} intensity={0.85} color="#ff3ecf" />
        <NebulaField />
        <EdgeField nodes={positioned} edges={edges} selectedNodeId={selectedNodeId} minEdgeWeight={minEdgeWeight} pathIds={pathIds} />
        <NodeCloud nodes={positioned} visibleIds={visibleIds} neighborIds={neighborIds} selectedNodeId={selectedNodeId} hoveredNodeId={hoveredNodeId} />
        <ConstellationHotspots nodes={positioned} visibleIds={visibleIds} enabled={immersiveMode} />
        <NodeLabelLayer nodes={positioned} visibleIds={visibleIds} selectedNodeId={selectedNodeId} hoveredNodeId={hoveredNodeId} />
        <CameraRig nodes={positioned} selectedNodeId={selectedNodeId} />
        <EffectComposer>
          <Bloom luminanceThreshold={0.12} luminanceSmoothing={0.28} intensity={0.72} />
          <Vignette eskil={false} offset={0.12} darkness={0.82} />
        </EffectComposer>
      </Canvas>
      <SceneTooltip node={hoveredNode} />
    </div>
  );
}
