"use client";

import { create } from "zustand";

type ViewMode = "universe" | "path" | "compare" | "resources";
type CameraMode = "orbit" | "fly";
type LabelDensity = "quiet" | "balanced" | "dense";

type GraphState = {
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  searchQuery: string;
  activeClusters: string[];
  focusedCluster: string | null;
  focusVersion: number;
  activeDifficulties: string[];
  minEdgeWeight: number;
  neighborDepth: 1 | 2;
  labelDensity: LabelDensity;
  layoutFrozen: boolean;
  viewMode: ViewMode;
  cameraMode: CameraMode;
  minimapOpen: boolean;
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  immersiveMode: boolean;
  highlightedResourceId: string | null;
  selectedPathTargetId: string | null;
  selectNode: (id: string | null, resourceId?: string | null) => void;
  hoverNode: (id: string | null) => void;
  clearFocus: () => void;
  setSearchQuery: (query: string) => void;
  toggleCluster: (cluster: string) => void;
  focusCluster: (cluster: string, entryNodeId: string) => void;
  toggleDifficulty: (difficulty: string) => void;
  setMinEdgeWeight: (weight: number) => void;
  setNeighborDepth: (depth: 1 | 2) => void;
  setLabelDensity: (density: LabelDensity) => void;
  setViewMode: (mode: ViewMode) => void;
  setCameraMode: (mode: CameraMode) => void;
  toggleMinimap: () => void;
  setLeftPanelOpen: (open: boolean) => void;
  setRightPanelOpen: (open: boolean) => void;
  toggleImmersiveMode: () => void;
};

export const useGraphStore = create<GraphState>((set) => ({
  selectedNodeId: "rag",
  hoveredNodeId: null,
  searchQuery: "",
  activeClusters: [],
  focusedCluster: null,
  focusVersion: 0,
  activeDifficulties: [],
  minEdgeWeight: 0.48,
  neighborDepth: 1,
  labelDensity: "quiet",
  layoutFrozen: true,
  viewMode: "universe",
  cameraMode: "orbit",
  minimapOpen: false,
  leftPanelOpen: true,
  rightPanelOpen: true,
  immersiveMode: true,
  highlightedResourceId: null,
  selectedPathTargetId: null,
  selectNode: (id, resourceId = null) => set({ selectedNodeId: id, highlightedResourceId: resourceId }),
  hoverNode: (id) => set({ hoveredNodeId: id }),
  clearFocus: () =>
    set((state) => ({
      activeClusters: [],
      focusedCluster: null,
      selectedNodeId: null,
      highlightedResourceId: null,
      hoveredNodeId: null,
      focusVersion: state.focusVersion + 1,
    })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  toggleCluster: (cluster) =>
    set((state) => ({
      activeClusters: state.activeClusters.includes(cluster)
        ? state.activeClusters.filter((item) => item !== cluster)
        : [...state.activeClusters, cluster],
    })),
  focusCluster: (cluster, entryNodeId) =>
    set((state) => {
      if (state.focusedCluster === cluster) {
        return {
          activeClusters: [],
          focusedCluster: null,
          selectedNodeId: null,
          highlightedResourceId: null,
          hoveredNodeId: null,
          focusVersion: state.focusVersion + 1,
        };
      }

      return {
        activeClusters: [cluster],
        focusedCluster: cluster,
        selectedNodeId: entryNodeId,
        highlightedResourceId: null,
        focusVersion: state.focusVersion + 1,
      };
    }),
  toggleDifficulty: (difficulty) =>
    set((state) => ({
      activeDifficulties: state.activeDifficulties.includes(difficulty)
        ? state.activeDifficulties.filter((item) => item !== difficulty)
        : [...state.activeDifficulties, difficulty],
    })),
  setMinEdgeWeight: (minEdgeWeight) => set({ minEdgeWeight }),
  setNeighborDepth: (neighborDepth) => set({ neighborDepth }),
  setLabelDensity: (labelDensity) => set({ labelDensity }),
  setViewMode: (viewMode) => set({ viewMode }),
  setCameraMode: (cameraMode) => set({ cameraMode }),
  toggleMinimap: () => set((state) => ({ minimapOpen: !state.minimapOpen })),
  setLeftPanelOpen: (leftPanelOpen) => set({ leftPanelOpen }),
  setRightPanelOpen: (rightPanelOpen) => set({ rightPanelOpen }),
  toggleImmersiveMode: () => set((state) => ({ immersiveMode: !state.immersiveMode })),
}));
