"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { PositionedNode } from "@/lib/graph/layout3d";
import { colorForCluster } from "@/lib/scene/colors";
import { useGraphStore } from "@/stores/graphStore";

type NodeCloudProps = {
  nodes: PositionedNode[];
  visibleIds: Set<string>;
  neighborIds: Set<string>;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
};

export function NodeCloud({ nodes, visibleIds, neighborIds, selectedNodeId, hoveredNodeId }: NodeCloudProps) {
  const selectNode = useGraphStore((state) => state.selectNode);
  const hoverNode = useGraphStore((state) => state.hoverNode);
  const clearFocus = useGraphStore((state) => state.clearFocus);

  const sphere = useMemo(() => new THREE.SphereGeometry(0.75, 24, 16), []);
  const selectedNode = selectedNodeId ? nodes.find((node) => node.id === selectedNodeId) : null;
  const hoveredNode = hoveredNodeId ? nodes.find((node) => node.id === hoveredNodeId) : null;

  return (
    <group>
      {selectedNode && visibleIds.has(selectedNode.id) && <NodeAura node={selectedNode} intensity="selected" />}
      {hoveredNode && hoveredNode.id !== selectedNodeId && visibleIds.has(hoveredNode.id) && <NodeAura node={hoveredNode} intensity="hover" />}
      {nodes.map((node) => {
        const visible = visibleIds.has(node.id);
        const isSelected = node.id === selectedNodeId;
        const isHovered = node.id === hoveredNodeId;
        const isNeighbor = neighborIds.has(node.id);
        const dimmed = selectedNodeId && !isSelected && !isNeighbor;
        const color = colorForCluster(node.cluster);
        const scale = isSelected ? 1.95 : isHovered ? 1.45 : node.difficulty === "frontier" ? 1.2 : 0.88;

        return (
          <mesh
            key={node.id}
            geometry={sphere}
            position={[node.x, node.y, node.z]}
            scale={scale}
            visible={visible}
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
              emissive={color}
              emissiveIntensity={isSelected || isHovered ? 0.92 : 0.18}
              transparent
              opacity={dimmed ? 0.14 : 0.88}
              roughness={0.25}
              metalness={0.22}
            />
          </mesh>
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
};

function NodeAura({ node, intensity }: NodeAuraProps) {
  const group = useRef<THREE.Group>(null);
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.Mesh>(null);
  const color = colorForCluster(node.cluster);
  const selected = intensity === "selected";

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (group.current) {
      const pulse = selected ? 1 + Math.sin(time * 2.1) * 0.055 : 1 + Math.sin(time * 3.0) * 0.035;
      group.current.scale.setScalar(pulse);
    }
    if (outerRing.current) {
      outerRing.current.rotation.z += delta * (selected ? 0.55 : 0.38);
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
        <meshBasicMaterial color="#f4fbff" transparent opacity={selected ? 0.74 : 0.38} />
      </mesh>
      <mesh ref={innerRing} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[selected ? 2.55 : 2.0, selected ? 0.014 : 0.01, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={selected ? 0.42 : 0.24} />
      </mesh>
      <mesh ref={glow}>
        <sphereGeometry args={[selected ? 3.7 : 2.6, 32, 18]} />
        <meshBasicMaterial color={color} transparent opacity={selected ? 0.07 : 0.038} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}
