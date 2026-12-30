"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { PositionedNode } from "@/lib/graph/layout3d";
import { useShouldAnimate } from "@/lib/animation/gsap";
import { colorForCluster } from "@/lib/scene/colors";
import { useGraphStore } from "@/stores/graphStore";
import { useProgressStore } from "@/stores/progressStore";

type NodeCloudProps = {
  nodes: PositionedNode[];
  visibleIds: Set<string>;
  neighborIds: Set<string>;
  pathIds: Set<string>;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
};

export function NodeCloud({ nodes, visibleIds, neighborIds, pathIds, selectedNodeId, hoveredNodeId }: NodeCloudProps) {
  const selectNode = useGraphStore((state) => state.selectNode);
  const hoverNode = useGraphStore((state) => state.hoverNode);
  const clearFocus = useGraphStore((state) => state.clearFocus);
  const nodeStatus = useProgressStore((state) => state.nodeStatus);
  const bookmarkedNodeIds = useProgressStore((state) => state.bookmarkedNodeIds);

  const sphere = useMemo(() => new THREE.SphereGeometry(0.75, 24, 16), []);
  const ringGeometry = useMemo(() => new THREE.RingGeometry(1.06, 1.24, 32), []);
  const animateAura = useShouldAnimate();

  useEffect(() => {
    return () => {
      sphere.dispose();
      ringGeometry.dispose();
    };
  }, [ringGeometry, sphere]);

  const bookmarkedSet = useMemo(() => new Set(bookmarkedNodeIds), [bookmarkedNodeIds]);
  const selectedNode = selectedNodeId ? nodes.find((node) => node.id === selectedNodeId) : null;
  const hoveredNode = hoveredNodeId ? nodes.find((node) => node.id === hoveredNodeId) : null;
  const hasPathHighlight = pathIds.size > 1;

  return (
    <group>
      {selectedNode && visibleIds.has(selectedNode.id) && <NodeAura node={selectedNode} intensity="selected" animate={animateAura} />}
      {hoveredNode && hoveredNode.id !== selectedNodeId && visibleIds.has(hoveredNode.id) && (
        <NodeAura node={hoveredNode} intensity="hover" animate={animateAura} />
      )}
      {nodes.map((node) => {
        const visible = visibleIds.has(node.id);
        const isSelected = node.id === selectedNodeId;
        const isHovered = node.id === hoveredNodeId;
        const isNeighbor = neighborIds.has(node.id);
        const isInPath = pathIds.has(node.id);
        const status = nodeStatus[node.id] ?? "not-started";
        const isDone = status === "done";
        const isLearning = status === "learning";
        const isBookmarked = bookmarkedSet.has(node.id);
        const dimmed = hasPathHighlight
          ? !isInPath && !isHovered
          : Boolean(selectedNodeId && !isSelected && !isNeighbor);
        const color = colorForCluster(node.cluster);
        const scale = isSelected
          ? 1.72
          : isHovered
            ? 1.32
            : isInPath && hasPathHighlight
              ? 1.22
              : node.difficulty === "frontier"
                ? 1.08
                : node.difficulty === "advanced"
                  ? 0.94
                  : 0.82;

        return (
          <group key={node.id} position={[node.x, node.y, node.z]} visible={visible}>
            <mesh
              geometry={sphere}
              scale={scale}
              onClick={(event) => {
                event.stopPropagation();
                selectNode(node.id);
              }}
              onPointerOver={(event) => {
                event.stopPropagation();
                hoverNode(node.id);
              }}
              onPointerOut={(event) => {
                event.stopPropagation();
                hoverNode(null);
              }}
              onDoubleClick={(event) => {
                event.stopPropagation();
                selectNode(node.id);
              }}
            >
              <meshStandardMaterial
                color={color}
                emissive={isDone ? "#34d399" : color}
                emissiveIntensity={isSelected || isHovered ? 0.72 : isInPath && hasPathHighlight ? 0.5 : isDone ? 0.34 : 0.14}
                transparent
                opacity={dimmed ? 0.14 : 0.88}
                roughness={0.32}
                metalness={0.14}
              />
            </mesh>
            {(isDone || isLearning || isBookmarked) && !dimmed && (
              <mesh geometry={ringGeometry} rotation={[0.42, 0, 0]} scale={scale}>
                <meshBasicMaterial
                  color={isDone ? "#34d399" : isLearning ? "#fbbf24" : "#93c5fd"}
                  transparent
                  opacity={0.72}
                  side={THREE.DoubleSide}
                />
              </mesh>
            )}
          </group>
        );
      })}
      <mesh
        visible={false}
        onClick={(event) => {
          event.stopPropagation();
          clearFocus();
        }}
      />
    </group>
  );
}

type NodeAuraProps = {
  node: PositionedNode;
  intensity: "selected" | "hover";
  animate: boolean;
};

function NodeAura({ node, intensity, animate }: NodeAuraProps) {
  const group = useRef<THREE.Group>(null);
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.Mesh>(null);
  const color = colorForCluster(node.cluster);
  const selected = intensity === "selected";

  useFrame((state, delta) => {
    if (!animate) return;
    const time = state.clock.elapsedTime;

    if (group.current) {
      const pulse = selected ? 1 + Math.sin(time * 2.1) * 0.04 : 1 + Math.sin(time * 3.0) * 0.024;
      group.current.scale.setScalar(pulse);
    }
    if (outerRing.current) {
      outerRing.current.rotation.z += delta * (selected ? 0.32 : 0.22);
    }
    if (innerRing.current) {
      innerRing.current.rotation.x += delta * (selected ? -0.42 : -0.28);
      innerRing.current.rotation.y += delta * (selected ? 0.18 : 0.12);
    }
    if (glow.current) {
      const material = glow.current.material;
      if (material instanceof THREE.MeshBasicMaterial) {
        material.opacity = selected ? 0.08 + Math.sin(time * 2.4) * 0.035 : 0.045 + Math.sin(time * 2.8) * 0.02;
      }
    }
  });

  return (
    <group ref={group} position={[node.x, node.y, node.z]}>
      <mesh ref={outerRing} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[selected ? 2.1 : 1.7, selected ? 0.022 : 0.016, 8, 128]} />
        <meshBasicMaterial color="#edf3fb" transparent opacity={selected ? 0.62 : 0.28} />
      </mesh>
      <mesh ref={innerRing} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[selected ? 2.55 : 2.0, selected ? 0.014 : 0.01, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={selected ? 0.34 : 0.22} />
      </mesh>
      <mesh ref={glow}>
        <sphereGeometry args={[selected ? 3.7 : 2.6, 32, 18]} />
        <meshBasicMaterial color={color} transparent opacity={selected ? 0.052 : 0.028} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
