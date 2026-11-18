"use client";

import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { PositionedNode } from "@/lib/graph/layout3d";
import { useGraphStore } from "@/stores/graphStore";

type CameraRigProps = {
  nodes: PositionedNode[];
  selectedNodeId: string | null;
};

type FocusNode = Pick<PositionedNode, "x" | "y" | "z">;

export function getFocusFrame(selected: FocusNode, compact: boolean) {
  const targetYOffset = compact ? -8 : 1.5;

  return {
    target: {
      x: selected.x + 4.5,
      y: selected.y + targetYOffset,
      z: selected.z + 3,
    },
    position: {
      x: selected.x + 12,
      y: selected.y - 30,
      z: selected.z + 24,
    },
  };
}

export function CameraRig({ nodes, selectedNodeId }: CameraRigProps) {
  const controls = useRef<OrbitControlsImpl | null>(null);
  const autoPilot = useRef(true);
  const flight = useRef({
    progress: 1,
    fromPosition: new THREE.Vector3(0, -92, 58),
    fromTarget: new THREE.Vector3(0, 0, 2),
    duration: 1.45,
  });
  const cameraMode = useGraphStore((state) => state.cameraMode);
  const focusVersion = useGraphStore((state) => state.focusVersion);
  const { camera, size } = useThree();
  const immersiveMode = useGraphStore((state) => state.immersiveMode);
  const target = useMemo(() => new THREE.Vector3(), []);
  const desiredPosition = useMemo(() => new THREE.Vector3(0, -92, 58), []);

  useEffect(() => {
    autoPilot.current = true;
    flight.current.progress = 0;
    flight.current.fromPosition.copy(camera.position);
    flight.current.fromTarget.copy(controls.current?.target ?? target);
    flight.current.duration = selectedNodeId ? 1.35 : 1.15;
    const selected = nodes.find((node) => node.id === selectedNodeId);
    if (selected) {
      const frame = getFocusFrame(selected, immersiveMode && size.width < 1024);
      target.set(frame.target.x, frame.target.y, frame.target.z);
      desiredPosition.set(frame.position.x, frame.position.y, frame.position.z);
    } else {
      target.set(0, -8, 0);
      desiredPosition.set(0, -96, 56);
    }
  }, [camera.position, desiredPosition, focusVersion, immersiveMode, nodes, selectedNodeId, size.width, target]);

  const pauseAutoPilot = useCallback(() => {
    autoPilot.current = false;
  }, []);

  useFrame((_, delta) => {
    if (!autoPilot.current) {
      controls.current?.update();
      return;
    }

    const currentFlight = flight.current;
    currentFlight.progress = Math.min(1, currentFlight.progress + delta / currentFlight.duration);
    const eased = 1 - Math.pow(1 - currentFlight.progress, cameraMode === "fly" ? 4 : 3);

    camera.position.copy(currentFlight.fromPosition).lerp(desiredPosition, eased);
    controls.current?.target.copy(currentFlight.fromTarget).lerp(target, eased);
    controls.current?.update();
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, -92, 58]} fov={48} near={0.1} far={500} />
      <OrbitControls
        ref={controls}
        enableDamping
        dampingFactor={0.08}
        minDistance={18}
        maxDistance={170}
        rotateSpeed={0.48}
        panSpeed={0.52}
        zoomSpeed={0.9}
        onStart={pauseAutoPilot}
        onEnd={pauseAutoPilot}
      />
    </>
  );
}
