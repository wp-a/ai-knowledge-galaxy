"use client";

import { create } from "zustand";

export type ViewMode = "universe" | "path";
export type CameraMode = "orbit" | "fly";
export type LabelDensity = "quiet" | "balanced" | "dense";
export type ProgressFilter = "all" | "saved" | "learning" | "done";

type GraphState = {
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  searchQuery: string;
  activeClusters: string[];
  focusedCluster: string | null;
  focusVersion: number;
  activeDifficulties: string[];
  progressFilter: ProgressFilter;
  minEdgeWeight: number;
  neighborDepth: 1 | 2;
  labelDensity: LabelDensity;
  viewMode: ViewMode;
  cameraMode: CameraMode;
  minimapOpen: boolean;
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  immersiveMode: boolean;
  highlightedResourceId: string | null;
  selectNode: (id: string | null, resourceId?: string | null) => void;
  hoverNode: (id: string | null) => void;
  clearFocus: () => void;
  setSearchQuery: (query: string) => void;
  toggleCluster: (cluster: string) => void;
  focusCluster: (cluster: string, entryNodeId: string) => void;
  toggleDifficulty: (difficulty: string) => void;
  setProgressFilter: (filter: ProgressFilter) => void;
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
  progressFilter: "all",
  minEdgeWeight: 0.48,
  neighborDepth: 1,
  labelDensity: "quiet",
  viewMode: "universe",
  cameraMode: "orbit",
  minimapOpen: false,
  leftPanelOpen: true,
  rightPanelOpen: true,
  immersiveMode: true,
  highlightedResourceId: null,
  selectNode: (id, resourceId = null) => set({ selectedNodeId: id, highlightedResourceId: resourceId }),
  hoverNode: (id) => set({ hoveredNodeId: id }),
  clearFocus: () =>
    set((state) => ({
      activeClusters: [],
      activeDifficulties: [],
      progressFilter: "all",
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
  setProgressFilter: (progressFilter) =>
    set((state) => ({
      progressFilter: state.progressFilter === progressFilter ? "all" : progressFilter,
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
