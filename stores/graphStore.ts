"use client";

import { create } from "zustand";
import type { TrackId } from "@/lib/graph/tracks";

export type CanvasMode = "roadmap" | "atlas" | "library";
export type ProgressFilter = "all" | "saved" | "learning" | "done";

type GraphState = {
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  searchQuery: string;
  activeTrackId: TrackId;
  canvasMode: CanvasMode;
  activeClusters: string[];
  focusedCluster: string | null;
  activeDifficulties: string[];
  progressFilter: ProgressFilter;
  zoomLevel: number;
  highlightedResourceId: string | null;
  selectNode: (id: string | null, resourceId?: string | null) => void;
  hoverNode: (id: string | null) => void;
  clearFocus: () => void;
  setSearchQuery: (query: string) => void;
  setActiveTrackId: (trackId: TrackId) => void;
  setCanvasMode: (mode: CanvasMode) => void;
  toggleCluster: (cluster: string) => void;
  focusCluster: (cluster: string, entryNodeId?: string) => void;
  toggleDifficulty: (difficulty: string) => void;
  setProgressFilter: (filter: ProgressFilter) => void;
  setZoomLevel: (zoom: number) => void;
};

export const useGraphStore = create<GraphState>((set) => ({
  selectedNodeId: null,
  hoveredNodeId: null,
  searchQuery: "",
  activeTrackId: "all",
  canvasMode: "roadmap",
  activeClusters: [],
  focusedCluster: null,
  activeDifficulties: [],
  progressFilter: "all",
  zoomLevel: 1,
  highlightedResourceId: null,
  selectNode: (id, resourceId = null) => set({ selectedNodeId: id, highlightedResourceId: resourceId }),
  hoverNode: (id) => set({ hoveredNodeId: id }),
  clearFocus: () =>
    set({
      activeClusters: [],
      activeDifficulties: [],
      progressFilter: "all",
      focusedCluster: null,
      selectedNodeId: null,
      highlightedResourceId: null,
      hoveredNodeId: null,
    }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setActiveTrackId: (activeTrackId) =>
    set({
      activeTrackId,
      activeClusters: [],
      focusedCluster: null,
    }),
  setCanvasMode: (canvasMode) => set({ canvasMode }),
  toggleCluster: (cluster) =>
    set((state) => ({
      activeTrackId: "all",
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
        };
      }

      return {
        activeTrackId: "all",
        activeClusters: [cluster],
        focusedCluster: cluster,
        selectedNodeId: entryNodeId ?? state.selectedNodeId,
        highlightedResourceId: null,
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
  setZoomLevel: (zoomLevel) => set({ zoomLevel: Math.min(1.2, Math.max(0.8, Number(zoomLevel.toFixed(2)))) }),
}));
