"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type NodeStatus = "not-started" | "learning" | "done";

type ProgressState = {
  bookmarkedNodeIds: string[];
  bookmarkedResourceIds: string[];
  nodeStatus: Record<string, NodeStatus>;
  toggleNodeBookmark: (id: string) => void;
  toggleResourceBookmark: (id: string) => void;
  setNodeStatus: (id: string, status: NodeStatus) => void;
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      bookmarkedNodeIds: [],
      bookmarkedResourceIds: [],
      nodeStatus: {},
      toggleNodeBookmark: (id) =>
        set((state) => ({
          bookmarkedNodeIds: state.bookmarkedNodeIds.includes(id)
            ? state.bookmarkedNodeIds.filter((item) => item !== id)
            : [...state.bookmarkedNodeIds, id],
        })),
      toggleResourceBookmark: (id) =>
        set((state) => ({
          bookmarkedResourceIds: state.bookmarkedResourceIds.includes(id)
            ? state.bookmarkedResourceIds.filter((item) => item !== id)
            : [...state.bookmarkedResourceIds, id],
        })),
      setNodeStatus: (id, status) =>
        set((state) => ({
          nodeStatus: {
            ...state.nodeStatus,
            [id]: status,
          },
        })),
    }),
    {
      name: "ai-knowledge-cloud-progress-v1",
      version: 1,
    },
  ),
);
